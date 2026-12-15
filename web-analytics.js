// Vercel counts only the public leaderboard. Never include query or hash data.
(() => {
    function mayMeasure() {
        const params = new URLSearchParams(location.search);
        if (window !== window.top || !['/', '/index.html'].includes(location.pathname) ||
            !['fake-mrr.com', 'fake-mrr-virid.vercel.app'].includes(location.hostname) ||
            params.has('embed') || params.get('audience') === 'off' ||
            window.pbAudienceDisabled || navigator.globalPrivacyControl ||
            [navigator.doNotTrack, window.doNotTrack].some(v => v === '1' || v === 'yes')) return false;
        try {
            if (document.referrer) {
                const ref = new URL(document.referrer);
                if (ref.origin !== location.origin && ref.href !== ref.origin + '/') return false;
            }
            return !localStorage.getItem('va-disable') &&
                localStorage.getItem('pb-audience-opt-out') !== '1' &&
                localStorage.getItem('pb-audience-optout') !== '1';
        } catch {
            return false;
        }
    }

    if (!mayMeasure() || document.querySelector('script[src="/_vercel/insights/script.js"]')) return;
    window.va = window.va || function () {
        (window.vaq = window.vaq || []).push(arguments);
    };
    window.va('beforeSend', event => {
        if (event.type !== 'pageview' || !mayMeasure()) return null;
        return { ...event, url: location.origin + '/' };
    });
    const script = document.createElement('script');
    script.src = '/_vercel/insights/script.js';
    script.defer = true;
    document.head.appendChild(script);
})();
