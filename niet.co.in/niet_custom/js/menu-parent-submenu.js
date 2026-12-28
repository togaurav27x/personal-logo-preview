/*
 * NIET custom: header menu item that has BOTH its own page and a sub-menu.
 * Item handled: Infrastructure > Campus Facilities  (page /infrastructure/campus-facilities)
 *
 * Problem: on desktop, clicking "Campus Facilities" opened its page, so its sub-menu
 * (Hostel Facilities, Other Facilities) could not be used. On mobile the item had no link,
 * so the Campus Facilities page itself could not be reached.
 *
 * Fix (no CMS, database, slug or URL change):
 *  - Desktop: a normal click on "Campus Facilities" opens its sub-menu (main.js does the opening)
 *    instead of leaving the page. Ctrl/Shift/middle click still open the page as before.
 *  - Desktop + mobile: "Campus Facilities" is added as the first entry of its sub-menu, linking to
 *    the main page.
 *
 * Loaded from app/Views/frontend/includes/footer.php (one line after main.js, NEW CODE block).
 * To switch it off: delete that one line. To add another item later: add its path to PARENT_PATHS.
 */
(function() {
    'use strict';

    // Path of every parent item to handle (without domain, without trailing slash).
    var PARENT_PATHS = ['/infrastructure/campus-facilities'];

    function cleanPath(href) {
        try {
            return new URL(href, window.location.href).pathname.replace(/\/+$/, '').toLowerCase();
        } catch (e) {
            return '';
        }
    }

    function isParentPath(href) {
        var p = cleanPath(href);
        for (var i = 0; i < PARENT_PATHS.length; i++) {
            // endsWith, so it also works when the site runs in a sub-folder (for example on localhost)
            if (p.slice(-PARENT_PATHS[i].length) === PARENT_PATHS[i]) {
                return true;
            }
        }
        return false;
    }

    function labelOf(link) {
        return (link.textContent || '').replace(/\s+/g, ' ').trim();
    }

    function init() {
        var pageUrls = {}; // label -> page URL, taken from the desktop menu (used for mobile)

        // ---- Desktop menu (header.php / inner_header.php): ul.sublevel-2 > li.has-submenu > a + ul.sublevel-3
        var desktopLinks = document.querySelectorAll('ul.sublevel-2 > li.has-submenu > a[href]');
        for (var i = 0; i < desktopLinks.length; i++) {
            var link = desktopLinks[i];
            var sub = null;
            for (var c = link.parentNode.firstElementChild; c; c = c.nextElementSibling) {
                if (c.matches('ul.sublevel-3')) {
                    sub = c;
                    break;
                }
            }
            if (!sub || !isParentPath(link.href)) {
                continue;
            }
            pageUrls[labelOf(link)] = link.href;

            if (!sub.hasAttribute('data-niet-overview')) {
                var overview = document.createElement('a');
                overview.href = link.href;
                overview.textContent = labelOf(link);
                sub.insertBefore(overview, sub.firstChild);
                sub.setAttribute('data-niet-overview', '1');
            }

            link.addEventListener('click', function(e) {
                if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) {
                    return; // let the browser open the page in a new tab/window as usual
                }
                e.preventDefault(); // stay on the page; main.js opens the sub-menu on the same click
            });
        }

        // ---- Mobile menu (footer.php): li > a[href^="javascript"] + ul.sub_menu
        var mobileLinks = document.querySelectorAll('ul.sub_menu > li > a[href^="javascript"]');
        for (var j = 0; j < mobileLinks.length; j++) {
            var mLink = mobileLinks[j];
            var url = pageUrls[labelOf(mLink)];
            var mSub = mLink.nextElementSibling;
            if (!url || !mSub || !mSub.matches('ul.sub_menu') || mSub.hasAttribute('data-niet-overview')) {
                continue;
            }
            var li = document.createElement('li');
            li.className = 'menu_item';
            var a = document.createElement('a');
            a.href = url;
            a.textContent = labelOf(mLink);
            li.appendChild(a);
            mSub.insertBefore(li, mSub.firstChild);
            mSub.setAttribute('data-niet-overview', '1');
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();