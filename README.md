# 🕹️ ARCADE 1987 — CTF
J'ai le plaisir de vous convier a une soirer arcade hore du temp veuiller rejoindre en web a https://vbenji23.github.io/arcade-1987-ctf/ sinon vous pouver le faire en serveur local
> *Paris, 1987. La salle d'arcade « Le Néon » ferme ce soir pour toujours. Celui qui videra toutes les bornes repartira avec le code du coffre.*

**ARCADE 1987** est un CTF pédagogique jouable entièrement dans le navigateur. Chaque borne de la salle est un défi de **reverse engineering**, **crypto**, **triche côté client**, **stéganographie** ou **encodage**. Aucun serveur à attaquer : tout se passe avec les outils de développement (F12).

## 🎮 Les bornes

| # | Borne | Catégorie | Points | Compétence travaillée |
|---|-------|-----------|--------|-----------------------|
| 1 | INSERT COIN | Web | 50 | Stockage local du navigateur |
| 2 | NEON SNAKE | Triche | 100 | Manipulation d'état JS, contournement d'un anti-triche |
| 3 | CRACKME-87 | Reverse | 150 | Désobfuscation JS, inversion d'algorithme |
| 4 | BORNE ASSEMBLEUR | Reverse | 200 | Désassemblage WebAssembly |
| 5 | HALL OF FAME | Crypto / Web | 200 | Signature côté client, secret exposé, falsification |
| 6 | CARTOUCHE ROM | Stégano | 150 | LSB dans un PNG, métadonnées |
| 7 | ??? | ??? | 150 | Borne cachée, à découvrir… |
| 8 | BOSS FINAL | Reverse | 300 | Écriture d'un keygen |

**Total : 1 300 points.** Format des flags : `ARCADE{...}`

## ▶️ Jouer

- **En ligne** : via GitHub Pages (Settings → Pages → branche `main`, dossier `/root`).
- **En local** :
  ```bash
  python3 -m http.server 8000
  # puis ouvrir http://localhost:8000
  ```

La progression est sauvegardée dans le navigateur (localStorage). Le bouton « Réinitialiser » du comptoir remet tout à zéro.

## 🧰 Outils conseillés

- Les DevTools du navigateur (Console, Sources, Application)
- [CyberChef](https://gchq.github.io/CyberChef/)
- `wasm2wat` (paquet *wabt*)
- `zsteg`, `exiftool` ou Python + Pillow
- Python ou JavaScript pour écrire un keygen

## 🛡️ Notes de conception

- Les flags ne sont **jamais stockés en clair** : le comptoir compare des empreintes SHA-256.
- Dans les bornes, chaque flag est chiffré (XOR) avec une clé que le joueur doit retrouver (mot de passe, PIN, licence…). Contourner la condition ne suffit donc pas : il faut vraiment résoudre le défi.
- Toutes les failles sont **volontaires** et servent à l'apprentissage. Ne reproduis pas ces mécanismes dans un vrai projet : un secret côté client n'est jamais un secret.

## 📁 Structure

```
├── index.html          # la salle (accueil)
├── scores.html         # comptoir des tickets (validation des flags)
├── robots.txt
├── assets/
│   ├── style.css
│   └── common.js       # progression, SHA-256, XOR
└── bornes/
    ├── insert-coin.html
    ├── snake.html
    ├── crackme.html + crackme.js
    ├── wasm.html + check.wasm
    ├── highscore.html + sign.min.js + api.js
    ├── rom.html + cartouche.png
    ├── maintenance.html
    └── keygen.html + license.js
```

---
Projet réalisé par **Benjamin Vincenti** — étudiant en cybersécurité à Guardia Cyber School.
