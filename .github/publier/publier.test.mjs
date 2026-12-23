// node --test : signe avec une clé jetable, puis vérifie comme le robot.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { check, newer } from './publier.mjs'

const here = import.meta.dirname
const tauri = (args, env) => execFileSync(join(here, 'node_modules/.bin/tauri'), args, { env: { ...process.env, ...env }, stdio: 'pipe' })

test('versions', () => {
  assert(newer('1.10.0', '1.9.9') && newer('2.0.0', '1.9.9'))
  assert(!newer('1.3.2', '1.3.2') && !newer('1.3.1', '1.3.2'))
})

test('signature', () => {
  const dir = mkdtempSync(join(tmpdir(), 'publier-'))
  const exe = join(dir, 'ap-hub_9.9.9_x64-setup.exe')
  writeFileSync(exe, 'faux installateur')
  writeFileSync(join(dir, 'nouveautes.txt'), 'Essai « accents »')
  tauri(['signer', 'generate', '--ci', '-w', join(dir, 'cle')])
  const env = { TAURI_SIGNING_PRIVATE_KEY: readFileSync(join(dir, 'cle'), 'utf8'), TAURI_SIGNING_PRIVATE_KEY_PASSWORD: '' }
  tauri(['signer', 'sign', '--app-version', '9.9.9', exe], env)
  const pub = readFileSync(join(dir, 'cle.pub'), 'utf8').trim()
  const sig = readFileSync(`${exe}.sig`, 'utf8').trim()
  const data = readFileSync(exe)
  check(data, sig, '9.9.9', pub)
  assert.throws(() => check(data, sig, '9.9.8', pub), /version/)
  assert.throws(() => check(Buffer.from('autre'), sig, '9.9.9', pub), /fausse/)
  assert.throws(() => check(data, sig, '9.9.9'), /pas celle d'AP Hub/)
  rmSync(join(dir, 'cle')); rmSync(join(dir, 'cle.pub'))
  const latest = (e) => execFileSync('node', [join(here, 'publier.mjs'), 'latest', dir], { env: { ...process.env, ...e }, stdio: 'pipe' })
  assert.throws(() => latest({}))
  latest({ AP_HUB_PUBKEY_TEST: pub })
  const json = JSON.parse(readFileSync(join(dir, 'latest.json'), 'utf8'))
  assert.equal(json.notes, 'Essai « accents »')
  assert.equal(json.platforms['windows-x86_64'].signature, sig)
  rmSync(dir, { recursive: true })
})
