(function() {
    // 1. Tự động tải thư viện petite-vue
    const script = document.createElement('script');
    script.src = "https://unpkg.com/petite-vue@0.2.2/dist/petite-vue.iife.js";
    script.onload = init;
    document.head.appendChild(script);

    // 2. CSS tối giản
    const css = `
        .search-input { padding: 8px; width: 250px; border: 1px solid #ccc; border-radius: 4px; }
        .search-input:focus { outline: none; border-color: #42b883; }
    `;

    // 3. Logic & Giao diện
    const SearchComponent = () => ({
        $template: `
            <div>
                <input class="search-input" v-model="q" @input="doSearch">
                <p v-if="loading">loading</p>
                <ul>
                    <li v-for="u in results">{{ u.name }} - {{ u.email }}</li>
                </ul>
            </div>
        `,
        q: '',
        results: [],
        loading: false,
        async doSearch() {
            if (!this.q.trim()) return this.results = [];
            this.loading = true;
            try {
                const r = await fetch(`https://jsonplaceholder.typicode.com/users?q=${this.q}`);
                this.results = await r.json();
            } finally {
                this.loading = false;
            }
        }
    });

    // 4. Khởi tạo
    function init() {
        const el = document.querySelector('#search-app');
        if (el) {
            const style = document.createElement('style');
            style.innerHTML = css;
            document.head.appendChild(style);
            
            el.innerHTML = `<div v-scope="SearchComponent()"></div>`;
            PetiteVue.createApp({ SearchComponent }).mount('#search-app');
        }
    }
})();