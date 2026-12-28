const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/bootstrap-BIVvz91K.js", "css/bootstrap-BKYB3MTI.css"]))) => i.map(i => d[i]);
! function() {
    const e = document.createElement("link").relList;
    if (!(e && e.supports && e.supports("modulepreload"))) {
        for (const e of document.querySelectorAll('link[rel="modulepreload"]')) t(e);
        new MutationObserver(e => {
            for (const n of e)
                if ("childList" === n.type)
                    for (const e of n.addedNodes) "LINK" === e.tagName && "modulepreload" === e.rel && t(e)
        }).observe(document, {
            childList: !0,
            subtree: !0
        })
    }

    function t(e) {
        if (e.ep) return;
        e.ep = !0;
        const t = function(e) {
            const t = {};
            return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), "use-credentials" === e.crossOrigin ? t.credentials = "include" : "anonymous" === e.crossOrigin ? t.credentials = "omit" : t.credentials = "same-origin", t
        }(e);
        fetch(e.href, t)
    }
}();
const e = {},
    t = function(t, n, r) {
        let o = Promise.resolve();
        if (n && n.length > 0) {
            document.getElementsByTagName("link");
            const t = document.querySelector("meta[property=csp-nonce]"),
                r = (null == t ? void 0 : t.nonce) || (null == t ? void 0 : t.getAttribute("nonce"));
            o = Promise.allSettled(n.map(t => {
                if ((t = function(e) {
                        return "/" + e
                    }(t)) in e) return;
                e[t] = !0;
                const n = t.endsWith(".css"),
                    o = n ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${t}"]${o}`)) return;
                const i = document.createElement("link");
                return i.rel = n ? "stylesheet" : "modulepreload", n || (i.as = "script"), i.crossOrigin = "", i.href = t, r && i.setAttribute("nonce", r), document.head.appendChild(i), n ? new Promise((e, n) => {
                    i.addEventListener("load", e), i.addEventListener("error", () => n(new Error(`Unable to preload CSS for ${t}`)))
                }) : void 0
            }))
        }

        function i(e) {
            const t = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e
        }
        return o.then(e => {
            for (const t of e || []) "rejected" === t.status && i(t.reason);
            return t().catch(i)
        })
    };
! function() {
    const e = new URLSearchParams(window.location.search),
        n = e.get("tenantId"),
        r = e.get("type");

    function o() {
        document.body.innerHTML = "", setTimeout(() => {
            var e;
            null == (e = window.parent) || e.postMessage({
                height: 1,
                width: 1,
                appType: "LsqConverseBot"
            }, "*")
        }, 1e3)
    }
    if (!n) return void o();
    const i = "EMULATOR" === r ? ["leadsquared.com", "lsq-staging.com", "crm4b2c.com"] : {
            70150: ["help.leadsquared.com", "lsq-staging.com", "crm4b2c.com", "marketxpander.net", "stg-helpsited-staging.kinsta.cloud", "supportb.kinsta.cloud"]
        }[n],
        s = (c = document.referrer) ? c.replace(/^https?:\/\//, "").split("/")[0].split(":")[0] : null;
    var c;
    !i || 0 === i.length || function(e, t) {
        if (!e) return !1;
        for (const n of t)
            if (e === n || e.slice(-(n.length + 1)) === "." + n) return !0;
        return !1
    }(s, i) ? async function() {
        await t(() =>
            import ("./bootstrap-BIVvz91K.js").then(e => e.A), __vite__mapDeps([0, 1]))
    }() : o()
}();
export {
    t as _
};