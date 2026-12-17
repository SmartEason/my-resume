/* ==========================================================
   共用互動邏輯（中文版與英文版共用）
   - 啟用 tab 介面（無 JS 時內容預設全部展開）
   - 網址錨點：#about、#skills
   - 鍵盤操作：左右方向鍵、Home、End
   - 語言切換連結會帶上目前的錨點
   ========================================================== */
(function () {
    'use strict';

    // 盡早標記 JS 已啟用，讓 CSS 顯示 tab 列
    document.documentElement.classList.add('js');

    document.addEventListener('DOMContentLoaded', init);

    function init() {
        var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
        if (!tabs.length) { return; }

        var langLinks = Array.prototype.slice.call(
            document.querySelectorAll('.lang-switch a:not([aria-current])')
        );

        function panelOf(tab) {
            return document.getElementById(tab.getAttribute('aria-controls'));
        }

        function tabFromHash() {
            var name = window.location.hash.replace('#', '');
            for (var i = 0; i < tabs.length; i++) {
                if (tabs[i].getAttribute('data-hash') === name) { return tabs[i]; }
            }
            return null;
        }

        // 語言切換連結：保留目前分頁
        function syncLangLinks() {
            langLinks.forEach(function (link) {
                if (!link.hasAttribute('data-base')) {
                    link.setAttribute('data-base', link.getAttribute('href'));
                }
                link.setAttribute('href', link.getAttribute('data-base') + window.location.hash);
            });
        }

        function select(tab, options) {
            options = options || {};
            tabs.forEach(function (t) {
                var active = (t === tab);
                t.setAttribute('aria-selected', active ? 'true' : 'false');
                t.setAttribute('tabindex', active ? '0' : '-1');
                t.classList.toggle('active', active);
                panelOf(t).hidden = !active;
            });
            if (options.focus) { tab.focus(); }
            if (options.updateHash && window.history && window.history.replaceState) {
                window.history.replaceState(null, '', '#' + tab.getAttribute('data-hash'));
            }
            syncLangLinks();
        }

        tabs.forEach(function (tab, index) {
            tab.addEventListener('click', function () {
                select(tab, { updateHash: true });
            });

            tab.addEventListener('keydown', function (event) {
                var target = null;
                if (event.key === 'ArrowRight') { target = tabs[(index + 1) % tabs.length]; }
                else if (event.key === 'ArrowLeft') { target = tabs[(index - 1 + tabs.length) % tabs.length]; }
                else if (event.key === 'Home') { target = tabs[0]; }
                else if (event.key === 'End') { target = tabs[tabs.length - 1]; }
                if (target) {
                    event.preventDefault();
                    select(target, { focus: true, updateHash: true });
                }
            });
        });

        window.addEventListener('hashchange', function () {
            var tab = tabFromHash();
            if (tab) { select(tab); }
        });

        // 初始狀態：依網址錨點，沒有錨點就顯示第一個分頁（不改寫網址）
        select(tabFromHash() || tabs[0]);
    }
})();
