(() => {
  'use strict';

  // Count only the published homepage, never local previews or other projects.
  const location = window.location;
  const homepagePaths = new Set([
    '/zhanghuiyao',
    '/zhanghuiyao/',
    '/zhanghuiyao/index.html',
    '/zhanghuiyao/zh.html'
  ]);
  if (location.protocol !== 'https:' ||
      location.host !== 'zhang1huiyao.github.io' ||
      !homepagePaths.has(location.pathname)) return;

  // Honour browser privacy preferences; no click or interaction tracking.
  if (navigator.globalPrivacyControl === true ||
      navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  if (document.querySelector('script[data-goatcounter]')) return;

  window.goatcounter = {
    path: '/zhanghuiyao/',
    title: 'Huiyao Zhang | Personal Homepage',
    referrer: '',
    no_events: true
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://gc.zgo.at/count.js';
  script.dataset.goatcounter = 'https://zhang1huiyao.goatcounter.com/count';
  script.referrerPolicy = 'no-referrer';
  document.head.appendChild(script);
})();
