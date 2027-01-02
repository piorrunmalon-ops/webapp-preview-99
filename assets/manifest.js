let webManifest = {
    "name": "mObywatel",
    "short_name": "mObywatel",
    "start_url": window.location.href,
    "theme_color": "#111218",
    "background_color": "#111218",
    "display": "standalone"
};

let manifestElem = document.createElement('link');
manifestElem.setAttribute('rel', 'manifest');
manifestElem.setAttribute('href', 'data:application/manifest+json;base64,' + btoa(JSON.stringify(webManifest)));
document.head.prepend(manifestElem);