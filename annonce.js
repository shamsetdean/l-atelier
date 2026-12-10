/**
 * annonce.js · PHÉNIX · Atelier Funk
 * Bandeau défilant d'annonce, affiché en haut de toutes les pages du site.
 *
 * Pour changer l'annonce : modifier uniquement l'objet ANNONCE ci-dessous.
 *   until : date et heure (heure de Paris) après lesquelles le bandeau disparaît tout seul
 *   label : petit libellé à gauche (FR / ES)
 *   texte : message qui défile (FR / ES)
 * Pour retirer le bandeau sans attendre : mettre actif à false.
 *
 * Emplacement : premier élément de main.atelier-main (fiches et outils)
 * ou de .shell (page d'accueil, visible quel que soit l'onglet).
 */
(function(){
  'use strict';

  const ANNONCE = {
    actif: true,
    until: '2026-12-12T17:30:00',
    label: { fr: 'Concert', es: 'Concierto' },
    texte: {
      fr: 'Concert le 12 décembre 2026 · Auditorium de Chelles · concert à 17h (balance à 15h) · Morceaux joués : Boogie Nights / All Night et Midnight Train to Georgia',
      es: 'Concierto el 12 de diciembre de 2026 · Auditorio de Chelles · concierto a las 17h (prueba de sonido a las 15h) · Canciones: Boogie Nights / All Night y Midnight Train to Georgia'
    }
  };

  if(!ANNONCE.actif) return;
  const fin = new Date(ANNONCE.until);
  if(!isNaN(fin) && Date.now() > fin.getTime()) return;
  if(document.getElementById('annonce-ticker')) return;

  const CSS = `
.annonce-ticker{display:flex;align-items:stretch;overflow:hidden;border-radius:999px;background:linear-gradient(135deg,var(--accent,#6A5AE0),var(--accent-deep,#4A3CB8));color:#fff;margin:0 0 1.2rem;box-shadow:0 10px 26px rgba(106,90,224,.28);}
.annonce-ticker-lbl{flex-shrink:0;display:flex;align-items:center;gap:.4rem;padding:.6rem .9rem .6rem 1rem;font-size:10.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;background:rgba(0,0,0,.18);}
.annonce-ticker-lbl svg{width:14px;height:14px;flex-shrink:0;}
.annonce-ticker-viewport{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center;-webkit-mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);mask-image:linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent);}
.annonce-ticker-track{display:flex;flex-shrink:0;white-space:nowrap;animation:annonceDefile 32s linear infinite;}
.annonce-ticker:hover .annonce-ticker-track{animation-play-state:paused;}
.annonce-ticker-item{padding:0 2.5rem 0 1rem;font-size:13px;font-weight:600;}
@keyframes annonceDefile{from{transform:translateX(0);}to{transform:translateX(-50%);}}
@media(prefers-reduced-motion:reduce){.annonce-ticker-track{animation:none;white-space:normal;}.annonce-ticker-item[aria-hidden]{display:none;}.annonce-ticker-item{padding:.6rem 1rem;}}
`;

  const MEGAPHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/></svg>';

  function esc(s){ const d = document.createElement('div'); d.textContent = s; return d.innerHTML.replace(/"/g,'&quot;'); }

  function monter(){
    if(document.getElementById('annonce-ticker')) return;
    const cible = document.querySelector('main.atelier-main') || document.querySelector('#app .shell');
    if(!cible) return;

    const style = document.createElement('style');
    style.id = 'annonce-ticker-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    let lang = 'fr';
    try { lang = localStorage.getItem('atelier-lang') === 'es' ? 'es' : 'fr'; } catch(e){}

    const fr = esc(ANNONCE.texte.fr), es = esc(ANNONCE.texte.es);
    const item = (cache) => `<span class="annonce-ticker-item"${cache ? ' aria-hidden="true"' : ''}><span data-fr="${fr}" data-es="${es}">${lang === 'es' ? es : fr}</span></span>`;

    const el = document.createElement('div');
    el.className = 'annonce-ticker';
    el.id = 'annonce-ticker';
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Annonce');
    el.innerHTML =
      `<div class="annonce-ticker-lbl">${MEGAPHONE}<span data-fr="${esc(ANNONCE.label.fr)}" data-es="${esc(ANNONCE.label.es)}">${esc(ANNONCE.label[lang])}</span></div>` +
      `<div class="annonce-ticker-viewport"><div class="annonce-ticker-track">${item(false)}${item(true)}</div></div>`;
    cible.insertBefore(el, cible.firstChild);
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', monter);
  } else {
    monter();
  }
})();
