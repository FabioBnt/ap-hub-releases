# Confidentialité d'AP Hub

Mise à jour : 29 décembre 2026 (profil montré aux amis, à partir de la version 1.10.0 ; sauvegarde en ligne du profil, à partir de la version 1.9.0 ; montrer son jeu aux autres joueurs, à partir de la version qui suit la 1.7.1 ; lobby et envoi d'un fichier joueur, à partir de la version 1.4.0 ; pseudo Discord affiché dans « Profil » et adresse de la partie transmise au lobby, à partir de la version 1.5.0).

AP Hub est un logiciel gratuit, fait par [FabioBnt](https://github.com/FabioBnt). C'est un projet de fan non officiel : il n'est lié ni à Archipelago, ni à Discord.

**En bref : AP Hub marche sans compte et ne garde rien en ligne, sauf ton profil si tu actives sa sauvegarde en ligne, et ce que tu choisis d'en montrer à tes amis. Rien n'est vendu, et il n'y a ni publicité ni mesure d'audience.**

## Sauvegarde en ligne du profil

Facultative : elle arrive avec la version 1.9.0, rien ne part tant que tu ne l'as pas activée, et AP Hub marche entièrement sans elle.

- **Ce qui est enregistré** : ton nom dans AP Hub ; pour chaque partie, le jeu, le nombre de joueurs, les dates, les compteurs et l'objectif ; tes succès ; ton identifiant Discord. Chaque partie est reconnue par une empreinte, qui ne contient ni l'adresse ni ton nom de joueur en clair.
- **Ce qui n'est jamais envoyé** : l'adresse et le mot de passe des parties, tes noms de joueur, tes discussions, ta galerie. Ton e-mail n'est pas demandé à Discord.
- **Où** : chez [Supabase](https://supabase.com/privacy), sur un serveur situé à Paris. Supabase garde aussi l'adresse IP et le type de logiciel de chaque connexion ouverte.
- **Qui y a accès** : aucun autre joueur, sauf si tu montres ton profil (voir plus bas). Le développeur d'AP Hub, qui gère la base, peut techniquement y accéder.
- **Copies** : une copie chiffrée de la base est faite chaque semaine et gardée 30 jours chez GitHub.
- **Sur ton PC** : la connexion est gardée pour ne pas te la redemander, chiffrée avec ta session sous Windows.
- **Effacer** : Profil › Sauvegarde en ligne › « Effacer mes données en ligne » efface aussitôt ton compte et ton profil du serveur. Ils restent dans les copies chiffrées 30 jours au plus. Se déconnecter ou arrêter la synchro n'efface rien.

## Montrer ton profil à tes amis

Facultatif, à partir de la version 1.10.0, et demandé une seule fois : tant que tu n'as pas choisi, rien n'est montré et ta liste d'amis n'est pas envoyée.

- **Ce qui est montré**, même quand tu es hors ligne : ton nom dans AP Hub, tes statistiques, tes jeux terminés et tes succès. Jamais tes succès cachés, ni le détail de tes parties.
- **À qui** : à tes amis Discord qui montrent aussi le leur ; ou à tout joueur connecté qui a ton identifiant Discord, comme les membres de ton lobby ; ou à personne. Il n'y a ni liste, ni recherche, ni classement.
- **Ta liste d'amis** : AP Hub envoie les identifiants Discord de tes amis au serveur, qui ne garde que ceux qui ont un compte AP Hub. Il ne dit à personne qui en a un, sauf entre amis qui se montrent leur profil. Si tu ouvres le profil d'un membre de ton lobby, son identifiant est envoyé, sans être gardé.
- **Arrêter** : Profil › « Changer » › « Personne » efface aussitôt du serveur ce qui était montré et ta liste. Les copies chiffrées le gardent 30 jours au plus.

## Amis Discord

Cette fonction est facultative. Tant que tu ne cliques pas sur « Se connecter avec Discord », AP Hub ne demande rien à ton compte. Elle est réservée aux personnes d'au moins 13 ans, ou de l'âge minimum pour utiliser Discord dans leur pays s'il est plus élevé.

Si tu te connectes, AP Hub lit sur ton PC :

- ton pseudo et ta photo de profil Discord ;
- la liste de tes amis Discord : identifiant, pseudo, photo de profil et état (en ligne, absent, ne pas déranger, hors ligne) ;
- la partie que tes amis affichent avec AP Hub : le jeu et l'avancement.

Ces informations servent uniquement à afficher ta liste d'amis et, dans « Profil », ton pseudo Discord tant que tu n'en as pas écrit un autre. Ce pseudo n'est pas enregistré dans ton profil ni dans sa copie, et il disparaît de « Profil » si tu te déconnectes de Discord. Toutes ces informations viennent directement de Discord et ne sont transmises à personne, sauf les identifiants de tes amis si tu montres ton profil (voir plus haut). La liste n'est pas enregistrée dans un fichier : elle disparaît quand tu fermes AP Hub. Les photos peuvent rester un moment dans le cache d'affichage, comme dans un navigateur.

AP Hub ne demande pas ton adresse e-mail. Il ne regarde tes messages privés que pour y trouver les fichiers joueurs des membres de ton lobby (voir plus bas).

**Ce qui est gardé :** un jeton de connexion, sur ton PC, pour ne pas te redemander l'accès à chaque démarrage. Sous Windows, il est chiffré avec ta session. AP Hub n'a jamais ton mot de passe Discord.

## Lobby et envoi d'un fichier joueur

Ces fonctions sont facultatives et arrivent avec la version 1.4.0. Un lobby réunit les joueurs d'une partie à venir, pour que chacun envoie son fichier joueur à l'hôte.

**Autorisation.** La première fois, Discord te demande un droit de plus que pour la liste d'amis : rejoindre des lobbies et échanger des messages privés. Sans ton accord, le reste d'AP Hub marche comme avant.

**Dans un lobby :**

- les personnes qui ont le code voient ton pseudo, ta photo de profil et qui est l'hôte. Discord ferme le lobby quelques minutes après le départ de la dernière ;
- tant que « Afficher ma partie sur Discord » est activé, ton profil Discord montre que tu es dans un lobby et combien vous êtes, jamais son code. Les personnes qui voient ton profil peuvent alors demander à te rejoindre. Discord ne donne le code qu'aux personnes que toi ou un autre membre invitez ou acceptez (à partir de la version 1.5.0) ;
- si tu invites un ami, ou demandes à rejoindre le sien, Discord lui envoie un message privé depuis ton compte ;
- ton fichier joueur (ton nom en jeu, ton jeu et tes options) ne part que si tu cliques sur « Envoyer ». Il va à l'hôte seul, en message privé Discord envoyé depuis ton compte, et reste dans votre conversation, où tu peux le supprimer ;
- AP Hub regarde, sur ton PC, les messages privés que tu reçois, pour y trouver les fichiers joueurs envoyés par AP Hub depuis un membre du lobby. Il ne garde et ne transmet rien des autres messages. Si tu n'as pas de lobby, il n'en regarde aucun ;
- à partir de la version 1.5.0, AP Hub retrouve aussi les fichiers envoyés pendant qu'il était fermé. Pour cela, il garde sur ton PC le code de ton dernier lobby et l'identifiant Discord de ses membres (chiffrés avec ta session sous Windows). À son démarrage, à une reconnexion ou quand tu reviens dans sa fenêtre, il demande à Discord tes conversations privées avec ces seules personnes, sur trois jours au plus, et n'en retient que les fichiers joueurs. Il oublie ce lobby quand tu le quittes, quand tu te déconnectes de Discord, ou au démarrage après trois jours ;
- les fichiers reçus sont rangés avec tes fichiers joueurs, sur ton PC ; à partir de la version 1.5.0, seulement si tu cliques sur « Ajouter » ;
- si tu es l'hôte et que tu ouvres la partie, son adresse est transmise par Discord aux membres du lobby, pour qu'ils puissent la rejoindre : le lien de la room sur archipelago.gg ou, si la partie tourne sur ton PC, **l'adresse IP publique de ton PC** et le port du serveur. AP Hub ne transmet jamais le mot de passe de la partie. L'adresse disparaît du lobby quand tu le quittes (à partir de la version 1.5.0).

**Lien d'invitation.** Il ouvre une page hébergée par GitHub, qui voit ton adresse IP comme tout site. Le code du lobby reste dans ton navigateur : la page le passe à AP Hub, elle ne l'envoie à personne.

**Ouvrir AP Hub depuis Discord.** AP Hub indique à Discord, sur ton PC, comment le démarrer, pour qu'un clic sur « Rejoindre » l'ouvre. Discord peut aussi te proposer de lier ton compte à AP Hub : rien n'est lu sur ton compte tant que tu n'as pas accepté.

**Dans un salon.** Si tu donnes le lien d'un salon Discord (webhook), ton fichier y est publié et les personnes qui ont accès au salon le voient. Ce lien reste sur ton PC.

## Ta partie sur ton profil Discord

Quand tu joues, AP Hub peut montrer sur ton profil Discord le nom du jeu, ton avancement et depuis quand tu joues. Les personnes qui peuvent voir ton activité sur Discord le voient. L'adresse de la partie, ton nom de joueur et le mot de passe n'y figurent jamais. Un bouton vers la page de la room n'apparaît que si tu l'actives.

Tu peux couper cet affichage dans AP Hub, dans « Réglages ».

## Montrer son jeu aux autres joueurs

Cette fonction est facultative et arrive avec la version qui suit la 1.7.1. Rien n'est montré sans que tu le demandes. Tu choisis une fenêtre à chaque fois ; AP Hub ne capture qu'elle, sans le son, et seulement pendant que quelqu'un regarde. Rien n'est enregistré.

- L'image va directement de ton PC à celui qui regarde, chiffrée. Elle ne passe par aucun serveur.
- Pour se joindre, vos deux PC s'échangent leurs adresses IP : qui regarde peut connaître la tienne, et toi la sienne. Cet échange passe, chiffré, par le serveur Archipelago de la partie.
- Pour connaître son adresse publique, chaque PC la demande à un service gratuit de Cloudflare (stun.cloudflare.com), qui ne reçoit ni image ni nom.
- Tous les joueurs de la partie qui ont AP Hub peuvent regarder. Tu vois leurs noms et tu peux couper à tout moment.

## Supprimer tes données

Tu peux le faire toi-même, à tout moment :

1. Dans « Amis Discord », clique sur « Se déconnecter de Discord ». Le jeton est supprimé de ton PC et AP Hub demande à Discord de l'annuler.
2. Tu peux aussi retirer l'accès depuis Discord : « Paramètres utilisateur », puis « Applications autorisées ».

Si tu as activé la sauvegarde en ligne, efface-la dans « Profil » avec « Effacer mes données en ligne ». Le développeur ne possède aucune autre donnée sur toi. Pour une question ou une demande de modification ou de suppression, [ouvre une demande ici](https://github.com/FabioBnt/ap-hub-releases/issues). Cette page est publique : n'y écris rien de personnel.

## Le reste d'AP Hub

Tes parties, réglages, fichiers joueurs, profil et succès restent sur ton PC, et dans le dossier de copie si tu en choisis un. Seul ton profil part en ligne, si tu actives sa sauvegarde. Un fichier joueur n'en sort que quand tu l'envoies ou héberges une partie avec lui.

Pour fonctionner, AP Hub se connecte directement à d'autres services, qui voient alors ton adresse IP, comme quand tu visites un site :

- le serveur Archipelago de ta partie, qui reçoit ton nom de joueur, et archipelago.gg si la partie y est hébergée ;
- GitHub et les sites qui hébergent les mondes, les trackers et les outils que tu télécharges, ainsi que les mises à jour d'AP Hub ;
- Supabase, si tu actives la sauvegarde en ligne du profil ;
- Wikipédia pour les jaquettes, que tu peux couper dans « Réglages », et le wiki d'Archipelago ;
- Cloudflare (stun.cloudflare.com), et l'autre joueur, si tu montres ton jeu ou regardes le sien ;
- Discord, si tu utilises les fonctions ci-dessus. Ses propres règles s'appliquent : [politique de confidentialité de Discord](https://discord.com/privacy).

## Changements

Si AP Hub traite un jour d'autres données, cette page sera mise à jour avant. Son [historique](https://github.com/FabioBnt/ap-hub-releases/commits/main/CONFIDENTIALITE.md) est public.
