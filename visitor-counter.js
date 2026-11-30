// ♥─────────────────────────────────────────────♥
//   this is a counter for all static pages, just add
//   to any repo set and add the script to the html file
// ♥─────────────────────────────────────────────♥



(function () {
    const NAMESPACE = 'whoniverse-dev-tracker'; // Change per project group if desired
    const rawKey = (window.location.hostname + window.location.pathname)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'local-preview';

    const host = ['https://api', 'counterapi', 'dev'].join('.');
    const path = ['', 'v1', NAMESPACE, rawKey, 'up'].join('/');
    const apiUrl = host + path;


    async function updateVisitorCount() {
        let targetEl = document.getElementById('visitor-count');

        // If the page doesn't have a custom #visitor-count element, create a subtle footer badge
        if (!targetEl) {
            const footer = document.createElement('div');
            footer.style.cssText = 'margin-top: 30px; padding-top: 12px; border-top: 1px dashed currentColor; font-size: 0.85rem; opacity: 0.85; text-align: right;';
            footer.innerHTML = 'TERMINAL ACCESS LOGS: <span id="visitor-count">SYNCING...</span>';
            const container = document.querySelector('.terminal') || document.body;
            container.appendChild(footer);
            targetEl = document.getElementById('visitor-count');
        }

        try {
            const response = await fetch(apiUrl);
            if (!response.ok) throw new Error(`Counter status: ${response.status}`);
            const data = await response.json();
            targetEl.textContent = Number(data.count).toLocaleString();
        } catch (err) {
            targetEl.textContent = 'OFFLINE';
            console.error('Visitor counter error:', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateVisitorCount);
    } else {
        updateVisitorCount();
    }
})();