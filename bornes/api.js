/* ==========================================================================
   SIMULATION DU SERVEUR DU HALL OF FAME
   Hors périmètre du challenge : fais comme si ce code tournait sur un
   serveur distant que tu ne peux pas lire. La faille est ailleurs.
   ========================================================================== */
const ArcadeAPI=(()=>{const _s=atob('TjMwTi1TNExULTg3');return{async submit(r){const n=String(r.name||'').toUpperCase(),p=String(r.score||'');if(!/^[A-Z]{3}$/.test(n))return{ok:!1,error:'NOM INVALIDE (3 LETTRES)'};if(!/^\d{1,9}$/.test(p))return{ok:!1,error:'SCORE INVALIDE'};const e=await ARCADE.sha256(_s+'|'+n+'|'+p);if(r.sig!==e)return{ok:!1,error:'SIGNATURE INVALIDE — TENTATIVE DE TRICHE ENREGISTRÉE'};if(Number(p)>999999)return{ok:!0,message:'NOUVEAU RECORD ABSOLU ! ZZZ EST DÉTRÔNÉ.',flag:ARCADE.xorHex('0f61730f69164f24654a50683d50003c1e0c527c264a0b5333',_s)};return{ok:!0,message:'SCORE ENREGISTRÉ. ZZZ RESTE INVAINCU…'};}}})();
