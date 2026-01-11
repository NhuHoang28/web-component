(function() {
    const css = `
        .search-input { padding: 8px; width: 250px; border: 1px solid #ccc; }
        .search-input:focus { outline: none; border-color: #42b883; }
        .item { padding: 8px; border-bottom: 1px solid #eee; }
        .status { color: #888; margin: 5px 0; }
    `;

    function init() {
        const root = document.querySelector('#search-app');

        // CSS & HTML
        document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
        root.innerHTML = `
            <input class="search-input" type="text" placeholder="Tìm kiếm...">
            <div class="status"></div>
            <div class="list"></div>
        `;

        const input = root.querySelector('input');
        const list = root.querySelector('.list');
        const status = root.querySelector('.status');
        let timer;

        input.oninput = (e) => {
            const val = e.target.value.trim();
            clearTimeout(timer);
            if (!val) return (list.innerHTML = status.textContent = '');

            timer = setTimeout(async () => {
                status.textContent = 'loading';
                try {
                    const res = await fetch(`https://jsonplaceholder.typicode.com/users?q=${val}`);
                    const data = await res.json();
                    
                    status.textContent = data.length ? `total ${data.length} items` : 'no data';
                    list.innerHTML = data.map(u => `<div class="item"><strong>${u.name}</strong><br />${u.email}</div>`).join('');
                } catch {
                    status.textContent = 'error';
                }
            }, 500);
        };
    }

    document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();