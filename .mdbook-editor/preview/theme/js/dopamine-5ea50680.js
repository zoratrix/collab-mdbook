/* Небольшие улучшения светлой темы. Без внешних зависимостей. */
(function () {
    'use strict';

    let scheduleCyrillicSearch = null;

    // Тема намеренно только светлая. Старый выбор тёмной темы из localStorage не должен её перебивать.
    try {
        const savedTheme = localStorage.getItem('mdbook-theme');
        if (savedTheme && savedTheme !== 'light') localStorage.removeItem('mdbook-theme');
    } catch (e) { /* localStorage может быть недоступен */ }

    function localizeAlertTitles() {
        const labels = {
            note: 'Заметка',
            tip: 'Совет',
            important: 'Важно',
            warning: 'Осторожно',
            caution: 'Внимание'
        };
        document.querySelectorAll('blockquote.blockquote-tag').forEach(function (block) {
            const title = block.querySelector(':scope > .blockquote-tag-title');
            if (!title) return;
            const kindClass = Array.from(block.classList).find(function (name) {
                return name.indexOf('blockquote-tag-') === 0 && name !== 'blockquote-tag-title';
            });
            if (!kindClass) return;
            const label = labels[kindClass.slice('blockquote-tag-'.length)];
            if (!label) return;
            const textNode = Array.from(title.childNodes).find(function (node) {
                return node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '';
            });
            if (textNode) textNode.textContent = ' ' + label;
            else title.appendChild(document.createTextNode(' ' + label));
        });
    }

    // Встроенный поиск mdBook выводит заголовок результатов по-английски.
    function localizeSearchHeader() {
        const header = document.getElementById('mdbook-searchresults-header');
        if (!header) return;
        function translate() {
            const text = header.textContent.trim();
            if (!text) return;
            let match = text.match(/^No search results for '(.*)'\.$/s);
            if (match) {
                header.textContent = 'Ничего не найдено по запросу «' + match[1] + '».';
                if (scheduleCyrillicSearch) scheduleCyrillicSearch();
                return;
            }
            match = text.match(/^(\d+) search results? for '(.*)':$/s);
            if (match) {
                const noun = match[1] === '1' ? 'Нашёлся 1 результат' : 'Найдено результатов: ' + match[1];
                header.textContent = noun + ' по запросу «' + match[2] + '»:';
            }
        }
        new MutationObserver(translate).observe(header, { childList: true, characterData: true, subtree: true });
        translate();
    }

    // mdBook 0.5.x строит поисковый индекс с английским токенизатором: русские
    // слова не попадают в индекс, хотя исходные тексты документов доступны.
    // Небольшой запасной поиск по этим текстам возвращает кириллице поиск.
    function initCyrillicSearchFallback() {
        const input = document.getElementById('mdbook-searchbar');
        const results = document.getElementById('mdbook-searchresults');
        const outer = document.getElementById('mdbook-searchresults-outer');
        const header = document.getElementById('mdbook-searchresults-header');
        const form = document.getElementById('mdbook-searchbar-outer');
        if (!input || !results || !outer || !header || !form) return;

        const hasCyrillic = /[А-Яа-яЁё]/;
        let appliedQuery = null;
        let scheduled = false;

        function escapeHTML(value) {
            return String(value).replace(/[&<>"']/g, function (ch) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
            });
        }
        function escapeRegExp(value) {
            return value.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
        }
        function normalize(value) {
            return String(value).toLocaleLowerCase('ru-RU').replace(/ё/g, 'е');
        }
        function countOccurrences(haystack, needle) {
            let count = 0;
            let from = 0;
            while ((from = haystack.indexOf(needle, from)) !== -1) {
                count += 1;
                from += needle.length;
            }
            return count;
        }
        function cleanBreadcrumbs(value) {
            const parts = String(value || '').split(/\s*»\s*/).map(function (part) {
                return part.trim().replace(/^\d+\.\s*/, '');
            }).filter(Boolean);
            return parts.filter(function (part, index) {
                return index === 0 || part !== parts[index - 1];
            }).join(' » ');
        }
        function tidyResultLinks() {
            results.querySelectorAll(':scope > li > a').forEach(function (link) {
                const cleaned = cleanBreadcrumbs(link.textContent);
                if (cleaned && cleaned !== link.textContent) link.textContent = cleaned;
            });
        }
        function makeTeaser(body, terms) {
            if (!body) return '';
            const lower = normalize(body);
            let pos = -1;
            terms.forEach(function (term) {
                const at = lower.indexOf(term);
                if (at !== -1 && (pos === -1 || at < pos)) pos = at;
            });
            if (pos === -1) pos = 0;
            let start = Math.max(0, pos - 76);
            if (start > 0) {
                const space = lower.lastIndexOf(' ', start);
                if (space > start - 28) start = space + 1;
            }
            let end = Math.min(body.length, start + 250);
            if (end < body.length) {
                const space = lower.lastIndexOf(' ', end);
                if (space > pos) end = space;
            }
            let snippet = body.slice(start, end).trim();
            if (start > 0) snippet = '… ' + snippet;
            if (end < body.length) snippet += ' …';
            if (!terms.length) return escapeHTML(snippet);
            const pattern = new RegExp('(' + terms.map(escapeRegExp).join('|') + ')', 'giu');
            return escapeHTML(snippet).replace(pattern, '<em>$1</em>');
        }
        function run() {
            scheduled = false;
            const query = input.value.trim();
            if (!query || !hasCyrillic.test(query)) {
                appliedQuery = null;
                return;
            }
            const data = window.search;
            if (!data || !data.index || !data.index.documentStore || !data.index.documentStore.docs) return;
            if (appliedQuery === query) return;

            const rawTerms = query.match(/[\p{L}\p{N}]+/gu) || [];
            const terms = rawTerms.map(normalize).filter(function (term) { return term.length > 0; });
            if (!terms.length) return;
            appliedQuery = query;

            const docs = data.index.documentStore.docs;
            const urls = data.doc_urls || [];
            const matches = [];
            Object.keys(docs).forEach(function (id) {
                const doc = docs[id];
                const title = normalize(doc.title || '');
                const crumbs = normalize(doc.breadcrumbs || '');
                const body = normalize(doc.body || '');
                const haystack = title + ' ' + crumbs + ' ' + body;
                if (!terms.every(function (term) { return haystack.indexOf(term) !== -1; })) return;
                let score = 0;
                terms.forEach(function (term) {
                    score += countOccurrences(title, term) * 8;
                    score += countOccurrences(crumbs, term) * 3;
                    score += countOccurrences(body, term);
                });
                matches.push({ id: id, doc: doc, score: score });
            });
            matches.sort(function (a, b) { return b.score - a.score || Number(a.id) - Number(b.id); });
            const limit = (data.results_options && data.results_options.limit_results) || 30;
            const found = matches.slice(0, limit);

            results.textContent = '';
            found.forEach(function (item, index) {
                const url = String(urls[Number(item.id)] || '');
                const hashAt = url.indexOf('#');
                const file = hashAt === -1 ? url : url.slice(0, hashAt);
                const anchor = hashAt === -1 ? '' : url.slice(hashAt);
                const root = typeof path_to_root === 'string' ? path_to_root : '';
                const href = root + file + '?highlight=' + encodeURIComponent(rawTerms.join(' ')) + anchor;
                const li = document.createElement('li');
                const link = document.createElement('a');
                link.href = href;
                link.textContent = cleanBreadcrumbs(item.doc.breadcrumbs) || item.doc.title || file;
                link.setAttribute('aria-details', 'mdbook-teaser_custom_' + index);
                const teaser = document.createElement('span');
                teaser.className = 'teaser';
                teaser.id = 'mdbook-teaser_custom_' + index;
                teaser.innerHTML = makeTeaser(item.doc.body || '', terms);
                li.appendChild(link);
                li.appendChild(teaser);
                results.appendChild(li);
            });

            if (found.length === 0) {
                header.textContent = 'Ничего не найдено по запросу «' + query + '».';
            } else if (found.length === 1) {
                header.textContent = 'Нашёлся 1 результат по запросу «' + query + '»:';
            } else {
                header.textContent = 'Найдено результатов: ' + found.length + ' по запросу «' + query + '»:';
            }
            tidyResultLinks();
            input.classList.add('active');
            outer.classList.remove('hidden');
            form.classList.remove('searching');
        }
        function schedule() {
            if (scheduled) return;
            scheduled = true;
            window.setTimeout(run, 0);
        }
        scheduleCyrillicSearch = schedule;
        // Если Deep link уже успел показать «ничего не найдено» до этого момента — пробуем снова.
        schedule();

        input.addEventListener('input', function () {
            appliedQuery = null;
            schedule();
        });
        input.addEventListener('keyup', function () {
            // Важно сбросить: встроенный обработчик сейчас очистит список и вернёт 0 результатов.
            appliedQuery = null;
            schedule();
        });
        // Встроенный обработчик мог только что очистить список — вернём наши результаты.
        new MutationObserver(function () {
            tidyResultLinks();
            const query = input.value.trim();
            if (hasCyrillic.test(query) && query !== appliedQuery) schedule();
        }).observe(results, { childList: true, subtree: true });
    }

    // Полоса прогресса сверху и маленький измеритель в сайдбаре.
    function initReadingProgress() {
        const fill = document.getElementById('reading-progress-fill');
        const meter = document.getElementById('reading-meter');
        const meterFill = document.getElementById('reading-meter-fill');
        const meterValue = document.getElementById('reading-meter-value');
        if (!fill && !meter) return;

        let scheduled = false;
        function update() {
            scheduled = false;
            const scroller = document.scrollingElement || document.documentElement;
            const viewport = scroller.clientHeight || window.innerHeight;
            const max = Math.max(0, scroller.scrollHeight - viewport);
            const raw = max > 1 ? (scroller.scrollTop / max) * 100 : 100;
            const percent = Math.min(100, Math.max(0, raw));
            if (fill) fill.style.width = percent.toFixed(2) + '%';
            if (meterFill) meterFill.style.width = percent.toFixed(2) + '%';
            if (meterValue) meterValue.textContent = Math.round(percent) + '%';
            if (meter) {
                meter.setAttribute('aria-valuenow', String(Math.round(percent)));
                meter.setAttribute('aria-valuetext', 'Прочитано ' + Math.round(percent) + '%');
            }
        }
        function schedule() {
            if (scheduled) return;
            scheduled = true;
            window.requestAnimationFrame(update);
        }
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
        window.addEventListener('load', schedule);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
        update();
    }

    localizeAlertTitles();
    localizeSearchHeader();
    initCyrillicSearchFallback();
    initReadingProgress();
})();
