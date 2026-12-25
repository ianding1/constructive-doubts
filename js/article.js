(function () {
    var content = document.querySelector('.content');

    // Formulas
    if (window.renderMathInElement) {
        renderMathInElement(content, {
            delimiters: [
                {left: '$$', right: '$$', display: true},
                {left: '\\[', right: '\\]', display: true},
                {left: '\\(', right: '\\)', display: false},
                {left: '$', right: '$', display: false}
            ],
            throwOnError: false
        });
        // Keep punctuation on the same line as the formula before it.
        content.querySelectorAll('.katex').forEach(function (math) {
            if (math.parentNode.classList.contains('katex-display')) return;
            // Do not break a short formula such as a+b across two lines.
            if (math.getBoundingClientRect().width < 160) math.style.whiteSpace = 'nowrap';
            var node = math.parentNode.childNodes.length === 1 ? math.parentNode : math;
            var text = node.nextSibling;
            var tail = text && text.nodeType === 3 && /^[^\s]{1,3}(?=\s|$)/.exec(text.data);
            if (!tail || math.style.whiteSpace !== 'nowrap') return;
            var span = document.createElement('span');
            span.className = 'nowrap';
            node.parentNode.insertBefore(span, node);
            text.splitText(tail[0].length);
            span.appendChild(node);
            span.appendChild(text);
        });
    }

    // Table of contents, built from the highest level of headings in use
    var toc = document.querySelector('.toc');
    var heads = content.querySelectorAll('h1[id]');
    if (heads.length < 2) heads = content.querySelectorAll('h2[id]');
    if (heads.length < 2) heads = content.querySelectorAll('h3[id]');
    if (heads.length < 4) return;
    var links = Array.prototype.map.call(heads, function (h) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + h.id;
        a.textContent = h.textContent;
        li.appendChild(a);
        toc.querySelector('ol').appendChild(li);
        return a;
    });
    var wide = window.matchMedia('(min-width: 1240px)');
    function fit() { toc.open = wide.matches; }
    fit();
    wide.addEventListener('change', fit);
    toc.hidden = false;
    toc.addEventListener('click', function (e) {
        if (e.target.tagName === 'A' && !wide.matches) toc.open = false;
    });

    // Mark the section being read
    var waiting = false;
    function mark() {
        waiting = false;
        var now = -1;
        heads.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) now = i; });
        links.forEach(function (a, i) {
            if (i === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
    }
    window.addEventListener('scroll', function () {
        if (!waiting) { waiting = true; requestAnimationFrame(mark); }
    }, {passive: true});
    mark();
})();
