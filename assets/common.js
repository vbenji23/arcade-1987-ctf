/* ARCADE 1987 — fonctions communes (progression, validation des flags, utilitaires) */
const ARCADE = (() => {
  const KEY = 'arcade1987_progress';

  // Les flags ne sont jamais stockés en clair : seulement leur empreinte SHA-256.
  const CHALLENGES = [
    { id: 'coin',     name: 'INSERT COIN',      cat: 'web',    label: 'Web',        pts: 50,  icon: '¢',   url: 'bornes/insert-coin.html', desc: 'Le monnayeur est en panne. Joue quand même.', hash: '7e7c0decd3662777a87672c4d79b5482829c1a0f90d40da1dd5f702bcfeb0682' },
    { id: 'snake',    name: 'NEON SNAKE',       cat: 'web',    label: 'Triche',     pts: 100, icon: '~~>', url: 'bornes/snake.html',       desc: 'Atteins 10 000 points. Honnêtement ou pas.',  hash: '51373e88a408327470e5895df70a1ce9909a0cd0579cee9429c70fdf92f15e57' },
    { id: 'crackme',  name: 'CRACKME-87',       cat: 'rev',    label: 'Reverse',    pts: 150, icon: '???', url: 'bornes/crackme.html',     desc: 'Retrouve le mot de passe de la borne.',       hash: '89ba7ba41780e8ebfbb1fda54953b0e8963d70ec4627921bac4c5630a8f30cb0' },
    { id: 'wasm',     name: 'BORNE ASSEMBLEUR', cat: 'rev',    label: 'Reverse',    pts: 200, icon: '0x',  url: 'bornes/wasm.html',        desc: 'Le code PIN est caché dans du WebAssembly.',  hash: 'fea3b81516de1ad08e94155d5092afb3b903a7b47e9a503209909bb34832aee3' },
    { id: 'hiscore',  name: 'HALL OF FAME',     cat: 'crypto', label: 'Crypto/Web', pts: 200, icon: '#1',  url: 'bornes/highscore.html',   desc: 'Bats ZZZ et ses 999 999 points.',             hash: '7d9c12d8cb5599f7eacfa5d9ca4682b64a2141fe360e680c744dcf23acb797f1' },
    { id: 'rom',      name: 'CARTOUCHE ROM',    cat: 'steg',   label: 'Stégano',    pts: 150, icon: '▣',   url: 'bornes/rom.html',         desc: 'Une cartouche cache plus que des sprites.',   hash: '46ad3d9c12799fcc2e78b12c58767041ed16f59a0ce5fbfc51adfaa2ef20a0b9' },
    { id: 'konami',   name: 'MAINTENANCE',      cat: 'enc',    label: 'Encodage',   pts: 150, icon: '↑↑↓↓', url: 'bornes/maintenance.html', desc: 'Réservé aux techniciens.',                   hash: '7e60e80299896fd5a1c8322eaca92ab3a07bf5769081ae1e25f23fd1040f53e3', hidden: true },
    { id: 'keygen',   name: 'BOSS FINAL',       cat: 'rev',    label: 'Reverse',    pts: 300, icon: '☠',   url: 'bornes/keygen.html',      desc: 'Forge la licence du BOSS.',                   hash: 'b71e37be6b1445ea4f4eaad2e0d7f43c5c045ef54c5a19ac2a9f616f7712c6a6' }
  ];

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* stockage indisponible */ }
  }
  async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  function xorHex(hex, key) {
    let out = '';
    for (let i = 0; i < hex.length / 2; i++) {
      out += String.fromCharCode(parseInt(hex.substr(i * 2, 2), 16) ^ key.charCodeAt(i % key.length));
    }
    return out;
  }
  async function submit(flag) {
    const h = await sha256(String(flag).trim());
    const c = CHALLENGES.find(x => x.hash === h);
    if (!c) return null;
    const s = load();
    if (!s.includes(c.id)) { s.push(c.id); save(s); }
    return c;
  }
  function score() {
    const s = load();
    return CHALLENGES.filter(c => s.includes(c.id)).reduce((a, c) => a + c.pts, 0);
  }
  function total() { return CHALLENGES.reduce((a, c) => a + c.pts, 0); }

  // Affiche un flag trouvé dans une borne et l'enregistre automatiquement
  async function reveal(el, flag) {
    el.innerHTML = '★ FLAG ★<br><br>' + flag.replace(/</g, '&lt;') + '<br><br><span style="color:var(--yellow)">Ticket enregistré au comptoir !</span>';
    el.classList.add('show');
    await submit(flag);
  }

  function hud() {
    const el = document.querySelector('[data-hud]');
    if (el) el.textContent = 'SCORE ' + String(score()).padStart(5, '0');
  }

  return { CHALLENGES, load, save, sha256, xorHex, submit, score, total, reveal, hud, reset: () => save([]) };
})();

// Boutons « INDICE »
document.addEventListener('click', e => {
  const b = e.target.closest('[data-hint]');
  if (!b) return;
  const h = document.getElementById(b.dataset.hint);
  if (h) h.classList.toggle('show');
});
document.addEventListener('DOMContentLoaded', () => ARCADE.hud());
