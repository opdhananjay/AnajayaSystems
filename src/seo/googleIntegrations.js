const loadScript = ({ id, src, async = true }) => {
  if (document.getElementById(id)) {
    return;
  }

  const script = document.createElement('script');
  script.id = id;
  script.async = async;
  script.src = src;
  document.head.appendChild(script);
};

const initGA4 = (measurementId) => {
  if (!measurementId || typeof window === 'undefined') {
    return;
  }

  loadScript({
    id: 'ga4-script',
    src: `https://www.googletagmanager.com/gtag/js?id=${measurementId}`,
  });

  if (!document.getElementById('ga4-inline')) {
    const inlineScript = document.createElement('script');
    inlineScript.id = 'ga4-inline';
    inlineScript.text = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      gtag('js', new Date());
      gtag('config', '${measurementId}', { anonymize_ip: true });
    `;
    document.head.appendChild(inlineScript);
  }
};

const initGTM = (gtmId) => {
  if (!gtmId || typeof window === 'undefined') {
    return;
  }

  if (!window.dataLayer) {
    window.dataLayer = [];
  }

  window.dataLayer.push({
    'gtm.start': new Date().getTime(),
    event: 'gtm.js',
  });

  loadScript({
    id: 'gtm-script',
    src: `https://www.googletagmanager.com/gtm.js?id=${gtmId}`,
  });
};

export const initializeGoogleIntegrations = ({ ga4MeasurementId, gtmId }) => {
  initGA4(ga4MeasurementId);
  initGTM(gtmId);
};
