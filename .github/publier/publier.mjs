// verifier <dossier> [essai] : contrôle les paquets et écrit le résumé que Fabio lit avant d'approuver. Ne voit pas la clé.
// latest <dossier> : contrôle les signatures comme le fera l'app, puis écrit latest.json.
import { createHash, createPublicKey, verify } from 'node:crypto'
import { appendFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const REPO = 'FabioBnt/ap-hub-releases'
// La même que dans tauri.conf.json : les apps installées refusent toute autre signature.
const PUBKEY = process.env.AP_HUB_PUBKEY_TEST ?? 'dW50cnVzdGVkIGNvbW1lbnQ6IG1pbmlzaWduIHB1YmxpYyBrZXk6IDQ1OUFBNzVCREQ2NjU2MjEKUldRaFZtYmRXNmVhUlgzejNZYndseGhlamlVSnU1UzVVbXJnM2RTN0ZkVUZDd2VPWTdFUVhEUnUK'

function packages(dir) {
  const found = readdirSync(dir).filter((f) => !f.startsWith('.') && f !== 'nouveautes.txt' && !f.endsWith('.sig') && f !== 'latest.json')
  const setup = found.map((f) => f.match(/^ap-hub_(\d+\.\d+\.\d+)_x64-setup\.exe$/)).find(Boolean)
  if (!setup) throw new Error('Installateur Windows introuvable (ap-hub_<version>_x64-setup.exe)')
  const version = setup[1]
  const rpm = `ap-hub-${version}.x86_64.rpm`
  const extra = found.filter((f) => f !== setup[0] && f !== rpm)
  if (extra.length) throw new Error(`Fichier inattendu : ${extra.join(', ')}`)
  const notes = readFileSync(join(dir, 'nouveautes.txt'), 'utf8').replace(/^\uFEFF/, '').trim()
  if (!notes) throw new Error('nouveautes.txt est vide')
  return { version, notes, files: { 'windows-x86_64': setup[0], ...(found.includes(rpm) && { 'linux-x86_64-rpm': rpm }) } }
}

export function newer(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number))
  const i = x.findIndex((n, k) => n !== y[k])
  return i >= 0 && x[i] > y[i]
}

// minisign : clé et signature en base64, signature Ed25519 du BLAKE2b-512 du fichier, puis une seconde qui couvre le commentaire.
export function check(data, sig, version, pubkey = PUBKEY) {
  const line = (text, n) => Buffer.from(text, 'base64').toString().split('\n')[n]
  const pub = Buffer.from(line(pubkey, 1), 'base64')
  const key = createPublicKey({ key: { kty: 'OKP', crv: 'Ed25519', x: pub.subarray(10).toString('base64url') }, format: 'jwk' })
  const raw = Buffer.from(line(sig, 1), 'base64')
  const comment = line(sig, 2).replace('trusted comment: ', '')
  if (raw.subarray(0, 2).toString() !== 'ED' || !raw.subarray(2, 10).equals(pub.subarray(2, 10))) throw new Error("La clé n'est pas celle d'AP Hub")
  if (!verify(null, createHash('blake2b512').update(data).digest(), key, raw.subarray(10))) throw new Error('Signature fausse')
  if (!verify(null, Buffer.concat([raw.subarray(10), Buffer.from(comment)]), key, Buffer.from(line(sig, 3), 'base64'))) throw new Error('Commentaire signé faux')
  if (!comment.split('\t').includes(`version:${version}`)) throw new Error(`La signature n'est pas pour la version ${version}`)
}

const [command, dir, mode] = process.argv.slice(2)
if (command === 'verifier') {
  const { version, notes, files } = packages(dir)
  const live = await fetch(`https://github.com/${REPO}/releases/latest/download/latest.json`)
  if (!live.ok) throw new Error(`Version en ligne illisible (${live.status})`)
  const current = (await live.json()).version
  if (mode !== 'essai' && !newer(version, current)) throw new Error(`La ${version} n'est pas plus récente que la ${current}, en ligne`)
  const rows = Object.values(files).map((f) => {
    const data = readFileSync(join(dir, f))
    return `| ${f} | ${(data.length / 1e6).toFixed(1)} Mo | \`${createHash('sha256').update(data).digest('hex')}\` |`
  })
  const summary = [
    mode === 'essai' ? `# Essai avec la ${version} : rien ne sera mis en ligne` : `# AP Hub ${version} (en ligne : ${current})`,
    '', '| Fichier | Taille | SHA-256 |', '|---|---|---|', ...rows, '',
    ...(files['linux-x86_64-rpm'] ? [] : ['**Sans paquet Linux : les AP Hub sous Linux ne verront pas cette version.**', '']),
    '## Nouveautés', '', notes, '',
  ].join('\n')
  console.log(summary)
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary)
} else if (command === 'latest') {
  const { version, notes, files } = packages(dir)
  const platforms = {}
  for (const [platform, file] of Object.entries(files)) {
    const signature = readFileSync(join(dir, `${file}.sig`), 'utf8').trim()
    check(readFileSync(join(dir, file)), signature, version)
    platforms[platform] = { signature, url: `https://github.com/${REPO}/releases/download/v${version}/${file}` }
  }
  writeFileSync(join(dir, 'latest.json'), JSON.stringify({ version, notes, pub_date: new Date().toISOString(), platforms }, null, 2))
  console.log(`Signatures de la ${version} vérifiées : ${Object.keys(platforms).join(', ')}`)
}
