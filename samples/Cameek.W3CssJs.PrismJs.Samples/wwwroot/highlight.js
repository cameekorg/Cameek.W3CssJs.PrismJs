// A shadow root lets the gallery display independent Prism stylesheets side by side.
class PrismPreview extends HTMLElement {
    static observedAttributes = ['source', 'language', 'theme', 'numbers', 'first-line'];

    constructor() {
        super();
        const root = this.attachShadow({ mode: 'open' });
        this.stylesheet = document.createElement('link');
        this.stylesheet.rel = 'stylesheet';
        const numbers = document.createElement('link');
        numbers.rel = 'stylesheet';
        numbers.href = '_content/Cameek.W3CssJs.PrismJs/css/prism-line-numbers.min.css';
        const style = document.createElement('style');
        style.textContent = ':host{display:block;min-width:0}pre[class*="language-"]{box-sizing:border-box;margin:0;min-height:11rem;overflow:auto;border-radius:.4rem;font-size:.9rem}';
        this.pre = document.createElement('pre');
        this.pre.tabIndex = 0;
        root.append(this.stylesheet, numbers, style, this.pre);
    }

    connectedCallback() { this.scheduleRender(); }
    attributeChangedCallback() { this.scheduleRender(); }

    scheduleRender() {
        if (!this.isConnected || this.pending) return;
        this.pending = true;
        queueMicrotask(() => {
            this.pending = false;
            if (this.isConnected) this.render();
        });
    }

    render() {
        const theme = this.getAttribute('theme') || 'default';
        const filename = theme === 'default' ? 'prism.min.css' : `prism-${theme}.min.css`;
        const stylesheet = `_content/Cameek.W3CssJs.PrismJs/css/${filename}`;
        if (this.stylesheet.getAttribute('href') !== stylesheet) this.stylesheet.setAttribute('href', stylesheet);

        const language = this.getAttribute('language') || 'javascript';
        const code = document.createElement('code');
        code.className = `language-${language}`;
        code.textContent = this.getAttribute('source') || '';
        this.pre.className = this.getAttribute('numbers') === 'on' ? 'line-numbers' : '';
        this.pre.dataset.start = this.getAttribute('first-line') || '1';
        this.pre.replaceChildren(code);
        Prism.highlightElement(code);
    }
}

customElements.define('prism-preview', PrismPreview);
