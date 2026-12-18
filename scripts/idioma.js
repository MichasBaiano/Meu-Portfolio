// ---------- Idiomas: português (no HTML), inglês e espanhol ----------
// Cada página carrega antes um arquivo em scripts/idiomas/ com window.TRADUCOES = { en: {...}, es: {...} }.
// Elementos com data-i18n="chave" trocam o conteúdo; com data-i18n-attr="chave" trocam atributos (alt, aria-label...).
(function () {
    const IDIOMAS = ['pt', 'en', 'es'];
    const LANG_HTML = { pt: 'pt-BR', en: 'en', es: 'es' };
    const T = window.TRADUCOES || { en: {}, es: {} };

    // Guarda o português original de cada chave (os clones do carrossel reaproveitam a mesma chave)
    const ptTexto = {};
    const ptAttr = {};
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.dataset.i18n;
        if (!(k in ptTexto)) ptTexto[k] = el.innerHTML;
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
        const k = el.dataset.i18nAttr;
        if (k in ptAttr) return;
        const nomes = Object.keys((T.en && T.en[k]) || (T.es && T.es[k]) || {});
        ptAttr[k] = {};
        nomes.forEach(a => { ptAttr[k][a] = el.getAttribute(a); });
    });
    const ptTitulo = document.title;

    function inicial() {
        let salvo = null;
        try { salvo = localStorage.getItem('idioma'); } catch (e) { /* sem localStorage */ }
        if (IDIOMAS.includes(salvo)) return salvo;
        const nav = (navigator.language || 'pt').slice(0, 2).toLowerCase();
        return IDIOMAS.includes(nav) ? nav : 'pt';
    }

    let atual = 'pt';

    function aplicar(idioma) {
        if (!IDIOMAS.includes(idioma)) idioma = 'pt';
        atual = idioma;
        const dic = idioma === 'pt' ? null : (T[idioma] || {});
        document.documentElement.lang = LANG_HTML[idioma];

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.dataset.i18n;
            const novo = dic && typeof dic[k] === 'string' ? dic[k] : ptTexto[k];
            if (novo !== undefined && el.innerHTML !== novo) el.innerHTML = novo;
        });
        document.querySelectorAll('[data-i18n-attr]').forEach(el => {
            const k = el.dataset.i18nAttr;
            const orig = ptAttr[k] || {};
            Object.keys(orig).forEach(a => {
                const novo = dic && dic[k] && dic[k][a] !== undefined ? dic[k][a] : orig[a];
                if (novo !== null && novo !== undefined) el.setAttribute(a, novo);
            });
        });
        document.title = (dic && dic._titulo) || ptTitulo;

        document.querySelectorAll('[data-idioma]').forEach(b => {
            const ativo = b.dataset.idioma === idioma;
            b.classList.toggle('ativo', ativo);
            b.setAttribute('aria-pressed', String(ativo));
        });
        document.dispatchEvent(new CustomEvent('idioma', { detail: idioma }));
    }

    window.Idioma = {
        atual: () => atual,
        // Escolhe o texto do idioma atual em um objeto { pt, en, es }
        t: obj => (obj && (obj[atual] !== undefined ? obj[atual] : obj.pt)),
        mudar: idioma => {
            try { localStorage.setItem('idioma', idioma); } catch (e) { /* sem localStorage */ }
            aplicar(idioma);
        }
    };

    document.querySelectorAll('[data-idioma]').forEach(b => {
        b.addEventListener('click', () => window.Idioma.mudar(b.dataset.idioma));
    });

    aplicar(inicial());
})();
