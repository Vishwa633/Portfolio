(() => {
    'use strict';
    const projects = window.PORTFOLIO_PROJECTS || [];
    const id = new URLSearchParams(location.search).get('project');
    const index = projects.findIndex(project => project.id === id);
    const status = document.getElementById('page-status');
    const el = id => document.getElementById(id);
    if (index < 0) {
        document.title = 'Project not found | Vishwa Nethsara';
        status.textContent = 'This project could not be found. Use “All projects” to explore the portfolio.';
        return;
    }
    const project = projects[index];
    document.documentElement.style.setProperty('--accent', project.accent);
    document.title = `${project.title} | Vishwa Nethsara`;
    document.querySelector('meta[name="description"]').content = project.summary;
    el('project-title').textContent = project.title;
    el('project-category').textContent = project.category;
    el('project-summary').textContent = project.summary;
    el('project-focus').textContent = project.focus;
    el('project-source').href = project.source;
    const appendText = (parent, tag, text) => {
        const node = document.createElement(tag);
        node.textContent = text;
        parent.append(node);
        return node;
    };
    project.overview.forEach(text => appendText(el('project-overview'), 'p', text));
    project.features.forEach(text => appendText(el('project-features'), 'li', text));
    project.steps.forEach(text => appendText(el('project-steps'), 'li', text));
    project.tech.forEach(text => appendText(el('project-stack'), 'li', text));
    if (project.contribution) {
        el('project-contribution').textContent = project.contribution;
        el('contribution-section').hidden = false;
    }
    const addAction = (label, href, secondary = false) => {
        const link = appendText(el('project-actions'), 'a', label + ' ↗');
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.className = 'detail-button' + (secondary ? ' secondary' : '');
    };
    addAction('Source code', project.source, true);
    if (project.demo) addAction(project.demoLabel, project.demo);
    for (const [elementId, offset] of [['previous-project', -1], ['next-project', 1]]) {
        const adjacent = projects[(index + offset + projects.length) % projects.length];
        el(elementId).href = `project.html?project=${encodeURIComponent(adjacent.id)}`;
        el(elementId).querySelector('strong').textContent = adjacent.title;
    }
    const galleryImages = project.gallery || [];
    const imageUrl = src => new URL(src, document.baseURI).href;
    const slides = project.cover
        ? [project.cover, ...galleryImages.filter(slide => imageUrl(slide.src) !== imageUrl(project.cover.src))]
        : galleryImages;
    const gallery = el('project-gallery');
    if (slides.length) {
        el('detail-hero').classList.add('has-gallery');
        let current = 0;
        const image = el('gallery-image');
        const dialog = el('image-dialog');
        const thumbnails = el('gallery-thumbnails');
        const buttons = [];
        slides.forEach((slide, slideIndex) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'gallery-thumbnail';
            button.setAttribute('aria-label', `View screenshot ${slideIndex + 1}: ${slide.title}`);
            button.setAttribute('aria-pressed', 'false');
            const thumbnail = document.createElement('img');
            thumbnail.src = slide.src;
            thumbnail.alt = '';
            thumbnail.loading = 'lazy';
            thumbnail.decoding = 'async';
            button.append(thumbnail);
            button.addEventListener('click', () => show(slideIndex));
            thumbnails.append(button);
            buttons.push(button);
        });
        function show(slideIndex) {
            current = (slideIndex + slides.length) % slides.length;
            const slide = slides[current];
            el('image-error').hidden = true;
            image.src = slide.src;
            image.alt = `${project.title} — ${slide.title}`;
            el('gallery-title').textContent = slide.title;
            el('gallery-caption').textContent = slide.caption;
            const counter = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
            el('gallery-count').textContent = counter;
            el('fullscreen-title').textContent = `${slide.title} · ${counter}`;
            el('fullscreen-image').src = slide.src;
            el('fullscreen-image').alt = image.alt;
            buttons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === current)));
            // Reveal the active thumbnail without moving the page vertically.
            const button = buttons[current];
            if (button.offsetLeft < thumbnails.scrollLeft) thumbnails.scrollLeft = button.offsetLeft;
            else if (button.offsetLeft + button.offsetWidth > thumbnails.scrollLeft + thumbnails.clientWidth) thumbnails.scrollLeft = button.offsetLeft + button.offsetWidth - thumbnails.clientWidth;
        }
        image.addEventListener('error', () => { el('image-error').hidden = false; });
        image.addEventListener('load', () => { el('image-error').hidden = true; });
        for (const name of ['gallery-prev', 'fullscreen-prev']) {
            el(name).disabled = slides.length < 2;
            el(name).addEventListener('click', () => show(current - 1));
        }
        for (const name of ['gallery-next', 'fullscreen-next']) {
            el(name).disabled = slides.length < 2;
            el(name).addEventListener('click', () => show(current + 1));
        }
        el('gallery-expand').addEventListener('click', () => dialog.showModal());
        el('fullscreen-close').addEventListener('click', () => dialog.close());
        document.addEventListener('keydown', event => {
            if (!dialog.open && !gallery.contains(document.activeElement)) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault();
                show(current + (event.key === 'ArrowRight' ? 1 : -1));
            }
        });
        for (const stage of [el('gallery-stage'), dialog.querySelector('.fullscreen-stage')]) {
            let start = null;
            stage.addEventListener('pointerdown', event => {
                if (event.pointerType !== 'mouse' && !event.target.closest('button')) start = {x:event.clientX, y:event.clientY};
            });
            stage.addEventListener('pointerup', event => {
                if (!start) return;
                const dx = event.clientX - start.x;
                const dy = event.clientY - start.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
                start = null;
            });
            stage.addEventListener('pointercancel', () => { start = null; });
        }
        gallery.hidden = false;
        show(0);
    }
    status.hidden = true;
    el('project-article').hidden = false;
})();
