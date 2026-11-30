// ♥─────────────────────────────────────────────♥
//   this is a counter for all static pages, just add
//   to any repo set and add the script to the html file
// ♥─────────────────────────────────────────────♥

(function () {
    // Automatically builds a unique key from your site's domain and path
    const rawKey = ('whoniverse_' + window.location.hostname + '_' + window.location.pathname)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '_')
        .replace(/_+/g, '_')
        .replace(/^_|_$/g, '') || 'local_preview';

    const host = ['https://countapi', 'mileshilliard', 'com'].join('.');
    const path = ['', 'api', 'v1', 'hit', rawKey].join('/');
    const apiUrl = host + path;

    async function updateVisitorCount() {
        let targetEl = document.getElementById('visitor-count');

        // Automatically appends a matching footer bar if no #visitor-count span exists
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
            
            if (data && data.value !== undefined) {
                targetEl.textContent = Number(data.value).toLocaleString();
            } else {
                throw new Error('Invalid counter payload');
            }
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