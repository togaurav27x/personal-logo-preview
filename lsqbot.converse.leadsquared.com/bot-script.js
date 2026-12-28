var Cy = Object.defineProperty;
var Is = Object.getOwnPropertySymbols;
var jy = Object.prototype.hasOwnProperty,
    Dy = Object.prototype.propertyIsEnumerable;
var Os = (N, m, k) => m in N ? Cy(N, m, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: k
    }) : N[m] = k,
    qe = (N, m) => {
        for (var k in m || (m = {})) jy.call(m, k) && Os(N, k, m[k]);
        if (Is)
            for (var k of Is(m)) Dy.call(m, k) && Os(N, k, m[k]);
        return N
    };
var Ee = (N, m, k) => new Promise((Ye, q) => {
    var Xe = Y => {
            try {
                ge(k.next(Y))
            } catch (oe) {
                q(oe)
            }
        },
        Je = Y => {
            try {
                ge(k.throw(Y))
            } catch (oe) {
                q(oe)
            }
        },
        ge = Y => Y.done ? Ye(Y.value) : Promise.resolve(Y.value).then(Xe, Je);
    ge((k = k.apply(N, m)).next())
});
(function() {
    "use strict";
    var N, m, k, Ye, q, Xe, Je, ge, Y, oe, Kr, Vr, Pe = {},
        Un = [],
        xs = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,
        Ze = Array.isArray;

    function Z(e, r) {
        for (var t in r) e[t] = r[t];
        return e
    }

    function zr(e) {
        e && e.parentNode && e.parentNode.removeChild(e)
    }

    function Ts(e, r, t) {
        var n, i, o, a = {};
        for (o in r) o == "key" ? n = r[o] : o == "ref" ? i = r[o] : a[o] = r[o];
        if (arguments.length > 2 && (a.children = arguments.length > 3 ? N.call(arguments, 2) : t), typeof e == "function" && e.defaultProps != null)
            for (o in e.defaultProps) a[o] === void 0 && (a[o] = e.defaultProps[o]);
        return Qe(e, a, n, i, null)
    }

    function Qe(e, r, t, n, i) {
        var o = {
            type: e,
            props: r,
            key: t,
            ref: n,
            __k: null,
            __: null,
            __b: 0,
            __e: null,
            __c: null,
            constructor: void 0,
            __v: i == null ? ++k : i,
            __i: -1,
            __u: 0
        };
        return i == null && m.vnode != null && m.vnode(o), o
    }

    function ae(e) {
        return e.children
    }

    function Re(e, r) {
        this.props = e, this.context = r
    }

    function _e(e, r) {
        if (r == null) return e.__ ? _e(e.__, e.__i + 1) : null;
        for (var t; r < e.__k.length; r++)
            if ((t = e.__k[r]) != null && t.__e != null) return t.__e;
        return typeof e.type == "function" ? _e(e) : null
    }

    function Ln(e) {
        var r, t;
        if ((e = e.__) != null && e.__c != null) {
            for (e.__e = e.__c.base = null, r = 0; r < e.__k.length; r++)
                if ((t = e.__k[r]) != null && t.__e != null) {
                    e.__e = e.__c.base = t.__e;
                    break
                }
            return Ln(e)
        }
    }

    function Mn(e) {
        (!e.__d && (e.__d = !0) && q.push(e) && !er.__r++ || Xe != m.debounceRendering) && ((Xe = m.debounceRendering) || Je)(er)
    }

    function er() {
        for (var e, r, t, n, i, o, a, s = 1; q.length;) q.length > s && q.sort(ge), e = q.shift(), s = q.length, e.__d && (t = void 0, i = (n = (r = e).__v).__e, o = [], a = [], r.__P && ((t = Z({}, n)).__v = n.__v + 1, m.vnode && m.vnode(t), qr(r.__P, t, n, r.__n, r.__P.namespaceURI, 32 & n.__u ? [i] : null, o, i == null ? _e(n) : i, !!(32 & n.__u), a), t.__v = n.__v, t.__.__k[t.__i] = t, Wn(o, t, a), t.__e != i && Ln(t)));
        er.__r = 0
    }

    function Nn(e, r, t, n, i, o, a, s, l, c, f) {
        var u, v, d, g, w, $, y = n && n.__k || Un,
            _ = r.length;
        for (l = Es(t, r, y, l, _), u = 0; u < _; u++)(d = t.__k[u]) != null && (v = d.__i == -1 ? Pe : y[d.__i] || Pe, d.__i = u, $ = qr(e, d, v, i, o, a, s, l, c, f), g = d.__e, d.ref && v.ref != d.ref && (v.ref && Yr(v.ref, null, d), f.push(d.ref, d.__c || g, d)), w == null && g != null && (w = g), 4 & d.__u || v.__k === d.__k ? l = Fn(d, l, e) : typeof d.type == "function" && $ !== void 0 ? l = $ : g && (l = g.nextSibling), d.__u &= -7);
        return t.__e = w, l
    }

    function Es(e, r, t, n, i) {
        var o, a, s, l, c, f = t.length,
            u = f,
            v = 0;
        for (e.__k = new Array(i), o = 0; o < i; o++)(a = r[o]) != null && typeof a != "boolean" && typeof a != "function" ? (l = o + v, (a = e.__k[o] = typeof a == "string" || typeof a == "number" || typeof a == "bigint" || a.constructor == String ? Qe(null, a, null, null, null) : Ze(a) ? Qe(ae, {
            children: a
        }, null, null, null) : a.constructor == null && a.__b > 0 ? Qe(a.type, a.props, a.key, a.ref ? a.ref : null, a.__v) : a).__ = e, a.__b = e.__b + 1, s = null, (c = a.__i = Ps(a, t, l, u)) != -1 && (u--, (s = t[c]) && (s.__u |= 2)), s == null || s.__v == null ? (c == -1 && (i > f ? v-- : i < f && v++), typeof a.type != "function" && (a.__u |= 4)) : c != l && (c == l - 1 ? v-- : c == l + 1 ? v++ : (c > l ? v-- : v++, a.__u |= 4))) : e.__k[o] = null;
        if (u)
            for (o = 0; o < f; o++)(s = t[o]) != null && !(2 & s.__u) && (s.__e == n && (n = _e(s)), Kn(s, s));
        return n
    }

    function Fn(e, r, t) {
        var n, i;
        if (typeof e.type == "function") {
            for (n = e.__k, i = 0; n && i < n.length; i++) n[i] && (n[i].__ = e, r = Fn(n[i], r, t));
            return r
        }
        e.__e != r && (r && e.type && !t.contains(r) && (r = _e(e)), t.insertBefore(e.__e, r || null), r = e.__e);
        do r = r && r.nextSibling; while (r != null && r.nodeType == 8);
        return r
    }

    function Ps(e, r, t, n) {
        var i, o, a = e.key,
            s = e.type,
            l = r[t];
        if (l === null && e.key == null || l && a == l.key && s == l.type && !(2 & l.__u)) return t;
        if (n > (l != null && !(2 & l.__u) ? 1 : 0))
            for (i = t - 1, o = t + 1; i >= 0 || o < r.length;) {
                if (i >= 0) {
                    if ((l = r[i]) && !(2 & l.__u) && a == l.key && s == l.type) return i;
                    i--
                }
                if (o < r.length) {
                    if ((l = r[o]) && !(2 & l.__u) && a == l.key && s == l.type) return o;
                    o++
                }
            }
        return -1
    }

    function Bn(e, r, t) {
        r[0] == "-" ? e.setProperty(r, t == null ? "" : t) : e[r] = t == null ? "" : typeof t != "number" || xs.test(r) ? t : t + "px"
    }

    function rr(e, r, t, n, i) {
        var o, a;
        e: if (r == "style")
            if (typeof t == "string") e.style.cssText = t;
            else {
                if (typeof n == "string" && (e.style.cssText = n = ""), n)
                    for (r in n) t && r in t || Bn(e.style, r, "");
                if (t)
                    for (r in t) n && t[r] == n[r] || Bn(e.style, r, t[r])
            }
        else if (r[0] == "o" && r[1] == "n") o = r != (r = r.replace(Y, "$1")), a = r.toLowerCase(), r = a in e || r == "onFocusOut" || r == "onFocusIn" ? a.slice(2) : r.slice(2), e.l || (e.l = {}), e.l[r + o] = t, t ? n ? t.u = n.u : (t.u = oe, e.addEventListener(r, o ? Vr : Kr, o)) : e.removeEventListener(r, o ? Vr : Kr, o);
        else {
            if (i == "http://www.w3.org/2000/svg") r = r.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
            else if (r != "width" && r != "height" && r != "href" && r != "list" && r != "form" && r != "tabIndex" && r != "download" && r != "rowSpan" && r != "colSpan" && r != "role" && r != "popover" && r in e) try {
                e[r] = t == null ? "" : t;
                break e
            } catch (s) {}
            typeof t == "function" || (t == null || t === !1 && r[4] != "-" ? e.removeAttribute(r) : e.setAttribute(r, r == "popover" && t == 1 ? "" : t))
        }
    }

    function Gn(e) {
        return function(r) {
            if (this.l) {
                var t = this.l[r.type + e];
                if (r.t == null) r.t = oe++;
                else if (r.t < t.u) return;
                return t(m.event ? m.event(r) : r)
            }
        }
    }

    function qr(e, r, t, n, i, o, a, s, l, c) {
        var f, u, v, d, g, w, $, y, _, p, h, b, S, E, T, U, ee, G = r.type;
        if (r.constructor != null) return null;
        128 & t.__u && (l = !!(32 & t.__u), o = [s = r.__e = t.__e]), (f = m.__b) && f(r);
        e: if (typeof G == "function") try {
            if (y = r.props, _ = "prototype" in G && G.prototype.render, p = (f = G.contextType) && n[f.__c], h = f ? p ? p.props.value : f.__ : n, t.__c ? $ = (u = r.__c = t.__c).__ = u.__E : (_ ? r.__c = u = new G(y, h) : (r.__c = u = new Re(y, h), u.constructor = G, u.render = As), p && p.sub(u), u.props = y, u.state || (u.state = {}), u.context = h, u.__n = n, v = u.__d = !0, u.__h = [], u._sb = []), _ && u.__s == null && (u.__s = u.state), _ && G.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Z({}, u.__s)), Z(u.__s, G.getDerivedStateFromProps(y, u.__s))), d = u.props, g = u.state, u.__v = r, v) _ && G.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), _ && u.componentDidMount != null && u.__h.push(u.componentDidMount);
            else {
                if (_ && G.getDerivedStateFromProps == null && y !== d && u.componentWillReceiveProps != null && u.componentWillReceiveProps(y, h), !u.__e && u.shouldComponentUpdate != null && u.shouldComponentUpdate(y, u.__s, h) === !1 || r.__v == t.__v) {
                    for (r.__v != t.__v && (u.props = y, u.state = u.__s, u.__d = !1), r.__e = t.__e, r.__k = t.__k, r.__k.some(function(ie) {
                            ie && (ie.__ = r)
                        }), b = 0; b < u._sb.length; b++) u.__h.push(u._sb[b]);
                    u._sb = [], u.__h.length && a.push(u);
                    break e
                }
                u.componentWillUpdate != null && u.componentWillUpdate(y, u.__s, h), _ && u.componentDidUpdate != null && u.__h.push(function() {
                    u.componentDidUpdate(d, g, w)
                })
            }
            if (u.context = h, u.props = y, u.__P = e, u.__e = !1, S = m.__r, E = 0, _) {
                for (u.state = u.__s, u.__d = !1, S && S(r), f = u.render(u.props, u.state, u.context), T = 0; T < u._sb.length; T++) u.__h.push(u._sb[T]);
                u._sb = []
            } else
                do u.__d = !1, S && S(r), f = u.render(u.props, u.state, u.context), u.state = u.__s; while (u.__d && ++E < 25);
            u.state = u.__s, u.getChildContext != null && (n = Z(Z({}, n), u.getChildContext())), _ && !v && u.getSnapshotBeforeUpdate != null && (w = u.getSnapshotBeforeUpdate(d, g)), U = f, f != null && f.type === ae && f.key == null && (U = Hn(f.props.children)), s = Nn(e, Ze(U) ? U : [U], r, t, n, i, o, a, s, l, c), u.base = r.__e, r.__u &= -161, u.__h.length && a.push(u), $ && (u.__E = u.__ = null)
        } catch (ie) {
            if (r.__v = null, l || o != null)
                if (ie.then) {
                    for (r.__u |= l ? 160 : 128; s && s.nodeType == 8 && s.nextSibling;) s = s.nextSibling;
                    o[o.indexOf(s)] = null, r.__e = s
                } else
                    for (ee = o.length; ee--;) zr(o[ee]);
            else r.__e = t.__e, r.__k = t.__k;
            m.__e(ie, r, t)
        } else o == null && r.__v == t.__v ? (r.__k = t.__k, r.__e = t.__e) : s = r.__e = Rs(t.__e, r, t, n, i, o, a, l, c);
        return (f = m.diffed) && f(r), 128 & r.__u ? void 0 : s
    }

    function Wn(e, r, t) {
        for (var n = 0; n < t.length; n++) Yr(t[n], t[++n], t[++n]);
        m.__c && m.__c(r, e), e.some(function(i) {
            try {
                e = i.__h, i.__h = [], e.some(function(o) {
                    o.call(i)
                })
            } catch (o) {
                m.__e(o, i.__v)
            }
        })
    }

    function Hn(e) {
        return typeof e != "object" || e == null || e.__b && e.__b > 0 ? e : Ze(e) ? e.map(Hn) : Z({}, e)
    }

    function Rs(e, r, t, n, i, o, a, s, l) {
        var c, f, u, v, d, g, w, $ = t.props,
            y = r.props,
            _ = r.type;
        if (_ == "svg" ? i = "http://www.w3.org/2000/svg" : _ == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), o != null) {
            for (c = 0; c < o.length; c++)
                if ((d = o[c]) && "setAttribute" in d == !!_ && (_ ? d.localName == _ : d.nodeType == 3)) {
                    e = d, o[c] = null;
                    break
                }
        }
        if (e == null) {
            if (_ == null) return document.createTextNode(y);
            e = document.createElementNS(i, _, y.is && y), s && (m.__m && m.__m(r, o), s = !1), o = null
        }
        if (_ == null) $ === y || s && e.data == y || (e.data = y);
        else {
            if (o = o && N.call(e.childNodes), $ = t.props || Pe, !s && o != null)
                for ($ = {}, c = 0; c < e.attributes.length; c++) $[(d = e.attributes[c]).name] = d.value;
            for (c in $)
                if (d = $[c], c != "children") {
                    if (c == "dangerouslySetInnerHTML") u = d;
                    else if (!(c in y)) {
                        if (c == "value" && "defaultValue" in y || c == "checked" && "defaultChecked" in y) continue;
                        rr(e, c, null, d, i)
                    }
                }
            for (c in y) d = y[c], c == "children" ? v = d : c == "dangerouslySetInnerHTML" ? f = d : c == "value" ? g = d : c == "checked" ? w = d : s && typeof d != "function" || $[c] === d || rr(e, c, d, $[c], i);
            if (f) s || u && (f.__html == u.__html || f.__html == e.innerHTML) || (e.innerHTML = f.__html), r.__k = [];
            else if (u && (e.innerHTML = ""), Nn(r.type == "template" ? e.content : e, Ze(v) ? v : [v], r, t, n, _ == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, o, a, o ? o[0] : t.__k && _e(t, 0), s, l), o != null)
                for (c = o.length; c--;) zr(o[c]);
            s || (c = "value", _ == "progress" && g == null ? e.removeAttribute("value") : g != null && (g !== e[c] || _ == "progress" && !g || _ == "option" && g != $[c]) && rr(e, c, g, $[c], i), c = "checked", w != null && w != e[c] && rr(e, c, w, $[c], i))
        }
        return e
    }

    function Yr(e, r, t) {
        try {
            if (typeof e == "function") {
                var n = typeof e.__u == "function";
                n && e.__u(), n && r == null || (e.__u = e(r))
            } else e.current = r
        } catch (i) {
            m.__e(i, t)
        }
    }

    function Kn(e, r, t) {
        var n, i;
        if (m.unmount && m.unmount(e), (n = e.ref) && (n.current && n.current != e.__e || Yr(n, null, r)), (n = e.__c) != null) {
            if (n.componentWillUnmount) try {
                n.componentWillUnmount()
            } catch (o) {
                m.__e(o, r)
            }
            n.base = n.__P = null
        }
        if (n = e.__k)
            for (i = 0; i < n.length; i++) n[i] && Kn(n[i], r, t || typeof e.type != "function");
        t || zr(e.__e), e.__c = e.__ = e.__e = void 0
    }

    function As(e, r, t) {
        return this.constructor(e, t)
    }

    function Xr(e, r, t) {
        var n, i, o, a;
        r == document && (r = document.documentElement), m.__ && m.__(e, r), i = (n = !1) ? null : r.__k, o = [], a = [], qr(r, e = r.__k = Ts(ae, null, [e]), i || Pe, Pe, r.namespaceURI, i ? null : r.firstChild ? N.call(r.childNodes) : null, o, i ? i.__e : r.firstChild, n, a), Wn(o, e, a)
    }
    N = Un.slice, m = {
        __e: function(e, r, t, n) {
            for (var i, o, a; r = r.__;)
                if ((i = r.__c) && !i.__) try {
                    if ((o = i.constructor) && o.getDerivedStateFromError != null && (i.setState(o.getDerivedStateFromError(e)), a = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, n || {}), a = i.__d), a) return i.__E = i
                } catch (s) {
                    e = s
                }
            throw e
        }
    }, k = 0, Ye = function(e) {
        return e != null && e.constructor == null
    }, Re.prototype.setState = function(e, r) {
        var t;
        t = this.__s != null && this.__s != this.state ? this.__s : this.__s = Z({}, this.state), typeof e == "function" && (e = e(Z({}, t), this.props)), e && Z(t, e), e != null && this.__v && (r && this._sb.push(r), Mn(this))
    }, Re.prototype.forceUpdate = function(e) {
        this.__v && (this.__e = !0, e && this.__h.push(e), Mn(this))
    }, Re.prototype.render = ae, q = [], Je = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, ge = function(e, r) {
        return e.__v.__b - r.__v.__b
    }, er.__r = 0, Y = /(PointerCapture)$|Capture$/i, oe = 0, Kr = Gn(!1), Vr = Gn(!0);
    var ks = 0;

    function ye(e, r, t, n, i, o) {
        r || (r = {});
        var a, s, l = r;
        if ("ref" in l)
            for (s in l = {}, r) s == "ref" ? a = r[s] : l[s] = r[s];
        var c = {
            type: e,
            props: l,
            key: t,
            ref: a,
            __k: null,
            __: null,
            __b: 0,
            __e: null,
            __c: null,
            constructor: void 0,
            __v: --ks,
            __i: -1,
            __u: 0,
            __source: i,
            __self: o
        };
        if (typeof e == "function" && (a = e.defaultProps))
            for (s in a) l[s] === void 0 && (l[s] = a[s]);
        return m.vnode && m.vnode(c), c
    }
    var tr, F, Jr, Vn, Zr = 0,
        zn = [],
        R = m,
        qn = R.__b,
        Yn = R.__r,
        Xn = R.diffed,
        Jn = R.__c,
        Zn = R.unmount,
        Qn = R.__;

    function ei(e, r) {
        R.__h && R.__h(F, e, Zr || r), Zr = 0;
        var t = F.__H || (F.__H = {
            __: [],
            __h: []
        });
        return e >= t.__.length && t.__.push({}), t.__[e]
    }

    function ri(e, r) {
        var t = ei(tr++, 3);
        !R.__s && ni(t.__H, r) && (t.__ = e, t.u = r, F.__H.__h.push(t))
    }

    function Cs(e) {
        return Zr = 5, nr(function() {
            return {
                current: e
            }
        }, [])
    }

    function nr(e, r) {
        var t = ei(tr++, 7);
        return ni(t.__H, r) && (t.__ = e(), t.__H = r, t.__h = e), t.__
    }

    function js() {
        for (var e; e = zn.shift();)
            if (e.__P && e.__H) try {
                e.__H.__h.forEach(ir), e.__H.__h.forEach(Qr), e.__H.__h = []
            } catch (r) {
                e.__H.__h = [], R.__e(r, e.__v)
            }
    }
    R.__b = function(e) {
        F = null, qn && qn(e)
    }, R.__ = function(e, r) {
        e && r.__k && r.__k.__m && (e.__m = r.__k.__m), Qn && Qn(e, r)
    }, R.__r = function(e) {
        Yn && Yn(e), tr = 0;
        var r = (F = e.__c).__H;
        r && (Jr === F ? (r.__h = [], F.__h = [], r.__.forEach(function(t) {
            t.__N && (t.__ = t.__N), t.u = t.__N = void 0
        })) : (r.__h.forEach(ir), r.__h.forEach(Qr), r.__h = [], tr = 0)), Jr = F
    }, R.diffed = function(e) {
        Xn && Xn(e);
        var r = e.__c;
        r && r.__H && (r.__H.__h.length && (zn.push(r) !== 1 && Vn === R.requestAnimationFrame || ((Vn = R.requestAnimationFrame) || Ds)(js)), r.__H.__.forEach(function(t) {
            t.u && (t.__H = t.u), t.u = void 0
        })), Jr = F = null
    }, R.__c = function(e, r) {
        r.some(function(t) {
            try {
                t.__h.forEach(ir), t.__h = t.__h.filter(function(n) {
                    return !n.__ || Qr(n)
                })
            } catch (n) {
                r.some(function(i) {
                    i.__h && (i.__h = [])
                }), r = [], R.__e(n, t.__v)
            }
        }), Jn && Jn(e, r)
    }, R.unmount = function(e) {
        Zn && Zn(e);
        var r, t = e.__c;
        t && t.__H && (t.__H.__.forEach(function(n) {
            try {
                ir(n)
            } catch (i) {
                r = i
            }
        }), t.__H = void 0, r && R.__e(r, t.__v))
    };
    var ti = typeof requestAnimationFrame == "function";

    function Ds(e) {
        var r, t = function() {
                clearTimeout(n), ti && cancelAnimationFrame(r), setTimeout(e)
            },
            n = setTimeout(t, 35);
        ti && (r = requestAnimationFrame(t))
    }

    function ir(e) {
        var r = F,
            t = e.__c;
        typeof t == "function" && (e.__c = void 0, t()), F = r
    }

    function Qr(e) {
        var r = F;
        e.__c = e.__(), F = r
    }

    function ni(e, r) {
        return !e || e.length !== r.length || r.some(function(t, n) {
            return t !== e[n]
        })
    }
    var Us = Symbol.for("preact-signals");

    function or() {
        if (re > 1) re--;
        else {
            for (var e, r = !1; Ae !== void 0;) {
                var t = Ae;
                for (Ae = void 0, et++; t !== void 0;) {
                    var n = t.o;
                    if (t.o = void 0, t.f &= -3, !(8 & t.f) && ai(t)) try {
                        t.c()
                    } catch (i) {
                        r || (e = i, r = !0)
                    }
                    t = n
                }
            }
            if (et = 0, re--, r) throw e
        }
    }

    function Ls(e) {
        if (re > 0) return e();
        re++;
        try {
            return e()
        } finally {
            or()
        }
    }
    var O = void 0;

    function ii(e) {
        var r = O;
        O = void 0;
        try {
            return e()
        } finally {
            O = r
        }
    }
    var Ae = void 0,
        re = 0,
        et = 0,
        ar = 0;

    function oi(e) {
        if (O !== void 0) {
            var r = e.n;
            if (r === void 0 || r.t !== O) return r = {
                i: 0,
                S: e,
                p: O.s,
                n: void 0,
                t: O,
                e: void 0,
                x: void 0,
                r
            }, O.s !== void 0 && (O.s.n = r), O.s = r, e.n = r, 32 & O.f && e.S(r), r;
            if (r.i === -1) return r.i = 0, r.n !== void 0 && (r.n.p = r.p, r.p !== void 0 && (r.p.n = r.n), r.p = O.s, r.n = void 0, O.s.n = r, O.s = r), r
        }
    }

    function D(e, r) {
        this.v = e, this.i = 0, this.n = void 0, this.t = void 0, this.W = r == null ? void 0 : r.watched, this.Z = r == null ? void 0 : r.unwatched
    }
    D.prototype.brand = Us, D.prototype.h = function() {
        return !0
    }, D.prototype.S = function(e) {
        var r = this,
            t = this.t;
        t !== e && e.e === void 0 && (e.x = t, this.t = e, t !== void 0 ? t.e = e : ii(function() {
            var n;
            (n = r.W) == null || n.call(r)
        }))
    }, D.prototype.U = function(e) {
        var r = this;
        if (this.t !== void 0) {
            var t = e.e,
                n = e.x;
            t !== void 0 && (t.x = n, e.e = void 0), n !== void 0 && (n.e = t, e.x = void 0), e === this.t && (this.t = n, n === void 0 && ii(function() {
                var i;
                (i = r.Z) == null || i.call(r)
            }))
        }
    }, D.prototype.subscribe = function(e) {
        var r = this;
        return ke(function() {
            var t = r.value,
                n = O;
            O = void 0;
            try {
                e(t)
            } finally {
                O = n
            }
        })
    }, D.prototype.valueOf = function() {
        return this.value
    }, D.prototype.toString = function() {
        return this.value + ""
    }, D.prototype.toJSON = function() {
        return this.value
    }, D.prototype.peek = function() {
        var e = O;
        O = void 0;
        try {
            return this.value
        } finally {
            O = e
        }
    }, Object.defineProperty(D.prototype, "value", {
        get: function() {
            var e = oi(this);
            return e !== void 0 && (e.i = this.i), this.v
        },
        set: function(e) {
            if (e !== this.v) {
                if (et > 100) throw new Error("Cycle detected");
                this.v = e, this.i++, ar++, re++;
                try {
                    for (var r = this.t; r !== void 0; r = r.x) r.t.N()
                } finally {
                    or()
                }
            }
        }
    });

    function se(e, r) {
        return new D(e, r)
    }

    function ai(e) {
        for (var r = e.s; r !== void 0; r = r.n)
            if (r.S.i !== r.i || !r.S.h() || r.S.i !== r.i) return !0;
        return !1
    }

    function si(e) {
        for (var r = e.s; r !== void 0; r = r.n) {
            var t = r.S.n;
            if (t !== void 0 && (r.r = t), r.S.n = r, r.i = -1, r.n === void 0) {
                e.s = r;
                break
            }
        }
    }

    function ci(e) {
        for (var r = e.s, t = void 0; r !== void 0;) {
            var n = r.p;
            r.i === -1 ? (r.S.U(r), n !== void 0 && (n.n = r.n), r.n !== void 0 && (r.n.p = n)) : t = r, r.S.n = r.r, r.r !== void 0 && (r.r = void 0), r = n
        }
        e.s = t
    }

    function ce(e, r) {
        D.call(this, void 0), this.x = e, this.s = void 0, this.g = ar - 1, this.f = 4, this.W = r == null ? void 0 : r.watched, this.Z = r == null ? void 0 : r.unwatched
    }
    ce.prototype = new D, ce.prototype.h = function() {
        if (this.f &= -3, 1 & this.f) return !1;
        if ((36 & this.f) == 32 || (this.f &= -5, this.g === ar)) return !0;
        if (this.g = ar, this.f |= 1, this.i > 0 && !ai(this)) return this.f &= -2, !0;
        var e = O;
        try {
            si(this), O = this;
            var r = this.x();
            (16 & this.f || this.v !== r || this.i === 0) && (this.v = r, this.f &= -17, this.i++)
        } catch (t) {
            this.v = t, this.f |= 16, this.i++
        }
        return O = e, ci(this), this.f &= -2, !0
    }, ce.prototype.S = function(e) {
        if (this.t === void 0) {
            this.f |= 36;
            for (var r = this.s; r !== void 0; r = r.n) r.S.S(r)
        }
        D.prototype.S.call(this, e)
    }, ce.prototype.U = function(e) {
        if (this.t !== void 0 && (D.prototype.U.call(this, e), this.t === void 0)) {
            this.f &= -33;
            for (var r = this.s; r !== void 0; r = r.n) r.S.U(r)
        }
    }, ce.prototype.N = function() {
        if (!(2 & this.f)) {
            this.f |= 6;
            for (var e = this.t; e !== void 0; e = e.x) e.t.N()
        }
    }, Object.defineProperty(ce.prototype, "value", {
        get: function() {
            if (1 & this.f) throw new Error("Cycle detected");
            var e = oi(this);
            if (this.h(), e !== void 0 && (e.i = this.i), 16 & this.f) throw this.v;
            return this.v
        }
    });

    function sr(e, r) {
        return new ce(e, r)
    }

    function ui(e) {
        var r = e.u;
        if (e.u = void 0, typeof r == "function") {
            re++;
            var t = O;
            O = void 0;
            try {
                r()
            } catch (n) {
                throw e.f &= -2, e.f |= 8, rt(e), n
            } finally {
                O = t, or()
            }
        }
    }

    function rt(e) {
        for (var r = e.s; r !== void 0; r = r.n) r.S.U(r);
        e.x = void 0, e.s = void 0, ui(e)
    }

    function Ms(e) {
        if (O !== this) throw new Error("Out-of-order effect");
        ci(this), O = e, this.f &= -2, 8 & this.f && rt(this), or()
    }

    function be(e) {
        this.x = e, this.u = void 0, this.s = void 0, this.o = void 0, this.f = 32
    }
    be.prototype.c = function() {
        var e = this.S();
        try {
            if (8 & this.f || this.x === void 0) return;
            var r = this.x();
            typeof r == "function" && (this.u = r)
        } finally {
            e()
        }
    }, be.prototype.S = function() {
        if (1 & this.f) throw new Error("Cycle detected");
        this.f |= 1, this.f &= -9, ui(this), si(this), re++;
        var e = O;
        return O = this, Ms.bind(this, e)
    }, be.prototype.N = function() {
        2 & this.f || (this.f |= 2, this.o = Ae, Ae = this)
    }, be.prototype.d = function() {
        this.f |= 8, 1 & this.f || rt(this)
    }, be.prototype.dispose = function() {
        this.d()
    };

    function ke(e) {
        var r = new be(e);
        try {
            r.c()
        } catch (n) {
            throw r.d(), n
        }
        var t = r.d.bind(r);
        return t[Symbol.dispose] = t, t
    }
    var li, cr, tt, fi = [];
    ke(function() {
        li = this.N
    })();

    function $e(e, r) {
        m[e] = r.bind(null, m[e] || function() {})
    }

    function ur(e) {
        tt && tt(), tt = e && e.S()
    }

    function vi(e) {
        var r = this,
            t = e.data,
            n = Fs(t);
        n.value = t;
        var i = nr(function() {
                for (var s = r, l = r.__v; l = l.__;)
                    if (l.__c) {
                        l.__c.__$f |= 4;
                        break
                    }
                var c = sr(function() {
                        var d = n.value.value;
                        return d === 0 ? 0 : d === !0 ? "" : d || ""
                    }),
                    f = sr(function() {
                        return !Array.isArray(c.value) && !Ye(c.value)
                    }),
                    u = ke(function() {
                        if (this.N = di, f.value) {
                            var d = c.value;
                            s.__v && s.__v.__e && s.__v.__e.nodeType === 3 && (s.__v.__e.data = d)
                        }
                    }),
                    v = r.__$u.d;
                return r.__$u.d = function() {
                    u(), v.call(this)
                }, [f, c]
            }, []),
            o = i[0],
            a = i[1];
        return o.value ? a.peek() : a.value
    }
    vi.displayName = "_st", Object.defineProperties(D.prototype, {
        constructor: {
            configurable: !0,
            value: void 0
        },
        type: {
            configurable: !0,
            value: vi
        },
        props: {
            configurable: !0,
            get: function() {
                return {
                    data: this
                }
            }
        },
        __b: {
            configurable: !0,
            value: 1
        }
    }), $e("__b", function(e, r) {
        if (typeof r.type == "string") {
            var t, n = r.props;
            for (var i in n)
                if (i !== "children") {
                    var o = n[i];
                    o instanceof D && (t || (r.__np = t = {}), t[i] = o, n[i] = o.peek())
                }
        }
        e(r)
    }), $e("__r", function(e, r) {
        if (r.type !== ae) {
            ur();
            var t, n = r.__c;
            n && (n.__$f &= -2, (t = n.__$u) === void 0 && (n.__$u = t = function(i) {
                var o;
                return ke(function() {
                    o = this
                }), o.c = function() {
                    n.__$f |= 1, n.setState({})
                }, o
            }())), cr = n, ur(t)
        }
        e(r)
    }), $e("__e", function(e, r, t, n) {
        ur(), cr = void 0, e(r, t, n)
    }), $e("diffed", function(e, r) {
        ur(), cr = void 0;
        var t;
        if (typeof r.type == "string" && (t = r.__e)) {
            var n = r.__np,
                i = r.props;
            if (n) {
                var o = t.U;
                if (o)
                    for (var a in o) {
                        var s = o[a];
                        s !== void 0 && !(a in n) && (s.d(), o[a] = void 0)
                    } else o = {}, t.U = o;
                for (var l in n) {
                    var c = o[l],
                        f = n[l];
                    c === void 0 ? (c = Ns(t, l, f, i), o[l] = c) : c.o(f, i)
                }
            }
        }
        e(r)
    });

    function Ns(e, r, t, n) {
        var i = r in e && e.ownerSVGElement === void 0,
            o = se(t);
        return {
            o: function(a, s) {
                o.value = a, n = s
            },
            d: ke(function() {
                this.N = di;
                var a = o.value.value;
                n[r] !== a && (n[r] = a, i ? e[r] = a : a ? e.setAttribute(r, a) : e.removeAttribute(r))
            })
        }
    }
    $e("unmount", function(e, r) {
        if (typeof r.type == "string") {
            var t = r.__e;
            if (t) {
                var n = t.U;
                if (n) {
                    t.U = void 0;
                    for (var i in n) {
                        var o = n[i];
                        o && o.d()
                    }
                }
            }
        } else {
            var a = r.__c;
            if (a) {
                var s = a.__$u;
                s && (a.__$u = void 0, s.d())
            }
        }
        e(r)
    }), $e("__h", function(e, r, t, n) {
        (n < 3 || n === 9) && (r.__$f |= 2), e(r, t, n)
    }), Re.prototype.shouldComponentUpdate = function(e, r) {
        var t = this.__$u,
            n = t && t.s !== void 0;
        for (var i in r) return !0;
        if (this.__f || typeof this.u == "boolean" && this.u === !0) {
            var o = 2 & this.__$f;
            if (!(n || o || 4 & this.__$f) || 1 & this.__$f) return !0
        } else if (!(n || 4 & this.__$f) || 3 & this.__$f) return !0;
        for (var a in e)
            if (a !== "__source" && e[a] !== this.props[a]) return !0;
        for (var s in this.props)
            if (!(s in e)) return !0;
        return !1
    };

    function Fs(e, r) {
        return nr(function() {
            return se(e, r)
        }, [])
    }

    function nt(e, r) {
        var t = Cs(e);
        return t.current = e, cr.__$f |= 4, nr(function() {
            return sr(function() {
                return t.current()
            }, r)
        }, [])
    }
    var Bs = function(e) {
        queueMicrotask(function() {
            queueMicrotask(e)
        })
    };

    function Gs() {
        Ls(function() {
            for (var e; e = fi.shift();) li.call(e)
        })
    }

    function di() {
        fi.push(this) === 1 && (m.requestAnimationFrame || Bs)(Gs)
    }
    const Ws = se(null),
        Ce = se(null),
        Hs = se(null),
        te = se(null),
        Ks = sr(() => te.value !== null);
    se([]);
    const Vs = e => {
            Ws.value = e;
            const r = document.createElement("div");
            r.id = "lsq-chatbot-help-text", Ce.value = r, e == null || e.appendChild(r);
            const t = document.createElement("div");
            t.id = "lsq-chatbot-notification", e == null || e.appendChild(t), Hs.value = t
        },
        zs = e => {
            te.value = e
        },
        qs = () => {
            te.value = null
        },
        Ys = () => {
            const e = "lsq-help-text-styles";
            if (document.getElementById(e)) return;
            const r = document.createElement("style");
            r.id = e, r.textContent = '\n    .lsq-help-text-content {\n      padding: 0.75rem !important;\n      height: 2.5rem !important;\n      border-top-left-radius: 4px !important;\n      border-top-right-radius: 4px !important;\n      background: #fff !important;\n      text-align: right !important;\n      font-weight: 400 !important;\n      color: #000 !important;\n      box-shadow: 0px 4px 4px rgba(0,0,0,0.25) !important;\n      cursor: pointer !important;\n      display: flex !important;\n      align-items: center !important;\n      max-width: 250px !important;\n      min-width: 0 !important;\n      overflow: hidden !important;\n      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;\n      font-size: 12px !important;\n      position: relative !important;\n      z-index: 99999 !important;\n      border: none !important;\n      margin: 0 !important;\n      outline: none !important;\n    }\n    \n    .lsq-help-text-content.position-left {\n      border-bottom-left-radius: 0px !important;\n      border-bottom-right-radius: 4px !important;\n    }\n    \n    .lsq-help-text-content.position-right {\n      border-bottom-left-radius: 4px !important;\n      border-bottom-right-radius: 0px !important;\n    }\n    \n    .lsq-help-text-content.position-center {\n      border-bottom-left-radius: 4px !important;\n      border-bottom-right-radius: 4px !important;\n    }\n    \n    .lsq-help-text-span {\n      overflow: hidden !important;\n      text-overflow: ellipsis !important;\n      white-space: nowrap !important;\n      display: block !important;\n      width: 100% !important;\n      color: #000 !important;\n      font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;\n      font-size: 12px !important;\n      font-weight: 400 !important;\n      line-height: normal !important;\n      margin: 0 !important;\n      padding: 0 !important;\n      border: none !important;\n      background: transparent !important;\n    }\n  ', document.head.appendChild(r)
        };

    function Xs(e = {}) {
        const r = nt(() => {
                var o;
                return e.text || ((o = te.value) == null ? void 0 : o.text) || ""
            }),
            t = nt(() => {
                var o;
                return e.position || ((o = te.value) == null ? void 0 : o.position) || "center"
            }),
            n = nt(() => {
                var o;
                return e.highlightSelector || ((o = te.value) == null ? void 0 : o.highlightSelector)
            }),
            i = o => {
                var a;
                e.onClick && e.onClick(o), (a = te.value) != null && a.onClick && te.value.onClick(o)
            };
        return ri(() => {
            Ys()
        }, []), ri(() => {
            const o = n.value;
            if (!o) return;
            const a = document.querySelector(o);
            if (!a) return;
            const s = a.className;
            return a.className = s + " help-highlight", () => {
                a.className = s
            }
        }, [n.value]), !Ks.value && !e.text ? null : ye("div", {
            className: "lsq-help-text-container help-text help-text-".concat(t.value),
            onClick: i,
            children: ye("div", {
                className: "lsq-help-text-content position-".concat(t.value),
                children: ye("span", {
                    className: "lsq-help-text-span",
                    children: r.value
                })
            })
        })
    }
    const Js = e => {
            Vs(e), Xr(ye(ae, {}), e)
        },
        Zs = (e, r) => {
            zs({
                text: e,
                position: (r == null ? void 0 : r.position) || "center",
                highlightSelector: r == null ? void 0 : r.highlightSelector,
                onClick: r == null ? void 0 : r.onClick
            }), Ce.value && Xr(ye(Xs, {}), Ce.value)
        },
        it = () => {
            qs(), Ce.value && Xr(ye(ae, {}), Ce.value)
        };

    function pi(e, r) {
        (r == null || r > e.length) && (r = e.length);
        for (var t = 0, n = Array(r); t < r; t++) n[t] = e[t];
        return n
    }

    function Qs(e, r) {
        if (!(e instanceof r)) throw new TypeError("Cannot call a class as a function")
    }

    function ec(e, r) {
        for (var t = 0; t < r.length; t++) {
            var n = r[t];
            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(e, nc(n.key), n)
        }
    }

    function rc(e, r, t) {
        return r && ec(e.prototype, r), Object.defineProperty(e, "prototype", {
            writable: !1
        }), e
    }

    function hi(e, r) {
        var t = typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
        if (!t) {
            if (Array.isArray(e) || (t = ic(e)) || r) {
                t && (e = t);
                var n = 0,
                    i = function() {};
                return {
                    s: i,
                    n: function() {
                        return n >= e.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: e[n++]
                        }
                    },
                    e: function(l) {
                        throw l
                    },
                    f: i
                }
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
        }
        var o, a = !0,
            s = !1;
        return {
            s: function() {
                t = t.call(e)
            },
            n: function() {
                var l = t.next();
                return a = l.done, l
            },
            e: function(l) {
                s = !0, o = l
            },
            f: function() {
                try {
                    a || t.return == null || t.return()
                } finally {
                    if (s) throw o
                }
            }
        }
    }

    function tc(e, r) {
        if (typeof e != "object" || !e) return e;
        var t = e[Symbol.toPrimitive];
        if (t !== void 0) {
            var n = t.call(e, r);
            if (typeof n != "object") return n;
            throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return String(e)
    }

    function nc(e) {
        var r = tc(e, "string");
        return typeof r == "symbol" ? r : r + ""
    }

    function ic(e, r) {
        if (e) {
            if (typeof e == "string") return pi(e, r);
            var t = {}.toString.call(e).slice(8, -1);
            return t === "Object" && e.constructor && (t = e.constructor.name), t === "Map" || t === "Set" ? Array.from(e) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? pi(e, r) : void 0
        }
    }
    var lr = typeof globalThis != "undefined" ? globalThis : typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof self != "undefined" ? self : {},
        je = function(e) {
            return e && e.Math === Math && e
        },
        C = je(typeof globalThis == "object" && globalThis) || je(typeof window == "object" && window) || je(typeof self == "object" && self) || je(typeof lr == "object" && lr) || je(typeof lr == "object" && lr) || function() {
            return this
        }() || Function("return this")(),
        ot = {},
        x = function(e) {
            try {
                return !!e()
            } catch (r) {
                return !0
            }
        },
        oc = x,
        B = !oc(function() {
            return Object.defineProperty({}, 1, {
                get: function() {
                    return 7
                }
            })[1] !== 7
        }),
        ac = x,
        fr = !ac(function() {
            var e = (function() {}).bind();
            return typeof e != "function" || e.hasOwnProperty("prototype")
        }),
        sc = fr,
        vr = Function.prototype.call,
        M = sc ? vr.bind(vr) : function() {
            return vr.apply(vr, arguments)
        },
        at = {},
        gi = {}.propertyIsEnumerable,
        _i = Object.getOwnPropertyDescriptor,
        cc = _i && !gi.call({
            1: 2
        }, 1);
    at.f = cc ? function(r) {
        var t = _i(this, r);
        return !!t && t.enumerable
    } : gi;
    var dr = function(e, r) {
            return {
                enumerable: !(e & 1),
                configurable: !(e & 2),
                writable: !(e & 4),
                value: r
            }
        },
        yi = fr,
        bi = Function.prototype,
        st = bi.call,
        uc = yi && bi.bind.bind(st, st),
        P = yi ? uc : function(e) {
            return function() {
                return st.apply(e, arguments)
            }
        },
        $i = P,
        lc = $i({}.toString),
        fc = $i("".slice),
        ne = function(e) {
            return fc(lc(e), 8, -1)
        },
        vc = P,
        dc = x,
        pc = ne,
        ct = Object,
        hc = vc("".split),
        ut = dc(function() {
            return !ct("z").propertyIsEnumerable(0)
        }) ? function(e) {
            return pc(e) === "String" ? hc(e, "") : ct(e)
        } : ct,
        De = function(e) {
            return e == null
        },
        gc = De,
        _c = TypeError,
        ue = function(e) {
            if (gc(e)) throw new _c("Can't call method on " + e);
            return e
        },
        yc = ut,
        bc = ue,
        me = function(e) {
            return yc(bc(e))
        },
        lt = typeof document == "object" && document.all,
        A = typeof lt == "undefined" && lt !== void 0 ? function(e) {
            return typeof e == "function" || e === lt
        } : function(e) {
            return typeof e == "function"
        },
        $c = A,
        L = function(e) {
            return typeof e == "object" ? e !== null : $c(e)
        },
        ft = C,
        mc = A,
        wc = function(e) {
            return mc(e) ? e : void 0
        },
        Ue = function(e, r) {
            return arguments.length < 2 ? wc(ft[e]) : ft[e] && ft[e][r]
        },
        Sc = P,
        pr = Sc({}.isPrototypeOf),
        Ic = C,
        mi = Ic.navigator,
        wi = mi && mi.userAgent,
        Oc = wi ? String(wi) : "",
        Si = C,
        vt = Oc,
        Ii = Si.process,
        Oi = Si.Deno,
        xi = Ii && Ii.versions || Oi && Oi.version,
        Ti = xi && xi.v8,
        H, hr;
    Ti && (H = Ti.split("."), hr = H[0] > 0 && H[0] < 4 ? 1 : +(H[0] + H[1])), !hr && vt && (H = vt.match(/Edge\/(\d+)/), (!H || H[1] >= 74) && (H = vt.match(/Chrome\/(\d+)/), H && (hr = +H[1])));
    var Ei = hr,
        Pi = Ei,
        xc = x,
        Tc = C,
        Ec = Tc.String,
        Ri = !!Object.getOwnPropertySymbols && !xc(function() {
            var e = Symbol("symbol detection");
            return !Ec(e) || !(Object(e) instanceof Symbol) || !Symbol.sham && Pi && Pi < 41
        }),
        Pc = Ri,
        Ai = Pc && !Symbol.sham && typeof Symbol.iterator == "symbol",
        Rc = Ue,
        Ac = A,
        kc = pr,
        Cc = Ai,
        jc = Object,
        ki = Cc ? function(e) {
            return typeof e == "symbol"
        } : function(e) {
            var r = Rc("Symbol");
            return Ac(r) && kc(r.prototype, jc(e))
        },
        Dc = String,
        dt = function(e) {
            try {
                return Dc(e)
            } catch (r) {
                return "Object"
            }
        },
        Uc = A,
        Lc = dt,
        Mc = TypeError,
        gr = function(e) {
            if (Uc(e)) return e;
            throw new Mc(Lc(e) + " is not a function")
        },
        Nc = gr,
        Fc = De,
        Le = function(e, r) {
            var t = e[r];
            return Fc(t) ? void 0 : Nc(t)
        },
        pt = M,
        ht = A,
        gt = L,
        Bc = TypeError,
        Gc = function(e, r) {
            var t, n;
            if (r === "string" && ht(t = e.toString) && !gt(n = pt(t, e)) || ht(t = e.valueOf) && !gt(n = pt(t, e)) || r !== "string" && ht(t = e.toString) && !gt(n = pt(t, e))) return n;
            throw new Bc("Can't convert object to primitive value")
        },
        Ci = {
            exports: {}
        },
        ji = C,
        Wc = Object.defineProperty,
        _t = function(e, r) {
            try {
                Wc(ji, e, {
                    value: r,
                    configurable: !0,
                    writable: !0
                })
            } catch (t) {
                ji[e] = r
            }
            return r
        },
        Hc = C,
        Kc = _t,
        Di = "__core-js_shared__",
        Ui = Ci.exports = Hc[Di] || Kc(Di, {});
    (Ui.versions || (Ui.versions = [])).push({
        version: "3.43.0",
        mode: "global",
        copyright: "© 2014-2025 Denis Pushkarev (zloirock.ru)",
        license: "https://github.com/zloirock/core-js/blob/v3.43.0/LICENSE",
        source: "https://github.com/zloirock/core-js"
    });
    var yt = Ci.exports,
        Li = yt,
        bt = function(e, r) {
            return Li[e] || (Li[e] = r || {})
        },
        Vc = ue,
        zc = Object,
        le = function(e) {
            return zc(Vc(e))
        },
        qc = P,
        Yc = le,
        Xc = qc({}.hasOwnProperty),
        K = Object.hasOwn || function(r, t) {
            return Xc(Yc(r), t)
        },
        Jc = P,
        Zc = 0,
        Qc = Math.random(),
        eu = Jc(1.1.toString),
        $t = function(e) {
            return "Symbol(" + (e === void 0 ? "" : e) + ")_" + eu(++Zc + Qc, 36)
        },
        ru = C,
        tu = bt,
        Mi = K,
        nu = $t,
        iu = Ri,
        ou = Ai,
        we = ru.Symbol,
        mt = tu("wks"),
        au = ou ? we.for || we : we && we.withoutSetter || nu,
        j = function(e) {
            return Mi(mt, e) || (mt[e] = iu && Mi(we, e) ? we[e] : au("Symbol." + e)), mt[e]
        },
        su = M,
        Ni = L,
        Fi = ki,
        cu = Le,
        uu = Gc,
        lu = j,
        fu = TypeError,
        vu = lu("toPrimitive"),
        du = function(e, r) {
            if (!Ni(e) || Fi(e)) return e;
            var t = cu(e, vu),
                n;
            if (t) {
                if (r === void 0 && (r = "default"), n = su(t, e, r), !Ni(n) || Fi(n)) return n;
                throw new fu("Can't convert object to primitive value")
            }
            return r === void 0 && (r = "number"), uu(e, r)
        },
        pu = du,
        hu = ki,
        Bi = function(e) {
            var r = pu(e, "string");
            return hu(r) ? r : r + ""
        },
        gu = C,
        Gi = L,
        wt = gu.document,
        _u = Gi(wt) && Gi(wt.createElement),
        St = function(e) {
            return _u ? wt.createElement(e) : {}
        },
        yu = B,
        bu = x,
        $u = St,
        Wi = !yu && !bu(function() {
            return Object.defineProperty($u("div"), "a", {
                get: function() {
                    return 7
                }
            }).a !== 7
        }),
        mu = B,
        wu = M,
        Su = at,
        Iu = dr,
        Ou = me,
        xu = Bi,
        Tu = K,
        Eu = Wi,
        Hi = Object.getOwnPropertyDescriptor;
    ot.f = mu ? Hi : function(r, t) {
        if (r = Ou(r), t = xu(t), Eu) try {
            return Hi(r, t)
        } catch (n) {}
        if (Tu(r, t)) return Iu(!wu(Su.f, r, t), r[t])
    };
    var V = {},
        Pu = B,
        Ru = x,
        Ki = Pu && Ru(function() {
            return Object.defineProperty(function() {}, "prototype", {
                value: 42,
                writable: !1
            }).prototype !== 42
        }),
        Au = L,
        ku = String,
        Cu = TypeError,
        W = function(e) {
            if (Au(e)) return e;
            throw new Cu(ku(e) + " is not an object")
        },
        ju = B,
        Du = Wi,
        Uu = Ki,
        _r = W,
        Vi = Bi,
        Lu = TypeError,
        It = Object.defineProperty,
        Mu = Object.getOwnPropertyDescriptor,
        Ot = "enumerable",
        xt = "configurable",
        Tt = "writable";
    V.f = ju ? Uu ? function(r, t, n) {
        if (_r(r), t = Vi(t), _r(n), typeof r == "function" && t === "prototype" && "value" in n && Tt in n && !n[Tt]) {
            var i = Mu(r, t);
            i && i[Tt] && (r[t] = n.value, n = {
                configurable: xt in n ? n[xt] : i[xt],
                enumerable: Ot in n ? n[Ot] : i[Ot],
                writable: !1
            })
        }
        return It(r, t, n)
    } : It : function(r, t, n) {
        if (_r(r), t = Vi(t), _r(n), Du) try {
            return It(r, t, n)
        } catch (i) {}
        if ("get" in n || "set" in n) throw new Lu("Accessors not supported");
        return "value" in n && (r[t] = n.value), r
    };
    var Nu = B,
        Fu = V,
        Bu = dr,
        Se = Nu ? function(e, r, t) {
            return Fu.f(e, r, Bu(1, t))
        } : function(e, r, t) {
            return e[r] = t, e
        },
        zi = {
            exports: {}
        },
        Et = B,
        Gu = K,
        qi = Function.prototype,
        Wu = Et && Object.getOwnPropertyDescriptor,
        Yi = Gu(qi, "name"),
        Hu = Yi && (function() {}).name === "something",
        Ku = Yi && (!Et || Et && Wu(qi, "name").configurable),
        Xi = {
            PROPER: Hu,
            CONFIGURABLE: Ku
        },
        Vu = P,
        zu = A,
        Pt = yt,
        qu = Vu(Function.toString);
    zu(Pt.inspectSource) || (Pt.inspectSource = function(e) {
        return qu(e)
    });
    var Ji = Pt.inspectSource,
        Yu = C,
        Xu = A,
        Zi = Yu.WeakMap,
        Ju = Xu(Zi) && /native code/.test(String(Zi)),
        Zu = bt,
        Qu = $t,
        Qi = Zu("keys"),
        Rt = function(e) {
            return Qi[e] || (Qi[e] = Qu(e))
        },
        yr = {},
        el = Ju,
        eo = C,
        rl = L,
        tl = Se,
        At = K,
        kt = yt,
        nl = Rt,
        il = yr,
        ro = "Object already initialized",
        Ct = eo.TypeError,
        ol = eo.WeakMap,
        br, Me, $r, al = function(e) {
            return $r(e) ? Me(e) : br(e, {})
        },
        sl = function(e) {
            return function(r) {
                var t;
                if (!rl(r) || (t = Me(r)).type !== e) throw new Ct("Incompatible receiver, " + e + " required");
                return t
            }
        };
    if (el || kt.state) {
        var X = kt.state || (kt.state = new ol);
        X.get = X.get, X.has = X.has, X.set = X.set, br = function(e, r) {
            if (X.has(e)) throw new Ct(ro);
            return r.facade = e, X.set(e, r), r
        }, Me = function(e) {
            return X.get(e) || {}
        }, $r = function(e) {
            return X.has(e)
        }
    } else {
        var Ie = nl("state");
        il[Ie] = !0, br = function(e, r) {
            if (At(e, Ie)) throw new Ct(ro);
            return r.facade = e, tl(e, Ie, r), r
        }, Me = function(e) {
            return At(e, Ie) ? e[Ie] : {}
        }, $r = function(e) {
            return At(e, Ie)
        }
    }
    var Ne = {
            set: br,
            get: Me,
            has: $r,
            enforce: al,
            getterFor: sl
        },
        jt = P,
        cl = x,
        ul = A,
        mr = K,
        Dt = B,
        ll = Xi.CONFIGURABLE,
        fl = Ji,
        to = Ne,
        vl = to.enforce,
        dl = to.get,
        no = String,
        wr = Object.defineProperty,
        pl = jt("".slice),
        hl = jt("".replace),
        gl = jt([].join),
        _l = Dt && !cl(function() {
            return wr(function() {}, "length", {
                value: 8
            }).length !== 8
        }),
        yl = String(String).split("String"),
        bl = zi.exports = function(e, r, t) {
            pl(no(r), 0, 7) === "Symbol(" && (r = "[" + hl(no(r), /^Symbol\(([^)]*)\).*$/, "$1") + "]"), t && t.getter && (r = "get " + r), t && t.setter && (r = "set " + r), (!mr(e, "name") || ll && e.name !== r) && (Dt ? wr(e, "name", {
                value: r,
                configurable: !0
            }) : e.name = r), _l && t && mr(t, "arity") && e.length !== t.arity && wr(e, "length", {
                value: t.arity
            });
            try {
                t && mr(t, "constructor") && t.constructor ? Dt && wr(e, "prototype", {
                    writable: !1
                }) : e.prototype && (e.prototype = void 0)
            } catch (i) {}
            var n = vl(e);
            return mr(n, "source") || (n.source = gl(yl, typeof r == "string" ? r : "")), e
        };
    Function.prototype.toString = bl(function() {
        return ul(this) && dl(this).source || fl(this)
    }, "toString");
    var io = zi.exports,
        $l = A,
        ml = V,
        wl = io,
        Sl = _t,
        fe = function(e, r, t, n) {
            n || (n = {});
            var i = n.enumerable,
                o = n.name !== void 0 ? n.name : r;
            if ($l(t) && wl(t, o, n), n.global) i ? e[r] = t : Sl(r, t);
            else {
                try {
                    n.unsafe ? e[r] && (i = !0) : delete e[r]
                } catch (a) {}
                i ? e[r] = t : ml.f(e, r, {
                    value: t,
                    enumerable: !1,
                    configurable: !n.nonConfigurable,
                    writable: !n.nonWritable
                })
            }
            return e
        },
        Sr = {},
        Il = Math.ceil,
        Ol = Math.floor,
        xl = Math.trunc || function(r) {
            var t = +r;
            return (t > 0 ? Ol : Il)(t)
        },
        Tl = xl,
        Ir = function(e) {
            var r = +e;
            return r !== r || r === 0 ? 0 : Tl(r)
        },
        El = Ir,
        Pl = Math.max,
        Rl = Math.min,
        Al = function(e, r) {
            var t = El(e);
            return t < 0 ? Pl(t + r, 0) : Rl(t, r)
        },
        kl = Ir,
        Cl = Math.min,
        Ut = function(e) {
            var r = kl(e);
            return r > 0 ? Cl(r, 9007199254740991) : 0
        },
        jl = Ut,
        Or = function(e) {
            return jl(e.length)
        },
        Dl = me,
        Ul = Al,
        Ll = Or,
        oo = function(e) {
            return function(r, t, n) {
                var i = Dl(r),
                    o = Ll(i);
                if (o === 0) return !e && -1;
                var a = Ul(n, o),
                    s;
                if (e && t !== t) {
                    for (; o > a;)
                        if (s = i[a++], s !== s) return !0
                } else
                    for (; o > a; a++)
                        if ((e || a in i) && i[a] === t) return e || a || 0;
                return !e && -1
            }
        },
        ao = {
            includes: oo(!0),
            indexOf: oo(!1)
        },
        Ml = P,
        Lt = K,
        Nl = me,
        Fl = ao.indexOf,
        Bl = yr,
        so = Ml([].push),
        co = function(e, r) {
            var t = Nl(e),
                n = 0,
                i = [],
                o;
            for (o in t) !Lt(Bl, o) && Lt(t, o) && so(i, o);
            for (; r.length > n;) Lt(t, o = r[n++]) && (~Fl(i, o) || so(i, o));
            return i
        },
        Mt = ["constructor", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "toLocaleString", "toString", "valueOf"],
        Gl = co,
        Wl = Mt,
        Hl = Wl.concat("length", "prototype");
    Sr.f = Object.getOwnPropertyNames || function(r) {
        return Gl(r, Hl)
    };
    var Nt = {};
    Nt.f = Object.getOwnPropertySymbols;
    var Kl = Ue,
        Vl = P,
        zl = Sr,
        ql = Nt,
        Yl = W,
        Xl = Vl([].concat),
        Jl = Kl("Reflect", "ownKeys") || function(r) {
            var t = zl.f(Yl(r)),
                n = ql.f;
            return n ? Xl(t, n(r)) : t
        },
        uo = K,
        Zl = Jl,
        Ql = ot,
        ef = V,
        rf = function(e, r, t) {
            for (var n = Zl(r), i = ef.f, o = Ql.f, a = 0; a < n.length; a++) {
                var s = n[a];
                !uo(e, s) && !(t && uo(t, s)) && i(e, s, o(r, s))
            }
        },
        tf = x,
        nf = A,
        of = /#|\.prototype\./,
        Fe = function(e, r) {
            var t = sf[af(e)];
            return t === uf ? !0 : t === cf ? !1 : nf(r) ? tf(r) : !!r
        },
        af = Fe.normalize = function(e) {
            return String(e).replace( of , ".").toLowerCase()
        },
        sf = Fe.data = {},
        cf = Fe.NATIVE = "N",
        uf = Fe.POLYFILL = "P",
        lo = Fe,
        xr = C,
        lf = ot.f,
        ff = Se,
        vf = fe,
        df = _t,
        pf = rf,
        hf = lo,
        z = function(e, r) {
            var t = e.target,
                n = e.global,
                i = e.stat,
                o, a, s, l, c, f;
            if (n ? a = xr : i ? a = xr[t] || df(t, {}) : a = xr[t] && xr[t].prototype, a)
                for (s in r) {
                    if (c = r[s], e.dontCallGetSet ? (f = lf(a, s), l = f && f.value) : l = a[s], o = hf(n ? s : t + (i ? "." : "#") + s, e.forced), !o && l !== void 0) {
                        if (typeof c == typeof l) continue;
                        pf(c, l)
                    }(e.sham || l && l.sham) && ff(c, "sham", !0), vf(a, s, c, e)
                }
        },
        gf = ne,
        _f = P,
        yf = function(e) {
            if (gf(e) === "Function") return _f(e)
        },
        fo = yf,
        bf = gr,
        $f = fr,
        mf = fo(fo.bind),
        Tr = function(e, r) {
            return bf(e), r === void 0 ? e : $f ? mf(e, r) : function() {
                return e.apply(r, arguments)
            }
        },
        wf = ne,
        Sf = Array.isArray || function(r) {
            return wf(r) === "Array"
        },
        If = j,
        Of = If("toStringTag"),
        vo = {};
    vo[Of] = "z";
    var Ft = String(vo) === "[object z]",
        xf = Ft,
        Tf = A,
        Er = ne,
        Ef = j,
        Pf = Ef("toStringTag"),
        Rf = Object,
        Af = Er(function() {
            return arguments
        }()) === "Arguments",
        kf = function(e, r) {
            try {
                return e[r]
            } catch (t) {}
        },
        Pr = xf ? Er : function(e) {
            var r, t, n;
            return e === void 0 ? "Undefined" : e === null ? "Null" : typeof(t = kf(r = Rf(e), Pf)) == "string" ? t : Af ? Er(r) : (n = Er(r)) === "Object" && Tf(r.callee) ? "Arguments" : n
        },
        Cf = P,
        jf = x,
        po = A,
        Df = Pr,
        Uf = Ue,
        Lf = Ji,
        ho = function() {},
        go = Uf("Reflect", "construct"),
        Bt = /^\s*(?:class|function)\b/,
        Mf = Cf(Bt.exec),
        Nf = !Bt.test(ho),
        Be = function(r) {
            if (!po(r)) return !1;
            try {
                return go(ho, [], r), !0
            } catch (t) {
                return !1
            }
        },
        _o = function(r) {
            if (!po(r)) return !1;
            switch (Df(r)) {
                case "AsyncFunction":
                case "GeneratorFunction":
                case "AsyncGeneratorFunction":
                    return !1
            }
            try {
                return Nf || !!Mf(Bt, Lf(r))
            } catch (t) {
                return !0
            }
        };
    _o.sham = !0;
    var yo = !go || jf(function() {
            var e;
            return Be(Be.call) || !Be(Object) || !Be(function() {
                e = !0
            }) || e
        }) ? _o : Be,
        bo = Sf,
        Ff = yo,
        Bf = L,
        Gf = j,
        Wf = Gf("species"),
        $o = Array,
        Hf = function(e) {
            var r;
            return bo(e) && (r = e.constructor, Ff(r) && (r === $o || bo(r.prototype)) ? r = void 0 : Bf(r) && (r = r[Wf], r === null && (r = void 0))), r === void 0 ? $o : r
        },
        Kf = Hf,
        Vf = function(e, r) {
            return new(Kf(e))(r === 0 ? 0 : r)
        },
        zf = Tr,
        qf = P,
        Yf = ut,
        Xf = le,
        Jf = Or,
        Zf = Vf,
        mo = qf([].push),
        Gt = function(e) {
            var r = e === 1,
                t = e === 2,
                n = e === 3,
                i = e === 4,
                o = e === 6,
                a = e === 7,
                s = e === 5 || o;
            return function(l, c, f, u) {
                for (var v = Xf(l), d = Yf(v), g = Jf(d), w = zf(c, f), $ = 0, y = u || Zf, _ = r ? y(l, g) : t || a ? y(l, 0) : void 0, p, h; g > $; $++)
                    if ((s || $ in d) && (p = d[$], h = w(p, $, v), e))
                        if (r) _[$] = h;
                        else if (h) switch (e) {
                    case 3:
                        return !0;
                    case 5:
                        return p;
                    case 6:
                        return $;
                    case 2:
                        mo(_, p)
                } else switch (e) {
                    case 4:
                        return !1;
                    case 7:
                        mo(_, p)
                }
                return o ? -1 : n || i ? i : _
            }
        },
        Wt = {
            forEach: Gt(0),
            map: Gt(1),
            filter: Gt(2)
        },
        Qf = x,
        ev = j,
        rv = Ei,
        tv = ev("species"),
        wo = function(e) {
            return rv >= 51 || !Qf(function() {
                var r = [],
                    t = r.constructor = {};
                return t[tv] = function() {
                    return {
                        foo: 1
                    }
                }, r[e](Boolean).foo !== 1
            })
        },
        nv = z,
        iv = Wt.filter,
        ov = wo,
        av = ov("filter");
    nv({
        target: "Array",
        proto: !0,
        forced: !av
    }, {
        filter: function(r) {
            return iv(this, r, arguments.length > 1 ? arguments[1] : void 0)
        }
    });
    var sv = M,
        So = W,
        cv = Le,
        Io = function(e, r, t) {
            var n, i;
            So(e);
            try {
                if (n = cv(e, "return"), !n) {
                    if (r === "throw") throw t;
                    return t
                }
                n = sv(n, e)
            } catch (o) {
                i = !0, n = o
            }
            if (r === "throw") throw t;
            if (i) throw n;
            return So(n), t
        },
        uv = W,
        lv = Io,
        fv = function(e, r, t, n) {
            try {
                return n ? r(uv(t)[0], t[1]) : r(t)
            } catch (i) {
                lv(e, "throw", i)
            }
        },
        Ge = {},
        vv = j,
        dv = Ge,
        pv = vv("iterator"),
        hv = Array.prototype,
        Oo = function(e) {
            return e !== void 0 && (dv.Array === e || hv[pv] === e)
        },
        gv = B,
        _v = V,
        yv = dr,
        bv = function(e, r, t) {
            gv ? _v.f(e, r, yv(0, t)) : e[r] = t
        },
        $v = Pr,
        xo = Le,
        mv = De,
        wv = Ge,
        Sv = j,
        Iv = Sv("iterator"),
        Ht = function(e) {
            if (!mv(e)) return xo(e, Iv) || xo(e, "@@iterator") || wv[$v(e)]
        },
        Ov = M,
        xv = gr,
        Tv = W,
        Ev = dt,
        Pv = Ht,
        Rv = TypeError,
        To = function(e, r) {
            var t = arguments.length < 2 ? Pv(e) : r;
            if (xv(t)) return Tv(Ov(t, e));
            throw new Rv(Ev(e) + " is not iterable")
        },
        Av = Tr,
        kv = M,
        Cv = le,
        jv = fv,
        Dv = Oo,
        Uv = yo,
        Lv = Or,
        Eo = bv,
        Mv = To,
        Nv = Ht,
        Po = Array,
        Fv = function(r) {
            var t = Cv(r),
                n = Uv(this),
                i = arguments.length,
                o = i > 1 ? arguments[1] : void 0,
                a = o !== void 0;
            a && (o = Av(o, i > 2 ? arguments[2] : void 0));
            var s = Nv(t),
                l = 0,
                c, f, u, v, d, g;
            if (s && !(this === Po && Dv(s)))
                for (f = n ? new this : [], v = Mv(t, s), d = v.next; !(u = kv(d, v)).done; l++) g = a ? jv(v, o, [u.value, l], !0) : u.value, Eo(f, l, g);
            else
                for (c = Lv(t), f = n ? new this(c) : Po(c); c > l; l++) g = a ? o(t[l], l) : t[l], Eo(f, l, g);
            return f.length = l, f
        },
        Bv = j,
        Ro = Bv("iterator"),
        Ao = !1;
    try {
        var Gv = 0,
            ko = {
                next: function() {
                    return {
                        done: !!Gv++
                    }
                },
                return: function() {
                    Ao = !0
                }
            };
        ko[Ro] = function() {
            return this
        }, Array.from(ko, function() {
            throw 2
        })
    } catch (e) {}
    var Co = function(e, r) {
            try {
                if (!r && !Ao) return !1
            } catch (i) {
                return !1
            }
            var t = !1;
            try {
                var n = {};
                n[Ro] = function() {
                    return {
                        next: function() {
                            return {
                                done: t = !0
                            }
                        }
                    }
                }, e(n)
            } catch (i) {}
            return t
        },
        Wv = z,
        Hv = Fv,
        Kv = Co,
        Vv = !Kv(function(e) {
            Array.from(e)
        });
    Wv({
        target: "Array",
        stat: !0,
        forced: Vv
    }, {
        from: Hv
    });
    var jo = {},
        zv = co,
        qv = Mt,
        Kt = Object.keys || function(r) {
            return zv(r, qv)
        },
        Yv = B,
        Xv = Ki,
        Jv = V,
        Zv = W,
        Qv = me,
        ed = Kt;
    jo.f = Yv && !Xv ? Object.defineProperties : function(r, t) {
        Zv(r);
        for (var n = Qv(t), i = ed(t), o = i.length, a = 0, s; o > a;) Jv.f(r, s = i[a++], n[s]);
        return r
    };
    var rd = Ue,
        td = rd("document", "documentElement"),
        nd = W,
        id = jo,
        Do = Mt,
        od = yr,
        ad = td,
        sd = St,
        cd = Rt,
        Uo = ">",
        Lo = "<",
        Vt = "prototype",
        zt = "script",
        Mo = cd("IE_PROTO"),
        qt = function() {},
        No = function(e) {
            return Lo + zt + Uo + e + Lo + "/" + zt + Uo
        },
        Fo = function(e) {
            e.write(No("")), e.close();
            var r = e.parentWindow.Object;
            return e = null, r
        },
        ud = function() {
            var e = sd("iframe"),
                r = "java" + zt + ":",
                t;
            return e.style.display = "none", ad.appendChild(e), e.src = String(r), t = e.contentWindow.document, t.open(), t.write(No("document.F=Object")), t.close(), t.F
        },
        Rr, Ar = function() {
            try {
                Rr = new ActiveXObject("htmlfile")
            } catch (r) {}
            Ar = typeof document != "undefined" ? document.domain && Rr ? Fo(Rr) : ud() : Fo(Rr);
            for (var e = Do.length; e--;) delete Ar[Vt][Do[e]];
            return Ar()
        };
    od[Mo] = !0;
    var kr = Object.create || function(r, t) {
            var n;
            return r !== null ? (qt[Vt] = nd(r), n = new qt, qt[Vt] = null, n[Mo] = r) : n = Ar(), t === void 0 ? n : id.f(n, t)
        },
        ld = j,
        fd = kr,
        vd = V.f,
        Yt = ld("unscopables"),
        Xt = Array.prototype;
    Xt[Yt] === void 0 && vd(Xt, Yt, {
        configurable: !0,
        value: fd(null)
    });
    var Bo = function(e) {
            Xt[Yt][e] = !0
        },
        dd = z,
        pd = ao.includes,
        hd = x,
        gd = Bo,
        _d = hd(function() {
            return !Array(1).includes()
        });
    dd({
        target: "Array",
        proto: !0,
        forced: _d
    }, {
        includes: function(r) {
            return pd(this, r, arguments.length > 1 ? arguments[1] : void 0)
        }
    }), gd("includes");
    var yd = x,
        bd = !yd(function() {
            function e() {}
            return e.prototype.constructor = null, Object.getPrototypeOf(new e) !== e.prototype
        }),
        $d = K,
        md = A,
        wd = le,
        Sd = Rt,
        Id = bd,
        Go = Sd("IE_PROTO"),
        Jt = Object,
        Od = Jt.prototype,
        Wo = Id ? Jt.getPrototypeOf : function(e) {
            var r = wd(e);
            if ($d(r, Go)) return r[Go];
            var t = r.constructor;
            return md(t) && r instanceof t ? t.prototype : r instanceof Jt ? Od : null
        },
        xd = x,
        Td = A,
        Ed = L,
        Ho = Wo,
        Pd = fe,
        Rd = j,
        Zt = Rd("iterator"),
        Ko = !1,
        ve, Qt, en;
    [].keys && (en = [].keys(), "next" in en ? (Qt = Ho(Ho(en)), Qt !== Object.prototype && (ve = Qt)) : Ko = !0);
    var Ad = !Ed(ve) || xd(function() {
        var e = {};
        return ve[Zt].call(e) !== e
    });
    Ad && (ve = {}), Td(ve[Zt]) || Pd(ve, Zt, function() {
        return this
    });
    var Vo = {
            IteratorPrototype: ve,
            BUGGY_SAFARI_ITERATORS: Ko
        },
        kd = V.f,
        Cd = K,
        jd = j,
        zo = jd("toStringTag"),
        Cr = function(e, r, t) {
            e && !t && (e = e.prototype), e && !Cd(e, zo) && kd(e, zo, {
                configurable: !0,
                value: r
            })
        },
        Dd = Vo.IteratorPrototype,
        Ud = kr,
        Ld = dr,
        Md = Cr,
        Nd = Ge,
        Fd = function() {
            return this
        },
        Bd = function(e, r, t, n) {
            var i = r + " Iterator";
            return e.prototype = Ud(Dd, {
                next: Ld(+!n, t)
            }), Md(e, i, !1), Nd[i] = Fd, e
        },
        Gd = P,
        Wd = gr,
        Hd = function(e, r, t) {
            try {
                return Gd(Wd(Object.getOwnPropertyDescriptor(e, r)[t]))
            } catch (n) {}
        },
        Kd = L,
        Vd = function(e) {
            return Kd(e) || e === null
        },
        zd = Vd,
        qd = String,
        Yd = TypeError,
        Xd = function(e) {
            if (zd(e)) return e;
            throw new Yd("Can't set " + qd(e) + " as a prototype")
        },
        Jd = Hd,
        Zd = L,
        Qd = ue,
        ep = Xd,
        qo = Object.setPrototypeOf || ("__proto__" in {} ? function() {
            var e = !1,
                r = {},
                t;
            try {
                t = Jd(Object.prototype, "__proto__", "set"), t(r, []), e = r instanceof Array
            } catch (n) {}
            return function(i, o) {
                return Qd(i), ep(o), Zd(i) && (e ? t(i, o) : i.__proto__ = o), i
            }
        }() : void 0),
        rp = z,
        tp = M,
        Yo = Xi,
        np = A,
        ip = Bd,
        Xo = Wo,
        Jo = qo,
        op = Cr,
        ap = Se,
        rn = fe,
        sp = j,
        cp = Ge,
        Zo = Vo,
        up = Yo.PROPER,
        lp = Yo.CONFIGURABLE,
        Qo = Zo.IteratorPrototype,
        jr = Zo.BUGGY_SAFARI_ITERATORS,
        We = sp("iterator"),
        ea = "keys",
        He = "values",
        ra = "entries",
        fp = function() {
            return this
        },
        tn = function(e, r, t, n, i, o, a) {
            ip(t, r, n);
            var s = function(y) {
                    if (y === i && v) return v;
                    if (!jr && y && y in f) return f[y];
                    switch (y) {
                        case ea:
                            return function() {
                                return new t(this, y)
                            };
                        case He:
                            return function() {
                                return new t(this, y)
                            };
                        case ra:
                            return function() {
                                return new t(this, y)
                            }
                    }
                    return function() {
                        return new t(this)
                    }
                },
                l = r + " Iterator",
                c = !1,
                f = e.prototype,
                u = f[We] || f["@@iterator"] || i && f[i],
                v = !jr && u || s(i),
                d = r === "Array" && f.entries || u,
                g, w, $;
            if (d && (g = Xo(d.call(new e)), g !== Object.prototype && g.next && (Xo(g) !== Qo && (Jo ? Jo(g, Qo) : np(g[We]) || rn(g, We, fp)), op(g, l, !0))), up && i === He && u && u.name !== He && (lp ? ap(f, "name", He) : (c = !0, v = function() {
                    return tp(u, this)
                })), i)
                if (w = {
                        values: s(He),
                        keys: o ? v : s(ea),
                        entries: s(ra)
                    }, a)
                    for ($ in w)(jr || c || !($ in f)) && rn(f, $, w[$]);
                else rp({
                    target: r,
                    proto: !0,
                    forced: jr || c
                }, w);
            return f[We] !== v && rn(f, We, v, {
                name: i
            }), cp[r] = v, w
        },
        nn = function(e, r) {
            return {
                value: e,
                done: r
            }
        },
        vp = me,
        on = Bo,
        ta = Ge,
        na = Ne,
        dp = V.f,
        pp = tn,
        Dr = nn,
        hp = B,
        ia = "Array Iterator",
        gp = na.set,
        _p = na.getterFor(ia),
        yp = pp(Array, "Array", function(e, r) {
            gp(this, {
                type: ia,
                target: vp(e),
                index: 0,
                kind: r
            })
        }, function() {
            var e = _p(this),
                r = e.target,
                t = e.index++;
            if (!r || t >= r.length) return e.target = null, Dr(void 0, !0);
            switch (e.kind) {
                case "keys":
                    return Dr(t, !1);
                case "values":
                    return Dr(r[t], !1)
            }
            return Dr([t, r[t]], !1)
        }, "values"),
        oa = ta.Arguments = ta.Array;
    if (on("keys"), on("values"), on("entries"), hp && oa.name !== "values") try {
        dp(oa, "name", {
            value: "values"
        })
    } catch (e) {}
    var bp = z,
        $p = Wt.map,
        mp = wo,
        wp = mp("map");
    bp({
        target: "Array",
        proto: !0,
        forced: !wp
    }, {
        map: function(r) {
            return $p(this, r, arguments.length > 1 ? arguments[1] : void 0)
        }
    });
    var aa = {
            exports: {}
        },
        sa = {},
        Sp = P,
        Ip = Sp([].slice),
        Op = ne,
        xp = me,
        ca = Sr.f,
        Tp = Ip,
        ua = typeof window == "object" && window && Object.getOwnPropertyNames ? Object.getOwnPropertyNames(window) : [],
        Ep = function(e) {
            try {
                return ca(e)
            } catch (r) {
                return Tp(ua)
            }
        };
    sa.f = function(r) {
        return ua && Op(r) === "Window" ? Ep(r) : ca(xp(r))
    };
    var Pp = x,
        Rp = Pp(function() {
            if (typeof ArrayBuffer == "function") {
                var e = new ArrayBuffer(8);
                Object.isExtensible(e) && Object.defineProperty(e, "a", {
                    value: 8
                })
            }
        }),
        Ap = x,
        kp = L,
        Cp = ne,
        la = Rp,
        Ur = Object.isExtensible,
        jp = Ap(function() {
            Ur(1)
        }),
        Dp = jp || la ? function(r) {
            return !kp(r) || la && Cp(r) === "ArrayBuffer" ? !1 : Ur ? Ur(r) : !0
        } : Ur,
        Up = x,
        Lp = !Up(function() {
            return Object.isExtensible(Object.preventExtensions({}))
        }),
        Mp = z,
        Np = P,
        Fp = yr,
        Bp = L,
        an = K,
        Gp = V.f,
        fa = Sr,
        Wp = sa,
        sn = Dp,
        Hp = $t,
        Kp = Lp,
        va = !1,
        Q = Hp("meta"),
        Vp = 0,
        cn = function(e) {
            Gp(e, Q, {
                value: {
                    objectID: "O" + Vp++,
                    weakData: {}
                }
            })
        },
        zp = function(e, r) {
            if (!Bp(e)) return typeof e == "symbol" ? e : (typeof e == "string" ? "S" : "P") + e;
            if (!an(e, Q)) {
                if (!sn(e)) return "F";
                if (!r) return "E";
                cn(e)
            }
            return e[Q].objectID
        },
        qp = function(e, r) {
            if (!an(e, Q)) {
                if (!sn(e)) return !0;
                if (!r) return !1;
                cn(e)
            }
            return e[Q].weakData
        },
        Yp = function(e) {
            return Kp && va && sn(e) && !an(e, Q) && cn(e), e
        },
        Xp = function() {
            Jp.enable = function() {}, va = !0;
            var e = fa.f,
                r = Np([].splice),
                t = {};
            t[Q] = 1, e(t).length && (fa.f = function(n) {
                for (var i = e(n), o = 0, a = i.length; o < a; o++)
                    if (i[o] === Q) {
                        r(i, o, 1);
                        break
                    }
                return i
            }, Mp({
                target: "Object",
                stat: !0,
                forced: !0
            }, {
                getOwnPropertyNames: Wp.f
            }))
        },
        Jp = aa.exports = {
            enable: Xp,
            fastKey: zp,
            getWeakData: qp,
            onFreeze: Yp
        };
    Fp[Q] = !0;
    var da = aa.exports,
        Zp = Tr,
        Qp = M,
        eh = W,
        rh = dt,
        th = Oo,
        nh = Or,
        pa = pr,
        ih = To,
        oh = Ht,
        ha = Io,
        ah = TypeError,
        Lr = function(e, r) {
            this.stopped = e, this.result = r
        },
        ga = Lr.prototype,
        _a = function(e, r, t) {
            var n = t && t.that,
                i = !!(t && t.AS_ENTRIES),
                o = !!(t && t.IS_RECORD),
                a = !!(t && t.IS_ITERATOR),
                s = !!(t && t.INTERRUPTED),
                l = Zp(r, n),
                c, f, u, v, d, g, w, $ = function(_) {
                    return c && ha(c, "normal"), new Lr(!0, _)
                },
                y = function(_) {
                    return i ? (eh(_), s ? l(_[0], _[1], $) : l(_[0], _[1])) : s ? l(_, $) : l(_)
                };
            if (o) c = e.iterator;
            else if (a) c = e;
            else {
                if (f = oh(e), !f) throw new ah(rh(e) + " is not iterable");
                if (th(f)) {
                    for (u = 0, v = nh(e); v > u; u++)
                        if (d = y(e[u]), d && pa(ga, d)) return d;
                    return new Lr(!1)
                }
                c = ih(e, f)
            }
            for (g = o ? e.next : c.next; !(w = Qp(g, c)).done;) {
                try {
                    d = y(w.value)
                } catch (_) {
                    ha(c, "throw", _)
                }
                if (typeof d == "object" && d && pa(ga, d)) return d
            }
            return new Lr(!1)
        },
        sh = pr,
        ch = TypeError,
        ya = function(e, r) {
            if (sh(r, e)) return e;
            throw new ch("Incorrect invocation")
        },
        uh = A,
        lh = L,
        ba = qo,
        fh = function(e, r, t) {
            var n, i;
            return ba && uh(n = r.constructor) && n !== t && lh(i = n.prototype) && i !== t.prototype && ba(e, i), e
        },
        vh = z,
        dh = C,
        ph = P,
        $a = lo,
        hh = fe,
        gh = da,
        _h = _a,
        yh = ya,
        bh = A,
        $h = De,
        un = L,
        ln = x,
        mh = Co,
        wh = Cr,
        Sh = fh,
        Ih = function(e, r, t) {
            var n = e.indexOf("Map") !== -1,
                i = e.indexOf("Weak") !== -1,
                o = n ? "set" : "add",
                a = dh[e],
                s = a && a.prototype,
                l = a,
                c = {},
                f = function(y) {
                    var _ = ph(s[y]);
                    hh(s, y, y === "add" ? function(h) {
                        return _(this, h === 0 ? 0 : h), this
                    } : y === "delete" ? function(p) {
                        return i && !un(p) ? !1 : _(this, p === 0 ? 0 : p)
                    } : y === "get" ? function(h) {
                        return i && !un(h) ? void 0 : _(this, h === 0 ? 0 : h)
                    } : y === "has" ? function(h) {
                        return i && !un(h) ? !1 : _(this, h === 0 ? 0 : h)
                    } : function(h, b) {
                        return _(this, h === 0 ? 0 : h, b), this
                    })
                },
                u = $a(e, !bh(a) || !(i || s.forEach && !ln(function() {
                    new a().entries().next()
                })));
            if (u) l = t.getConstructor(r, e, n, o), gh.enable();
            else if ($a(e, !0)) {
                var v = new l,
                    d = v[o](i ? {} : -0, 1) !== v,
                    g = ln(function() {
                        v.has(1)
                    }),
                    w = mh(function(y) {
                        new a(y)
                    }),
                    $ = !i && ln(function() {
                        for (var y = new a, _ = 5; _--;) y[o](_, _);
                        return !y.has(-0)
                    });
                w || (l = r(function(y, _) {
                    yh(y, s);
                    var p = Sh(new a, y, l);
                    return $h(_) || _h(_, p[o], {
                        that: p,
                        AS_ENTRIES: n
                    }), p
                }), l.prototype = s, s.constructor = l), (g || $) && (f("delete"), f("has"), n && f("get")), ($ || d) && f(o), i && s.clear && delete s.clear
            }
            return c[e] = l, vh({
                global: !0,
                constructor: !0,
                forced: l !== a
            }, c), wh(l, e), i || t.setStrong(l, e, n), l
        },
        ma = io,
        Oh = V,
        wa = function(e, r, t) {
            return t.get && ma(t.get, r, {
                getter: !0
            }), t.set && ma(t.set, r, {
                setter: !0
            }), Oh.f(e, r, t)
        },
        xh = fe,
        Th = function(e, r, t) {
            for (var n in r) xh(e, n, r[n], t);
            return e
        },
        Eh = Ue,
        Ph = wa,
        Rh = j,
        Ah = B,
        Sa = Rh("species"),
        kh = function(e) {
            var r = Eh(e);
            Ah && r && !r[Sa] && Ph(r, Sa, {
                configurable: !0,
                get: function() {
                    return this
                }
            })
        },
        Ia = kr,
        Ch = wa,
        Oa = Th,
        jh = Tr,
        Dh = ya,
        Uh = De,
        Lh = _a,
        Mh = tn,
        Mr = nn,
        Nh = kh,
        Ke = B,
        xa = da.fastKey,
        Ta = Ne,
        Ea = Ta.set,
        fn = Ta.getterFor,
        Fh = {
            getConstructor: function(e, r, t, n) {
                var i = e(function(c, f) {
                        Dh(c, o), Ea(c, {
                            type: r,
                            index: Ia(null),
                            first: null,
                            last: null,
                            size: 0
                        }), Ke || (c.size = 0), Uh(f) || Lh(f, c[n], {
                            that: c,
                            AS_ENTRIES: t
                        })
                    }),
                    o = i.prototype,
                    a = fn(r),
                    s = function(c, f, u) {
                        var v = a(c),
                            d = l(c, f),
                            g, w;
                        return d ? d.value = u : (v.last = d = {
                            index: w = xa(f, !0),
                            key: f,
                            value: u,
                            previous: g = v.last,
                            next: null,
                            removed: !1
                        }, v.first || (v.first = d), g && (g.next = d), Ke ? v.size++ : c.size++, w !== "F" && (v.index[w] = d)), c
                    },
                    l = function(c, f) {
                        var u = a(c),
                            v = xa(f),
                            d;
                        if (v !== "F") return u.index[v];
                        for (d = u.first; d; d = d.next)
                            if (d.key === f) return d
                    };
                return Oa(o, {
                    clear: function() {
                        for (var f = this, u = a(f), v = u.first; v;) v.removed = !0, v.previous && (v.previous = v.previous.next = null), v = v.next;
                        u.first = u.last = null, u.index = Ia(null), Ke ? u.size = 0 : f.size = 0
                    },
                    delete: function(c) {
                        var f = this,
                            u = a(f),
                            v = l(f, c);
                        if (v) {
                            var d = v.next,
                                g = v.previous;
                            delete u.index[v.index], v.removed = !0, g && (g.next = d), d && (d.previous = g), u.first === v && (u.first = d), u.last === v && (u.last = g), Ke ? u.size-- : f.size--
                        }
                        return !!v
                    },
                    forEach: function(f) {
                        for (var u = a(this), v = jh(f, arguments.length > 1 ? arguments[1] : void 0), d; d = d ? d.next : u.first;)
                            for (v(d.value, d.key, this); d && d.removed;) d = d.previous
                    },
                    has: function(f) {
                        return !!l(this, f)
                    }
                }), Oa(o, t ? {
                    get: function(f) {
                        var u = l(this, f);
                        return u && u.value
                    },
                    set: function(f, u) {
                        return s(this, f === 0 ? 0 : f, u)
                    }
                } : {
                    add: function(f) {
                        return s(this, f = f === 0 ? 0 : f, f)
                    }
                }), Ke && Ch(o, "size", {
                    configurable: !0,
                    get: function() {
                        return a(this).size
                    }
                }), i
            },
            setStrong: function(e, r, t) {
                var n = r + " Iterator",
                    i = fn(r),
                    o = fn(n);
                Mh(e, r, function(a, s) {
                    Ea(this, {
                        type: n,
                        target: a,
                        state: i(a),
                        kind: s,
                        last: null
                    })
                }, function() {
                    for (var a = o(this), s = a.kind, l = a.last; l && l.removed;) l = l.previous;
                    return !a.target || !(a.last = l = l ? l.next : a.state.first) ? (a.target = null, Mr(void 0, !0)) : Mr(s === "keys" ? l.key : s === "values" ? l.value : [l.key, l.value], !1)
                }, t ? "entries" : "values", !t, !0), Nh(r)
            }
        },
        Bh = Ih,
        Gh = Fh;
    Bh("Map", function(e) {
        return function() {
            return e(this, arguments.length ? arguments[0] : void 0)
        }
    }, Gh);
    var Pa = B,
        Wh = P,
        Hh = M,
        Kh = x,
        vn = Kt,
        Vh = Nt,
        zh = at,
        qh = le,
        Yh = ut,
        Oe = Object.assign,
        Ra = Object.defineProperty,
        Xh = Wh([].concat),
        Jh = !Oe || Kh(function() {
            if (Pa && Oe({
                    b: 1
                }, Oe(Ra({}, "a", {
                    enumerable: !0,
                    get: function() {
                        Ra(this, "b", {
                            value: 3,
                            enumerable: !1
                        })
                    }
                }), {
                    b: 2
                })).b !== 1) return !0;
            var e = {},
                r = {},
                t = Symbol("assign detection"),
                n = "abcdefghijklmnopqrst";
            return e[t] = 7, n.split("").forEach(function(i) {
                r[i] = i
            }), Oe({}, e)[t] !== 7 || vn(Oe({}, r)).join("") !== n
        }) ? function(r, t) {
            for (var n = qh(r), i = arguments.length, o = 1, a = Vh.f, s = zh.f; i > o;)
                for (var l = Yh(arguments[o++]), c = a ? Xh(vn(l), a(l)) : vn(l), f = c.length, u = 0, v; f > u;) v = c[u++], (!Pa || Hh(s, l, v)) && (n[v] = l[v]);
            return n
        } : Oe,
        Zh = z,
        Aa = Jh;
    Zh({
        target: "Object",
        stat: !0,
        arity: 2,
        forced: Object.assign !== Aa
    }, {
        assign: Aa
    });
    var Qh = z,
        eg = le,
        ka = Kt,
        rg = x,
        tg = rg(function() {
            ka(1)
        });
    Qh({
        target: "Object",
        stat: !0,
        forced: tg
    }, {
        keys: function(r) {
            return ka(eg(r))
        }
    });
    var ng = Ft,
        ig = Pr,
        og = ng ? {}.toString : function() {
            return "[object " + ig(this) + "]"
        },
        ag = Ft,
        sg = fe,
        cg = og;
    ag || sg(Object.prototype, "toString", cg, {
        unsafe: !0
    });
    var ug = Pr,
        lg = String,
        xe = function(e) {
            if (ug(e) === "Symbol") throw new TypeError("Cannot convert a Symbol value to a string");
            return lg(e)
        },
        fg = W,
        Ca = function() {
            var e = fg(this),
                r = "";
            return e.hasIndices && (r += "d"), e.global && (r += "g"), e.ignoreCase && (r += "i"), e.multiline && (r += "m"), e.dotAll && (r += "s"), e.unicode && (r += "u"), e.unicodeSets && (r += "v"), e.sticky && (r += "y"), r
        },
        dn = x,
        vg = C,
        pn = vg.RegExp,
        ja = dn(function() {
            var e = pn("a", "y");
            return e.lastIndex = 2, e.exec("abcd") !== null
        });
    ja || dn(function() {
        return !pn("a", "y").sticky
    });
    var dg = ja || dn(function() {
            var e = pn("^r", "gy");
            return e.lastIndex = 2, e.exec("str") !== null
        }),
        pg = {
            BROKEN_CARET: dg
        },
        hg = x,
        gg = C,
        _g = gg.RegExp,
        yg = hg(function() {
            var e = _g(".", "s");
            return !(e.dotAll && e.test("\n") && e.flags === "s")
        }),
        bg = x,
        $g = C,
        mg = $g.RegExp,
        wg = bg(function() {
            var e = mg("(?<a>b)", "g");
            return e.exec("b").groups.a !== "b" || "b".replace(e, "$<a>c") !== "bc"
        }),
        Te = M,
        Nr = P,
        Sg = xe,
        Ig = Ca,
        Og = pg,
        xg = bt,
        Tg = kr,
        Eg = Ne.get,
        Pg = yg,
        Rg = wg,
        Ag = xg("native-string-replace", String.prototype.replace),
        Fr = RegExp.prototype.exec,
        hn = Fr,
        kg = Nr("".charAt),
        Cg = Nr("".indexOf),
        jg = Nr("".replace),
        gn = Nr("".slice),
        _n = function() {
            var e = /a/,
                r = /b*/g;
            return Te(Fr, e, "a"), Te(Fr, r, "a"), e.lastIndex !== 0 || r.lastIndex !== 0
        }(),
        Da = Og.BROKEN_CARET,
        yn = /()??/.exec("")[1] !== void 0,
        Dg = _n || yn || Da || Pg || Rg;
    Dg && (hn = function(r) {
        var t = this,
            n = Eg(t),
            i = Sg(r),
            o = n.raw,
            a, s, l, c, f, u, v;
        if (o) return o.lastIndex = t.lastIndex, a = Te(hn, o, i), t.lastIndex = o.lastIndex, a;
        var d = n.groups,
            g = Da && t.sticky,
            w = Te(Ig, t),
            $ = t.source,
            y = 0,
            _ = i;
        if (g && (w = jg(w, "y", ""), Cg(w, "g") === -1 && (w += "g"), _ = gn(i, t.lastIndex), t.lastIndex > 0 && (!t.multiline || t.multiline && kg(i, t.lastIndex - 1) !== "\n") && ($ = "(?: " + $ + ")", _ = " " + _, y++), s = new RegExp("^(?:" + $ + ")", w)), yn && (s = new RegExp("^" + $ + "$(?!\\s)", w)), _n && (l = t.lastIndex), c = Te(Fr, g ? s : t, _), g ? c ? (c.input = gn(c.input, y), c[0] = gn(c[0], y), c.index = t.lastIndex, t.lastIndex += c[0].length) : t.lastIndex = 0 : _n && c && (t.lastIndex = t.global ? c.index + c[0].length : l), yn && c && c.length > 1 && Te(Ag, c[0], s, function() {
                for (f = 1; f < arguments.length - 2; f++) arguments[f] === void 0 && (c[f] = void 0)
            }), c && d)
            for (c.groups = u = Tg(null), f = 0; f < d.length; f++) v = d[f], u[v[0]] = c[v[1]];
        return c
    });
    var bn = hn,
        Ug = z,
        Ua = bn;
    Ug({
        target: "RegExp",
        proto: !0,
        forced: /./.exec !== Ua
    }, {
        exec: Ua
    });
    var Lg = L,
        Mg = ne,
        Ng = j,
        Fg = Ng("match"),
        Bg = function(e) {
            var r;
            return Lg(e) && ((r = e[Fg]) !== void 0 ? !!r : Mg(e) === "RegExp")
        },
        Gg = Bg,
        Wg = TypeError,
        Hg = function(e) {
            if (Gg(e)) throw new Wg("The method doesn't accept regular expressions");
            return e
        },
        Kg = j,
        Vg = Kg("match"),
        zg = function(e) {
            var r = /./;
            try {
                "/./" [e](r)
            } catch (t) {
                try {
                    return r[Vg] = !1, "/./" [e](r)
                } catch (n) {}
            }
            return !1
        },
        qg = z,
        Yg = P,
        Xg = Hg,
        Jg = ue,
        La = xe,
        Zg = zg,
        Qg = Yg("".indexOf);
    qg({
        target: "String",
        proto: !0,
        forced: !Zg("includes")
    }, {
        includes: function(r) {
            return !!~Qg(La(Jg(this)), La(Xg(r)), arguments.length > 1 ? arguments[1] : void 0)
        }
    });
    var $n = P,
        e_ = Ir,
        r_ = xe,
        t_ = ue,
        n_ = $n("".charAt),
        Ma = $n("".charCodeAt),
        i_ = $n("".slice),
        o_ = function(e) {
            return function(r, t) {
                var n = r_(t_(r)),
                    i = e_(t),
                    o = n.length,
                    a, s;
                return i < 0 || i >= o ? "" : (a = Ma(n, i), a < 55296 || a > 56319 || i + 1 === o || (s = Ma(n, i + 1)) < 56320 || s > 57343 ? n_(n, i) : i_(n, i, i + 2))
            }
        },
        Na = {
            charAt: o_()
        },
        a_ = Na.charAt,
        s_ = xe,
        Fa = Ne,
        c_ = tn,
        Ba = nn,
        Ga = "String Iterator",
        u_ = Fa.set,
        l_ = Fa.getterFor(Ga);
    c_(String, "String", function(e) {
        u_(this, {
            type: Ga,
            string: s_(e),
            index: 0
        })
    }, function() {
        var r = l_(this),
            t = r.string,
            n = r.index,
            i;
        return n >= t.length ? Ba(void 0, !0) : (i = a_(t, n), r.index += i.length, Ba(i, !1))
    });
    var Wa = M,
        Ha = fe,
        f_ = bn,
        Ka = x,
        Va = j,
        v_ = Se,
        d_ = Va("species"),
        mn = RegExp.prototype,
        za = function(e, r, t, n) {
            var i = Va(e),
                o = !Ka(function() {
                    var c = {};
                    return c[i] = function() {
                        return 7
                    }, "" [e](c) !== 7
                }),
                a = o && !Ka(function() {
                    var c = !1,
                        f = /a/;
                    return e === "split" && (f = {}, f.constructor = {}, f.constructor[d_] = function() {
                        return f
                    }, f.flags = "", f[i] = /./ [i]), f.exec = function() {
                        return c = !0, null
                    }, f[i](""), !c
                });
            if (!o || !a || t) {
                var s = /./ [i],
                    l = r(i, "" [e], function(c, f, u, v, d) {
                        var g = f.exec;
                        return g === f_ || g === mn.exec ? o && !d ? {
                            done: !0,
                            value: Wa(s, f, u, v)
                        } : {
                            done: !0,
                            value: Wa(c, u, f, v)
                        } : {
                            done: !1
                        }
                    });
                Ha(String.prototype, e, l[0]), Ha(mn, i, l[1])
            }
            n && v_(mn[i], "sham", !0)
        },
        p_ = Na.charAt,
        qa = function(e, r, t) {
            return r + (t ? p_(e, r).length : 1)
        },
        h_ = C,
        g_ = x,
        Ya = h_.RegExp,
        __ = !g_(function() {
            var e = !0;
            try {
                Ya(".", "d")
            } catch (l) {
                e = !1
            }
            var r = {},
                t = "",
                n = e ? "dgimsy" : "gimsy",
                i = function(l, c) {
                    Object.defineProperty(r, l, {
                        get: function() {
                            return t += c, !0
                        }
                    })
                },
                o = {
                    dotAll: "s",
                    global: "g",
                    ignoreCase: "i",
                    multiline: "m",
                    sticky: "y"
                };
            e && (o.hasIndices = "d");
            for (var a in o) i(a, o[a]);
            var s = Object.getOwnPropertyDescriptor(Ya.prototype, "flags").get.call(r);
            return s !== n || t !== n
        }),
        y_ = {
            correct: __
        },
        b_ = M,
        $_ = K,
        m_ = pr,
        Xa = y_,
        w_ = Ca,
        S_ = RegExp.prototype,
        Ja = Xa.correct ? function(e) {
            return e.flags
        } : function(e) {
            return !Xa.correct && m_(S_, e) && !$_(e, "flags") ? b_(w_, e) : e.flags
        },
        Za = M,
        I_ = W,
        O_ = A,
        x_ = ne,
        T_ = bn,
        E_ = TypeError,
        Qa = function(e, r) {
            var t = e.exec;
            if (O_(t)) {
                var n = Za(t, e, r);
                return n !== null && I_(n), n
            }
            if (x_(e) === "RegExp") return Za(T_, e, r);
            throw new E_("RegExp#exec called on incompatible receiver")
        },
        P_ = M,
        R_ = P,
        A_ = za,
        k_ = W,
        C_ = L,
        j_ = Ut,
        Br = xe,
        D_ = ue,
        U_ = Le,
        L_ = qa,
        M_ = Ja,
        es = Qa,
        rs = R_("".indexOf);
    A_("match", function(e, r, t) {
        return [function(i) {
            var o = D_(this),
                a = C_(i) ? U_(i, e) : void 0;
            return a ? P_(a, i, o) : new RegExp(i)[e](Br(o))
        }, function(n) {
            var i = k_(this),
                o = Br(n),
                a = t(r, i, o);
            if (a.done) return a.value;
            var s = Br(M_(i));
            if (rs(s, "g") === -1) return es(i, o);
            var l = rs(s, "u") !== -1;
            i.lastIndex = 0;
            for (var c = [], f = 0, u;
                (u = es(i, o)) !== null;) {
                var v = Br(u[0]);
                c[f] = v, v === "" && (i.lastIndex = L_(o, j_(i.lastIndex), l)), f++
            }
            return f === 0 ? null : c
        }]
    });
    var N_ = fr,
        ts = Function.prototype,
        ns = ts.apply,
        is = ts.call,
        F_ = typeof Reflect == "object" && Reflect.apply || (N_ ? is.bind(ns) : function() {
            return is.apply(ns, arguments)
        }),
        wn = P,
        B_ = le,
        G_ = Math.floor,
        Sn = wn("".charAt),
        W_ = wn("".replace),
        In = wn("".slice),
        H_ = /\$([$&'`]|\d{1,2}|<[^>]*>)/g,
        K_ = /\$([$&'`]|\d{1,2})/g,
        V_ = function(e, r, t, n, i, o) {
            var a = t + e.length,
                s = n.length,
                l = K_;
            return i !== void 0 && (i = B_(i), l = H_), W_(o, l, function(c, f) {
                var u;
                switch (Sn(f, 0)) {
                    case "$":
                        return "$";
                    case "&":
                        return e;
                    case "`":
                        return In(r, 0, t);
                    case "'":
                        return In(r, a);
                    case "<":
                        u = i[In(f, 1, -1)];
                        break;
                    default:
                        var v = +f;
                        if (v === 0) return c;
                        if (v > s) {
                            var d = G_(v / 10);
                            return d === 0 ? c : d <= s ? n[d - 1] === void 0 ? Sn(f, 1) : n[d - 1] + Sn(f, 1) : c
                        }
                        u = n[v - 1]
                }
                return u === void 0 ? "" : u
            })
        },
        z_ = F_,
        os = M,
        Gr = P,
        q_ = za,
        Y_ = x,
        X_ = W,
        J_ = A,
        Z_ = L,
        Q_ = Ir,
        ey = Ut,
        de = xe,
        ry = ue,
        ty = qa,
        ny = Le,
        iy = V_,
        oy = Ja,
        ay = Qa,
        sy = j,
        On = sy("replace"),
        cy = Math.max,
        uy = Math.min,
        ly = Gr([].concat),
        xn = Gr([].push),
        Wr = Gr("".indexOf),
        as = Gr("".slice),
        fy = function(e) {
            return e === void 0 ? e : String(e)
        },
        vy = function() {
            return "a".replace(/./, "$0") === "$0"
        }(),
        ss = function() {
            return /./ [On] ? /./ [On]("a", "$0") === "" : !1
        }(),
        dy = !Y_(function() {
            var e = /./;
            return e.exec = function() {
                var r = [];
                return r.groups = {
                    a: "7"
                }, r
            }, "".replace(e, "$<a>") !== "7"
        });
    q_("replace", function(e, r, t) {
        var n = ss ? "$" : "$0";
        return [function(o, a) {
            var s = ry(this),
                l = Z_(o) ? ny(o, On) : void 0;
            return l ? os(l, o, s, a) : os(r, de(s), o, a)
        }, function(i, o) {
            var a = X_(this),
                s = de(i);
            if (typeof o == "string" && Wr(o, n) === -1 && Wr(o, "$<") === -1) {
                var l = t(r, a, s, o);
                if (l.done) return l.value
            }
            var c = J_(o);
            c || (o = de(o));
            var f = de(oy(a)),
                u = Wr(f, "g") !== -1,
                v;
            u && (v = Wr(f, "u") !== -1, a.lastIndex = 0);
            for (var d = [], g; g = ay(a, s), !(g === null || (xn(d, g), !u));) {
                var w = de(g[0]);
                w === "" && (a.lastIndex = ty(s, ey(a.lastIndex), v))
            }
            for (var $ = "", y = 0, _ = 0; _ < d.length; _++) {
                g = d[_];
                for (var p = de(g[0]), h = cy(uy(Q_(g.index), s.length), 0), b = [], S, E = 1; E < g.length; E++) xn(b, fy(g[E]));
                var T = g.groups;
                if (c) {
                    var U = ly([p], b, h, s);
                    T !== void 0 && xn(U, T), S = de(z_(o, void 0, U))
                } else S = iy(p, s, h, b, T, o);
                h >= y && ($ += as(s, y, h) + S, y = h + p.length)
            }
            return $ + as(s, y)
        }]
    }, !dy || !vy || ss);
    var cs = {
            CSSRuleList: 0,
            CSSStyleDeclaration: 0,
            CSSValueList: 0,
            ClientRectList: 0,
            DOMRectList: 0,
            DOMStringList: 0,
            DOMTokenList: 1,
            DataTransferItemList: 0,
            FileList: 0,
            HTMLAllCollection: 0,
            HTMLCollection: 0,
            HTMLFormElement: 0,
            HTMLSelectElement: 0,
            MediaList: 0,
            MimeTypeArray: 0,
            NamedNodeMap: 0,
            NodeList: 1,
            PaintRequestList: 0,
            Plugin: 0,
            PluginArray: 0,
            SVGLengthList: 0,
            SVGNumberList: 0,
            SVGPathSegList: 0,
            SVGPointList: 0,
            SVGStringList: 0,
            SVGTransformList: 0,
            SourceBufferList: 0,
            StyleSheetList: 0,
            TextTrackCueList: 0,
            TextTrackList: 0,
            TouchList: 0
        },
        py = St,
        Tn = py("span").classList,
        us = Tn && Tn.constructor && Tn.constructor.prototype,
        ls = us === Object.prototype ? void 0 : us,
        hy = x,
        gy = function(e, r) {
            var t = [][e];
            return !!t && hy(function() {
                t.call(null, r || function() {
                    return 1
                }, 1)
            })
        },
        _y = Wt.forEach,
        yy = gy,
        by = yy("forEach"),
        $y = by ? [].forEach : function(r) {
            return _y(this, r, arguments.length > 1 ? arguments[1] : void 0)
        },
        fs = C,
        vs = cs,
        my = ls,
        En = $y,
        wy = Se,
        ds = function(e) {
            if (e && e.forEach !== En) try {
                wy(e, "forEach", En)
            } catch (r) {
                e.forEach = En
            }
        };
    for (var Pn in vs) vs[Pn] && ds(fs[Pn] && fs[Pn].prototype);
    ds(my);
    var ps = C,
        hs = cs,
        Sy = ls,
        Ve = yp,
        gs = Se,
        Iy = Cr,
        Oy = j,
        Rn = Oy("iterator"),
        An = Ve.values,
        _s = function(e, r) {
            if (e) {
                if (e[Rn] !== An) try {
                    gs(e, Rn, An)
                } catch (n) {
                    e[Rn] = An
                }
                if (Iy(e, r, !0), hs[r]) {
                    for (var t in Ve)
                        if (e[t] !== Ve[t]) try {
                            gs(e, t, Ve[t])
                        } catch (n) {
                            e[t] = Ve[t]
                        }
                }
            }
        };
    for (var kn in hs) _s(ps[kn] && ps[kn].prototype, kn);
    _s(Sy, "DOMTokenList");
    /**
     * Smart Browser Detection Library
     * Advanced browser detection with anti-spoofing capabilities
     *
     * @version 1.0.0
     * @author Smart Browser Detection Team
     * @license MIT
     */
    var Cn = function() {
        function e() {
            Qs(this, e), this.cache = new Map, this.detectionMethods = ["apiDetection", "vendorDetection", "userAgentDetection", "cssDetection"], this.regexPatterns = {
                chrome: /(?:chrome|crios)\/(\d+\.\d+(?:\.\d+)?)/i,
                firefox: /(?:firefox|fxios)\/(\d+\.\d+(?:\.\d+)?)/i,
                safari: /(?:version|safari)\/(\d+\.\d+(?:\.\d+)?)/i,
                edge: /(?:edg|edge)\/(\d+\.\d+(?:\.\d+)?)/i,
                opera: /(?:opera|opr)\/(\d+\.\d+(?:\.\d+)?)/i,
                ie: /(?:msie\s(\d+\.\d+)|rv:(\d+\.\d+))/i,
                android: /android\s(\d+\.\d+(?:\.\d+)?)/i,
                ios: /os\s(\d+_\d+)/i,
                windows: /windows nt (10\.0|6\.3|6\.2|6\.1)/i,
                macos: /mac os x 10_(\d+)/i
            }
        }
        return rc(e, [{
            key: "detectBrowser",
            value: function() {
                var t = "browser_detection";
                if (this.cache.has(t)) return this.cache.get(t);
                var n = {
                        browser: "Unknown",
                        browserVersion: "Unknown",
                        engine: "Unknown",
                        engineVersion: "Unknown",
                        platform: "Unknown",
                        os: "Unknown",
                        osVersion: "Unknown",
                        isMobile: !1,
                        isTablet: !1,
                        isDesktop: !1,
                        confidence: 0,
                        detectionMethods: [],
                        userAgent: navigator.userAgent,
                        vendor: navigator.vendor,
                        timestamp: Date.now()
                    },
                    i = [],
                    o = hi(this.detectionMethods),
                    a;
                try {
                    for (o.s(); !(a = o.n()).done;) {
                        var s = a.value;
                        try {
                            var l = null;
                            switch (s) {
                                case "apiDetection":
                                    l = this.apiDetection();
                                    break;
                                case "vendorDetection":
                                    l = this.vendorDetection();
                                    break;
                                case "userAgentDetection":
                                    l = this.userAgentDetection();
                                    break;
                                case "cssDetection":
                                    l = this.cssDetection();
                                    break
                            }
                            l && l.browser !== "Unknown" && i.push(l)
                        } catch (v) {
                            console.warn("Detection method ".concat(s, " failed:"), v)
                        }
                    }
                } catch (v) {
                    o.e(v)
                } finally {
                    o.f()
                }
                if (i.length > 0) {
                    var c = this.selectBestResult(i);
                    Object.assign(n, c)
                }
                n.isMobile = this.detectMobile(), n.isTablet = this.detectTablet(), n.isDesktop = !n.isMobile && !n.isTablet;
                var f = this.getEngineInfo(n.browser);
                n.engine = f.engine, n.engineVersion = f.version;
                var u = this.getOSInfo();
                return n.os = u.os, n.osVersion = u.osVersion, n.browserVersion = this.getBrowserVersion(n.browser), this.cache.set(t, n), n
            }
        }, {
            key: "selectBestResult",
            value: function(t) {
                var n = {},
                    i = {},
                    o = {};
                t.forEach(function(c) {
                    var f = c.browser;
                    n[f] = (n[f] || 0) + 1, i[f] = Math.max(i[f] || 0, c.confidence), o[f] = c
                });
                var a = "Unknown",
                    s = 0;
                Object.keys(n).forEach(function(c) {
                    var f = n[c] || 0,
                        u = i[c] || 0,
                        v = f * u;
                    if (c === "Edge" && f >= 2) {
                        a = c, s = v;
                        return
                    }
                    if (c === "Chrome" && u >= .9) {
                        a = c, s = v;
                        return
                    }
                    v > s && (a = c, s = v)
                });
                var l = o[a];
                return {
                    browser: a,
                    confidence: l ? l.confidence : 0,
                    detectionMethods: t.filter(function(c) {
                        return c.browser === a
                    }).map(function(c) {
                        return c.method
                    })
                }
            }
        }, {
            key: "apiDetection",
            value: function() {
                var t = {
                    browser: "Unknown",
                    confidence: 0,
                    method: "apiDetection"
                };
                if (window.InstallTrigger !== void 0) t.browser = "Firefox", t.confidence = .95;
                else if (window.chrome && window.chrome.runtime && window.chrome.runtime.onConnect) t.browser = "Chrome", t.confidence = .95;
                else if (window.safari && window.safari.pushNotification) t.browser = "Safari", t.confidence = .95;
                else if (navigator.userAgentData && navigator.userAgentData.brands) {
                    var n = navigator.userAgentData.brands,
                        i = n.some(function(o) {
                            return o.brand === "Microsoft Edge"
                        });
                    i && (t.browser = "Edge", t.confidence = .95)
                } else window.opera && window.opera.version ? (t.browser = "Opera", t.confidence = .9) : document.documentMode && (t.browser = "Internet Explorer", t.confidence = .95);
                return t
            }
        }, {
            key: "vendorDetection",
            value: function() {
                var t = {
                        browser: "Unknown",
                        confidence: 0,
                        method: "vendorDetection"
                    },
                    n = navigator.vendor.toLowerCase(),
                    i = navigator.userAgent.toLowerCase();
                return i.includes("edg") ? (t.browser = "Edge", t.confidence = .9, t) : (n.includes("google") ? (t.browser = "Chrome", t.confidence = .9) : n.includes("apple") ? (t.browser = "Safari", t.confidence = .9) : n.includes("mozilla") ? (t.browser = "Firefox", t.confidence = .8) : n === "" && (i.includes("edg") || i.includes("edge") ? (t.browser = "Edge", t.confidence = .8) : i.includes("android") && i.includes("chrome") && i.includes("safari") && (t.browser = "Edge", t.confidence = .7)), t)
            }
        }, {
            key: "userAgentDetection",
            value: function() {
                var t = {
                        browser: "Unknown",
                        confidence: 0,
                        method: "userAgentDetection"
                    },
                    n = navigator.userAgent.toLowerCase();
                return n.includes("firefox") || n.includes("fxios") ? (t.browser = "Firefox", t.confidence = .85, t) : n.includes("edg") ? (t.browser = "Edge", t.confidence = .85, t) : n.includes("opr") || n.includes("opera") ? (t.browser = "Opera", t.confidence = .85, t) : n.includes("msie") || n.includes("trident") ? (t.browser = "Internet Explorer", t.confidence = .95, t) : n.includes("chrome") && !n.includes("edg") && !n.includes("opr") ? (t.browser = "Chrome", t.confidence = .8, n.includes("crios") && (t.browser = "Chrome", t.confidence = .95), t) : n.includes("safari") && navigator.vendor.toLowerCase().includes("google") ? (t.browser = "Chrome", t.confidence = .85, t) : n.includes("edge") ? (t.browser = "Edge", t.confidence = .85, t) : n.includes("android") && n.includes("chrome") && n.includes("safari") && !n.includes("firefox") && navigator.vendor === "" ? (t.browser = "Edge", t.confidence = .8, t) : (n.includes("safari") && !n.includes("chrome") && (t.browser = "Safari", t.confidence = .7), t)
            }
        }, {
            key: "cssDetection",
            value: function() {
                var t = {
                    browser: "Unknown",
                    confidence: 0,
                    method: "cssDetection"
                };
                try {
                    var n = document.createElement("div");
                    n.style.cssText = "position:absolute;top:-9999px;left:-9999px;", document.body.appendChild(n), n.style.webkitTransform = "translateZ(0)", n.style.webkitTransform !== "" && window.chrome && window.chrome.webstore && (t.browser = "Chrome", t.confidence = .7), n.style.webkitAppearance = "none", n.style.webkitAppearance !== "" && window.safari && window.safari.pushNotification && (t.browser = "Safari", t.confidence = .7), navigator.userAgent.toLowerCase().includes("edg") || navigator.userAgent.toLowerCase().includes("edge") ? (t.browser = "Edge", t.confidence = .7) : navigator.userAgent.toLowerCase().includes("android") && navigator.userAgent.toLowerCase().includes("chrome") && navigator.userAgent.toLowerCase().includes("safari") && navigator.vendor === "" && (t.browser = "Edge", t.confidence = .6), n.parentNode && n.parentNode.removeChild(n)
                } catch (i) {}
                return t
            }
        }, {
            key: "detectMobile",
            value: function() {
                var t = navigator.userAgent.toLowerCase(),
                    n = ["mobile", "android", "iphone", "ipod", "blackberry", "windows phone", "opera mini", "iemobile"],
                    i = n.some(function(s) {
                        return t.includes(s)
                    }),
                    o = "ontouchstart" in window || navigator.maxTouchPoints > 0,
                    a = window.innerWidth <= 768;
                return i || o && a
            }
        }, {
            key: "detectTablet",
            value: function() {
                var t = navigator.userAgent.toLowerCase(),
                    n = ["ipad", "tablet", "playbook", "silk"],
                    i = n.some(function(s) {
                        return t.includes(s)
                    }),
                    o = window.innerWidth > 768 && window.innerWidth <= 1024,
                    a = "ontouchstart" in window || navigator.maxTouchPoints > 0;
                return i || a && o
            }
        }, {
            key: "getBrowserVersion",
            value: function(t) {
                if (navigator.userAgentData && navigator.userAgentData.brands) {
                    var n = navigator.userAgentData.brands,
                        i = hi(n),
                        o;
                    try {
                        for (i.s(); !(o = i.n()).done;) {
                            var a = o.value;
                            if (a.brand.toLowerCase() === t.toLowerCase() || t === "Edge" && a.brand === "Microsoft Edge" || t === "Chrome" && a.brand === "Google Chrome") return a.version
                        }
                    } catch ($) {
                        i.e($)
                    } finally {
                        i.f()
                    }
                }
                var s = navigator.userAgent,
                    l = "Unknown";
                if (t === "Chrome") {
                    var c = s.match(this.regexPatterns.chrome);
                    c || (c = s.match(/crios\/(\d+\.\d+(?:\.\d+)?)/i)), c || (c = s.match(/chrome\/(\d+\.\d+(?:\.\d+)?)/i)), l = c && c[1] ? c[1] : "Unknown"
                } else if (t === "Firefox") {
                    var f = s.match(this.regexPatterns.firefox);
                    f || (f = s.match(/fxios\/(\d+\.\d+(?:\.\d+)?)/i)), f || (f = s.match(/firefox\/(\d+\.\d+(?:\.\d+)?)/i)), l = f && f[1] ? f[1] : "Unknown"
                } else if (t === "Safari") {
                    var u = s.match(this.regexPatterns.safari);
                    u || (u = s.match(/version\/(\d+\.\d+(?:\.\d+)?)/i)), u || (u = s.match(/mobile\/\w+\s(\d+\.\d+(?:\.\d+)?)/i)), l = u && u[1] ? u[1] : "Unknown"
                } else if (t === "Edge") {
                    var v = s.match(this.regexPatterns.edge);
                    v || (v = s.match(/edge\/(\d+\.\d+(?:\.\d+)?)/i)), v || (v = s.match(/edg\/(\d+\.\d+(?:\.\d+)?)/i)), l = v && v[1] ? v[1] : "Unknown"
                } else if (t === "Opera") {
                    var d = s.match(this.regexPatterns.opera);
                    d || (d = s.match(/opr\/(\d+\.\d+(?:\.\d+)?)/i)), d || (d = s.match(/opera\/(\d+\.\d+(?:\.\d+)?)/i)), l = d && d[1] ? d[1] : "Unknown"
                } else if (t === "Internet Explorer") {
                    var g = s.match(this.regexPatterns.ie);
                    g || (g = s.match(/rv:(\d+\.\d+(?:\.\d+)?)/i)), g || (g = s.match(/msie\s(\d+\.\d+(?:\.\d+)?)/i)), l = g && (g[1] || g[2]) && (g[1] || g[2]) || "Unknown"
                }
                if (l === "Unknown" && t !== "Unknown") {
                    var w = s.match(/(\d+\.\d+(?:\.\d+)?)/);
                    w && w[1] && (l = w[1])
                }
                return l
            }
        }, {
            key: "getEngineInfo",
            value: function(t) {
                var n = this.getBrowserVersion(t),
                    i = {
                        Chrome: {
                            engine: "Blink",
                            version: n
                        },
                        Edge: {
                            engine: "Blink",
                            version: n
                        },
                        Firefox: {
                            engine: "Gecko",
                            version: n
                        },
                        Safari: {
                            engine: "WebKit",
                            version: n
                        },
                        Opera: {
                            engine: "Blink",
                            version: n
                        },
                        "Internet Explorer": {
                            engine: "Trident",
                            version: n
                        },
                        Unknown: {
                            engine: "Unknown",
                            version: "Unknown"
                        }
                    },
                    o = i[t] || {
                        engine: "Unknown",
                        version: "Unknown"
                    };
                if (o.version === "Unknown" && t !== "Unknown") {
                    var a = navigator.userAgent;
                    if (o.engine === "Blink") {
                        var s = a.match(/blink\/(\d+\.\d+(?:\.\d+)?)/i);
                        s && s[1] && (o.version = s[1])
                    } else if (o.engine === "Gecko") {
                        var l = a.match(/gecko\/(\d+\.\d+(?:\.\d+)?)/i);
                        l && l[1] && (o.version = l[1])
                    } else if (o.engine === "WebKit") {
                        var c = a.match(/webkit\/(\d+\.\d+(?:\.\d+)?)/i);
                        c && c[1] && (o.version = c[1])
                    } else if (o.engine === "Trident") {
                        var f = a.match(/trident\/(\d+\.\d+(?:\.\d+)?)/i);
                        f && f[1] && (o.version = f[1])
                    }
                }
                return o
            }
        }, {
            key: "getOSInfo",
            value: function() {
                var t = navigator.userAgent.toLowerCase(),
                    n = "Unknown",
                    i = "Unknown";
                if (/win/i.test(t) || /windows/i.test(t)) {
                    n = "Windows";
                    var o = t.match(this.regexPatterns.windows);
                    o ? o[1] === "10.0" ? i = "Windows 10/11" : o[1] === "6.3" ? i = "Windows 8.1" : o[1] === "6.2" ? i = "Windows 8" : o[1] === "6.1" && (i = "Windows 7") : i = "Windows"
                } else if (/mac/i.test(t) || /macintosh/i.test(t)) {
                    n = "macOS";
                    var a = t.match(this.regexPatterns.macos);
                    if (a && a[1]) {
                        var s = parseInt(a[1]);
                        s >= 15 ? i = "macOS Big Sur+" : s >= 14 ? i = "macOS Mojave" : s >= 13 ? i = "macOS High Sierra" : s >= 12 ? i = "macOS Sierra" : s >= 11 ? i = "macOS El Capitan" : s >= 10 ? i = "macOS Yosemite" : i = "macOS ".concat(s)
                    } else i = "macOS"
                } else if (/linux/i.test(t) || /x11/i.test(t)) n = "Linux", t.includes("ubuntu") ? i = "Ubuntu" : t.includes("fedora") ? i = "Fedora" : t.includes("debian") ? i = "Debian" : t.includes("centos") ? i = "CentOS" : t.includes("redhat") ? i = "Red Hat" : i = "Linux";
                else if (/android/i.test(t)) {
                    n = "Android";
                    var l = t.match(this.regexPatterns.android);
                    if (l && l[1]) {
                        var c = parseFloat(l[1]);
                        c >= 14 ? i = "Android ".concat(l[1], " (Android 14+)") : c >= 13 ? i = "Android ".concat(l[1], " (Android 13)") : c >= 12 ? i = "Android ".concat(l[1], " (Android 12)") : c >= 11 ? i = "Android ".concat(l[1], " (Android 11)") : c >= 10 ? i = "Android ".concat(l[1], " (Android 10)") : i = "Android ".concat(l[1])
                    } else i = "Android"
                } else if (/iphone|ipad|ipod/i.test(t)) {
                    n = "iOS";
                    var f = t.match(this.regexPatterns.ios);
                    if (f && f[1]) {
                        var u = f[1].replace(/_/g, "."),
                            v = parseFloat(u);
                        v >= 17 ? i = "iOS ".concat(u, " (iOS 17+)") : v >= 16 ? i = "iOS ".concat(u, " (iOS 16)") : v >= 15 ? i = "iOS ".concat(u, " (iOS 15)") : v >= 14 ? i = "iOS ".concat(u, " (iOS 14)") : i = "iOS ".concat(u)
                    } else i = "iOS"
                }
                return {
                    os: n,
                    osVersion: i
                }
            }
        }, {
            key: "getPlatform",
            value: function() {
                return this.detectMobile() ? "Mobile" : this.detectTablet() ? "Tablet" : "Desktop"
            }
        }, {
            key: "getCompleteInfo",
            value: function() {
                var t = this.detectBrowser(),
                    n = this.getBrowserVersion(t.browser),
                    i = this.getOSInfo(),
                    o = i.os,
                    a = i.osVersion,
                    s = this.getPlatform(),
                    l = this.getEngineInfo(t.browser);
                return {
                    browser: t.browser,
                    browserVersion: n,
                    engine: l.engine,
                    engineVersion: l.version,
                    platform: s,
                    os: o,
                    osVersion: a,
                    isMobile: t.isMobile,
                    isTablet: t.isTablet,
                    isDesktop: t.isDesktop,
                    confidence: t.confidence,
                    detectionMethods: t.detectionMethods,
                    userAgent: navigator.userAgent,
                    vendor: navigator.vendor,
                    timestamp: t.timestamp
                }
            }
        }, {
            key: "clearCache",
            value: function() {
                this.cache.clear()
            }
        }, {
            key: "getCacheStats",
            value: function() {
                return {
                    size: this.cache.size,
                    keys: Array.from(this.cache.keys())
                }
            }
        }])
    }();
    typeof window != "undefined" && (window.SmartBrowserDetection = Cn), typeof module != "undefined" && module.exports && (module.exports = Cn);
    const xy = () => new Promise(e => {
            if (document.fonts && document.fonts.check("1em Inter")) {
                e();
                return
            }
            if (document.querySelector('link[href*="fonts.googleapis.com/css2?family=Inter"]')) {
                document.fonts ? document.fonts.ready.then(() => {
                    e()
                }) : setTimeout(e, 1e3);
                return
            }
            const t = document.createElement("link");
            t.rel = "preconnect", t.href = "https://fonts.googleapis.com", document.head.appendChild(t);
            const n = document.createElement("link");
            n.rel = "preconnect", n.href = "https://fonts.gstatic.com", n.crossOrigin = "anonymous", document.head.appendChild(n);
            const i = document.createElement("link");
            i.rel = "stylesheet", i.href = "https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,100..900;1,100..900&display=swap", i.onload = () => {
                e()
            }, i.onerror = () => {
                console.warn("Failed to load Inter font from Google Fonts, using fallback fonts"), e()
            }, document.head.appendChild(i)
        }),
        I = window.lsqBotConfig;

    function ys() {
        try {
            return new Cn().getCompleteInfo()
        } catch (e) {
            const r = navigator.userAgent,
                t = navigator.vendor || "";
            let n = "Unknown",
                i = "Unknown";
            return /edg/i.test(r) ? n = "Microsoft Edge" : /chrome/i.test(r) ? n = "Google Chrome" : /safari/i.test(r) ? n = "Apple Safari" : /firefox/i.test(r) ? n = "Mozilla Firefox" : /opr|opera/i.test(r) ? n = "Opera" : /msie|trident/i.test(r) && (n = "Internet Explorer"), /windows/i.test(r) ? i = "Windows" : /macintosh|mac os x/i.test(r) ? i = "macOS" : /android/i.test(r) ? i = "Android" : /linux/i.test(r) ? i = "Linux" : /iphone|ipad|ipod/i.test(r) && (i = "iOS"), {
                browser: n,
                browserVersion: "Unknown",
                platform: navigator.platform || "Unknown",
                os: i,
                osVersion: "Unknown",
                isMobile: /mobile|android|iphone|ipod|iemobile|blackberry|phone/i.test(r),
                isTablet: /ipad|tablet/i.test(r),
                isDesktop: !/mobile|android|iphone|ipod|iemobile|blackberry|phone|ipad|tablet/i.test(r),
                confidence: .2,
                userAgent: r,
                vendor: t
            }
        }
    }
    window.getBrowserInfo = ys;
    const Ty = e => new Promise(r => {
        const t = document.querySelector(e);
        if (t) {
            r(t);
            return
        }
        let n = null;
        const i = setInterval(() => {
            n || (n = setTimeout(() => {
                clearInterval(i), r(null)
            }, 20 * 1e3));
            const o = document.querySelector(e);
            o && (n && clearTimeout(n), clearInterval(i), r(o))
        }, 500)
    });
    window.isLsqConverseBotRendered = !1;

    function jn() {
        return window.isLsqConverseBotRendered ? Promise.resolve(!0) : new Promise(e => {
            const r = setInterval(() => {
                window.isLsqConverseBotRendered && (clearInterval(r), e(!0))
            }, 500)
        })
    }

    function bs() {
        var i;
        const e = "lsq-chatbot-element",
            r = document.getElementById("lsq-chatbot");
        let t = document.getElementById(e);
        t || (t = document.createElement("div"), t.id = e, r && r.parentNode ? r.parentNode.insertBefore(t, r) : (i = document.body) == null || i.appendChild(t));
        const n = r == null ? void 0 : r.getBoundingClientRect();
        if (n && t) {
            let o = !1;
            n.left > window.innerWidth / 2 && (o = !0);
            const a = window.innerHeight - n.top - n.height;
            if (t.style.position = "fixed", t.style.zIndex = "9999", t.style.bottom = "".concat(a + 48 + 10, "px"), o) {
                t.setAttribute("data-position", "right");
                const s = window.innerWidth - n.left - n.width;
                t.style.right = "".concat(s + 12, "px"), t.style.maxWidth = "".concat(window.innerWidth - s, "px")
            } else t.setAttribute("data-position", "left"), t.style.left = "".concat(n.left + 12, "px"), t.style.maxWidth = "".concat(window.innerWidth - n.left, "px")
        }
        return t
    }

    function $s() {
        return Ee(this, null, function*() {
            return new Promise(e => {
                let r = 0;
                const t = setInterval(() => {
                    const n = bs();
                    n && (clearInterval(t), e(n)), r++, r > 20 && (clearInterval(t), e(null))
                }, 500)
            })
        })
    }
    Ty("#lsq-chatbot").then(e => {
        var _;
        if (!e) return;
        const r = e;
        let t = 1,
            n = 1,
            i = 1,
            o = 1;
        const a = {},
            s = {},
            l = {};
        let c = null,
            f = null;

        function u() {
            var p;
            if ("geolocation" in navigator) {
                let h;
                navigator.geolocation.getCurrentPosition(function({
                    coords: {
                        latitude: S,
                        longitude: E
                    }
                }) {
                    var T;
                    h = {
                        lat: S,
                        long: E
                    }, a.location = h, (T = r.contentWindow) == null || T.postMessage(a, "*")
                }, function({
                    code: b,
                    PERMISSION_DENIED: S,
                    POSITION_UNAVAILABLE: E,
                    TIMEOUT: T
                }) {
                    var U;
                    switch ((U = r.contentWindow) == null || U.postMessage(a, "*"), b) {
                        case S:
                            console.error("User denied the request for Geolocation.");
                            break;
                        case E:
                            console.error("Location information is unavailable.");
                            break;
                        case T:
                            console.error("The request to get user location timed out.");
                            break;
                        default:
                            console.error("An unknown error occurred.");
                            break
                    }
                })
            } else(p = r.contentWindow) == null || p.postMessage(a, "*"), console.error("Geolocation is not supported by this browser.")
        }

        function v() {
            const p = {
                    deviceType: "",
                    browser: "",
                    platform: "",
                    cookieEnabled: !1,
                    language: "",
                    websiteUrl: "",
                    webpageUrl: ""
                },
                h = ys();
            p.browser = h.browser, p.browserVersion = h.browserVersion, p.deviceType = h.platform, p.platform = h.os, p.os = h.os, p.osVersion = h.osVersion, p.isMobile = h.isMobile, p.isTablet = h.isTablet, p.isDesktop = h.isDesktop, p.userAgent = h.userAgent, p.vendor = h.vendor, p.screenWidth = window.screen.width, p.screenHeight = window.screen.height, p.viewportWidth = window.innerWidth, p.viewportHeight = window.innerHeight, p.websiteUrl = window.location.origin, p.webpageUrl = window.location.href;
            try {
                p.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone, p.timezoneOffset = new Date().getTimezoneOffset()
            } catch (b) {
                p.timezone = "Unknown", p.timezoneOffset = 0
            }
            if ("connection" in navigator) {
                const b = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
                b && (p.connectionType = b.effectiveType || b.type || "Unknown", p.connectionDownlink = b.downlink || "Unknown", p.connectionRtt = b.rtt || "Unknown", p.connectionSaveData = b.saveData || !1)
            }
            if ("memory" in performance) {
                const b = performance.memory;
                p.memoryLimit = b.jsHeapSizeLimit, p.memoryUsed = b.usedJSHeapSize, p.memoryTotal = b.totalJSHeapSize
            }
            p.cpuCores = navigator.hardwareConcurrency || "Unknown", p.devicePixelRatio = window.devicePixelRatio || 1, p.colorDepth = window.screen.colorDepth || "Unknown", p.orientation = window.screen.orientation ? window.screen.orientation.type : "Unknown", Object.keys(p).length && (a.system = p), console.log("system", p), I != null && I.disableLocation || u()
        }

        function d(p) {
            const h = p.loggedInUserInfo ? p.loggedInUserInfo : {};
            Object.keys(h).forEach(b => {
                h[b] = h[b] || "", ["name", "email", "phoneNumber", "userId", "leadUniqueIdentifier", "customIntent", "ipAddress"].includes(b) || (h["key-" + t] = h[b], t++, delete h[b])
            }), Object.keys(h).length && (s.loggedInUserInfo = h), w(p)
        }

        function g() {
            const p = {},
                h = window.location,
                b = new URLSearchParams(h.search),
                S = b.get("utm_source"),
                E = b.get("utm_medium"),
                T = b.get("utm_campaign"),
                U = b.get("utm_content"),
                ee = b.get("utm_term");
            S && (p.utm_source = S), E && (p.utm_medium = E), T && (p.utm_campaign = T), U && (p.utm_content = U), ee && (p.utm_term = ee), Object.keys(p).length && (a.autoUTM = p), v()
        }

        function w(p) {
            var b;
            const h = p.utmInfo ? p.utmInfo : {};
            Object.keys(h).forEach(S => {
                h[S] = h[S] || "", ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].includes(S) || (h["key-" + i] = h[S], i++, delete h[S])
            }), Object.keys(h).length && (s.utmInfo = h), (b = r.contentWindow) == null || b.postMessage(s, "*")
        }

        function $(p) {
            return Ee(this, null, function*() {
                yield jn();
                const h = p.visitorInfo,
                    b = Object.keys(h);
                b.length > 0 ? (b.forEach(S => {
                    h[S] = h[S] || "", ["leadUniqueIdentifier", "customIntent", "ipAddress"].includes(S) || (h["key-" + n] = h[S], n++, delete h[S])
                }), s.visitorInfo = h) : delete p.visitorInfo, d(p)
            })
        }

        function y() {
            return Ee(this, arguments, function*(p = {}) {
                var b, S;
                yield jn(), (b = I == null ? void 0 : I.onTriggerChatbot) == null || b.call(I);
                const h = document.getElementById("lsq-chatbot");
                if (!(h != null && h.classList.contains("chatbot-opened"))) {
                    const E = p;
                    Object.keys(E).forEach(T => {
                        E[T] = E[T] || "", ["customIntent", "leadUniqueIdentifier", "ipAddress"].includes(T) || (E["key-" + o] = E[T], o++, delete E[T])
                    }), h == null || h.classList.add("chatbot-opened"), (S = h == null ? void 0 : h.contentWindow) == null || S.postMessage(qe({
                        chatbotIsOpened: !0
                    }, E), "*"), h && (h.style.width = "388px")
                }
            })
        }
        if (r) {
            window.CONVERSE = $, window.TRIGGER_CHATBOT = y, (_ = I == null ? void 0 : I.onChatReady) == null || _.call(I), Ee(this, null, function*() {
                try {
                    yield xy(), console.log("Inter font loaded from Google Fonts")
                } catch (S) {
                    console.warn("Failed to load Inter font:", S)
                }
                yield jn(), g();
                const b = bs();
                b && Js(b)
            });
            const p = () => {
                    c && clearTimeout(c), c = setTimeout(() => {
                        var b;
                        (b = r.contentWindow) == null || b.postMessage({
                            eventType: "parentResize",
                            innerWidth: window.innerWidth
                        }, "*"), c = null
                    }, 200)
                },
                h = () => {
                    f && clearInterval(f), f = setInterval(() => {
                        var b;
                        (b = r.contentWindow) == null || b.postMessage({
                            appType: "LsqConverseBotScriptReady",
                            innerWidth: window.innerWidth
                        }, "*"), window.isLsqConverseBotRendered && (f && clearInterval(f), f = null)
                    }, 500)
                };
            window.addEventListener("resize", () => p()), h(), window.addEventListener("message", function(b) {
                return Ee(this, null, function*() {
                    var S, E, T, U, ee, G, ie, ms;
                    if (b.data.type === "hideBotHelpText") {
                        it();
                        return
                    }
                    if (b.data.type === "showBotHelpText") {
                        const pe = yield $s();
                        if (!pe) return;
                        Zs(b.data.helpText, {
                            position: pe.getAttribute("data-position") || "",
                            onClick: () => {
                                var Hr;
                                it(), (Hr = window.TRIGGER_CHATBOT) == null || Hr.call(window)
                            }
                        });
                        return
                    }
                    if (b.data.appType === "LsqConverseBot" && b.data.eventType) {
                        b.data.eventType === "messageSent" ? (S = I == null ? void 0 : I.onSendMessage) == null || S.call(I, b.data.message) : b.data.eventType === "messageReceived" && ((E = I == null ? void 0 : I.onReceiveMessage) == null || E.call(I, b.data.message));
                        return
                    }
                    if (b.data.appType === "LsqConverseBot") {
                        const {
                            chatOpened: pe,
                            notificationShown: Hr,
                            height: ws,
                            width: Ss,
                            bottom: Ey,
                            right: Py,
                            left: Ry,
                            isIframeContentRendered: Ay,
                            isBotInitialized: ky
                        } = b.data;
                        if (pe ? (T = I == null ? void 0 : I.onChatOpen) == null || T.call(I) : (U = I == null ? void 0 : I.onChatClose) == null || U.call(I), (pe || Hr) && (yield $s(), it()), Ay && !window.isLsqConverseBotRendered) {
                            window.isLsqConverseBotRendered = !0;
                            const ze = qe(qe(qe({}, s), a), l);
                            Object.keys(ze).length && ((ee = r.contentWindow) == null || ee.postMessage(ze, "*"));
                            const J = r.getBoundingClientRect().left > window.innerWidth / 2;
                            (G = r.contentWindow) == null || G.postMessage({
                                initialPosition: J ? "right" : "left"
                            }, "*")
                        }
                        pe ? (r.classList.add("chatbot-opened"), (ie = r.contentWindow) == null || ie.postMessage({
                            chatbotIsOpened: !0
                        }, "*")) : pe === !1 && (r.classList.remove("chatbot-opened"), (ms = r.contentWindow) == null || ms.postMessage({
                            chatbotIsOpened: !1
                        }, "*"));
                        const he = (ze, Dn, J) => {
                            typeof J == "string" && (J = parseInt(J, 10)), J != null ? ze.style[Dn] = Number.isInteger(J) ? J + "px" : J : ze.style.removeProperty(Dn)
                        };
                        ws === 0 && Ss === 0 ? (he(r, "height", 0), he(r, "width", 0)) : (he(r, "height", ws), he(r, "width", Ss)), ky && (he(r, "bottom", Ey), he(r, "right", Py), he(r, "left", Ry))
                    }
                })
            }, !1)
        }
    })
})();