/* Show the booking invitation on first entry, after the page has applied its language and route. */
(() => {
  const key = 'safara-booking-welcome';
  const booking = document.querySelector('.hdr-book[data-open-book],a.btn-book');
  if (!booking || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  try { if (sessionStorage.getItem(key)) return; } catch {}
  const remember = () => { try { sessionStorage.setItem(key, '1'); } catch {} };
  // A direct booking link already opens the form. Keep the confirmation page clear too.
  if (document.querySelector('#bkov:not([hidden])') || new URLSearchParams(location.search).get('avis') === 'merci') {
    remember();
    return;
  }
  const en = document.documentElement.lang.startsWith('en');
  const northAmerica = /^(en|fr)-(US|CA)$/i.test(navigator.language) || document.body.hasAttribute('data-north-america');
  const airport = document.body.hasAttribute('data-north-america') || booking.hasAttribute('data-open-book') || new URL(booking.href).searchParams.get('de') === 'CMN';
  const message = northAmerica && airport
    ? (en ? 'Flying into Casablanca? We track your flight and meet you at arrivals with a sign bearing your name.' : 'Vous arrivez à Casablanca ? Nous suivons votre vol et vous accueillons avec une pancarte à votre nom.')
    : (en ? 'Choose your pickup and destination to see your fare before you book.' : 'Indiquez votre départ et votre destination pour voir le tarif avant de réserver.');
  const dialog = document.createElement('dialog');
  dialog.id = 'ss-welcome';
  dialog.setAttribute('aria-labelledby','ss-welcome-title');
  dialog.setAttribute('aria-describedby','ss-welcome-info');
  dialog.innerHTML = `
    <style>
      html:has(#ss-welcome[open]){overflow:hidden}
      #ss-welcome{width:min(720px,calc(100% - 28px));max-width:none;max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);
        padding:0;border:0;border-radius:22px;background:var(--surface);color:var(--ink);box-shadow:0 24px 80px #071a1666;
        font:500 17px/1.5 var(--f-body);margin:auto;overscroll-behavior:contain}
      #ss-welcome::backdrop{background:rgba(7,25,22,.58);backdrop-filter:blur(3px)}
      #ss-welcome .ss-layout{display:grid;grid-template-columns:40% 1fr;min-height:380px}
      #ss-welcome .ss-photo{background:var(--teal) url('/images/safara-skoda-hassan2.jpg') center 66%/cover no-repeat}
      #ss-welcome .ss-copy{padding:54px 34px 38px;align-self:center;min-width:0}
      #ss-welcome .ss-brand{display:flex;align-items:center;gap:10px;font:600 13px/1.4 var(--f-mono);text-transform:uppercase;letter-spacing:.11em;color:var(--brass)}
      #ss-welcome .ss-brand::before{content:'';width:24px;height:24px;background:var(--zellige-multi) center/24px;clip-path:polygon(30% 0,70% 0,70% 18%,100% 30%,100% 70%,80% 75%,70% 100%,30% 100%,22% 78%,0 70%,0 30%,22% 22%)}
      #ss-welcome h2{margin:16px 0 12px;font:400 clamp(32px,4vw,40px)/1.1 var(--f-display);text-wrap:balance;color:var(--ink)}
      #ss-welcome p{margin:0;color:var(--muted);font:inherit}
      #ss-welcome .ss-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
      #ss-welcome button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:9px;
        min-height:50px;border-radius:30px;font:700 16px/1.25 var(--f-body);padding:10px 19px;border:1px solid var(--line);color:var(--ink);background:transparent}
      #ss-welcome .ss-go{flex:1 0 auto;background:var(--teal);color:var(--on-teal);border-color:transparent}
      #ss-welcome .ss-go:hover{background:var(--teal-2)}
      #ss-welcome .ss-x{position:absolute;top:12px;right:12px;min-height:44px;width:44px;padding:0;background:var(--surface)}
      #ss-welcome button:not(.ss-go):hover{border-color:var(--ink)}
      #ss-welcome button:focus-visible{outline:3px solid var(--brass-hi);outline-offset:2px}
      @media(max-width:710px){
        #ss-welcome{width:min(420px,calc(100% - 28px))}
        #ss-welcome .ss-layout{display:block;min-height:0}
        #ss-welcome .ss-photo{height:clamp(125px,46vw,205px);background-position:center 68%}
        #ss-welcome .ss-copy{padding:24px 20px}
        #ss-welcome h2{margin:12px 0 10px}
        #ss-welcome p{font-size:16px}
        #ss-welcome .ss-actions{margin-top:20px;gap:8px}
        #ss-welcome .ss-actions button{padding:10px 14px;font-size:15px;flex:auto}
      }
      @media(max-width:375px){#ss-welcome .ss-actions button{width:100%}}
      @media(max-height:550px){
        #ss-welcome .ss-photo{display:none}
        #ss-welcome .ss-layout{display:block;min-height:0}
        #ss-welcome .ss-copy{padding:24px}
        #ss-welcome h2{font-size:28px;margin:12px 0 8px}
        #ss-welcome .ss-actions{margin-top:14px}
      }
    </style>
    <div class="ss-layout">
      <div class="ss-photo" aria-hidden="true"></div>
      <div class="ss-copy">
        <div class="ss-brand">Safara Shuttle</div>
        <h2 id="ss-welcome-title">${en ? 'Your private driver in Morocco' : 'Votre chauffeur privé au Maroc'}</h2>
        <p id="ss-welcome-info">${message}</p>
        <div class="ss-actions">
          <button type="button" class="ss-go" autofocus>${en ? 'Book now' : 'Réserver maintenant'}<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16m-7-7 7 7-7 7"/></svg></button>
          <button type="button" class="ss-cancel">${en ? 'Cancel' : 'Annuler'}</button>
        </div>
      </div>
      <button type="button" class="ss-x" aria-label="${en ? 'Close' : 'Fermer'}"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>`;
  dialog.addEventListener('close', () => dialog.remove(), {once:true});
  dialog.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button && event.target !== dialog) return;
    dialog.close();
    if (button && button.classList.contains('ss-go')) booking.click();
  });
  document.body.append(dialog);
  dialog.showModal();
  remember();
})();
