/* Safara Shuttle | Optional GA4 measurement.
   Keep Enhanced Measurement off in the stream: WhatsApp URLs can contain booking details. */
(() => {
  'use strict';
  const id = 'G-92DB4WGSQ8';
  if (!/^G-[A-Z0-9]{6,}$/.test(id) || window.__safaraAnalytics ||
      !['safarashuttle.com', 'www.safarashuttle.com'].includes(location.hostname) ||
      location.protocol !== 'https:' || window.top !== window) return;
  window.__safaraAnalytics = true;
  const key = 'safara-analytics-v1';
  const ttl = 180 * 86400000;
  const path = location.pathname;
  const privacy = path === '/confidentialite.html';
  const optOut = () => {
    try {
      return navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' ||
        new URLSearchParams(location.search).get('notrack') === '1' ||
        localStorage.getItem('safara-notrack') === '1';
    } catch { return true; }
  };
  function choice() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && saved.until > Date.now() && ['yes', 'no'].includes(saved.answer)) return saved.answer;
    } catch { /* No valid decision means no tracking. */ }
    return '';
  }
  function clearCookies() {
    for (const part of document.cookie.split(';')) {
      const name = part.trim().split('=')[0];
      if (name !== '_ga' && name !== '_ga_' + id.slice(2)) continue;
      for (const domain of ['', '; Domain=safarashuttle.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain;
      }
    }
  }
  const disabled = 'ga-disable-' + id;
  let started = false;
  function canTrack() { return !privacy && !optOut() && choice() === 'yes'; }
  function gtag() { window.dataLayer.push(arguments); }
  function sync() {
    const ok = canTrack();
    const wasDisabled = window[disabled];
    window[disabled] = !ok;
    if (optOut() || choice() !== 'yes') {
      clearCookies();
      if (started && !wasDisabled) gtag('consent', 'update', {analytics_storage: 'denied'});
    }
    if (!ok) return;
    if (started) {
      if (wasDisabled) gtag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    started = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'});
    gtag('js', new Date());
    let referrer = '';
    try { referrer = new URL(document.referrer).origin + '/'; } catch {}
    gtag('config', id, {
      page_location: location.origin + path, page_referrer: referrer,
      page_title: document.title, send_page_view: true, cookie_expires: 15552000,
      cookie_update: false, allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
    document.addEventListener('click', event => {
      const link = event.target.closest?.('a[href]');
      if (!link || !canTrack() || !['wa.me','api.whatsapp.com','web.whatsapp.com'].includes(link.hostname)) return;
      gtag('event', 'whatsapp_click', {send_to: id});
    }, true);
  }
  const en = () => document.documentElement.lang.startsWith('en');
  function decide(answer) {
    try { localStorage.setItem(key, JSON.stringify({answer, until: Date.now() + ttl})); } catch {}
    sync();
    render();
  }
  const notice = document.createElement('aside');
  notice.id = 'ss-ga-choice';
  const style = document.createElement('style');
  style.textContent = `
    #ss-ga-choice {background:#103e36;color:#fffaf1;padding:14px 5%;display:flex;
      align-items:center;justify-content:center;gap:12px 24px;flex-wrap:wrap;font:15px/1.5 system-ui,sans-serif}
    #ss-ga-choice div:first-child {flex:1 1 380px;max-width:740px}
    #ss-ga-choice a {color:inherit;text-decoration:underline}
    #ss-ga-choice div+div {display:flex;gap:10px;flex-wrap:wrap}
    #ss-ga-choice button,.ss-ga-options button {font:600 15px/1.3 system-ui,sans-serif;
      background:#fffaf1;color:#103e36;min-height:44px;border-radius:10px;padding:10px 16px;
      border:1px solid #9a8667;cursor:pointer}
    .ss-ga-options {display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0}
    .ss-ga-options span {flex-basis:100%}
    .ss-ga-options button[aria-pressed=true] {color:#fffaf1;background:#103e36}
    #ss-ga-choice button:focus-visible,.ss-ga-options button:focus-visible {outline:3px solid #e6af54;outline-offset:2px}
  `;
  document.head.append(style);
  function buttons(container, english) {
    for (const [answer, label] of [['no', english ? 'Decline' : 'Refuser'], ['yes', english ? 'Accept' : 'Accepter']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.onclick = () => decide(answer);
      if (privacy) button.setAttribute('aria-pressed', String(choice() === answer));
      container.append(button);
    }
  }
  function render() {
    notice.remove();
    if (privacy) {
      document.querySelectorAll('.ss-ga-options').forEach(box => {
        const english = box.lang === 'en';
        const state = optOut() ? 'no' : choice();
        const label = document.createElement('span');
        label.setAttribute('role','status');
        label.textContent = english ? 'Google Analytics: ' + (state === 'yes' ? 'on' : 'off')
          : 'Google Analytics : ' + (state === 'yes' ? 'activé' : 'désactivé');
        box.replaceChildren(label);
        if (!optOut()) buttons(box, english);
      });
      return;
    }
    if (choice() || optOut() || path === '/car-3d.html') return;
    const english = en();
    const text = document.createElement('div');
    const details = document.createElement('a');
    const controls = document.createElement('div');
    text.textContent = english
      ? 'May we use Google Analytics cookies to count page views and WhatsApp clicks? You can change your choice at any time. '
      : 'Acceptez-vous les cookies Google Analytics pour compter les pages vues et les clics WhatsApp ? Vous pouvez changer d’avis à tout moment. ';
    details.href = '/confidentialite.html?lang=' + (english ? 'en' : 'fr') + (english ? '#analytics-en' : '#analytics-fr');
    details.textContent = english ? 'Privacy settings' : 'Confidentialité';
    text.append(details);
    buttons(controls, english);
    notice.setAttribute('aria-label', 'Google Analytics');
    notice.replaceChildren(text, controls);
    document.body.prepend(notice);
  }
  new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key || e.key === 'safara-notrack') { sync(); render(); }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) { sync(); render(); } });
  sync();
  render();
})();
