const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["js/AudioResponse-CePwsHiJ.js", "js/bootstrap-BIVvz91K.js", "js/index-DydBP66Y.js", "css/index-DfK3mpPq.css", "css/bootstrap-BKYB3MTI.css", "js/EndChatConfirmation-Cn4G5i3j.js", "js/InteractiveResponse-EMUYAi0A.js", "js/ModifyLink-CkSwojfo.js", "js/DocumentResponse-BEHGYaI-.js", "js/ImageResponse-BRWyQRmq.js", "js/VideoResponse-CEWYyKoZ.js", "js/YouTube.esm-Y-dTIfOF.js", "js/Attachments-q_4Li7qY.js", "js/Drawer-BpcQPL7f.js", "js/ToggleSwitch-gF1mfJTt.js", "css/ToggleSwitch-sbBHhYhe.css", "js/LoggingFramework-jJsMIWs7.js", "js/fp.esm-Tb-v5oxY.js", "js/FileSaver.min-Cz-owXG3.js"]))) => i.map(i => d[i]);
var e = Object.defineProperty,
    t = Object.defineProperties,
    n = Object.getOwnPropertyDescriptors,
    o = Object.getOwnPropertySymbols,
    i = Object.prototype.hasOwnProperty,
    a = Object.prototype.propertyIsEnumerable,
    r = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
    s = (t, n, o) => n in t ? e(t, n, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: o
    }) : t[n] = o,
    l = (e, t) => {
        for (var n in t || (t = {})) i.call(t, n) && s(e, n, t[n]);
        if (o)
            for (var n of o(t)) a.call(t, n) && s(e, n, t[n]);
        return e
    },
    c = (e, o) => t(e, n(o)),
    d = (e, t) => {
        var n = {};
        for (var r in e) i.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
        if (null != e && o)
            for (var r of o(e)) t.indexOf(r) < 0 && a.call(e, r) && (n[r] = e[r]);
        return n
    },
    p = (e, t, n) => s(e, "symbol" != typeof t ? t + "" : t, n),
    u = function(e, t) {
        this[0] = e, this[1] = t
    },
    f = (e, t, n) => {
        var o = (e, t, i, a) => {
                try {
                    var r = n[e](t),
                        s = (t = r.value) instanceof u,
                        l = r.done;
                    Promise.resolve(s ? t[0] : t).then(n => s ? o("return" === e ? e : "next", t[1] ? {
                        done: n.done,
                        value: n.value
                    } : n, i, a) : i({
                        value: n,
                        done: l
                    })).catch(e => o("throw", e, i, a))
                } catch (c) {
                    a(c)
                }
            },
            i = e => a[e] = t => new Promise((n, i) => o(e, t, n, i)),
            a = {};
        return n = n.apply(e, t), a[r("asyncIterator")] = () => a, i("next"), i("throw"), i("return"), a
    },
    m = e => {
        var t, n = e[r("asyncIterator")],
            o = !1,
            i = {};
        return null == n ? (n = e[r("iterator")](), t = e => i[e] = t => n[e](t)) : (n = n.call(e), t = e => i[e] = t => {
            if (o) {
                if (o = !1, "throw" === e) throw t;
                return t
            }
            return o = !0, {
                done: !1,
                value: new u(new Promise(o => {
                    var i = n[e](t);
                    i instanceof Object || (e => {
                        throw TypeError(e)
                    })("Object expected"), o(i)
                }), 1)
            }
        }), i[r("iterator")] = () => i, t("next"), "throw" in n ? t("throw") : i.throw = e => {
            throw e
        }, "return" in n && t("return"), i
    };
import {
    _ as h
} from "./index-DydBP66Y.js";
import {
    g,
    a as v,
    l as y,
    b,
    r as x,
    j as w,
    M as C,
    u as S,
    c as _,
    d as E,
    n as I,
    e as k,
    f as A,
    h as O,
    i as T,
    k as j,
    m as N,
    R as L,
    o as D,
    p as R,
    q as P,
    s as F,
    t as M,
    v as B
} from "./bootstrap-BIVvz91K.js";
const V = () => {
        try {
            return JSON.parse(localStorage.getItem("convoDetails") || "{}")
        } catch (e) {
            return {}
        }
    },
    z = e => {
        try {
            localStorage.setItem("convoDetails", JSON.stringify(e))
        } catch (t) {}
    };

function U(e, t) {
    return function() {
        return e.apply(t, arguments)
    }
}
const {
    toString: H
} = Object.prototype, {
    getPrototypeOf: $
} = Object, {
    iterator: q,
    toStringTag: K
} = Symbol, W = (({
    hasOwnProperty: e
}) => (t, n) => e.call(t, n))(Object.prototype), Z = e => "string" == typeof e && ("__proto__" === e || "constructor" === e || "prototype" === e), G = (e, t, n) => e === Object.prototype || !n && null === t, J = (e, t) => {
    let n = e;
    const o = [];
    for (; null != n;) {
        if (-1 !== o.indexOf(n)) return !1;
        o.push(n);
        const i = $(n);
        if (G(n, i, n === e)) return !1;
        if (W(n, t)) return !0;
        n = i
    }
    return !1
}, Y = (e => t => {
    const n = H.call(t);
    return e[n] || (e[n] = n.slice(8, -1).toLowerCase())
})(Object.create(null)), X = e => (e = e.toLowerCase(), t => Y(t) === e), Q = e => t => typeof t === e, {
    isArray: ee
} = Array, te = Q("undefined");

function ne(e) {
    return null !== e && !te(e) && null !== e.constructor && !te(e.constructor) && ae(e.constructor.isBuffer) && e.constructor.isBuffer(e)
}
const oe = X("ArrayBuffer");
const ie = Q("string"),
    ae = Q("function"),
    re = Q("number"),
    se = e => null !== e && "object" == typeof e,
    le = e => {
        if (!se(e)) return !1;
        const t = $(e);
        return (null === t || t === Object.prototype || null === $(t)) && (G(e, t, !0) || !W(e, K) && !W(e, q))
    },
    ce = X("Date"),
    de = X("File"),
    pe = X("Blob"),
    ue = X("FileList"),
    fe = X("Set");
const me = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : "undefined" != typeof window ? window : "undefined" != typeof global ? global : {},
    he = void 0 !== me.FormData ? me.FormData : void 0,
    ge = X("URLSearchParams"),
    [ve, ye, be, xe] = ["ReadableStream", "Request", "Response", "Headers"].map(X);

function we(e, t, {
    allOwnKeys: n = !1
} = {}) {
    if (null == e) return;
    let o, i;
    if ("object" != typeof e && (e = [e]), ee(e))
        for (o = 0, i = e.length; o < i; o++) t.call(null, e[o], o, e);
    else {
        if (ne(e)) return;
        const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e),
            a = i.length;
        let r;
        for (o = 0; o < a; o++) r = i[o], t.call(null, e[r], r, e)
    }
}
const Ce = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : "undefined" != typeof window ? window : global,
    Se = e => !te(e) && e !== Ce;
const _e = (e => t => e && t instanceof e)("undefined" != typeof Uint8Array && $(Uint8Array)),
    Ee = X("HTMLFormElement"),
    {
        propertyIsEnumerable: Ie
    } = Object.prototype,
    ke = X("RegExp"),
    Ae = (e, t) => {
        const n = Object.getOwnPropertyDescriptors(e),
            o = {};
        we(n, (n, i) => {
            let a;
            !1 !== (a = t(n, i, e)) && (o[i] = a || n)
        }), Object.defineProperties(e, o)
    };
const Oe = X("AsyncFunction"),
    Te = (je = "function" == typeof setImmediate, Ne = ae(Ce.postMessage), je ? setImmediate : Ne ? (Le = `axios@${Math.random()}`, De = [], Ce.addEventListener("message", ({
        source: e,
        data: t
    }) => {
        e === Ce && t === Le && De.length && De.shift()()
    }, !1), e => {
        De.push(e), Ce.postMessage(Le, "*")
    }) : e => setTimeout(e));
var je, Ne, Le, De;
const Re = "undefined" != typeof queueMicrotask ? queueMicrotask.bind(Ce) : "undefined" != typeof process && process.nextTick || Te,
    Pe = e => null != e && ae(e[q]),
    Fe = {
        isArray: ee,
        isArrayBuffer: oe,
        isBuffer: ne,
        isFormData: e => {
            if (!e) return !1;
            if (he && e instanceof he) return !0;
            const t = $(e);
            if (!t || t === Object.prototype) return !1;
            if (!ae(e.append)) return !1;
            const n = Y(e);
            return "formdata" === n || "object" === n && ae(e.toString) && "[object FormData]" === e.toString()
        },
        isArrayBufferView: function(e) {
            let t;
            return t = "undefined" != typeof ArrayBuffer && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && oe(e.buffer), t
        },
        isString: ie,
        isNumber: re,
        isBoolean: e => !0 === e || !1 === e,
        isObject: se,
        isPlainObject: le,
        isEmptyObject: e => {
            if (!se(e) || ne(e)) return !1;
            try {
                return 0 === Object.keys(e).length && Object.getPrototypeOf(e) === Object.prototype
            } catch (t) {
                return !1
            }
        },
        isReadableStream: ve,
        isRequest: ye,
        isResponse: be,
        isHeaders: xe,
        isUndefined: te,
        isDate: ce,
        isFile: de,
        isReactNativeBlob: e => !(!e || void 0 === e.uri),
        isReactNative: e => e && void 0 !== e.getParts,
        isBlob: pe,
        isRegExp: ke,
        isFunction: ae,
        isStream: e => se(e) && ae(e.pipe),
        isURLSearchParams: ge,
        isTypedArray: _e,
        isFileList: ue,
        forEach: we,
        merge: function e(...t) {
            const {
                caseless: n,
                skipUndefined: o
            } = Se(this) && this || {}, i = {}, a = n ? Object.create(null) : null, r = (t, n) => {
                if ("__proto__" === n || "constructor" === n || "prototype" === n) return;
                let r = n;
                if (a && "string" == typeof n) {
                    const e = n.toLowerCase(),
                        t = a[e];
                    void 0 !== t && W(i, t) ? r = t : a[e] = n
                }
                const s = W(i, r) ? i[r] : void 0;
                le(s) && le(t) ? i[r] = e(s, t) : le(t) ? i[r] = e({}, t) : ee(t) ? i[r] = t.slice() : o && te(t) || (i[r] = t)
            };
            for (let s = 0, l = t.length; s < l; s++) {
                const e = t[s];
                if (!e || ne(e)) continue;
                if (we(e, r), "object" != typeof e || ee(e) || !Object.getOwnPropertySymbols) continue;
                const n = Object.getOwnPropertySymbols(e);
                for (let t = 0; t < n.length; t++) {
                    const o = n[t];
                    Ie.call(e, o) && r(e[o], o)
                }
            }
            return i
        },
        extend: (e, t, n, {
            allOwnKeys: o
        } = {}) => (we(t, (t, o) => {
            n && ae(t) ? Object.defineProperty(e, o, {
                __proto__: null,
                value: U(t, n),
                writable: !0,
                enumerable: !0,
                configurable: !0
            }) : Object.defineProperty(e, o, {
                __proto__: null,
                value: t,
                writable: !0,
                enumerable: !0,
                configurable: !0
            })
        }, {
            allOwnKeys: o
        }), e),
        trim: e => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
        stripBOM: e => (65279 === e.charCodeAt(0) && (e = e.slice(1)), e),
        inherits: (e, t, n, o) => {
            e.prototype = Object.create(t.prototype, o), Object.defineProperty(e.prototype, "constructor", {
                __proto__: null,
                value: e,
                writable: !0,
                enumerable: !1,
                configurable: !0
            }), Object.defineProperty(e, "super", {
                __proto__: null,
                value: t.prototype
            }), n && Object.assign(e.prototype, n)
        },
        toFlatObject: (e, t, n, o) => {
            let i, a, r;
            const s = {};
            if (t = t || {}, null == e) return t;
            do {
                for (i = Object.getOwnPropertyNames(e), a = i.length; a-- > 0;) r = i[a], o && !o(r, e, t) || s[r] || (t[r] = e[r], s[r] = !0);
                e = !1 !== n && $(e)
            } while (e && (!n || n(e, t)) && e !== Object.prototype);
            return t
        },
        kindOf: Y,
        kindOfTest: X,
        endsWith: (e, t, n) => {
            e = String(e), (void 0 === n || n > e.length) && (n = e.length), n -= t.length;
            const o = e.indexOf(t, n);
            return -1 !== o && o === n
        },
        toArray: e => {
            if (!e) return null;
            if (ee(e)) return e;
            let t = e.length;
            if (!Number.isSafeInteger(t) || t < 0 || t > 4294967295) return null;
            const n = new Set,
                o = new Set;
            let i = e;
            for (; null != i && n.size < t;) {
                if (o.has(i)) return null;
                o.add(i);
                const a = $(i);
                if (G(i, a, i === e)) break;
                Object.getOwnPropertyNames(i).forEach(e => {
                    const o = +e;
                    Number.isInteger(o) && o >= 0 && o < t && String(o) === e && W(i, e) && n.add(o)
                }), i = a
            }
            if (n.size !== t) return null;
            const a = new Array(t);
            for (; t-- > 0;) a[t] = e[t];
            return a
        },
        forEachEntry: (e, t) => {
            const n = (e && e[q]).call(e);
            let o;
            for (;
                (o = n.next()) && !o.done;) {
                const n = o.value;
                t.call(e, n[0], n[1])
            }
        },
        matchAll: (e, t) => {
            let n;
            const o = [];
            for (; null !== (n = e.exec(t));) o.push(n);
            return o
        },
        isHTMLForm: Ee,
        hasOwnProperty: W,
        hasOwnProp: W,
        hasOwnInPrototypeChain: J,
        getSafeProp: (e, t) => null != e && J(e, t) ? e[t] : void 0,
        toSafeFlatObject: e => {
            if (null == e || "object" != typeof e && "function" != typeof e) return e;
            const t = $(e);
            if (null === t && (e => {
                    if (!Object.isExtensible(e)) return !1;
                    const t = Object.getOwnPropertyNames(e);
                    return Object.getOwnPropertySymbols && t.push(...Object.getOwnPropertySymbols(e)), t.every(t => {
                        if (Z(t)) return !1;
                        const n = Object.getOwnPropertyDescriptor(e, t);
                        return !!n && n.configurable && !0 === n.writable
                    })
                })(e)) return e;
            const n = Object.create(null),
                o = Object.create(null),
                i = [];
            let a = e;
            for (; null != a && -1 === i.indexOf(a);) {
                i.push(a);
                const r = a === e ? t : $(a);
                if (G(a, r, a === e)) break;
                const s = Object.getOwnPropertyNames(a);
                Object.getOwnPropertySymbols && s.push(...Object.getOwnPropertySymbols(a));
                for (const t of s) Z(t) || W(o, t) || (n[t] = e[t], o[t] = !0);
                a = r
            }
            return n
        },
        reduceDescriptors: Ae,
        freezeMethods: e => {
            Ae(e, (t, n) => {
                if (ae(e) && ["arguments", "caller", "callee"].includes(n)) return !1;
                const o = e[n];
                ae(o) && (t.enumerable = !1, "writable" in t ? t.writable = !1 : t.set || (t.set = () => {
                    throw Error("Can not rewrite read-only method '" + n + "'")
                }))
            })
        },
        toObjectSet: (e, t) => {
            const n = {},
                o = e => {
                    e.forEach(e => {
                        n[e] = !0
                    })
                };
            return ee(e) ? o(e) : o(String(e).split(t)), n
        },
        toCamelCase: e => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(e, t, n) {
            return t.toUpperCase() + n
        }),
        noop: () => {},
        toFiniteNumber: (e, t) => null != e && Number.isFinite(e = +e) ? e : t,
        findKey: function(e, t) {
            if (ne(e)) return null;
            t = t.toLowerCase();
            const n = Object.keys(e);
            let o, i = n.length;
            for (; i-- > 0;)
                if (o = n[i], t === o.toLowerCase()) return o;
            return null
        },
        global: Ce,
        isContextDefined: Se,
        isSpecCompliantForm: function(e) {
            return !!(e && ae(e.append) && "FormData" === e[K] && e[q])
        },
        toJSONObject: e => {
            const t = new WeakSet,
                n = e => {
                    if (se(e)) {
                        if (t.has(e)) return;
                        if (ne(e)) return e;
                        if (!("toJSON" in e)) {
                            let o;
                            if (t.add(e), fe(e)) {
                                o = [];
                                for (const t of e) {
                                    const e = n(t);
                                    !te(e) && o.push(e)
                                }
                            } else o = ee(e) ? [] : {}, we(e, (e, t) => {
                                const i = n(e);
                                !te(i) && (o[t] = i)
                            });
                            return t.delete(e), o
                        }
                    }
                    return e
                };
            return n(e)
        },
        isAsyncFn: Oe,
        isThenable: e => e && (se(e) || ae(e)) && ae(e.then) && ae(e.catch),
        setImmediate: Te,
        asap: Re,
        isIterable: Pe,
        isSafeIterable: e => null != e && J(e, q) && Pe(e)
    },
    Me = Fe.toObjectSet(["age", "authorization", "content-length", "content-type", "etag", "expires", "from", "host", "if-modified-since", "if-unmodified-since", "last-modified", "location", "max-forwards", "proxy-authorization", "referer", "retry-after", "user-agent"]);
const Be = new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"),
    Ve = new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");

function ze(e, t) {
    return Fe.isArray(e) ? e.map(e => ze(e, t)) : function(e) {
        let t = 0,
            n = e.length;
        for (; t < n;) {
            const n = e.charCodeAt(t);
            if (9 !== n && 32 !== n) break;
            t += 1
        }
        for (; n > t;) {
            const t = e.charCodeAt(n - 1);
            if (9 !== t && 32 !== t) break;
            n -= 1
        }
        return 0 === t && n === e.length ? e : e.slice(t, n)
    }(String(e).replace(t, ""))
}

function Ue(e) {
    const t = Object.create(null);
    return Fe.forEach(e.toJSON(), (e, n) => {
        t[n] = (e => ze(e, Ve))(e)
    }), t
}
const He = Symbol("internals");

function $e(e) {
    return e && String(e).trim().toLowerCase()
}

function qe(e) {
    return !1 === e || null == e ? e : Fe.isArray(e) ? e.map(qe) : (e => ze(e, Be))(String(e))
}
const Ke = /^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;

function We(e) {
    let t = 0,
        n = e.length;
    for (; t < n;) {
        const n = e.charCodeAt(t);
        if (9 !== n && 32 !== n) break;
        t += 1
    }
    for (; n > t;) {
        const t = e.charCodeAt(n - 1);
        if (9 !== t && 32 !== t) break;
        n -= 1
    }
    return 0 === t && n === e.length ? e : e.slice(t, n)
}
const Ze = e => "__proto__" === e ? "__Proto__" : e;

function Ge(e, t, n, o, i) {
    return Fe.isFunction(o) ? o.call(e, t, n) : (i && (t = n), Fe.isString(t) ? Fe.isString(o) ? -1 !== t.indexOf(o) : Fe.isRegExp(o) ? o.test(t) : void 0 : void 0)
}
let Je = class {
    constructor(e) {
        e && this.set(e)
    }
    set(e, t, n) {
        const o = this;

        function i(e, t, n) {
            const i = $e(t);
            if (!i) return;
            const a = Fe.findKey(o, i);
            (!a || void 0 === o[a] || !0 === n || void 0 === n && !1 !== o[a]) && (o[Ze(a || t)] = qe(e))
        }
        const a = (e, t) => Fe.forEach(e, (e, n) => i(e, n, t));
        if (Fe.isPlainObject(e) || e instanceof this.constructor) a(e, t);
        else if (Fe.isString(e) && (e = e.trim()) && !/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim())) a((e => {
            const t = Object.create(null);
            let n, o, i;
            return e && e.split("\n").forEach(function(e) {
                i = e.indexOf(":"), n = e.substring(0, i).trim().toLowerCase(), o = e.substring(i + 1).trim();
                const a = Fe.hasOwnProp(t, n);
                !n || a && Fe.hasOwnProp(Me, n) || ("set-cookie" === n ? a ? t[n].push(o) : t[n] = [o] : t[n] = a ? t[n] + ", " + o : o)
            }), t
        })(e), t);
        else if (Fe.isObject(e) && Fe.isSafeIterable(e)) {
            let n, o, i = Object.create(null);
            for (const t of e) {
                if (!Fe.isArray(t)) throw new TypeError("Object iterator must return a key-value pair");
                o = t[0], Fe.hasOwnProp(i, o) ? (n = i[o], i[o] = Fe.isArray(n) ? [...n, t[1]] : [n, t[1]]) : i[o] = t[1]
            }
            a(i, t)
        } else null != e && i(t, e, n);
        return this
    }
    get(e, t) {
        if (e = $e(e)) {
            const n = Fe.findKey(this, e);
            if (n) {
                const e = this[n];
                if (!t) return e;
                if (!0 === t) return function(e) {
                    const t = Object.create(null),
                        n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
                    let o;
                    for (; o = n.exec(e);) t[o[1]] = o[2];
                    return t
                }(e);
                if (Fe.isFunction(t)) return t.call(this, e, n);
                if (Fe.isRegExp(t)) return t.exec(e);
                throw new TypeError("parser must be boolean|regexp|function")
            }
        }
    }
    has(e, t) {
        if (e = $e(e)) {
            const n = Fe.findKey(this, e);
            return !(!n || void 0 === this[n] || t && !Ge(this, this[n], n, t))
        }
        return !1
    }
    delete(e, t) {
        const n = this;
        let o = !1;

        function i(e) {
            if (e = $e(e)) {
                const i = Fe.findKey(n, e);
                !i || t && !Ge(n, n[i], i, t) || (delete n[i], o = !0)
            }
        }
        return Fe.isArray(e) ? e.forEach(i) : i(e), o
    }
    clear(e) {
        const t = Object.keys(this);
        let n = t.length,
            o = !1;
        for (; n--;) {
            const i = t[n];
            e && !Ge(this, this[i], i, e, !0) || (delete this[i], o = !0)
        }
        return o
    }
    normalize(e) {
        const t = this,
            n = Object.create(null);
        return Fe.forEach(this, (o, i) => {
            const a = Fe.findKey(n, i);
            if (a) return t[a] = qe(o), void delete t[i];
            const r = Ze(e ? function(e) {
                return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n)
            }(i) : String(i).trim());
            r !== i && delete t[i], t[r] = qe(o), n[r] = !0
        }), this
    }
    concat(...e) {
        return this.constructor.concat(this, ...e)
    }
    toJSON(e) {
        const t = Object.create(null);
        return Fe.forEach(this, (n, o) => {
            null != n && !1 !== n && (t[o] = e && Fe.isArray(n) ? n.join(", ") : n)
        }), t
    }[Symbol.iterator]() {
        return Object.entries(this.toJSON())[Symbol.iterator]()
    }
    toString() {
        return Object.entries(this.toJSON()).map(([e, t]) => e + ": " + t).join("\n")
    }
    getSetCookie() {
        const e = this.get("set-cookie");
        return Fe.isArray(e) ? e : null == e || !1 === e ? [] : [e]
    }
    get[Symbol.toStringTag]() {
        return "AxiosHeaders"
    }
    static from(e) {
        return e instanceof this ? e : new this(e)
    }
    static parseParameters(e) {
        return function(e) {
            const t = Object.create(null),
                n = String(e);
            let o = 0,
                i = !1,
                a = !1;

            function r(e) {
                const i = We(n.slice(o, e)),
                    a = i.indexOf("=");
                if (a < 1) return;
                const r = We(i.slice(0, a));
                if (!Ke.test(r)) return;
                const s = r.toLowerCase();
                if ("__proto__" === s || "constructor" === s || "prototype" === s) return;
                const l = We(i.slice(a + 1));
                t[s] = function(e) {
                    const t = e.length - 1;
                    if (t < 1 || 34 !== e.charCodeAt(0) || 34 !== e.charCodeAt(t)) return e;
                    let n = "";
                    for (let o = 1; o < t; o++) {
                        const i = e.charCodeAt(o);
                        if (34 === i) return e;
                        if (92 === i && (o += 1, o >= t)) return e;
                        n += e[o]
                    }
                    return n
                }(l)
            }
            for (let s = 0; s < n.length; s++) {
                const e = n.charCodeAt(s);
                i ? a ? a = !1 : 92 === e ? a = !0 : 34 === e && (i = !1) : 34 === e ? i = !0 : 44 !== e && 59 !== e || (r(s), o = s + 1)
            }
            return r(n.length), t
        }(e)
    }
    static concat(e, ...t) {
        const n = new this(e);
        return t.forEach(e => n.set(e)), n
    }
    static accessor(e) {
        const t = (this[He] = this[He] = {
                accessors: {}
            }).accessors,
            n = this.prototype;

        function o(e) {
            const o = $e(e);
            t[o] || (! function(e, t) {
                const n = Fe.toCamelCase(" " + t);
                ["get", "set", "has"].forEach(o => {
                    Object.defineProperty(e, o + n, {
                        __proto__: null,
                        value: function(e, n, i) {
                            return this[o].call(this, t, e, n, i)
                        },
                        configurable: !0
                    })
                })
            }(n, e), t[o] = !0)
        }
        return Fe.isArray(e) ? e.forEach(o) : o(e), this
    }
};
Je.accessor(["Content-Type", "Content-Length", "Accept", "Accept-Encoding", "User-Agent", "Authorization"]), Fe.reduceDescriptors(Je.prototype, ({
    value: e
}, t) => {
    let n = t[0].toUpperCase() + t.slice(1);
    return {
        get: () => e,
        set(e) {
            this[n] = e
        }
    }
}), Fe.freezeMethods(Je);
const Ye = "[REDACTED ****]";

function Xe(e, t) {
    const n = new Set(t.map(e => String(e).toLowerCase())),
        o = [],
        i = e => {
            if (null === e || "object" != typeof e) return e;
            if (Fe.isBuffer(e)) return e;
            if (-1 !== o.indexOf(e)) return;
            let t;
            if (e instanceof Je && (e = e.toJSON()), o.push(e), Fe.isArray(e)) t = [], e.forEach((e, n) => {
                const o = i(e);
                Fe.isUndefined(o) || (t[n] = o)
            });
            else {
                if (!Fe.isPlainObject(e) && function(e) {
                        if (Fe.hasOwnProp(e, "toJSON")) return !0;
                        let t = Object.getPrototypeOf(e);
                        for (; t && t !== Object.prototype;) {
                            if (Fe.hasOwnProp(t, "toJSON")) return !0;
                            t = Object.getPrototypeOf(t)
                        }
                        return !1
                    }(e)) return o.pop(), e;
                t = Object.create(null);
                for (const [o, a] of Object.entries(e)) {
                    const e = n.has(o.toLowerCase()) ? Ye : i(a);
                    Fe.isUndefined(e) || (t[o] = e)
                }
            }
            return o.pop(), t
        };
    return i(e)
}

function Qe(e) {
    try {
        return String(e)
    } catch (t) {
        return ""
    }
}
const et = Symbol("causeStack");
let tt = class e extends Error {
    static from(t, n, o, i, a, r) {
        let s = t.message;
        !s && Fe.isArray(t.errors) && t.errors.length && (s = function(e) {
            return e.errors.map(e => {
                try {
                    return e && e.message ? Qe(e.message) : Qe(e)
                } catch (t) {
                    return ""
                }
            }).filter(Boolean).join("; ") || e.name || "AggregateError"
        }(t));
        const l = new e(s, n || t.code, o, i, a);
        return Object.defineProperty(l, "cause", {
                __proto__: null,
                value: t,
                writable: !0,
                enumerable: !1,
                configurable: !0
            }), l.name = t.name,
            function(e, t) {
                try {
                    const n = t && t.stack;
                    if ("string" != typeof n || !n) return;
                    const o = e.stack;
                    if ("string" != typeof o || !o) return;
                    const i = "\nCaused by: " + n;
                    e.stack = o + i, Object.defineProperty(e, et, {
                        __proto__: null,
                        value: i
                    })
                } catch (n) {}
            }(l, t), null != t.status && null == l.status && (l.status = t.status), r && Object.assign(l, r), l
    }
    constructor(e, t, n, o, i) {
        super(e), Object.defineProperty(this, "message", {
            __proto__: null,
            value: e,
            enumerable: !0,
            writable: !0,
            configurable: !0
        }), this.name = "AxiosError", this.isAxiosError = !0, t && (this.code = t), n && (this.config = n), o && (this.request = o), i && (this.response = i, this.status = i.status)
    }
    toJSON() {
        const e = this.config,
            t = e && Fe.hasOwnProp(e, "redact") ? e.redact : void 0,
            n = Fe.isArray(t) && t.length > 0 ? Xe(e, t) : Fe.toJSONObject(e);
        return {
            message: this.message,
            name: this.name,
            description: this.description,
            number: this.number,
            fileName: this.fileName,
            lineNumber: this.lineNumber,
            columnNumber: this.columnNumber,
            stack: this.stack,
            config: n,
            code: this.code,
            status: this.status
        }
    }
};
tt.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE", tt.ERR_BAD_OPTION = "ERR_BAD_OPTION", tt.ECONNABORTED = "ECONNABORTED", tt.ETIMEDOUT = "ETIMEDOUT", tt.ECONNREFUSED = "ECONNREFUSED", tt.ERR_NETWORK = "ERR_NETWORK", tt.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS", tt.ERR_DEPRECATED = "ERR_DEPRECATED", tt.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE", tt.ERR_BAD_REQUEST = "ERR_BAD_REQUEST", tt.ERR_CANCELED = "ERR_CANCELED", tt.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT", tt.ERR_INVALID_URL = "ERR_INVALID_URL", tt.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";

function nt(e) {
    return Fe.isPlainObject(e) || Fe.isArray(e)
}

function ot(e) {
    return Fe.endsWith(e, "[]") ? e.slice(0, -2) : e
}

function it(e, t, n) {
    return e ? e.concat(t).map(function(e, t) {
        return e = ot(e), !n && t ? "[" + e + "]" : e
    }).join(n ? "." : "") : t
}
const at = Fe.toFlatObject(Fe, {}, null, function(e) {
    return /^is[A-Z]/.test(e)
});

function rt(e, t, n) {
    if (!Fe.isObject(e)) throw new TypeError("target must be an object");
    t = t || new FormData;
    const o = (e, t) => {
            const o = Fe.getSafeProp(n, e);
            return Fe.isUndefined(o) ? t : o
        },
        i = o("metaTokens", !0),
        a = o("visitor") || m,
        r = o("dots", !1),
        s = o("indexes", !1),
        l = o("Blob") || "undefined" != typeof Blob && Blob,
        c = o("maxDepth", 100),
        d = l && Fe.isSpecCompliantForm(t),
        p = [];
    if (!Fe.isFunction(a)) throw new TypeError("visitor must be a function");

    function u(e) {
        if (null === e) return "";
        if (Fe.isDate(e)) return e.toISOString();
        if (Fe.isBoolean(e)) return e.toString();
        if (!d && Fe.isBlob(e)) throw new tt("Blob is not supported. Use a Buffer instead.");
        if (Fe.isArrayBuffer(e) || Fe.isTypedArray(e)) {
            if (d && "function" == typeof l) return new l([e]);
            throw new tt("Blob is not supported. Use a Buffer instead.", tt.ERR_NOT_SUPPORT)
        }
        return e
    }

    function f(e) {
        if (e > c) throw new tt("Object is too deeply nested (" + e + " levels). Max depth: " + c, tt.ERR_FORM_DATA_DEPTH_EXCEEDED)
    }

    function m(e, n, o) {
        let a = e;
        if (Fe.isReactNative(t) && Fe.isReactNativeBlob(e)) return t.append(it(o, n, r), u(e)), !1;
        if (e && !o && "object" == typeof e)
            if (Fe.endsWith(n, "{}")) n = i ? n : n.slice(0, -2), e = function(e, t) {
                if (c === 1 / 0) return JSON.stringify(e);
                const n = [];
                return JSON.stringify(e, function(e, o) {
                    if (!Fe.isObject(o)) return o;
                    for (; n.length && n[n.length - 1] !== this;) n.pop();
                    return n.push(o), f(t + n.length - 1), o
                })
            }(e, 1);
            else if (Fe.isArray(e) && function(e) {
                return Fe.isArray(e) && !e.some(nt)
            }(e) || (Fe.isFileList(e) || Fe.endsWith(n, "[]")) && (a = Fe.toArray(e))) return n = ot(n), a.forEach(function(e, o) {
            !Fe.isUndefined(e) && null !== e && t.append(!0 === s ? it([n], o, r) : null === s ? n : n + "[]", u(e))
        }), !1;
        return !!nt(e) || (t.append(it(o, n, r), u(e)), !1)
    }
    const h = Object.assign(at, {
        defaultVisitor: m,
        convertValue: u,
        isVisitable: nt
    });
    if (!Fe.isObject(e)) throw new TypeError("data must be an object");
    return function e(n, o, i = 0) {
        if (!Fe.isUndefined(n)) {
            if (f(i), -1 !== p.indexOf(n)) throw new Error("Circular reference detected in " + o.join("."));
            p.push(n), Fe.forEach(n, function(n, r) {
                !0 === (!(Fe.isUndefined(n) || null === n) && a.call(t, n, Fe.isString(r) ? r.trim() : r, o, h)) && e(n, o ? o.concat(r) : [r], i + 1)
            }), p.pop()
        }
    }(e), t
}

function st(e) {
    const t = {
        "!": "%21",
        "'": "%27",
        "(": "%28",
        ")": "%29",
        "~": "%7E",
        "%20": "+"
    };
    return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(e) {
        return t[e]
    })
}

function lt(e, t) {
    this._pairs = [], e && rt(e, this, t)
}
const ct = lt.prototype;

function dt(e) {
    return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+")
}

function pt(e, t, n) {
    if (!t) return e;
    e = e || "";
    const o = Fe.isFunction(n) ? {
            serialize: n
        } : n,
        i = Fe.getSafeProp(o, "encode") || dt,
        a = Fe.getSafeProp(o, "serialize");
    let r;
    if (r = a ? a(t, o) : Fe.isURLSearchParams(t) ? t.toString() : new lt(t, o).toString(i), r) {
        const t = e.indexOf("#"); - 1 !== t && (e = e.slice(0, t)), e += (-1 === e.indexOf("?") ? "?" : "&") + r
    }
    return e
}
ct.append = function(e, t) {
    this._pairs.push([e, t])
}, ct.toString = function(e) {
    const t = e ? t => e.call(this, t, st) : st;
    return this._pairs.map(function(e) {
        return t(e[0]) + "=" + t(e[1])
    }, "").join("&")
};
const ut = Symbol("internals");

function ft(e) {
    return e ? e.length : 0
}

function mt(e) {
    if (e)
        for (; e.length && null === e[e.length - 1];) e.pop()
}

function ht(e, t) {
    const n = e.handlers,
        o = ft(n);
    n !== t.handlersRef ? (t.handlersRef = n, t.handlerEntries.clear()) : o !== t.handlersLength && (o ? t.handlerEntries.forEach(function(e, o) {
        n[e.index] !== e.handler && t.handlerEntries.delete(o)
    }) : t.handlerEntries.clear()), t.handlersLength = o
}
class gt {
    constructor() {
        this.handlers = [], this[ut] = {
            handlersRef: this.handlers,
            handlersLength: this.handlers.length,
            handlerEntries: new Map,
            iterationDepth: 0,
            nextId: 0
        }
    }
    use(e, t, n) {
        const o = {
                fulfilled: e,
                rejected: t,
                synchronous: !!n && n.synchronous,
                runWhen: n ? n.runWhen : null
            },
            i = this[ut];
        null == this.handlers && (this.handlers = []), ht(this, i);
        const a = i.nextId++;
        return this.handlers.push(o), i.handlerEntries.set(a, {
            handler: o,
            index: this.handlers.length - 1
        }), i.handlersLength = this.handlers.length, a
    }
    eject(e) {
        const t = this[ut];
        ht(this, t);
        const n = function(e) {
                return "string" == typeof e && "" !== e && String(Number(e)) === e ? Number(e) : e
            }(e),
            o = t.handlerEntries.get(n);
        if (o) {
            if (t.handlerEntries.delete(n), this.handlers[o.index] !== o.handler) return;
            this.handlers[o.index] = null, t.iterationDepth || (mt(this.handlers), t.handlersLength = this.handlers.length)
        }
    }
    clear() {
        this.handlers && (this.handlers = [], ht(this, this[ut]))
    }
    forEach(e) {
        const t = this[ut];
        ht(this, t), t.iterationDepth++;
        try {
            Fe.forEach(this.handlers, function(t) {
                null !== t && e(t)
            })
        } finally {
            --t.iterationDepth || (ht(this, t), mt(this.handlers), t.handlersLength = ft(this.handlers))
        }
    }
}
const vt = {
        silentJSONParsing: !0,
        forcedJSONParsing: !0,
        clarifyTimeoutError: !1,
        legacyInterceptorReqResOrdering: !0,
        advertiseZstdAcceptEncoding: !1,
        validateStatusUndefinedResolves: !0,
        encodeBasicAuthUsername: !1
    },
    yt = {
        isBrowser: !0,
        classes: {
            URLSearchParams: "undefined" != typeof URLSearchParams ? URLSearchParams : lt,
            FormData: "undefined" != typeof FormData ? FormData : null,
            Blob: "undefined" != typeof Blob ? Blob : null
        },
        protocols: ["http", "https", "file", "blob", "url", "data"]
    },
    bt = "undefined" != typeof window && "undefined" != typeof document,
    xt = "object" == typeof navigator && navigator || void 0,
    wt = bt && (!xt || ["ReactNative", "NativeScript", "NS"].indexOf(xt.product) < 0),
    Ct = "undefined" != typeof WorkerGlobalScope && self instanceof WorkerGlobalScope && "function" == typeof self.importScripts,
    St = bt && window.location.href || "http://localhost",
    _t = Object.freeze(Object.defineProperty({
        __proto__: null,
        hasBrowserEnv: bt,
        hasStandardBrowserEnv: wt,
        hasStandardBrowserWebWorkerEnv: Ct,
        navigator: xt,
        origin: St
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Et = l(l({}, _t), yt);

function It(e) {
    if (e > 100) throw new tt("FormData field is too deeply nested (" + e + " levels). Max depth: 100", tt.ERR_FORM_DATA_DEPTH_EXCEEDED)
}

function kt(e) {
    const t = {},
        n = Object.keys(e);
    let o;
    const i = n.length;
    let a;
    for (o = 0; o < i; o++) a = n[o], t[a] = e[a];
    return t
}

function At(e) {
    if (!Fe.isArray(e)) return e;
    const t = Object.keys(e);
    return t.length !== e.length || t.some((e, t) => e !== String(t)) ? kt(e) : e
}

function Ot(e) {
    function t(e, n, o, i) {
        It(i);
        let a = e[i++];
        if ("__proto__" === a) return !0;
        const r = Number.isFinite(+a),
            s = i >= e.length;
        if (a = !a && Fe.isArray(o) ? o.length : a, s) return Fe.hasOwnProp(o, a) ? (o[a] = At(o[a]), o[a] = Fe.isArray(o[a]) ? o[a].concat(n) : [o[a], n]) : o[a] = n, !r;
        Fe.hasOwnProp(o, a) && Fe.isObject(o[a]) || (o[a] = []);
        return t(e, n, o[a], i) && Fe.isArray(o[a]) && (o[a] = kt(o[a])), !r
    }
    if (Fe.isFormData(e) && Fe.isFunction(e.entries)) {
        const n = {};
        return Fe.forEachEntry(e, (e, o) => {
                t(function(e) {
                    const t = [],
                        n = /[^.[\]]+|\[([^.[\]]*)]/g;
                    let o;
                    for (; null !== (o = n.exec(e));) It(t.length), t.push("[]" === o[0] ? "" : o[1] || o[0]);
                    return t
                }(e), o, n, 0)
            }),
            function(e) {
                const t = [e];
                for (; t.length;) {
                    const e = t.pop();
                    Object.keys(e).forEach(n => {
                        const o = e[n] = At(e[n]);
                        (Fe.isArray(o) || Fe.isPlainObject(o)) && t.push(o)
                    })
                }
                return e
            }(n)
    }
    return null
}
const Tt = Object.freeze(["get", "delete", "head", "options", "post", "put", "patch", "purge", "link", "unlink", "query"]),
    jt = (e, t) => null != e && Fe.hasOwnProp(e, t) ? e[t] : void 0;
const Nt = {
    transitional: vt,
    adapter: ["xhr", "http", "fetch"],
    transformRequest: [function(e, t) {
        const n = t.getContentType() || "",
            o = n.indexOf("application/json") > -1,
            i = Fe.isObject(e);
        i && Fe.isHTMLForm(e) && (e = new FormData(e));
        if (Fe.isFormData(e)) return o ? JSON.stringify(Ot(e)) : e;
        if (Fe.isArrayBuffer(e) || Fe.isBuffer(e) || Fe.isStream(e) || Fe.isFile(e) || Fe.isBlob(e) || Fe.isReadableStream(e)) return e;
        if (Fe.isArrayBufferView(e)) return e.buffer;
        if (Fe.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
        let a;
        if (i) {
            const t = jt(this, "formSerializer");
            if (n.indexOf("application/x-www-form-urlencoded") > -1) return function(e, t) {
                return rt(e, new Et.classes.URLSearchParams, l({
                    visitor: function(e, t, n, o) {
                        return Et.isNode && Fe.isBuffer(e) ? (this.append(t, e.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments)
                    }
                }, t))
            }(e, t).toString();
            if ((a = Fe.isFileList(e)) || n.indexOf("multipart/form-data") > -1) {
                const n = jt(this, "env"),
                    o = n && n.FormData;
                return rt(a ? {
                    "files[]": e
                } : e, o && new o, t)
            }
        }
        return i || o ? (t.setContentType("application/json", !1), function(e, t, n) {
            if (Fe.isString(e)) try {
                return (t || JSON.parse)(e), Fe.trim(e)
            } catch (o) {
                if ("SyntaxError" !== o.name) throw o
            }
            return (n || JSON.stringify)(e)
        }(e)) : e
    }],
    transformResponse: [function(e) {
        const t = jt(this, "transitional") || Nt.transitional,
            n = t && t.forcedJSONParsing,
            o = jt(this, "responseType"),
            i = "json" === o;
        if (Fe.isResponse(e) || Fe.isReadableStream(e)) return e;
        if (e && Fe.isString(e) && (n && !o || i)) {
            const n = !(t && t.silentJSONParsing) && i;
            try {
                return JSON.parse(e, jt(this, "parseReviver"))
            } catch (a) {
                if (n) {
                    if ("SyntaxError" === a.name) throw tt.from(a, tt.ERR_BAD_RESPONSE, this, null, jt(this, "response"));
                    throw a
                }
            }
        }
        return e
    }],
    timeout: 0,
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
    maxContentLength: -1,
    maxBodyLength: -1,
    env: {
        FormData: Et.classes.FormData,
        Blob: Et.classes.Blob
    },
    validateStatus: function(e) {
        return e >= 200 && e < 300
    },
    headers: {
        common: {
            Accept: "application/json, text/plain, */*",
            "Content-Type": void 0
        }
    }
};

function Lt(e, t) {
    const n = this || Nt,
        o = t || n,
        i = Je.from(o.headers);
    let a = o.data;
    return Fe.forEach(e, function(e) {
        a = e.call(n, a, i.normalize(), t ? t.status : void 0)
    }), i.normalize(), a
}

function Dt(e) {
    return !(!e || !e.__CANCEL__)
}
Fe.forEach(Tt, e => {
    Nt.headers[e] = {}
});
let Rt = class extends tt {
    constructor(e, t, n) {
        super(null == e ? "canceled" : e, tt.ERR_CANCELED, t, n), this.name = "CanceledError", this.__CANCEL__ = !0
    }
};

function Pt(e, t, n) {
    const o = n.config.validateStatus;
    n.status && o && !o(n.status) ? t(new tt("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? tt.ERR_BAD_REQUEST : tt.ERR_BAD_RESPONSE, n.config, n.request, n)) : e(n)
}
const Ft = /[\t\n\r]/g;

function Mt(e) {
    if ("string" != typeof e) return e;
    let t = 0;
    for (; t < e.length && e.charCodeAt(t) <= 32;) t++;
    return e.slice(t).replace(Ft, "")
}

function Bt(e) {
    const t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
    return t && t[1].toLowerCase() || ""
}
const Vt = e => {
        try {
            return decodeURIComponent(e)
        } catch (t) {
            return e
        }
    },
    zt = Et.hasStandardBrowserEnv ? {
        write(e, t, n, o, i, a, r) {
            if ("undefined" == typeof document) return;
            const s = [`${e}=${encodeURIComponent(t)}`];
            Fe.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), Fe.isString(o) && s.push(`path=${o}`), Fe.isString(i) && s.push(`domain=${i}`), !0 === a && s.push("secure"), Fe.isString(r) && s.push(`SameSite=${r}`), document.cookie = s.join("; ")
        },
        read(e) {
            if ("undefined" == typeof document) return null;
            const t = document.cookie;
            if (!t) return null;
            const n = t.split(";");
            for (let o = 0; o < n.length; o++) {
                const t = n[o].replace(/^\s+/, ""),
                    i = t.indexOf("=");
                if (-1 !== i && t.slice(0, i) === e) return Vt(t.slice(i + 1))
            }
            return null
        },
        async readAsync(e) {
            try {
                const t = "undefined" != typeof window && window.cookieStore;
                if (t && Fe.isFunction(t.get)) {
                    const n = await t.get(e);
                    return n ? Vt(n.value) : null
                }
            } catch (t) {}
            return this.read(e)
        },
        remove(e) {
            this.write(e, "", Date.now() - 864e5, "/")
        }
    } : {
        write() {},
        read: () => null,
        readAsync: async () => null,
        remove() {}
    };
const Ut = (e, t, n = 3) => {
        let o = 0;
        const i = function(e, t) {
            e = e || 10;
            const n = new Array(e),
                o = new Array(e);
            let i, a = 0,
                r = 0;
            return t = void 0 !== t ? t : 1e3,
                function(s) {
                    const l = Date.now(),
                        c = o[r];
                    i || (i = l), n[a] = s, o[a] = l;
                    let d = r,
                        p = 0;
                    for (; d !== a;) p += n[d++], d %= e;
                    if (a = (a + 1) % e, a === r && (r = (r + 1) % e), l - i < t) return;
                    const u = c && l - c;
                    return u ? Math.round(1e3 * p / u) : void 0
                }
        }(50, 250);
        return function(e, t) {
            let n, o, i = 0,
                a = 1e3 / t;
            const r = (t, a = Date.now()) => {
                i = a, n = null, o && (clearTimeout(o), o = null), e(...t)
            };
            return [(...e) => {
                const t = Date.now(),
                    s = t - i;
                s >= a ? r(e, t) : (n = e, o || (o = setTimeout(() => {
                    o = null, r(n)
                }, a - s)))
            }, () => n && r(n), (...e) => r(e)]
        }(n => {
            if (!n || !Fe.isNumber(n.loaded)) return;
            const a = n.loaded,
                r = n.lengthComputable ? n.total : void 0,
                s = Math.max(0, null != r ? Math.min(a, r) : a),
                l = Math.max(0, s - o),
                c = i(l);
            o = Math.max(o, s);
            e({
                loaded: s,
                total: r,
                progress: r ? s / r : void 0,
                bytes: l,
                rate: c || void 0,
                estimated: c && r ? (r - s) / c : void 0,
                event: n,
                lengthComputable: null != r,
                [t ? "download" : "upload"]: !0
            })
        }, n)
    },
    Ht = (e, t) => {
        const n = null != e;
        return [o => t[0]({
            lengthComputable: n,
            total: e,
            loaded: o
        }), t[1]]
    },
    $t = (e, t = Fe.asap) => (...n) => t(() => e(...n)),
    qt = Et.hasStandardBrowserEnv ? (e => t => (t = new URL(t, document.baseURI || Et.origin), e.protocol === t.protocol && e.host === t.host && e.port === t.port))(new URL(Et.origin)) : () => !0;
const Kt = /^https?:(?!\/\/)/i;

function Wt(e) {
    const t = e.replace(/^(https?:\/{0,2})[^/?#]*@/i, `$1${Ye}@`),
        n = t.indexOf("#"),
        o = (-1 === n ? t : t.slice(0, n)).replace(/([?&][^=&#]*=)[^&#]*/g, `$1${Ye}`);
    return -1 === n ? o : `${o}#${i=t.slice(n+1),i?i.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,t,n="")=>`${t}${n}${Ye}`):i}`;
    var i
}

function Zt(e, t) {
    if ("string" == typeof e) {
        const n = Mt(e);
        if (Kt.test(n)) throw new tt(`Invalid URL ${JSON.stringify(Wt(n))}: missing "//" after protocol`, tt.ERR_INVALID_URL, t)
    }
}

function Gt(e, t, n, o) {
    Zt(t, o);
    let i = !("string" == typeof(a = t) && /^([a-z][a-z\d+\-.]*:)?\/\//i.test(a));
    var a;
    return e && (i || !1 === n) ? (Zt(e, o), function(e, t) {
        if (!t) return e;
        let n = e.length;
        for (; n > 0 && 47 === e.charCodeAt(n - 1);) n--;
        return e.slice(0, n) + "/" + t.replace(/^\/+/, "")
    }(e, t)) : t
}
const Jt = e => e instanceof Je ? l({}, e) : e,
    Yt = e => Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor ? Object.keys(e).concat(Object.getOwnPropertySymbols(e).filter(t => {
        const n = Object.getOwnPropertyDescriptor(e, t);
        return n && n.enumerable
    })) : Object.keys(e);

function Xt(e, t, n, o) {
    return Fe.isPlainObject(e) && Fe.isPlainObject(t) ? Fe.merge.call({
        caseless: o
    }, e, t) : Fe.isPlainObject(t) ? Fe.merge({}, t) : Fe.isArray(t) ? t.slice() : t
}

function Qt(e, t, n, o) {
    return Fe.isUndefined(t) ? Fe.isUndefined(e) ? void 0 : Xt(void 0, e, 0, o) : Xt(e, t, 0, o)
}

function en(e, t) {
    if (!Fe.isUndefined(t)) return Xt(void 0, t)
}

function tn(e, t) {
    return Fe.isUndefined(t) ? Fe.isUndefined(e) ? void 0 : Xt(void 0, e) : Xt(void 0, t)
}

function nn(e, t, n, o, i) {
    return Fe.hasOwnProp(i, n) ? Xt(e, t) : Fe.hasOwnProp(o, n) ? Xt(void 0, e) : void 0
}
const on = Object.freeze({
        __proto__: null,
        value: Object.prototype.hasOwnProperty,
        enumerable: !1,
        writable: !0,
        configurable: !0
    }),
    an = {
        url: en,
        method: en,
        data: en,
        baseURL: tn,
        transformRequest: tn,
        transformResponse: tn,
        params: function(e, t) {
            const n = [],
                o = new WeakMap,
                i = {};

            function a(e, t) {
                if (!Fe.isPlainObject(t)) return Fe.isArray(t) ? t.slice() : t;
                const a = Fe.isPlainObject(e) ? e : i;
                let r = o.get(t);
                if (r || (r = new WeakMap, o.set(t, r)), r.has(a)) return r.get(a);
                const s = {};
                return r.set(a, s), n.push({
                    base: a,
                    source: t,
                    result: s
                }), s
            }
            const r = Fe.isUndefined(t) ? a(void 0, e) : a(e, t);
            for (; n.length;) {
                const {
                    base: e,
                    source: t,
                    result: o
                } = n.pop(), i = new Set(Yt(e)), r = new Set(Yt(t));
                new Set([...i, ...r]).forEach(n => {
                    if ("__proto__" === n || "constructor" === n || "prototype" === n) return;
                    const s = r.has(n),
                        l = s ? t[n] : void 0,
                        c = s && !Fe.isPlainObject(l) || !i.has(n) ? void 0 : e[n];
                    o[n] = s ? a(c, l) : a(void 0, c)
                })
            }
            return function(e) {
                const t = [{
                        value: e
                    }],
                    n = new WeakSet,
                    o = new WeakSet;
                for (; t.length;) {
                    const {
                        value: e,
                        done: i
                    } = t.pop();
                    if (!Fe.isPlainObject(e) && !Fe.isArray(e)) continue;
                    if (i) {
                        n.delete(e);
                        continue
                    }
                    if (n.has(e)) throw new tt("Circular reference detected in params", tt.ERR_BAD_OPTION_VALUE);
                    if (o.has(e)) continue;
                    o.add(e), n.add(e), t.push({
                        value: e,
                        done: !0
                    });
                    const a = Object.keys(e);
                    Object.getOwnPropertySymbols && Object.getOwnPropertyDescriptor && Object.getOwnPropertySymbols(e).forEach(t => {
                        const n = Object.getOwnPropertyDescriptor(e, t);
                        n && n.enumerable && a.push(t)
                    }), a.forEach(n => {
                        if ("__proto__" === n || "constructor" === n || "prototype" === n) {
                            const o = Object.getOwnPropertyDescriptor(e, n);
                            o && Fe.hasOwnProp(o, "value") && t.push({
                                value: o.value
                            })
                        } else t.push({
                            value: e[n]
                        })
                    })
                }
            }(r), r
        },
        paramsSerializer: tn,
        timeout: tn,
        timeoutErrorMessage: tn,
        withCredentials: tn,
        withXSRFToken: tn,
        adapter: tn,
        responseType: tn,
        xsrfCookieName: tn,
        xsrfHeaderName: tn,
        onUploadProgress: tn,
        onDownloadProgress: tn,
        decompress: tn,
        maxContentLength: tn,
        maxBodyLength: tn,
        beforeRedirect: tn,
        transport: tn,
        httpAgent: tn,
        httpsAgent: tn,
        cancelToken: tn,
        socketPath: tn,
        allowedSocketPaths: tn,
        responseEncoding: tn,
        validateStatus: nn,
        headers: function(e, t, n) {
            return Qt(Jt(e), Jt(t), 0, !0)
        }
    };

function rn(e, t) {
    e = e || {}, t = t || {};
    const n = Object.create(null);
    Object.defineProperty(n, "hasOwnProperty", on);
    const o = Yt(l(l({}, e), t));
    for (let i = 0, a = o.length; i < a; i++) {
        const a = o[i];
        if ("__proto__" === a || "constructor" === a || "prototype" === a) continue;
        const r = Fe.hasOwnProp(an, a) ? an[a] : Qt,
            s = Fe.hasOwnProp(e, a) ? e[a] : void 0,
            l = Fe.hasOwnProp(t, a) ? t[a] : void 0,
            c = r === nn ? r(s, l, a, e, t) : r(s, l, a);
        Fe.isUndefined(c) && r !== nn || (n[a] = c)
    }
    return Fe.hasOwnProp(t, "validateStatus") && Fe.isUndefined(t.validateStatus) && !1 === function(e, t, n) {
        const o = Fe.hasOwnProp(t, "transitional") ? t.transitional : void 0;
        if (!Fe.isUndefined(o)) {
            if (!Fe.isPlainObject(o)) return;
            if (Fe.hasOwnProp(o, n)) return o[n]
        }
        const i = Fe.hasOwnProp(e, "transitional") ? e.transitional : void 0;
        if (Fe.isPlainObject(i) && Fe.hasOwnProp(i, n)) return i[n]
    }(e, t, "validateStatusUndefinedResolves") && (Fe.hasOwnProp(e, "validateStatus") ? n.validateStatus = Xt(void 0, e.validateStatus) : delete n.validateStatus), n
}
const sn = ["content-type", "content-length"];
const ln = e => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))),
    cn = e => zt.read(e);

function dn(e, t = cn) {
    const n = rn({}, e),
        o = e => Fe.hasOwnProp(n, e) ? n[e] : void 0,
        i = o("data");
    let a = o("withXSRFToken");
    const r = o("xsrfHeaderName"),
        s = o("xsrfCookieName");
    let l = o("headers");
    const c = o("auth"),
        d = o("baseURL"),
        p = o("allowAbsoluteUrls"),
        u = o("url");
    if (n.headers = l = Je.from(l), n.url = pt(Gt(d, u, p, n), o("params"), o("paramsSerializer")), c) {
        const t = Fe.getSafeProp(c, "username") || "",
            n = Fe.getSafeProp(c, "password") || "",
            i = o("transitional"),
            a = i && Fe.hasOwnProp(i, "encodeBasicAuthUsername") && !0 === i.encodeBasicAuthUsername;
        try {
            l.set("Authorization", "Basic " + btoa((a ? ln(t) : t) + ":" + (n ? ln(n) : "")))
        } catch (f) {
            throw tt.from(f, tt.ERR_BAD_OPTION_VALUE, e)
        }
    }
    if (Fe.isFormData(i)) {
        const e = Fe.getSafeProp(i, "getHeaders");
        Et.hasStandardBrowserEnv || Et.hasStandardBrowserWebWorkerEnv || Fe.isReactNative(i) ? l.setContentType(void 0) : Fe.isFunction(e) && function(e, t, n) {
            "content-only" === n ? Object.entries(t || {}).forEach(([t, n]) => {
                sn.includes(t.toLowerCase()) && e.set(t, n)
            }) : e.set(t)
        }(l, e.call(i), o("formDataHeaderPolicy"))
    }
    if (Et.hasStandardBrowserEnv) {
        Fe.isFunction(a) && (a = a(n));
        if (!0 === a || null == a && qt(n.url)) {
            const e = r && s && t(s);
            e && l.set(r, e)
        }
    }
    return n
}
const pn = "undefined" != typeof XMLHttpRequest && function(e) {
        return new Promise(function(t, n) {
            let o, i;
            try {
                const e = Et.hasStandardBrowserEnv && "undefined" != typeof window && window.cookieStore;
                o = e && Fe.isFunction(e.get)
            } catch (S) {}
            const a = dn(e, o ? e => (i = e, null) : void 0);
            let r = a.data;
            const s = Je.from(a.headers).normalize();
            let l, c, d, p, u, f, m, {
                responseType: h,
                onUploadProgress: g,
                onDownloadProgress: v
            } = a;

            function y() {
                clearTimeout(c);
                try {
                    u && u()
                } catch (e) {
                    setTimeout(() => {
                        throw e
                    })
                }
                try {
                    f && f()
                } catch (e) {
                    setTimeout(() => {
                        throw e
                    })
                }
                b && (p && b.removeEventListener("progress", p), b.upload && (d && b.upload.removeEventListener("progress", d), u && b.upload.removeEventListener("loadend", u))), a.cancelToken && a.cancelToken.unsubscribe(l), a.signal && a.signal.removeEventListener("abort", l)
            }
            let b = new XMLHttpRequest;

            function x(o) {
                if (!b) return;
                if (!(0 !== b.status || "file" === (Bt(Mt(a.url)) || Bt(Et.origin)) || b.responseURL && b.responseURL.startsWith("file:"))) return n(new tt("Request aborted", tt.ECONNABORTED, e, b)), y(), void(b = null);
                try {
                    o ? m && m(o) : f && f()
                } catch (r) {
                    setTimeout(() => {
                        throw r
                    })
                }
                if (!b) return;
                const i = Je.from("getAllResponseHeaders" in b && b.getAllResponseHeaders());
                Pt(function(e) {
                    t(e), y()
                }, function(e) {
                    n(e), y()
                }, {
                    data: h && "text" !== h && "json" !== h ? b.response : b.responseText,
                    status: b.status,
                    statusText: b.statusText,
                    headers: i,
                    config: e,
                    request: b
                }), b = null
            }
            if (b.open(a.method.toUpperCase(), a.url, !0), b.timeout = a.timeout, "onloadend" in b ? b.onloadend = x : b.onreadystatechange = function() {
                    b && 4 === b.readyState && (0 !== b.status || b.responseURL && b.responseURL.startsWith("file:")) && setTimeout(x)
                }, b.onabort = function() {
                    b && (n(new tt("Request aborted", tt.ECONNABORTED, e, b)), y(), b = null)
                }, b.onerror = function(t) {
                    const o = t && t.message ? t.message : "Network Error",
                        i = new tt(o, tt.ERR_NETWORK, e, b);
                    i.event = t || null, n(i), y(), b = null
                }, b.ontimeout = function() {
                    if (!b) return;
                    let t = a.timeout ? "timeout of " + a.timeout + "ms exceeded" : "timeout exceeded";
                    const o = a.transitional || vt;
                    a.timeoutErrorMessage && (t = a.timeoutErrorMessage), n(new tt(t, o.clarifyTimeoutError ? tt.ETIMEDOUT : tt.ECONNABORTED, e, b)), y(), b = null
                }, void 0 === r && s.setContentType(null), Fe.isUndefined(a.withCredentials) || (b.withCredentials = !!a.withCredentials), h && "json" !== h && (b.responseType = a.responseType), v && ([p, f, m] = Ut(v, !0), b.addEventListener("progress", p)), g && b.upload && ([d, u] = Ut(g), b.upload.addEventListener("progress", d), b.upload.addEventListener("loadend", u)), a.cancelToken || a.signal) {
                if (l = t => {
                        if (!b) return;
                        n(!t || t.type ? new Rt(null, e, b) : t);
                        const o = b;
                        y(), b = null, o.abort()
                    }, a.cancelToken && a.cancelToken.subscribe(l), !b) return;
                a.signal && (a.signal.aborted ? l() : a.signal.addEventListener("abort", l))
            }
            if (!b) return;
            const w = Bt(a.url);
            if (w && !Et.protocols.includes(w)) return n(new tt("Unsupported protocol " + w + ":", tt.ERR_BAD_REQUEST, e)), void y();
            const C = () => {
                b && ("setRequestHeader" in b && Fe.forEach(Ue(s), function(e, t) {
                    b.setRequestHeader(t, e)
                }), b.send(r || null))
            };
            if (i) {
                const t = "undefined" != typeof performance && Fe.isFunction(performance.now) ? () => performance.now() : Date.now,
                    o = b.timeout > 0 ? t() + Number(b.timeout) : void 0,
                    r = () => {
                        if (!b) return;
                        const e = b;
                        e.ontimeout(), e.abort()
                    };
                if (void 0 !== o) {
                    const e = () => {
                        const n = o - t();
                        n > 0 ? c = setTimeout(e, Math.min(n, 2147483647)) : r()
                    };
                    e()
                }
                zt.readAsync(i).then(e => {
                    if (b)
                        if (void 0 !== o && t() >= o) r();
                        else {
                            if (e) {
                                const t = Fe.hasOwnProp(a, "xsrfHeaderName") && a.xsrfHeaderName;
                                s.set(t, e)
                            }
                            C()
                        }
                }).catch(t => {
                    b && (n(tt.from(t, null, e, b)), y(), b = null)
                })
            } else C()
        })
    },
    un = (e, t) => {
        if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
        const n = new AbortController;
        let o = !1;
        const i = function(e) {
            if (!o) {
                o = !0, r();
                const t = e instanceof Error ? e : this.reason;
                n.abort(t instanceof tt ? t : new Rt(t instanceof Error ? t.message : t))
            }
        };
        let a = t && setTimeout(() => {
            a = null, i(new tt(`timeout of ${t}ms exceeded`, tt.ETIMEDOUT))
        }, t);
        const r = () => {
            e && (a && clearTimeout(a), a = null, e.forEach(e => {
                const t = Fe.getSafeProp(e, "unsubscribe");
                Fe.isFunction(t) ? t.call(e, i) : e.removeEventListener("abort", i)
            }), e = null)
        };
        e.forEach(e => {
            o || (e.aborted ? i.call(e) : e.addEventListener("abort", i, {
                once: !0
            }))
        });
        const {
            signal: s
        } = n;
        return s.unsubscribe = () => Fe.asap(r), s
    },
    fn = function*(e, t) {
        let n = e.byteLength;
        if (n < t) return void(yield e);
        let o, i = 0;
        for (; i < n;) o = i + t, yield e.slice(i, o), i = o
    },
    mn = function(e, t) {
        return f(this, null, function*() {
            try {
                for (var n, o, i, a = ((e, t, n) => (t = e[r("asyncIterator")]) ? t.call(e) : (e = e[r("iterator")](), t = {}, (n = (n, o) => (o = e[n]) && (t[n] = t => new Promise((n, i, a) => (t = o.call(e, t), a = t.done, Promise.resolve(t.value).then(e => n({
                        value: e,
                        done: a
                    }), i)))))("next"), n("return"), t))(hn(e)); n = !(o = yield new u(a.next())).done; n = !1) {
                    const e = o.value;
                    yield* m(fn(e, t))
                }
            } catch (o) {
                i = [o]
            } finally {
                try {
                    n && (o = a.return) && (yield new u(o.call(a)))
                } finally {
                    if (i) throw i[0]
                }
            }
        })
    },
    hn = function(e) {
        return f(this, null, function*() {
            if (e[Symbol.asyncIterator]) return void(yield* m(e));
            const t = e.getReader();
            try {
                for (;;) {
                    const {
                        done: e,
                        value: n
                    } = yield new u(t.read());
                    if (e) break;
                    yield n
                }
            } finally {
                yield new u(t.cancel())
            }
        })
    },
    gn = (e, t, n, o) => {
        const i = mn(e, t);
        let a, r = 0,
            s = e => {
                a || (a = !0, o && o(e))
            };
        return new ReadableStream({
            async pull(e) {
                try {
                    const {
                        done: t,
                        value: o
                    } = await i.next();
                    if (t) return s(), void e.close();
                    let a = o.byteLength;
                    if (n) {
                        let e = r += a;
                        n(e)
                    }
                    e.enqueue(new Uint8Array(o))
                } catch (t) {
                    throw s(t), t
                }
            },
            cancel: e => (s(e), i.return())
        }, {
            highWaterMark: 2
        })
    },
    vn = "\r\n",
    yn = e => String(e).replace(/\r\n|\r|\n/g, vn),
    bn = e => String(e).replace(/[\r\n"]/g, e => "\r" === e ? "%0D" : "\n" === e ? "%0A" : "%22"),
    xn = (e, t) => {
        let n = 0;
        for (let o = 0; o < e.length; o++) {
            const i = e.charCodeAt(o);
            !t || 13 !== i && 10 !== i ? i < 128 ? n++ : i < 2048 ? n += 2 : i >= 55296 && i <= 56319 && e.charCodeAt(o + 1) >= 56320 && e.charCodeAt(o + 1) <= 57343 ? (n += 4, o++) : n += 3 : (13 === i && 10 === e.charCodeAt(o + 1) && o++, n += 2)
        }
        return n
    };
class wn extends TypeError {
    constructor(e, t) {
        super(e), this.name = "FormDataError", this.reason = t
    }
}

function Cn(e, t, n, o, i) {
    if (!Fe.isFunction(t)) throw new tt("Blob is not supported", tt.ERR_NOT_SUPPORT);
    if (void 0 === i)
        if (Fe.isFunction(Et.generateString)) i = "axios-" + Et.generateString(36, "0123456789abcdef");
        else {
            const e = Fe.global.crypto;
            if (!e || !Fe.isFunction(e.getRandomValues)) throw new tt("Random byte generation is not supported", tt.ERR_NOT_SUPPORT);
            const t = new Uint8Array(18);
            e.getRandomValues(t), i = "axios-" + Array.from(t, e => ("0" + e.toString(16)).slice(-2)).join("")
        }
    try {
        return function(e, t, n, o, i) {
            if (!Fe.isFunction(t)) throw new wn("Blob is not supported", "blob");
            if (!Fe.isString(i) || !/^[A-Za-z0-9'()+_,./:=? -]{1,70}$/.test(i) || / $/.test(i)) throw new wn("Invalid multipart boundary", "boundary");
            const a = "--" + i + "--" + vn;
            let r = a.length;
            const s = [],
                l = e => {
                    if (r + e > n) throw o()
                };
            l(0);
            for (const [d, p] of e) {
                const e = Fe.isString(p),
                    t = e ? xn(p, !0) : p.size;
                if (!Number.isFinite(t) || t < 0) throw new wn("Unsupported FormData part size", "part");
                l(t + xn(d, !0) + (!e && p.name ? xn(p.name, !1) : 0) + (!e && p.type ? xn(p.type, !1) : 0));
                let n = "--" + i + '\r\nContent-Disposition: form-data; name="' + bn(yn(d)) + '"';
                e || (n += '; filename="' + bn(Fe.isString(p.name) ? p.name : "blob") + '"\r\nContent-Type: ' + String(p.type || "application/octet-stream").replace(/[\r\n]/g, "")), n += vn + vn;
                const o = xn(n, !1) + t + 2;
                l(o), r += o, s.push({
                    header: n,
                    value: p,
                    isString: e
                })
            }
            const c = [];
            for (const d of s) c.push(d.header, d.isString ? yn(d.value) : d.value, vn);
            return c.push(a), new t(c, {
                type: "multipart/form-data; boundary=" + i
            })
        }(e, t, n, o, i)
    } catch (a) {
        if (a instanceof wn) {
            const e = "boundary" === a.reason ? tt.ERR_BAD_OPTION_VALUE : tt.ERR_BAD_REQUEST;
            throw new tt(a.message, e)
        }
        throw a
    }
}
const Sn = e => e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102,
    _n = (e, t, n) => t + 2 < n && Sn(e.charCodeAt(t + 1)) && Sn(e.charCodeAt(t + 2)),
    En = e => e <= 57 ? e - 48 : (223 & e) - 55,
    In = e => e >= 65 && e <= 90 || e >= 97 && e <= 122 || e >= 48 && e <= 57 || 43 === e || 47 === e || 45 === e || 95 === e,
    kn = e => 9 === e || 10 === e || 12 === e || 13 === e || 32 === e,
    An = e => {
        const t = e.length;
        let n = 0,
            o = 0,
            i = !1;
        for (let a = 0; a < t; a++) {
            let r = e.charCodeAt(a);
            37 === r && _n(e, a, t) && (r = 16 * En(e.charCodeAt(a + 1)) + En(e.charCodeAt(a + 2)), a += 2), kn(r) || (61 !== r ? !In(r) || o > 0 ? i = !0 : n++ : o++)
        }
        return i || o > 2 || o > 0 && (n + o) % 4 != 0 || n % 4 == 1 ? (e => {
            const t = e.length;
            let n = 0;
            return t > 0 && 61 === e.charCodeAt(t - 1) && (n++, t > 1 && 61 === e.charCodeAt(t - 2) && n++), Math.floor(3 * (t - n) / 4)
        })(e) : (e => {
            const t = e % 4;
            return 3 * Math.floor(e / 4) + (2 === t ? 1 : 3 === t ? 2 : 0)
        })(n)
    };

function On(e) {
    const t = "string" == typeof e ? e.indexOf("#") : -1;
    return ((e, t, n) => {
        if (!e || "string" != typeof e) return 0;
        if (!/^data:/i.test(e)) return 0;
        const o = e.indexOf(",");
        if (o < 0) return 0;
        const i = e.slice(5, o),
            a = e.slice(o + 1);
        if (n.test(i)) return t(a);
        let r = 0;
        for (let s = 0, l = a.length; s < l; s++) {
            const e = a.charCodeAt(s);
            if (37 === e && _n(a, s, l)) r += 1, s += 2;
            else if (e < 128) r += 1;
            else if (e < 2048) r += 2;
            else if (e >= 55296 && e <= 56319 && s + 1 < l) {
                const e = a.charCodeAt(s + 1);
                e >= 56320 && e <= 57343 ? (r += 4, s++) : r += 3
            } else r += 3
        }
        return r
    })(-1 === t ? e : e.slice(0, t), An, /; *base64[\t\n\f\r ]*$/i)
}
const Tn = "1.21.1",
    jn = {
        cache: "default",
        redirect: "follow",
        referrer: "about:client",
        referrerPolicy: "",
        mode: "cors",
        integrity: "",
        keepalive: !1,
        priority: "auto",
        window: null
    },
    {
        isFunction: Nn
    } = Fe,
    Ln = e => {
        if (!Fe.isString(e)) return e;
        try {
            return decodeURIComponent(e)
        } catch (t) {
            return e
        }
    },
    Dn = (e, ...t) => {
        try {
            return !!e(...t)
        } catch (n) {
            return !1
        }
    },
    Rn = e => {
        const t = void 0 !== Fe.global && null !== Fe.global ? Fe.global : globalThis,
            {
                ReadableStream: n,
                TextEncoder: o
            } = t;
        e = Fe.merge.call({
            skipUndefined: !0
        }, {
            Request: t.Request,
            Response: t.Response,
            Blob: t.Blob
        }, e);
        const i = Fe.hasOwnProp(e, "fetch") ? e.fetch : void 0,
            {
                Request: a,
                Response: r,
                Blob: s
            } = e,
            l = i ? Nn(i) : "function" == typeof fetch,
            c = Nn(a),
            d = Nn(r);
        if (!l) return !1;
        const p = l && Nn(n),
            u = l && ("function" == typeof o ? (e => t => e.encode(t))(new o) : async e => new Uint8Array(await new a(e).arrayBuffer())),
            f = c && p && Dn(() => {
                let e = !1;
                const t = new a(Et.origin, {
                        body: new n,
                        method: "POST",
                        get duplex() {
                            return e = !0, "half"
                        }
                    }),
                    o = t.headers.has("Content-Type");
                return null != t.body && t.body.cancel(), e && !o
            }),
            m = d && p && Dn(() => Fe.isReadableStream(new r("").body)),
            h = Object.assign(Object.create(null), jn);
        c && !Dn(() => new a(Et.origin, h)) && (delete h.cache, Dn(() => new a(Et.origin, h)) || (h.cache = jn.cache));
        const g = {
            stream: m && (e => e.body)
        };
        l && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach(e => {
            !g[e] && (g[e] = (t, n) => {
                let o = t && t[e];
                if (o) return o.call(t);
                throw new tt(`Response type '${e}' is not supported`, tt.ERR_NOT_SUPPORT, n)
            })
        });
        const v = async e => null == e ? 0 : Fe.isBlob(e) ? e.size : Fe.isArrayBufferView(e) || Fe.isArrayBuffer(e) ? e.byteLength : (Fe.isURLSearchParams(e) && (e += ""), Fe.isString(e) ? (await u(e)).byteLength : void 0);
        return async e => {
            let {
                url: t,
                method: n,
                data: l,
                signal: d,
                cancelToken: u,
                timeout: y,
                onDownloadProgress: b,
                onUploadProgress: x,
                responseType: w,
                headers: C,
                withCredentials: S = "same-origin",
                fetchOptions: _,
                maxContentLength: E,
                maxBodyLength: I,
                maxRedirects: k
            } = dn(e);
            const A = Fe.isNumber(E) && E > -1,
                O = Fe.isNumber(I) && I > -1,
                T = t => Fe.hasOwnProp(e, t) ? e[t] : void 0;
            let j = i || fetch;
            w = w ? (w + "").toLowerCase() : "text";
            let N = un([d, u && u.toAbortSignal()], y),
                L = null;
            const D = N && N.unsubscribe && (() => {
                N.unsubscribe()
            });
            let R, P = null,
                F = null;
            const M = () => new tt("Request body larger than maxBodyLength limit", tt.ERR_BAD_REQUEST, e, L);
            try {
                let i;
                const d = T("auth");
                if (d) {
                    const e = Fe.getSafeProp(d, "username") || "";
                    i = {
                        username: e,
                        password: Fe.getSafeProp(d, "password") || ""
                    }
                }
                let u;
                if ((e => {
                        const t = e.indexOf("://");
                        let n = e;
                        return -1 !== t && (n = n.slice(t + 3)), n.includes("@") || n.includes(":")
                    })(t)) {
                    if (u = new URL(t, Et.origin), !i && (u.username || u.password)) {
                        const e = Ln(u.username);
                        i = {
                            username: e,
                            password: Ln(u.password)
                        }
                    }(u.username || u.password) && (u.username = "", u.password = "", t = u.href)
                }
                if (i && (C.delete("authorization"), C.set("Authorization", "Basic " + btoa((B = (i.username || "") + ":" + (i.password || ""), encodeURIComponent(B).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))))))), A && u && "data:" === u.protocol) {
                    if (On(u.href) > E) throw new tt("maxContentLength size of " + E + " exceeded", tt.ERR_BAD_RESPONSE, e, L)
                }
                const y = Fe.isSpecCompliantForm(l) && Je.from(T("headers")).getContentType();
                let V;
                if (Fe.isString(y) && /^multipart\/form-data(?:\s*;|$)/i.test(y.trim())) {
                    const e = Je.parseParameters(y);
                    Fe.hasOwnProp(e, "boundary") && (V = e.boundary)
                }
                if (Fe.isSpecCompliantForm(l) && "get" !== n && "head" !== n && (O || x && f || void 0 !== V) && (l = Cn(l, s, O ? I : 1 / 0, M, V), C.setContentType(void 0 === V ? l.type : y), R = l.size), O && "get" !== n && "head" !== n) {
                    const e = await v(l);
                    if ("number" == typeof e && isFinite(e) && (R = e, e > I)) throw M()
                }
                const z = O && (Fe.isReadableStream(l) || Fe.isStream(l)),
                    U = (e, t, n) => gn(e, 65536, e => {
                        if (O && e > I) throw P = M();
                        t && t(e)
                    }, n);
                if (f && "get" !== n && "head" !== n && (x || z)) {
                    if (R = null == R ? await (async (e, t) => {
                            const n = Fe.toFiniteNumber(e.getContentLength());
                            return null == n ? v(t) : n
                        })(C, l) : R, 0 !== R || z) {
                        let e, n = new a(t, {
                            method: "POST",
                            body: l,
                            duplex: "half"
                        });
                        if (Fe.isFormData(l) && (e = n.headers.get("content-type")) && C.setContentType(e), n.body) {
                            const [e, t] = x && Ht(R, Ut($t(x))) || [];
                            l = U(n.body, e, t)
                        }
                    }
                } else if (z && !c && p && "get" !== n && "head" !== n) l = U(l);
                else if (z && c && !f && "get" !== n && "head" !== n) throw new tt("Stream request bodies are not supported by the current fetch implementation", tt.ERR_NOT_SUPPORT, e, L);
                Fe.isString(S) || (S = S ? "include" : "omit");
                const H = c && "credentials" in a.prototype;
                if (Fe.isFormData(l)) {
                    const e = C.getContentType();
                    e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e) && C.delete("content-type")
                }
                C.set("User-Agent", "axios/" + Tn, !1);
                const $ = null == _ ? _ : Object.assign(Object.create(null), _);
                $ && (delete $.body, delete $.headers, delete $.method, delete $.signal, delete $.duplex, delete $.credentials);
                const q = Object.assign(Object.create(null), $, {
                    signal: N,
                    method: n.toUpperCase(),
                    headers: Ue(C.normalize()),
                    body: l,
                    duplex: "half",
                    credentials: H ? S : void 0
                });
                c && (Fe.forEach(h, (e, t) => {
                    void 0 === q[t] && (q[t] = e)
                }), void 0 === q.signal && (q.signal = null), void 0 === q.body && (q.body = null)), 0 === k && (q.redirect = "manual", $ && ($.redirect = "manual")), L = c && new a(t, q);
                let K = await (c ? j(L, $) : j(t, q));
                const W = Je.from(K.headers);
                if (A) {
                    const t = Fe.toFiniteNumber(W.getContentLength());
                    if (null != t && t > E) throw new tt("maxContentLength size of " + E + " exceeded", tt.ERR_BAD_RESPONSE, e, L)
                }
                const Z = m && ("stream" === w || "response" === w);
                if (m && K.body && (b || A || Z && D)) {
                    const t = {};
                    ["status", "statusText", "headers"].forEach(e => {
                        t[e] = K[e]
                    });
                    const n = Fe.toFiniteNumber(W.getContentLength()),
                        [o, i] = b && Ht(n, Ut($t(b), !0)) || [];
                    let a = 0;
                    const s = t => {
                        if (A && (a = t, a > E)) throw F = new tt("maxContentLength size of " + E + " exceeded", tt.ERR_BAD_RESPONSE, e, L);
                        o && o(t)
                    };
                    K = new r(gn(K.body, 65536, s, () => {
                        i && i(), D && D()
                    }), t)
                }
                w = w || "text";
                let G = await g[Fe.findKey(g, w) || "text"](K, e);
                if (A && !m && !Z) {
                    let t;
                    if (null != G && ("number" == typeof G.byteLength ? t = G.byteLength : "number" == typeof G.size ? t = G.size : "string" == typeof G && (t = "function" == typeof o ? (new o).encode(G).byteLength : G.length)), "number" == typeof t && t > E) throw new tt("maxContentLength size of " + E + " exceeded", tt.ERR_BAD_RESPONSE, e, L)
                }
                return !Z && D && D(), await new Promise((t, n) => {
                    Pt(t, n, {
                        data: G,
                        headers: Je.from(K.headers),
                        status: K.status,
                        statusText: K.statusText,
                        config: e,
                        request: L
                    })
                })
            } catch (V) {
                if (D && D(), N && N.aborted && N.reason instanceof tt) {
                    const t = N.reason;
                    throw t.config = e, L && (t.request = L), V !== t && Object.defineProperty(t, "cause", {
                        __proto__: null,
                        value: V,
                        writable: !0,
                        enumerable: !1,
                        configurable: !0
                    }), t
                }
                if (P) throw L && !P.request && (P.request = L), P;
                if (F) throw F;
                if (V instanceof tt) throw L && !V.request && (V.request = L), V;
                if (V && "TypeError" === V.name && /Load failed|fetch/i.test(V.message)) {
                    const t = new tt("Network Error", tt.ERR_NETWORK, e, L, V && V.response);
                    throw Object.defineProperty(t, "cause", {
                        __proto__: null,
                        value: V.cause || V,
                        writable: !0,
                        enumerable: !1,
                        configurable: !0
                    }), t
                }
                throw tt.from(V, V && V.code, e, L, V && V.response)
            }
            var B
        }
    },
    Pn = new Map,
    Fn = e => {
        const t = Object.create(null),
            n = e && Fe.hasOwnProp(e, "env") && e.env;
        ["fetch", "Request", "Response", "Blob"].forEach(e => {
            n && Fe.hasOwnProp(n, e) && (t[e] = n[e])
        });
        const {
            fetch: o,
            Request: i,
            Response: a,
            Blob: r
        } = t, s = [i, a, o, r];
        let l, c, d = s.length,
            p = Pn;
        for (; d--;) l = s[d], c = p.get(l), void 0 === c && p.set(l, c = d ? new Map : Rn(t)), p = c;
        return c
    };
Fn();
const Mn = {
    http: null,
    xhr: pn,
    fetch: {
        get: Fn
    }
};
Fe.forEach(Mn, (e, t) => {
    if (e) {
        try {
            Object.defineProperty(e, "name", {
                __proto__: null,
                value: t
            })
        } catch (n) {}
        Object.defineProperty(e, "adapterName", {
            __proto__: null,
            value: t
        })
    }
});
const Bn = e => `- ${e}`,
    Vn = e => Fe.isFunction(e) || null === e || !1 === e;
const zn = {
    getAdapter: function(e, t) {
        e = Fe.isArray(e) ? e : [e];
        const {
            length: n
        } = e;
        let o, i;
        const a = {};
        for (let r = 0; r < n; r++) {
            let n;
            if (o = e[r], i = o, !Vn(o) && (i = Mn[(n = String(o)).toLowerCase()], void 0 === i)) throw new tt(`Unknown adapter '${n}'`);
            if (i && (Fe.isFunction(i) || (i = i.get(t)))) break;
            a[n || "#" + r] = i
        }
        if (!i) {
            const e = Object.entries(a).map(([e, t]) => `adapter ${e} ` + (!1 === t ? "is not supported by the environment" : "is not available in the build"));
            let t = n ? e.length > 1 ? "since :\n" + e.map(Bn).join("\n") : " " + Bn(e[0]) : "as no adapter specified";
            throw new tt("There is no suitable adapter to dispatch the request " + t, tt.ERR_NOT_SUPPORT)
        }
        return i
    },
    adapters: Mn
};

function Un(e) {
    if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new Rt(null, e)
}

function Hn(e, t) {
    return Math.max(0, Math.round(e() - t))
}

function $n(e) {
    const t = Fe.toSafeFlatObject(e);
    Un(t), t.headers = Je.from(Fe.getSafeProp(t, "headers")), t.data = Lt.call(t, t.transformRequest), -1 !== ["post", "put", "patch"].indexOf(t.method) && t.headers.setContentType("application/x-www-form-urlencoded", !1);
    const n = zn.getAdapter(t.adapter || Nt.adapter, t),
        o = "undefined" != typeof performance && Fe.isFunction(performance.now) ? () => performance.now() : Date.now,
        i = o();
    return n(t).then(function(e) {
        Un(t), e.duration = Hn(o, i), t.response = e;
        try {
            e.data = Lt.call(t, t.transformResponse, e)
        } finally {
            delete t.response
        }
        return e.headers = Je.from(e.headers), e
    }, function(e) {
        if (!Dt(e) && (Un(t), e && e.response)) {
            e.response.duration = Hn(o, i), t.response = e.response;
            try {
                e.response.data = Lt.call(t, t.transformResponse, e.response)
            } finally {
                delete t.response
            }
            e.response.headers = Je.from(e.response.headers)
        }
        return Promise.reject(e)
    })
}
const qn = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
    qn[e] = function(n) {
        return typeof n === e || "a" + (t < 1 ? "n " : " ") + e
    }
});
const Kn = {};
qn.transitional = function(e, t, n) {
    return (o, i, a) => {
        if (!1 === e) throw new tt(function(e, t) {
            return "[Axios v" + Tn + "] Transitional option '" + e + "'" + t + (n ? ". " + n : "")
        }(i, " has been removed" + (t ? " in " + t : "")), tt.ERR_DEPRECATED);
        return t && !Kn[i] && (Kn[i] = !0), !e || e(o, i, a)
    }
}, qn.spelling = function(e) {
    return (e, t) => !0
};
const Wn = {
        assertOptions: function(e, t, n) {
            if ("object" != typeof e || null === e) throw new tt("options must be an object", tt.ERR_BAD_OPTION_VALUE);
            const o = Object.keys(e);
            let i = o.length;
            for (; i-- > 0;) {
                const a = o[i],
                    r = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
                if (r) {
                    const t = e[a],
                        n = void 0 === t || r(t, a, e);
                    if (!0 !== n) throw new tt("option " + a + " must be " + n, tt.ERR_BAD_OPTION_VALUE);
                    continue
                }
                if (!0 !== n) throw new tt("Unknown option " + a, tt.ERR_BAD_OPTION)
            }
        },
        validators: qn
    },
    Zn = Wn.validators,
    Gn = e => {
        if (null == e || Fe.isPlainObject(e) || e instanceof Je) return !0;
        try {
            return Fe.isObject(e) && "AxiosHeaders" === Fe.getSafeProp(e, Symbol.toStringTag) && ["toJSON", "set", "get", "has", "delete", "clear", "normalize", "concat", "toString", Symbol.iterator].every(t => Fe.isFunction(Fe.getSafeProp(e, t)))
        } catch (t) {
            return !1
        }
    };
let Jn = class {
    constructor(e) {
        this.defaults = e || {}, this.interceptors = {
            request: new gt,
            response: new gt
        }
    }
    async request(e, t) {
        try {
            return await this._request(e, t)
        } catch (n) {
            if (n instanceof Error) try {
                let e = {};
                Error.captureStackTrace ? Error.captureStackTrace(e) : e = new Error;
                const t = e.stack;
                let o = "";
                if ("string" == typeof t) {
                    const e = t.indexOf("\n");
                    o = -1 === e ? "" : t.slice(e + 1)
                }
                if (n.stack) {
                    if (o) {
                        const e = o.indexOf("\n"),
                            t = -1 === e ? -1 : o.indexOf("\n", e + 1),
                            i = -1 === t ? o : o.slice(t + 1),
                            a = String(n.stack),
                            r = function(e, t) {
                                const n = Fe.hasOwnProp(e, et) && e[et];
                                return n && t.endsWith(n) ? t.length - n.length : -1
                            }(n, a),
                            s = -1 === r ? a : a.slice(0, r),
                            l = -1 === r ? "" : a.slice(r);
                        s.endsWith(i) || (n.stack = s + "\n" + o + l)
                    }
                } else n.stack = o
            } catch (o) {}
            throw n
        }
    }
    _request(e, t) {
        "string" == typeof e ? (t = t || {}).url = e : t = e || {}, t = rn(this.defaults, t);
        const {
            transitional: n,
            paramsSerializer: o,
            headers: i
        } = t;
        void 0 !== n && Wn.assertOptions(n, {
            silentJSONParsing: Zn.transitional(Zn.boolean),
            forcedJSONParsing: Zn.transitional(Zn.boolean),
            clarifyTimeoutError: Zn.transitional(Zn.boolean),
            legacyInterceptorReqResOrdering: Zn.transitional(Zn.boolean),
            advertiseZstdAcceptEncoding: Zn.transitional(Zn.boolean),
            validateStatusUndefinedResolves: Zn.transitional(Zn.boolean),
            encodeBasicAuthUsername: Zn.transitional(Zn.boolean)
        }, !1), null != o && (Fe.isFunction(o) ? t.paramsSerializer = {
            serialize: o
        } : Wn.assertOptions(o, {
            encode: Zn.function,
            serialize: Zn.function
        }, !0)), void 0 !== t.allowAbsoluteUrls || (Fe.hasOwnProp(this.defaults, "allowAbsoluteUrls") && void 0 !== this.defaults.allowAbsoluteUrls ? t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : t.allowAbsoluteUrls = !0), Wn.assertOptions(t, {
            baseUrl: Zn.spelling("baseURL"),
            withXsrfToken: Zn.spelling("withXSRFToken")
        }, !0), t.method = (Fe.getSafeProp(t, "method") || Fe.getSafeProp(this.defaults, "method") || "get").toLowerCase();
        const a = Fe.getSafeProp(i, "common"),
            r = Fe.getSafeProp(i, t.method),
            s = i && Fe.merge(Gn(a) ? a : void 0, Gn(r) ? r : void 0);
        i && Fe.forEach(Tt.concat("common"), e => {
            Gn(Fe.getSafeProp(i, e)) && delete i[e]
        }), t.headers = Je.concat(s, i);
        const l = [];
        let c = !0;
        this.interceptors.request.forEach(function(e) {
            if ("function" == typeof e.runWhen && !1 === e.runWhen(t)) return;
            c = c && e.synchronous;
            const n = t.transitional || vt;
            n && n.legacyInterceptorReqResOrdering ? l.unshift(e.fulfilled, e.rejected) : l.push(e.fulfilled, e.rejected)
        });
        const d = [];
        let p;
        this.interceptors.response.forEach(function(e) {
            d.push(e.fulfilled, e.rejected)
        });
        let u, f = 0;
        if (!c) {
            const e = [$n.bind(this), void 0];
            for (e.unshift(...l), e.push(...d), u = e.length, p = Promise.resolve(t); f < u;) p = p.then(e[f++], e[f++]);
            return p
        }
        u = l.length;
        let m = t;
        for (; f < u;) {
            const e = l[f++],
                t = l[f++];
            try {
                m = e ? e(m) : m
            } catch (h) {
                if (!t) {
                    p = Promise.reject(h);
                    break
                }
                try {
                    const e = t.call(this, h);
                    Fe.isThenable(e) && (p = Promise.resolve(e).then(() => $n.call(this, m)))
                } catch (g) {
                    p = Promise.reject(g)
                }
                break
            }
        }
        if (!p) try {
            p = $n.call(this, m)
        } catch (h) {
            p = Promise.reject(h)
        }
        for (f = 0, u = d.length; f < u;) p = p.then(d[f++], d[f++]);
        return p
    }
    getUri(e) {
        return pt(Gt((e = rn(this.defaults, e)).baseURL, e.url, e.allowAbsoluteUrls, e), e.params, e.paramsSerializer)
    }
};
Fe.forEach(["delete", "get", "head", "options"], function(e) {
    Jn.prototype[e] = async function(t, n) {
        return this.request(rn(n || {}, {
            method: e,
            url: t,
            data: n && Fe.hasOwnProp(n, "data") ? n.data : void 0
        }))
    }
}), Fe.forEach(["post", "put", "patch", "query"], function(e) {
    function t(t) {
        return async function(n, o, i) {
            return this.request(rn(i || {}, {
                method: e,
                headers: t ? {
                    "Content-Type": "multipart/form-data"
                } : {},
                url: n,
                data: o
            }))
        }
    }
    Jn.prototype[e] = t(), "query" !== e && (Jn.prototype[e + "Form"] = t(!0))
});
const Yn = {
    Continue: 100,
    SwitchingProtocols: 101,
    Processing: 102,
    EarlyHints: 103,
    Ok: 200,
    Created: 201,
    Accepted: 202,
    NonAuthoritativeInformation: 203,
    NoContent: 204,
    ResetContent: 205,
    PartialContent: 206,
    MultiStatus: 207,
    AlreadyReported: 208,
    ImUsed: 226,
    MultipleChoices: 300,
    MovedPermanently: 301,
    Found: 302,
    SeeOther: 303,
    NotModified: 304,
    UseProxy: 305,
    Unused: 306,
    TemporaryRedirect: 307,
    PermanentRedirect: 308,
    BadRequest: 400,
    Unauthorized: 401,
    PaymentRequired: 402,
    Forbidden: 403,
    NotFound: 404,
    MethodNotAllowed: 405,
    NotAcceptable: 406,
    ProxyAuthenticationRequired: 407,
    RequestTimeout: 408,
    Conflict: 409,
    Gone: 410,
    LengthRequired: 411,
    PreconditionFailed: 412,
    PayloadTooLarge: 413,
    ContentTooLarge: 413,
    UriTooLong: 414,
    UnsupportedMediaType: 415,
    RangeNotSatisfiable: 416,
    ExpectationFailed: 417,
    ImATeapot: 418,
    MisdirectedRequest: 421,
    UnprocessableEntity: 422,
    UnprocessableContent: 422,
    Locked: 423,
    FailedDependency: 424,
    TooEarly: 425,
    UpgradeRequired: 426,
    PreconditionRequired: 428,
    TooManyRequests: 429,
    RequestHeaderFieldsTooLarge: 431,
    UnavailableForLegalReasons: 451,
    InternalServerError: 500,
    NotImplemented: 501,
    BadGateway: 502,
    ServiceUnavailable: 503,
    GatewayTimeout: 504,
    HttpVersionNotSupported: 505,
    VariantAlsoNegotiates: 506,
    InsufficientStorage: 507,
    LoopDetected: 508,
    NotExtended: 510,
    NetworkAuthenticationRequired: 511,
    WebServerReturnsAnUnknownError: 520,
    WebServerIsDown: 521,
    ConnectionTimedOut: 522,
    OriginIsUnreachable: 523,
    TimeoutOccurred: 524,
    SslHandshakeFailed: 525,
    InvalidSslCertificate: 526
};
Object.entries(Yn).forEach(([e, t]) => {
    void 0 === Yn[t] && (Yn[t] = e)
});
const Xn = function e(t) {
    const n = new Jn(t),
        o = U(Jn.prototype.request, n);
    return Fe.extend(o, Jn.prototype, n, {
        allOwnKeys: !0
    }), Fe.extend(o, n, null, {
        allOwnKeys: !0
    }), o.create = function(n) {
        return e(rn(t, n))
    }, o
}(Nt);
Xn.Axios = Jn, Xn.CanceledError = Rt, Xn.CancelToken = class e {
    constructor(e) {
        if ("function" != typeof e) throw new TypeError("executor must be a function.");
        let t;
        this.promise = new Promise(function(e) {
            t = e
        });
        const n = this;
        this.promise.then(e => {
            if (!n._listeners) return;
            let t = n._listeners.length;
            for (; t-- > 0;) n._listeners[t](e);
            n._listeners = null
        }), this.promise.then = e => {
            let t;
            const o = new Promise(e => {
                n.subscribe(e), t = e
            }).then(e);
            return o.cancel = function() {
                n.unsubscribe(t)
            }, o
        }, e(function(e, o, i) {
            n.reason || (n.reason = new Rt(e, o, i), t(n.reason))
        })
    }
    throwIfRequested() {
        if (this.reason) throw this.reason
    }
    subscribe(e) {
        this.reason ? e(this.reason) : this._listeners ? this._listeners.push(e) : this._listeners = [e]
    }
    unsubscribe(e) {
        if (!this._listeners) return;
        const t = this._listeners.indexOf(e); - 1 !== t && this._listeners.splice(t, 1)
    }
    toAbortSignal() {
        const e = new AbortController,
            t = t => {
                e.abort(t)
            };
        return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal
    }
    static source() {
        let t;
        return {
            token: new e(function(e) {
                t = e
            }),
            cancel: t
        }
    }
}, Xn.isCancel = Dt, Xn.VERSION = Tn, Xn.toFormData = rt, Xn.AxiosError = tt, Xn.Cancel = Xn.CanceledError, Xn.all = function(e) {
    return Promise.all(e)
}, Xn.spread = function(e) {
    return function(t) {
        return e.apply(null, t)
    }
}, Xn.isAxiosError = function(e) {
    return Fe.isObject(e) && !0 === e.isAxiosError
}, Xn.mergeConfig = rn, Xn.AxiosHeaders = Je, Xn.formToJSON = e => Ot(Fe.isHTMLForm(e) ? new FormData(e) : e), Xn.getAdapter = zn.getAdapter, Xn.HttpStatusCode = Yn, Xn.default = Xn;
const {
    Axios: Qn,
    AxiosError: eo,
    CanceledError: to,
    isCancel: no,
    CancelToken: oo,
    VERSION: io,
    all: ao,
    Cancel: ro,
    isAxiosError: so,
    spread: lo,
    toFormData: co,
    AxiosHeaders: po,
    HttpStatusCode: uo,
    formToJSON: fo,
    getAdapter: mo,
    mergeConfig: ho,
    create: go
} = Xn;
class vo {
    constructor(e) {
        p(this, "instance"), this.instance = Xn.create({
            baseURL: e
        }), this.setupInterceptors()
    }
    setupInterceptors() {
        this.instance.interceptors.request.use(e => (e.startTime = Date.now(), e), e => (this.logApiCall(e.config, e), Promise.reject(e))), this.instance.interceptors.response.use(e => (this.logApiCall(e.config, void 0, e), e), e => (this.logApiCall(e.config, e), Promise.reject(e)))
    }
    logApiCall(e, t, n) {
        var o, i, a, r;
        try {
            const s = (() => {
                    var e;
                    try {
                        const t = new URLSearchParams(window.location.search),
                            o = t.get("tenantId") || "",
                            i = t.get("botId") || "";
                        let a = "";
                        try {
                            const t = localStorage.getItem("convoDetails");
                            if (t) {
                                const n = JSON.parse(t);
                                i && (null == (e = n[i]) ? void 0 : e.sessionId) && (a = n[i].sessionId)
                            }
                        } catch (n) {}
                        return {
                            tenantId: o,
                            sessionId: a,
                            botId: i
                        }
                    } catch (t) {
                        return {
                            tenantId: "",
                            sessionId: "",
                            botId: ""
                        }
                    }
                })(),
                d = null == e ? void 0 : e.startTime,
                p = d ? Date.now() - d : 0,
                u = (null == e ? void 0 : e.data) && "string" == typeof e.data ? (() => {
                    try {
                        return JSON.parse(e.data)
                    } catch (t) {
                        return null
                    }
                })() : null == e ? void 0 : e.data;
            let f = c(l({}, s), {
                url: (null == e ? void 0 : e.url) || "unknown",
                method: (null == (o = null == e ? void 0 : e.method) ? void 0 : o.toUpperCase()) || "unknown",
                eventType: t ? "api_error" : "api_response",
                requestBodyLength: g(null == e ? void 0 : e.data),
                requestPayloadKeys: u && "object" == typeof u ? Object.keys(u) : []
            });
            if (n && (f = c(l({}, f), {
                    statusCode: n.status,
                    responseTime: p,
                    responseDataLength: g(n.data),
                    isSuccess: n.status >= 200 && n.status < 300
                })), t) {
                let e = t.message;
                if (null == (i = t.response) ? void 0 : i.data) {
                    const n = t.response.data;
                    e = n.message || n.error || t.message
                }
                f = c(l({}, f), {
                    statusCode: null == (a = t.response) ? void 0 : a.status,
                    responseTime: p,
                    errorMessage: e,
                    responseDataLength: g(null == (r = t.response) ? void 0 : r.data),
                    isSuccess: !1,
                    errorType: t.config ? "request_error" : "response_error"
                })
            }
            v("DEBUG_API_LOGGING"), n ? n.status >= 200 && n.status < 300 ? y("API Response Success", c(l({
                action: "API_CALL"
            }, f), {
                timestamp: (new Date).toISOString()
            })) : b("API Response Error", c(l({
                action: "API_CALL"
            }, f), {
                timestamp: (new Date).toISOString()
            })) : t && b("API Request Error", c(l({
                action: "API_CALL"
            }, f), {
                timestamp: (new Date).toISOString()
            })), v("DEBUG_API_LOGGING")
        } catch (s) {}
    }
    Responsify(e) {
        return e && e.status <= 204 && e.status >= 200 && e.data ? e.data : (e && e.status, {})
    }
}
let yo;
const bo = new Uint8Array(16);

function xo() {
    if (!yo && (yo = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !yo)) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    return yo(bo)
}
const wo = [];
for (let of = 0; of < 256; ++ of ) wo.push(( of +256).toString(16).slice(1));
const Co = {
    randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
};

function So(e, t, n) {
    if (Co.randomUUID && !e) return Co.randomUUID();
    const o = (e = e || {}).random || (e.rng || xo)();
    return o[6] = 15 & o[6] | 64, o[8] = 63 & o[8] | 128,
        function(e, t = 0) {
            return wo[e[t + 0]] + wo[e[t + 1]] + wo[e[t + 2]] + wo[e[t + 3]] + "-" + wo[e[t + 4]] + wo[e[t + 5]] + "-" + wo[e[t + 6]] + wo[e[t + 7]] + "-" + wo[e[t + 8]] + wo[e[t + 9]] + "-" + wo[e[t + 10]] + wo[e[t + 11]] + wo[e[t + 12]] + wo[e[t + 13]] + wo[e[t + 14]] + wo[e[t + 15]]
        }(o)
}
const _o = class e extends vo {
    constructor() {
        super(e.baseUrl)
    }
    setSessionId(e, t) {
        const n = V();
        try {
            e ? (n[t] && (n[t].sessionId = e), z(n)) : (n[t].sessionId && delete n[t].sessionId, z(n))
        } catch (o) {}
    }
    getSessionId(e) {
        try {
            const t = V();
            return t[e] && t[e].sessionId ? t[e].sessionId : void 0
        } catch (t) {}
    }
    setHandoverIsDone(e, t) {
        const n = V();
        n[e].isHandoverDone = t, z(n)
    }
    getHandoverIsDone(e) {
        try {
            const t = V();
            return !(!t[e] || !t[e].isHandoverDone) && t[e].isHandoverDone
        } catch (t) {
            return !1
        }
    }
    getAPIPrefix() {
        return e.baseUrl
    }
    checkLeadId(e) {
        const t = V();
        return !(!t[e] || !t[e].leadId)
    }
    getLeadId(e) {
        let t = "";
        const n = V();
        if (this.checkLeadId(e)) return n[e].leadId;
        t = So();
        try {
            n[e].leadId = t, z(n)
        } catch (o) {}
        return t
    }
    async getResponse(e) {
        return this.Responsify(await this.instance.post("botengine/getBotResponse", e, {
            headers: {
                "Content-Type": "application/json"
            }
        }))
    }
    async sendDeliveryStatus(e, t, n) {
        const o = {
            messageIds: e,
            tenantId: t,
            botId: n
        };
        return this.Responsify(await this.instance.post("handover/delivery/status", o, {
            headers: {
                "Content-Type": "application/json"
            }
        }))
    }
    async clearBotCache(e) {
        return this.Responsify(await this.instance.get(`botengine/del/key/${e}`))
    }
    async getBotConfig(e, t, n) {
        return this.Responsify(await this.instance.get(`botchannel/list/tenantId/${e}/channel/${t}/channelId/${n}`))
    }
    async getEmulatorLogs(e) {
        return this.Responsify(await this.instance.post("botengine/logs", e, {
            headers: {
                "Content-Type": "application/json"
            }
        }))
    }
    async submitAttachment(e, t) {
        const {
            tenantId: n,
            botId: o,
            channelId: i,
            channelName: a,
            provider: r,
            leadId: s,
            fileName: l
        } = e;
        return this.Responsify(await this.instance.post(`files/upload/attachment/tenantId/${n}/channelId/${i}/channelName/${a}/leadId/${s}/botId/${o}/provider/${r}/fileName/${encodeURIComponent(l)}`, t, {
            headers: {
                "content-type": "multipart/form-data"
            }
        }))
    }
    async getStatus(e) {
        return this.Responsify(await this.instance.post("csat/getStatus", e))
    }
    async updateStatus(e) {
        return this.Responsify(await this.instance.post("csat/updateStatus", e))
    }
};
p(_o, "baseUrl", v("API_PREFIX", ""));
let Eo = _o;
const Io = "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798051'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23006FD6'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23006FD6'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23006FD6'/%3e%3c/g%3e%3cpath%20id='Line%202571%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.43164%2018.9022C4.43164%2018.542%204.72363%2018.25%205.08381%2018.25H13.7795C14.1397%2018.25%2014.4316%2018.542%2014.4316%2018.9022C14.4316%2019.2624%2014.1397%2019.5543%2013.7795%2019.5543H5.08381C4.72363%2019.5543%204.43164%2019.2624%204.43164%2018.9022Z'%20fill='%23006FD6'/%3e%3cpath%20id='Line%202572%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.43164%2014.9022C4.43164%2014.542%204.72363%2014.25%205.08381%2014.25H13.7795C14.1397%2014.25%2014.4316%2014.542%2014.4316%2014.9022C14.4316%2015.2624%2014.1397%2015.5543%2013.7795%2015.5543H5.08381C4.72363%2015.5543%204.43164%2015.2624%204.43164%2014.9022Z'%20fill='%23006FD6'/%3e%3cpath%20id='Line%202573%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M4.43164%2010.9C4.43164%2010.541%204.72266%2010.25%205.08164%2010.25H9.41497C9.77396%2010.25%2010.065%2010.541%2010.065%2010.9C10.065%2011.259%209.77396%2011.55%209.41497%2011.55H5.08164C4.72266%2011.55%204.43164%2011.259%204.43164%2010.9Z'%20fill='%23006FD6'/%3e%3c/g%3e%3c/svg%3e",
    ko = "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23189F3F'/%3e%3cpath%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14.2046%2020C14.2046%2019.5858%2013.8688%2019.25%2013.4546%2019.25H8.45459C8.04038%2019.25%207.70459%2019.5858%207.70459%2020C7.70459%2020.4142%208.04038%2020.75%208.45459%2020.75H13.4546C13.8688%2020.75%2014.2046%2020.4142%2014.2046%2020Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14.2046%2016C14.2046%2015.5858%2013.8688%2015.25%2013.4546%2015.25H8.45459C8.04038%2015.25%207.70459%2015.5858%207.70459%2016C7.70459%2016.4142%208.04038%2016.75%208.45459%2016.75H13.4546C13.8688%2016.75%2014.2046%2016.4142%2014.2046%2016Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.20459%2016C6.20459%2015.5858%205.8688%2015.25%205.45459%2015.25H3.45459C3.04038%2015.25%202.70459%2015.5858%202.70459%2016C2.70459%2016.4142%203.04038%2016.75%203.45459%2016.75H5.45459C5.8688%2016.75%206.20459%2016.4142%206.20459%2016Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M14.2046%2012C14.2046%2011.5858%2013.8688%2011.25%2013.4546%2011.25H8.45459C8.04038%2011.25%207.70459%2011.5858%207.70459%2012C7.70459%2012.4142%208.04038%2012.75%208.45459%2012.75H13.4546C13.8688%2012.75%2014.2046%2012.4142%2014.2046%2012Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.20459%2012C6.20459%2011.5858%205.8688%2011.25%205.45459%2011.25H3.45459C3.04038%2011.25%202.70459%2011.5858%202.70459%2012C2.70459%2012.4142%203.04038%2012.75%203.45459%2012.75H5.45459C5.8688%2012.75%206.20459%2012.4142%206.20459%2012Z'%20fill='%23189F3F'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.20459%2020C6.20459%2019.5858%205.8688%2019.25%205.45459%2019.25H3.45459C3.04038%2019.25%202.70459%2019.5858%202.70459%2020C2.70459%2020.4142%203.04038%2020.75%203.45459%2020.75H5.45459C5.8688%2020.75%206.20459%2020.4142%206.20459%2020Z'%20fill='%23189F3F'/%3e%3c/svg%3e",
    Ao = "/images/PdfIcon-jTYSu-6C.svg",
    Oo = "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798045'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23BA4D30'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23BA4D30'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23BA4D30'/%3e%3c/g%3e%3cpath%20id='Subtract%20(Stroke)_2'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.88294%2013.5612C7.86628%2013.7285%207.09073%2014.6114%207.09073%2015.6755C7.09073%2016.859%208.05012%2017.8183%209.23359%2017.8183C10.2239%2017.8183%2011.0574%2017.1465%2011.303%2016.2339H9.33749C9.08645%2016.2339%208.88294%2016.0304%208.88294%2015.7794V13.5612ZM6.18164%2015.6755C6.18164%2013.9899%207.54804%2012.6235%209.23359%2012.6235C9.27434%2012.6235%209.31494%2012.6243%209.35535%2012.6259C9.59925%2012.6355%209.79203%2012.836%209.79203%2013.0801V15.3248H11.829C11.9526%2015.3248%2012.0709%2015.3752%2012.1566%2015.4643C12.2423%2015.5535%2012.288%2015.6737%2012.2831%2015.7972C12.2191%2017.4265%2010.8784%2018.7274%209.23359%2018.7274C7.54804%2018.7274%206.18164%2017.361%206.18164%2015.6755Z'%20fill='%23BA4D30'/%3e%3cpath%20id='Subtract%20(Stroke)_3'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11%2014.6733C10.7489%2014.6733%2010.5454%2014.4698%2010.5454%2014.2188L10.5454%2011.7273C10.5454%2011.6037%2010.5958%2011.4854%2010.6849%2011.3997C10.7741%2011.314%2010.8943%2011.2683%2011.0178%2011.2731C12.6067%2011.3356%2013.8831%2012.612%2013.9456%2014.2009C13.9505%2014.3245%2013.9048%2014.4447%2013.8191%2014.5338C13.7334%2014.623%2013.6151%2014.6733%2013.4914%2014.6733L11%2014.6733ZM11.4545%2013.7642L12.9655%2013.7642C12.7677%2013.0297%2012.1891%2012.451%2011.4545%2012.2533L11.4545%2013.7642Z'%20fill='%23BA4D30'/%3e%3c/g%3e%3c/svg%3e",
    To = "/images/avatar-Bux2_LsA.svg",
    jo = "data:image/svg+xml,%3csvg%20width='24'%20height='25'%20viewBox='0%200%2024%2025'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M19%206.49643L17.59%205.08643L12%2010.6764L6.41%205.08643L5%206.49643L10.59%2012.0864L5%2017.6764L6.41%2019.0864L12%2013.4964L17.59%2019.0864L19%2017.6764L13.41%2012.0864L19%206.49643Z'%20fill='%23DFE3E8'/%3e%3c/svg%3e",
    No = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M19%206.41L17.59%205L12%2010.59L6.41%205L5%206.41L10.59%2012L5%2017.59L6.41%2019L12%2013.41L17.59%2019L19%2017.59L13.41%2012L19%206.41Z'%20fill='%23DFE3E8'/%3e%3c/svg%3e",
    Lo = "FAQ",
    Do = 6e4,
    Ro = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
var Po = (e => (e[e.NEGATIVE = -1] = "NEGATIVE", e[e.NEUTRAL = 0] = "NEUTRAL", e[e.POSITIVE = 1] = "POSITIVE", e))(Po || {}),
    Fo = (e => (e.AI = "AI", e.LLM = "LLM", e))(Fo || {}),
    Mo = (e => (e.PROCESSING = "processing", e.SUBMITTED = "submitted", e.FAILED = "failed", e))(Mo || {});
const Bo = {
        calender: ["text/calendar"],
        powerpoint: ["application/vnd.openxmlformats-officedocument.presentationml.presentation", "application/vnd.ms-powerpoint.presentation.macroenabled.12", "application/vnd.ms-powerpoint", "ms-powerpoint", "vnd.openxmlformats-officedocument.presentationml.presentation", "vnd.ms-powerpoint.presentation.macroenabled.12", "vnd.ms-powerpoint"],
        zip: ["application/zip", "zip"],
        video: ["video/mp4", "mp4"],
        audio: ["audio/mpeg", "octet-stream"],
        excel: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-excel.sheet.macroenabled.12", "text/csv", "csv", "vnd.ms-excel.sheet.macroenabled.12", "vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
        document: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-word.document.macroenabled.12", "vnd.ms-word.document.macroenabled.12", "vnd.openxmlformats-officedocument.wordprocessingml.document", "application/msword", "msword"],
        pdf: ["application/pdf", "pdf"],
        image: ["image/jpeg", "image/gif", "image/png", "image/jpg", "jpg", "gif", "png", "jpeg"]
    },
    Vo = {
        LAST_RESPONSE: "LAST_RESPONSE",
        TRIGGER_NODE: "TRIGGER_NODE"
    },
    zo = (e, t) => {
        var n, o;
        const i = document.createElement("div");
        i.style.color = e, null == (n = document.body) || n.appendChild(i);
        const a = window.getComputedStyle(i).color;
        null == (o = document.body) || o.removeChild(i);
        const r = Uo(a);
        if (!r) return e;
        const {
            h: s,
            s: l,
            l: c
        } = r;
        return `hsl(${s}, ${l}%, ${Math.max(0,Math.min(100,c-t))}%)`
    },
    Uo = e => {
        const t = e.match(/\d+/g);
        if (t && 3 === t.length) {
            const e = function(e, t, n) {
                e /= 255, t /= 255, n /= 255;
                const o = Math.max(e, t, n),
                    i = Math.min(e, t, n);
                let a, r, s = (o + i) / 2;
                if (o === i) a = r = 0;
                else {
                    const l = o - i;
                    switch (r = s > .5 ? l / (2 - o - i) : l / (o + i), o) {
                        case e:
                            a = (t - n) / l + (t < n ? 6 : 0);
                            break;
                        case t:
                            a = (n - e) / l + 2;
                            break;
                        case n:
                            a = (e - t) / l + 4
                    }
                    a && (a /= 6)
                }
                a && (a = Math.round(360 * a));
                return r = Math.round(100 * r), s = Math.round(100 * s), {
                    h: a,
                    s: r,
                    l: s
                }
            }(parseInt(t[0], 10), parseInt(t[1], 10), parseInt(t[2], 10));
            return e
        }
        return null
    };
const Ho = () => {
        let e = [];
        return Object.values(Bo).forEach(t => e = [...e, ...t]), e
    },
    $o = e => {
        let t = "";
        return Object.keys(Bo).forEach(n => {
            Bo[n].includes(null == e ? void 0 : e.toLowerCase()) && (t = n)
        }), t
    },
    qo = e => {
        switch (e) {
            case "calender":
                return "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798046'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%2333868D'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%2333868D'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%2333868D'/%3e%3c/g%3e%3cg%20id='Group%20386797790'%3e%3cpath%20id='Rectangle%2045539%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.63614%2012.9086H6.27251C6.52354%2012.9086%206.72705%2012.7051%206.72705%2012.4541C6.72705%2012.203%206.52354%2011.9995%206.27251%2011.9995H5.54523C5.09336%2011.9995%204.72705%2012.3658%204.72705%2012.8177V18.6359C4.72705%2019.0877%205.09336%2019.4541%205.54523%2019.4541H13.5452C13.9971%2019.4541%2014.3634%2019.0877%2014.3634%2018.6359V12.8177C14.3634%2012.3658%2013.9971%2011.9995%2013.5452%2011.9995H12.818C12.5669%2011.9995%2012.3634%2012.203%2012.3634%2012.4541C12.3634%2012.7051%2012.5669%2012.9086%2012.818%2012.9086H13.4543V18.545H5.63614V12.9086ZM7.99978%2012.4541C7.99978%2012.203%208.20328%2011.9995%208.45432%2011.9995H10.6361C10.8872%2011.9995%2011.0907%2012.203%2011.0907%2012.4541C11.0907%2012.7051%2010.8872%2012.9086%2010.6361%2012.9086H8.45432C8.20328%2012.9086%207.99978%2012.7051%207.99978%2012.4541Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202575%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.90869%2014.6359C8.90869%2014.3849%208.70518%2014.1814%208.45415%2014.1814H6.9996C6.74856%2014.1814%206.54505%2014.3849%206.54505%2014.6359C6.54505%2014.887%206.74856%2015.0905%206.9996%2015.0905H8.45415C8.70518%2015.0905%208.90869%2014.887%208.90869%2014.6359Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202586%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.36324%2012.9084C7.1122%2012.9084%206.90869%2012.7049%206.90869%2012.4539V10.9994C6.90869%2010.7483%207.1122%2010.5448%207.36324%2010.5448C7.61428%2010.5448%207.81778%2010.7483%207.81778%2010.9994V12.4539C7.81778%2012.7049%207.61428%2012.9084%207.36324%2012.9084Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202587%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.727%2012.9084C11.476%2012.9084%2011.2725%2012.7049%2011.2725%2012.4539V10.9994C11.2725%2010.7483%2011.476%2010.5448%2011.727%2010.5448C11.978%2010.5448%2012.1816%2010.7483%2012.1816%2010.9994V12.4539C12.1816%2012.7049%2011.978%2012.9084%2011.727%2012.9084Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202584%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.90869%2016.8176C8.90869%2016.5665%208.70518%2016.363%208.45415%2016.363H6.9996C6.74856%2016.363%206.54505%2016.5665%206.54505%2016.8176C6.54505%2017.0686%206.74856%2017.2721%206.9996%2017.2721H8.45415C8.70518%2017.2721%208.90869%2017.0686%208.90869%2016.8176Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202583%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.5454%2014.6359C12.5454%2014.3849%2012.3419%2014.1814%2012.0909%2014.1814H10.6363C10.3853%2014.1814%2010.1818%2014.3849%2010.1818%2014.6359C10.1818%2014.887%2010.3853%2015.0905%2010.6363%2015.0905H12.0909C12.3419%2015.0905%2012.5454%2014.887%2012.5454%2014.6359Z'%20fill='%2333868D'/%3e%3cpath%20id='Line%202585%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.5454%2016.8176C12.5454%2016.5665%2012.3419%2016.363%2012.0909%2016.363H10.6363C10.3853%2016.363%2010.1818%2016.5665%2010.1818%2016.8176C10.1818%2017.0686%2010.3853%2017.2721%2010.6363%2017.2721H12.0909C12.3419%2017.2721%2012.5454%2017.0686%2012.5454%2016.8176Z'%20fill='%2333868D'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
            case "powerpoint":
                return Oo;
            case "zip":
                return "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798047'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23F5802A'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23F5802A'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23F5802A'/%3e%3c/g%3e%3cg%20id='Group%20386797782'%3e%3cpath%20id='Line%202583%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.78809%2011.9995C9.78809%2011.7484%209.58458%2011.5449%209.33354%2011.5449H8.84869C8.59765%2011.5449%208.39415%2011.7484%208.39415%2011.9995C8.39415%2012.2505%208.59765%2012.454%208.84869%2012.454H9.33354C9.58458%2012.454%209.78809%2012.2505%209.78809%2011.9995Z'%20fill='%23F5802A'/%3e%3cpath%20id='Line%202584%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.2427%2012.7268C11.2427%2012.4757%2011.0392%2012.2722%2010.7881%2012.2722H10.3033C10.0522%2012.2722%209.84874%2012.4757%209.84874%2012.7268C9.84874%2012.9778%2010.0522%2013.1813%2010.3033%2013.1813H10.7881C11.0392%2013.1813%2011.2427%2012.9778%2011.2427%2012.7268Z'%20fill='%23F5802A'/%3e%3cpath%20id='Line%202585%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.2427%2014.1814C11.2427%2013.9303%2011.0392%2013.7268%2010.7881%2013.7268H10.3033C10.0522%2013.7268%209.84874%2013.9303%209.84874%2014.1814C9.84874%2014.4324%2010.0522%2014.6359%2010.3033%2014.6359H10.7881C11.0392%2014.6359%2011.2427%2014.4324%2011.2427%2014.1814Z'%20fill='%23F5802A'/%3e%3cpath%20id='Line%202586%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.2427%2015.6359C11.2427%2015.3849%2011.0392%2015.1814%2010.7881%2015.1814H10.3033C10.0522%2015.1814%209.84874%2015.3849%209.84874%2015.6359C9.84874%2015.887%2010.0522%2016.0905%2010.3033%2016.0905H10.7881C11.0392%2016.0905%2011.2427%2015.887%2011.2427%2015.6359Z'%20fill='%23F5802A'/%3e%3cpath%20id='Line%202587%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.78809%2013.4541C9.78809%2013.203%209.58458%2012.9995%209.33354%2012.9995H8.84869C8.59765%2012.9995%208.39415%2013.203%208.39415%2013.4541C8.39415%2013.7051%208.59765%2013.9086%208.84869%2013.9086H9.33354C9.58458%2013.9086%209.78809%2013.7051%209.78809%2013.4541Z'%20fill='%23F5802A'/%3e%3cpath%20id='Line%202588%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.78809%2014.9086C9.78809%2014.6576%209.58458%2014.4541%209.33354%2014.4541H8.84869C8.59765%2014.4541%208.39415%2014.6576%208.39415%2014.9086C8.39415%2015.1597%208.59765%2015.3632%208.84869%2015.3632H9.33354C9.58458%2015.3632%209.78809%2015.1597%209.78809%2014.9086Z'%20fill='%23F5802A'/%3e%3cpath%20id='Rectangle%2045537'%20d='M8.36377%2016.7267C8.36377%2016.5258%208.52658%2016.363%208.72741%2016.363H10.9092C11.1101%2016.363%2011.2729%2016.5258%2011.2729%2016.7267V17.8176C11.2729%2018.2192%2010.9472%2018.5449%2010.5456%2018.5449H9.09104C8.68938%2018.5449%208.36377%2018.2192%208.36377%2017.8176V16.7267Z'%20fill='%23F5802A'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
            case "video":
                return "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23006FD6'/%3e%3cpath%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23006FD6'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23006FD6'/%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.43164%2017.5956C11.1289%2017.5956%2012.5048%2016.2197%2012.5048%2014.5225C12.5048%2012.8252%2011.1289%2011.4493%209.43164%2011.4493C7.73437%2011.4493%206.35847%2012.8252%206.35847%2014.5225C6.35847%2016.2197%207.73437%2017.5956%209.43164%2017.5956ZM9.43164%2018.4995C11.6281%2018.4995%2013.4087%2016.7189%2013.4087%2014.5225C13.4087%2012.326%2011.6281%2010.5454%209.43164%2010.5454C7.23518%2010.5454%205.45459%2012.326%205.45459%2014.5225C5.45459%2016.7189%207.23518%2018.4995%209.43164%2018.4995Z'%20fill='%23006FD6'/%3e%3cpath%20d='M10.914%2014.3344C11.0586%2014.4179%2011.0586%2014.6267%2010.914%2014.7102L8.85316%2015.9C8.70854%2015.9835%208.52777%2015.8791%208.52777%2015.7121L8.52777%2013.3325C8.52777%2013.1655%208.70854%2013.0611%208.85316%2013.1446L10.914%2014.3344Z'%20fill='%23006FD6'/%3e%3c/svg%3e";
            case "audio":
                return "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798049'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23F5802A'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23F5802A'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23F5802A'/%3e%3c/g%3e%3cg%20id='Group%20386797774'%3e%3cpath%20id='Vector%2040%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M9.36341%2012.3704L7.75773%2013.976C7.64521%2014.0886%207.4926%2014.1518%207.33347%2014.1518H6.63614V15.6669H7.33347C7.4926%2015.6669%207.64521%2015.7301%207.75773%2015.8427L9.36341%2017.4484V12.3704ZM9.24824%2011.1999C9.62622%2010.8219%2010.2725%2011.0896%2010.2725%2011.6242V18.1946C10.2725%2018.7291%209.62622%2018.9968%209.24824%2018.6188L7.20544%2016.576H6.32705C5.99568%2016.576%205.72705%2016.3074%205.72705%2015.976V13.8427C5.72705%2013.5113%205.99568%2013.2427%206.32705%2013.2427H7.20544L9.24824%2011.1999Z'%20fill='%23F5802A'/%3e%3cpath%20id='Vector%2041%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M10.951%2013.4969C11.1285%2013.3194%2011.4163%2013.3194%2011.5938%2013.4969C11.8271%2013.7302%2012.1025%2014.1402%2012.1847%2014.6453C12.2715%2015.1785%2012.1349%2015.7804%2011.5938%2016.3215C11.4163%2016.4991%2011.1285%2016.4991%2010.951%2016.3215C10.7735%2016.144%2010.7735%2015.8562%2010.951%2015.6787C11.2826%2015.3471%2011.3279%2015.0399%2011.2874%2014.7913C11.2424%2014.5146%2011.0814%2014.2701%2010.951%2014.1397C10.7735%2013.9622%2010.7735%2013.6744%2010.951%2013.4969Z'%20fill='%23F5802A'/%3e%3cpath%20id='Vector%2042%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12.4532%2012.3647C12.6536%2012.2135%2012.9386%2012.2533%2013.0899%2012.4537C13.7007%2013.2632%2014.5806%2015.3895%2013.0899%2017.365C12.9386%2017.5653%2012.6536%2017.6052%2012.4532%2017.454C12.2528%2017.3028%2012.213%2017.0177%2012.3642%2016.8174C13.5078%2015.3019%2012.851%2013.6464%2012.3642%2013.0013C12.213%2012.8009%2012.2528%2012.5159%2012.4532%2012.3647Z'%20fill='%23F5802A'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
            case "excel":
                return ko;
            case "document":
                return Io;
            case "pdf":
                return Ao;
            case "image":
                return "data:image/svg+xml,%3csvg%20width='20'%20height='24'%20viewBox='0%200%2020%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='Group%20386798053'%3e%3cg%20id='PDF'%3e%3cpath%20id='Subtract'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M2.18173%201.09082C1.57924%201.09082%201.09082%201.57924%201.09082%202.18173V21.8181C1.09082%2022.4206%201.57924%2022.909%202.18173%2022.909H17.4545C18.0569%2022.909%2018.5454%2022.4206%2018.5454%2021.8181V7.63628L15.2726%204.36355L11.9999%201.09082H2.18173Z'%20fill='white'/%3e%3cpath%20id='Subtract%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M19.6364%207.18449V21.8182C19.6364%2023.0232%2018.6595%2024%2017.4545%2024H2.18182C0.976833%2024%200%2023.0232%200%2021.8182V2.18182C0%200.976834%200.976833%200%202.18182%200H12.4519L19.6364%207.18449ZM12%201.09091L18.5455%207.63636V21.8182C18.5455%2022.4207%2018.057%2022.9091%2017.4545%2022.9091H2.18182C1.57933%2022.9091%201.09091%2022.4207%201.09091%2021.8182V2.18182C1.09091%201.57933%201.57933%201.09091%202.18182%201.09091H12Z'%20fill='%23116FD6'/%3e%3cpath%20id='Rectangle%2045509'%20d='M12%201.09082L15.2727%204.36355L18.5455%207.63628H13.0909C12.4884%207.63628%2012%207.14786%2012%206.54537V1.09082Z'%20fill='%23116FD6'/%3e%3cpath%20id='Rectangle%2045509%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M12%201.09082V6.54537C12%207.14786%2012.4884%207.63628%2013.0909%207.63628H18.5455L12%201.09082ZM12.7273%202.84661V6.54537C12.7273%206.7462%2012.8901%206.909%2013.0909%206.909H16.7897L12.7273%202.84661Z'%20fill='%23116FD6'/%3e%3c/g%3e%3cg%20id='Group%20386797783'%3e%3cpath%20id='Vector%2043%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.06603%2014.5156L5.62737%2016.3139C5.47055%2016.51%205.18451%2016.5418%204.98848%2016.3849C4.79245%2016.2281%204.76067%2015.9421%204.91749%2015.746L6.37204%2013.9279C6.38252%2013.9148%206.39371%2013.9023%206.40557%2013.8904C6.41195%2013.884%206.41862%2013.8773%206.42557%2013.8703C6.59662%2013.6987%206.94095%2013.3533%207.37484%2013.2293C7.6229%2013.1585%207.90545%2013.1566%208.19247%2013.2862C8.47015%2013.4116%208.71133%2013.6416%208.92336%2013.9597L8.92337%2013.9597C9.50797%2014.8366%2011.2316%2017.5127%2011.8397%2018.4857C11.9728%2018.6986%2011.908%2018.979%2011.6952%2019.112C11.4823%2019.2451%2011.2018%2019.1804%2011.0688%2018.9675C10.4648%2018.0011%208.746%2015.3325%208.16696%2014.464M7.06603%2014.5156C7.26005%2014.3225%207.44517%2014.1547%207.62457%2014.1034C7.69469%2014.0834%207.75305%2014.0853%207.81831%2014.1147C7.8929%2014.1484%208.01536%2014.2366%208.16696%2014.464'%20fill='%23006FD6'/%3e%3cpath%20id='Vector%2044%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M11.7798%2015.7707C11.9514%2015.5995%2012.0755%2015.4984%2012.1699%2015.444C12.2544%2015.3952%2012.2845%2015.4012%2012.2882%2015.402C12.2883%2015.402%2012.2884%2015.402%2012.2885%2015.402C12.2999%2015.4039%2012.3562%2015.4175%2012.4687%2015.5256C12.5812%2015.6339%2012.7189%2015.8066%2012.8941%2016.0694C13.1379%2016.435%2013.6074%2017.1402%2013.9567%2017.8387C14.0689%2018.0632%2014.342%2018.1542%2014.5665%2018.0419C14.7911%2017.9297%2014.8821%2017.6566%2014.7698%2017.4321C14.3935%2016.6795%2013.8962%2015.9335%2013.6539%2015.5701L13.6505%2015.5651C13.4621%2015.2825%2013.2816%2015.0462%2013.0987%2014.8703C12.9157%2014.6944%2012.6993%2014.5489%2012.438%2014.5053C12.1674%2014.4602%2011.9239%2014.5364%2011.7157%2014.6565C11.5154%2014.772%2011.3226%2014.9424%2011.1328%2015.1321L11.1241%2015.141L10.0332%2016.2931C9.86058%2016.4754%209.86842%2016.7631%2010.0507%2016.9357C10.233%2017.1083%2010.5207%2017.1005%2010.6933%2016.9182L11.7798%2015.7707Z'%20fill='%23006FD6'/%3e%3cpath%20id='Rectangle%2045535%20(Stroke)'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M5.99978%2010.5449H13.6361C14.339%2010.5449%2014.9089%2011.1147%2014.9089%2011.8176V17.9995C14.9089%2018.7024%2014.339%2019.2722%2013.6361%2019.2722H5.99978C5.29687%2019.2722%204.72705%2018.7024%204.72705%2017.9995V11.8176C4.72705%2011.1147%205.29687%2010.5449%205.99978%2010.5449ZM5.99978%2011.454C5.79895%2011.454%205.63614%2011.6168%205.63614%2011.8176V17.9995C5.63614%2018.2003%205.79895%2018.3631%205.99978%2018.3631H13.6361C13.837%2018.3631%2013.9998%2018.2003%2013.9998%2017.9995V11.8176C13.9998%2011.6168%2013.837%2011.454%2013.6361%2011.454H5.99978Z'%20fill='%23006FD6'/%3e%3cpath%20id='Ellipse%201051'%20d='M12.1818%2013.2721C12.1818%2013.8746%2011.6934%2014.363%2011.0909%2014.363C10.4884%2014.363%2010%2013.8746%2010%2013.2721C10%2012.6696%2010.4884%2012.1812%2011.0909%2012.1812C11.6934%2012.1812%2012.1818%2012.6696%2012.1818%2013.2721Z'%20fill='%23006FD6'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e"
        }
    };

function Ko(e) {
    const t = new Date(e),
        n = t.getHours(),
        o = t.getMinutes();
    return `${n%12==0?12:n%12}:${o<10?"0":""}${o} ${n>=12?"pm":"am"}, ${Ro[t.getMonth()]} ${t.getDate()}`
}
const Wo = e => Math.floor((new Date).getTime() - e);

function Zo(e, t) {
    if (e === t) return !0;
    if ("object" != typeof e || null === e || "object" != typeof t || null === t) return !1;
    const n = Object.keys(e),
        o = Object.keys(t);
    if (n.length !== o.length) return !1;
    for (const i of n)
        if (!o.includes(i) || !Zo(e[i], t[i])) return !1;
    return !0
}

function Go(e) {
    return e.replace(/([!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~])/g, "\\$&").replace(/^(\d)/, "\\3$1 ")
}
const Jo = async e => {
        for (; null === document.querySelector(e);) await new Promise(e => requestAnimationFrame(e));
        return document.querySelector(e)
    },
    Yo = "http://localhost".replace(/\/+$/, "");
class Xo {
    constructor(e, t = Yo, n = Xn) {
        var o;
        p(this, "configuration"), this.basePath = t, this.axios = n, e && (this.configuration = e, this.basePath = null != (o = e.basePath) ? o : t)
    }
}
class Qo extends Error {
    constructor(e, t) {
        super(t), this.field = e, this.name = "RequiredError"
    }
}
const ei = {},
    ti = "https://example.com",
    ni = function(e, t, n) {
        if (null == n) throw new Qo(t, `Required parameter ${t} was null or undefined when calling ${e}.`)
    };

function oi(e, t, n = "") {
    null != t && ("object" == typeof t ? Array.isArray(t) ? t.forEach(t => oi(e, t, n)) : Object.keys(t).forEach(o => oi(e, t[o], `${n}${""!==n?".":""}${o}`)) : e.has(n) ? e.append(n, t) : e.set(n, t))
}
const ii = function(e, ...t) {
        const n = new URLSearchParams(e.search);
        oi(n, t), e.search = n.toString()
    },
    ai = function(e) {
        return e.pathname + e.search + e.hash
    },
    ri = function(e, t, n, o) {
        return (i = t, a = n) => {
            var r;
            const s = c(l({}, e.options), {
                url: (i.defaults.baseURL ? "" : null != (r = null == o ? void 0 : o.basePath) ? r : a) + e.url
            });
            return i.request(s)
        }
    },
    si = function(e) {
        const t = function(e) {
            return {
                getBotConfig: async (t, n, o = {}) => {
                    ni("getBotConfig", "tenantId", t), ni("getBotConfig", "botId", n);
                    const i = "/botconfig/v2/list/tenantId/{tenant_id}/botId/{bot_id}".replace("{tenant_id}", encodeURIComponent(String(t))).replace("{bot_id}", encodeURIComponent(String(n))),
                        a = new URL(i, ti);
                    let r;
                    e && (r = e.baseOptions);
                    const s = l(l({
                        method: "GET"
                    }, r), o);
                    ii(a, {});
                    let c = r && r.headers ? r.headers : {};
                    return s.headers = l(l(l({}, {}), c), o.headers), {
                        url: ai(a),
                        options: s
                    }
                }
            }
        }(e);
        return {
            async getBotConfig(n, o, i) {
                var a, r, s;
                const l = await t.getBotConfig(n, o, i),
                    c = null != (a = null == e ? void 0 : e.serverIndex) ? a : 0,
                    d = null == (s = null == (r = ei["BotConfigApi.getBotConfig"]) ? void 0 : r[c]) ? void 0 : s.url;
                return (t, n) => ri(l, Xn, Yo, e)(t, d || n)
            }
        }
    };
class li extends Xo {
    getBotConfig(e, t, n) {
        return si(this.configuration).getBotConfig(e, t, n).then(e => e(this.axios, this.basePath))
    }
}
const ci = function(e) {
    return {
        generateSurveyLink: async (t, n = {}) => {
            const o = new URL("/csat/generateSurveyLink", ti);
            let i;
            e && (i = e.baseOptions);
            const a = l(l({
                    method: "POST"
                }, i), n),
                r = {};
            r["Content-Type"] = "application/json", ii(o, {});
            let s = i && i.headers ? i.headers : {};
            return a.headers = l(l(l({}, r), s), n.headers), a.data = function(e, t, n) {
                const o = "string" != typeof e;
                return (o && n && n.isJsonMime ? n.isJsonMime(t.headers["Content-Type"]) : o) ? JSON.stringify(void 0 !== e ? e : {}) : e || ""
            }(t, a, e), {
                url: ai(o),
                options: a
            }
        }
    }
};
class di extends Xo {
    generateSurveyLink(e, t) {
        return function(e) {
            const t = ci(e);
            return {
                async generateSurveyLink(n, o) {
                    var i, a, r;
                    const s = await t.generateSurveyLink(n, o),
                        l = null != (i = null == e ? void 0 : e.serverIndex) ? i : 0,
                        c = null == (r = null == (a = ei["CsatApi.generateSurveyLink"]) ? void 0 : a[l]) ? void 0 : r.url;
                    return (t, n) => ri(s, Xn, Yo, e)(t, c || n)
                }
            }
        }(this.configuration).generateSurveyLink(e, t).then(e => e(this.axios, this.basePath))
    }
}
class pi {
    constructor(e = {}) {
        p(this, "apiKey"), p(this, "username"), p(this, "password"), p(this, "accessToken"), p(this, "basePath"), p(this, "serverIndex"), p(this, "baseOptions"), p(this, "formDataCtor"), this.apiKey = e.apiKey, this.username = e.username, this.password = e.password, this.accessToken = e.accessToken, this.basePath = e.basePath, this.serverIndex = e.serverIndex, this.baseOptions = e.baseOptions, this.formDataCtor = e.formDataCtor
    }
    isJsonMime(e) {
        const t = new RegExp("^(application/json|[^;/ \t]+/[^;/ \t]+[+]json)[ \t]*(;.*)?$", "i");
        return null !== e && (t.test(e) || "application/json-patch+json" === e.toLowerCase())
    }
}
class ui {
    constructor(e, t) {
        p(this, "instance"), this.instance = Xn.create({
            baseURL: e,
            headers: l({
                "Content-Type": "application/json",
                timeout: 3e4
            }, t)
        }), this.setupInterceptors()
    }
    setupInterceptors() {
        this.instance.interceptors.request.use(e => (e.startTime = Date.now(), e), e => (this.logApiCall(e.config, e), Promise.reject(e))), this.instance.interceptors.response.use(e => (this.logApiCall(e.config, void 0, e), e), e => (this.logApiCall(e.config, e), Promise.reject(e)))
    }
    logApiCall(e, t, n) {
        var o, i, a, r;
        try {
            const s = (() => {
                    var e;
                    try {
                        const t = new URLSearchParams(window.location.search),
                            o = t.get("tenantId") || "",
                            i = t.get("botId") || "";
                        let a = "";
                        try {
                            const t = localStorage.getItem("convoDetails");
                            if (t) {
                                const n = JSON.parse(t);
                                i && (null == (e = n[i]) ? void 0 : e.sessionId) && (a = n[i].sessionId)
                            }
                        } catch (n) {}
                        return {
                            tenantId: o,
                            sessionId: a,
                            botId: i
                        }
                    } catch (t) {
                        return {
                            tenantId: "",
                            sessionId: "",
                            botId: ""
                        }
                    }
                })(),
                d = null == e ? void 0 : e.startTime,
                p = d ? Date.now() - d : 0,
                u = (null == e ? void 0 : e.data) && "string" == typeof e.data ? (() => {
                    try {
                        return JSON.parse(e.data)
                    } catch (t) {
                        return null
                    }
                })() : null == e ? void 0 : e.data,
                f = u && "object" == typeof u ? Object.keys(u) : [],
                m = c(l({}, s), {
                    url: (null == e ? void 0 : e.url) || "unknown",
                    method: (null == (o = null == e ? void 0 : e.method) ? void 0 : o.toUpperCase()) || "unknown",
                    eventType: t ? "api_error" : "api_response"
                });
            if (n) {
                const t = n.status >= 200 && n.status < 300,
                    o = {
                        action: "API_CALL",
                        tenantId: m.tenantId,
                        botId: m.botId,
                        sessionId: m.sessionId,
                        url: m.url,
                        method: m.method,
                        eventType: m.eventType,
                        statusCode: n.status,
                        responseTime: p,
                        isSuccess: t,
                        requestBodyLength: g(null == e ? void 0 : e.data),
                        requestPayloadKeys: f,
                        responseDataLength: g(n.data),
                        timestamp: (new Date).toISOString()
                    };
                t ? y("API Response Success", o) : b("API Response Error", o)
            }
            if (t) {
                let n = t.message;
                if (null == (i = t.response) ? void 0 : i.data) {
                    const e = t.response.data;
                    n = e.message || e.error || t.message
                }
                b("API Request Error", {
                    action: "API_CALL",
                    tenantId: m.tenantId,
                    botId: m.botId,
                    sessionId: m.sessionId,
                    url: m.url,
                    method: m.method,
                    eventType: m.eventType,
                    statusCode: null == (a = t.response) ? void 0 : a.status,
                    responseTime: p,
                    errorMessage: n,
                    isSuccess: !1,
                    errorType: t.config ? "request_error" : "response_error",
                    requestBodyLength: g(null == e ? void 0 : e.data),
                    requestPayloadKeys: f,
                    responseDataLength: g(null == (r = t.response) ? void 0 : r.data),
                    timestamp: (new Date).toISOString()
                })
            }
        } catch (s) {}
    }
    getAxiosInstance() {
        return this.instance
    }
}
const fi = async () => {
        const e = {
                headers: {
                    "Content-Type": "application/json"
                },
                timeout: 3e4
            },
            t = v("API_PREFIX", "").slice(0, -1),
            n = new ui(t, e.headers),
            o = new pi({
                basePath: t,
                baseOptions: c(l({}, e), {
                    axios: n.getAxiosInstance()
                })
            });
        return {
            botConfigApi: new li(o),
            csatApi: new di(o),
            enhancedAPIService: n
        }
    },
    mi = class e extends vo {
        constructor() {
            super(e.baseUrl)
        }
        async getChatHistory(e, t, n, o, i) {
            return this.Responsify(await this.instance.get(`analytics/lead/message/sequence?leadId=${e}&botId=${t}&tenantId=${n}&page=${o}&size=${i}`))
        }
        async updateFeedback(e) {
            return this.Responsify(await this.instance.post("cai/response/feedback/update", e, {
                headers: {
                    "Content-Type": "application/json"
                }
            }))
        }
        async getSessionMessageSequence(e, t) {
            return this.Responsify(await this.instance.get(`analytics/sessions/message/sequence?sessionIds=${e}&tenantId=${t}`))
        }
    };
p(mi, "baseUrl", v("ANALYTICS_PREFIX", ""));
let hi = mi;
const gi = class e extends vo {
    constructor() {
        super(e.baseUrl)
    }
    async getLiveChatStatus(e) {
        const {
            botId: t,
            tenantId: n,
            sessionId: o
        } = e;
        return (await this.instance.get(`/session/live-chat/status?botId=${t}&tenantId=${n}&sessionId=${o}`)).data
    }
};
p(gi, "baseUrl", v("API_PREFIX", ""));
let vi = gi;
const yi = e => {
        var t;
        let n = "Unknown error",
            o = {};
        try {
            e instanceof Error ? (n = e.message, o = {
                name: e.name,
                message: e.message,
                stack: null == (t = e.stack) ? void 0 : t.substring(0, 500)
            }) : e && "object" == typeof e ? (o = {}, Object.getOwnPropertyNames(e).forEach(t => {
                try {
                    const n = e[t];
                    null != n && (o[t] = "object" == typeof n ? JSON.stringify(n) : String(n))
                } catch (n) {
                    o[t] = "[Unable to serialize]"
                }
            }), n = o.message || o.type || o.toString || "Object error") : n = String(e)
        } catch (i) {
            n = "Error serialization failed", o = {
                serializationError: String(i)
            }
        }
        return {
            errorInfo: n,
            errorDetails: o
        }
    },
    bi = class e {
        constructor() {
            p(this, "connections", new Map)
        }
        static getInstance() {
            return e.instance || (e.instance = new e), e.instance
        }
        generateKey(e, t) {
            return `${e}:${t}`
        }
        getReadyStateText(e) {
            switch (e) {
                case EventSource.CONNECTING:
                    return "CONNECTING";
                case EventSource.OPEN:
                    return "OPEN";
                case EventSource.CLOSED:
                    return "CLOSED";
                default:
                    return `UNKNOWN(${e})`
            }
        }
        logSSEEvent(e, t) {
            try {
                const n = e.includes("error") || e.includes("failed"),
                    o = `SSE Event: ${e}`;
                n ? b(o, l({
                    action: "SSE_EVENT",
                    eventType: e,
                    timestamp: (new Date).toISOString()
                }, t)) : y(o, l({
                    action: "SSE_EVENT",
                    eventType: e,
                    timestamp: (new Date).toISOString()
                }, t))
            } catch (n) {}
        }
        registerConnection(e, t, n) {
            const o = this.generateKey(e, t);
            if (!this.connections.has(o)) {
                const i = new EventSource(n);
                this.logSSEEvent("connection_created", {
                    namespace: e,
                    key: t,
                    url: n,
                    connectionKey: o
                }), i.onopen = () => {
                    this.logSSEEvent("connection_opened", {
                        namespace: e,
                        key: t,
                        url: n,
                        connectionKey: o
                    })
                }, i.onerror = a => {
                    const r = Date.now();
                    let {
                        errorInfo: s,
                        errorDetails: d
                    } = yi(a);
                    a instanceof ErrorEvent && (s = a.message || "ErrorEvent occurred", d = c(l({}, d), {
                        type: a.type,
                        filename: a.filename,
                        lineno: a.lineno,
                        colno: a.colno
                    })), this.logSSEEvent("connection_error", {
                        namespace: e,
                        key: t,
                        url: n,
                        connectionKey: o,
                        error: s,
                        errorDetails: d,
                        errorType: "sse_connection_error",
                        readyState: i.readyState,
                        readyStateText: this.getReadyStateText(i.readyState),
                        timestamp: r
                    }), i.readyState === EventSource.CLOSED ? this.logSSEEvent("connection_permanently_closed", {
                        namespace: e,
                        key: t,
                        connectionKey: o,
                        timestamp: r,
                        url: n
                    }) : i.readyState === EventSource.CONNECTING && this.logSSEEvent("connection_reconnecting", {
                        namespace: e,
                        key: t,
                        connectionKey: o,
                        timestamp: r,
                        url: n
                    })
                }, i.onmessage = a => {
                    this.logSSEEvent("connection_message", {
                        namespace: e,
                        key: t,
                        url: n,
                        connectionKey: o,
                        data: a.data,
                        lastEventId: a.lastEventId,
                        timestamp: Date.now(),
                        readyState: i.readyState
                    })
                }, this.connections.set(o, {
                    eventSource: i,
                    handlers: new Map,
                    url: n,
                    namespace: e,
                    key: t
                })
            }
            return this.connections.get(o).eventSource
        }
        handleConnectionEvents(e, t, n) {
            const o = e.handlers.get(t);
            o ? (this.logSSEEvent("event_handled", {
                namespace: e.namespace,
                key: e.key,
                eventName: t,
                handlerCount: o.length,
                data: n.data
            }), o.forEach((o, i) => {
                var a;
                try {
                    o(n)
                } catch (r) {
                    const {
                        errorInfo: o,
                        errorDetails: s
                    } = yi(r);
                    this.logSSEEvent("handler_execution_error", {
                        namespace: e.namespace,
                        key: e.key,
                        eventName: t,
                        handlerIndex: i,
                        error: o,
                        errorDetails: s,
                        errorType: "handler_execution_error",
                        data: (null == (a = n.data) ? void 0 : a.substring) ? n.data.substring(0, 200) : n.data
                    })
                }
            })) : this.logSSEEvent("handler_error", {
                namespace: e.namespace,
                key: e.key,
                eventName: t,
                error: `No handlers found for event ${t}`,
                errorType: "missing_handlers"
            })
        }
        addEventListener(e, t, n, o) {
            const i = this.generateKey(e, t),
                a = this.connections.get(i);
            if (!a) throw this.logSSEEvent("event_listener_error", {
                namespace: e,
                key: t,
                eventName: n,
                error: `No SSE connection found for ${i}`,
                errorType: "missing_connection"
            }), new Error(`No SSE connection found for ${i}`);
            this.logSSEEvent("event_listener_added", {
                namespace: e,
                key: t,
                eventName: n,
                connectionKey: i
            }), a.handlers.has(n) || (a.handlers.set(n, []), a.eventSource.addEventListener(n, e => this.handleConnectionEvents(a, n, e)));
            a.handlers.get(n).push(o)
        }
        removeEventListener(e, t, n, o) {
            const i = this.generateKey(e, t),
                a = this.connections.get(i);
            if (!a) return void this.logSSEEvent("event_listener_removal_error", {
                namespace: e,
                key: t,
                eventName: n,
                error: `No SSE connection found for ${i}`,
                errorType: "missing_connection"
            });
            const r = a.handlers.get(n);
            if (!r) return void this.logSSEEvent("event_listener_removal_error", {
                namespace: e,
                key: t,
                eventName: n,
                error: `No event handlers found for ${n}`,
                errorType: "missing_event"
            });
            const s = r.indexOf(o);
            s > -1 && (r.splice(s, 1), this.logSSEEvent("event_listener_removed", {
                namespace: e,
                key: t,
                eventName: n,
                connectionKey: i,
                remainingHandlers: r.length
            })), 0 === r.length && (a.handlers.delete(n), a.eventSource.removeEventListener(n, e => this.handleConnectionEvents(a, n, e)), this.logSSEEvent("event_cleanup", {
                namespace: e,
                key: t,
                eventName: n,
                connectionKey: i
            }))
        }
        closeConnection(e, t) {
            const n = this.generateKey(e, t),
                o = this.connections.get(n);
            o && (this.logSSEEvent("connection_closed", {
                namespace: e,
                key: t,
                url: o.url,
                connectionKey: n
            }), o.handlers.forEach((e, t) => {
                o.eventSource.removeEventListener(t, e => this.handleConnectionEvents(o, t, e))
            }), o.eventSource.close(), this.connections.delete(n))
        }
        closeAllConnections(e) {
            this.logSSEEvent("connections_bulk_closed", {
                namespace: e,
                totalConnections: this.connections.size,
                connectionKeys: Array.from(this.connections.keys())
            }), this.connections.forEach((t, n) => {
                const [o, i] = n.split(":");
                e && e !== o || this.closeConnection(o, i)
            }), this.connections.clear()
        }
        getConnectionHealth(e, t) {
            const n = this.generateKey(e, t),
                o = this.connections.get(n);
            if (!o) return {
                exists: !1,
                isHealthy: !1
            };
            const i = o.eventSource.readyState,
                a = i === EventSource.OPEN;
            return {
                exists: !0,
                readyState: i,
                url: o.url,
                isHealthy: a
            }
        }
        forceReconnection(e, t) {
            const n = this.generateKey(e, t),
                o = this.connections.get(n);
            if (!o) return void this.logSSEEvent("force_reconnection_failed", {
                namespace: e,
                key: t,
                error: "Connection not found",
                errorType: "missing_connection"
            });
            this.logSSEEvent("force_reconnection_initiated", {
                namespace: e,
                key: t,
                connectionKey: n,
                originalReadyState: o.eventSource.readyState
            });
            const i = new Map(o.handlers),
                a = o.url;
            this.closeConnection(e, t), this.registerConnection(e, t, a), i.forEach((n, o) => {
                n.forEach(n => {
                    this.addEventListener(e, t, o, n)
                })
            })
        }
    };
p(bi, "instance");
let xi = bi;
const wi = (e, t) => {
        if (window.parent !== window && ("messageReceived" !== e || !Array.isArray(t.messages) || 0 !== t.messages.length)) try {
            window.parent.postMessage({
                appType: "LsqConverseBot",
                eventType: e,
                message: JSON.parse(JSON.stringify(t))
            }, "*")
        } catch (n) {}
    },
    Ci = class e {
        constructor() {
            p(this, "timeouts"), this.timeouts = new Map
        }
        static getInstance() {
            return e.instance || (e.instance = new e), e.instance
        }
        setTimeout(e, t, n) {
            this.clearTimeout(e);
            const o = setTimeout(() => {
                t(), this.timeouts.delete(e)
            }, n);
            this.timeouts.set(e, {
                id: o,
                type: "timeout"
            })
        }
        setInterval(e, t, n) {
            this.clearTimeout(e);
            const o = setInterval(t, n);
            this.timeouts.set(e, {
                id: o,
                type: "interval"
            })
        }
        clearTimeout(e) {
            const t = this.timeouts.get(e);
            t && ("timeout" === t.type ? clearTimeout(t.id) : clearInterval(t.id), this.timeouts.delete(e))
        }
        clearAll() {
            this.timeouts.forEach((e, t) => {
                this.clearTimeout(t)
            }), this.timeouts.clear()
        }
        hasTimeout(e) {
            return this.timeouts.has(e)
        }
    };
p(Ci, "instance");
let Si = Ci;
const _i = ({
        isOpen: e,
        onClose: t,
        children: n,
        overlayClassName: o = "",
        drawerClassName: i = "",
        closeOnClickOutside: a = !0,
        closeOnEsc: r = !0,
        testId: s = "chat-drawer",
        showOverlay: l = !0,
        position: c = "bottom"
    }) => {
        const d = x.useRef(null);
        x.useEffect(() => {
            const n = e => {
                r && "Escape" === e.key && (y("Button Click: chat_drawer_esc_close", {
                    buttonString: "chat_drawer_esc_close",
                    action: "BTN_CLICK",
                    testId: s,
                    position: c,
                    closeOnEsc: r,
                    closeOnClickOutside: a,
                    showOverlay: l
                }), t())
            };
            return e && (document.addEventListener("keydown", n), document.body && (document.body.style.overflow = "hidden")), () => {
                document.removeEventListener("keydown", n), document.body && (document.body.style.overflow = "unset")
            }
        }, [e, r, t, s, c, a, l]);
        if (!e) return null;
        return w.jsxs("div", {
            className: "absolute inset-0 z-40",
            onClick: e => {
                a && e.target === e.currentTarget && (y("Button Click: chat_drawer_overlay_close", {
                    buttonString: "chat_drawer_overlay_close",
                    action: "BTN_CLICK",
                    testId: s,
                    position: c,
                    closeOnEsc: r,
                    closeOnClickOutside: a,
                    showOverlay: l,
                    clickTarget: "overlay"
                }), t())
            },
            "data-testid": s,
            role: "dialog",
            "aria-modal": "true",
            children: [l && w.jsx("div", {
                className: `absolute inset-0 bg-black bg-opacity-50 transition-opacity ${o}`,
                "data-testid": `${s}-overlay`
            }), w.jsx("div", {
                ref: d,
                className: `\n          absolute bg-white\n          transform transition-transform duration-300 ease-in-out\n          ${{bottom:"bottom-0 inset-x-0",top:"top-0 inset-x-0 rounded-b-2xl",left:"left-0 inset-y-0 rounded-r-2xl",right:"right-0 inset-y-0 rounded-l-2xl",center:"top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg max-w-sm w-full mx-4"}[c]}\n          ${i}\n        `,
                "data-testid": `${s}-content`,
                children: n
            })]
        })
    },
    Ei = ({
        phoneNumber: e,
        children: t,
        className: n
    }) => w.jsx("button", {
        type: "button",
        className: n,
        onClick: () => {
            y("Button Click: call_button_click", {
                buttonString: "call_button_click",
                action: "BTN_CLICK",
                className: n || "",
                hasChildren: !!t,
                childrenType: typeof t
            }), window.location.href = `tel:${e}`
        },
        children: t
    }),
    Ii = ({
        notificationMessage: e
    }) => {
        const {
            type: t,
            action: n
        } = e;
        return "list" === (null == t ? void 0 : t.toLowerCase()) ? w.jsx("div", {
            className: "max-w-[170px] overflow-hidden text-ellipsis whitespace-nowrap",
            children: null == n ? void 0 : n.button
        }) : w.jsx("div", {
            children: "Reply"
        })
    };
/*! @license DOMPurify 3.5.0 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.5.0/LICENSE */
function ki(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}
/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
function Ai(e, t) {
    return function(e) {
        if (Array.isArray(e)) return e
    }(e) || function(e, t) {
        var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (null != n) {
            var o, i, a, r, s = [],
                l = !0,
                c = !1;
            try {
                if (a = (n = n.call(e)).next, 0 === t);
                else
                    for (; !(l = (o = a.call(n)).done) && (s.push(o.value), s.length !== t); l = !0);
            } catch (d) {
                c = !0, i = d
            } finally {
                try {
                    if (!l && null != n.return && (r = n.return(), Object(r) !== r)) return
                } finally {
                    if (c) throw i
                }
            }
            return s
        }
    }(e, t) || function(e, t) {
        if (e) {
            if ("string" == typeof e) return ki(e, t);
            var n = {}.toString.call(e).slice(8, -1);
            return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ki(e, t) : void 0
        }
    }(e, t) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}
const Oi = Object.entries,
    Ti = Object.keys,
    ji = Object.setPrototypeOf,
    Ni = Object.isFrozen,
    Li = Object.getPrototypeOf,
    Di = Object.getOwnPropertyDescriptor;
let Ri = Object.freeze,
    Pi = Object.seal,
    Fi = Object.create,
    Mi = "undefined" != typeof Reflect && Reflect,
    Bi = Mi.apply,
    Vi = Mi.construct;
Ri || (Ri = function(e) {
    return e
}), Pi || (Pi = function(e) {
    return e
}), Bi || (Bi = function(e, t) {
    for (var n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++) o[i - 2] = arguments[i];
    return e.apply(t, o)
}), Vi || (Vi = function(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), o = 1; o < t; o++) n[o - 1] = arguments[o];
    return new e(...n)
});
const zi = ga(Array.prototype.forEach),
    Ui = ga(Array.prototype.lastIndexOf),
    Hi = ga(Array.prototype.pop),
    $i = ga(Array.prototype.push),
    qi = ga(Array.prototype.slice),
    Ki = ga(Array.prototype.splice),
    Wi = Array.isArray,
    Zi = va(Set),
    Gi = ga(Set.prototype.add),
    Ji = ga(Set.prototype.has),
    Yi = ga(Set.prototype.delete),
    Xi = va(Map),
    Qi = ga(Map.prototype.get),
    ea = ga(Map.prototype.set),
    ta = ga(String.prototype.toLowerCase),
    na = ga(String.prototype.toString),
    oa = ga(String.prototype.match),
    ia = ga(String.prototype.replace),
    aa = ga(String.prototype.indexOf),
    ra = ga(String.prototype.trim),
    sa = ga(Number.prototype.toString),
    la = ga(Boolean.prototype.toString),
    ca = "undefined" == typeof BigInt ? null : ga(BigInt.prototype.toString),
    da = "undefined" == typeof Symbol ? null : ga(Symbol.prototype.toString),
    pa = ga(Object.prototype.hasOwnProperty),
    ua = ga(Object.prototype.toString),
    fa = RegExp.prototype.test,
    ma = function(e, t) {
        return e instanceof RegExp && (e.lastIndex = 0), Bi(fa, e, [t])
    },
    ha = va(TypeError);

function ga(e) {
    return function(t) {
        for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) o[i - 1] = arguments[i];
        return Bi(e, t, o)
    }
}

function va(e) {
    return function() {
        for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++) n[o] = arguments[o];
        return Vi(e, n)
    }
}

function ya(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ta;
    if (ji && ji(e, null), !Wi(t)) return e;
    let o = t.length;
    for (; o--;) {
        let i = t[o];
        if ("string" == typeof i) {
            const e = n(i);
            e !== i && (Ni(t) || (t[o] = e), i = e)
        }
        e[i] = !0
    }
    return e
}

function ba(e) {
    for (let t = 0; t < e.length; t++) pa(e, t) || (e[t] = null);
    return e
}

function xa(e) {
    const t = Fi(null);
    for (const o of Oi(e)) {
        var n = Ai(o, 2);
        const i = n[0],
            a = n[1];
        pa(e, i) && (Wi(a) ? t[i] = ba(a) : a && "object" == typeof a && a.constructor === Object ? t[i] = xa(a) : t[i] = a)
    }
    return t
}

function wa(e) {
    const t = Fi(null),
        n = Ti(e);
    let o = n.length;
    for (; o--;) t[n[o]] = e[n[o]];
    return t
}

function Ca(e, t) {
    for (; null !== e;) {
        const n = Di(e, t);
        if (n) {
            if (n.get) return ga(n.get);
            if ("function" == typeof n.value) return ga(n.value)
        }
        e = Li(e)
    }
    return function() {
        return null
    }
}
const Sa = Ri(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "shadow", "slot", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]),
    _a = Ri(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]),
    Ea = Ri(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]),
    Ia = Ri(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]),
    ka = Ri(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]),
    Aa = Ri(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]),
    Oa = Ri(["#text"]),
    Ta = Ri(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "command", "commandfor", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "exportparts", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inert", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "part", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "slot", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns"]),
    ja = Ri(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dominant-baseline", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "mask-type", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "pointer-events", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-orientation", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "vector-effect", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]),
    Na = Ri(["accent", "accentunder", "align", "bevelled", "close", "columnalign", "columnlines", "columnspacing", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lquote", "lspace", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]),
    La = Ri(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]),
    Da = Pi(/{{[\w\W]*|^[\w\W]*}}/g),
    Ra = Pi(/<%[\w\W]*|^[\w\W]*%>/g),
    Pa = Pi(/\${[\w\W]*/g),
    Fa = Pi(/{{|}}|\${|<%|%>/),
    Ma = Pi(/[^\t\n\f\r ]/),
    Ba = Pi(/\u0000/g),
    Va = Pi(/^data-[\-\w.\u00B7-\uFFFF]+$/),
    za = Pi(/^aria-[\-\w]+$/),
    Ua = Pi(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),
    Ha = Pi(/^(?:\w+script|data):/i),
    $a = Pi(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),
    qa = Pi(/^html$/i),
    Ka = Pi(/^[a-z][.\w]*(-[.\w]+)+$/i),
    Wa = Pi(/<[/\w!]/g),
    Za = Pi(/<[/\w]/g),
    Ga = Pi(/<[/\w]|^-?>|--!?>|<!-$/g),
    Ja = Pi(/<\/no(script|embed|frames)/i),
    Ya = Pi(/\/>/i),
    Xa = Pi(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),
    Qa = Pi(/^[\r\n\t ]+/),
    er = 1,
    tr = 3,
    nr = 7,
    or = 8,
    ir = 9,
    ar = 11,
    rr = Ri(ya({}, ["style", "script", "xmp", "iframe", "noembed", "noframes", "plaintext", "noscript"])),
    sr = Ri(ya({}, ["textarea", "title"])),
    lr = Ri(ya({}, ["area", "base", "basefont", "bgsound", "br", "col", "embed", "frame", "hr", "img", "input", "keygen", "link", "meta", "param", "source", "track", "wbr"])),
    cr = function(e, t, n, o) {
        return pa(e, t) && Wi(e[t]) ? ya(o.base ? wa(o.base) : {}, e[t], o.transform) : n
    },
    dr = function(e, t, n) {
        const o = pa(e, t) ? e[t] : void 0;
        return o && "object" == typeof o ? xa(o) : n
    };
var pr = function e() {
    let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "undefined" == typeof window ? null : window;
    const n = t => e(t);
    if (n.version = "3.5.0", n.removed = [], !t || !t.document || t.document.nodeType !== ir || !t.Element) return n.isSupported = !1, n;
    let o = t.document;
    const i = o,
        a = i.currentScript,
        r = t.HTMLTemplateElement,
        s = t.Node,
        l = t.Element,
        c = t.NodeFilter,
        d = t.DOMParser,
        p = t.trustedTypes,
        u = l.prototype,
        f = Ca(u, "cloneNode"),
        m = Ca(u, "remove"),
        h = Ca(u, "removeChild"),
        g = Ca(u, "removeAttributeNode"),
        v = Ca(u, "nextSibling"),
        y = Ca(u, "childNodes"),
        b = Ca(u, "parentNode"),
        x = Ca(u, "shadowRoot"),
        w = Ca(u, "attributes"),
        C = s && s.prototype ? Ca(s.prototype, "nodeType") : null,
        S = s && s.prototype ? Ca(s.prototype, "nodeName") : null,
        _ = s && s.prototype ? Ca(s.prototype, "ownerDocument") : null,
        E = function(e) {
            return C ? C(e) : e.nodeType
        },
        I = function(e) {
            return S ? S(e) : e.nodeName
        },
        k = function(e, t) {
            for (; null !== e;) {
                const n = Di(e, t);
                if (n) return n.get ? ga(n.get) : null;
                e = Li(e)
            }
            return null
        }(u, "namespaceURI"),
        A = function(e) {
            return k ? k(e) : e.namespaceURI
        };
    if ("function" == typeof r) {
        const e = o.createElement("template");
        e.content && e.content.ownerDocument && (o = e.content.ownerDocument)
    }
    let O, T, j = "",
        N = !1,
        L = 0;
    const D = function() {
            if (L > 0) throw ha('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.')
        },
        R = function(e) {
            D(), L++;
            try {
                return O.createHTML(e)
            } finally {
                L--
            }
        },
        P = function(e) {
            return O && xe ? R(e) : e
        },
        F = o,
        M = F.implementation,
        B = F.createNodeIterator,
        V = F.createDocumentFragment,
        z = F.getElementsByTagName,
        U = i.importNode;
    let H = {
        afterSanitizeAttributes: [],
        afterSanitizeElements: [],
        afterSanitizeShadowDOM: [],
        beforeSanitizeAttributes: [],
        beforeSanitizeElements: [],
        beforeSanitizeShadowDOM: [],
        uponSanitizeAttribute: [],
        uponSanitizeElement: [],
        uponSanitizeShadowNode: []
    };
    n.isSupported = "function" == typeof Oi && "function" == typeof b && M && void 0 !== M.createHTMLDocument;
    const $ = Da,
        q = Ra,
        K = Pa,
        W = Va,
        Z = za,
        G = Ha,
        J = $a,
        Y = Ka;
    let X = Ua,
        Q = null;
    const ee = ya({}, [...Sa, ..._a, ...Ea, ...ka, ...Oa]);
    let te = null;
    const ne = ya({}, [...Ta, ...ja, ...Na, ...La]);
    let oe = null,
        ie = null,
        ae = null;
    const re = Object.seal(Fi(null, {
        tagCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        },
        attributeCheck: {
            writable: !0,
            configurable: !1,
            enumerable: !0,
            value: null
        }
    }));
    let se = !0,
        le = !0,
        ce = !1,
        de = !0,
        pe = !1,
        ue = !0,
        fe = !1,
        me = !1,
        he = null,
        ge = null,
        ve = !1,
        ye = !1,
        be = !1,
        xe = !1,
        we = !0,
        Ce = !1;
    const Se = "user-content-";
    let _e = !0,
        Ee = !1,
        Ie = null,
        ke = null,
        Ae = !1,
        Oe = null;
    const Te = ya({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "selectedcontent", "style", "svg", "template", "thead", "title", "video", "xmp"]);
    let je = null;
    const Ne = ya({}, ["audio", "video", "img", "source", "image", "track"]);
    let Le = null;
    const De = ya({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]),
        Re = "http://www.w3.org/1998/Math/MathML",
        Pe = "http://www.w3.org/2000/svg",
        Fe = "http://www.w3.org/1999/xhtml";
    let Me = Fe,
        Be = !1,
        Ve = null;
    const ze = ya({}, [Re, Pe, Fe], na),
        Ue = Ri(ya({}, ["mi", "mo", "mn", "ms", "mtext"]));
    let He = null;
    const $e = Ri(ya({}, ["annotation-xml"]));
    let qe = null;
    const Ke = Ri(Fi(null)),
        We = ya({}, ["title", "style", "font", "a", "script"]);
    let Ze = null;
    const Ge = ["application/xhtml+xml", "text/html"];
    let Je = null,
        Ye = null,
        Xe = null;
    const Qe = o.createElement("form"),
        et = function(e) {
            return e instanceof RegExp || e instanceof Function
        },
        tt = function() {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            e && "object" == typeof e || (e = {}), e = xa(e), Ze = -1 === Ge.indexOf(e.PARSER_MEDIA_TYPE) ? "text/html" : e.PARSER_MEDIA_TYPE, Je = "application/xhtml+xml" === Ze ? na : ta, Q = cr(e, "ALLOWED_TAGS", ee, {
                transform: Je
            }), te = cr(e, "ALLOWED_ATTR", ne, {
                transform: Je
            }), Ve = cr(e, "ALLOWED_NAMESPACES", ze, {
                transform: na
            }), Le = cr(e, "ADD_URI_SAFE_ATTR", De, {
                transform: Je,
                base: De
            }), je = cr(e, "ADD_DATA_URI_TAGS", Ne, {
                transform: Je,
                base: Ne
            }), Oe = cr(e, "FORBID_CONTENTS", Te, {
                transform: Je
            }), ie = cr(e, "FORBID_TAGS", Fi(null), {
                transform: Je
            }), ae = cr(e, "FORBID_ATTR", Fi(null), {
                transform: Je
            }), Ae = !!pa(e, "USE_PROFILES") && (e.USE_PROFILES && "object" == typeof e.USE_PROFILES ? xa(e.USE_PROFILES) : e.USE_PROFILES), se = !1 !== e.ALLOW_ARIA_ATTR, le = !1 !== e.ALLOW_DATA_ATTR, ce = e.ALLOW_UNKNOWN_PROTOCOLS || !1, de = !1 !== e.ALLOW_SELF_CLOSE_IN_ATTR, pe = e.SAFE_FOR_TEMPLATES || !1, ue = !1 !== e.SAFE_FOR_XML, fe = e.WHOLE_DOCUMENT || !1, ye = e.RETURN_DOM || !1, be = e.RETURN_DOM_FRAGMENT || !1, xe = e.RETURN_TRUSTED_TYPE || !1, ve = e.FORCE_BODY || !1, we = !1 !== e.SANITIZE_DOM, Ce = e.SANITIZE_NAMED_PROPS || !1, _e = !1 !== e.KEEP_CONTENT, Ee = e.IN_PLACE || !1, X = function(e) {
                if (!e) return !1;
                try {
                    return ma(e, ""), !0
                } catch (t) {
                    return !1
                }
            }(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Ua, Me = "string" == typeof e.NAMESPACE ? e.NAMESPACE : Fe, He = dr(e, "MATHML_TEXT_INTEGRATION_POINTS", Ue), qe = dr(e, "HTML_INTEGRATION_POINTS", $e);
            const t = dr(e, "CUSTOM_ELEMENT_HANDLING", Ke);
            if (oe = Fi(null), pa(t, "tagNameCheck") && et(t.tagNameCheck) && (oe.tagNameCheck = t.tagNameCheck), pa(t, "attributeNameCheck") && et(t.attributeNameCheck) && (oe.attributeNameCheck = t.attributeNameCheck), pa(t, "allowCustomizedBuiltInElements") && "boolean" == typeof t.allowCustomizedBuiltInElements && (oe.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), Pi(oe), pe && (le = !1), be && (ye = !0), Ae && ((pa(e, "ALLOWED_TAGS") || pa(e, "ALLOWED_ATTR")) && "undefined" != typeof console && console.warn, Q = ya({}, Oa), te = Fi(null), !0 === Ae.html && (ya(Q, Sa), ya(te, Ta)), !0 === Ae.svg && (ya(Q, _a), ya(te, ja), ya(te, La)), !0 === Ae.svgFilters && (ya(Q, Ea), ya(te, ja), ya(te, La)), !0 === Ae.mathMl && (ya(Q, ka), ya(te, Na), ya(te, La))), re.tagCheck = null, re.attributeCheck = null, pa(e, "ADD_TAGS") && ("function" == typeof e.ADD_TAGS ? re.tagCheck = e.ADD_TAGS : Wi(e.ADD_TAGS) && (Q === ee && (Q = wa(Q)), ya(Q, e.ADD_TAGS, Je))), pa(e, "ADD_ATTR") && ("function" == typeof e.ADD_ATTR ? re.attributeCheck = e.ADD_ATTR : Wi(e.ADD_ATTR) && (te === ne && (te = wa(te)), ya(te, e.ADD_ATTR, Je))), pa(e, "ADD_FORBID_CONTENTS") && Wi(e.ADD_FORBID_CONTENTS) && (Oe === Te && (Oe = wa(Oe)), ya(Oe, e.ADD_FORBID_CONTENTS, Je)), _e && (Q["#text"] = !0), fe && ya(Q, ["html", "head", "body"]), Q.table && (Q.tbody = !0, delete ie.tbody), e.TRUSTED_TYPES_POLICY) {
                if ("function" != typeof e.TRUSTED_TYPES_POLICY.createHTML) throw ha('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
                if ("function" != typeof e.TRUSTED_TYPES_POLICY.createScriptURL) throw ha('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
                const t = O;
                O = e.TRUSTED_TYPES_POLICY;
                try {
                    j = R("")
                } catch (n) {
                    throw O = t, n
                }
            } else null === e.TRUSTED_TYPES_POLICY ? (O = void 0, j = "") : (void 0 === O && (N || (T = function(e, t) {
                if ("object" != typeof e || "function" != typeof e.createPolicy) return null;
                let n = null;
                const o = "data-tt-policy-suffix";
                t && t.hasAttribute(o) && (n = t.getAttribute(o));
                const i = "dompurify" + (n ? "#" + n : "");
                try {
                    return e.createPolicy(i, {
                        createHTML: e => e,
                        createScriptURL: e => e
                    })
                } catch (a) {
                    return null
                }
            }(p, a), N = !0), O = T), O && "string" == typeof j && (j = R("")));
            Ye = Ri(e)
        },
        nt = ya({}, [..._a, ...Ea, ...Ia]),
        ot = ya({}, [...ka, ...Aa]),
        it = function(e) {
            const t = A(e),
                n = ta(I(e)),
                o = b(e);
            let i = Me,
                a = "template";
            return o && E(o) === er && (i = A(o), a = ta(I(o))), !!Ve[t] && (t === Pe ? function(e, t, n) {
                return t === Fe ? "svg" === e : t === Re ? "svg" === e && ("annotation-xml" === n || He[n]) : Boolean(nt[e])
            }(n, i, a) : t === Re ? function(e, t, n) {
                return t === Fe ? "math" === e : t === Pe ? "math" === e && qe[n] : Boolean(ot[e])
            }(n, i, a) : t === Fe ? function(e, t, n) {
                return !(t === Pe && !qe[n]) && !(t === Re && !He[n]) && !ot[e] && (We[e] || !nt[e])
            }(n, i, a) : "application/xhtml+xml" === Ze)
        },
        at = function(e) {
            $i(n.removed, {
                element: e
            }), ht(e);
            try {
                b(e).removeChild(e)
            } catch (t) {
                if (m(e), !b(e)) throw ha("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place")
            }
        },
        rt = function(e, t, n) {
            try {
                g(e, t)
            } catch (o) {
                try {
                    e.removeAttribute(n)
                } catch (i) {}
            }
        },
        st = function(e, t, o) {
            if (!o) try {
                o = t.getAttributeNode(e)
            } catch (i) {
                o = null
            }
            if ($i(n.removed, {
                    attribute: o || null,
                    from: t
                }), o) rt(t, o, e);
            else try {
                t.removeAttribute(e)
            } catch (i) {}
            if ("is" === e)
                if (ye || be) try {
                    at(t)
                } catch (i) {} else try {
                    t.setAttribute(e, "")
                } catch (i) {}
        },
        lt = function(e, t) {
            const n = w(e);
            if (n)
                for (let o = n.length - 1; o >= 0; --o) {
                    const i = n[o],
                        a = i && i.name;
                    "string" != typeof a || t && te[Je(a)] || rt(e, i, a)
                }
        },
        ct = function(e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            const o = [e];
            for (; o.length > 0;) {
                const e = o.pop();
                if (!1 === t(e)) continue;
                if (n && E(e) === er) {
                    const t = x(e);
                    Et(t) && o.push(t)
                }
                const i = y(e);
                if (i)
                    for (let t = i.length - 1; t >= 0; --t) o.push(i[t])
            }
        },
        dt = function(e) {
            ct(e, e => {
                E(e) === er && lt(e, !0)
            })
        },
        pt = function(e) {
            const t = [];
            return ct(e, e => {
                t.push(e)
            }, !0), t
        },
        ut = function(e, t) {
            let o = !1;
            return zi(n.removed, t => {
                    t.element && (o = o || t.element === e, dt(t.element))
                }),
                function(e, t) {
                    const n = Zi();
                    zi(pt(e), e => {
                        E(e) === er && Gi(n, e)
                    }), zi(t, e => {
                        E(e) !== er || Ji(n, e) || lt(e, !0)
                    })
                }(e, t), o
        },
        ft = function(e, t) {
            ! function(e) {
                dt(e);
                const t = y(e);
                t && zi(qi(t), t => {
                    try {
                        h(e, t)
                    } catch (n) {}
                }), E(e) === er && lt(e, !1)
            }(e), ut(e, t)
        },
        mt = function(e, t, n, o) {
            const i = yt(e);
            let a;
            for (; a = i.nextNode();) Ji(o, a) && !Ji(Ie, a) && (t && kt(H.uponSanitizeShadowNode, a, null), Vt(a, n))
        },
        ht = function(e) {
            Ie && (Yi(Ie, e), void 0 === Qi(ke, e) && ea(ke, e, 0))
        },
        gt = function(e, t) {
            return !!ue && ("patchsrc" === e || "for" === e && "label" !== t && "output" !== t)
        },
        vt = function(e) {
            let t = null,
                n = null;
            if (ve) e = "<remove></remove>" + e;
            else {
                const t = oa(e, Qa);
                n = t && t[0]
            }
            "application/xhtml+xml" === Ze && Me === Fe && (e = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + e + "</body></html>");
            const i = O ? R(e) : e;
            if (Me === Fe) try {
                t = (new d).parseFromString(i, Ze)
            } catch (r) {}
            if (!t || !t.documentElement) {
                t = M.createDocument(Me, "template", null);
                try {
                    t.documentElement.innerHTML = Be ? j : i
                } catch (r) {}
            }
            const a = t.body || t.documentElement;
            return e && n && a.insertBefore(o.createTextNode(n), a.childNodes[0] || null), Me === Fe ? z.call(t, fe ? "html" : "body")[0] : fe ? t.documentElement : a
        },
        yt = function(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            const n = _ ? _(e) : e.ownerDocument;
            return B.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null)
        },
        bt = function(e) {
            return e = ia(e, $, " "), e = ia(e, q, " "), e = ia(e, K, " ")
        },
        xt = function(e) {
            var t;
            Ct(e);
            const n = null === (t = e.querySelectorAll) || void 0 === t ? void 0 : t.call(e, "template");
            n && zi(n, e => {
                Et(e.content) && xt(e.content)
            })
        },
        wt = ya({}, ["caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "td", "th", "style", "script", "template"]),
        Ct = function(e) {
            ! function(e) {
                var t;
                if ("application/xhtml+xml" === Ze) return;
                const n = null === (t = e.querySelectorAll) || void 0 === t ? void 0 : t.call(e, "table,tbody,thead,tfoot,tr,colgroup");
                n && 0 !== n.length && zi(n, t => {
                    zi(qi(y(t)), n => {
                        const o = E(n);
                        if (!(o === tr ? ma(Ma, n.data) : o === er && !wt[ta(I(n))])) return;
                        let i = t;
                        for (; i && "table" !== ta(I(i));) i = i === e ? null : b(i);
                        const a = i && i !== e ? b(i) : null;
                        if (a) try {
                            a.insertBefore(n, i)
                        } catch (r) {}
                    })
                })
            }(e), e.normalize();
            const t = yt(e, !0);
            let n = null,
                o = t.nextNode();
            for (; o;) {
                let e = o.data;
                if (ma(Ba, e) && (e = ia(e, Ba, ""), o.data = e), ma(Fa, e) && (e = bt(e), o.data = e), e && E(o) === tr) {
                    if (n) {
                        const t = n.data,
                            o = t[t.length - 1] + e[0];
                        ma(Fa, o) && (n.data = bt(t + e[0]))
                    }
                    n = o
                }
                o = t.nextNode()
            }
        },
        St = function(e) {
            const t = S ? S(e) : null;
            return "string" == typeof t && ("form" === Je(t) && ("string" != typeof e.nodeName || "string" != typeof e.textContent || "function" != typeof e.removeChild || e.attributes !== w(e) || "function" != typeof e.removeAttribute || "function" != typeof e.removeAttributeNode || "function" != typeof e.getAttributeNode || "function" != typeof e.setAttribute || "string" != typeof e.namespaceURI || "function" != typeof e.insertBefore || "function" != typeof e.hasChildNodes || e.nodeType !== C(e) || e.childNodes !== y(e)))
        },
        _t = function(e) {
            if (!C || "object" != typeof e || null === e) return null;
            try {
                const t = C(e);
                return "number" == typeof t ? t : null
            } catch (t) {
                return null
            }
        },
        Et = function(e) {
            return _t(e) === ar
        },
        It = function(e) {
            return null !== _t(e)
        };

    function kt(e, t, o) {
        0 !== e.length && zi(e, e => {
            e.call(n, t, o, Ye)
        })
    }
    const At = function(e, t, n) {
            return !!(ue && n === er && e.hasChildNodes() && !It(e.firstElementChild) && ma(Wa, e.textContent) && ma(Wa, e.innerHTML)) || (!(!ue || n !== er || ! function(e, t) {
                const n = Boolean(lr[t]),
                    o = Boolean(rr[t]);
                return !!(n || o || sr[t]) && A(e) === Fe && (n ? e.hasChildNodes() : !!It(e.firstElementChild) || o && "string" == typeof e.textContent && ma(Wa, e.textContent))
            }(e, t)) || (n === nr || !(!ue || n !== or || !ma(Ga, e.data))))
        },
        Ot = function(e, t) {
            if (e instanceof RegExp) return ma(e, t);
            if (e instanceof Function) {
                for (var n = arguments.length, o = new Array(n > 2 ? n - 2 : 0), i = 2; i < n; i++) o[i - 2] = arguments[i];
                return Boolean(e(t, ...o))
            }
            return !1
        },
        Tt = function(e, t, n, o) {
            return 0 === e.length ? t : t === n || t === o ? wa(t) : t
        },
        jt = function(e, t) {
            return e !== t && null === b(e) && (Ee && dt(e), ht(e), !0)
        },
        Nt = function(e, t) {
            if (function(e) {
                    if (!Ie) return;
                    Gi(Ie, e);
                    const t = Qi(ke, e);
                    if (void 0 !== t) {
                        if (t >= 8) throw ha("the tree kept changing during in-place sanitization; refusing to return it");
                        ea(ke, e, t + 1)
                    }
                }(e), kt(H.beforeSanitizeElements, e, null), jt(e, t)) return !0;
            if (St(e)) return at(e), !0;
            const o = Je(I(e)),
                i = E(e);
            if (Q = Tt(H.uponSanitizeElement, Q, ee, he), kt(H.uponSanitizeElement, e, {
                    tagName: o,
                    allowedTags: Q
                }), jt(e, t)) return !0;
            if (At(e, o, i)) return at(e), !0;
            if ((ie[o] || !(re.tagCheck instanceof Function && re.tagCheck(o)) && !Q[o]) && function(e, t, n) {
                    if (!ie[t] && Rt(t) && Ot(oe.tagNameCheck, t)) return !1;
                    if (_e && !Oe[t] && !Oe[ta(t)]) {
                        const t = b(e),
                            o = y(e);
                        if (o && t)
                            for (let i = o.length - 1; i >= 0; --i) {
                                const a = e === n ? f(o[i], !0) : o[i];
                                t.insertBefore(a, v(e))
                            }
                    }
                    return at(e), !0
                }(e, o, t)) return !0;
            if (i === er && !it(e)) return at(e), !0;
            if (("noscript" === o || "noembed" === o || "noframes" === o) && ma(Ja, e.innerHTML)) return at(e), !0;
            if (pe && i === tr) {
                const t = e.textContent,
                    o = bt(t);
                t !== o && ($i(n.removed, {
                    element: e.cloneNode()
                }), e.textContent = o)
            }
            return kt(H.afterSanitizeElements, e, null), jt(e, t)
        },
        Lt = function(e, t, n) {
            if (ae[t]) return !1;
            if (gt(t, e)) return !1;
            if (we && ("id" === t || "name" === t) && (n in o || n in Qe)) return !1;
            const i = te[t] || re.attributeCheck instanceof Function && re.attributeCheck(t, e);
            if (le && ma(W, t)) return !0;
            if (se && ma(Z, t)) return !0;
            if (!i) return Rt(e) && Ot(oe.tagNameCheck, e) && Ot(oe.attributeNameCheck, t, e) || "is" === t && oe.allowCustomizedBuiltInElements && Ot(oe.tagNameCheck, n);
            if (Le[t]) return !0;
            const a = ia(n, J, "");
            return !!ma(X, a) || (!("src" !== t && "xlink:href" !== t && "href" !== t || "script" === e || 0 !== aa(n, "data:") || !je[e]) || (!(!ce || ma(G, a)) || !n))
        },
        Dt = ya({}, ["annotation-xml", "color-profile", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "missing-glyph"]),
        Rt = function(e) {
            return !Dt[ta(e)] && ma(Y, e)
        },
        Pt = function(e, t, n, o) {
            if (O && "object" == typeof p && "function" == typeof p.getAttributeType && !n) switch (p.getAttributeType(e, t)) {
                case "TrustedHTML":
                    return R(o);
                case "TrustedScriptURL":
                    return function(e) {
                        D(), L++;
                        try {
                            return O.createScriptURL(e)
                        } finally {
                            L--
                        }
                    }(o)
            }
            return o
        },
        Ft = function(e, t, n, o) {
            try {
                return n ? e.setAttributeNS(n, t, o) : e.setAttribute(t, o), !St(e) || (at(e), !1)
            } catch (i) {
                return st(t, e), !1
            }
        },
        Mt = function(e, t) {
            return !(!ue || !ma(Xa, t)) || "attributename" === ta(e) && -1 !== aa(t, "href")
        },
        Bt = function(e, t) {
            if (kt(H.beforeSanitizeAttributes, e, null), jt(e, t)) return;
            const o = E(i = e) === er ? w(i) : null;
            var i;
            if (!o || St(e)) return;
            te = Tt(H.uponSanitizeAttribute, te, ne, ge);
            const a = {
                attrName: "",
                attrValue: "",
                keepAttr: !0,
                allowedAttributes: te,
                forceKeepAttr: void 0
            };
            let r = o.length;
            const s = Je(I(e));
            for (; r--;) {
                const t = o[r];
                if (!t) continue;
                const i = t.name,
                    l = t.namespaceURI,
                    c = t.value,
                    d = Je(i),
                    p = c;
                let u = "value" === i ? p : ra(p),
                    f = !1;
                a.attrName = d, a.attrValue = u, a.keepAttr = !0, a.forceKeepAttr = void 0, kt(H.uponSanitizeAttribute, e, a), u = a.attrValue, !Ce || "id" !== d && "name" !== d || 0 === aa(u, Se) || (st(i, e, t), u = Se + u, f = !0), Mt(i, u) ? st(i, e, t) : a.forceKeepAttr || (a.keepAttr && (de || !ma(Ya, u)) ? (pe && (u = bt(u)), Lt(s, d, u) ? (u = Pt(s, d, l, u), u !== p && Ft(e, i, l, u) && f && Hi(n.removed)) : st(i, e, t)) : st(i, e, t))
            }
            kt(H.afterSanitizeAttributes, e, null), jt(e, t)
        },
        Vt = function(e, t) {
            Nt(e, t), Bt(e, t), Et(e.content) && zt(e.content)
        },
        zt = function(e) {
            let t = null;
            const n = yt(e);
            for (kt(H.beforeSanitizeShadowDOM, e, null); t = n.nextNode();)
                if (kt(H.uponSanitizeShadowNode, t, null), Vt(t, e), E(t) === er) {
                    const e = x(t);
                    Et(e) && (Ut(e), zt(e))
                }
            pe && Ct(e), kt(H.afterSanitizeShadowDOM, e, null)
        },
        Ut = function(e) {
            const t = [{
                node: e,
                shadow: null
            }];
            for (; t.length > 0;) {
                const e = t.pop();
                if (e.shadow) {
                    zt(e.shadow);
                    continue
                }
                const n = e.node,
                    o = E(n) === er,
                    i = y(n);
                if (i)
                    for (let a = i.length - 1; a >= 0; --a) t.push({
                        node: i[a],
                        shadow: null
                    });
                if (o) {
                    const e = S ? S(n) : null;
                    if ("string" == typeof e && "template" === Je(e)) {
                        const e = n.content;
                        Et(e) && t.push({
                            node: e,
                            shadow: null
                        })
                    }
                }
                if (o) {
                    const e = x(n);
                    Et(e) && t.push({
                        node: null,
                        shadow: e
                    }, {
                        node: e,
                        shadow: null
                    })
                }
            }
        },
        Ht = function(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                o = null,
                a = null,
                r = null,
                s = null;
            if (Be = !e, Be && (e = "\x3c!--\x3e"), "string" != typeof e && !It(e) && "string" != typeof(e = function(e) {
                    switch (typeof e) {
                        case "string":
                            return e;
                        case "number":
                            return sa(e);
                        case "boolean":
                            return la(e);
                        case "bigint":
                            return ca ? ca(e) : "0";
                        case "symbol":
                            return da ? da(e) : "Symbol()";
                        case "undefined":
                        default:
                            return ua(e);
                        case "function":
                        case "object":
                            {
                                if (null === e) return ua(e);
                                const t = e,
                                    n = Ca(t, "toString");
                                if ("function" == typeof n) {
                                    const e = n(t);
                                    return "string" == typeof e ? e : ua(e)
                                }
                                return ua(e)
                            }
                    }
                }(e))) throw ha("dirty is not a string, aborting");
            if (!n.isSupported) return e;
            me ? (Q = he, te = ge) : tt(t), Xe = Ye, n.removed = [];
            const l = Ee && "string" != typeof e && It(e);
            let c = [];
            const d = Ie,
                p = ke;
            if (l) {
                u = e, ue && ct(u, e => {
                    const t = E(e);
                    if (t === nr || t === or && ma(Za, e.data)) {
                        try {
                            m(e)
                        } catch (n) {}
                        return !1
                    }
                    if (t === er) {
                        const t = e,
                            o = Je(I(e));
                        try {
                            t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && gt("for", o) && t.removeAttribute("for")
                        } catch (n) {}
                    }
                    return !0
                }), c = pt(e);
                const t = I(e);
                if ("string" == typeof t) {
                    const n = Je(t);
                    if (!Q[n] || ie[n]) throw ft(e, c), ha("root node is forbidden and cannot be sanitized in-place")
                }
                if (St(e)) throw ft(e, c), ha("root node is clobbered and cannot be sanitized in-place");
                Ie = Zi(), ke = Xi()
            } else if (It(e)) o = vt("\x3c!----\x3e"), a = o.ownerDocument.importNode(e, !0), a.nodeType === er && "BODY" === a.nodeName || "HTML" === a.nodeName ? o = a : o.appendChild(a), Ut(o);
            else {
                if (!ye && !pe && !fe && -1 === e.indexOf("<")) return P(e);
                if (o = vt(e), !o) return ye ? null : xe ? j : ""
            }
            var u;
            o && ve && at(o.firstChild);
            const f = l ? e : o;
            try {
                l && Ut(e);
                const t = yt(f);
                for (; r = t.nextNode();) Vt(r, f);
                l && function(e, t) {
                    const n = Ie;
                    let o = null;
                    const i = () => (o || (o = Zi(), zi(t, e => {
                        Gi(o, e)
                    })), o);
                    for (let a = 0;; a++) {
                        const t = pt(e),
                            o = [e];
                        let r = !1;
                        if (zi(t, e => {
                                E(e) === ar ? $i(o, e) : r || Ji(n, e) || (r = Ji(i(), e))
                            }), !r) return;
                        if (a >= 8) throw ha("the tree kept changing during in-place sanitization; refusing to return it");
                        zi(o, (t, n) => {
                            mt(t, n > 0, e, i())
                        })
                    }
                }(e, c)
            } catch (g) {
                throw l && ft(e, c), g
            } finally {
                Ie = d, ke = p
            }
            if (l) {
                if (ut(e, c)) throw ha("a node selected for removal could not be safely returned; refusing to sanitize in place");
                return pe && xt(e), e
            }
            if (ye) {
                if (pe && xt(o), be)
                    for (s = V.call(o.ownerDocument); o.firstChild;) s.appendChild(o.firstChild);
                else s = o;
                return (te.shadowroot || te.shadowrootmode) && (s = U.call(i, s, !0)), s
            }
            pe && Ct(o);
            let h = fe ? o.outerHTML : o.innerHTML;
            return fe && Q["!doctype"] && o.ownerDocument && o.ownerDocument.doctype && o.ownerDocument.doctype.name && ma(qa, o.ownerDocument.doctype.name) && (h = "<!DOCTYPE " + o.ownerDocument.doctype.name + ">\n" + h), P(h)
        };
    return n.sanitize = function(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const o = Xe,
            i = Q,
            a = te,
            r = n.removed;
        Xe = null;
        try {
            return Ht(e, t)
        } finally {
            Xe = o, o && (me || tt(o), Q = i, te = a, n.removed = r)
        }
    }, n.setConfig = function() {
        tt(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}), me = !0, he = Q, ge = te
    }, n.clearConfig = function() {
        Ye = null, me = !1, he = null, ge = null, O = T, j = ""
    }, n.isValidAttribute = function(e, t, n) {
        Ye || tt({});
        const o = Je(e),
            i = Je(t);
        return ("string" != typeof n || !(Mt(t, n) || !de && ma(Ya, n))) && Lt(o, i, n)
    }, n.addHook = function(e, t) {
        "function" == typeof t && pa(H, e) && $i(H[e], t)
    }, n.removeHook = function(e, t) {
        if (pa(H, e)) {
            if (void 0 !== t) {
                const n = Ui(H[e], t);
                return -1 === n ? void 0 : Ki(H[e], n, 1)[0]
            }
            return Hi(H[e])
        }
    }, n.removeHooks = function(e) {
        pa(H, e) && (H[e] = [])
    }, n.removeAllHooks = function() {
        H = {
            afterSanitizeAttributes: [],
            afterSanitizeElements: [],
            afterSanitizeShadowDOM: [],
            beforeSanitizeAttributes: [],
            beforeSanitizeElements: [],
            beforeSanitizeShadowDOM: [],
            uponSanitizeAttribute: [],
            uponSanitizeElement: [],
            uponSanitizeShadowNode: []
        }
    }, n
}();
const ur = ["p", "h1", "h2", "h3", "h4", "h5", "h6", "b", "strong", "i", "em", "u", "s", "strike", "del", "br", "span", "div", "ul", "ol", "li", "a", "blockquote"],
    fr = ["class", "style", "href", "target", "data-mailmerge"],
    mr = (e, t) => {
        const n = t.map(e => e.toLowerCase());
        return e.replace(/<\/?[^>]+>/g, e => {
            const t = e.match(/<\/?(\w+)/);
            if (!t) return e;
            const o = t[1].toLowerCase();
            return n.includes(o) ? e : e.replace(/</g, "&lt;").replace(/>/g, "&gt;")
        })
    },
    hr = e => {
        if (!e) return "";
        const t = ur,
            n = fr,
            o = mr(e, t),
            i = pr.sanitize(o, {
                ALLOWED_TAGS: t,
                ALLOWED_ATTR: n
            }),
            a = document.createElement("textarea");
        a.innerHTML = i;
        const r = a.value.replace(/\t/g, "&emsp;").replace(/\n/g, "<br />");
        return mr(r, t) || ""
    },
    gr = ({
        notificationMessage: e
    }) => {
        const {
            type: t,
            text: n
        } = e;
        switch (null == t ? void 0 : t.toLowerCase()) {
            case "text":
            case "list":
            case "button":
                return w.jsx("div", {
                    dangerouslySetInnerHTML: {
                        __html: hr(n)
                    }
                });
            case "image":
                return w.jsx("span", {
                    children: "Sent an Image"
                });
            case "video":
                return w.jsx("span", {
                    children: "Sent a Video"
                });
            case "document":
                return w.jsx("span", {
                    children: "Sent a Document"
                });
            default:
                return w.jsx("span", {
                    children: "Sent a File"
                })
        }
    },
    vr = ({
        notificationMessages: e,
        handleCloseNotification: t,
        toggleChat: n,
        agentDetails: o,
        changeHandoverConfig: i,
        specifyTitleAndLogo: a,
        botLogo: r,
        logo: s,
        botId: l,
        chatbotType: c,
        unReadMessageType: d,
        action: p,
        renderButtons: u
    }) => {
        const f = () => {
                y("Button Click: notification_toggle_chat", {
                    buttonString: "notification_toggle_chat",
                    action: "BTN_CLICK",
                    botId: l,
                    chatbotType: c,
                    unReadMessageType: d,
                    notificationMessagesCount: e.length,
                    agentFirstName: null == o ? void 0 : o.agentFirstName,
                    hasAction: !!p,
                    actionType: null == p ? void 0 : p.type
                }), n()
            },
            m = () => {
                var t;
                y("Button Click: notification_action_button_click", {
                    buttonString: "notification_action_button_click",
                    action: "BTN_CLICK",
                    botId: l,
                    chatbotType: c,
                    unReadMessageType: d,
                    notificationMessagesCount: e.length,
                    agentFirstName: null == o ? void 0 : o.agentFirstName,
                    hasAction: !!p,
                    actionType: null == p ? void 0 : p.type,
                    buttonsCount: (null == (t = null == p ? void 0 : p.buttons) ? void 0 : t.length) || 0
                }), n()
            };
        return w.jsxs("div", {
            className: "flex flex-col items-end relative",
            children: [w.jsx("div", {
                className: "flex items-center justify-center absolute top-1 right-0.5 transform translate-x-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer rounded-full bg-white border border-[#DFE3E8] z-10",
                children: w.jsx(C, {
                    onClick: () => {
                        y("Button Click: notification_close_click", {
                            buttonString: "notification_close_click",
                            action: "BTN_CLICK",
                            botId: l,
                            chatbotType: c,
                            unReadMessageType: d,
                            notificationMessagesCount: e.length,
                            agentFirstName: null == o ? void 0 : o.agentFirstName,
                            hasAction: !!p,
                            actionType: null == p ? void 0 : p.type
                        }), t()
                    },
                    className: "text-[#919EAB]"
                })
            }), w.jsx("div", {
                className: "relative w-[258px] h-[100px] overflow-hidden",
                children: e.map((t, n) => w.jsx("div", {
                    className: "absolute top-0 left-0 w-full opacity-0 translate-x-full",
                    style: {
                        animation: `\n                cardAppear 1s ease ${1.5*n}s forwards\n                ${n!==e.length-1?`, cardFadeOut 1.1s ease ${1.5*n+1}s forwards`:""}\n              `
                    },
                    children: w.jsxs("div", {
                        className: "flex flex-col justify-between p-2 m-1 rounded-lg bg-white shadow-[0px_0px_10px_0px_#00000040] text-[#212B36] text-sm font-normal cursor-pointer",
                        onClick: f,
                        "data-clarity-mask": "True",
                        children: [w.jsxs("div", {
                            className: "flex",
                            children: [Pu({
                                showAgentLogo: !!(null == o ? void 0 : o.agentFirstName),
                                changeHandoverConfig: i,
                                specifyTitleAndLogo: a,
                                botLogo: r,
                                logo: s,
                                botId: Number(l),
                                chatbotType: c
                            }), w.jsxs("div", {
                                className: "w-full",
                                children: [w.jsx("div", {
                                    className: "text-[#637381] text-[11px] font-medium leading-4",
                                    children: (null == o ? void 0 : o.agentFirstName) || "Bot"
                                }), w.jsx("div", {
                                    className: "line-clamp-2",
                                    children: w.jsx(gr, {
                                        notificationMessage: t
                                    })
                                })]
                            })]
                        }), w.jsx("div", {
                            className: "w-full flex justify-end text-[var(--primary)]",
                            children: w.jsx(Ii, {
                                notificationMessage: t
                            })
                        })]
                    })
                }, n))
            }), "button" === d && w.jsx("div", {
                className: "max-w-[250px] flex flex-wrap gap-2 mt-2",
                children: p && "buttons" in p && p.buttons.map(e => w.jsx("span", {
                    className: "cursor-pointer",
                    onClick: m,
                    children: u(e, !0)
                }))
            })]
        })
    },
    yr = ({
        onClose: e,
        onConfirm: t
    }) => w.jsxs("div", {
        className: "pt-8 px-6 pb-6 text-center",
        children: [w.jsx("img", {
            className: "absolute top-2 right-2 cursor-pointer",
            src: No,
            alt: "DrawerClose",
            loading: "lazy",
            onClick: e
        }), w.jsx("h3", {
            className: "mb-6 text-13 font-semibold leading-5 text-center text-[#000000]",
            children: "Your chat history will be removed"
        }), w.jsxs("div", {
            className: "flex gap-6 justify-center",
            children: [w.jsx("div", {
                onClick: e,
                className: "w-[110px] h-8 flex items-center justify-center text-blue600 bg-white border border-blue200 rounded-sm cursor-pointer",
                children: "Cancel"
            }), w.jsx("div", {
                onClick: t,
                className: "w-[110px] h-8 flex items-center justify-center text-white bg-black14 rounded-sm cursor-pointer",
                children: "End Chat"
            })]
        })]
    }),
    br = ({
        welcomeMessage: e,
        welcomeButtonText: t,
        onWelcomeButtonClick: n
    }) => w.jsxs("div", {
        className: "w-full h-full flex-1 flex flex-col items-center",
        children: [w.jsx("img", {
            className: "mt-11",
            src: "/images/Welcome-BDPTcEcG.svg",
            alt: "Welcome",
            loading: "eager",
            width: "120",
            height: "120",
            fetchPriority: "high"
        }), w.jsx("p", {
            className: "mt-7 w-[170px] text-base font-semibold text-center text-black",
            children: e
        }), w.jsx("div", {
            className: "mt-3 flex items-center justify-center cursor-pointer py-1.5 px-3 rounded-sm bg-blue600 text-white text-13 font-semibold leading-5",
            onClick: n,
            children: t
        })]
    }),
    xr = e => {
        var t, n, o = e,
            {
                botTitle: i,
                botSubtitle: a,
                botLogo: r,
                botId: s,
                toggleChat: l,
                logo: c,
                changeHandoverConfig: p,
                specifyTitleAndLogo: u
            } = o,
            f = d(o, ["botTitle", "botSubtitle", "botLogo", "botId", "toggleChat", "logo", "changeHandoverConfig", "specifyTitleAndLogo"]);
        const {
            refreshInProgress: m,
            hideRefreshIcon: h,
            hideMinimiseIcon: g,
            refreshChat: v
        } = f, {
            isMobileView: b
        } = S();
        return w.jsx("div", {
            className: "flex flex-[0_0_auto] py-2 pl-2.5 pr-3 items-start gap-3 border-0 border-[#cad3db] w-[inherit] bg-[linear-gradient(249deg,var(--primary)_0%,var(--dark-primary)_100%)] " + (b ? "rounded-none" : "rounded-t-lg"),
            style: {
                boxShadow: "0px 4px 10px 0px rgba(121, 121, 121, 0.45)"
            },
            children: w.jsxs("div", {
                className: "flex flex-1 text-[var(--text-color)] items-start text-xs not-italic leading-5 font-medium w-full",
                children: [w.jsx("div", {
                    className: "flex flex-col items-center justify-center gap-2.5",
                    children: (null == (t = V()[s]) ? void 0 : t.isAgentChatting) && p && "off" === u ? Mu(s) : w.jsx("img", {
                        className: "h-9 w-9 rounded-[50%]",
                        src: (null == (n = V()[s]) ? void 0 : n.isAgentChatting) && p && "on" === u ? r : c || To,
                        alt: "bot-image",
                        fetchPriority: "high"
                    })
                }), w.jsxs("div", {
                    className: "flex flex-1 justify-between m-auto items-center w-[calc(100%-36px)]",
                    children: [w.jsxs("div", {
                        className: "mx-3 flex-1 overflow-x-auto whitespace-nowrap",
                        children: [w.jsx("div", {
                            className: "font-bolder+ " + (a ? "text-sm" : "text-base"),
                            children: i
                        }), a && w.jsx("div", {
                            className: "text-11 leading-4",
                            children: a
                        })]
                    }), w.jsxs("div", {
                        className: "flex items-center gap-x-4",
                        children: [!h && w.jsx(_, {
                            size: 20,
                            color: "#FFFFFF",
                            className: "cursor-pointer " + (m ? "opacity-50 pointer-events-none" : ""),
                            onClick: m ? () => {} : () => {
                                y("Button Click: refresh_chat_button_click", {
                                    buttonString: "refresh_chat_button_click",
                                    action: "BTN_CLICK",
                                    botId: s,
                                    refreshInProgress: m
                                }), v()
                            }
                        }), !g && w.jsx(E, {
                            size: 20,
                            color: "#FFFFFF",
                            className: "cursor-pointer close",
                            onClick: () => {
                                y("Button Click: minimize_chat_button_click", {
                                    buttonString: "minimize_chat_button_click",
                                    action: "BTN_CLICK",
                                    botId: s
                                }), l()
                            }
                        })]
                    })]
                })]
            })
        })
    };

function wr(e) {
    I.error(e, {
        className: "toast border-danger bg-red100",
        id: "error"
    })
}
const Cr = ({
        label: e
    }) => w.jsxs("div", {
        className: "flex items-center w-full",
        children: [w.jsx("div", {
            className: "flex-1 h-px bg-[#dce3ea]"
        }), w.jsx("div", {
            className: "mx-3 bg-white rounded-[28px] px-3 py-1 shrink-0",
            children: w.jsx("span", {
                className: "text-[11px] font-semibold text-[#90a0b4] whitespace-nowrap",
                children: e
            })
        }), w.jsx("div", {
            className: "flex-1 h-px bg-[#dce3ea]"
        })]
    }),
    Sr = k(() => h(() =>
        import ("./AudioResponse-CePwsHiJ.js"), __vite__mapDeps([0, 1, 2, 3, 4]))),
    _r = k(() => h(() =>
        import ("./EndChatConfirmation-Cn4G5i3j.js"), __vite__mapDeps([5, 1, 2, 3, 4]))),
    Er = k(() => h(() =>
        import ("./InteractiveResponse-EMUYAi0A.js"), __vite__mapDeps([6, 2, 3, 1, 4]))),
    Ir = k(() => h(() => Promise.resolve().then(() => Yu), void 0)),
    kr = k(() => h(() =>
        import ("./ModifyLink-CkSwojfo.js"), __vite__mapDeps([7, 1, 2, 3, 4]))),
    Ar = k(() => h(() =>
        import ("./DocumentResponse-BEHGYaI-.js"), __vite__mapDeps([8, 1, 2, 3, 4]))),
    Or = k(() => h(() =>
        import ("./ImageResponse-BRWyQRmq.js"), __vite__mapDeps([9, 1, 2, 3, 4]))),
    Tr = k(() => h(() =>
        import ("./VideoResponse-CEWYyKoZ.js"), __vite__mapDeps([10, 1, 2, 3, 4]))),
    jr = k(() => h(() =>
        import ("./YouTube.esm-Y-dTIfOF.js"), __vite__mapDeps([11, 1, 2, 3, 4]))),
    Nr = k(() => h(() =>
        import ("./Attachments-q_4Li7qY.js"), __vite__mapDeps([12, 1, 2, 3, 4]))),
    Lr = k(() => h(() =>
        import ("./Drawer-BpcQPL7f.js"), __vite__mapDeps([13, 2, 3, 1, 4]))),
    Dr = k(() => h(() =>
        import ("./ToggleSwitch-gF1mfJTt.js"), __vite__mapDeps([14, 1, 2, 3, 4, 15]))),
    Rr = k(() => h(() =>
        import ("./LoggingFramework-jJsMIWs7.js"), __vite__mapDeps([16, 2, 3, 1, 4]))),
    Pr = new Eo,
    Fr = ({
        botLogo: e,
        chatbotType: t,
        convo: n,
        setConvo: o,
        sendUserResponse: i,
        onAttachmentCancellation: a,
        submitAttachment: r,
        logo: s,
        botId: l,
        isAttachmentSubmitted: c,
        changeHandoverConfig: d,
        specifyTitleAndLogo: p,
        isDrawerExpanded: u,
        setIsDrawerExpanded: f,
        unReadMessages: m,
        setUnreadMessages: h,
        tenantId: g,
        scrollToLatestMessage: v,
        showLogs: b,
        setShowLogs: C,
        typingIndicator: S,
        showEndChatButton: _,
        endChatButtonText: E,
        setIsEndChatOpen: I,
        isEndChatConfirmationOpen: k,
        handleCloseEndChatConfirmation: N,
        downloadFile: L,
        renderButtons: D,
        setNotificationMessages: R
    }) => {
        var P;
        const [F, M] = x.useState([]);
        x.useEffect(() => {
            m.length || setTimeout(() => {
                v()
            }, 100)
        }, []);
        const B = () => {
            const e = document.getElementById("chatBody"),
                t = V();
            let n = m;
            if (t[l].unReadMessages && m.length !== t[l].unReadMessages.length && (n = t[l].unReadMessages), n.length) {
                const t = null == e ? void 0 : e.getBoundingClientRect();
                h(e => {
                    let n = [...e];
                    for (const i of e) {
                        const e = document.getElementsByClassName(i.messageId)[0],
                            o = null == e ? void 0 : e.getBoundingClientRect();
                        if (t && o) {
                            if (o.bottom <= t.bottom) {
                                if (n[0] === i) n.shift();
                                else if (n[n.length - 1] === i) n.pop();
                                else {
                                    const e = n.indexOf(i);
                                    n = [...n.slice(0, e), ...n.slice(e + 1)]
                                }
                                M(e => [...e, i]), R(e => e.filter(e => e.messageId !== i.messageId))
                            }
                        }
                    }
                    const o = V();
                    return o[l] && (o[l].unReadMessages = n), z(o), n
                })
            }
        };
        x.useEffect(() => {
            if (F.length) {
                const e = F.map(e => e.messageId);
                null == Pr || Pr.sendDeliveryStatus(e, g, l).finally(() => M([]))
            }
        }, [F]), x.useEffect(() => {
            const e = document.getElementById("chatBody");
            return null == e || e.addEventListener("scroll", B), () => {
                null == e || e.removeEventListener("scroll", B)
            }
        }, []);
        const U = null == (P = V()[l]) ? void 0 : P.isAgentChatting,
            H = e => {
                const t = document.getElementsByTagName("video");
                for (let n = 0; n < t.length; n++) t[n] !== e.target && t[n].pause();
                $()
            },
            $ = () => {
                const e = document.querySelectorAll(".yt-video");
                e && e.forEach(e => {
                    var t;
                    return null == (t = null == e ? void 0 : e.contentWindow) ? void 0 : t.postMessage(JSON.stringify({
                        event: "command",
                        func: "pauseVideo"
                    }), "*")
                })
            },
            q = (e, t, n) => {
                let o = null == e ? void 0 : e.split(".").pop();
                if (null == o ? void 0 : o.includes("?")) {
                    const e = null == o ? void 0 : o.indexOf("?");
                    o = o.slice(0, e)
                }
                return w.jsx(Ar, {
                    text: e,
                    splitText: o,
                    downloadFile: L,
                    unReadMessages: m,
                    isLastMessage: t,
                    content: n,
                    handleScroll: B
                })
            },
            K = e => {
                var t;
                const {
                    nodes: n,
                    fallback: o
                } = e;
                let i = [];
                return n && (i = [...n]), o && ((null == i ? void 0 : i.length) && !(null == (t = i[(null == i ? void 0 : i.length) - 1]) ? void 0 : t.fallbackSource) ? i.push(o) : i.length || (i = [o])), (e => w.jsx(Rr, {
                    nodes: e
                }))(i)
            },
            W = (e, t) => {
                var o, s, l;
                const {
                    type: d,
                    content: p,
                    attachmentStatus: h = Mo.PROCESSING,
                    attachmentType: g = "",
                    fileData: v,
                    fileUrl: y,
                    failureMessage: b = ""
                } = e, x = n[n.length - 1].isInactivityOrExpiry;
                switch (d) {
                    case "loader":
                        return w.jsxs("div", {
                            className: "flex flex-col",
                            children: [w.jsx("div", {
                                className: "flex w-12 h-8 max-w-[298px] py-1.5 px-4 justify-center items-center rounded-md rounded-t-none bg-[#F2F2F2]",
                                children: w.jsx(Ir, {
                                    colors: [zo("var(--primary)", -30), zo("var(--primary)", -15), "var(--primary)"]
                                })
                            }), w.jsxs("div", {
                                className: "text-[#637381] text-11 font-normal leading-4 mt-1",
                                children: [S || "Bot", " is typing"]
                            })]
                        });
                    case "user-text":
                        return w.jsx("p", {
                            className: "word-break-all user-response",
                            dangerouslySetInnerHTML: {
                                __html: hr(p)
                            },
                            style: {
                                transform: "rotate(-0.323deg)",
                                maxWidth: "298px"
                            }
                        });
                    case "text":
                        {
                            const {
                                text: e
                            } = p.body || {};
                            return e && w.jsx(kr, {
                                className: `bot-response word-break-all whitespace-pre-wrap ${"object"==typeof p?p.messageId||p.responseId:"text"}`,
                                initialHtmlString: hr(e),
                                unReadMessages: m,
                                isLastMessage: t,
                                handleScroll: B
                            })
                        }
                    case "image":
                        {
                            const {
                                text: e
                            } = p.body || {};
                            return w.jsx(Or, {
                                text: e,
                                downloadFile: L,
                                content: p,
                                unReadMessages: m,
                                isLastMessage: t,
                                handleScroll: B
                            })
                        }
                    case "video":
                        {
                            const {
                                text: e
                            } = p.body || {},
                            n = !((null == e ? void 0 : e.includes("mp4")) || (null == e ? void 0 : e.includes("webm")) || (null == e ? void 0 : e.includes("ogg")) || (null == e ? void 0 : e.includes("mov")) || (null == e ? void 0 : e.includes("avi")));
                            let o = "";n && (o = null == e ? void 0 : e.slice((null == e ? void 0 : e.lastIndexOf("/")) + 1, e.length));
                            const i = {
                                playerVars: {
                                    fs: 0
                                }
                            };
                            return w.jsxs("div", {
                                className: `w-full flex flex-col px-2 pt-2 ${n?"pb-3":""} items-start shrink-0 rounded-e-[4px] rounded-bl-[4px] border-[1px] border-[#DFE3E8] bg-[#F9FAFB]`,
                                children: [n ? w.jsx(jr, {
                                    videoId: o,
                                    id: o,
                                    onPlay: () => (e => {
                                        document.querySelectorAll(".yt-video").forEach(t => {
                                            var n;
                                            t.id !== e && (null == (n = null == t ? void 0 : t.contentWindow) || n.postMessage(JSON.stringify({
                                                event: "command",
                                                func: "pauseVideo"
                                            }), "*"))
                                        });
                                        const t = document.getElementsByTagName("video");
                                        for (let n = 0; n < t.length; n++) t[n].pause()
                                    })(o),
                                    iframeClassName: "yt-video !max-w-full mb-1 rounded-[4px] bg-[#F4F6F8] h-[165px]",
                                    title: "YouTube video player",
                                    opts: i
                                }) : w.jsx(Tr, {
                                    pauseOthers: H,
                                    text: e,
                                    downloadFile: L,
                                    content: p,
                                    unReadMessages: m,
                                    isLastMessage: t,
                                    handleScroll: B
                                }), p.caption && w.jsx("p", {
                                    className: "text-[#212B36] font-bolder leading-5",
                                    children: p.caption
                                })]
                            })
                        }
                    case "document":
                        {
                            const {
                                text: e
                            } = p.body || {};
                            return e && q(e, t, p)
                        }
                    case "button":
                    case "list":
                        {
                            const {
                                text: a
                            } = p.body || {},
                            {
                                faqAction: r
                            } = p;
                            if (r) return a && w.jsx(kr, {
                                className: "bot-response word-break-all",
                                initialHtmlString: hr(a),
                                handleScroll: B
                            });
                            if ("list" === d && p.isDropDown) {
                                const e = n[n.length - 1],
                                    t = n[n.length - 2];
                                let a = !1,
                                    r = !1;
                                "list" === p.type && (null == t ? void 0 : t.timestamp) === p.timestamp && (r = !0), "list" === p.type && (null == e ? void 0 : e.timestamp) === p.timestamp && (a = !0), r && x && (a = !0);
                                let c = (null == (o = null == p ? void 0 : p.body) ? void 0 : o.text) || "";
                                const d = c.match(/\<p\>(.+)\<\/p\>/);
                                d && (c = d[1]);
                                const m = null == (s = null == p ? void 0 : p.action) ? void 0 : s.button,
                                    h = (e => {
                                        const t = [];
                                        return null == e || e.forEach(e => {
                                            e.rows.forEach(e => {
                                                t.push(e.title)
                                            })
                                        }), t
                                    })(null == (l = null == p ? void 0 : p.action) ? void 0 : l.sections);
                                return w.jsx(Lr, {
                                    isDrawerExpanded: u,
                                    setIsDrawerExpanded: f,
                                    drawerBody: c,
                                    placeholder: m,
                                    drawerOptions: h,
                                    sendUserResponse: i,
                                    isLastConvoDropDown: a
                                })
                            }
                            return p && w.jsx(Er, {
                                line: e,
                                unReadMessages: m,
                                isLastMessage: t,
                                handleScroll: B,
                                pauseOthers: H,
                                renderDocument: q,
                                sendUserResponse: i,
                                renderButtons: D
                            })
                        }
                    case "audio":
                        return w.jsx(Sr, {
                            line: e,
                            unReadMessages: m,
                            isLastMessage: t,
                            handleScroll: B
                        });
                    case "user-attachment":
                        return w.jsx(Nr, {
                            content: p,
                            attachmentStatus: h,
                            attachmentType: g,
                            onAttachmentCancellation: a,
                            submitAttachment: r,
                            fileData: v,
                            fileUrl: y,
                            failureMessage: b,
                            isAttachmentSubmitted: c
                        })
                }
            },
            Z = async (e, t, i) => {
                var a;
                if (y("Button Click: feedback_interaction", {
                        buttonString: "feedback_interaction",
                        action: "BTN_CLICK",
                        responseId: e,
                        newFeedbackResponse: t,
                        index: i,
                        previousFeedback: null == (a = n[i]) ? void 0 : a.feedbackResponse
                    }), e) try {
                    const n = await (new hi).updateFeedback({
                        responseId: e,
                        feedbackResponse: t,
                        botId: l,
                        tenantId: g
                    });
                    if (null == n ? void 0 : n.message) return y("Button Click: feedback_update_error", {
                        buttonString: "feedback_update_error",
                        action: "BTN_CLICK",
                        responseId: e,
                        newFeedbackResponse: t,
                        error: null == n ? void 0 : n.message
                    }), void wr(null == n ? void 0 : n.message);
                    y("Button Click: feedback_update_success", {
                        buttonString: "feedback_update_success",
                        action: "BTN_CLICK",
                        responseId: e,
                        newFeedbackResponse: t,
                        response: null == n ? void 0 : n.feedbackResponse
                    }), o(e => {
                        const t = [...e];
                        t[i].feedbackResponse = null == n ? void 0 : n.feedbackResponse;
                        const o = V();
                        return o[l] && (o[l].convo = JSON.stringify(t), z(o)), t
                    })
                } catch (r) {
                    y("Button Click: feedback_update_error", {
                        buttonString: "feedback_update_error",
                        action: "BTN_CLICK",
                        responseId: e,
                        newFeedbackResponse: t,
                        error: r instanceof Error ? r.message : String(r)
                    }), wr("Failed to update feedback")
                }
            },
            G = (e, t) => e.feedbackResponse === Po.POSITIVE ? w.jsx(A, {
                id: "thumbs-up-selected",
                className: "cursor-pointer",
                color: "var(--primary)",
                onClick: () => Z(e.responseId, Po.NEUTRAL, t)
            }) : w.jsx(O, {
                id: "thumbs-up",
                className: "cursor-pointer",
                color: "#ADBAC7",
                onClick: () => Z(e.responseId, Po.POSITIVE, t)
            }),
            J = (e, t) => e.feedbackResponse === Po.NEGATIVE ? w.jsx(T, {
                id: "thumbs-down-selected",
                className: "cursor-pointer",
                color: "var(--primary)",
                onClick: () => Z(e.responseId, Po.NEUTRAL, t)
            }) : w.jsx(j, {
                id: "thumbs-down",
                className: "cursor-pointer",
                color: "#ADBAC7",
                onClick: () => Z(e.responseId, Po.NEGATIVE, t)
            }),
            Y = (e, t) => w.jsxs("div", {
                className: "mt-1 flex gap-2",
                children: [G(e, t), J(e, t)]
            });
        return w.jsxs(w.Fragment, {
            children: [t === Du.EMULATOR && w.jsxs("div", {
                className: "h-8 w-[var(--bot-width)] flex items-center gap-2 pl-2",
                style: {
                    boxShadow: "0px 4px 12px 0px #00000029"
                },
                children: [w.jsx("span", {
                    className: "font-bolder text-xs leading-[14.32px] text-[#212B36]",
                    children: "View Logs"
                }), w.jsx(Dr, {
                    onToggle: () => {
                        y("Button Click: logs_toggle", {
                            buttonString: "logs_toggle",
                            action: "BTN_CLICK",
                            currentState: b,
                            newState: !b
                        }), C(!b)
                    },
                    showLogs: b
                })]
            }), _ && w.jsx("div", {
                className: "flex items-center justify-end w-full h-6 border-b border-b-[#DFE3E8] pr-3",
                children: w.jsx("span", {
                    onClick: () => I(!0),
                    className: "text-xs font-semibold text-[#006FD6] cursor-pointer",
                    children: E
                })
            }), w.jsx(_i, {
                isOpen: k,
                onClose: N,
                closeOnClickOutside: !0,
                closeOnEsc: !0,
                testId: "end-chat-confirmation-drawer",
                showOverlay: !0,
                position: "bottom",
                children: w.jsx(_r, {
                    onClose: N
                })
            }), w.jsx("div", {
                className: "flex flex-1 overflow-auto relative py-3 px-4 flex-col items-start gap-2 shrink-0 w-[inherit] " + (u ? "bg-[#212B36] bg-opacity-20" : ""),
                children: w.jsx("div", {
                    className: "conversation h-full w-full overflow-auto",
                    id: "chatBody",
                    "data-clarity-mask": "True",
                    children: w.jsx("ul", {
                        className: "list-none p-0 flex flex-col",
                        children: n.map((o, i) => {
                            var a;
                            const r = n.length - 1 === i,
                                c = n.filter(e => "agentDisplayName" !== e.type).length - 1 === i;
                            return "sessionEnd" === o.type ? w.jsx("li", {
                                className: "w-full my-3",
                                children: w.jsx(Cr, {
                                    label: o.content
                                })
                            }, `${o.type}-${i}`) : "loader" === o.type && U || o.content.faqAction || "null" === o.type || "service_csat" === o.type || "sales_csat" === o.type ? null : w.jsxs("li", {
                                id: `convo-${i}`,
                                className: `${o.className} flex flex-col ml-auto ${"list"===o.type?"w-full":"w-[fit-content]"} ${0===i?"":o.hideLogo?"mt-4":"mt-6"}`,
                                children: [t === Du.EMULATOR && b && o.logs && K(o.logs), w.jsxs("div", {
                                    className: "flex",
                                    children: ["bot-response" === o.className && !o.hideLogo && Pu({
                                        showAgentLogo: null == o ? void 0 : o.showAgentLogo,
                                        changeHandoverConfig: d,
                                        specifyTitleAndLogo: p,
                                        botLogo: e,
                                        logo: s,
                                        botId: l,
                                        chatbotType: t
                                    }), "agentDisplayName" === o.type ? w.jsxs("div", {
                                        className: "self-center flex w-[fit-content] py-1 px-4 justify-center items-center rounded-2xl bg-[#E7F1FB] text-[#006FD6] text-[10px] font-normal leading-4",
                                        children: [w.jsx("img", {
                                            className: "mr-1.5 rounded-[50%]",
                                            src: "data:image/svg+xml,%3csvg%20width='16'%20height='17'%20viewBox='0%200%2016%2017'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='headphones'%3e%3cpath%20id='Vector'%20d='M8%202.21143C4.68667%202.21143%202%204.89809%202%208.21143V12.8781C2%2013.6114%202.6%2014.2114%203.33333%2014.2114H6V8.87809H3.33333V8.21143C3.33333%205.63143%205.42%203.54476%208%203.54476C10.58%203.54476%2012.6667%205.63143%2012.6667%208.21143V8.87809H10V14.2114H12.6667C13.4%2014.2114%2014%2013.6114%2014%2012.8781V8.21143C14%204.89809%2011.3133%202.21143%208%202.21143ZM4.66667%2010.2114V12.8781H3.33333V10.2114H4.66667ZM12.6667%2012.8781H11.3333V10.2114H12.6667V12.8781Z'%20fill='%23006FD6'/%3e%3c/g%3e%3c/svg%3e",
                                            alt: "headphones"
                                        }), " ", w.jsx("div", {
                                            dangerouslySetInnerHTML: {
                                                __html: hr(o.content)
                                            }
                                        })]
                                    }) : w.jsxs("div", {
                                        className: o.hideLogo ? "ml-10" : "",
                                        children: [W(o, c), (!o.attachmentStatus || o.attachmentStatus === Mo.SUBMITTED) && !(null == (a = o.content) ? void 0 : a.faqAction) && (null == o ? void 0 : o.timestamp) && w.jsx("div", {
                                            className: "text-[#637381] text-11 font-normal leading-4 " + (o.hideLogo || !r && n[i + 1].hideLogo ? "mt-0.5" : "mt-1"),
                                            style: {
                                                minHeight: "16px"
                                            },
                                            children: Wo(o.timestamp) < Do ? "Just now" : Ko(o.timestamp)
                                        }), o.showThumbsUpAndDown && Y(o, i)]
                                    })]
                                })]
                            }, `${o.type}-${i}`)
                        })
                    })
                })
            })]
        })
    };
var Mr = {
    exports: {}
};

function Br() {}

function Vr() {}
Vr.resetWarningCache = Br;
Mr.exports = function() {
    function e(e, t, n, o, i, a) {
        if ("SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED" !== a) {
            var r = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
            throw r.name = "Invariant Violation", r
        }
    }

    function t() {
        return e
    }
    e.isRequired = e;
    var n = {
        array: e,
        bigint: e,
        bool: e,
        func: e,
        number: e,
        object: e,
        string: e,
        symbol: e,
        any: e,
        arrayOf: t,
        element: e,
        elementType: e,
        instanceOf: t,
        node: e,
        objectOf: t,
        oneOf: t,
        oneOfType: t,
        shape: t,
        exact: t,
        checkPropTypes: Vr,
        resetWarningCache: Br
    };
    return n.PropTypes = n, n
}();
const zr = N(Mr.exports);
var Ur = function() {
    return Ur = Object.assign || function(e) {
        for (var t, n = 1, o = arguments.length; n < o; n++)
            for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
        return e
    }, Ur.apply(this, arguments)
};

function Hr(e, t, n, o) {
    return new(n || (n = Promise))(function(i, a) {
        function r(e) {
            try {
                l(o.next(e))
            } catch (t) {
                a(t)
            }
        }

        function s(e) {
            try {
                l(o.throw(e))
            } catch (t) {
                a(t)
            }
        }

        function l(e) {
            var t;
            e.done ? i(e.value) : (t = e.value, t instanceof n ? t : new n(function(e) {
                e(t)
            })).then(r, s)
        }
        l((o = o.apply(e, t || [])).next())
    })
}

function $r(e, t) {
    var n, o, i, a = {
            label: 0,
            sent: function() {
                if (1 & i[0]) throw i[1];
                return i[1]
            },
            trys: [],
            ops: []
        },
        r = Object.create(("function" == typeof Iterator ? Iterator : Object).prototype);
    return r.next = s(0), r.throw = s(1), r.return = s(2), "function" == typeof Symbol && (r[Symbol.iterator] = function() {
        return this
    }), r;

    function s(s) {
        return function(l) {
            return function(s) {
                if (n) throw new TypeError("Generator is already executing.");
                for (; r && (r = 0, s[0] && (a = 0)), a;) try {
                    if (n = 1, o && (i = 2 & s[0] ? o.return : s[0] ? o.throw || ((i = o.return) && i.call(o), 0) : o.next) && !(i = i.call(o, s[1])).done) return i;
                    switch (o = 0, i && (s = [2 & s[0], i.value]), s[0]) {
                        case 0:
                        case 1:
                            i = s;
                            break;
                        case 4:
                            return a.label++, {
                                value: s[1],
                                done: !1
                            };
                        case 5:
                            a.label++, o = s[1], s = [0];
                            continue;
                        case 7:
                            s = a.ops.pop(), a.trys.pop();
                            continue;
                        default:
                            if (!(i = a.trys, (i = i.length > 0 && i[i.length - 1]) || 6 !== s[0] && 2 !== s[0])) {
                                a = 0;
                                continue
                            }
                            if (3 === s[0] && (!i || s[1] > i[0] && s[1] < i[3])) {
                                a.label = s[1];
                                break
                            }
                            if (6 === s[0] && a.label < i[1]) {
                                a.label = i[1], i = s;
                                break
                            }
                            if (i && a.label < i[2]) {
                                a.label = i[2], a.ops.push(s);
                                break
                            }
                            i[2] && a.ops.pop(), a.trys.pop();
                            continue
                    }
                    s = t.call(e, a)
                } catch (l) {
                    s = [6, l], o = 0
                } finally {
                    n = i = 0
                }
                if (5 & s[0]) throw s[1];
                return {
                    value: s[0] ? s[1] : void 0,
                    done: !0
                }
            }([s, l])
        }
    }
}

function qr(e, t, n) {
    if (n || 2 === arguments.length)
        for (var o, i = 0, a = t.length; i < a; i++) !o && i in t || (o || (o = Array.prototype.slice.call(t, 0, i)), o[i] = t[i]);
    return e.concat(o || Array.prototype.slice.call(t))
}
"function" == typeof SuppressedError && SuppressedError;
const Kr = new Map([
    ["1km", "application/vnd.1000minds.decision-model+xml"],
    ["3dml", "text/vnd.in3d.3dml"],
    ["3ds", "image/x-3ds"],
    ["3g2", "video/3gpp2"],
    ["3gp", "video/3gp"],
    ["3gpp", "video/3gpp"],
    ["3mf", "model/3mf"],
    ["7z", "application/x-7z-compressed"],
    ["7zip", "application/x-7z-compressed"],
    ["123", "application/vnd.lotus-1-2-3"],
    ["aab", "application/x-authorware-bin"],
    ["aac", "audio/x-acc"],
    ["aam", "application/x-authorware-map"],
    ["aas", "application/x-authorware-seg"],
    ["abw", "application/x-abiword"],
    ["ac", "application/vnd.nokia.n-gage.ac+xml"],
    ["ac3", "audio/ac3"],
    ["acc", "application/vnd.americandynamics.acc"],
    ["ace", "application/x-ace-compressed"],
    ["acu", "application/vnd.acucobol"],
    ["acutc", "application/vnd.acucorp"],
    ["adp", "audio/adpcm"],
    ["aep", "application/vnd.audiograph"],
    ["afm", "application/x-font-type1"],
    ["afp", "application/vnd.ibm.modcap"],
    ["ahead", "application/vnd.ahead.space"],
    ["ai", "application/pdf"],
    ["aif", "audio/x-aiff"],
    ["aifc", "audio/x-aiff"],
    ["aiff", "audio/x-aiff"],
    ["air", "application/vnd.adobe.air-application-installer-package+zip"],
    ["ait", "application/vnd.dvb.ait"],
    ["ami", "application/vnd.amiga.ami"],
    ["amr", "audio/amr"],
    ["apk", "application/vnd.android.package-archive"],
    ["apng", "image/apng"],
    ["appcache", "text/cache-manifest"],
    ["application", "application/x-ms-application"],
    ["apr", "application/vnd.lotus-approach"],
    ["arc", "application/x-freearc"],
    ["arj", "application/x-arj"],
    ["asc", "application/pgp-signature"],
    ["asf", "video/x-ms-asf"],
    ["asm", "text/x-asm"],
    ["aso", "application/vnd.accpac.simply.aso"],
    ["asx", "video/x-ms-asf"],
    ["atc", "application/vnd.acucorp"],
    ["atom", "application/atom+xml"],
    ["atomcat", "application/atomcat+xml"],
    ["atomdeleted", "application/atomdeleted+xml"],
    ["atomsvc", "application/atomsvc+xml"],
    ["atx", "application/vnd.antix.game-component"],
    ["au", "audio/x-au"],
    ["avi", "video/x-msvideo"],
    ["avif", "image/avif"],
    ["aw", "application/applixware"],
    ["azf", "application/vnd.airzip.filesecure.azf"],
    ["azs", "application/vnd.airzip.filesecure.azs"],
    ["azv", "image/vnd.airzip.accelerator.azv"],
    ["azw", "application/vnd.amazon.ebook"],
    ["b16", "image/vnd.pco.b16"],
    ["bat", "application/x-msdownload"],
    ["bcpio", "application/x-bcpio"],
    ["bdf", "application/x-font-bdf"],
    ["bdm", "application/vnd.syncml.dm+wbxml"],
    ["bdoc", "application/x-bdoc"],
    ["bed", "application/vnd.realvnc.bed"],
    ["bh2", "application/vnd.fujitsu.oasysprs"],
    ["bin", "application/octet-stream"],
    ["blb", "application/x-blorb"],
    ["blorb", "application/x-blorb"],
    ["bmi", "application/vnd.bmi"],
    ["bmml", "application/vnd.balsamiq.bmml+xml"],
    ["bmp", "image/bmp"],
    ["book", "application/vnd.framemaker"],
    ["box", "application/vnd.previewsystems.box"],
    ["boz", "application/x-bzip2"],
    ["bpk", "application/octet-stream"],
    ["bpmn", "application/octet-stream"],
    ["bsp", "model/vnd.valve.source.compiled-map"],
    ["btif", "image/prs.btif"],
    ["buffer", "application/octet-stream"],
    ["bz", "application/x-bzip"],
    ["bz2", "application/x-bzip2"],
    ["c", "text/x-c"],
    ["c4d", "application/vnd.clonk.c4group"],
    ["c4f", "application/vnd.clonk.c4group"],
    ["c4g", "application/vnd.clonk.c4group"],
    ["c4p", "application/vnd.clonk.c4group"],
    ["c4u", "application/vnd.clonk.c4group"],
    ["c11amc", "application/vnd.cluetrust.cartomobile-config"],
    ["c11amz", "application/vnd.cluetrust.cartomobile-config-pkg"],
    ["cab", "application/vnd.ms-cab-compressed"],
    ["caf", "audio/x-caf"],
    ["cap", "application/vnd.tcpdump.pcap"],
    ["car", "application/vnd.curl.car"],
    ["cat", "application/vnd.ms-pki.seccat"],
    ["cb7", "application/x-cbr"],
    ["cba", "application/x-cbr"],
    ["cbr", "application/x-cbr"],
    ["cbt", "application/x-cbr"],
    ["cbz", "application/x-cbr"],
    ["cc", "text/x-c"],
    ["cco", "application/x-cocoa"],
    ["cct", "application/x-director"],
    ["ccxml", "application/ccxml+xml"],
    ["cdbcmsg", "application/vnd.contact.cmsg"],
    ["cda", "application/x-cdf"],
    ["cdf", "application/x-netcdf"],
    ["cdfx", "application/cdfx+xml"],
    ["cdkey", "application/vnd.mediastation.cdkey"],
    ["cdmia", "application/cdmi-capability"],
    ["cdmic", "application/cdmi-container"],
    ["cdmid", "application/cdmi-domain"],
    ["cdmio", "application/cdmi-object"],
    ["cdmiq", "application/cdmi-queue"],
    ["cdr", "application/cdr"],
    ["cdx", "chemical/x-cdx"],
    ["cdxml", "application/vnd.chemdraw+xml"],
    ["cdy", "application/vnd.cinderella"],
    ["cer", "application/pkix-cert"],
    ["cfs", "application/x-cfs-compressed"],
    ["cgm", "image/cgm"],
    ["chat", "application/x-chat"],
    ["chm", "application/vnd.ms-htmlhelp"],
    ["chrt", "application/vnd.kde.kchart"],
    ["cif", "chemical/x-cif"],
    ["cii", "application/vnd.anser-web-certificate-issue-initiation"],
    ["cil", "application/vnd.ms-artgalry"],
    ["cjs", "application/node"],
    ["cla", "application/vnd.claymore"],
    ["class", "application/octet-stream"],
    ["clkk", "application/vnd.crick.clicker.keyboard"],
    ["clkp", "application/vnd.crick.clicker.palette"],
    ["clkt", "application/vnd.crick.clicker.template"],
    ["clkw", "application/vnd.crick.clicker.wordbank"],
    ["clkx", "application/vnd.crick.clicker"],
    ["clp", "application/x-msclip"],
    ["cmc", "application/vnd.cosmocaller"],
    ["cmdf", "chemical/x-cmdf"],
    ["cml", "chemical/x-cml"],
    ["cmp", "application/vnd.yellowriver-custom-menu"],
    ["cmx", "image/x-cmx"],
    ["cod", "application/vnd.rim.cod"],
    ["coffee", "text/coffeescript"],
    ["com", "application/x-msdownload"],
    ["conf", "text/plain"],
    ["cpio", "application/x-cpio"],
    ["cpp", "text/x-c"],
    ["cpt", "application/mac-compactpro"],
    ["crd", "application/x-mscardfile"],
    ["crl", "application/pkix-crl"],
    ["crt", "application/x-x509-ca-cert"],
    ["crx", "application/x-chrome-extension"],
    ["cryptonote", "application/vnd.rig.cryptonote"],
    ["csh", "application/x-csh"],
    ["csl", "application/vnd.citationstyles.style+xml"],
    ["csml", "chemical/x-csml"],
    ["csp", "application/vnd.commonspace"],
    ["csr", "application/octet-stream"],
    ["css", "text/css"],
    ["cst", "application/x-director"],
    ["csv", "text/csv"],
    ["cu", "application/cu-seeme"],
    ["curl", "text/vnd.curl"],
    ["cww", "application/prs.cww"],
    ["cxt", "application/x-director"],
    ["cxx", "text/x-c"],
    ["dae", "model/vnd.collada+xml"],
    ["daf", "application/vnd.mobius.daf"],
    ["dart", "application/vnd.dart"],
    ["dataless", "application/vnd.fdsn.seed"],
    ["davmount", "application/davmount+xml"],
    ["dbf", "application/vnd.dbf"],
    ["dbk", "application/docbook+xml"],
    ["dcr", "application/x-director"],
    ["dcurl", "text/vnd.curl.dcurl"],
    ["dd2", "application/vnd.oma.dd2+xml"],
    ["ddd", "application/vnd.fujixerox.ddd"],
    ["ddf", "application/vnd.syncml.dmddf+xml"],
    ["dds", "image/vnd.ms-dds"],
    ["deb", "application/x-debian-package"],
    ["def", "text/plain"],
    ["deploy", "application/octet-stream"],
    ["der", "application/x-x509-ca-cert"],
    ["dfac", "application/vnd.dreamfactory"],
    ["dgc", "application/x-dgc-compressed"],
    ["dic", "text/x-c"],
    ["dir", "application/x-director"],
    ["dis", "application/vnd.mobius.dis"],
    ["disposition-notification", "message/disposition-notification"],
    ["dist", "application/octet-stream"],
    ["distz", "application/octet-stream"],
    ["djv", "image/vnd.djvu"],
    ["djvu", "image/vnd.djvu"],
    ["dll", "application/octet-stream"],
    ["dmg", "application/x-apple-diskimage"],
    ["dmn", "application/octet-stream"],
    ["dmp", "application/vnd.tcpdump.pcap"],
    ["dms", "application/octet-stream"],
    ["dna", "application/vnd.dna"],
    ["doc", "application/msword"],
    ["docm", "application/vnd.ms-word.template.macroEnabled.12"],
    ["docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
    ["dot", "application/msword"],
    ["dotm", "application/vnd.ms-word.template.macroEnabled.12"],
    ["dotx", "application/vnd.openxmlformats-officedocument.wordprocessingml.template"],
    ["dp", "application/vnd.osgi.dp"],
    ["dpg", "application/vnd.dpgraph"],
    ["dra", "audio/vnd.dra"],
    ["drle", "image/dicom-rle"],
    ["dsc", "text/prs.lines.tag"],
    ["dssc", "application/dssc+der"],
    ["dtb", "application/x-dtbook+xml"],
    ["dtd", "application/xml-dtd"],
    ["dts", "audio/vnd.dts"],
    ["dtshd", "audio/vnd.dts.hd"],
    ["dump", "application/octet-stream"],
    ["dvb", "video/vnd.dvb.file"],
    ["dvi", "application/x-dvi"],
    ["dwd", "application/atsc-dwd+xml"],
    ["dwf", "model/vnd.dwf"],
    ["dwg", "image/vnd.dwg"],
    ["dxf", "image/vnd.dxf"],
    ["dxp", "application/vnd.spotfire.dxp"],
    ["dxr", "application/x-director"],
    ["ear", "application/java-archive"],
    ["ecelp4800", "audio/vnd.nuera.ecelp4800"],
    ["ecelp7470", "audio/vnd.nuera.ecelp7470"],
    ["ecelp9600", "audio/vnd.nuera.ecelp9600"],
    ["ecma", "application/ecmascript"],
    ["edm", "application/vnd.novadigm.edm"],
    ["edx", "application/vnd.novadigm.edx"],
    ["efif", "application/vnd.picsel"],
    ["ei6", "application/vnd.pg.osasli"],
    ["elc", "application/octet-stream"],
    ["emf", "image/emf"],
    ["eml", "message/rfc822"],
    ["emma", "application/emma+xml"],
    ["emotionml", "application/emotionml+xml"],
    ["emz", "application/x-msmetafile"],
    ["eol", "audio/vnd.digital-winds"],
    ["eot", "application/vnd.ms-fontobject"],
    ["eps", "application/postscript"],
    ["epub", "application/epub+zip"],
    ["es", "application/ecmascript"],
    ["es3", "application/vnd.eszigno3+xml"],
    ["esa", "application/vnd.osgi.subsystem"],
    ["esf", "application/vnd.epson.esf"],
    ["et3", "application/vnd.eszigno3+xml"],
    ["etx", "text/x-setext"],
    ["eva", "application/x-eva"],
    ["evy", "application/x-envoy"],
    ["exe", "application/octet-stream"],
    ["exi", "application/exi"],
    ["exp", "application/express"],
    ["exr", "image/aces"],
    ["ext", "application/vnd.novadigm.ext"],
    ["ez", "application/andrew-inset"],
    ["ez2", "application/vnd.ezpix-album"],
    ["ez3", "application/vnd.ezpix-package"],
    ["f", "text/x-fortran"],
    ["f4v", "video/mp4"],
    ["f77", "text/x-fortran"],
    ["f90", "text/x-fortran"],
    ["fbs", "image/vnd.fastbidsheet"],
    ["fcdt", "application/vnd.adobe.formscentral.fcdt"],
    ["fcs", "application/vnd.isac.fcs"],
    ["fdf", "application/vnd.fdf"],
    ["fdt", "application/fdt+xml"],
    ["fe_launch", "application/vnd.denovo.fcselayout-link"],
    ["fg5", "application/vnd.fujitsu.oasysgp"],
    ["fgd", "application/x-director"],
    ["fh", "image/x-freehand"],
    ["fh4", "image/x-freehand"],
    ["fh5", "image/x-freehand"],
    ["fh7", "image/x-freehand"],
    ["fhc", "image/x-freehand"],
    ["fig", "application/x-xfig"],
    ["fits", "image/fits"],
    ["flac", "audio/x-flac"],
    ["fli", "video/x-fli"],
    ["flo", "application/vnd.micrografx.flo"],
    ["flv", "video/x-flv"],
    ["flw", "application/vnd.kde.kivio"],
    ["flx", "text/vnd.fmi.flexstor"],
    ["fly", "text/vnd.fly"],
    ["fm", "application/vnd.framemaker"],
    ["fnc", "application/vnd.frogans.fnc"],
    ["fo", "application/vnd.software602.filler.form+xml"],
    ["for", "text/x-fortran"],
    ["fpx", "image/vnd.fpx"],
    ["frame", "application/vnd.framemaker"],
    ["fsc", "application/vnd.fsc.weblaunch"],
    ["fst", "image/vnd.fst"],
    ["ftc", "application/vnd.fluxtime.clip"],
    ["fti", "application/vnd.anser-web-funds-transfer-initiation"],
    ["fvt", "video/vnd.fvt"],
    ["fxp", "application/vnd.adobe.fxp"],
    ["fxpl", "application/vnd.adobe.fxp"],
    ["fzs", "application/vnd.fuzzysheet"],
    ["g2w", "application/vnd.geoplan"],
    ["g3", "image/g3fax"],
    ["g3w", "application/vnd.geospace"],
    ["gac", "application/vnd.groove-account"],
    ["gam", "application/x-tads"],
    ["gbr", "application/rpki-ghostbusters"],
    ["gca", "application/x-gca-compressed"],
    ["gdl", "model/vnd.gdl"],
    ["gdoc", "application/vnd.google-apps.document"],
    ["geo", "application/vnd.dynageo"],
    ["geojson", "application/geo+json"],
    ["gex", "application/vnd.geometry-explorer"],
    ["ggb", "application/vnd.geogebra.file"],
    ["ggt", "application/vnd.geogebra.tool"],
    ["ghf", "application/vnd.groove-help"],
    ["gif", "image/gif"],
    ["gim", "application/vnd.groove-identity-message"],
    ["glb", "model/gltf-binary"],
    ["gltf", "model/gltf+json"],
    ["gml", "application/gml+xml"],
    ["gmx", "application/vnd.gmx"],
    ["gnumeric", "application/x-gnumeric"],
    ["gpg", "application/gpg-keys"],
    ["gph", "application/vnd.flographit"],
    ["gpx", "application/gpx+xml"],
    ["gqf", "application/vnd.grafeq"],
    ["gqs", "application/vnd.grafeq"],
    ["gram", "application/srgs"],
    ["gramps", "application/x-gramps-xml"],
    ["gre", "application/vnd.geometry-explorer"],
    ["grv", "application/vnd.groove-injector"],
    ["grxml", "application/srgs+xml"],
    ["gsf", "application/x-font-ghostscript"],
    ["gsheet", "application/vnd.google-apps.spreadsheet"],
    ["gslides", "application/vnd.google-apps.presentation"],
    ["gtar", "application/x-gtar"],
    ["gtm", "application/vnd.groove-tool-message"],
    ["gtw", "model/vnd.gtw"],
    ["gv", "text/vnd.graphviz"],
    ["gxf", "application/gxf"],
    ["gxt", "application/vnd.geonext"],
    ["gz", "application/gzip"],
    ["gzip", "application/gzip"],
    ["h", "text/x-c"],
    ["h261", "video/h261"],
    ["h263", "video/h263"],
    ["h264", "video/h264"],
    ["hal", "application/vnd.hal+xml"],
    ["hbci", "application/vnd.hbci"],
    ["hbs", "text/x-handlebars-template"],
    ["hdd", "application/x-virtualbox-hdd"],
    ["hdf", "application/x-hdf"],
    ["heic", "image/heic"],
    ["heics", "image/heic-sequence"],
    ["heif", "image/heif"],
    ["heifs", "image/heif-sequence"],
    ["hej2", "image/hej2k"],
    ["held", "application/atsc-held+xml"],
    ["hh", "text/x-c"],
    ["hjson", "application/hjson"],
    ["hlp", "application/winhlp"],
    ["hpgl", "application/vnd.hp-hpgl"],
    ["hpid", "application/vnd.hp-hpid"],
    ["hps", "application/vnd.hp-hps"],
    ["hqx", "application/mac-binhex40"],
    ["hsj2", "image/hsj2"],
    ["htc", "text/x-component"],
    ["htke", "application/vnd.kenameaapp"],
    ["htm", "text/html"],
    ["html", "text/html"],
    ["hvd", "application/vnd.yamaha.hv-dic"],
    ["hvp", "application/vnd.yamaha.hv-voice"],
    ["hvs", "application/vnd.yamaha.hv-script"],
    ["i2g", "application/vnd.intergeo"],
    ["icc", "application/vnd.iccprofile"],
    ["ice", "x-conference/x-cooltalk"],
    ["icm", "application/vnd.iccprofile"],
    ["ico", "image/x-icon"],
    ["ics", "text/calendar"],
    ["ief", "image/ief"],
    ["ifb", "text/calendar"],
    ["ifm", "application/vnd.shana.informed.formdata"],
    ["iges", "model/iges"],
    ["igl", "application/vnd.igloader"],
    ["igm", "application/vnd.insors.igm"],
    ["igs", "model/iges"],
    ["igx", "application/vnd.micrografx.igx"],
    ["iif", "application/vnd.shana.informed.interchange"],
    ["img", "application/octet-stream"],
    ["imp", "application/vnd.accpac.simply.imp"],
    ["ims", "application/vnd.ms-ims"],
    ["in", "text/plain"],
    ["ini", "text/plain"],
    ["ink", "application/inkml+xml"],
    ["inkml", "application/inkml+xml"],
    ["install", "application/x-install-instructions"],
    ["iota", "application/vnd.astraea-software.iota"],
    ["ipfix", "application/ipfix"],
    ["ipk", "application/vnd.shana.informed.package"],
    ["irm", "application/vnd.ibm.rights-management"],
    ["irp", "application/vnd.irepository.package+xml"],
    ["iso", "application/x-iso9660-image"],
    ["itp", "application/vnd.shana.informed.formtemplate"],
    ["its", "application/its+xml"],
    ["ivp", "application/vnd.immervision-ivp"],
    ["ivu", "application/vnd.immervision-ivu"],
    ["jad", "text/vnd.sun.j2me.app-descriptor"],
    ["jade", "text/jade"],
    ["jam", "application/vnd.jam"],
    ["jar", "application/java-archive"],
    ["jardiff", "application/x-java-archive-diff"],
    ["java", "text/x-java-source"],
    ["jhc", "image/jphc"],
    ["jisp", "application/vnd.jisp"],
    ["jls", "image/jls"],
    ["jlt", "application/vnd.hp-jlyt"],
    ["jng", "image/x-jng"],
    ["jnlp", "application/x-java-jnlp-file"],
    ["joda", "application/vnd.joost.joda-archive"],
    ["jp2", "image/jp2"],
    ["jpe", "image/jpeg"],
    ["jpeg", "image/jpeg"],
    ["jpf", "image/jpx"],
    ["jpg", "image/jpeg"],
    ["jpg2", "image/jp2"],
    ["jpgm", "video/jpm"],
    ["jpgv", "video/jpeg"],
    ["jph", "image/jph"],
    ["jpm", "video/jpm"],
    ["jpx", "image/jpx"],
    ["js", "application/javascript"],
    ["json", "application/json"],
    ["json5", "application/json5"],
    ["jsonld", "application/ld+json"],
    ["jsonl", "application/jsonl"],
    ["jsonml", "application/jsonml+json"],
    ["jsx", "text/jsx"],
    ["jxr", "image/jxr"],
    ["jxra", "image/jxra"],
    ["jxrs", "image/jxrs"],
    ["jxs", "image/jxs"],
    ["jxsc", "image/jxsc"],
    ["jxsi", "image/jxsi"],
    ["jxss", "image/jxss"],
    ["kar", "audio/midi"],
    ["karbon", "application/vnd.kde.karbon"],
    ["kdb", "application/octet-stream"],
    ["kdbx", "application/x-keepass2"],
    ["key", "application/x-iwork-keynote-sffkey"],
    ["kfo", "application/vnd.kde.kformula"],
    ["kia", "application/vnd.kidspiration"],
    ["kml", "application/vnd.google-earth.kml+xml"],
    ["kmz", "application/vnd.google-earth.kmz"],
    ["kne", "application/vnd.kinar"],
    ["knp", "application/vnd.kinar"],
    ["kon", "application/vnd.kde.kontour"],
    ["kpr", "application/vnd.kde.kpresenter"],
    ["kpt", "application/vnd.kde.kpresenter"],
    ["kpxx", "application/vnd.ds-keypoint"],
    ["ksp", "application/vnd.kde.kspread"],
    ["ktr", "application/vnd.kahootz"],
    ["ktx", "image/ktx"],
    ["ktx2", "image/ktx2"],
    ["ktz", "application/vnd.kahootz"],
    ["kwd", "application/vnd.kde.kword"],
    ["kwt", "application/vnd.kde.kword"],
    ["lasxml", "application/vnd.las.las+xml"],
    ["latex", "application/x-latex"],
    ["lbd", "application/vnd.llamagraphics.life-balance.desktop"],
    ["lbe", "application/vnd.llamagraphics.life-balance.exchange+xml"],
    ["les", "application/vnd.hhe.lesson-player"],
    ["less", "text/less"],
    ["lgr", "application/lgr+xml"],
    ["lha", "application/octet-stream"],
    ["link66", "application/vnd.route66.link66+xml"],
    ["list", "text/plain"],
    ["list3820", "application/vnd.ibm.modcap"],
    ["listafp", "application/vnd.ibm.modcap"],
    ["litcoffee", "text/coffeescript"],
    ["lnk", "application/x-ms-shortcut"],
    ["log", "text/plain"],
    ["lostxml", "application/lost+xml"],
    ["lrf", "application/octet-stream"],
    ["lrm", "application/vnd.ms-lrm"],
    ["ltf", "application/vnd.frogans.ltf"],
    ["lua", "text/x-lua"],
    ["luac", "application/x-lua-bytecode"],
    ["lvp", "audio/vnd.lucent.voice"],
    ["lwp", "application/vnd.lotus-wordpro"],
    ["lzh", "application/octet-stream"],
    ["m1v", "video/mpeg"],
    ["m2a", "audio/mpeg"],
    ["m2v", "video/mpeg"],
    ["m3a", "audio/mpeg"],
    ["m3u", "text/plain"],
    ["m3u8", "application/vnd.apple.mpegurl"],
    ["m4a", "audio/x-m4a"],
    ["m4p", "application/mp4"],
    ["m4s", "video/iso.segment"],
    ["m4u", "application/vnd.mpegurl"],
    ["m4v", "video/x-m4v"],
    ["m13", "application/x-msmediaview"],
    ["m14", "application/x-msmediaview"],
    ["m21", "application/mp21"],
    ["ma", "application/mathematica"],
    ["mads", "application/mads+xml"],
    ["maei", "application/mmt-aei+xml"],
    ["mag", "application/vnd.ecowin.chart"],
    ["maker", "application/vnd.framemaker"],
    ["man", "text/troff"],
    ["manifest", "text/cache-manifest"],
    ["map", "application/json"],
    ["mar", "application/octet-stream"],
    ["markdown", "text/markdown"],
    ["mathml", "application/mathml+xml"],
    ["mb", "application/mathematica"],
    ["mbk", "application/vnd.mobius.mbk"],
    ["mbox", "application/mbox"],
    ["mc1", "application/vnd.medcalcdata"],
    ["mcd", "application/vnd.mcd"],
    ["mcurl", "text/vnd.curl.mcurl"],
    ["md", "text/markdown"],
    ["mdb", "application/x-msaccess"],
    ["mdi", "image/vnd.ms-modi"],
    ["mdx", "text/mdx"],
    ["me", "text/troff"],
    ["mesh", "model/mesh"],
    ["meta4", "application/metalink4+xml"],
    ["metalink", "application/metalink+xml"],
    ["mets", "application/mets+xml"],
    ["mfm", "application/vnd.mfmp"],
    ["mft", "application/rpki-manifest"],
    ["mgp", "application/vnd.osgeo.mapguide.package"],
    ["mgz", "application/vnd.proteus.magazine"],
    ["mid", "audio/midi"],
    ["midi", "audio/midi"],
    ["mie", "application/x-mie"],
    ["mif", "application/vnd.mif"],
    ["mime", "message/rfc822"],
    ["mj2", "video/mj2"],
    ["mjp2", "video/mj2"],
    ["mjs", "application/javascript"],
    ["mk3d", "video/x-matroska"],
    ["mka", "audio/x-matroska"],
    ["mkd", "text/x-markdown"],
    ["mks", "video/x-matroska"],
    ["mkv", "video/x-matroska"],
    ["mlp", "application/vnd.dolby.mlp"],
    ["mmd", "application/vnd.chipnuts.karaoke-mmd"],
    ["mmf", "application/vnd.smaf"],
    ["mml", "text/mathml"],
    ["mmr", "image/vnd.fujixerox.edmics-mmr"],
    ["mng", "video/x-mng"],
    ["mny", "application/x-msmoney"],
    ["mobi", "application/x-mobipocket-ebook"],
    ["mods", "application/mods+xml"],
    ["mov", "video/quicktime"],
    ["movie", "video/x-sgi-movie"],
    ["mp2", "audio/mpeg"],
    ["mp2a", "audio/mpeg"],
    ["mp3", "audio/mpeg"],
    ["mp4", "video/mp4"],
    ["mp4a", "audio/mp4"],
    ["mp4s", "application/mp4"],
    ["mp4v", "video/mp4"],
    ["mp21", "application/mp21"],
    ["mpc", "application/vnd.mophun.certificate"],
    ["mpd", "application/dash+xml"],
    ["mpe", "video/mpeg"],
    ["mpeg", "video/mpeg"],
    ["mpg", "video/mpeg"],
    ["mpg4", "video/mp4"],
    ["mpga", "audio/mpeg"],
    ["mpkg", "application/vnd.apple.installer+xml"],
    ["mpm", "application/vnd.blueice.multipass"],
    ["mpn", "application/vnd.mophun.application"],
    ["mpp", "application/vnd.ms-project"],
    ["mpt", "application/vnd.ms-project"],
    ["mpy", "application/vnd.ibm.minipay"],
    ["mqy", "application/vnd.mobius.mqy"],
    ["mrc", "application/marc"],
    ["mrcx", "application/marcxml+xml"],
    ["ms", "text/troff"],
    ["mscml", "application/mediaservercontrol+xml"],
    ["mseed", "application/vnd.fdsn.mseed"],
    ["mseq", "application/vnd.mseq"],
    ["msf", "application/vnd.epson.msf"],
    ["msg", "application/vnd.ms-outlook"],
    ["msh", "model/mesh"],
    ["msi", "application/x-msdownload"],
    ["msl", "application/vnd.mobius.msl"],
    ["msm", "application/octet-stream"],
    ["msp", "application/octet-stream"],
    ["msty", "application/vnd.muvee.style"],
    ["mtl", "model/mtl"],
    ["mts", "model/vnd.mts"],
    ["mus", "application/vnd.musician"],
    ["musd", "application/mmt-usd+xml"],
    ["musicxml", "application/vnd.recordare.musicxml+xml"],
    ["mvb", "application/x-msmediaview"],
    ["mvt", "application/vnd.mapbox-vector-tile"],
    ["mwf", "application/vnd.mfer"],
    ["mxf", "application/mxf"],
    ["mxl", "application/vnd.recordare.musicxml"],
    ["mxmf", "audio/mobile-xmf"],
    ["mxml", "application/xv+xml"],
    ["mxs", "application/vnd.triscape.mxs"],
    ["mxu", "video/vnd.mpegurl"],
    ["n-gage", "application/vnd.nokia.n-gage.symbian.install"],
    ["n3", "text/n3"],
    ["nb", "application/mathematica"],
    ["nbp", "application/vnd.wolfram.player"],
    ["nc", "application/x-netcdf"],
    ["ncx", "application/x-dtbncx+xml"],
    ["nfo", "text/x-nfo"],
    ["ngdat", "application/vnd.nokia.n-gage.data"],
    ["nitf", "application/vnd.nitf"],
    ["nlu", "application/vnd.neurolanguage.nlu"],
    ["nml", "application/vnd.enliven"],
    ["nnd", "application/vnd.noblenet-directory"],
    ["nns", "application/vnd.noblenet-sealer"],
    ["nnw", "application/vnd.noblenet-web"],
    ["npx", "image/vnd.net-fpx"],
    ["nq", "application/n-quads"],
    ["nsc", "application/x-conference"],
    ["nsf", "application/vnd.lotus-notes"],
    ["nt", "application/n-triples"],
    ["ntf", "application/vnd.nitf"],
    ["numbers", "application/x-iwork-numbers-sffnumbers"],
    ["nzb", "application/x-nzb"],
    ["oa2", "application/vnd.fujitsu.oasys2"],
    ["oa3", "application/vnd.fujitsu.oasys3"],
    ["oas", "application/vnd.fujitsu.oasys"],
    ["obd", "application/x-msbinder"],
    ["obgx", "application/vnd.openblox.game+xml"],
    ["obj", "model/obj"],
    ["oda", "application/oda"],
    ["odb", "application/vnd.oasis.opendocument.database"],
    ["odc", "application/vnd.oasis.opendocument.chart"],
    ["odf", "application/vnd.oasis.opendocument.formula"],
    ["odft", "application/vnd.oasis.opendocument.formula-template"],
    ["odg", "application/vnd.oasis.opendocument.graphics"],
    ["odi", "application/vnd.oasis.opendocument.image"],
    ["odm", "application/vnd.oasis.opendocument.text-master"],
    ["odp", "application/vnd.oasis.opendocument.presentation"],
    ["ods", "application/vnd.oasis.opendocument.spreadsheet"],
    ["odt", "application/vnd.oasis.opendocument.text"],
    ["oga", "audio/ogg"],
    ["ogex", "model/vnd.opengex"],
    ["ogg", "audio/ogg"],
    ["ogv", "video/ogg"],
    ["ogx", "application/ogg"],
    ["omdoc", "application/omdoc+xml"],
    ["onepkg", "application/onenote"],
    ["onetmp", "application/onenote"],
    ["onetoc", "application/onenote"],
    ["onetoc2", "application/onenote"],
    ["opf", "application/oebps-package+xml"],
    ["opml", "text/x-opml"],
    ["oprc", "application/vnd.palm"],
    ["opus", "audio/ogg"],
    ["org", "text/x-org"],
    ["osf", "application/vnd.yamaha.openscoreformat"],
    ["osfpvg", "application/vnd.yamaha.openscoreformat.osfpvg+xml"],
    ["osm", "application/vnd.openstreetmap.data+xml"],
    ["otc", "application/vnd.oasis.opendocument.chart-template"],
    ["otf", "font/otf"],
    ["otg", "application/vnd.oasis.opendocument.graphics-template"],
    ["oth", "application/vnd.oasis.opendocument.text-web"],
    ["oti", "application/vnd.oasis.opendocument.image-template"],
    ["otp", "application/vnd.oasis.opendocument.presentation-template"],
    ["ots", "application/vnd.oasis.opendocument.spreadsheet-template"],
    ["ott", "application/vnd.oasis.opendocument.text-template"],
    ["ova", "application/x-virtualbox-ova"],
    ["ovf", "application/x-virtualbox-ovf"],
    ["owl", "application/rdf+xml"],
    ["oxps", "application/oxps"],
    ["oxt", "application/vnd.openofficeorg.extension"],
    ["p", "text/x-pascal"],
    ["p7a", "application/x-pkcs7-signature"],
    ["p7b", "application/x-pkcs7-certificates"],
    ["p7c", "application/pkcs7-mime"],
    ["p7m", "application/pkcs7-mime"],
    ["p7r", "application/x-pkcs7-certreqresp"],
    ["p7s", "application/pkcs7-signature"],
    ["p8", "application/pkcs8"],
    ["p10", "application/x-pkcs10"],
    ["p12", "application/x-pkcs12"],
    ["pac", "application/x-ns-proxy-autoconfig"],
    ["pages", "application/x-iwork-pages-sffpages"],
    ["pas", "text/x-pascal"],
    ["paw", "application/vnd.pawaafile"],
    ["pbd", "application/vnd.powerbuilder6"],
    ["pbm", "image/x-portable-bitmap"],
    ["pcap", "application/vnd.tcpdump.pcap"],
    ["pcf", "application/x-font-pcf"],
    ["pcl", "application/vnd.hp-pcl"],
    ["pclxl", "application/vnd.hp-pclxl"],
    ["pct", "image/x-pict"],
    ["pcurl", "application/vnd.curl.pcurl"],
    ["pcx", "image/x-pcx"],
    ["pdb", "application/x-pilot"],
    ["pde", "text/x-processing"],
    ["pdf", "application/pdf"],
    ["pem", "application/x-x509-user-cert"],
    ["pfa", "application/x-font-type1"],
    ["pfb", "application/x-font-type1"],
    ["pfm", "application/x-font-type1"],
    ["pfr", "application/font-tdpfr"],
    ["pfx", "application/x-pkcs12"],
    ["pgm", "image/x-portable-graymap"],
    ["pgn", "application/x-chess-pgn"],
    ["pgp", "application/pgp"],
    ["php", "application/x-httpd-php"],
    ["php3", "application/x-httpd-php"],
    ["php4", "application/x-httpd-php"],
    ["phps", "application/x-httpd-php-source"],
    ["phtml", "application/x-httpd-php"],
    ["pic", "image/x-pict"],
    ["pkg", "application/octet-stream"],
    ["pki", "application/pkixcmp"],
    ["pkipath", "application/pkix-pkipath"],
    ["pkpass", "application/vnd.apple.pkpass"],
    ["pl", "application/x-perl"],
    ["plb", "application/vnd.3gpp.pic-bw-large"],
    ["plc", "application/vnd.mobius.plc"],
    ["plf", "application/vnd.pocketlearn"],
    ["pls", "application/pls+xml"],
    ["pm", "application/x-perl"],
    ["pml", "application/vnd.ctc-posml"],
    ["png", "image/png"],
    ["pnm", "image/x-portable-anymap"],
    ["portpkg", "application/vnd.macports.portpkg"],
    ["pot", "application/vnd.ms-powerpoint"],
    ["potm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
    ["potx", "application/vnd.openxmlformats-officedocument.presentationml.template"],
    ["ppa", "application/vnd.ms-powerpoint"],
    ["ppam", "application/vnd.ms-powerpoint.addin.macroEnabled.12"],
    ["ppd", "application/vnd.cups-ppd"],
    ["ppm", "image/x-portable-pixmap"],
    ["pps", "application/vnd.ms-powerpoint"],
    ["ppsm", "application/vnd.ms-powerpoint.slideshow.macroEnabled.12"],
    ["ppsx", "application/vnd.openxmlformats-officedocument.presentationml.slideshow"],
    ["ppt", "application/powerpoint"],
    ["pptm", "application/vnd.ms-powerpoint.presentation.macroEnabled.12"],
    ["pptx", "application/vnd.openxmlformats-officedocument.presentationml.presentation"],
    ["pqa", "application/vnd.palm"],
    ["prc", "application/x-pilot"],
    ["pre", "application/vnd.lotus-freelance"],
    ["prf", "application/pics-rules"],
    ["provx", "application/provenance+xml"],
    ["ps", "application/postscript"],
    ["psb", "application/vnd.3gpp.pic-bw-small"],
    ["psd", "application/x-photoshop"],
    ["psf", "application/x-font-linux-psf"],
    ["pskcxml", "application/pskc+xml"],
    ["pti", "image/prs.pti"],
    ["ptid", "application/vnd.pvi.ptid1"],
    ["pub", "application/x-mspublisher"],
    ["pvb", "application/vnd.3gpp.pic-bw-var"],
    ["pwn", "application/vnd.3m.post-it-notes"],
    ["pya", "audio/vnd.ms-playready.media.pya"],
    ["pyv", "video/vnd.ms-playready.media.pyv"],
    ["qam", "application/vnd.epson.quickanime"],
    ["qbo", "application/vnd.intu.qbo"],
    ["qfx", "application/vnd.intu.qfx"],
    ["qps", "application/vnd.publishare-delta-tree"],
    ["qt", "video/quicktime"],
    ["qwd", "application/vnd.quark.quarkxpress"],
    ["qwt", "application/vnd.quark.quarkxpress"],
    ["qxb", "application/vnd.quark.quarkxpress"],
    ["qxd", "application/vnd.quark.quarkxpress"],
    ["qxl", "application/vnd.quark.quarkxpress"],
    ["qxt", "application/vnd.quark.quarkxpress"],
    ["ra", "audio/x-realaudio"],
    ["ram", "audio/x-pn-realaudio"],
    ["raml", "application/raml+yaml"],
    ["rapd", "application/route-apd+xml"],
    ["rar", "application/x-rar"],
    ["ras", "image/x-cmu-raster"],
    ["rcprofile", "application/vnd.ipunplugged.rcprofile"],
    ["rdf", "application/rdf+xml"],
    ["rdz", "application/vnd.data-vision.rdz"],
    ["relo", "application/p2p-overlay+xml"],
    ["rep", "application/vnd.businessobjects"],
    ["res", "application/x-dtbresource+xml"],
    ["rgb", "image/x-rgb"],
    ["rif", "application/reginfo+xml"],
    ["rip", "audio/vnd.rip"],
    ["ris", "application/x-research-info-systems"],
    ["rl", "application/resource-lists+xml"],
    ["rlc", "image/vnd.fujixerox.edmics-rlc"],
    ["rld", "application/resource-lists-diff+xml"],
    ["rm", "audio/x-pn-realaudio"],
    ["rmi", "audio/midi"],
    ["rmp", "audio/x-pn-realaudio-plugin"],
    ["rms", "application/vnd.jcp.javame.midlet-rms"],
    ["rmvb", "application/vnd.rn-realmedia-vbr"],
    ["rnc", "application/relax-ng-compact-syntax"],
    ["rng", "application/xml"],
    ["roa", "application/rpki-roa"],
    ["roff", "text/troff"],
    ["rp9", "application/vnd.cloanto.rp9"],
    ["rpm", "audio/x-pn-realaudio-plugin"],
    ["rpss", "application/vnd.nokia.radio-presets"],
    ["rpst", "application/vnd.nokia.radio-preset"],
    ["rq", "application/sparql-query"],
    ["rs", "application/rls-services+xml"],
    ["rsa", "application/x-pkcs7"],
    ["rsat", "application/atsc-rsat+xml"],
    ["rsd", "application/rsd+xml"],
    ["rsheet", "application/urc-ressheet+xml"],
    ["rss", "application/rss+xml"],
    ["rtf", "text/rtf"],
    ["rtx", "text/richtext"],
    ["run", "application/x-makeself"],
    ["rusd", "application/route-usd+xml"],
    ["rv", "video/vnd.rn-realvideo"],
    ["s", "text/x-asm"],
    ["s3m", "audio/s3m"],
    ["saf", "application/vnd.yamaha.smaf-audio"],
    ["sass", "text/x-sass"],
    ["sbml", "application/sbml+xml"],
    ["sc", "application/vnd.ibm.secure-container"],
    ["scd", "application/x-msschedule"],
    ["scm", "application/vnd.lotus-screencam"],
    ["scq", "application/scvp-cv-request"],
    ["scs", "application/scvp-cv-response"],
    ["scss", "text/x-scss"],
    ["scurl", "text/vnd.curl.scurl"],
    ["sda", "application/vnd.stardivision.draw"],
    ["sdc", "application/vnd.stardivision.calc"],
    ["sdd", "application/vnd.stardivision.impress"],
    ["sdkd", "application/vnd.solent.sdkm+xml"],
    ["sdkm", "application/vnd.solent.sdkm+xml"],
    ["sdp", "application/sdp"],
    ["sdw", "application/vnd.stardivision.writer"],
    ["sea", "application/octet-stream"],
    ["see", "application/vnd.seemail"],
    ["seed", "application/vnd.fdsn.seed"],
    ["sema", "application/vnd.sema"],
    ["semd", "application/vnd.semd"],
    ["semf", "application/vnd.semf"],
    ["senmlx", "application/senml+xml"],
    ["sensmlx", "application/sensml+xml"],
    ["ser", "application/java-serialized-object"],
    ["setpay", "application/set-payment-initiation"],
    ["setreg", "application/set-registration-initiation"],
    ["sfd-hdstx", "application/vnd.hydrostatix.sof-data"],
    ["sfs", "application/vnd.spotfire.sfs"],
    ["sfv", "text/x-sfv"],
    ["sgi", "image/sgi"],
    ["sgl", "application/vnd.stardivision.writer-global"],
    ["sgm", "text/sgml"],
    ["sgml", "text/sgml"],
    ["sh", "application/x-sh"],
    ["shar", "application/x-shar"],
    ["shex", "text/shex"],
    ["shf", "application/shf+xml"],
    ["shtml", "text/html"],
    ["sid", "image/x-mrsid-image"],
    ["sieve", "application/sieve"],
    ["sig", "application/pgp-signature"],
    ["sil", "audio/silk"],
    ["silo", "model/mesh"],
    ["sis", "application/vnd.symbian.install"],
    ["sisx", "application/vnd.symbian.install"],
    ["sit", "application/x-stuffit"],
    ["sitx", "application/x-stuffitx"],
    ["siv", "application/sieve"],
    ["skd", "application/vnd.koan"],
    ["skm", "application/vnd.koan"],
    ["skp", "application/vnd.koan"],
    ["skt", "application/vnd.koan"],
    ["sldm", "application/vnd.ms-powerpoint.slide.macroenabled.12"],
    ["sldx", "application/vnd.openxmlformats-officedocument.presentationml.slide"],
    ["slim", "text/slim"],
    ["slm", "text/slim"],
    ["sls", "application/route-s-tsid+xml"],
    ["slt", "application/vnd.epson.salt"],
    ["sm", "application/vnd.stepmania.stepchart"],
    ["smf", "application/vnd.stardivision.math"],
    ["smi", "application/smil"],
    ["smil", "application/smil"],
    ["smv", "video/x-smv"],
    ["smzip", "application/vnd.stepmania.package"],
    ["snd", "audio/basic"],
    ["snf", "application/x-font-snf"],
    ["so", "application/octet-stream"],
    ["spc", "application/x-pkcs7-certificates"],
    ["spdx", "text/spdx"],
    ["spf", "application/vnd.yamaha.smaf-phrase"],
    ["spl", "application/x-futuresplash"],
    ["spot", "text/vnd.in3d.spot"],
    ["spp", "application/scvp-vp-response"],
    ["spq", "application/scvp-vp-request"],
    ["spx", "audio/ogg"],
    ["sql", "application/x-sql"],
    ["src", "application/x-wais-source"],
    ["srt", "application/x-subrip"],
    ["sru", "application/sru+xml"],
    ["srx", "application/sparql-results+xml"],
    ["ssdl", "application/ssdl+xml"],
    ["sse", "application/vnd.kodak-descriptor"],
    ["ssf", "application/vnd.epson.ssf"],
    ["ssml", "application/ssml+xml"],
    ["sst", "application/octet-stream"],
    ["st", "application/vnd.sailingtracker.track"],
    ["stc", "application/vnd.sun.xml.calc.template"],
    ["std", "application/vnd.sun.xml.draw.template"],
    ["stf", "application/vnd.wt.stf"],
    ["sti", "application/vnd.sun.xml.impress.template"],
    ["stk", "application/hyperstudio"],
    ["stl", "model/stl"],
    ["stpx", "model/step+xml"],
    ["stpxz", "model/step-xml+zip"],
    ["stpz", "model/step+zip"],
    ["str", "application/vnd.pg.format"],
    ["stw", "application/vnd.sun.xml.writer.template"],
    ["styl", "text/stylus"],
    ["stylus", "text/stylus"],
    ["sub", "text/vnd.dvb.subtitle"],
    ["sus", "application/vnd.sus-calendar"],
    ["susp", "application/vnd.sus-calendar"],
    ["sv4cpio", "application/x-sv4cpio"],
    ["sv4crc", "application/x-sv4crc"],
    ["svc", "application/vnd.dvb.service"],
    ["svd", "application/vnd.svd"],
    ["svg", "image/svg+xml"],
    ["svgz", "image/svg+xml"],
    ["swa", "application/x-director"],
    ["swf", "application/x-shockwave-flash"],
    ["swi", "application/vnd.aristanetworks.swi"],
    ["swidtag", "application/swid+xml"],
    ["sxc", "application/vnd.sun.xml.calc"],
    ["sxd", "application/vnd.sun.xml.draw"],
    ["sxg", "application/vnd.sun.xml.writer.global"],
    ["sxi", "application/vnd.sun.xml.impress"],
    ["sxm", "application/vnd.sun.xml.math"],
    ["sxw", "application/vnd.sun.xml.writer"],
    ["t", "text/troff"],
    ["t3", "application/x-t3vm-image"],
    ["t38", "image/t38"],
    ["taglet", "application/vnd.mynfc"],
    ["tao", "application/vnd.tao.intent-module-archive"],
    ["tap", "image/vnd.tencent.tap"],
    ["tar", "application/x-tar"],
    ["tcap", "application/vnd.3gpp2.tcap"],
    ["tcl", "application/x-tcl"],
    ["td", "application/urc-targetdesc+xml"],
    ["teacher", "application/vnd.smart.teacher"],
    ["tei", "application/tei+xml"],
    ["teicorpus", "application/tei+xml"],
    ["tex", "application/x-tex"],
    ["texi", "application/x-texinfo"],
    ["texinfo", "application/x-texinfo"],
    ["text", "text/plain"],
    ["tfi", "application/thraud+xml"],
    ["tfm", "application/x-tex-tfm"],
    ["tfx", "image/tiff-fx"],
    ["tga", "image/x-tga"],
    ["tgz", "application/x-tar"],
    ["thmx", "application/vnd.ms-officetheme"],
    ["tif", "image/tiff"],
    ["tiff", "image/tiff"],
    ["tk", "application/x-tcl"],
    ["tmo", "application/vnd.tmobile-livetv"],
    ["toml", "application/toml"],
    ["torrent", "application/x-bittorrent"],
    ["tpl", "application/vnd.groove-tool-template"],
    ["tpt", "application/vnd.trid.tpt"],
    ["tr", "text/troff"],
    ["tra", "application/vnd.trueapp"],
    ["trig", "application/trig"],
    ["trm", "application/x-msterminal"],
    ["ts", "video/mp2t"],
    ["tsd", "application/timestamped-data"],
    ["tsv", "text/tab-separated-values"],
    ["ttc", "font/collection"],
    ["ttf", "font/ttf"],
    ["ttl", "text/turtle"],
    ["ttml", "application/ttml+xml"],
    ["twd", "application/vnd.simtech-mindmapper"],
    ["twds", "application/vnd.simtech-mindmapper"],
    ["txd", "application/vnd.genomatix.tuxedo"],
    ["txf", "application/vnd.mobius.txf"],
    ["txt", "text/plain"],
    ["u8dsn", "message/global-delivery-status"],
    ["u8hdr", "message/global-headers"],
    ["u8mdn", "message/global-disposition-notification"],
    ["u8msg", "message/global"],
    ["u32", "application/x-authorware-bin"],
    ["ubj", "application/ubjson"],
    ["udeb", "application/x-debian-package"],
    ["ufd", "application/vnd.ufdl"],
    ["ufdl", "application/vnd.ufdl"],
    ["ulx", "application/x-glulx"],
    ["umj", "application/vnd.umajin"],
    ["unityweb", "application/vnd.unity"],
    ["uoml", "application/vnd.uoml+xml"],
    ["uri", "text/uri-list"],
    ["uris", "text/uri-list"],
    ["urls", "text/uri-list"],
    ["usdz", "model/vnd.usdz+zip"],
    ["ustar", "application/x-ustar"],
    ["utz", "application/vnd.uiq.theme"],
    ["uu", "text/x-uuencode"],
    ["uva", "audio/vnd.dece.audio"],
    ["uvd", "application/vnd.dece.data"],
    ["uvf", "application/vnd.dece.data"],
    ["uvg", "image/vnd.dece.graphic"],
    ["uvh", "video/vnd.dece.hd"],
    ["uvi", "image/vnd.dece.graphic"],
    ["uvm", "video/vnd.dece.mobile"],
    ["uvp", "video/vnd.dece.pd"],
    ["uvs", "video/vnd.dece.sd"],
    ["uvt", "application/vnd.dece.ttml+xml"],
    ["uvu", "video/vnd.uvvu.mp4"],
    ["uvv", "video/vnd.dece.video"],
    ["uvva", "audio/vnd.dece.audio"],
    ["uvvd", "application/vnd.dece.data"],
    ["uvvf", "application/vnd.dece.data"],
    ["uvvg", "image/vnd.dece.graphic"],
    ["uvvh", "video/vnd.dece.hd"],
    ["uvvi", "image/vnd.dece.graphic"],
    ["uvvm", "video/vnd.dece.mobile"],
    ["uvvp", "video/vnd.dece.pd"],
    ["uvvs", "video/vnd.dece.sd"],
    ["uvvt", "application/vnd.dece.ttml+xml"],
    ["uvvu", "video/vnd.uvvu.mp4"],
    ["uvvv", "video/vnd.dece.video"],
    ["uvvx", "application/vnd.dece.unspecified"],
    ["uvvz", "application/vnd.dece.zip"],
    ["uvx", "application/vnd.dece.unspecified"],
    ["uvz", "application/vnd.dece.zip"],
    ["vbox", "application/x-virtualbox-vbox"],
    ["vbox-extpack", "application/x-virtualbox-vbox-extpack"],
    ["vcard", "text/vcard"],
    ["vcd", "application/x-cdlink"],
    ["vcf", "text/x-vcard"],
    ["vcg", "application/vnd.groove-vcard"],
    ["vcs", "text/x-vcalendar"],
    ["vcx", "application/vnd.vcx"],
    ["vdi", "application/x-virtualbox-vdi"],
    ["vds", "model/vnd.sap.vds"],
    ["vhd", "application/x-virtualbox-vhd"],
    ["vis", "application/vnd.visionary"],
    ["viv", "video/vnd.vivo"],
    ["vlc", "application/videolan"],
    ["vmdk", "application/x-virtualbox-vmdk"],
    ["vob", "video/x-ms-vob"],
    ["vor", "application/vnd.stardivision.writer"],
    ["vox", "application/x-authorware-bin"],
    ["vrml", "model/vrml"],
    ["vsd", "application/vnd.visio"],
    ["vsf", "application/vnd.vsf"],
    ["vss", "application/vnd.visio"],
    ["vst", "application/vnd.visio"],
    ["vsw", "application/vnd.visio"],
    ["vtf", "image/vnd.valve.source.texture"],
    ["vtt", "text/vtt"],
    ["vtu", "model/vnd.vtu"],
    ["vxml", "application/voicexml+xml"],
    ["w3d", "application/x-director"],
    ["wad", "application/x-doom"],
    ["wadl", "application/vnd.sun.wadl+xml"],
    ["war", "application/java-archive"],
    ["wasm", "application/wasm"],
    ["wav", "audio/x-wav"],
    ["wax", "audio/x-ms-wax"],
    ["wbmp", "image/vnd.wap.wbmp"],
    ["wbs", "application/vnd.criticaltools.wbs+xml"],
    ["wbxml", "application/wbxml"],
    ["wcm", "application/vnd.ms-works"],
    ["wdb", "application/vnd.ms-works"],
    ["wdp", "image/vnd.ms-photo"],
    ["weba", "audio/webm"],
    ["webapp", "application/x-web-app-manifest+json"],
    ["webm", "video/webm"],
    ["webmanifest", "application/manifest+json"],
    ["webp", "image/webp"],
    ["wg", "application/vnd.pmi.widget"],
    ["wgt", "application/widget"],
    ["wks", "application/vnd.ms-works"],
    ["wm", "video/x-ms-wm"],
    ["wma", "audio/x-ms-wma"],
    ["wmd", "application/x-ms-wmd"],
    ["wmf", "image/wmf"],
    ["wml", "text/vnd.wap.wml"],
    ["wmlc", "application/wmlc"],
    ["wmls", "text/vnd.wap.wmlscript"],
    ["wmlsc", "application/vnd.wap.wmlscriptc"],
    ["wmv", "video/x-ms-wmv"],
    ["wmx", "video/x-ms-wmx"],
    ["wmz", "application/x-msmetafile"],
    ["woff", "font/woff"],
    ["woff2", "font/woff2"],
    ["word", "application/msword"],
    ["wpd", "application/vnd.wordperfect"],
    ["wpl", "application/vnd.ms-wpl"],
    ["wps", "application/vnd.ms-works"],
    ["wqd", "application/vnd.wqd"],
    ["wri", "application/x-mswrite"],
    ["wrl", "model/vrml"],
    ["wsc", "message/vnd.wfa.wsc"],
    ["wsdl", "application/wsdl+xml"],
    ["wspolicy", "application/wspolicy+xml"],
    ["wtb", "application/vnd.webturbo"],
    ["wvx", "video/x-ms-wvx"],
    ["x3d", "model/x3d+xml"],
    ["x3db", "model/x3d+fastinfoset"],
    ["x3dbz", "model/x3d+binary"],
    ["x3dv", "model/x3d-vrml"],
    ["x3dvz", "model/x3d+vrml"],
    ["x3dz", "model/x3d+xml"],
    ["x32", "application/x-authorware-bin"],
    ["x_b", "model/vnd.parasolid.transmit.binary"],
    ["x_t", "model/vnd.parasolid.transmit.text"],
    ["xaml", "application/xaml+xml"],
    ["xap", "application/x-silverlight-app"],
    ["xar", "application/vnd.xara"],
    ["xav", "application/xcap-att+xml"],
    ["xbap", "application/x-ms-xbap"],
    ["xbd", "application/vnd.fujixerox.docuworks.binder"],
    ["xbm", "image/x-xbitmap"],
    ["xca", "application/xcap-caps+xml"],
    ["xcs", "application/calendar+xml"],
    ["xdf", "application/xcap-diff+xml"],
    ["xdm", "application/vnd.syncml.dm+xml"],
    ["xdp", "application/vnd.adobe.xdp+xml"],
    ["xdssc", "application/dssc+xml"],
    ["xdw", "application/vnd.fujixerox.docuworks"],
    ["xel", "application/xcap-el+xml"],
    ["xenc", "application/xenc+xml"],
    ["xer", "application/patch-ops-error+xml"],
    ["xfdf", "application/vnd.adobe.xfdf"],
    ["xfdl", "application/vnd.xfdl"],
    ["xht", "application/xhtml+xml"],
    ["xhtml", "application/xhtml+xml"],
    ["xhvml", "application/xv+xml"],
    ["xif", "image/vnd.xiff"],
    ["xl", "application/excel"],
    ["xla", "application/vnd.ms-excel"],
    ["xlam", "application/vnd.ms-excel.addin.macroEnabled.12"],
    ["xlc", "application/vnd.ms-excel"],
    ["xlf", "application/xliff+xml"],
    ["xlm", "application/vnd.ms-excel"],
    ["xls", "application/vnd.ms-excel"],
    ["xlsb", "application/vnd.ms-excel.sheet.binary.macroEnabled.12"],
    ["xlsm", "application/vnd.ms-excel.sheet.macroEnabled.12"],
    ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
    ["xlt", "application/vnd.ms-excel"],
    ["xltm", "application/vnd.ms-excel.template.macroEnabled.12"],
    ["xltx", "application/vnd.openxmlformats-officedocument.spreadsheetml.template"],
    ["xlw", "application/vnd.ms-excel"],
    ["xm", "audio/xm"],
    ["xml", "application/xml"],
    ["xns", "application/xcap-ns+xml"],
    ["xo", "application/vnd.olpc-sugar"],
    ["xop", "application/xop+xml"],
    ["xpi", "application/x-xpinstall"],
    ["xpl", "application/xproc+xml"],
    ["xpm", "image/x-xpixmap"],
    ["xpr", "application/vnd.is-xpr"],
    ["xps", "application/vnd.ms-xpsdocument"],
    ["xpw", "application/vnd.intercon.formnet"],
    ["xpx", "application/vnd.intercon.formnet"],
    ["xsd", "application/xml"],
    ["xsl", "application/xml"],
    ["xslt", "application/xslt+xml"],
    ["xsm", "application/vnd.syncml+xml"],
    ["xspf", "application/xspf+xml"],
    ["xul", "application/vnd.mozilla.xul+xml"],
    ["xvm", "application/xv+xml"],
    ["xvml", "application/xv+xml"],
    ["xwd", "image/x-xwindowdump"],
    ["xyz", "chemical/x-xyz"],
    ["xz", "application/x-xz"],
    ["yaml", "text/yaml"],
    ["yang", "application/yang"],
    ["yin", "application/yin+xml"],
    ["yml", "text/yaml"],
    ["ymp", "text/x-suse-ymp"],
    ["z", "application/x-compress"],
    ["z1", "application/x-zmachine"],
    ["z2", "application/x-zmachine"],
    ["z3", "application/x-zmachine"],
    ["z4", "application/x-zmachine"],
    ["z5", "application/x-zmachine"],
    ["z6", "application/x-zmachine"],
    ["z7", "application/x-zmachine"],
    ["z8", "application/x-zmachine"],
    ["zaz", "application/vnd.zzazz.deck+xml"],
    ["zip", "application/zip"],
    ["zir", "application/vnd.zul"],
    ["zirz", "application/vnd.zul"],
    ["zmm", "application/vnd.handheld-entertainment+xml"],
    ["zsh", "text/x-scriptzsh"]
]);

function Wr(e, t, n) {
    const o = function(e) {
            const {
                name: t
            } = e;
            if (t && -1 !== t.lastIndexOf(".") && !e.type) {
                const n = t.split(".").pop().toLowerCase(),
                    o = Kr.get(n);
                o && Object.defineProperty(e, "type", {
                    value: o,
                    writable: !1,
                    configurable: !1,
                    enumerable: !0
                })
            }
            return e
        }(e),
        {
            webkitRelativePath: i
        } = e,
        a = "string" == typeof t ? t : "string" == typeof i && i.length > 0 ? i : `./${e.name}`;
    return "string" != typeof o.path && Zr(o, "path", a), Zr(o, "relativePath", a), o
}

function Zr(e, t, n) {
    Object.defineProperty(e, t, {
        value: n,
        writable: !1,
        configurable: !1,
        enumerable: !0
    })
}
const Gr = [".DS_Store", "Thumbs.db"];

function Jr(e) {
    return "object" == typeof e && null !== e
}

function Yr(e) {
    return e.filter(e => -1 === Gr.indexOf(e.name))
}

function Xr(e) {
    if (null === e) return [];
    const t = [];
    for (let n = 0; n < e.length; n++) {
        const o = e[n];
        t.push(o)
    }
    return t
}

function Qr(e) {
    if ("function" != typeof e.webkitGetAsEntry) return ts(e);
    const t = e.webkitGetAsEntry();
    return t && t.isDirectory ? os(t) : ts(e, t)
}

function es(e) {
    return e.reduce((e, t) => [...e, ...Array.isArray(t) ? es(t) : [t]], [])
}

function ts(e, t) {
    return Hr(this, void 0, void 0, function*() {
        var n;
        if (globalThis.isSecureContext && "function" == typeof e.getAsFileSystemHandle) {
            const t = yield e.getAsFileSystemHandle();
            if (null === t) throw new Error(`${e} is not a File`);
            if (void 0 !== t) {
                const e = yield t.getFile();
                return e.handle = t, Wr(e)
            }
        }
        const o = e.getAsFile();
        if (!o) throw new Error(`${e} is not a File`);
        return Wr(o, null !== (n = null == t ? void 0 : t.fullPath) && void 0 !== n ? n : void 0)
    })
}

function ns(e) {
    return Hr(this, void 0, void 0, function*() {
        return e.isDirectory ? os(e) : function(e) {
            return Hr(this, void 0, void 0, function*() {
                return new Promise((t, n) => {
                    e.file(n => {
                        const o = Wr(n, e.fullPath);
                        t(o)
                    }, e => {
                        n(e)
                    })
                })
            })
        }(e)
    })
}

function os(e) {
    const t = e.createReader();
    return new Promise((e, n) => {
        const o = [];
        ! function i() {
            t.readEntries(t => Hr(this, void 0, void 0, function*() {
                if (t.length) {
                    const e = Promise.all(t.map(ns));
                    o.push(e), i()
                } else try {
                    const t = yield Promise.all(o);
                    e(t)
                } catch (a) {
                    n(a)
                }
            }), e => {
                n(e)
            })
        }()
    })
}
var is = function(e, t) {
    if (e && t) {
        var n = Array.isArray(t) ? t : t.split(",");
        if (0 === n.length) return !0;
        var o = e.name || "",
            i = (e.type || "").toLowerCase(),
            a = i.replace(/\/.*$/, "");
        return n.some(function(e) {
            var t = e.trim().toLowerCase();
            return "." === t.charAt(0) ? o.toLowerCase().endsWith(t) : t.endsWith("/*") ? a === t.replace(/\/.*$/, "") : i === t
        })
    }
    return !0
};

function as(e) {
    return function(e) {
        if (Array.isArray(e)) return ps(e)
    }(e) || function(e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
    }(e) || ds(e) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}

function rs(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        t && (o = o.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, o)
    }
    return n
}

function ss(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {};
        t % 2 ? rs(Object(n), !0).forEach(function(t) {
            ls(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rs(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}

function ls(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function cs(e, t) {
    return function(e) {
        if (Array.isArray(e)) return e
    }(e) || function(e, t) {
        var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (null == n) return;
        var o, i, a = [],
            r = !0,
            s = !1;
        try {
            for (n = n.call(e); !(r = (o = n.next()).done) && (a.push(o.value), !t || a.length !== t); r = !0);
        } catch (l) {
            s = !0, i = l
        } finally {
            try {
                r || null == n.return || n.return()
            } finally {
                if (s) throw i
            }
        }
        return a
    }(e, t) || ds(e, t) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}

function ds(e, t) {
    if (e) {
        if ("string" == typeof e) return ps(e, t);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ps(e, t) : void 0
    }
}

function ps(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, o = new Array(t); n < t; n++) o[n] = e[n];
    return o
}
var us = is,
    fs = function() {
        var e = (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "").split(","),
            t = e.length > 1 ? "one of ".concat(e.join(", ")) : e[0];
        return {
            code: "file-invalid-type",
            message: "File type must be ".concat(t)
        }
    },
    ms = function(e) {
        return {
            code: "file-too-large",
            message: "File is larger than ".concat(e, " ").concat(1 === e ? "byte" : "bytes")
        }
    },
    hs = function(e) {
        return {
            code: "file-too-small",
            message: "File is smaller than ".concat(e, " ").concat(1 === e ? "byte" : "bytes")
        }
    },
    gs = {
        code: "too-many-files",
        message: "Too many files"
    };

function vs(e, t) {
    var n = "application/x-moz-file" === e.type || us(e, t) || function(e) {
        return "" === e.type && "function" == typeof e.getAsFile
    }(e);
    return [n, n ? null : fs(t)]
}

function ys(e, t, n) {
    if (bs(e.size))
        if (bs(t) && bs(n)) {
            if (e.size > n) return [!1, ms(n)];
            if (e.size < t) return [!1, hs(t)]
        } else {
            if (bs(t) && e.size < t) return [!1, hs(t)];
            if (bs(n) && e.size > n) return [!1, ms(n)]
        }
    return [!0, null]
}

function bs(e) {
    return null != e
}

function xs(e) {
    return "function" == typeof e.isPropagationStopped ? e.isPropagationStopped() : void 0 !== e.cancelBubble && e.cancelBubble
}

function ws(e) {
    return e.dataTransfer ? Array.prototype.some.call(e.dataTransfer.types, function(e) {
        return "Files" === e || "application/x-moz-file" === e
    }) : !!e.target && !!e.target.files
}

function Cs(e) {
    e.preventDefault()
}

function Ss() {
    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return function(e) {
        for (var n = arguments.length, o = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) o[i - 1] = arguments[i];
        return t.some(function(t) {
            return !xs(e) && t && t.apply(void 0, [e].concat(o)), xs(e)
        })
    }
}

function _s(e) {
    return "audio/*" === e || "video/*" === e || "image/*" === e || "text/*" === e || "application/*" === e || /\w+\/[-+.\w]+/g.test(e)
}

function Es(e) {
    return /^.*\.[\w]+$/.test(e)
}
var Is = ["children"],
    ks = ["open"],
    As = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
    Os = ["refKey", "onChange", "onClick"];

function Ts(e) {
    return function(e) {
        if (Array.isArray(e)) return Ls(e)
    }(e) || function(e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
    }(e) || Ns(e) || function() {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}

function js(e, t) {
    return function(e) {
        if (Array.isArray(e)) return e
    }(e) || function(e, t) {
        var n = null == e ? null : "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
        if (null == n) return;
        var o, i, a = [],
            r = !0,
            s = !1;
        try {
            for (n = n.call(e); !(r = (o = n.next()).done) && (a.push(o.value), !t || a.length !== t); r = !0);
        } catch (l) {
            s = !0, i = l
        } finally {
            try {
                r || null == n.return || n.return()
            } finally {
                if (s) throw i
            }
        }
        return a
    }(e, t) || Ns(e, t) || function() {
        throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
    }()
}

function Ns(e, t) {
    if (e) {
        if ("string" == typeof e) return Ls(e, t);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        return "Object" === n && e.constructor && (n = e.constructor.name), "Map" === n || "Set" === n ? Array.from(e) : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ls(e, t) : void 0
    }
}

function Ls(e, t) {
    (null == t || t > e.length) && (t = e.length);
    for (var n = 0, o = new Array(t); n < t; n++) o[n] = e[n];
    return o
}

function Ds(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e);
        t && (o = o.filter(function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
        })), n.push.apply(n, o)
    }
    return n
}

function Rs(e) {
    for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {};
        t % 2 ? Ds(Object(n), !0).forEach(function(t) {
            Ps(e, t, n[t])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ds(Object(n)).forEach(function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
        })
    }
    return e
}

function Ps(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
        value: n,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[t] = n, e
}

function Fs(e, t) {
    if (null == e) return {};
    var n, o, i = function(e, t) {
        if (null == e) return {};
        var n, o, i = {},
            a = Object.keys(e);
        for (o = 0; o < a.length; o++) n = a[o], t.indexOf(n) >= 0 || (i[n] = e[n]);
        return i
    }(e, t);
    if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e);
        for (o = 0; o < a.length; o++) n = a[o], t.indexOf(n) >= 0 || Object.prototype.propertyIsEnumerable.call(e, n) && (i[n] = e[n])
    }
    return i
}
var Ms = x.forwardRef(function(e, t) {
    var n = e.children,
        o = zs(Fs(e, Is)),
        i = o.open,
        a = Fs(o, ks);
    return x.useImperativeHandle(t, function() {
        return {
            open: i
        }
    }, [i]), L.createElement(x.Fragment, null, n(Rs(Rs({}, a), {}, {
        open: i
    })))
});
Ms.displayName = "Dropzone";
var Bs = {
    disabled: !1,
    getFilesFromEvent: function(e) {
        return Hr(this, void 0, void 0, function*() {
            return Jr(e) && Jr(e.dataTransfer) ? function(e, t) {
                return Hr(this, void 0, void 0, function*() {
                    if (e.items) {
                        const n = Xr(e.items).filter(e => "file" === e.kind);
                        if ("drop" !== t) return n;
                        return Yr(es(yield Promise.all(n.map(Qr))))
                    }
                    return Yr(Xr(e.files).map(e => Wr(e)))
                })
            }(e.dataTransfer, e.type) : function(e) {
                return Jr(e) && Jr(e.target)
            }(e) ? function(e) {
                return Xr(e.target.files).map(e => Wr(e))
            }(e) : Array.isArray(e) && e.every(e => "getFile" in e && "function" == typeof e.getFile) ? function(e) {
                return Hr(this, void 0, void 0, function*() {
                    return (yield Promise.all(e.map(e => e.getFile()))).map(e => Wr(e))
                })
            }(e) : []
        })
    },
    maxSize: 1 / 0,
    minSize: 0,
    multiple: !0,
    maxFiles: 0,
    preventDropOnDocument: !0,
    noClick: !1,
    noKeyboard: !1,
    noDrag: !1,
    noDragEventsBubbling: !1,
    validator: null,
    useFsAccessApi: !1,
    autoFocus: !1
};
Ms.defaultProps = Bs, Ms.propTypes = {
    children: zr.func,
    accept: zr.objectOf(zr.arrayOf(zr.string)),
    multiple: zr.bool,
    preventDropOnDocument: zr.bool,
    noClick: zr.bool,
    noKeyboard: zr.bool,
    noDrag: zr.bool,
    noDragEventsBubbling: zr.bool,
    minSize: zr.number,
    maxSize: zr.number,
    maxFiles: zr.number,
    disabled: zr.bool,
    getFilesFromEvent: zr.func,
    onFileDialogCancel: zr.func,
    onFileDialogOpen: zr.func,
    useFsAccessApi: zr.bool,
    autoFocus: zr.bool,
    onDragEnter: zr.func,
    onDragLeave: zr.func,
    onDragOver: zr.func,
    onDrop: zr.func,
    onDropAccepted: zr.func,
    onDropRejected: zr.func,
    onError: zr.func,
    validator: zr.func
};
var Vs = {
    isFocused: !1,
    isFileDialogActive: !1,
    isDragActive: !1,
    isDragAccept: !1,
    isDragReject: !1,
    isDragGlobal: !1,
    acceptedFiles: [],
    fileRejections: []
};

function zs() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = Rs(Rs({}, Bs), e),
        n = t.accept,
        o = t.disabled,
        i = t.getFilesFromEvent,
        a = t.maxSize,
        r = t.minSize,
        s = t.multiple,
        l = t.maxFiles,
        c = t.onDragEnter,
        d = t.onDragLeave,
        p = t.onDragOver,
        u = t.onDrop,
        f = t.onDropAccepted,
        m = t.onDropRejected,
        h = t.onFileDialogCancel,
        g = t.onFileDialogOpen,
        v = t.useFsAccessApi,
        y = t.autoFocus,
        b = t.preventDropOnDocument,
        w = t.noClick,
        C = t.noKeyboard,
        S = t.noDrag,
        _ = t.noDragEventsBubbling,
        E = t.onError,
        I = t.validator,
        k = x.useMemo(function() {
            return function(e) {
                if (bs(e)) return Object.entries(e).reduce(function(e, t) {
                    var n = cs(t, 2),
                        o = n[0],
                        i = n[1];
                    return [].concat(as(e), [o], as(i))
                }, []).filter(function(e) {
                    return _s(e) || Es(e)
                }).join(",")
            }(n)
        }, [n]),
        A = x.useMemo(function() {
            return function(e) {
                return bs(e) ? [{
                    description: "Files",
                    accept: Object.entries(e).filter(function(e) {
                        var t = cs(e, 2),
                            n = t[0],
                            o = t[1],
                            i = !0;
                        return _s(n) || (i = !1), Array.isArray(o) && o.every(Es) || (i = !1), i
                    }).reduce(function(e, t) {
                        var n = cs(t, 2),
                            o = n[0],
                            i = n[1];
                        return ss(ss({}, e), {}, ls({}, o, i))
                    }, {})
                }] : e
            }(n)
        }, [n]),
        O = x.useMemo(function() {
            return "function" == typeof g ? g : Hs
        }, [g]),
        T = x.useMemo(function() {
            return "function" == typeof h ? h : Hs
        }, [h]),
        j = x.useRef(null),
        N = x.useRef(null),
        L = js(x.useReducer(Us, Vs), 2),
        D = L[0],
        R = L[1],
        P = D.isFocused,
        F = D.isFileDialogActive,
        M = x.useRef("undefined" != typeof window && window.isSecureContext && v && "showOpenFilePicker" in window),
        B = function() {
            !M.current && F && setTimeout(function() {
                N.current && (N.current.files.length || (R({
                    type: "closeDialog"
                }), T()))
            }, 300)
        };
    x.useEffect(function() {
        return window.addEventListener("focus", B, !1),
            function() {
                window.removeEventListener("focus", B, !1)
            }
    }, [N, F, T, M]);
    var V = x.useRef([]),
        z = x.useRef([]),
        U = function(e) {
            j.current && j.current.contains(e.target) || (e.preventDefault(), V.current = [])
        };
    x.useEffect(function() {
        return b && (document.addEventListener("dragover", Cs, !1), document.addEventListener("drop", U, !1)),
            function() {
                b && (document.removeEventListener("dragover", Cs), document.removeEventListener("drop", U))
            }
    }, [j, b]), x.useEffect(function() {
        var e = function(e) {
                z.current = [].concat(Ts(z.current), [e.target]), ws(e) && R({
                    isDragGlobal: !0,
                    type: "setDragGlobal"
                })
            },
            t = function(e) {
                z.current = z.current.filter(function(t) {
                    return t !== e.target && null !== t
                }), z.current.length > 0 || R({
                    isDragGlobal: !1,
                    type: "setDragGlobal"
                })
            },
            n = function() {
                z.current = [], R({
                    isDragGlobal: !1,
                    type: "setDragGlobal"
                })
            },
            o = function() {
                z.current = [], R({
                    isDragGlobal: !1,
                    type: "setDragGlobal"
                })
            };
        return document.addEventListener("dragenter", e, !1), document.addEventListener("dragleave", t, !1), document.addEventListener("dragend", n, !1), document.addEventListener("drop", o, !1),
            function() {
                document.removeEventListener("dragenter", e), document.removeEventListener("dragleave", t), document.removeEventListener("dragend", n), document.removeEventListener("drop", o)
            }
    }, [j]), x.useEffect(function() {
        return !o && y && j.current && j.current.focus(),
            function() {}
    }, [j, y, o]);
    var H = x.useCallback(function(e) {
            E && E(e)
        }, [E]),
        $ = x.useCallback(function(e) {
            e.preventDefault(), e.persist(), oe(e), V.current = [].concat(Ts(V.current), [e.target]), ws(e) && Promise.resolve(i(e)).then(function(t) {
                if (!xs(e) || _) {
                    var n = t.length,
                        o = n > 0 && function(e) {
                            var t = e.files,
                                n = e.accept,
                                o = e.minSize,
                                i = e.maxSize,
                                a = e.multiple,
                                r = e.maxFiles,
                                s = e.validator;
                            return !(!a && t.length > 1 || a && r >= 1 && t.length > r) && t.every(function(e) {
                                var t = cs(vs(e, n), 1)[0],
                                    a = cs(ys(e, o, i), 1)[0],
                                    r = s ? s(e) : null;
                                return t && a && !r
                            })
                        }({
                            files: t,
                            accept: k,
                            minSize: r,
                            maxSize: a,
                            multiple: s,
                            maxFiles: l,
                            validator: I
                        });
                    R({
                        isDragAccept: o,
                        isDragReject: n > 0 && !o,
                        isDragActive: !0,
                        type: "setDraggedFiles"
                    }), c && c(e)
                }
            }).catch(function(e) {
                return H(e)
            })
        }, [i, c, H, _, k, r, a, s, l, I]),
        q = x.useCallback(function(e) {
            e.preventDefault(), e.persist(), oe(e);
            var t = ws(e);
            if (t && e.dataTransfer) try {
                e.dataTransfer.dropEffect = "copy"
            } catch (n) {}
            return t && p && p(e), !1
        }, [p, _]),
        K = x.useCallback(function(e) {
            e.preventDefault(), e.persist(), oe(e);
            var t = V.current.filter(function(e) {
                    return j.current && j.current.contains(e)
                }),
                n = t.indexOf(e.target); - 1 !== n && t.splice(n, 1), V.current = t, t.length > 0 || (R({
                type: "setDraggedFiles",
                isDragActive: !1,
                isDragAccept: !1,
                isDragReject: !1
            }), ws(e) && d && d(e))
        }, [j, d, _]),
        W = x.useCallback(function(e, t) {
            var n = [],
                o = [];
            e.forEach(function(e) {
                var t = js(vs(e, k), 2),
                    i = t[0],
                    s = t[1],
                    l = js(ys(e, r, a), 2),
                    c = l[0],
                    d = l[1],
                    p = I ? I(e) : null;
                if (i && c && !p) n.push(e);
                else {
                    var u = [s, d];
                    p && (u = u.concat(p)), o.push({
                        file: e,
                        errors: u.filter(function(e) {
                            return e
                        })
                    })
                }
            }), (!s && n.length > 1 || s && l >= 1 && n.length > l) && (n.forEach(function(e) {
                o.push({
                    file: e,
                    errors: [gs]
                })
            }), n.splice(0)), R({
                acceptedFiles: n,
                fileRejections: o,
                isDragReject: o.length > 0,
                type: "setFiles"
            }), u && u(n, o, t), o.length > 0 && m && m(o, t), n.length > 0 && f && f(n, t)
        }, [R, s, k, r, a, l, u, f, m, I]),
        Z = x.useCallback(function(e) {
            e.preventDefault(), e.persist(), oe(e), V.current = [], ws(e) && Promise.resolve(i(e)).then(function(t) {
                xs(e) && !_ || W(t, e)
            }).catch(function(e) {
                return H(e)
            }), R({
                type: "reset"
            })
        }, [i, W, H, _]),
        G = x.useCallback(function() {
            if (M.current) {
                R({
                    type: "openDialog"
                }), O();
                var e = {
                    multiple: s,
                    types: A
                };
                window.showOpenFilePicker(e).then(function(e) {
                    return i(e)
                }).then(function(e) {
                    W(e, null), R({
                        type: "closeDialog"
                    })
                }).catch(function(e) {
                    var t;
                    (t = e) instanceof DOMException && ("AbortError" === t.name || t.code === t.ABORT_ERR) ? (T(e), R({
                        type: "closeDialog"
                    })) : ! function(e) {
                        return e instanceof DOMException && ("SecurityError" === e.name || e.code === e.SECURITY_ERR)
                    }(e) ? H(e) : (M.current = !1, N.current ? (N.current.value = null, N.current.click()) : H(new Error("Cannot open the file picker because the https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API is not supported and no <input> was provided.")))
                })
            } else N.current && (R({
                type: "openDialog"
            }), O(), N.current.value = null, N.current.click())
        }, [R, O, T, v, W, H, A, s]),
        J = x.useCallback(function(e) {
            j.current && j.current.isEqualNode(e.target) && (" " !== e.key && "Enter" !== e.key && 32 !== e.keyCode && 13 !== e.keyCode || (e.preventDefault(), G()))
        }, [j, G]),
        Y = x.useCallback(function() {
            R({
                type: "focus"
            })
        }, []),
        X = x.useCallback(function() {
            R({
                type: "blur"
            })
        }, []),
        Q = x.useCallback(function() {
            w || (! function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.navigator.userAgent;
                return function(e) {
                    return -1 !== e.indexOf("MSIE") || -1 !== e.indexOf("Trident/")
                }(e) || function(e) {
                    return -1 !== e.indexOf("Edge/")
                }(e)
            }() ? G() : setTimeout(G, 0))
        }, [w, G]),
        ee = function(e) {
            return o ? null : e
        },
        te = function(e) {
            return C ? null : ee(e)
        },
        ne = function(e) {
            return S ? null : ee(e)
        },
        oe = function(e) {
            _ && e.stopPropagation()
        },
        ie = x.useMemo(function() {
            return function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = e.refKey,
                    n = void 0 === t ? "ref" : t,
                    i = e.role,
                    a = e.onKeyDown,
                    r = e.onFocus,
                    s = e.onBlur,
                    l = e.onClick,
                    c = e.onDragEnter,
                    d = e.onDragOver,
                    p = e.onDragLeave,
                    u = e.onDrop,
                    f = Fs(e, As);
                return Rs(Rs(Ps({
                    onKeyDown: te(Ss(a, J)),
                    onFocus: te(Ss(r, Y)),
                    onBlur: te(Ss(s, X)),
                    onClick: ee(Ss(l, Q)),
                    onDragEnter: ne(Ss(c, $)),
                    onDragOver: ne(Ss(d, q)),
                    onDragLeave: ne(Ss(p, K)),
                    onDrop: ne(Ss(u, Z)),
                    role: "string" == typeof i && "" !== i ? i : "presentation"
                }, n, j), o || C ? {} : {
                    tabIndex: 0
                }), f)
            }
        }, [j, J, Y, X, Q, $, q, K, Z, C, S, o]),
        ae = x.useCallback(function(e) {
            e.stopPropagation()
        }, []),
        re = x.useMemo(function() {
            return function() {
                var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                    t = e.refKey,
                    n = void 0 === t ? "ref" : t,
                    o = e.onChange,
                    i = e.onClick,
                    a = Fs(e, Os);
                return Rs(Rs({}, Ps({
                    accept: k,
                    multiple: s,
                    type: "file",
                    style: {
                        border: 0,
                        clip: "rect(0, 0, 0, 0)",
                        clipPath: "inset(50%)",
                        height: "1px",
                        margin: "0 -1px -1px 0",
                        overflow: "hidden",
                        padding: 0,
                        position: "absolute",
                        width: "1px",
                        whiteSpace: "nowrap"
                    },
                    onChange: ee(Ss(o, Z)),
                    onClick: ee(Ss(i, ae)),
                    tabIndex: -1
                }, n, N)), a)
            }
        }, [N, n, s, Z, o]);
    return Rs(Rs({}, D), {}, {
        isFocused: P && !o,
        getRootProps: ie,
        getInputProps: re,
        rootRef: j,
        inputRef: N,
        open: ee(G)
    })
}

function Us(e, t) {
    switch (t.type) {
        case "focus":
            return Rs(Rs({}, e), {}, {
                isFocused: !0
            });
        case "blur":
            return Rs(Rs({}, e), {}, {
                isFocused: !1
            });
        case "openDialog":
            return Rs(Rs({}, Vs), {}, {
                isFileDialogActive: !0
            });
        case "closeDialog":
            return Rs(Rs({}, e), {}, {
                isFileDialogActive: !1
            });
        case "setDraggedFiles":
            return Rs(Rs({}, e), {}, {
                isDragActive: t.isDragActive,
                isDragAccept: t.isDragAccept,
                isDragReject: t.isDragReject
            });
        case "setFiles":
            return Rs(Rs({}, e), {}, {
                acceptedFiles: t.acceptedFiles,
                fileRejections: t.fileRejections,
                isDragReject: t.isDragReject
            });
        case "setDragGlobal":
            return Rs(Rs({}, e), {}, {
                isDragGlobal: t.isDragGlobal
            });
        case "reset":
            return Rs({}, Vs);
        default:
            return e
    }
}

function Hs() {}
var $s = e => "checkbox" === e.type,
    qs = e => "file" === e.type,
    Ks = e => e instanceof Date,
    Ws = e => null == e;
const Zs = e => "object" == typeof e;
var Gs = e => !Ws(e) && !Array.isArray(e) && Zs(e) && !Ks(e);
const Js = /[.[\]'"]/;
var Ys = e => e.split(Js).filter(Boolean),
    Xs = "undefined" != typeof window && void 0 !== window.HTMLElement && "undefined" != typeof document;

function Qs(e) {
    if (null === e || "object" != typeof e) return e;
    if (e instanceof Date) return new Date(e);
    const t = "undefined" != typeof Blob && e instanceof Blob,
        n = "undefined" != typeof FileList && e instanceof FileList;
    if (Xs && (t || n)) return e;
    const o = Array.isArray(e),
        i = Object.getPrototypeOf(e);
    if (!o && i && i.constructor !== Object) return e;
    const a = o ? new Array(e.length) : Object.create(i);
    for (const r in e) Object.prototype.hasOwnProperty.call(e, r) && (a[r] = Qs(e[r]));
    return a
}
const el = "blur",
    tl = "focusout",
    nl = "submit",
    ol = "trigger",
    il = "valid",
    al = "onBlur",
    rl = "onChange",
    sl = "onSubmit",
    ll = "onTouched",
    cl = "all",
    dl = "max",
    pl = "min",
    ul = "maxLength",
    fl = "minLength",
    ml = "pattern",
    hl = "required",
    gl = "validate",
    vl = [hl, pl, dl, fl, ul, ml, gl],
    yl = "form",
    bl = "root",
    xl = ["__proto__", "constructor", "prototype"],
    wl = /^\w*$/;
var Cl = e => wl.test(e),
    Sl = e => void 0 === e,
    _l = (e, t, n) => {
        if (!t || !Gs(e)) return n;
        const o = Cl(t) ? [t] : Ys(t);
        if (o.some(e => xl.includes(e))) return n;
        const i = o.reduce((e, t) => Ws(e) ? void 0 : e[t], e);
        return Sl(i) || i === e ? Sl(e[t]) ? n : e[t] : i
    },
    El = e => "boolean" == typeof e,
    Il = e => "function" == typeof e,
    kl = (e, t, n) => {
        let o = -1;
        const i = Cl(t) ? [t] : Ys(t),
            a = i.length,
            r = a - 1;
        for (; ++o < a;) {
            const t = i[o];
            let a = n;
            if (o !== r) {
                const n = e[t];
                a = Gs(n) || Array.isArray(n) ? n : isNaN(+i[o + 1]) ? {} : []
            }
            if (xl.includes(t)) return;
            e[t] = a, e = e[t]
        }
    };
L.createContext(null).displayName = "HookFormControlContext";
const Al = "undefined" != typeof window ? L.useLayoutEffect : L.useEffect;
var Ol = e => Ws(e) || !Zs(e);
const Tl = (e, t) => 0 === t.length && !Array.isArray(e) && null !== Object.getPrototypeOf(e) && !(e => {
    const t = e.constructor && e.constructor.prototype;
    return Gs(t) && t.hasOwnProperty("isPrototypeOf")
})(e);

function jl(e, t, n = !1, o = new WeakMap) {
    if (e === t) return !0;
    if (Ol(e) || Ol(t)) return Object.is(e, t);
    if (Ks(e) && Ks(t)) return Object.is(e.getTime(), t.getTime());
    if (Array.isArray(e) && Array.isArray(t) && e.length !== t.length) return !1;
    const i = Object.keys(e),
        a = Object.keys(t);
    if (i.length !== a.length) return !1;
    if (Tl(e, i) || Tl(t, a)) return Object.is(e, t);
    if (!i.length && Array.isArray(e) !== Array.isArray(t)) return !1;
    const r = o.get(e);
    if (r && r.has(t)) return !0;
    if (r) r.add(t);
    else {
        const n = new WeakSet;
        n.add(t), o.set(e, n)
    }
    for (const s of i) {
        const i = e[s];
        if (!Object.prototype.hasOwnProperty.call(t, s)) return !1;
        if (!n || "ref" !== s) {
            const e = t[s];
            if (Ks(i) && Ks(e) || (Gs(i) || Array.isArray(i)) && (Gs(e) || Array.isArray(e)) ? !jl(i, e, n, o) : !Object.is(i, e)) return !1
        }
    }
    return !0
}
const Nl = e => {
    var t = e,
        {
            defaultValues: n
        } = t,
        o = d(t, ["defaultValues"]);
    return c(l({}, Qs(o)), {
        defaultValues: n
    })
};
var Ll = e => "string" == typeof e,
    Dl = e => ({
        isOnSubmit: !e || e === sl,
        isOnBlur: e === al,
        isOnChange: e === rl,
        isOnAll: e === cl,
        isOnTouch: e === ll
    }),
    Rl = (e, t, n) => {
        if (n) return !1;
        if (t.watchAll || t.watch.has(e)) return !0;
        for (const o of t.watch)
            if (e.startsWith(o) && "." === e.charAt(o.length)) return !0;
        return !1
    };
const Pl = (e, t, n) => {
    var o;
    for (const i of n || Object.keys(e)) {
        if ("_f" === i) continue;
        const a = n ? _l(e, i) : e[i];
        if (a) {
            const {
                _f: e
            } = a;
            if (e) {
                const n = null === (o = e.refs) || void 0 === o ? void 0 : o.find(e => !e.disabled);
                if (n && t(n, e.name)) return !0;
                if (e.ref && t(e.ref, e.name)) return !0;
                if (Pl(a, t)) return !0
            } else if ((Gs(a) || Array.isArray(a)) && Pl(a, t)) return !0
        }
    }
};
var Fl = (e, t, n) => {
        const o = _l(e, n),
            i = Array.isArray(o) ? o : [];
        return kl(i, bl, _l(t[n], bl, t[n])), kl(e, n, i), e
    },
    Ml = e => Gs(e) && !Object.keys(e).length,
    Bl = e => {
        if (!Xs) return !1;
        const t = e ? e.ownerDocument : 0;
        return e instanceof(t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement)
    },
    Vl = e => "radio" === e.type,
    zl = e => e instanceof RegExp,
    Ul = (e, t, n, o, i) => t ? c(l({}, n[e]), {
        types: c(l({}, n[e] && n[e].types ? n[e].types : {}), {
            [o]: i || !0
        })
    }) : {};
const Hl = {
        value: !1,
        isValid: !1
    },
    $l = {
        value: !0,
        isValid: !0
    };
var ql = e => {
    if (!Array.isArray(e)) return Hl;
    if (e.length > 1) {
        const t = e.filter(e => e && e.checked && !e.disabled).map(e => e.value);
        return {
            value: t,
            isValid: !!t.length
        }
    }
    const t = e[0];
    return t && t.checked && !t.disabled ? t.attributes && "value" in t.attributes ? Sl(t.value) || "" === t.value ? $l : {
        value: t.value,
        isValid: !0
    } : $l : Hl
};
const Kl = {
    isValid: !1,
    value: null
};
var Wl = e => Array.isArray(e) ? e.reduce((e, t) => t && t.checked && !t.disabled ? {
    isValid: !0,
    value: t.value
} : e, Kl) : Kl;

function Zl(e, t, n = "validate") {
    if (Ll(e) || Array.isArray(e) && e.length && e.every(Ll) || El(e) && !e) return {
        type: n,
        message: Ll(e) ? e : "",
        ref: t
    }
}
var Gl = e => Gs(e) && !zl(e) ? e : {
        value: e,
        message: ""
    },
    Jl = async (e, t, n, o, i, a) => {
        const {
            ref: r,
            refs: s,
            required: c,
            maxLength: d,
            minLength: p,
            min: u,
            max: f,
            pattern: m,
            validate: h,
            name: g,
            valueAsNumber: v,
            mount: y,
            _c: b
        } = e._f, x = _l(n, g);
        if (!y || t.has(g)) return {};
        const w = s ? s[0] : r,
            C = e => {
                if (i && w.reportValidity) {
                    const t = El(e) ? "" : e || "";
                    s ? s.forEach(e => Il(e.setCustomValidity) && e.setCustomValidity(t)) : w.setCustomValidity(t), w.reportValidity()
                }
            },
            S = {},
            _ = !b && Vl(r),
            E = !b && $s(r),
            I = _ || E,
            k = (v || qs(r)) && Sl(r.value) && Sl(x) || Bl(r) && "" === r.value && !b || "" === x || Array.isArray(x) && !x.length,
            A = Ul.bind(null, g, o, S),
            O = (e, t, n, o = ul, i = fl) => {
                const a = e ? t : n;
                S[g] = l({
                    type: e ? o : i,
                    message: a,
                    ref: r
                }, A(e ? o : i, a))
            };
        if (a ? !Array.isArray(x) || !x.length : c && (!I && (k || Ws(x)) || El(x) && !x || E && !ql(s).isValid || _ && !Wl(s).isValid)) {
            const {
                value: e,
                message: t
            } = Ll(c) ? {
                value: !!c,
                message: c
            } : Gl(c);
            if (e && (S[g] = l({
                    type: hl,
                    message: t,
                    ref: w
                }, A(hl, t)), !o)) return C(t), S
        }
        if (!(k || Ws(u) && Ws(f))) {
            let e, t;
            const n = Gl(f),
                i = Gl(u);
            if (Ws(x) || Ks(x) || isNaN(x)) {
                const o = !b && r.valueAsDate || new Date(x),
                    a = e => new Date((new Date).toDateString() + " " + e),
                    s = "time" == r.type,
                    l = "week" == r.type;
                Ll(n.value) && x && (e = s ? a(x) > a(n.value) : l ? x > n.value : o > new Date(n.value)), Ll(i.value) && x && (t = s ? a(x) < a(i.value) : l ? x < i.value : o < new Date(i.value))
            } else {
                const o = !b && r.valueAsNumber || (x ? +x : x);
                Ws(n.value) || (e = o > n.value), Ws(i.value) || (t = o < i.value)
            }
            if ((e || t) && (O(!!e, n.message, i.message, dl, pl), !o)) return C(S[g].message), S
        }
        if ((!Ws(d) || !Ws(p)) && !k && (Ll(x) || a && Array.isArray(x))) {
            const e = Gl(d),
                t = Gl(p),
                n = !Ws(e.value) && x.length > +e.value,
                i = !Ws(t.value) && x.length < +t.value;
            if ((n || i) && (O(n, e.message, t.message), !o)) return C(S[g].message), S
        }
        if (m && !k && Ll(x)) {
            const {
                value: e,
                message: t
            } = Gl(m);
            if (zl(e) && !x.match(e) && (S[g] = l({
                    type: ml,
                    message: t,
                    ref: r
                }, A(ml, t)), !o)) return C(t), S
        }
        if (h)
            if (Il(h)) {
                const e = Zl(await h(x, n), w);
                if (e && (S[g] = l(l({}, e), A(gl, e.message)), !o)) return C(e.message), S
            } else if (Gs(h)) {
            let e = {};
            for (const t in h) {
                if (!Ml(e) && !o) break;
                const i = Zl(await h[t](x, n), w, t);
                i && (e = l(l({}, i), A(t, i.message)), o || C(i.message), o && (S[g] = e))
            }
            if (!Ml(e) && (S[g] = l({
                    ref: w
                }, e), !o)) return S
        }
        const T = S[g];
        return C(!T || T.message), S
    },
    Yl = e => Array.isArray(e) ? e : [e],
    Xl = e => Array.isArray(e) ? e.filter(Boolean) : [];

function Ql(e, t) {
    if (!Gs(e) && !Array.isArray(e)) return e;
    if (Ll(t) && Object.prototype.hasOwnProperty.call(e, t)) return delete e[t], e;
    const n = Array.isArray(t) ? t : Cl(t) ? [t] : Ys(t);
    if (n.some(e => xl.includes(String(e)))) return e;
    const o = 1 === n.length ? e : function(e, t) {
            const n = t.length - 1;
            let o = 0;
            for (; o < n;) {
                if (Ws(e)) {
                    e = void 0;
                    break
                }
                e = e[t[o]], o++
            }
            return e
        }(e, n),
        i = n.length - 1,
        a = n[i];
    return o && (Gs(o) || Array.isArray(o)) && delete o[a], 0 !== i && (Gs(o) && Ml(o) || Array.isArray(o) && function(e) {
        for (const t in e)
            if (e.hasOwnProperty(t) && !Sl(e[t])) return !1;
        return !0
    }(o)) && Ql(e, n.slice(0, -1)), e
}
var ec = () => {
    let e = new Set,
        t = 0;
    return {
        get observers() {
            return Array.from(e)
        },
        next: n => {
            const o = e;
            t++;
            for (const e of o) e.next && e.next(n);
            o === e && t--
        },
        subscribe: n => (e.add(n), {
            unsubscribe: () => {
                t && (e = new Set(e), t = 0), e.delete(n)
            }
        }),
        unsubscribe: () => {
            e = new Set, t = 0
        }
    }
};

function tc(e, t) {
    const n = Array.isArray(e) ? [] : {};
    for (const o in e)
        if (Object.prototype.hasOwnProperty.call(e, o)) {
            const i = e[o],
                a = t[o];
            i && (Gs(i) || Array.isArray(i)) && a ? n[o] = tc(i, a) : e[o] && (n[o] = a)
        }
    return n
}
const nc = (e, t) => null !== e && Zs(e) && Object.prototype.hasOwnProperty.call(e, t);
var oc = (e, t) => {
        if (!t) return !1;
        let n = e;
        for (const o of Cl(t) ? [t] : Ys(t)) {
            if (!nc(n, o)) return nc(e, t);
            n = n[o]
        }
        return !0
    },
    ic = e => "select-multiple" === e.type;
var ac = e => Bl(e) && e.isConnected;

function rc(e) {
    return Array.isArray(e) || Gs(e)
}

function sc(e, t, n = "", o = []) {
    for (const i in e) {
        const a = n ? `${n}.${i}` : i,
            r = e[i];
        rc(r) && rc(_l(t, a)) ? sc(r, t, a, o) : r && o.push(a)
    }
    return o
}

function lc(e) {
    return Array.isArray(e) || Gs(e) && !(e => {
        for (const t in e)
            if (Il(e[t])) return !0;
        return !1
    })(e)
}

function cc(e) {
    return !(!e || !("_f" in e))
}

function dc(e) {
    return Array.isArray(e) ? !e.some(e => !Sl(e)) : !Object.keys(e).length
}

function pc(e, t) {
    Array.isArray(e) ? e[t] = void 0 : delete e[t]
}

function uc(e, t = {}, n) {
    for (const o in e) {
        const i = e[o],
            a = n && n[o];
        !lc(i) || Array.isArray(i) && cc(a) ? Sl(i) || (t[o] = !0) : (t[o] = Array.isArray(i) ? [] : {}, uc(i, t[o], a), dc(t[o]) && pc(t, o))
    }
    return t
}

function fc(e, t, n, o) {
    n || (n = uc(t, Array.isArray(Ws(t) ? e : t) ? [] : {}, o));
    for (const i in e) {
        const a = e[i],
            r = o && o[i];
        !lc(a) || Array.isArray(a) && cc(r) ? jl(a, Ws(t) ? void 0 : t[i]) ? pc(n, i) : n[i] = !0 : (Sl(t) || Ol(n[i]) ? n[i] = uc(a, Array.isArray(a) ? [] : {}, r) : fc(a, Ws(t) ? {} : t[i], n[i], r), dc(n[i]) && pc(n, i))
    }
    return n
}
var mc = (e, {
    valueAsNumber: t,
    valueAsDate: n,
    setValueAs: o
}) => Sl(e) ? e : t ? "" === e ? NaN : e ? +e : e : n && Ll(e) ? new Date(e) : o ? o(e) : e;

function hc(e) {
    const t = e.ref;
    return qs(t) ? t.files : Vl(t) ? Wl(e.refs).value : ic(t) ? [...t.selectedOptions].filter(e => {
        var t;
        return !e.disabled && !(null === (t = e.closest) || void 0 === t ? void 0 : t.call(e, "optgroup[disabled]"))
    }).map(({
        value: e
    }) => e) : $s(t) ? ql(e.refs).value : mc(t.value, e)
}
var gc = e => Sl(e) ? e : zl(e) ? e.source : Gs(e) ? zl(e.value) ? e.value.source : e.value : e;
const vc = "AsyncFunction";
var yc = e => {
    if (!e || !e.validate) return !1;
    if (Il(e.validate)) return e.validate.constructor.name === vc;
    if (Gs(e.validate))
        for (const t in e.validate)
            if (e.validate[t].constructor.name === vc) return !0;
    return !1
};

function bc(e, t, n) {
    const o = _l(e, n);
    if (o && (o.type || o.message) || Array.isArray(o)) return {
        error: o,
        name: n
    };
    const i = n.split(".");
    for (; i.length;) {
        const o = i.join("."),
            a = _l(t, o),
            r = _l(e, o);
        if (a && !Array.isArray(a) && n !== o) return {
            name: n
        };
        if (r && r.type) return {
            name: o,
            error: r
        };
        if (r && r.root && r.root.type) return {
            name: `${o}.root`,
            error: r.root
        };
        i.pop()
    }
    return {
        name: n
    }
}
const xc = (e, t, n) => n ? e === t || e.startsWith(t + ".") : e.startsWith(t) || t.startsWith(e);
var wc = (e, t, n) => {
    if (!e || !t || e === t) return !0;
    if (!Array.isArray(e)) return xc(e, t, n);
    for (const o of e)
        if (o && xc(o, t, n)) return !0;
    return !1
};
const Cc = {
        mode: sl,
        reValidateMode: rl,
        shouldFocusError: !0
    },
    Sc = {
        submitCount: 0,
        isDirty: !1,
        isReady: !1,
        isValidating: !1,
        isSubmitted: !1,
        isSubmitting: !1,
        isSubmitSuccessful: !1,
        isValid: !1,
        touchedFields: {},
        dirtyFields: {},
        validatingFields: {}
    };

function _c(e = {}) {
    let t = l(l({}, Cc), e),
        n = c(l({}, Qs(Sc)), {
            isLoading: Il(t.defaultValues),
            errors: Qs(t.errors) || {},
            disabled: t.disabled || !1
        }),
        o = {},
        i = (Gs(t.defaultValues) || Gs(t.values)) && Qs(t.defaultValues || t.values) || {},
        a = t.shouldUnregister ? {} : Qs(i),
        r = {
            action: !1,
            actionArrayLengths: new Map,
            mount: !1,
            watch: !1,
            keepIsValid: !1
        },
        s = !1,
        p = {
            mount: new Set,
            disabled: new Set,
            unMount: new Set,
            array: new Set,
            watch: new Set,
            registerName: new Set
        };
    const u = {},
        f = {},
        m = new Set;
    let h = Dl(t.mode),
        g = Dl(t.reValidateMode);
    const v = {
            isDirty: !1,
            dirtyFields: !1,
            validatingFields: !1,
            touchedFields: !1,
            isValidating: !1,
            isValid: !1,
            errors: !1
        },
        y = l({}, v),
        b = {},
        x = (...e) => e.some(e => y[e] || b[e]),
        w = e => {
            for (const t of m)
                if (wc(t.name, e, t.exact)) return !0;
            return !1
        },
        C = {
            array: ec(),
            state: ec()
        };
    let S = 0,
        _ = 0,
        E = 0,
        I = 0;
    const k = {};
    let A = t.criteriaMode === cl;
    const O = (e, t) => n => {
            clearTimeout(f[e]), f[e] = setTimeout(t, n)
        },
        T = e => {
            clearTimeout(f[e]), delete f[e], delete u[e]
        },
        j = e => {
            T(e);
            const t = `${e}.`;
            for (const n of Object.keys(u)) n.startsWith(t) && T(n)
        },
        N = async e => {
            if (!r.keepIsValid && !t.disabled && (x("isValid") || e)) {
                const i = ++S,
                    a = E;
                let r;
                if (t.resolver ? (r = Ml((await V()).errors), i === S && D()) : r = await U({
                        fields: o,
                        onlyCheckValid: !0,
                        eventType: il
                    }), i !== S) return;
                if (a !== E) return N(e);
                r !== n.isValid && C.state.next({
                    isValid: r
                })
            }
        },
        L = (e, t) => {
            const o = [...e];
            if (!o.some(e => e && (t ? !0 !== _l(n.validatingFields, e) : oc(n.validatingFields, e)))) return;
            const i = Qs(n.validatingFields);
            for (const n of o) n && (t ? kl(i, n, !0) : Ql(i, n));
            jl(n.validatingFields, i) || (n.validatingFields = i)
        },
        D = (e, o) => {
            !t.disabled && x("isValidating", "validatingFields") && (L(e || p.mount, o), C.state.next({
                validatingFields: n.validatingFields,
                isValidating: !Ml(n.validatingFields)
            }))
        },
        R = () => {
            n.dirtyFields = fc(i, a, void 0, o)
        },
        P = (e, t) => {
            kl(n.errors, e, t), n.errors = l({}, n.errors), C.state.next({
                errors: n.errors
            })
        },
        F = e => Cl(e) ? [e] : Ys(e),
        M = (e, c, d, u) => {
            const f = _l(o, e);
            if (f) {
                if ((e => {
                        const t = F(e);
                        let n = a,
                            o = i;
                        for (let i = 0; i < t.length - 1; i++) {
                            const e = t[i];
                            if (n = Ws(n) ? n : n[e], o = Ws(o) ? o : o[e], null === n && null !== o) return !0
                        }
                        return !1
                    })(e) || (e => {
                        if (!r.actionArrayLengths.size) return !1;
                        const t = F(e);
                        let n = a,
                            o = "",
                            i = -1,
                            s = 0;
                        for (let a = 0; a < t.length; a++) {
                            if (Ws(n)) return !1;
                            const e = t[a];
                            if (o = o ? `${o}.${e}` : e, Array.isArray(n) && +e >= n.length) return -1 !== i && (a !== i || +e < s);
                            if (r.actionArrayLengths.has(o) && (i = a + 1, s = r.actionArrayLengths.get(o)), n = n[e], Sl(n) && -1 !== i && a > i && +t[i] < s) return !0
                        }
                        return !1
                    })(e)) return;
                const o = Sl(_l(a, e)),
                    m = _l(a, e, Sl(d) ? _l(i, e) : d),
                    h = !!u && !n.isReady && (e => $s(e) ? e.checked !== e.defaultChecked : "select-one" === e.type || ic(e) ? (e => {
                        const t = [...e.options];
                        return !e.multiple && e.size < 2 && !t.some(e => e.defaultSelected) ? e.selectedIndex !== t.findIndex(e => {
                            var t;
                            return !e.disabled && !(null === (t = e.parentElement) || void 0 === t ? void 0 : t.matches("optgroup[disabled]"))
                        }) : t.some(e => e.selected !== e.defaultSelected)
                    })(e) : !Vl(e) && "range" !== e.type && "color" !== e.type && "defaultValue" in e && e.value !== e.defaultValue)(u);
                if (Sl(m) || u && u.defaultChecked || h || c) {
                    const t = c ? m : hc(f._f);
                    Sl(t) && (e => {
                        let t = a;
                        for (const n of F(e)) {
                            if (Array.isArray(t) && +n >= t.length) return !0;
                            t = t && t[n]
                        }
                        return !1
                    })(e) || (x("dirtyFields") && !jl(_l(a, e), t) && (s = !0), kl(a, e, t), h && B(e, t))
                } else q(e, m);
                if (r.mount && !r.action) {
                    if (t.resolver && x("isValidating", "validatingFields") ? Promise.resolve().then(() => N()) : N(), o && n.isDirty && x("isDirty")) {
                        H() || (n.isDirty = !1, C.state.next(l({}, n)))
                    }
                    t.shouldUnregister && o && !Sl(_l(a, e)) && Rl(e, p) && (r.watch = !0)
                }
            }
        },
        B = (e, r, l, c, d) => {
            let p = !1,
                u = !1;
            const f = {
                name: e
            };
            if (!t.disabled || !0 === c) {
                if (!l || c) {
                    const t = jl(_l(i, e), r);
                    if (x("isDirty") && (u = n.isDirty, n.isDirty = f.isDirty = !t || H(), p = u !== f.isDirty), u = !!_l(n.dirtyFields, e), t) Ql(n.dirtyFields, e);
                    else {
                        const t = _l(i, e),
                            a = _l(o, e),
                            s = !!(a && a._f || !Gs(t) && !Array.isArray(t)) || fc(t, r, void 0, a);
                        kl(n.dirtyFields, e, s)
                    }
                    let l = !1;
                    if (s || t && (x("isDirty") ? n.isDirty : H())) {
                        s = !1;
                        const e = fc(i, a, void 0, o);
                        jl(n.dirtyFields, e) || (l = !0, ((e, t) => {
                            for (const n in e) delete e[n];
                            Object.assign(e, t)
                        })(n.dirtyFields, e))
                    }
                    f.dirtyFields = n.dirtyFields, p = p || x("dirtyFields") && (l || u !== !t)
                }
                if (l) {
                    const t = oc(n.touchedFields, e) ? _l(n.touchedFields, e) : void 0;
                    t || (kl(n.touchedFields, e, l), f.touchedFields = n.touchedFields, p = p || x("touchedFields") && t !== l)
                }
                p && d && C.state.next(f)
            }
            return p ? f : {}
        },
        V = async e => (D(e, !0), await t.resolver(a, t.context, ((e, t, n, o) => {
            const i = {};
            for (const a of e) {
                const e = _l(t, a);
                e && kl(i, a, Qs(e._f))
            }
            return {
                criteriaMode: n,
                names: [...e],
                fields: i,
                shouldUseNativeValidation: o
            }
        })(e || p.mount, o, t.criteriaMode, t.shouldUseNativeValidation))),
        z = async ({
            name: e,
            eventType: o,
            onlyCheckValid: i
        }) => {
            if (t.validate) {
                const r = E,
                    s = ++_,
                    l = await t.validate({
                        formValues: a,
                        formState: n,
                        name: e,
                        eventType: o
                    });
                if (r !== E || o !== nl && s !== _) return !0;
                if (i && (Gs(l) ? Object.values(l).some(Boolean) : Ll(l) || !l)) return !1;
                if (Gs(l)) {
                    let e = !0;
                    Q(yl);
                    for (const t in l) {
                        const n = l[t];
                        n && (e = !1, ee(`${yl}.${t}`, {
                            message: Ll(n.message) ? n.message : "",
                            type: n.type || gl
                        }))
                    }
                    return e
                }
                return Ll(l) || !l ? (Q(yl), ee(yl, {
                    message: l || "",
                    type: gl
                }), !1) : (Q(yl), !0)
            }
            return !0
        },
        U = async ({
            fields: e,
            onlyCheckValid: i,
            name: r,
            eventType: s,
            context: l = {
                valid: !0,
                runRootValidation: !1
            }
        }) => {
            const c = E;
            if (t.validate && !l.runRootValidation) {
                l.runRootValidation = !0;
                if (!(await z({
                        name: r,
                        eventType: s,
                        onlyCheckValid: i
                    })) && (l.valid = !1, i)) return l.valid
            }
            for (const u in e) {
                const r = e[u];
                if (r) {
                    const e = r,
                        {
                            _f: f
                        } = e,
                        m = d(e, ["_f"]);
                    if (f) {
                        const e = p.array.has(f.name),
                            s = r._f && yc(r._f),
                            d = x("isValidating", "validatingFields");
                        s && d && D([f.name], !0);
                        const u = I,
                            m = await Jl(r, p.disabled, a, A, t.shouldUseNativeValidation && !i, e);
                        if (c !== E) return l.valid;
                        if (s && d && D([f.name]), !_l(o, f.name) || k[f.name] > u) continue;
                        if (m[f.name] && (l.valid = !1, i)) break;
                        if (i || (T(f.name), _l(m, f.name) ? e ? Fl(n.errors, m, f.name) : kl(n.errors, f.name, m[f.name]) : Ql(n.errors, f.name)), t.shouldUseNativeValidation && m[f.name]) break
                    }!Ml(m) && await U({
                        context: l,
                        onlyCheckValid: i,
                        fields: m,
                        name: u,
                        eventType: s
                    })
                }
            }
            return l.valid
        },
        H = (e, t) => (e && !Sl(t) && kl(a, e, t), !jl(r.mount ? a : i, i)),
        $ = (e, t, n) => {
            const o = r.mount ? a : Sl(t) || !Sl(e) ? i : t;
            return ((e, t, n, o, i) => Ll(e) ? (o && t.watch.add(e), _l(n, e, i)) : Array.isArray(e) ? e.map(e => (o && t.watch.add(e), _l(n, e, _l(i, e)))) : (o && (t.watchAll = !0), n))(e, p, Sl(e) ? l({}, o) : o, n, t)
        },
        q = (e, t, n = {}, i = !1, r = !1, s = !1) => {
            const l = _l(o, e);
            let c = t;
            if (l) {
                const n = l._f;
                n && (!n.disabled && kl(a, e, mc(t, n)), c = Bl(n.ref) && Ws(t) ? "" : t, ic(n.ref) ? [...n.ref.options].forEach(e => e.selected = c.includes(e.value)) : n.refs ? $s(n.ref) ? n.refs.forEach(e => {
                    e.defaultChecked && e.disabled || (Array.isArray(c) ? e.checked = !Sl(e.value) && c.includes(e.value) : e.checked = c === e.value || !!c)
                }) : n.refs.forEach(e => e.checked = e.value === c) : qs(n.ref) ? n.ref.value = "" : (n.ref.value = c, n.ref.type || r || s || C.state.next({
                    name: e,
                    values: i ? a : w(e) ? Qs(a) : void 0
                })))
            }(n.shouldDirty || n.shouldTouch) && B(e, l && l._f && !l._f.disabled && (l._f.valueAsNumber || l._f.valueAsDate || l._f.setValueAs) ? mc(t, l._f) : c, n.shouldTouch, n.shouldDirty, !r), n.shouldValidate && Y(e, {
                delayError: n.delayError
            }), n.shouldValidate && l && l._f && l._f.deps && (!Array.isArray(l._f.deps) || l._f.deps.length > 0) && Y(l._f.deps)
        },
        K = (e, t, n, i = !1, r = !1, s = !1) => {
            for (const l in t) {
                if (!Object.prototype.hasOwnProperty.call(t, l)) continue;
                const c = t[l],
                    d = e + "." + l,
                    u = _l(o, d);
                p.array.has(d) && C.array.next({
                    name: d,
                    values: i ? a : Qs(a)
                }), (p.array.has(e) || Gs(c) || u && !u._f) && !Ks(c) ? K(d, c, n, i, r, s) : q(d, c, n, i, r, s)
            }
        },
        W = (e, t, i, s, d = !1) => {
            const u = _l(o, e),
                f = p.array.has(e),
                m = s ? t : Qs(t),
                h = jl(_l(a, e), m);
            if (h || kl(a, e, m), f) C.array.next({
                name: e,
                values: s ? a : Qs(a)
            }), x("isDirty", "dirtyFields") && i.shouldDirty && (R(), n.isDirty = H(e, m), d || C.state.next({
                name: e,
                dirtyFields: n.dirtyFields,
                isDirty: n.isDirty
            })), i.shouldValidate && Y(e, {
                delayError: i.delayError
            });
            else {
                const t = Array.isArray(m) && !m.length || Ml(m),
                    n = !h && !d;
                !u || u._f || Ws(m) || t ? q(e, m, i, s, d, n) : K(e, m, i, s, d, n)
            }
            if (!h && !d) {
                const t = Rl(e, p),
                    o = r.mount || t ? e : void 0,
                    i = f ? [] : ((e, t) => {
                        const n = t.split("."),
                            o = [];
                        let i = n[0];
                        for (let a = 1; a < n.length; i += "." + n[a++]) !isNaN(+n[a]) && e.has(i) && o.push(`${i}.${n[a]}`);
                        return o
                    })(p.array, e),
                    d = s ? a : w(o) || i.some(w) ? Qs(a) : void 0;
                C.state.next(c(l({}, t && n), {
                    name: o,
                    values: d
                }));
                for (const e of i) C.state.next({
                    name: e,
                    values: d && Qs(a)
                })
            }
        },
        Z = (e, t, n = {}) => W(e, t, n, !1),
        G = async e => {
            r.mount = !0;
            const i = e.target;
            let s = i.name,
                d = !0;
            const f = _l(o, s),
                m = I,
                v = e => {
                    d = !!_l(o, s) && !(k[s] > m) && jl(e, _l(a, s, e))
                };
            if (f) {
                let m, b;
                r.keepIsValid = !1;
                let _ = !1;
                const I = i.type ? hc(f._f) : (e => Gs(e) && e.target ? $s(e.target) ? e.target.checked : qs(e.target) ? e.target.files : e.target.value : e)(e),
                    k = e.type === el || e.type === tl,
                    j = !(y = f._f, y.mount && (y.required || !Sl(y.required) && !1 !== y.required || !Sl(y.min) || !Sl(y.max) || !Sl(y.maxLength) || !Sl(y.minLength) || y.pattern || y.validate) || t.validate || t.resolver || _l(n.errors, s) || f._f.deps),
                    L = j || ((e, t, n, o, i) => !i.isOnAll && (!n && i.isOnTouch ? !(t || e) : (n ? o.isOnBlur : i.isOnBlur) ? !e : !(n ? o.isOnChange : i.isOnChange) || e))(k, _l(n.touchedFields, s), n.isSubmitted, g, h),
                    R = Rl(s, p, k);
                kl(a, s, Qs(I)), k ? i && i.readOnly || (f._f.onBlur && f._f.onBlur(e), Object.prototype.hasOwnProperty.call(u, s) && (_ = !0, u[s](0))) : f._f.onChange && f._f.onChange(e);
                const F = B(s, I, k),
                    M = !Ml(F) || R;
                if (!k && C.state.next(l({
                        name: s,
                        type: e.type
                    }, w(s) ? {
                        values: Qs(a)
                    } : {})), L) return j && n.isValid || !x("isValid") || ("onBlur" === t.mode ? k && N() : k || N()), M && C.state.next(l({
                    name: s
                }, R ? {} : F));
                if (!t.resolver && t.validate && await z({
                        name: s,
                        eventType: e.type
                    }), !k && R && C.state.next(l({}, n)), t.resolver) {
                    const e = E,
                        {
                            errors: t
                        } = await V([s]);
                    if (e !== E) return;
                    if (D([s]), v(I), !d) return void(!Ml(F) && C.state.next(F));
                    const i = bc(n.errors, o, s),
                        a = bc(t, o, i.name || s);
                    m = a.error, s = a.name, b = Ml(t)
                } else {
                    const n = E,
                        i = ++S;
                    if (D([s], !0), m = (await Jl(f, p.disabled, a, A, t.shouldUseNativeValidation))[s], n !== E) return;
                    if (D([s]), v(I), d)
                        if (m) b = !1;
                        else if (x("isValid")) {
                        if (b = await U({
                                fields: o,
                                onlyCheckValid: !0,
                                name: s,
                                eventType: e.type
                            }), n !== E) return;
                        v(I), i !== S && (b = void 0)
                    }
                }
                d && (f._f.deps && (!Array.isArray(f._f.deps) || f._f.deps.length > 0) && Y(f._f.deps), ((e, o, i, a) => {
                    const r = _l(n.errors, e),
                        s = x("isValid") && El(o) && n.isValid !== o;
                    if (t.delayError && i ? (u[e] = O(e, () => P(e, i)), u[e](t.delayError)) : (T(e), i ? kl(n.errors, e, i) : Ql(n.errors, e), n.errors = l({}, n.errors)), (i ? !jl(r, i, !0) : r) || !Ml(a) || s) {
                        const t = c(l(l({}, a), s && El(o) ? {
                            isValid: o
                        } : {}), {
                            errors: n.errors,
                            name: e
                        });
                        C.state.next(t)
                    }
                })(s, b, m, F), _ && Object.prototype.hasOwnProperty.call(u, s) && u[s](0))
            }
            var y
        },
        J = (e, t) => {
            if (_l(n.errors, t) && e.focus) return e.focus(), 1
        },
        Y = async (e, i = {}) => {
            let a, s;
            r.keepIsValid = !1;
            const d = Yl(e),
                f = E;
            if (t.resolver) {
                const t = await (async e => {
                    const t = E,
                        i = I,
                        a = e ? e.filter(e => _l(o, e)) : [],
                        {
                            errors: r
                        } = await V(e);
                    if (t !== E) return r;
                    if (D(e), e) {
                        for (const t of e) {
                            if (a.includes(t) && (!_l(o, t) || k[t] > i)) {
                                Ql(r, t);
                                continue
                            }
                            const e = _l(r, t);
                            j(t);
                            const s = p.array.has(t) && Gs(e) && !Object.keys(e).some(e => !Number.isNaN(Number(e))),
                                l = _l(o, t),
                                c = Gs(l) && Object.keys(l).some(e => "_f" !== e);
                            s ? Fl(n.errors, {
                                [t]: e
                            }, t) : e && (e.type || e.message) || Array.isArray(e) || Gs(e) && c ? kl(n.errors, t, e) : Ql(n.errors, t)
                        }
                        n.errors = l({}, n.errors)
                    } else Object.keys(u).forEach(T), n.errors = r;
                    return r
                })(Sl(e) ? e : d);
                a = Ml(t), s = e ? !d.some(e => _l(t, e)) : a
            } else e ? (s = (await Promise.all(d.map(async e => {
                const t = _l(o, e);
                return await U({
                    fields: t && t._f ? {
                        [e]: t
                    } : t,
                    eventType: ol
                })
            }))).every(Boolean), (s || n.isValid) && N()) : s = a = await U({
                fields: o,
                name: e,
                eventType: ol
            });
            if (f !== E) return s;
            if (i.delayError && t.delayError && Ll(e)) {
                const o = _l(n.errors, e);
                o ? (Ql(n.errors, e), u[e] = O(e, () => P(e, o)), u[e](t.delayError)) : T(e)
            }
            if (i.shouldTouch) {
                const t = e => {
                    !p.array.has(e) && kl(n.touchedFields, e, !0)
                };
                for (const n of e ? d : p.mount) {
                    const e = _l(o, n);
                    Gs(e) || Array.isArray(e) ? Pl(o, (e, n) => t(n), [n]) : t(n)
                }
            }
            return n.errors = l({}, n.errors), C.state.next(c(l(l(l({}, !Ll(e) || x("isValid") && a !== n.isValid ? {} : {
                name: e
            }), t.resolver || !e ? {
                isValid: a
            } : {}), i.shouldTouch && x("touchedFields") ? {
                touchedFields: n.touchedFields
            } : {}), {
                errors: n.errors
            })), i.shouldFocus && !s && Pl(o, J, e ? d : p.mount), s
        },
        X = (e, t) => {
            const o = t || n,
                i = _l(o.errors, e);
            return {
                invalid: !!i,
                isDirty: !!_l(o.dirtyFields, e),
                error: i,
                isValidating: !!_l(o.validatingFields, e),
                isTouched: !!_l(o.touchedFields, e)
            }
        },
        Q = e => {
            const t = e ? Yl(e) : void 0;
            t ? t.forEach(e => {
                j(e), Ql(n.errors, e), n.errors = l({}, n.errors), C.state.next({
                    name: e,
                    errors: n.errors
                })
            }) : (Object.keys(u).forEach(T), n.errors = {}, C.state.next({
                errors: n.errors
            }))
        },
        ee = (e, t, i) => {
            var a;
            j(e);
            const r = _l(o, e, {
                    _f: {}
                }),
                s = r._f && r._f.ref,
                p = _l(n.errors, e) || {},
                {
                    ref: u,
                    message: f,
                    type: m,
                    types: h
                } = p,
                g = d(p, ["ref", "message", "type", "types"]);
            if (kl(n.errors, e, c(l(l({}, g), t), {
                    ref: s
                })), n.errors = l({}, n.errors), C.state.next({
                    name: e,
                    errors: n.errors,
                    isValid: !1
                }), i && i.shouldFocus) {
                const e = (null === (a = r._f) || void 0 === a ? void 0 : a.refs) ? r._f.refs.find(e => !e.disabled) || r._f.refs[0] : s;
                e && e.focus && e.focus()
            }
        },
        te = e => {
            const t = {
                name: e.name,
                exact: e.exact
            };
            e.formState && e.formState.values && m.add(t);
            const {
                unsubscribe: o
            } = C.state.subscribe({
                next: t => {
                    if (wc(e.name, t.name, e.exact) && ((e, t, n) => {
                            const o = Object.keys(e).filter(e => "name" !== e);
                            return !o.length || n && o.length >= Object.keys(t).length || o.find(e => t[e] === (!n || cl))
                        })(t, e.formState || y, e.reRenderRoot)) {
                        const o = t.values || l({}, a);
                        e.callback(c(l(l({}, n), t), {
                            validatingFields: n.validatingFields,
                            isValidating: n.isValidating,
                            values: o,
                            defaultValues: i
                        }))
                    }
                }
            });
            return () => {
                m.delete(t), o()
            }
        },
        ne = (e, r = {}) => {
            const s = e ? Yl(e) : [...p.mount],
                c = new Set(s);
            if (e)
                for (const t of p.mount) s.some(e => t.startsWith(`${e}.`)) && c.add(t);
            r.keepIsValidating || L(c);
            for (const l of c) p.mount.delete(l), p.array.delete(l), p.disabled.delete(l), Ql(o, l), !r.keepValue && Ql(a, l), r.keepError || (j(l), Ql(n.errors, l)), !r.keepDirty && Ql(n.dirtyFields, l), !r.keepTouched && Ql(n.touchedFields, l), !t.shouldUnregister && !r.keepDefaultValue && Ql(i, l);
            r.keepError || (n.errors = l({}, n.errors)), m.size && C.state.next({
                values: Qs(a)
            }), C.state.next(l(l(l({}, n), r.keepDirty ? {} : {
                isDirty: H()
            }), r.keepIsValidating ? {} : {
                isValidating: !Ml(n.validatingFields)
            })), !r.keepIsValid && N()
        },
        oe = ({
            disabled: e,
            name: t
        }) => {
            if (El(e) && r.mount || e || p.disabled.has(t)) {
                const n = p.disabled.has(t) !== !!e;
                e ? p.disabled.add(t) : p.disabled.delete(t), n && r.mount && !r.action && N()
            }
        },
        ie = (e, n = {}) => {
            let a = _l(o, e);
            const s = El(n.disabled) || El(t.disabled),
                d = !p.registerName.has(e) && a && a._f && !a._f.mount;
            if (a && a._f || (k[e] = ++I), kl(o, e, c(l({}, a || {}), {
                    _f: l(c(l({}, a && a._f ? a._f : {
                        ref: {
                            name: e
                        }
                    }), {
                        name: e,
                        mount: !0
                    }), n)
                })), p.mount.add(e), a && a._f) {
                const t = _l(o, e);
                for (const e of vl) e in n || delete t._f[e]
            }
            return a && !d ? oe({
                disabled: El(n.disabled) ? n.disabled : t.disabled,
                name: e
            }) : M(e, !0, n.value), c(l(l({}, s ? {
                disabled: n.disabled || t.disabled
            } : {}), t.progressive ? {
                required: !!gc(n.required),
                min: gc(n.min),
                max: gc(n.max),
                minLength: gc(n.minLength),
                maxLength: gc(n.maxLength),
                pattern: gc(n.pattern)
            } : {}), {
                name: e,
                onChange: G,
                onBlur: G,
                ref: s => {
                    if (s) {
                        p.registerName.add(e), ie(e, n), p.registerName.delete(e), a = _l(o, e);
                        const t = Sl(s.value) && s.querySelectorAll && s.querySelectorAll("input,select,textarea")[0] || s,
                            r = (e => Vl(e) || $s(e))(t),
                            c = a._f.refs || [];
                        if (r ? c.find(e => e === t) : t === a._f.ref) return;
                        const d = l({}, a._f);
                        r ? (d.refs = [...c.filter(ac), t, ...Array.isArray(_l(i, e)) ? [{}] : []], d.ref = {
                            type: t.type,
                            name: e
                        }) : (d.ref = t, delete d.refs), kl(o, e, {
                            _f: d
                        }), M(e, !1, void 0, t)
                    } else a = _l(o, e, {}), a._f && (a._f.mount = !1), (t.shouldUnregister || n.shouldUnregister) && (!((e, t) => t.split(".").some((t, n, o) => !isNaN(Number(t)) && e.has(o.slice(0, n).join("."))))(p.array, e) || !r.action) && p.unMount.add(e)
                }
            })
        },
        ae = () => t.shouldFocusError && !t.shouldUseNativeValidation && Pl(o, J, p.mount),
        re = (e, i) => async r => {
            let s, c, d = !1;
            r && (r.preventDefault && r.preventDefault(), r.persist && r.persist());
            let f = Qs(a);
            C.state.next({
                isSubmitting: !0
            });
            const m = E,
                h = e => {
                    throw m === E && C.state.next({
                        isSubmitting: !1
                    }), e
                };
            if (t.resolver) {
                let e;
                try {
                    e = await V()
                } catch (g) {
                    h(g)
                }
                const {
                    errors: t,
                    values: o
                } = e;
                if (m !== E) return;
                D(), Object.keys(u).forEach(T), n.errors = t, f = Qs(o)
            } else {
                try {
                    await U({
                        fields: o,
                        eventType: nl
                    })
                } catch (g) {
                    h(g)
                }
                if (m !== E) return;
                Ql(n.errors, bl), n.errors = l({}, n.errors)
            }
            if (p.disabled.size && (Gs(f) || Array.isArray(f)))
                for (const e of p.disabled) Ql(f, e);
            if (Ml(n.errors)) {
                C.state.next({
                    errors: {}
                });
                try {
                    s = await e(f, r)
                } catch (g) {
                    d = !0, c = g
                }
            } else {
                if (i) try {
                    await i(l({}, n.errors), r)
                } catch (g) {
                    h(g)
                }
                m === E && (ae(), setTimeout(ae))
            }
            if (m === E && C.state.next({
                    isSubmitted: !0,
                    isSubmitting: !1,
                    isSubmitSuccessful: Ml(n.errors) && !d,
                    submitCount: n.submitCount + 1,
                    errors: n.errors
                }), d) throw c;
            return s
        },
        se = (e, d = {}) => {
            E++;
            const f = e ? Qs(e) : i,
                m = Qs(f),
                h = Ml(e),
                g = m,
                v = o;
            if (Object.keys(u).forEach(T), d.keepDefaultValues || (i = f), !d.keepValues) {
                if (d.keepDirtyValues) {
                    const e = new Set([...p.mount, ...sc(fc(i, a, void 0, v), n.dirtyFields)]);
                    for (const t of e) {
                        const e = _l(n.dirtyFields, t),
                            o = _l(a, t),
                            i = _l(g, t);
                        e && !Sl(o) ? kl(g, t, o) : e || Sl(i) || Z(t, i)
                    }
                } else {
                    if (Xs && Sl(e))
                        for (const e of p.mount) {
                            const t = _l(o, e);
                            if (t && t._f) {
                                const e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
                                if (Bl(e)) {
                                    const t = e.closest("form");
                                    if (t) {
                                        t.reset();
                                        break
                                    }
                                }
                            }
                        }
                    if (d.keepFieldsRef)
                        for (const e of p.mount) Z(e, _l(g, e));
                    else o = {}
                }
                if (t.shouldUnregister) {
                    if (a = d.keepDefaultValues ? Qs(i) : {}, d.keepFieldsRef)
                        for (const e of p.mount) kl(a, e, _l(g, e))
                } else a = Qs(g);
                C.array.next({
                    values: l({}, g)
                }), C.state.next({
                    name: void 0,
                    type: void 0,
                    values: l({}, g)
                })
            }
            p = {
                mount: d.keepDirtyValues || d.keepFieldsRef ? p.mount : new Set,
                unMount: new Set,
                array: new Set,
                registerName: new Set,
                disabled: d.keepValues || d.keepDirtyValues || d.keepFieldsRef ? new Set([...p.disabled].filter(e => _l(o, e))) : new Set,
                watch: new Set,
                watchAll: !1,
                focus: ""
            }, r.mount = !y.isValid || !!d.keepIsValid || !!d.keepDirtyValues || !t.shouldUnregister && !Ml(g), r.watch = !!t.shouldUnregister, r.keepIsValid = !!d.keepIsValid, r.action = !1, r.actionArrayLengths.clear(), s = !1, d.keepErrors || (n.errors = {}), C.state.next(c(l({
                submitCount: d.keepSubmitCount ? n.submitCount : 0,
                isDirty: !h && (d.keepDirty ? n.isDirty : d.keepValues ? H() : !(!d.keepDefaultValues || !e || jl(e, i))),
                isSubmitted: !!d.keepIsSubmitted && n.isSubmitted,
                dirtyFields: h ? {} : d.keepDirtyValues ? d.keepDefaultValues && a ? fc(i, a, void 0, v) : n.dirtyFields : d.keepDefaultValues && e ? fc(i, e, void 0, v) : d.keepDirty ? n.dirtyFields : d.keepValues ? fc(i, a, void 0, v) : {},
                touchedFields: d.keepTouched ? n.touchedFields : {}
            }, d.keepIsValidating || !n.isValidating && Ml(n.validatingFields) ? null : {
                validatingFields: {},
                isValidating: !1
            }), {
                errors: d.keepErrors ? n.errors : {},
                isSubmitSuccessful: !!d.keepIsSubmitSuccessful && n.isSubmitSuccessful,
                isSubmitting: !1,
                defaultValues: i
            }))
        },
        le = (e, n) => se(Il(e) ? e(a) : e, l(l({}, t.resetOptions), n));
    C.state.subscribe({
        next: e => {
            const t = e,
                {
                    name: o,
                    type: i,
                    values: a
                } = t,
                r = d(t, ["name", "type", "values"]);
            Object.keys(r).length && (n = l(l({}, n), r))
        }
    });
    const ce = {
        control: {
            register: ie,
            unregister: ne,
            getFieldState: X,
            handleSubmit: re,
            setError: ee,
            _subscribe: te,
            _runSchema: V,
            _updateIsValidating: D,
            _focusError: ae,
            _getWatch: $,
            _getDirty: H,
            _setValid: N,
            _setFieldArray: (e, i = [], d, p, u = !0, f = !0) => {
                if (p && d && !t.disabled) {
                    r.action = !0, r.keepIsValid = !1;
                    const t = _l(o, e),
                        a = t && t._f,
                        m = a ? Object.assign([], t) : t;
                    if (r.actionArrayLengths.has(e) || r.actionArrayLengths.set(e, Array.isArray(m) ? m.length : 0), f && Array.isArray(m)) {
                        const t = d(m, p.argA, p.argB) || m;
                        a ? kl(o, e, c(l({}, t), {
                            _f: a
                        })) : u && kl(o, e, t)
                    }
                    const h = _l(n.errors, e);
                    if (f && Array.isArray(h)) {
                        const t = h.root,
                            o = d(h, p.argA, p.argB) || h;
                        t && (o.root = t), u && kl(n.errors, e, o), ((e, t) => {
                            const n = _l(e, t);
                            !Xl(n).length && (!n || !n.root) && Ql(e, t)
                        })(n.errors, e), n.errors = l({}, n.errors)
                    }
                    const g = _l(n.touchedFields, e),
                        v = f && Array.isArray(g);
                    if (v) {
                        const t = d(g, p.argA, p.argB);
                        u && kl(n.touchedFields, e, t)
                    }
                    const y = _l(n.dirtyFields, e);
                    if (f && Array.isArray(y)) {
                        const t = d(y, p.argA, p.argB) || y;
                        u && kl(n.dirtyFields, e, t)
                    }
                    x("dirtyFields") ? R() : s = !0, C.state.next(c(l({
                        name: e,
                        isDirty: H(e, i),
                        dirtyFields: n.dirtyFields
                    }, v && {
                        touchedFields: n.touchedFields
                    }), {
                        errors: n.errors,
                        isValid: n.isValid
                    }))
                } else kl(a, e, i)
            },
            _setDisabledField: oe,
            _setErrors: e => {
                Object.keys(u).forEach(T);
                const t = !Ml(e);
                n.errors = Qs(e), C.state.next(l({
                    errors: n.errors
                }, t ? {
                    isValid: !1
                } : {})), !t && r.mount && N()
            },
            _getFieldArray: e => Xl(_l(r.mount ? a : i, e, t.shouldUnregister ? _l(i, e, []) : [])),
            _reset: se,
            _resetDefaultValues: () => Il(t.defaultValues) && t.defaultValues().then(e => {
                le(e, t.resetOptions), C.state.next({
                    isLoading: !1
                })
            }),
            _removeUnmounted: () => {
                for (const e of p.unMount) {
                    const t = _l(o, e);
                    t && (t._f.refs ? t._f.refs.every(e => !ac(e)) : !ac(t._f.ref)) && ne(e)
                }
                p.unMount = new Set
            },
            _disableForm: e => {
                El(e) && (C.state.next({
                    disabled: e
                }), Pl(o, (t, n) => {
                    const i = _l(o, n);
                    i && (t.disabled = i._f.disabled || e, Array.isArray(i._f.refs) && i._f.refs.forEach(t => {
                        t.disabled = i._f.disabled || e
                    }))
                }, 0))
            },
            _subjects: C,
            _proxyFormState: y,
            get _fields() {
                return o
            },
            get _formValues() {
                return a
            },
            get _state() {
                return r
            },
            set _state(e) {
                r = e
            },
            get _defaultValues() {
                return i
            },
            get _names() {
                return p
            },
            set _names(e) {
                p = e
            },
            get _formState() {
                return n
            },
            get _options() {
                return t
            },
            set _options(e) {
                t = l(l({}, t), e), h = Dl(t.mode), g = Dl(t.reValidateMode), A = t.criteriaMode === cl
            }
        },
        subscribe: e => {
            r.mount = !0;
            const t = Object.keys(e.formState || {}).filter(t => e.formState && e.formState[t]);
            for (const o of t) b[o] = (b[o] || 0) + 1;
            const n = te(c(l({}, e), {
                formState: l(l({}, v), e.formState)
            }));
            return () => {
                for (const e of t.splice(0)) b[e]--;
                n()
            }
        },
        trigger: Y,
        register: ie,
        handleSubmit: re,
        watch: (e, t) => {
            if (Il(e)) {
                const n = {};
                m.add(n);
                const {
                    unsubscribe: o
                } = C.state.subscribe({
                    next: n => "values" in n && e(n.values || $(void 0, t), n)
                });
                return {
                    unsubscribe: () => {
                        m.delete(n), o()
                    }
                }
            }
            return $(e, t, !0)
        },
        setValue: Z,
        setValues: (e, t = {}) => {
            const o = Il(e) ? e(a) : e;
            if (!jl(a, o) || t.shouldValidate || t.shouldDirty || t.shouldTouch) {
                a = l(l({}, a), o);
                for (const e of new Set([...p.mount, ...p.array])) oc(o, e) && W(e, _l(o, e), t, !0, !0);
                if (t.shouldDirty && x("isDirty", "dirtyFields"))
                    for (const e of Object.keys(o)) B(e, a[e], !1, !0);
                C.state.next(l(c(l({}, n), {
                    name: void 0,
                    type: void 0
                }), m.size ? {
                    values: a
                } : {})), t.shouldValidate && N()
            }
        },
        getValues: (e, t) => {
            let o = Sl(e) && !t ? l({}, r.mount ? a : i) : r.mount ? a : i;
            return t && (o = tc(t.dirtyFields ? n.dirtyFields : n.touchedFields, o)), Sl(e) ? o : Ll(e) ? _l(o, e) : e.map(e => _l(o, e))
        },
        getErrors: e => Sl(e) ? l({}, n.errors) : Ll(e) ? _l(n.errors, e) : e.map(e => _l(n.errors, e)),
        reset: le,
        resetField: (e, t = {}) => {
            _l(o, e) && (L([e]), Sl(t.defaultValue) ? Z(e, Qs(_l(i, e))) : (Z(e, t.defaultValue), i = Qs(i), kl(i, e, Qs(t.defaultValue))), t.keepTouched || Ql(n.touchedFields, e), t.keepDirty || (Ql(n.dirtyFields, e), n.isDirty = Sl(t.defaultValue) ? H() : H(e, Qs(_l(i, e)))), t.keepError || (j(e), Ql(n.errors, e), n.errors = l({}, n.errors), N()), C.state.next(c(l({}, n), {
                isValidating: !Ml(n.validatingFields)
            })))
        },
        resetDefaultValues: (e, t = {}) => {
            if (i = Qs(e), !t.keepDirty) {
                const e = fc(i, a, void 0, o);
                n.dirtyFields = e, n.isDirty = !Ml(e)
            }
            t.keepIsValid || N(), C.state.next(c(l({}, n), {
                defaultValues: i
            }))
        },
        clearErrors: Q,
        unregister: ne,
        setError: ee,
        setFocus: (e, t = {}) => {
            const n = _l(o, e),
                i = n && n._f;
            if (i) {
                const e = i.refs ? i.refs.find(e => !e.disabled) || i.refs[0] : i.ref;
                e.focus && setTimeout(() => {
                    e.focus(), t.shouldSelect && Il(e.select) && e.select()
                })
            }
        },
        getFieldState: X
    };
    return c(l({}, ce), {
        formControl: ce
    })
}
const Ec = {
    mode: Cc.mode,
    reValidateMode: Cc.reValidateMode,
    shouldFocusError: Cc.shouldFocusError,
    resolver: void 0,
    criteriaMode: void 0,
    delayError: void 0,
    shouldUnregister: void 0,
    shouldUseNativeValidation: void 0,
    context: void 0,
    progressive: void 0,
    resetOptions: void 0
};

function Ic(e = {}) {
    const t = L.useRef(void 0),
        n = L.useRef(void 0),
        o = L.useRef(e.formControl),
        i = L.useRef(!1),
        a = L.useRef(!!e.validate),
        r = L.useRef(!!e.errors),
        s = L.useRef(!1),
        [p, u] = L.useState(() => c(l({}, Qs(Sc)), {
            isLoading: Il(e.defaultValues),
            errors: e.errors || {},
            disabled: e.disabled || !1,
            defaultValues: Il(e.defaultValues) ? void 0 : e.defaultValues
        }));
    if (!t.current || e.formControl && o.current !== e.formControl)
        if (o.current = e.formControl, i.current = !1, e.formControl) t.current = c(l({}, e.formControl), {
            formState: p
        }), e.defaultValues && !Il(e.defaultValues) && e.formControl.reset(e.defaultValues, e.resetOptions);
        else {
            const n = _c(e),
                {
                    formControl: o
                } = n,
                i = d(n, ["formControl"]);
            t.current = c(l({}, i), {
                formState: p
            })
        }
    const f = t.current.control,
        m = f._options,
        h = {};
    for (const l in Ec) l in m && !(l in e) && (h[l] = Ec[l]);
    i.current && !e.disabled && (h.disabled = !1), f._options = c(l(l({}, h), e), {
        validate: e.validate
    });
    const g = () => c(l({}, f._formState), {
            defaultValues: f._defaultValues
        }),
        {
            resyncIfNeeded: v,
            snapshot: y
        } = function(e, t = Qs) {
            const n = L.useRef(!1),
                o = L.useRef(!1),
                i = L.useRef(void 0),
                a = L.useRef(0);
            return a.current++, !o.current && e && (o.current = !0, i.current = t(e())), {
                resyncIfNeeded: L.useCallback((e, t, r) => {
                    if (e && (n.current || o.current && a.current > 1)) {
                        const e = t();
                        jl(i.current, e) || r(e)
                    }
                    n.current = !0
                }, []),
                snapshot: L.useCallback((e, n) => {
                    e && (i.current = t(n()))
                }, [t])
            }
        }(g, Nl);
    return Al(() => {
        v(!0, g, u);
        const e = f._subscribe({
            formState: f._proxyFormState,
            callback: () => u(c(l({}, f._formState), {
                defaultValues: f._defaultValues
            })),
            reRenderRoot: !0
        });
        return u(e => c(l({}, e), {
            isReady: !0
        })), f._formState.isReady = !0, f._subjects.state.next({
            isReady: !0
        }), () => {
            e(), y(!0, g)
        }
    }, [f, v, y]), L.useEffect(() => {
        f._disableForm(!(i.current && !e.disabled) && e.disabled), i.current = !!e.disabled
    }, [f, e.disabled]), L.useEffect(() => {
        e.mode && (f._options.mode = e.mode), e.reValidateMode && (f._options.reValidateMode = e.reValidateMode)
    }, [f, e.mode, e.reValidateMode]), L.useEffect(() => {
        e.errors ? (f._setErrors(e.errors), f._focusError()) : r.current && f._setErrors({}), r.current = !!e.errors
    }, [f, e.errors]), L.useEffect(() => {
        a.current && !e.validate && t.current && t.current.clearErrors(yl), a.current = !!e.validate
    }, [e.validate]), L.useEffect(() => {
        e.shouldUnregister && f._subjects.state.next({
            values: f._getWatch()
        })
    }, [f, e.shouldUnregister]), L.useEffect(() => {
        if (f._proxyFormState.isDirty) {
            const e = f._getDirty();
            e !== p.isDirty && f._subjects.state.next({
                isDirty: e
            })
        }
    }, [f, p.isDirty]), L.useEffect(() => {
        e.values && !jl(e.values, n.current) ? (f._reset(e.values, l({
            keepFieldsRef: !0
        }, f._options.resetOptions)), f._options.resetOptions && f._options.resetOptions.keepIsValid || f._setValid(), n.current = e.values, u(e => l({}, e))) : f._resetDefaultValues()
    }, [f, e.values]), L.useEffect(() => {
        f._state.mount && (s.current || e.values) || (f._setValid(), f._state.mount = !0), s.current = !0, f._state.watch && (f._state.watch = !1, f._subjects.state.next(l({}, f._formState))), f._removeUnmounted()
    }), t.current.formState = L.useMemo(() => ((e, t, n, o = !0) => {
        const i = {};
        for (const a in e) Object.defineProperty(i, a, {
            get: () => {
                const n = a;
                return t._proxyFormState[n] !== cl && (t._proxyFormState[n] = !o || cl), e[n]
            }
        });
        return i
    })(p, f), [f, p]), t.current
}
L.createContext(null).displayName = "HookFormContext";
const kc = class e extends vo {
    constructor() {
        super(e.baseUrl)
    }
    async submitSurvey(e, t) {
        return this.Responsify(await this.instance.post(`api/bot/submit-survey/${t}`, e))
    }
    async submitSurveyForCsatAfterHandover(e, t) {
        return this.Responsify(await this.instance.post(`api/submit-survey/${t}`, e))
    }
};
p(kc, "baseUrl", v("SHARED_SERVICE", ""));
let Ac = kc;
var Oc = "-ms-",
    Tc = "-moz-",
    jc = "-webkit-",
    Nc = "comm",
    Lc = "rule",
    Dc = "decl",
    Rc = "@keyframes",
    Pc = Math.abs,
    Fc = String.fromCharCode,
    Mc = Object.assign;

function Bc(e) {
    return e.trim()
}

function Vc(e, t) {
    return (e = t.exec(e)) ? e[0] : e
}

function zc(e, t, n) {
    return e.replace(t, n)
}

function Uc(e, t, n) {
    return e.indexOf(t, n)
}

function Hc(e, t) {
    return 0 | e.charCodeAt(t)
}

function $c(e, t, n) {
    return e.slice(t, n)
}

function qc(e) {
    return e.length
}

function Kc(e) {
    return e.length
}

function Wc(e, t) {
    return t.push(e), e
}

function Zc(e, t) {
    return e.filter(function(e) {
        return !Vc(e, t)
    })
}
var Gc = 1,
    Jc = 1,
    Yc = 0,
    Xc = 0,
    Qc = 0,
    ed = "";

function td(e, t, n, o, i, a, r, s) {
    return {
        value: e,
        root: t,
        parent: n,
        type: o,
        props: i,
        children: a,
        line: Gc,
        column: Jc,
        length: r,
        return: "",
        siblings: s
    }
}

function nd(e, t) {
    return Mc(td("", null, null, "", null, null, 0, e.siblings), e, {
        length: -e.length
    }, t)
}

function od(e) {
    for (; e.root;) e = nd(e.root, {
        children: [e]
    });
    Wc(e, e.siblings)
}

function id() {
    return Qc = Xc > 0 ? Hc(ed, --Xc) : 0, Jc--, 10 === Qc && (Jc = 1, Gc--), Qc
}

function ad() {
    return Qc = Xc < Yc ? Hc(ed, Xc++) : 0, Jc++, 10 === Qc && (Jc = 1, Gc++), Qc
}

function rd() {
    return Hc(ed, Xc)
}

function sd() {
    return Xc
}

function ld(e, t) {
    return $c(ed, e, t)
}

function cd(e) {
    switch (e) {
        case 0:
        case 9:
        case 10:
        case 13:
        case 32:
            return 5;
        case 33:
        case 43:
        case 44:
        case 47:
        case 62:
        case 64:
        case 126:
        case 59:
        case 123:
        case 125:
            return 4;
        case 58:
            return 3;
        case 34:
        case 39:
        case 40:
        case 91:
            return 2;
        case 41:
        case 93:
            return 1
    }
    return 0
}

function dd(e) {
    return Bc(ld(Xc - 1, fd(91 === e ? e + 2 : 40 === e ? e + 1 : e)))
}

function pd(e) {
    for (;
        (Qc = rd()) && Qc < 33;) ad();
    return cd(e) > 2 || cd(Qc) > 3 ? "" : " "
}

function ud(e, t) {
    for (; --t && ad() && !(Qc < 48 || Qc > 102 || Qc > 57 && Qc < 65 || Qc > 70 && Qc < 97););
    return ld(e, sd() + (t < 6 && 32 == rd() && 32 == ad()))
}

function fd(e) {
    for (; ad();) switch (Qc) {
        case e:
            return Xc;
        case 34:
        case 39:
            34 !== e && 39 !== e && fd(Qc);
            break;
        case 40:
            41 === e && fd(e);
            break;
        case 92:
            ad()
    }
    return Xc
}

function md(e, t) {
    for (; ad() && e + Qc !== 57 && (e + Qc !== 84 || 47 !== rd()););
    return "/*" + ld(t, Xc - 1) + "*" + Fc(47 === e ? e : ad())
}

function hd(e) {
    for (; !cd(rd());) ad();
    return ld(e, Xc)
}

function gd(e) {
    return function(e) {
        return ed = "", e
    }(vd("", null, null, null, [""], e = function(e) {
        return Gc = Jc = 1, Yc = qc(ed = e), Xc = 0, []
    }(e), 0, [0], e))
}

function vd(e, t, n, o, i, a, r, s, l) {
    for (var c = 0, d = 0, p = r, u = 0, f = 0, m = 0, h = 1, g = 1, v = 1, y = 0, b = "", x = i, w = a, C = o, S = b; g;) switch (m = y, y = ad()) {
        case 40:
            if (108 != m && 58 == Hc(S, p - 1)) {
                -1 != Uc(S += zc(dd(y), "&", "&\f"), "&\f", Pc(c ? s[c - 1] : 0)) && (v = -1);
                break
            }
        case 34:
        case 39:
        case 91:
            S += dd(y);
            break;
        case 9:
        case 10:
        case 13:
        case 32:
            S += pd(m);
            break;
        case 92:
            S += ud(sd() - 1, 7);
            continue;
        case 47:
            switch (rd()) {
                case 42:
                case 47:
                    Wc(bd(md(ad(), sd()), t, n, l), l), 5 != cd(m || 1) && 5 != cd(rd() || 1) || !qc(S) || " " === $c(S, -1, void 0) || (S += " ");
                    break;
                default:
                    S += "/"
            }
            break;
        case 123 * h:
            s[c++] = qc(S) * v;
        case 125 * h:
        case 59:
        case 0:
            switch (y) {
                case 0:
                case 125:
                    g = 0;
                case 59 + d:
                    -1 == v && (S = zc(S, /\f/g, "")), f > 0 && (qc(S) - p || 0 === h && 47 === m) && Wc(f > 32 ? xd(S + ";", o, n, p - 1, l) : xd(zc(S, " ", "") + ";", o, n, p - 2, l), l);
                    break;
                case 59:
                    S += ";";
                default:
                    if (Wc(C = yd(S, t, n, c, d, i, s, b, x = [], w = [], p, a), a), 123 === y)
                        if (0 === d) vd(S, t, C, C, x, a, p, s, w);
                        else {
                            switch (u) {
                                case 99:
                                    if (110 === Hc(S, 3)) break;
                                case 108:
                                    if (97 === Hc(S, 2)) break;
                                default:
                                    d = 0;
                                case 100:
                                case 109:
                                case 115:
                            }
                            d ? vd(e, C, C, o && Wc(yd(e, C, C, 0, 0, i, s, b, i, x = [], p, w), w), i, w, p, s, o ? x : w) : vd(S, C, C, C, [""], w, 0, s, w)
                        }
            }
            c = d = f = 0, h = v = 1, b = S = "", p = r;
            break;
        case 58:
            p = 1 + qc(S), f = m;
        default:
            if (h < 1)
                if (123 == y) --h;
                else if (125 == y && 0 == h++ && 125 == id()) continue;
            switch (S += Fc(y), y * h) {
                case 38:
                    v = d > 0 ? 1 : (S += "\f", -1);
                    break;
                case 44:
                    s[c++] = (qc(S) - 1) * v, v = 1;
                    break;
                case 64:
                    45 === rd() && (S += dd(ad())), u = rd(), d = p = qc(b = S += hd(sd())), y++;
                    break;
                case 45:
                    45 === m && 2 == qc(S) && (h = 0)
            }
    }
    return a
}

function yd(e, t, n, o, i, a, r, s, l, c, d, p) {
    for (var u = i - 1, f = 0 === i ? a : [""], m = Kc(f), h = 0, g = 0, v = 0; h < o; ++h)
        for (var y = 0, b = $c(e, u + 1, u = Pc(g = r[h])), x = e; y < m; ++y)(x = Bc(g > 0 ? f[y] + " " + b : zc(b, /&\f/g, f[y]))) && (l[v++] = x);
    return td(e, t, n, 0 === i ? Lc : s, l, c, d, p)
}

function bd(e, t, n, o) {
    return td(e, t, n, Nc, Fc(Qc), $c(e, 2, -2), 0, o)
}

function xd(e, t, n, o, i) {
    return td(e, t, n, Dc, $c(e, 0, o), $c(e, o + 1, -1), o, i)
}

function wd(e, t, n) {
    switch (function(e, t) {
        return 45 ^ Hc(e, 0) ? (((t << 2 ^ Hc(e, 0)) << 2 ^ Hc(e, 1)) << 2 ^ Hc(e, 2)) << 2 ^ Hc(e, 3) : 0
    }(e, t)) {
        case 5103:
            return jc + "print-" + e + e;
        case 5737:
        case 4201:
        case 3177:
        case 3433:
        case 1641:
        case 4457:
        case 2921:
        case 5572:
        case 6356:
        case 5844:
        case 3191:
        case 6645:
        case 3005:
        case 4215:
        case 6389:
        case 5109:
        case 5365:
        case 5621:
        case 3829:
        case 6391:
        case 5879:
        case 5623:
        case 6135:
        case 4599:
            return jc + e + e;
        case 4855:
            return jc + e.replace("add", "source-over").replace("substract", "source-out").replace("intersect", "source-in").replace("exclude", "xor") + e;
        case 4789:
            return Tc + e + e;
        case 5349:
        case 4246:
        case 4810:
        case 6968:
        case 2756:
            return jc + e + Tc + e + Oc + e + e;
        case 5936:
            switch (Hc(e, t + 11)) {
                case 114:
                    return jc + e + Oc + zc(e, /[svh]\w+-[tblr]{2}/, "tb") + e;
                case 108:
                    return jc + e + Oc + zc(e, /[svh]\w+-[tblr]{2}/, "tb-rl") + e;
                case 45:
                    return jc + e + Oc + zc(e, /[svh]\w+-[tblr]{2}/, "lr") + e
            }
        case 6828:
        case 4268:
        case 2903:
            return jc + e + Oc + e + e;
        case 6165:
            return jc + e + Oc + "flex-" + e + e;
        case 5187:
            return jc + e + zc(e, /(\w+).+(:[^]+)/, jc + "box-$1$2" + Oc + "flex-$1$2") + e;
        case 5443:
            return jc + e + Oc + "flex-item-" + zc(e, /flex-|-self/g, "") + (Vc(e, /flex-|baseline/) ? "" : Oc + "grid-row-" + zc(e, /flex-|-self/g, "")) + e;
        case 4675:
            return jc + e + Oc + "flex-line-pack" + zc(e, /align-content|flex-|-self/g, "") + e;
        case 5548:
            return jc + e + Oc + zc(e, "shrink", "negative") + e;
        case 5292:
            return jc + e + Oc + zc(e, "basis", "preferred-size") + e;
        case 6060:
            return jc + "box-" + zc(e, "-grow", "") + jc + e + Oc + zc(e, "grow", "positive") + e;
        case 4554:
            return jc + zc(e, /([^-])(transform)/g, "$1" + jc + "$2") + e;
        case 6187:
            return zc(zc(zc(e, /(zoom-|grab)/, jc + "$1"), /(image-set)/, jc + "$1"), e, "") + e;
        case 5495:
        case 3959:
            return zc(e, /(image-set\([^]*)/, jc + "$1$`$1");
        case 4968:
            return zc(zc(e, /(.+:)(flex-)?(.*)/, jc + "box-pack:$3" + Oc + "flex-pack:$3"), /space-between/, "justify") + jc + e + e;
        case 4200:
            if (!Vc(e, /flex-|baseline/)) return Oc + "grid-column-align" + $c(e, t) + e;
            break;
        case 2592:
        case 3360:
            return Oc + zc(e, "template-", "") + e;
        case 4384:
        case 3616:
            return n && n.some(function(e, n) {
                return t = n, Vc(e.props, /grid-\w+-end/)
            }) ? ~Uc(e + (n = n[t].value), "span", 0) ? e : Oc + zc(e, "-start", "") + e + Oc + "grid-row-span:" + (~Uc(n, "span", 0) ? Vc(n, /\d+/) : +Vc(n, /\d+/) - +Vc(e, /\d+/)) + ";" : Oc + zc(e, "-start", "") + e;
        case 4896:
        case 4128:
            return n && n.some(function(e) {
                return Vc(e.props, /grid-\w+-start/)
            }) ? e : Oc + zc(zc(e, "-end", "-span"), "span ", "") + e;
        case 4095:
        case 3583:
        case 4068:
        case 2532:
            return zc(e, /(.+)-inline(.+)/, jc + "$1$2") + e;
        case 8116:
        case 7059:
        case 5753:
        case 5535:
        case 5445:
        case 5701:
        case 4933:
        case 4677:
        case 5533:
        case 5789:
        case 5021:
        case 4765:
            if (qc(e) - 1 - t > 6) switch (Hc(e, t + 1)) {
                case 109:
                    if (45 !== Hc(e, t + 4)) break;
                case 102:
                    return zc(e, /(.+:)(.+)-([^]+)/, "$1" + jc + "$2-$3$1" + Tc + (108 == Hc(e, t + 3) ? "$3" : "$2-$3")) + e;
                case 115:
                    return ~Uc(e, "stretch", 0) ? wd(zc(e, "stretch", "fill-available"), t, n) + e : e
            }
            break;
        case 5152:
        case 5920:
            return zc(e, /(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/, function(t, n, o, i, a, r, s) {
                return Oc + n + ":" + o + s + (i ? Oc + n + "-span:" + (a ? r : +r - +o) + s : "") + e
            });
        case 4949:
            if (121 === Hc(e, t + 6)) return zc(e, ":", ":" + jc) + e;
            break;
        case 6444:
            switch (Hc(e, 45 === Hc(e, 14) ? 18 : 11)) {
                case 120:
                    return zc(e, /(.+:)([^;\s!]+)(;|(\s+)?!.+)?/, "$1" + jc + (45 === Hc(e, 14) ? "inline-" : "") + "box$3$1" + jc + "$2$3$1" + Oc + "$2box$3") + e;
                case 100:
                    return zc(e, ":", ":" + Oc) + e
            }
            break;
        case 5719:
        case 2647:
        case 2135:
        case 3927:
        case 2391:
            return zc(e, "scroll-", "scroll-snap-") + e
    }
    return e
}

function Cd(e, t) {
    for (var n = "", o = 0; o < e.length; o++) n += t(e[o], o, e, t) || "";
    return n
}

function Sd(e, t, n, o) {
    switch (e.type) {
        case "@layer":
            if (e.children.length) break;
        case "@import":
        case "@namespace":
        case Dc:
            return e.return = e.return || e.value;
        case Nc:
            return "";
        case Rc:
            return e.return = e.value + "{" + Cd(e.children, o) + "}";
        case Lc:
            if (!qc(e.value = e.props.join(","))) return ""
    }
    return qc(n = Cd(e.children, o)) ? e.return = e.value + "{" + n + "}" : ""
}

function _d(e, t, n, o) {
    if (e.length > -1 && !e.return) switch (e.type) {
        case Dc:
            return void(e.return = wd(e.value, e.length, n));
        case Rc:
            return Cd([nd(e, {
                value: zc(e.value, "@", "@" + jc)
            })], o);
        case Lc:
            if (e.length) return function(e, t) {
                return e.map(t).join("")
            }(n = e.props, function(t) {
                switch (Vc(t, o = /(::plac\w+|:read-\w+)/)) {
                    case ":read-only":
                    case ":read-write":
                        od(nd(e, {
                            props: [zc(t, /:(read-\w+)/, ":-moz-$1")]
                        })), od(nd(e, {
                            props: [t]
                        })), Mc(e, {
                            props: Zc(n, o)
                        });
                        break;
                    case "::placeholder":
                        od(nd(e, {
                            props: [zc(t, /:(plac\w+)/, ":" + jc + "input-$1")]
                        })), od(nd(e, {
                            props: [zc(t, /:(plac\w+)/, ":-moz-$1")]
                        })), od(nd(e, {
                            props: [zc(t, /:(plac\w+)/, Oc + "input-$1")]
                        })), od(nd(e, {
                            props: [t]
                        })), Mc(e, {
                            props: Zc(n, o)
                        })
                }
                return ""
            })
    }
}
var Ed, Id, kd = {};

function Ad(e, ...t) {
    return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)
}
const Od = "undefined" != typeof process && void 0 !== kd && (kd.REACT_APP_SC_ATTR || kd.SC_ATTR) || "data-styled",
    Td = "active",
    jd = "data-styled-version",
    Nd = "6.6.0",
    Ld = "/*!sc*/\n",
    Dd = "undefined" != typeof window && "undefined" != typeof document;
if (!L.createContext) throw Ad(19);

function Rd(e) {
    if ("undefined" != typeof process && void 0 !== kd) {
        const t = kd[e];
        if (void 0 !== t && "" !== t) return "false" !== t
    }
}
const Pd = Boolean("boolean" == typeof SC_DISABLE_SPEEDY ? SC_DISABLE_SPEEDY : null !== (Id = null !== (Ed = Rd("REACT_APP_SC_DISABLE_SPEEDY")) && void 0 !== Ed ? Ed : Rd("SC_DISABLE_SPEEDY")) && void 0 !== Id ? Id : "undefined" != typeof process && void 0 !== kd && !1),
    Fd = "sc-keyframes-";
let Md = new Map,
    Bd = new Map,
    Vd = 1;
const zd = e => {
        if (Md.has(e)) return Md.get(e);
        for (; Bd.has(Vd);) Vd++;
        const t = Vd++;
        return Md.set(e, t), Bd.set(t, e), t
    },
    Ud = e => Bd.get(e),
    Hd = (e, t) => {
        Vd = t + 1, Md.set(e, t), Bd.set(t, e)
    },
    $d = Object.freeze([]),
    qd = Object.freeze({});
const Kd = /[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,
    Wd = /(^-|-$)/g;

function Zd(e) {
    return e.replace(Kd, "-").replace(Wd, "")
}
const Gd = /(a)(d)/gi,
    Jd = e => String.fromCharCode(e + (e > 25 ? 39 : 97));

function Yd(e) {
    let t, n = "";
    for (t = Math.abs(e); t > 52; t = t / 52 | 0) n = Jd(t % 52) + n;
    return (Jd(t % 52) + n).replace(Gd, "$1-$2")
}
const Xd = 5381,
    Qd = (e, t) => {
        let n = t.length;
        for (; n;) e = 33 * e ^ t.charCodeAt(--n);
        return e
    },
    ep = e => Qd(Xd, e);

function tp(e) {
    return Yd(ep(e) >>> 0)
}

function np(e) {
    return "string" == typeof e && !0
}

function op(e) {
    return np(e) ? `styled.${e}` : `Styled(${function(e){return e.displayName||e.name||"Component"}(e)})`
}
const ip = Symbol.for("react.memo"),
    ap = Symbol.for("react.forward_ref"),
    rp = {
        contextType: !0,
        defaultProps: !0,
        displayName: !0,
        getDerivedStateFromError: !0,
        getDerivedStateFromProps: !0,
        propTypes: !0,
        type: !0
    },
    sp = {
        name: !0,
        length: !0,
        prototype: !0,
        caller: !0,
        callee: !0,
        arguments: !0,
        arity: !0
    },
    lp = {
        $$typeof: !0,
        compare: !0,
        defaultProps: !0,
        displayName: !0,
        propTypes: !0,
        type: !0
    },
    cp = {
        [ap]: {
            $$typeof: !0,
            render: !0,
            defaultProps: !0,
            displayName: !0,
            propTypes: !0
        },
        [ip]: lp
    };

function dp(e) {
    return ("type" in (t = e) && t.type.$$typeof) === ip ? lp : "$$typeof" in e ? cp[e.$$typeof] : rp;
    var t
}
const pp = Object.defineProperty,
    up = Object.getOwnPropertyNames,
    fp = Object.getOwnPropertySymbols,
    mp = Object.getOwnPropertyDescriptor,
    hp = Object.getPrototypeOf,
    gp = Object.prototype;

function vp(e, t, n) {
    if ("string" != typeof t) {
        const i = hp(t);
        i && i !== gp && vp(e, i, n);
        const a = up(t).concat(fp(t)),
            r = dp(e),
            s = dp(t);
        for (let l = 0; l < a.length; ++l) {
            const i = a[l];
            if (!(i in sp || n && n[i] || s && i in s || r && i in r)) {
                const n = mp(t, i);
                try {
                    pp(e, i, n)
                } catch (o) {}
            }
        }
    }
    return e
}

function yp(e) {
    return "function" == typeof e
}
const bp = Symbol.for("react.forward_ref");

function xp(e) {
    return null != e && ("object" == typeof e || "function" == typeof e) && e.$$typeof === bp && "styledComponentId" in e
}

function wp(e, t) {
    return e && t ? e + " " + t : e || t || ""
}

function Cp(e, t) {
    return e.join("")
}

function Sp(e) {
    return null !== e && "object" == typeof e && e.constructor.name === Object.name && !("props" in e && e.$$typeof)
}

function _p(e, t, n = !1) {
    if (!n && !Sp(e) && !Array.isArray(e)) return t;
    if (Array.isArray(t))
        for (let o = 0; o < t.length; o++) e[o] = _p(e[o], t[o]);
    else if (Sp(t))
        for (const o in t) e[o] = _p(e[o], t[o]);
    return e
}

function Ep(e, t) {
    Object.defineProperty(e, "toString", {
        value: t
    })
}
const Ip = class {
        constructor(e) {
            this.groupSizes = new Uint32Array(512), this.length = 512, this.tag = e, this._cGroup = 0, this._cIndex = 0
        }
        indexOfGroup(e) {
            if (e === this._cGroup) return this._cIndex;
            let t = this._cIndex;
            if (e > this._cGroup)
                for (let n = this._cGroup; n < e; n++) t += this.groupSizes[n];
            else
                for (let n = this._cGroup - 1; n >= e; n--) t -= this.groupSizes[n];
            return this._cGroup = e, this._cIndex = t, t
        }
        insertRules(e, t) {
            if (e >= this.groupSizes.length) {
                const t = this.groupSizes,
                    n = t.length;
                let o = n;
                for (; e >= o;)
                    if (o <<= 1, o < 0) throw Ad(16, `${e}`);
                this.groupSizes = new Uint32Array(o), this.groupSizes.set(t), this.length = o;
                for (let e = n; e < o; e++) this.groupSizes[e] = 0
            }
            let n = this.indexOfGroup(e + 1),
                o = 0;
            for (let i = 0, a = t.length; i < a; i++) this.tag.insertRule(n, t[i]) && (this.groupSizes[e]++, n++, o++);
            o > 0 && this._cGroup > e && (this._cIndex += o)
        }
        clearGroup(e) {
            if (e < this.length) {
                const t = this.groupSizes[e],
                    n = this.indexOfGroup(e),
                    o = n + t;
                this.groupSizes[e] = 0;
                for (let e = n; e < o; e++) this.tag.deleteRule(n);
                t > 0 && this._cGroup > e && (this._cIndex -= t)
            }
        }
        getGroup(e) {
            let t = "";
            if (e >= this.length || 0 === this.groupSizes[e]) return t;
            const n = this.groupSizes[e],
                o = this.indexOfGroup(e),
                i = o + n;
            for (let a = o; a < i; a++) t += this.tag.getRule(a) + Ld;
            return t
        }
    },
    kp = `style[${Od}][${jd}="${Nd}"]`,
    Ap = new RegExp(`^${Od}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),
    Op = e => "undefined" != typeof ShadowRoot && e instanceof ShadowRoot || "host" in e && 11 === e.nodeType,
    Tp = e => {
        if (!e) return document;
        if (Op(e)) return e;
        if ("getRootNode" in e) {
            const t = e.getRootNode();
            if (Op(t)) return t
        }
        return document
    },
    jp = (e, t, n) => {
        const o = n.split(",");
        let i;
        for (let a = 0, r = o.length; a < r; a++)(i = o[a]) && e.registerName(t, i)
    },
    Np = (e, t) => {
        var n;
        const o = (null !== (n = t.textContent) && void 0 !== n ? n : "").split(Ld),
            i = [];
        for (let a = 0, r = o.length; a < r; a++) {
            const t = o[a].trim();
            if (!t) continue;
            const n = t.match(Ap);
            if (n) {
                const t = 0 | parseInt(n[1], 10),
                    o = n[2];
                0 !== t && (Hd(o, t), jp(e, o, n[3]), e.getTag().insertRules(t, i)), i.length = 0
            } else i.push(t)
        }
    },
    Lp = e => {
        const t = Tp(e.options.target).querySelectorAll(kp);
        for (let n = 0, o = t.length; n < o; n++) {
            const o = t[n];
            o && o.getAttribute(Od) !== Td && (Np(e, o), o.parentNode && o.parentNode.removeChild(o))
        }
    };
let Dp = !1;
const Rp = (e, t) => {
        if ("undefined" == typeof document) throw Ad(20);
        const n = document.head,
            o = e || n,
            i = document.createElement("style"),
            a = (e => {
                const t = Array.from(e.querySelectorAll(`style[${Od}]`));
                return t[t.length - 1]
            })(o),
            r = void 0 !== a ? a.nextSibling : null;
        i.setAttribute(Od, Td), i.setAttribute(jd, Nd);
        const s = t || function() {
            if (!1 !== Dp) return Dp;
            if ("undefined" != typeof document) {
                const e = document.head.querySelector('meta[property="csp-nonce"]');
                if (e) return Dp = e.nonce || e.getAttribute("content") || void 0;
                const t = document.head.querySelector('meta[name="sc-nonce"]');
                if (t) return Dp = t.getAttribute("content") || void 0
            }
            return Dp = "undefined" != typeof __webpack_nonce__ ? __webpack_nonce__ : void 0
        }();
        return s && i.setAttribute("nonce", s), o.insertBefore(i, r), i
    },
    Pp = class {
        constructor(e, t) {
            this.element = Rp(e, t), this.element.appendChild(document.createTextNode("")), this.sheet = (e => {
                var t;
                if (e.sheet) return e.sheet;
                const n = null !== (t = e.getRootNode().styleSheets) && void 0 !== t ? t : document.styleSheets;
                for (let o = 0, i = n.length; o < i; o++) {
                    const t = n[o];
                    if (t.ownerNode === e) return t
                }
                throw Ad(17)
            })(this.element), this.length = 0
        }
        insertRule(e, t) {
            try {
                return this.sheet.insertRule(t, e), this.length++, !0
            } catch (n) {
                return !1
            }
        }
        deleteRule(e) {
            this.sheet.deleteRule(e), this.length--
        }
        getRule(e) {
            const t = this.sheet.cssRules[e];
            return t && t.cssText ? t.cssText : ""
        }
    },
    Fp = class {
        constructor(e, t) {
            this.element = Rp(e, t), this.nodes = this.element.childNodes, this.length = 0
        }
        insertRule(e, t) {
            if (e <= this.length && e >= 0) {
                const n = document.createTextNode(t);
                return this.element.insertBefore(n, this.nodes[e] || null), this.length++, !0
            }
            return !1
        }
        deleteRule(e) {
            this.element.removeChild(this.nodes[e]), this.length--
        }
        getRule(e) {
            return e < this.length ? this.nodes[e].textContent : ""
        }
    };
let Mp = Dd;
const Bp = {
    isServer: !Dd,
    useCSSOMInjection: !Pd
};
class Vp {
    static registerId(e) {
        return zd(e)
    }
    constructor(e = qd, t = {}, n) {
        this.options = Object.assign(Object.assign({}, Bp), e), this.gs = t, this.keyframeIds = new Set, this.names = new Map(n), this.server = !!e.isServer, !this.server && Dd && Mp && (Mp = !1, Lp(this)), Ep(this, () => (e => {
            const t = e.getTag(),
                {
                    length: n
                } = t;
            let o = "";
            for (let i = 0; i < n; i++) {
                const n = Ud(i);
                if (void 0 === n) continue;
                const a = e.names.get(n);
                if (void 0 === a || !a.size) continue;
                const r = t.getGroup(i);
                if (0 === r.length) continue;
                const s = Od + ".g" + i + '[id="' + n + '"]';
                let l = "";
                for (const e of a) e.length > 0 && (l += e + ",");
                o += r + s + '{content:"' + l + '"}' + Ld
            }
            return o
        })(this))
    }
    rehydrate() {
        !this.server && Dd && Lp(this)
    }
    reconstructWithOptions(e, t = !0) {
        const n = new Vp(Object.assign(Object.assign({}, this.options), e), this.gs, t && this.names || void 0);
        return n.keyframeIds = new Set(this.keyframeIds), !this.server && Dd && e.target !== this.options.target && Tp(this.options.target) !== Tp(e.target) && Lp(n), n
    }
    allocateGSInstance(e) {
        return this.gs[e] = (this.gs[e] || 0) + 1
    }
    getTag() {
        return this.tag || (this.tag = (e = (({
            useCSSOMInjection: e,
            target: t,
            nonce: n
        }) => e ? new Pp(t, n) : new Fp(t, n))(this.options), new Ip(e)));
        var e
    }
    hasNameForId(e, t) {
        var n, o;
        return null !== (o = null === (n = this.names.get(e)) || void 0 === n ? void 0 : n.has(t)) && void 0 !== o && o
    }
    registerName(e, t) {
        zd(e), e.startsWith(Fd) && this.keyframeIds.add(e);
        const n = this.names.get(e);
        n ? n.add(t) : this.names.set(e, new Set([t]))
    }
    insertRules(e, t, n) {
        this.registerName(e, t), this.getTag().insertRules(zd(e), n)
    }
    clearNames(e) {
        this.names.has(e) && this.names.get(e).clear()
    }
    clearRules(e) {
        this.getTag().clearGroup(zd(e)), this.clearNames(e)
    }
    clearTag() {
        this.tag = void 0
    }
}
const zp = new WeakSet,
    Up = {
        animationIterationCount: 1,
        aspectRatio: 1,
        borderImageOutset: 1,
        borderImageSlice: 1,
        borderImageWidth: 1,
        columnCount: 1,
        columns: 1,
        flex: 1,
        flexGrow: 1,
        flexShrink: 1,
        gridRow: 1,
        gridRowEnd: 1,
        gridRowSpan: 1,
        gridRowStart: 1,
        gridColumn: 1,
        gridColumnEnd: 1,
        gridColumnSpan: 1,
        gridColumnStart: 1,
        fontWeight: 1,
        lineHeight: 1,
        opacity: 1,
        order: 1,
        orphans: 1,
        scale: 1,
        tabSize: 1,
        widows: 1,
        zIndex: 1,
        zoom: 1,
        WebkitLineClamp: 1,
        fillOpacity: 1,
        floodOpacity: 1,
        stopOpacity: 1,
        strokeDasharray: 1,
        strokeDashoffset: 1,
        strokeMiterlimit: 1,
        strokeOpacity: 1,
        strokeWidth: 1
    };

function Hp(e, t) {
    return null == t || "boolean" == typeof t || "" === t ? "" : "number" != typeof t || 0 === t || e in Up || e.startsWith("--") ? String(t).trim() : t + "px"
}
const $p = 47;

function qp(e) {
    if (45 === e.charCodeAt(0) && 45 === e.charCodeAt(1)) return e;
    let t = "";
    for (let n = 0; n < e.length; n++) {
        const o = e.charCodeAt(n);
        t += o >= 65 && o <= 90 ? "-" + String.fromCharCode(o + 32) : e[n]
    }
    return t.startsWith("ms-") ? "-" + t : t
}
const Kp = Symbol.for("sc-keyframes");

function Wp(e) {
    return yp(e) && !(e.prototype && e.prototype.isReactComponent)
}
const Zp = e => null == e || !1 === e || "" === e,
    Gp = Symbol.for("react.client.reference");

function Jp(e) {
    return e.$$typeof === Gp
}

function Yp(e, t) {
    for (const n in e) {
        const o = e[n];
        e.hasOwnProperty(n) && !Zp(o) && (Array.isArray(o) && zp.has(o) || yp(o) ? t.push(qp(n) + ":", o, ";") : Sp(o) ? (t.push(n + " {"), Yp(o, t), t.push("}")) : t.push(qp(n) + ": " + Hp(n, o) + ";"))
    }
}

function Xp(e, t, n, o, i = []) {
    if (Zp(e)) return i;
    const a = typeof e;
    if ("string" === a) return i.push(e), i;
    if ("function" === a) {
        if (Jp(e)) return i;
        if (Wp(e) && t) {
            return Xp(e(t), t, n, o, i)
        }
        return i.push(e), i
    }
    if (Array.isArray(e)) {
        for (let a = 0; a < e.length; a++) Xp(e[a], t, n, o, i);
        return i
    }
    return xp(e) ? (i.push(`.${e.styledComponentId}`), i) : function(e) {
        return "object" == typeof e && null !== e && Kp in e
    }(e) ? (n ? (e.inject(n, o), i.push(e.getName(o))) : i.push(e), i) : Jp(e) ? i : Sp(e) ? e.toString !== Object.prototype.toString ? (i.push(e.toString()), i) : (Yp(e, i), i) : (i.push(e.toString()), i)
}
const Qp = ep(Nd);
class eu {
    constructor(e, t, n) {
        this.rules = e, this.componentId = t, this.baseHash = Qd(Qp, t), this.baseStyle = n, Vp.registerId(t)
    }
    generateAndInjectStyles(e, t, n) {
        let o = this.baseStyle ? this.baseStyle.generateAndInjectStyles(e, t, n) : ""; {
            let i = "";
            for (let o = 0; o < this.rules.length; o++) {
                const a = this.rules[o];
                if ("string" == typeof a) i += a;
                else if (a)
                    if (Wp(a)) {
                        const o = a(e);
                        "string" == typeof o ? i += o : null != o && !1 !== o && (i += Cp(Xp(o, e, t, n)))
                    } else i += Cp(Xp(a, e, t, n))
            }
            if (i) {
                this.dynamicNameCache || (this.dynamicNameCache = new Map);
                const e = n.hash ? n.hash + i : i;
                let a = this.dynamicNameCache.get(e);
                if (!a) {
                    if (a = Yd(Qd(Qd(this.baseHash, n.hash), i) >>> 0), this.dynamicNameCache.size >= 200) {
                        const e = this.dynamicNameCache.keys().next().value;
                        void 0 !== e && this.dynamicNameCache.delete(e)
                    }
                    this.dynamicNameCache.set(e, a)
                }
                if (!t.hasNameForId(this.componentId, a)) {
                    const e = n(i, "." + a, void 0, this.componentId);
                    t.insertRules(this.componentId, a, e)
                }
                o = wp(o, a)
            }
        }
        return o
    }
}
const tu = /&/g;

function nu(e, t) {
    let n = 0;
    for (; --t >= 0 && 92 === e.charCodeAt(t);) n++;
    return !(1 & ~n)
}

function ou(e) {
    const t = e.length;
    let n = "",
        o = 0,
        i = 0,
        a = 0,
        r = !1,
        s = !1;
    for (let l = 0; l < t; l++) {
        const c = e.charCodeAt(l);
        if (0 !== a || r || c !== $p || 42 !== e.charCodeAt(l + 1))
            if (r) 42 === c && e.charCodeAt(l + 1) === $p && (r = !1, l++);
            else if (34 !== c && 39 !== c || nu(e, l)) {
            if (0 === a)
                if (123 === c) i++;
                else if (125 === c) {
                if (i--, i < 0) {
                    s = !0;
                    let n = l + 1;
                    for (; n < t;) {
                        const t = e.charCodeAt(n);
                        if (59 === t || 10 === t) break;
                        n++
                    }
                    n < t && 59 === e.charCodeAt(n) && n++, i = 0, l = n - 1, o = n;
                    continue
                }
                0 === i && (n += e.substring(o, l + 1), o = l + 1)
            } else 59 === c && 0 === i && (n += e.substring(o, l + 1), o = l + 1)
        } else 0 === a ? a = c : a === c && (a = 0);
        else r = !0, l++
    }
    return s || 0 !== i || 0 !== a ? (o < t && 0 === i && 0 === a && (n += e.substring(o)), n) : e
}

function iu(e, t) {
    const n = t + " ",
        o = "," + n;
    for (let i = 0; i < e.length; i++) {
        const a = e[i];
        if ("rule" === a.type) {
            a.value = (n + a.value).replaceAll(",", o);
            const e = a.props,
                t = [];
            for (let o = 0; o < e.length; o++) t[o] = n + e[o];
            a.props = t
        }
        Array.isArray(a.children) && "@keyframes" !== a.type && iu(a.children, t)
    }
    return e
}
const au = new Vp,
    ru = function({
        options: e = qd,
        plugins: t = $d
    } = qd) {
        let n, o, i;
        const a = (e, t, i) => i.startsWith(o) && i.endsWith(o) && i.replaceAll(o, "").length > 0 ? `.${n}` : e,
            r = t.slice();
        r.push(e => {
            e.type === Lc && e.value.includes("&") && (i || (i = new RegExp(`\\${o}\\b`, "g")), e.props[0] = e.props[0].replace(tu, o).replace(i, a))
        }), e.prefix && r.push(_d), r.push(Sd);
        let s = [];
        const l = (p = r.concat((f = e => s.push(e), function(e) {
                e.root || (e = e.return) && f(e)
            })), u = Kc(p), function(e, t, n, o) {
                for (var i = "", a = 0; a < u; a++) i += p[a](e, t, n, o) || "";
                return i
            }),
            c = (t, a = "", r = "", c = "&") => {
                n = c, o = a, i = void 0;
                const d = function(e) {
                    const t = -1 !== e.indexOf("//"),
                        n = -1 !== e.indexOf("}");
                    if (!t && !n) return e;
                    if (!t) return ou(e);
                    const o = e.length;
                    let i = "",
                        a = 0,
                        r = 0,
                        s = 0,
                        l = 0,
                        c = 0,
                        d = !1;
                    for (; r < o;) {
                        const t = e.charCodeAt(r);
                        if (34 !== t && 39 !== t || nu(e, r))
                            if (0 === s)
                                if (t === $p && r + 1 < o && 42 === e.charCodeAt(r + 1)) {
                                    for (r += 2; r + 1 < o && (42 !== e.charCodeAt(r) || e.charCodeAt(r + 1) !== $p);) r++;
                                    r += 2
                                } else if (40 !== t)
                            if (41 !== t)
                                if (l > 0) r++;
                                else if (42 === t && r + 1 < o && e.charCodeAt(r + 1) === $p) i += e.substring(a, r), r += 2, a = r, d = !0;
                        else if (t === $p && r + 1 < o && e.charCodeAt(r + 1) === $p) {
                            for (i += e.substring(a, r); r < o && 10 !== e.charCodeAt(r);) r++;
                            a = r, d = !0
                        } else 123 === t ? c++ : 125 === t && c--, r++;
                        else l > 0 && l--, r++;
                        else l++, r++;
                        else r++;
                        else 0 === s ? s = t : s === t && (s = 0), r++
                    }
                    return d ? (a < o && (i += e.substring(a)), 0 === c ? i : ou(i)) : 0 === c ? e : ou(e)
                }(t);
                let p = gd(r || a ? r + " " + a + " { " + d + " }" : d);
                return e.namespace && (p = iu(p, e.namespace)), s = [], Cd(p, l), s
            },
            d = e;
        var p, u, f;
        let m = Xd;
        for (let h = 0; h < t.length; h++) t[h].name || Ad(15), m = Qd(m, t[h].name);
        return (null == d ? void 0 : d.namespace) && (m = Qd(m, d.namespace)), (null == d ? void 0 : d.prefix) && (m = Qd(m, "p")), c.hash = m !== Xd ? m.toString() : "", c
    }(),
    su = L.createContext({
        shouldForwardProp: void 0,
        styleSheet: au,
        stylis: ru,
        stylisPlugins: void 0
    });
su.Consumer;
const lu = L.createContext(void 0);
lu.Consumer;
const cu = {};

function du(e, t) {
    const n = "string" != typeof e ? "sc" : Zd(e);
    cu[n] = (cu[n] || 0) + 1;
    const o = n + "-" + tp(Nd + n + cu[n]);
    return t ? t + "-" + o : o
}

function pu(e, t, n) {
    const o = xp(e),
        i = e,
        a = !np(e),
        {
            attrs: r = $d,
            componentId: s = du(t.displayName, t.parentComponentId),
            displayName: l = op(e)
        } = t,
        c = t.displayName && t.componentId ? Zd(t.displayName) + "-" + t.componentId : t.componentId || s,
        d = o && i.attrs ? i.attrs.concat(r).filter(Boolean) : r;
    let {
        shouldForwardProp: p
    } = t;
    if (o && i.shouldForwardProp) {
        const e = i.shouldForwardProp;
        if (t.shouldForwardProp) {
            const n = t.shouldForwardProp;
            p = (t, o) => e(t, o) && n(t, o)
        } else p = e
    }
    const u = new eu(n, c, o ? i.componentStyle : void 0);

    function f(e, t) {
        return function(e, t, n) {
            const {
                attrs: o,
                componentStyle: i,
                defaultProps: a,
                foldedComponentIds: r,
                styledComponentId: s,
                target: l
            } = e, c = L.useContext(lu), d = L.useContext(su), p = e.shouldForwardProp || d.shouldForwardProp, u = function(e, t, n = qd) {
                return e.theme !== n.theme && e.theme || t || n.theme
            }(t, c, a) || qd, [f, m] = function(e, t, n) {
                const o = Object.assign(Object.assign({}, t), {
                    className: void 0,
                    theme: n
                });
                let i = null;
                const a = e.length > 1;
                for (let r = 0; r < e.length; r++) {
                    const t = e[r],
                        n = yp(t) ? t(a ? Object.assign({}, o) : o) : t;
                    for (const e in n) "className" === e ? o.className = wp(o.className, n[e]) : "style" === e ? o.style = Object.assign(Object.assign({}, o.style), n[e]) : void 0 === n[e] ? e in o && (void 0 !== o[e] && (i || (i = [])).push(e), o[e] = void 0) : o[e] = n[e]
                }
                return "className" in t && "string" == typeof t.className && (o.className = wp(o.className, t.className)), [o, i]
            }(o, t, u), h = i.generateAndInjectStyles(f, d.styleSheet, d.stylis), g = f.as || l, v = np(g), y = function(e, t, n, o, i, a) {
                const r = {};
                for (const s in e) "$" === s[0] || "as" === s || "theme" === s && e.theme === n || ("forwardedAs" === s ? void 0 !== e.forwardedAs && (r.as = e.forwardedAs) : void 0 === e[s] ? "className" === s || i || null !== a && -1 !== a.indexOf(s) || o && !o(s, t) || (r[s] = void 0) : o && !o(s, t) || (r[s] = e[s]));
                return r
            }(f, g, u, p, v, m);
            let b = wp(r, s);
            return h && (b += " " + h), f.className && (b += " " + f.className), y[v && g.includes("-") ? "class" : "className"] = b, n && (y.ref = n), x.createElement(g, y)
        }(m, e, t)
    }
    f.displayName = l;
    let m = L.forwardRef(f);
    return m.attrs = d, m.componentStyle = u, m.displayName = l, m.shouldForwardProp = p, m.foldedComponentIds = o ? wp(i.foldedComponentIds, i.styledComponentId) : "", m.styledComponentId = c, m.target = o ? i.target : e, Object.defineProperty(m, "defaultProps", {
        get() {
            return this._foldedDefaultProps
        },
        set(e) {
            this._foldedDefaultProps = o ? function(e, ...t) {
                for (const n of t) _p(e, n, !0);
                return e
            }({}, i.defaultProps, e) : e
        }
    }), Ep(m, () => `.${m.styledComponentId}`), a && vp(m, e, {
        attrs: !0,
        componentStyle: !0,
        displayName: !0,
        foldedComponentIds: !0,
        shouldForwardProp: !0,
        styledComponentId: !0,
        target: !0
    }), m
}

function uu(e, t) {
    const n = [e[0]];
    for (let o = 0, i = t.length; o < i; o += 1) n.push(t[o], e[o + 1]);
    return n
}
const fu = e => (zp.add(e), e);

function mu(e, ...t) {
    if (yp(e) || Sp(e)) return fu(Xp(uu($d, [e, ...t])));
    const n = e;
    return 0 === t.length && 1 === n.length && "string" == typeof n[0] ? Xp(n) : fu(Xp(uu(n, t)))
}

function hu(e, t, n = qd) {
    if (!t) throw Ad(1, t);
    const o = (o, ...i) => e(t, n, mu(o, ...i));
    return o.attrs = o => hu(e, t, Object.assign(Object.assign({}, n), {
        attrs: Array.prototype.concat(n.attrs, o).filter(Boolean)
    })), o.withConfig = o => hu(e, t, Object.assign(Object.assign({}, n), o)), o
}
const gu = e => hu(pu, e),
    vu = gu;
var yu;
new Set(["a", "abbr", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "blockquote", "body", "button", "br", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "menu", "meter", "nav", "object", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "search", "section", "select", "slot", "small", "span", "strong", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence", "filter", "foreignObject", "g", "image", "line", "linearGradient", "marker", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "switch", "symbol", "text", "textPath", "tspan", "use"]).forEach(e => {
    vu[e] = gu(e)
});
class bu {
    constructor(e, t) {
        this[yu] = !0, this.inject = (e, t = ru) => {
            const n = this.getName(t);
            if (!e.hasNameForId(this.id, n)) {
                const o = t(this.rules, n, "@keyframes");
                e.insertRules(this.id, n, o)
            }
        }, this.name = e, this.id = Fd + e, this.rules = t, zd(this.id), Ep(this, () => {
            throw Ad(12, String(this.name))
        })
    }
    getName(e = ru) {
        return e.hash ? this.name + Yd(+e.hash >>> 0) : this.name
    }
}

function xu(e, ...t) {
    const n = Cp(mu(e, ...t)),
        o = tp(n);
    return new bu(o, n)
}
yu = Kp;
const wu = {
    "aria-busy": !0,
    role: "progressbar"
};
vu.div `
  display: ${e=>e.$visible?"flex":"none"};
`;
const Cu = 242.776657104492,
    Su = xu `
12.5% {
  stroke-dasharray: ${33.98873199462888}px, ${Cu}px;
  stroke-dashoffset: -${26.70543228149412}px;
}
43.75% {
  stroke-dasharray: ${84.97182998657219}px, ${Cu}px;
  stroke-dashoffset: -${84.97182998657219}px;
}
100% {
  stroke-dasharray: ${2.42776657104492}px, ${Cu}px;
  stroke-dashoffset: -${240.34889053344708}px;
}
`;
vu.path `
  stroke-dasharray: ${2.42776657104492}px, ${Cu};
  stroke-dashoffset: 0;
  animation: ${Su} ${1.6}s linear infinite;
`;
const _u = xu `
to {
   transform: rotate(360deg);
 }
`;
vu.svg `
  animation: ${_u} 0.75s steps(12, end) infinite;
  animation-duration: 0.75s;
`, vu.polyline `
  stroke-width: ${e=>e.width}px;
  stroke-linecap: round;

  &:nth-child(12n + 0) {
    stroke-opacity: 0.08;
  }

  &:nth-child(12n + 1) {
    stroke-opacity: 0.17;
  }

  &:nth-child(12n + 2) {
    stroke-opacity: 0.25;
  }

  &:nth-child(12n + 3) {
    stroke-opacity: 0.33;
  }

  &:nth-child(12n + 4) {
    stroke-opacity: 0.42;
  }

  &:nth-child(12n + 5) {
    stroke-opacity: 0.5;
  }

  &:nth-child(12n + 6) {
    stroke-opacity: 0.58;
  }

  &:nth-child(12n + 7) {
    stroke-opacity: 0.66;
  }

  &:nth-child(12n + 8) {
    stroke-opacity: 0.75;
  }

  &:nth-child(12n + 9) {
    stroke-opacity: 0.83;
  }

  &:nth-child(12n + 11) {
    stroke-opacity: 0.92;
  }
`;
const Eu = xu `
to {
   stroke-dashoffset: 136;
 }
`;
vu.polygon `
  stroke-dasharray: 17;
  animation: ${Eu} 2.5s cubic-bezier(0.35, 0.04, 0.63, 0.95) infinite;
`, vu.svg `
  transform-origin: 50% 65%;
`;
const Iu = ({
        visible: e = !0,
        width: t = "80",
        height: n = "80",
        colors: o = ["#e15b64", "#f47e60", "#f8b26a", "#abbd81", "#849b87"],
        wrapperClass: i = "",
        wrapperStyle: a = {},
        ariaLabel: r = "color-ring-loading"
    }) => e ? w.jsxs("svg", c(l({
        xmlns: "http://www.w3.org/2000/svg",
        xmlnsXlink: "http://www.w3.org/1999/xlink",
        width: t,
        height: n,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "xMidYMid",
        className: i,
        style: a,
        "aria-label": r,
        "data-testid": "color-ring-svg"
    }, wu), {
        children: [w.jsx("defs", {
            children: w.jsx("mask", {
                id: "ldio-4offds5dlws-mask",
                children: w.jsx("circle", {
                    cx: "50",
                    cy: "50",
                    r: "26",
                    stroke: "#fff",
                    strokeLinecap: "round",
                    strokeDasharray: "122.52211349000194 40.840704496667314",
                    strokeWidth: "9",
                    transform: "rotate(198.018 50 50)",
                    children: w.jsx("animateTransform", {
                        attributeName: "transform",
                        type: "rotate",
                        values: "0 50 50;360 50 50",
                        keyTimes: "0;1",
                        dur: "1s",
                        repeatCount: "indefinite"
                    })
                })
            })
        }), w.jsxs("g", {
            mask: "url(#ldio-4offds5dlws-mask)",
            children: [w.jsx("rect", {
                x: "14.5",
                y: "0",
                width: "15",
                height: "100",
                fill: o[0],
                children: w.jsx("animate", {
                    attributeName: "fill",
                    values: o.join(";").toString(),
                    keyTimes: "0;0.25;0.5;0.75;1",
                    dur: "1s",
                    repeatCount: "indefinite",
                    begin: "-0.8s"
                })
            }), w.jsx("rect", {
                x: "28.5",
                y: "0",
                width: "15",
                height: "100",
                fill: o[1],
                children: w.jsx("animate", {
                    attributeName: "fill",
                    values: o.join(";").toString(),
                    keyTimes: "0;0.25;0.5;0.75;1",
                    dur: "1s",
                    repeatCount: "indefinite",
                    begin: "-0.6s"
                })
            }), w.jsx("rect", {
                x: "42.5",
                y: "0",
                width: "15",
                height: "100",
                fill: o[2],
                children: w.jsx("animate", {
                    attributeName: "fill",
                    values: o.join(";").toString(),
                    keyTimes: "0;0.25;0.5;0.75;1",
                    dur: "1s",
                    repeatCount: "indefinite",
                    begin: "-0.4s"
                })
            }), w.jsx("rect", {
                x: "56.5",
                y: "0",
                width: "15",
                height: "100",
                fill: o[3],
                children: w.jsx("animate", {
                    attributeName: "fill",
                    values: o.join(";").toString(),
                    keyTimes: "0;0.25;0.5;0.75;1",
                    dur: "1s",
                    repeatCount: "indefinite",
                    begin: "-0.2s"
                })
            }), w.jsx("rect", {
                x: "70.5",
                y: "0",
                width: "15",
                height: "100",
                fill: o[4],
                children: w.jsx("animate", {
                    attributeName: "fill",
                    values: o.join(";").toString(),
                    keyTimes: "0;0.25;0.5;0.75;1",
                    dur: "1s",
                    repeatCount: "indefinite",
                    begin: "0s"
                })
            })]
        })]
    })) : null,
    ku = ({
        setRating: e
    }) => {
        const [t, n] = x.useState(Array(5).fill("empty"));
        x.useEffect(() => {
            const n = t.filter(e => "filled" === e);
            e(n.length)
        }, [t]);
        const o = (e, o) => {
            y("Button Click: csat_star_rating_selected", {
                buttonString: "csat_star_rating_selected",
                action: "BTN_CLICK",
                starIndex: e,
                starType: o,
                newRating: "empty" === o ? e + 1 : e,
                previousRating: t.filter(e => "filled" === e).length,
                starAction: "empty" === o ? "fill_stars" : "unfill_stars"
            });
            const i = [...t];
            if ("empty" === o)
                for (let t = 0; t <= e; t++) i[t] = "filled";
            else
                for (let t = e; t <= i.length - 1; t++) i[t] = "empty";
            n(i)
        };
        return w.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [w.jsx("div", {
                className: "flex cursor-pointer gap-3 mx-auto",
                children: t.map((e, t) => w.jsx(L.Fragment, {
                    children: "empty" === e ? w.jsx("img", {
                        src: "data:image/svg+xml,%3csvg%20width='39'%20height='39'%20viewBox='0%200%2039%2039'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.6294%201.75623C18.809%201.20344%2019.591%201.20344%2019.7706%201.75623L23.376%2012.8523C23.4563%2013.0995%2023.6867%2013.2669%2023.9466%2013.2669H35.6137C36.1949%2013.2669%2036.4366%2014.0106%2035.9664%2014.3523L26.5275%2021.21C26.3172%2021.3628%2026.2292%2021.6336%2026.3095%2021.8808L29.9148%2032.9769C30.0945%2033.5297%2029.4618%2033.9894%2028.9915%2033.6477L19.5527%2026.79C19.3424%2026.6372%2019.0576%2026.6372%2018.8473%2026.79L9.40846%2033.6477C8.93823%2033.9894%208.30555%2033.5297%208.48516%2032.9769L12.0905%2021.8808C12.1708%2021.6336%2012.0828%2021.3628%2011.8725%2021.21L2.43365%2014.3523C1.96343%2014.0106%202.20509%2013.2669%202.78632%2013.2669H14.4534C14.7133%2013.2669%2014.9437%2013.0995%2015.024%2012.8523L18.6294%201.75623Z'%20fill='%23DFE3E8'/%3e%3c/svg%3e",
                        alt: "Empty Star",
                        onClick: () => o(t, "empty")
                    }) : w.jsx("img", {
                        src: "data:image/svg+xml,%3csvg%20width='39'%20height='39'%20viewBox='0%200%2039%2039'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M18.8293%201.75623C19.0089%201.20344%2019.791%201.20344%2019.9706%201.75623L23.5759%2012.8523C23.6562%2013.0995%2023.8866%2013.2669%2024.1465%2013.2669H35.8136C36.3949%2013.2669%2036.6365%2014.0106%2036.1663%2014.3523L26.7274%2021.21C26.5171%2021.3628%2026.4291%2021.6336%2026.5095%2021.8808L30.1148%2032.9769C30.2944%2033.5297%2029.6617%2033.9894%2029.1915%2033.6477L19.7526%2026.79C19.5423%2026.6372%2019.2576%2026.6372%2019.0473%2026.79L9.60841%2033.6477C9.13819%2033.9894%208.5055%2033.5297%208.68511%2032.9769L12.2904%2021.8808C12.3708%2021.6336%2012.2828%2021.3628%2012.0725%2021.21L2.63361%2014.3523C2.16338%2014.0106%202.40504%2013.2669%202.98628%2013.2669H14.6534C14.9133%2013.2669%2015.1437%2013.0995%2015.224%2012.8523L18.8293%201.75623Z'%20fill='%23F5B129'/%3e%3c/svg%3e",
                        alt: "Filled Star",
                        onClick: () => o(t, "filled")
                    })
                }, `star-${t}`))
            }), w.jsxs("div", {
                className: "flex justify-between gap-[5px] w-[300px] mx-auto",
                children: [w.jsx("span", {
                    className: "text-[11px] leading-4",
                    children: "Extremely Dissatisfied"
                }), w.jsx("span", {
                    className: "text-[11px] leading-4",
                    children: "Extremely Satisfied"
                })]
            })]
        })
    },
    Au = ({
        setRating: e
    }) => {
        const [t, n] = x.useState(0), o = t => {
            n(t), e(t), y("Button Click: csat_thumb_rating_selected", {
                buttonString: "csat_thumb_rating_selected",
                action: "BTN_CLICK",
                rating: t
            })
        };
        return w.jsxs("div", {
            className: "flex items-center justify-center gap-8",
            children: [w.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [w.jsx("img", {
                    src: 1 === t ? "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='40'%20height='40'%20viewBox='0%200%2040%2040'%20fill='none'%3e%3cpath%20d='M13.8003%2035.3672C13.7634%2035.3303%2013.6879%2035.2337%2013.6079%2035.0205C13.5271%2034.8049%2013.4996%2034.6341%2013.4995%2034.501V34.0732L15.2954%2026.9736L15.689%2025.417L4.99951%2025.417C4.46395%2025.4169%203.99823%2025.2311%203.55029%2024.7832C3.10238%2024.3352%202.9165%2023.8696%202.9165%2023.334V20.001C2.9165%2019.8952%202.92792%2019.7644%202.95752%2019.6064C2.98346%2019.4681%203.02104%2019.3479%203.06592%2019.2432L3.06689%2019.2402L8.06201%207.50293C8.20263%207.19619%208.44676%206.89942%208.85986%206.62402C9.25858%206.35821%209.63141%206.25104%209.99951%206.25098H25.4165L25.4165%2026.1494L14.9995%2036.5664L13.8003%2035.3672ZM31.2495%2025.417L31.2495%206.25098H35.4165L35.4165%2025.417H31.2495Z'%20fill='%23EDADA5'%20stroke='%23DE323B'%20stroke-width='2.5'/%3e%3c/svg%3e" : "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='40'%20height='41'%20viewBox='0%200%2040%2041'%20fill='none'%3e%3cpath%20d='M13.8003%2035.7676C13.7634%2035.7307%2013.6879%2035.6341%2013.6079%2035.4209C13.5271%2035.2053%2013.4996%2035.0345%2013.4995%2034.9014V34.4736L15.2954%2027.374L15.689%2025.8174L4.99951%2025.8174C4.46395%2025.8173%203.99823%2025.6315%203.55029%2025.1836C3.10238%2024.7356%202.9165%2024.27%202.9165%2023.7344V20.4014C2.9165%2020.2956%202.92792%2020.1648%202.95752%2020.0068C2.98346%2019.8685%203.02104%2019.7483%203.06592%2019.6436L3.06689%2019.6406L8.06201%207.90332C8.20263%207.59658%208.44676%207.29982%208.85986%207.02441C9.25858%206.7586%209.63141%206.65143%209.99951%206.65137H25.4165L25.4165%2026.5498L14.9995%2036.9668L13.8003%2035.7676ZM31.2495%2025.8174L31.2495%206.65137H35.4165L35.4165%2025.8174H31.2495Z'%20fill='%23DFE3E8'%20stroke='%23DFE3E8'%20stroke-width='2.5'/%3e%3c/svg%3e",
                    alt: "Dislike",
                    className: "w-10 h-10 cursor-pointer",
                    onClick: () => o(1)
                }), w.jsx("span", {
                    className: "text-sm text-[#637381] font-normal",
                    children: "Dissatisfied"
                })]
            }), w.jsxs("div", {
                className: "flex flex-col items-center gap-1",
                children: [w.jsx("img", {
                    src: 5 === t ? "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='40'%20height='41'%20viewBox='0%200%2040%2041'%20fill='none'%3e%3cpath%20d='M26.1997%205.0332C26.2366%205.07008%2026.3121%205.16669%2026.3921%205.37988C26.4729%205.59546%2026.5004%205.76632%2026.5005%205.89941V6.32715L24.7046%2013.4268L24.311%2014.9834H35.0005C35.5361%2014.9835%2036.0018%2015.1693%2036.4497%2015.6172C36.8976%2016.0652%2037.0835%2016.5308%2037.0835%2017.0664V20.3994C37.0835%2020.5052%2037.0721%2020.6359%2037.0425%2020.7939C37.0165%2020.9323%2036.979%2021.0525%2036.9341%2021.1572L36.9331%2021.1602L31.938%2032.8975C31.7974%2033.2042%2031.5532%2033.501%2031.1401%2033.7764C30.7414%2034.0422%2030.3686%2034.1494%2030.0005%2034.1494H14.5835V14.251L25.0005%203.83398L26.1997%205.0332ZM8.75049%2014.9834V34.1494H4.5835V14.9834H8.75049Z'%20fill='%23B2E1B6'%20stroke='%23189F3F'%20stroke-width='2.5'/%3e%3c/svg%3e" : "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='40'%20height='41'%20viewBox='0%200%2040%2041'%20fill='none'%3e%3cpath%20d='M26.1997%205.0332C26.2366%205.07008%2026.3121%205.16669%2026.3921%205.37988C26.4729%205.59546%2026.5004%205.76632%2026.5005%205.89941V6.32715L24.7046%2013.4268L24.311%2014.9834H35.0005C35.5361%2014.9835%2036.0018%2015.1693%2036.4497%2015.6172C36.8976%2016.0652%2037.0835%2016.5308%2037.0835%2017.0664V20.3994C37.0835%2020.5052%2037.0721%2020.6359%2037.0425%2020.7939C37.0165%2020.9323%2036.979%2021.0525%2036.9341%2021.1572L36.9331%2021.1602L31.938%2032.8975C31.7974%2033.2042%2031.5532%2033.501%2031.1401%2033.7764C30.7414%2034.0422%2030.3686%2034.1494%2030.0005%2034.1494H14.5835V14.251L25.0005%203.83398L26.1997%205.0332ZM8.75049%2014.9834V34.1494H4.5835V14.9834H8.75049Z'%20fill='%23DFE3E8'%20stroke='%23DFE3E8'%20stroke-width='2.5'/%3e%3c/svg%3e",
                    alt: "Like",
                    className: "w-10 h-10 cursor-pointer",
                    onClick: () => o(5)
                }), w.jsx("span", {
                    className: "text-sm text-[#637381] font-normal",
                    children: "Satisfied"
                })]
            })]
        })
    },
    Ou = ({
        ratingId: e,
        setRating: t
    }) => 1 === e ? w.jsx(ku, {
        setRating: t
    }) : w.jsx(Au, {
        setRating: t
    }),
    Tu = ({
        setIsSubmitted: e,
        csatConfigDetails: t,
        setIs401: n,
        orgId: o,
        botId: i,
        channelId: a,
        channelName: r,
        leadId: s,
        setShowCsat: l,
        inactiveCsatAlreadySubmitted: c
    }) => {
        const [d, p] = x.useState(0), [u, f] = x.useState(!1), [m, h] = x.useState(""), g = new Eo, v = new Eo, b = () => {
            const e = (t.csatSettings || []).filter(e => "ctalabel" === e.settingName.toLowerCase());
            return e && e.length ? e[0].settingConfig.ctaLabelText : "Submit Survey"
        }, {
            enabled: C,
            commentText: S
        } = (() => {
            const e = (t.csatSettings || []).filter(e => "comment" === e.settingName.toLowerCase());
            return e && e.length ? {
                enabled: e[0].settingConfig.commentEnabled,
                commentText: e[0].settingConfig.commentText ? e[0].settingConfig.commentText : "How can we improve your experience?"
            } : {
                enabled: !1,
                commentText: ""
            }
        })();
        return w.jsxs("div", {
            className: "flex flex-col gap-2",
            children: [w.jsx("div", {
                className: "flex justify-end",
                children: w.jsx("img", {
                    src: jo,
                    className: "cursor-pointer",
                    onClick: () => {
                        y("Button Click: csat_close_click", {
                            buttonString: "csat_close_click",
                            action: "BTN_CLICK",
                            rating: d,
                            hasComments: !!m,
                            commentLength: m.length,
                            isSubmitting: u
                        }), l(!1)
                    }
                })
            }), w.jsxs(w.Fragment, {
                children: [w.jsx("span", {
                    className: "flex justify-center text-center font-semibold leading-5 text-[13px] text-[#212B36]",
                    children: t.question
                }), w.jsx(Ou, {
                    ratingId: t.ratingId,
                    setRating: p
                }), C && w.jsxs("div", {
                    className: "flex flex-col justify-center items-center h-[105px] gap-1",
                    children: [w.jsx("textarea", {
                        placeholder: S,
                        onChange: e => h(e.target.value),
                        className: "pt-2 pl-2 pr-3 flex gap-[6px] rounded-sm border border-[#DFE3E8] bg-[#FFF] w-[300px] h-[85px] resize-none text-[#000000]",
                        maxLength: 200,
                        "data-clarity-mask": "True"
                    }), w.jsxs("span", {
                        className: "flex justify-end text-[12px] text-[#637381] w-[300px] h-4",
                        children: [m.length, "/200"]
                    })]
                }), w.jsx("div", {
                    className: "flex justify-center",
                    children: w.jsx("button", {
                        className: "px-3 py-1.5 rounded-sm bg-[#0D2F4D]",
                        onClick: async () => {
                            const l = v.getSessionId(i);
                            if (l) {
                                y("Button Click: csat_survey_submit", {
                                    buttonString: "csat_survey_submit",
                                    action: "BTN_CLICK",
                                    rating: d,
                                    hasComments: !!m,
                                    commentLength: m.length
                                });
                                try {
                                    f(!0);
                                    let u = t.identityToken;
                                    if (t.csatData.url) u = new URL(t.csatData.url).searchParams.get("identity") || "";
                                    else if (!u && t.csatData) {
                                        const {
                                            csatApi: e
                                        } = await fi(), n = await e.generateSurveyLink({
                                            orgId: o,
                                            botId: i,
                                            channelId: a,
                                            channelName: r,
                                            leadId: s,
                                            csatConfig: t.csatData,
                                            sessionId: l
                                        });
                                        if (!n.data.url || "null" === n.data.url) throw new Error("Failed to generate survey link"); {
                                            const e = n.data.url;
                                            u = new URL(e).searchParams.get("identity") || ""
                                        }
                                    }
                                    if (!u) throw new Error("Please try again");
                                    const h = {
                                            csatDetails: [{
                                                questionText: t.question,
                                                questionOrder: t.questionOrder,
                                                questionId: t.questionId,
                                                ratingTypeId: t.ratingId,
                                                ratingTypeName: "",
                                                ratingConfig: {},
                                                rating: d,
                                                thankYouMsg: t.response
                                            }],
                                            csatComments: (null == m ? void 0 : m.trim()) || ""
                                        },
                                        v = {
                                            orgId: o,
                                            botId: i,
                                            channelId: a,
                                            channelName: r,
                                            leadId: s,
                                            sessionId: l
                                        };
                                    try {
                                        t.isAfterHandover ? await (new Ac).submitSurveyForCsatAfterHandover(h, u) : await (new Ac).submitSurvey(h, u), await g.updateStatus(v), c.current = !0, e(!0)
                                    } catch (p) {
                                        401 === (null == p ? void 0 : p.status) && (n(!0), e(!0))
                                    } finally {
                                        f(!1)
                                    }
                                } catch (p) {
                                    401 === (null == p ? void 0 : p.status) && (n(!0), e(!0))
                                }
                            }
                        },
                        disabled: !d,
                        children: u ? ((e, t, n, o = !1) => w.jsx("div", {
                            className: `flex w-full h-full ${o?"justify-end":"justify-center"} items-center`,
                            children: w.jsx(Iu, {
                                height: e,
                                width: t,
                                colors: [n, n, n, n, n],
                                wrapperStyle: {},
                                wrapperClass: "",
                                visible: !0,
                                ariaLabel: "color-ring-loading"
                            })
                        }))(20, 20, "#FFF") : w.jsx("span", {
                            className: "text-[#FFFFFF] text-[13px]",
                            children: b()
                        })
                    })
                })]
            })]
        })
    },
    ju = ({
        setShowCsat: e,
        response: t,
        is401: n
    }) => w.jsxs(w.Fragment, {
        children: [w.jsx("div", {
            className: "flex justify-end",
            children: w.jsx("img", {
                src: jo,
                className: "cursor-pointer",
                onClick: () => e(!1),
                loading: "lazy"
            })
        }), w.jsx("div", {
            className: "flex justify-center",
            children: w.jsx("img", {
                src: n ? "/images/404-BKImDhLW.svg" : "/images/Response-QV-TXnTg.svg",
                loading: "lazy"
            })
        }), w.jsx("div", {
            className: "flex justify-center",
            children: w.jsx("span", {
                className: "flex justify-center text-center font-semibold text-[13px] leading-5 text-[#000000]",
                children: n ? "We're sorry, the survey link has expired" : t
            })
        })]
    }),
    Nu = ({
        setShowCsat: e,
        csatConfigDetails: t,
        orgId: n,
        botId: o,
        channelId: i,
        channelName: a,
        leadId: r,
        inactiveCsatAlreadySubmitted: s
    }) => {
        const [l, c] = x.useState(s.current || !1), [d, p] = x.useState(!1);
        return w.jsx("div", {
            className: `w-full flex flex-col gap-3.5 ${l?"py-6":"py-3"} px-6 absolute left-0 bottom-0 z-10 bg-[#FFFFFF]`,
            style: {
                boxShadow: "0px -4px 20px 0px #0000001A"
            },
            children: l ? w.jsx(ju, {
                setShowCsat: e,
                response: t.response,
                is401: d
            }) : w.jsx(Tu, {
                setIsSubmitted: c,
                csatConfigDetails: t,
                setIs401: p,
                orgId: n,
                botId: o,
                channelId: i,
                channelName: a,
                leadId: r,
                setShowCsat: e,
                inactiveCsatAlreadySubmitted: s
            })
        })
    },
    Lu = ({
        faqActions: e,
        convo: t,
        setConvo: n,
        getBotResponse: o,
        showLeadSquared: i,
        disableInputBox: a,
        disableTextInput: r,
        sendUserResponse: s,
        hideWhenLastMessageInteractive: d,
        actionsShownInLastMessage: p,
        botId: u,
        setUploadedFileData: f,
        isAttachmentProcessing: m,
        setIsAttachmentProcessing: h,
        setFileDetails: g,
        getConvoWithoutLoader: v,
        showCsat: b,
        setShowCsat: C,
        csatConfigDetails: S,
        isWelcomeScreenOpen: _,
        orgId: E,
        channelId: I,
        channelName: k,
        leadId: A,
        refreshInProgress: O,
        inactiveCsatAlreadySubmitted: T
    }) => {
        const {
            register: j,
            handleSubmit: N,
            watch: L,
            setValue: P
        } = Ic({
            defaultValues: {
                userInput: ""
            }
        }), [F, M] = x.useState(!1), B = L("userInput"), U = (null == e ? void 0 : e.length) > 0, H = !(a || d || p || _);
        let $;
        var q;
        (q = $ || ($ = {})).ACTIVE = "ACTIVE", q.INACTIVE = "INACTIVE";
        const {
            getInputProps: K,
            open: W
        } = zs({
            onDrop: e => {
                if (e.length > 0) {
                    const o = e[0];
                    f(o), h(!0), (e => {
                        const o = $o(e.type);
                        if (e) {
                            y("Button Click: chat_footer_file_upload", {
                                buttonString: "chat_footer_file_upload",
                                action: "BTN_CLICK",
                                botId: u,
                                orgId: E,
                                fileName: e.name,
                                fileSize: e.size,
                                fileType: e.type,
                                attachmentType: o,
                                isAccepted: Ho().includes(e.type)
                            });
                            const i = {
                                name: e.name,
                                lastModified: e.lastModified,
                                size: e.size,
                                type: e.type,
                                webkitRelativePath: e.webkitRelativePath
                            };
                            g(i);
                            const a = {
                                type: "user-attachment",
                                content: i,
                                fileData: e,
                                className: "user-response",
                                timestamp: Date.now(),
                                attachmentType: o,
                                attachmentStatus: Ho().includes(e.type) ? Mo.PROCESSING : Mo.FAILED
                            };
                            Ho().includes(e.type) || (a.failureMessage = "Not supported");
                            const r = [...t, a];
                            n(r)
                        }
                    })(o)
                }
            },
            noClick: !0,
            maxFiles: 1
        }), Z = w.jsxs(w.Fragment, {
            children: [U && w.jsx("div", {
                className: "flex flex-wrap items-start pt-0.5 gap-2 w-full",
                children: e.map(t => w.jsx("div", {
                    className: "flex flex-auto cursor-pointer whitespace-nowrap overflow-auto min-w-27 max-w-full h-8 py-0 px-2 items-center gap-2.5 rounded border border-blue500 bg-white text-blue500 text-center font-normal leading-5",
                    onClick: () => {
                        y("Button Click: chat_footer_faq_action_click", {
                            buttonString: "chat_footer_faq_action_click",
                            action: "BTN_CLICK",
                            botId: u,
                            orgId: E,
                            faqAction: t,
                            actionIndex: e.indexOf(t)
                        }), s(t)
                    },
                    children: t
                }, t))
            }), H && w.jsxs("form", {
                className: "w-full flex gap-2.5",
                onSubmit: N(e => {
                    var i;
                    const a = e.userInput.trim();
                    if (!a || "" === a) return;
                    y("Button Click: chat_footer_input_submit", {
                        buttonString: "chat_footer_input_submit",
                        action: "BTN_CLICK",
                        botId: u,
                        orgId: E,
                        inputLength: a.length,
                        hasFaqActions: U
                    });
                    const r = {
                            type: "user-text",
                            content: a,
                            className: "user-response",
                            timestamp: Date.now(),
                            sessionEndTime: null,
                            status: "ACTIVE"
                        },
                        s = [...v(t), r],
                        l = V();
                    l[u] && (l[u].convo = JSON.stringify(s)), z(l), n(s), wi("messageSent", {
                        type: "text",
                        content: a,
                        timestamp: r.timestamp,
                        sessionId: null == (i = l[u]) ? void 0 : i.sessionId
                    }), o(a, []), P("userInput", "")
                }),
                children: [w.jsx("div", {
                    className: `flex flex-auto h-[36px] pr-[4px] items-center gap-[10px] rounded-[4px] border relative ${F?"border-[var(--primary)]":"border-[#DFE3E8]"} ${m?"bg-[#f8fafc]":"bg-white"}`,
                    style: {
                        minHeight: "36px"
                    },
                    children: w.jsx("input", c(l({
                        className: "w-full flex h-full py-[6px] px-[10px] items-center gap-[10px] shrink-0 outline-none rounded-[4px] text-13 leading-5 text-[#333] " + (O ? "cursor-not-allowed" : ""),
                        type: "text"
                    }, j("userInput")), {
                        onFocus: () => M(!0),
                        onBlur: () => M(!1),
                        "aria-describedby": "user-input",
                        placeholder: "Type here",
                        autoComplete: "off",
                        "data-clarity-mask": "True",
                        disabled: r || m || O
                    }))
                }), w.jsx("input", l({
                    type: "file",
                    name: "file-input",
                    id: "file-input",
                    style: {
                        display: "none"
                    },
                    accept: ".ics,.pptx,.pptm,.ppt,.pdf,.zip,.mp4,.mp3,.xlsx,.xlsm,.csv,.doc,.docm,.docx,.jpg,.jpeg,.gif,.png"
                }, K())), w.jsx("button", {
                    className: `flex h-full py-[6px] px-[10px] items-center gap-[10px] w-[40px] border border-[#dfe3e8_!important] bg-[#fff_!important] ${m?"bg-[#f8fafc_!important]":"bg-[#fff_!important]"} ${O?"cursor-not-allowed":""}`,
                    type: "submit",
                    onClick: e => {
                        e.stopPropagation(), y("Button Click: chat_footer_button_click", {
                            buttonString: "chat_footer_button_click",
                            action: "BTN_CLICK",
                            botId: u,
                            orgId: E,
                            hasUserInput: !!(B && B.length > 0),
                            userInputLength: (null == B ? void 0 : B.length) || 0,
                            isAttachmentProcessing: m,
                            refreshInProgress: O,
                            buttonType: B && B.length > 0 ? "send" : "attach"
                        }), (!B || 0 === (null == B ? void 0 : B.length)) && W()
                    },
                    disabled: m || O,
                    children: B && (null == B ? void 0 : B.length) > 0 ? w.jsx(D, {
                        size: 20,
                        color: "var(--primary)"
                    }) : w.jsx(R, {
                        size: 20,
                        color: "#454F5B"
                    })
                })]
            })]
        });
        return w.jsxs(w.Fragment, {
            children: [b && w.jsx(Nu, {
                setShowCsat: C,
                csatConfigDetails: S,
                orgId: E,
                botId: u,
                channelId: I,
                channelName: k,
                leadId: A,
                inactiveCsatAlreadySubmitted: T
            }), (a || d || p) && 0 === e.length ? Z : (U || H) && w.jsx("div", {
                className: "flex flex-[0_0_auto] flex-col items-start gap-2.5 border-t-[1px] border-t-[#DFE3E8] pt-3 pb-2 px-[8px] w-[inherit]",
                style: {
                    boxShadow: "0px -4px 10px 0px rgba(124, 124, 124, 0.20)"
                },
                children: Z
            }), i && w.jsxs("div", {
                className: "flex w-full pb-2 px-6 justify-center items-center text-center gap-[5px] text-[#919eab] leading-[14px] rounded-lg bg-[#fff] cursor-pointer",
                onClick: () => {
                    y("Button Click: chat_footer_leadsquared_link_click", {
                        buttonString: "chat_footer_leadsquared_link_click",
                        action: "BTN_CLICK",
                        botId: u,
                        orgId: E,
                        channelId: I,
                        channelName: k,
                        leadId: A
                    }), window.open("https://www.leadsquared.com/", "_blank")
                },
                children: [w.jsx("span", {
                    className: "text-11 font-medium leading-4",
                    children: "Powered By"
                }), w.jsx("img", {
                    alt: "LeadSquared",
                    className: "w-[70px] h-[12.836px]",
                    src: "/images/leadsquared-CGeuM5LE.png",
                    width: "70",
                    height: "13"
                })]
            })]
        })
    };
var Du = (e => (e.WEB = "WEB", e.SDK = "SDK", e.EMULATOR = "EMULATOR", e))(Du || {}),
    Ru = (e => (e.ACTIVE = "ACTIVE", e.INACTIVE = "INACTIVE", e.HANDOVER = "HANDOVER", e.EXPIRED = "EXPIRED", e))(Ru || {});
const Pu = ({
        showAgentLogo: e,
        changeHandoverConfig: t,
        specifyTitleAndLogo: n,
        botLogo: o,
        logo: i,
        botId: a,
        chatbotType: r
    }) => {
        var s;
        const l = V(),
            c = (null == (s = l[Number(a)]) ? void 0 : s.agentDetails) && JSON.parse(l[Number(a)].agentDetails);
        return e && (null == c ? void 0 : c.agentFirstName) ? !t || t && "off" === n || "EMULATOR" === r ? Mu(Number(a)) : Fu(o || To) : Fu(i || To)
    },
    Fu = e => w.jsx("div", {
        className: "flex font-bolder+ flex-col w-8 h-8 p-1 justify-center items-center gap-2.5 shrink-0 mr-2 rounded-[50px] bg-grey",
        children: w.jsx("img", {
            className: "rounded-[50%]",
            src: e,
            alt: "bot-icon",
            width: "32",
            height: "32",
            loading: "lazy"
        })
    }),
    Mu = e => {
        var t, n, o;
        const i = V(),
            a = (null == (t = i[e]) ? void 0 : t.agentDetails) && JSON.parse(i[e].agentDetails),
            r = null == (n = null == a ? void 0 : a.agentFirstName) ? void 0 : n.split(" ")[0],
            s = null == (o = null == a ? void 0 : a.agentLastName) ? void 0 : o.split(" ")[0],
            l = s ? `${r} ${s}` : r;
        return w.jsx("div", {
            className: "flex font-bolder+ flex-col w-8 h-8 p-1 justify-center items-center gap-2.5 shrink-0 mr-2 rounded-[50px] bg-[#F2F2F2] text-[#454f5b]",
            children: (c = l, c.split(" ").map(e => e.charAt(0).toUpperCase()).join(""))
        });
        var c
    },
    Bu = {
        name: "",
        lastModified: 0,
        size: 0,
        type: "",
        webkitRelativePath: ""
    },
    Vu = {
        question: "",
        response: "",
        ratingId: 1,
        identityToken: "",
        questionOrder: "",
        questionId: 1
    },
    zu = (e, t, n, o) => `SESSIONEXPIRYINACTIVEUSER_${e}_${e}_${t}_${n}_${o}`,
    Uu = (e, t, n, o) => `SESSIONEXPIRY_${e}_${e}_${t}_${n}_${o}`,
    Hu = (e, t, n) => `AGENT_MESSAGES_${e}_${t}_${n}`,
    $u = (e, t, n) => `handover_${e}_${t}_${n}`,
    qu = window,
    Ku = x.forwardRef(({
        botId: e,
        tenantId: t,
        botName: n,
        provider: o,
        leadId: i,
        isFullScreen: a,
        subtitle: r,
        showLeadSquared: s,
        disableInputBox: d = !1,
        channelId: p = "1",
        chatbotType: u,
        toggleChat: f,
        botService: m,
        isChatOpen: C,
        isChatOpenOnParent: _,
        logo: E,
        botType: I,
        disableTextInput: k = !1,
        isChannelSDK: A,
        changeHandoverConfig: O,
        specifyTitleAndLogo: T,
        handoverConfig: j,
        leadUniqueIdentifier: N,
        defaultIntent: L,
        hasCustomIntent: D,
        unReadMessages: R,
        setUnreadMessages: B,
        notificationMessages: U,
        setNotificationMessages: H,
        typingIndicator: $,
        showEndChatButton: q,
        hideRefreshIcon: K,
        hideMinimiseIcon: W,
        showWelcomeScreen: Z,
        welcomeMessage: G,
        welcomeButtonText: J,
        endChatButtonText: Y,
        helpText: X,
        botLogo: Q,
        setBotLogo: ee,
        showBotOrHelpTextAsPerDelay: te,
        cardIndex: ne,
        showCustomIntentAsFirstResponse: oe
    }, ie) => {
        var ae, re, se;
        ie && ie.current && (ie.current.unReadMessages = R || [], ie.current.notificationMessages = U || []), qu.isChatOpen = C;
        const le = xi.getInstance(),
            ce = Si.getInstance(),
            [de, pe] = x.useState(""),
            [ue, fe] = x.useState(!1),
            [me, he] = x.useState(Bu),
            [ge, ve] = x.useState(!1),
            [ye, be] = x.useState(),
            [xe, we] = x.useState(localStorage.getItem("convo") && JSON.parse(localStorage.getItem("convo") || "[]") || []),
            [Ce, Se] = x.useState(!1),
            [_e, Ee] = x.useState(v("API_PREFIX", "")),
            [Ie, ke] = x.useState(!1),
            [Ae, Oe] = x.useState(!1),
            [Te, je] = x.useState(!1),
            [Ne, Le] = x.useState(!1),
            [De, Re] = x.useState([]),
            [Pe, Fe] = x.useState([]),
            [Me, Be] = x.useState(!1),
            [Ve, ze] = x.useState(!1),
            [Ue, He] = x.useState(!1),
            [$e, qe] = x.useState(!1),
            [Ke, We] = x.useState(Vu),
            [Ze, Ge] = x.useState(!1),
            [Je, Ye] = x.useState(!1),
            [Xe, Qe] = x.useState(!1),
            [et, tt] = x.useState(!1),
            [nt, ot] = x.useState(),
            it = x.useRef(!1),
            [at, rt] = x.useState(!1),
            [st, lt] = x.useState(n),
            [ct, dt] = x.useState(""),
            [pt, ut] = x.useState(0),
            ft = new Eo,
            {
                isMobileView: mt
            } = S(),
            ht = x.useRef(null),
            gt = x.useRef(new Set),
            vt = x.useRef(!0);
        x.useEffect(() => () => {
            vt.current = !1
        }, []), x.useEffect(() => {
            const t = () => {
                var t;
                if ("visible" === document.visibilityState) {
                    y("Button Click: tab_became_visible", {
                        buttonString: "tab_became_visible",
                        action: "BTN_CLICK",
                        timestamp: Date.now(),
                        convoLength: xe.length
                    });
                    const n = null == (t = V()[e]) ? void 0 : t.sessionId,
                        o = null == m ? void 0 : m.getHandoverIsDone(e);
                    n && o && (y("Button Click: sse_reconnection_attempted", {
                        buttonString: "sse_reconnection_attempted",
                        action: "BTN_CLICK",
                        reason: "tab_visibility_change",
                        sessionId: n
                    }), setTimeout(() => {
                        Dt(n)
                    }, 100))
                } else y("Button Click: tab_became_hidden", {
                    buttonString: "tab_became_hidden",
                    action: "BTN_CLICK",
                    timestamp: Date.now()
                })
            };
            return document.addEventListener("visibilitychange", t), () => {
                document.removeEventListener("visibilitychange", t)
            }
        }, [e, xe.length]), x.useEffect(() => {
            if (!(null == m ? void 0 : m.getHandoverIsDone(e))) return;
            const n = setInterval(() => {
                var n, o;
                if (!vt.current) return;
                const i = V(),
                    a = null == (n = i[e]) ? void 0 : n.sessionId,
                    r = null == (o = i[e]) ? void 0 : o.isAgentChatting,
                    s = le.getConnectionHealth("handover", $u(t, e, a || ""));
                y("Button Click: handover_system_health_check", {
                    buttonString: "handover_system_health_check",
                    action: "BTN_CLICK",
                    timestamp: Date.now(),
                    convoLength: xe.length,
                    sessionId: a,
                    isAgentChatting: r,
                    documentVisibility: document.visibilityState,
                    sseConnectionExists: s.exists,
                    sseConnectionHealthy: s.isHealthy,
                    sseReadyState: s.readyState
                }), s.exists && !s.isHealthy && a && (y("Button Click: proactive_sse_reconnection_triggered", {
                    buttonString: "proactive_sse_reconnection_triggered",
                    action: "BTN_CLICK",
                    reason: "unhealthy_connection_detected",
                    sessionId: a,
                    readyState: s.readyState
                }), le.forceReconnection("handover", $u(t, e, a)))
            }, 15e3);
            return () => {
                clearInterval(n)
            }
        }, [e, xe.length, t, le]);
        const yt = e => {
                const t = new Set;
                return e.forEach(e => {
                    var n;
                    let o;
                    o = "agentDisplayName" === e.type ? e.messageId : (null == (n = e.content) ? void 0 : n.messageId) || e.responseId, o && t.add(o)
                }), t
            },
            bt = async () => {
                const n = null == m ? void 0 : m.getSessionId(e);
                await (new vi).getLiveChatStatus({
                    botId: e,
                    tenantId: t,
                    sessionId: n
                }) && Dt(n)
            },
            xt = (null == (ae = V()[e]) ? void 0 : ae.agentDetails) && JSON.parse(V()[e].agentDetails);
        x.useEffect(() => {
            var t;
            (() => {
                var t;
                if ((null == (t = V()[e]) ? void 0 : t.isAgentChatting) && O) {
                    if ("on" === T && (null == j ? void 0 : j.title)) lt(j.title);
                    else if (null == xt ? void 0 : xt.agentFirstName) {
                        const e = xt.agentLastName ? `${xt.agentFirstName} ${xt.agentLastName}` : xt.agentFirstName;
                        lt(e)
                    }
                } else lt(n)
            })(), (null == (t = V()[e]) ? void 0 : t.isAgentChatting) && O ? dt((null == j ? void 0 : j.subtitle) || "") : dt(r), (null == j ? void 0 : j.logo) ? ee(j.logo) : ee(E || To)
        }, [null == (re = V()[e]) ? void 0 : re.isAgentChatting, null == (se = V()[e]) ? void 0 : se.agentDetails, n, r, E, j, pt]), x.useEffect(() => {
            C || !X || !te || R.length > 0 || xe.length > 0 ? window.parent.postMessage({
                type: "hideBotHelpText"
            }, "*") : window.parent.postMessage({
                type: "showBotHelpText",
                helpText: X || "How can i help you?"
            }, "*")
        }, [C, X, te, R]);
        const wt = e => {
                0 === Pe.length && Tt(Do - Wo(e)), Fe(t => [...t, e])
            },
            Ct = () => {
                ce.clearTimeout(`rerender_${e}`)
            },
            St = () => !(!(null == m ? void 0 : m.getHandoverIsDone(e)) && 1) && (It(), !0),
            _t = n => {
                var o, i, a;
                if (St() || it.current) return;
                const r = null == nt ? void 0 : nt.find(e => "CSAT" === e.type && e.enabled),
                    s = null == r ? void 0 : r.config_data,
                    l = null == (o = null == s ? void 0 : s.csatTriggerTypes) ? void 0 : o.find(e => "No response from lead" === e.triggerName);
                if (!l || !(null == (i = l.triggerConfig) ? void 0 : i.isSelected)) return;
                const c = n + 1e3 * ((null == (a = l.triggerConfig) ? void 0 : a.triggerIntervalInSec) || 60) - Date.now();
                ce.setTimeout(`csat_${t}_${e}`, async () => {
                    St() || it.current || await Mt(s)
                }, c > 0 ? c : 0)
            },
            Et = (n = Date.now(), o = !1, i = !1) => {
                if (ce.clearTimeout(`csat_${t}_${e}`), St()) return;
                const a = null == nt ? void 0 : nt.find(e => "SESSIONEXPIRYINACTIVEUSER" === e.type && e.enabled && (null == e ? void 0 : e.expiry_in_mins) && e.expiry_in_mins > 0);
                if (a) {
                    const r = n + 60 * ((null == a ? void 0 : a.expiry_in_mins) || 10) * 1e3,
                        s = r - Date.now();
                    ce.setTimeout(`inactive_${t}_${e}`, () => {
                        St() || (o || ((null == a ? void 0 : a.trigger_bot_flow) && (null == a ? void 0 : a.trigger_node_id) ? (jt(`inactivity_trigger_${a.trigger_node_id}`, [], void 0, !0), At(!0)) : (null == a ? void 0 : a.response) && Ft(JSON.stringify(null == a ? void 0 : a.response) || "", r)), i || _t(r))
                    }, s > 0 ? s : 0)
                } else _t(n);
                const r = null == nt ? void 0 : nt.find(e => "SESSIONEXPIRY" === e.type && e.enabled);
                if (r) {
                    const o = n + 60 * ((null == r ? void 0 : r.expiry_in_mins) || 1440) * 1e3,
                        a = o - Date.now();
                    ce.setTimeout(`session_${t}_${e}`, () => {
                        St() || (null == r ? void 0 : r.response) && !i && (Ft(JSON.stringify(null == r ? void 0 : r.response) || "", o, !0), Z && Ye(!0))
                    }, a > 0 ? a : 0)
                }
            },
            It = () => {
                ce.clearTimeout(`inactive_${t}_${e}`), ce.clearTimeout(`session_${t}_${e}`), ce.clearTimeout(`csat_${t}_${e}`)
            };
        x.useEffect(() => {
            (async () => {
                const {
                    botConfigApi: n
                } = await fi(), o = await n.getBotConfig(t.toString(), e.toString()).then(e => e.data);
                ot(o)
            })()
        }, [e, t]), x.useEffect(() => {
            Ye(!!Z)
        }, [Z]), x.useEffect(() => {
            N || kt()
        }, [C, N]);
        const kt = () => {
                const t = V();
                t[e] && t[e].convo ? we(JSON.parse(t[e].convo)) : we([])
            },
            At = n => {
                try {
                    const o = V(),
                        i = `inactivity_${t}_${e}`;
                    o[e] || (o[e] = {}), !1 === n ? delete o[e][i] : o[e][i] = n, z(o)
                } catch (o) {}
            };
        x.useEffect(() => {
            if (xe.length) {
                let e = null;
                "loader" === xe.slice(-1)[0].type ? xe.length > 1 && (e = xe.slice(-2)[0].timestamp || Date.now(), wt(e)) : (e = xe.slice(-1)[0].timestamp || Date.now(), wt(e))
            }
        }, [xe]), x.useEffect(() => {
            Ct();
            const e = Pe.slice(1);
            Fe(e), e.length > 0 && Tt(Do - Wo(e[0]))
        }, [Me]);
        const Ot = x.useCallback(async n => {
            var o, i, a, r, s, d, p, u, f, m;
            const h = [];
            try {
                const b = await (new hi).getChatHistory(n, e, t, 0, 100);
                if (b.messages) {
                    y("session_history_loaded", {
                        action: "API_RESPONSE",
                        sessionId: (() => {
                            var t;
                            try {
                                return (null == (t = JSON.parse(localStorage.getItem("convoDetails") || "{}")[e]) ? void 0 : t.sessionId) || ""
                            } catch (n) {
                                return ""
                            }
                        })(),
                        messageCount: b.messages.length,
                        totalMessageLength: g(b.messages)
                    });
                    const t = b.messages.map(e => c(l({}, e), {
                        status: e.status
                    }));
                    let n;
                    for (let l = t.length - 1; l >= 0; l--) {
                        const c = t[l];
                        let g, y;
                        try {
                            (null == (o = null == c ? void 0 : c.response) ? void 0 : o.length) > 0 && (y = null == (i = JSON.parse(c.response[0])) ? void 0 : i.sessionId)
                        } catch (v) {}
                        if (c.messageId && "read" !== (null == (a = c.deliveryStatus) ? void 0 : a.toLowerCase())) {
                            const t = {
                                    messageId: c.messageId,
                                    text: c.response[0],
                                    type: c.type,
                                    action: c.action
                                },
                                n = V();
                            n[e] && (n[e].unReadMessages = [...n[e].unReadMessages || [], t], n[e].notificationMessages = [...n[e].notificationMessages || [], t]);
                            const o = [...R, t];
                            B(o), H(o)
                        }
                        const x = c.intent || "{}";
                        if (!c.isSystemIntent) {
                            g = "text" === ((null == (s = null == (r = JSON.parse(x)) ? void 0 : r.type) ? void 0 : s.toLowerCase()) || "") ? {
                                type: "user-text",
                                content: null == (d = JSON.parse(x)) ? void 0 : d.text,
                                className: "user-response",
                                attachmentType: "",
                                attachmentStatus: void 0,
                                timestamp: null == c ? void 0 : c.startTime,
                                status: null == c ? void 0 : c.status,
                                sessionEndTime: null == c ? void 0 : c.sessionEndTime
                            } : {
                                type: "user-attachment",
                                content: {
                                    name: c.fileName || (null == (p = JSON.parse(x)) ? void 0 : p.text),
                                    lastModified: 0,
                                    size: 0,
                                    type: null == (u = JSON.parse(x)) ? void 0 : u.extension,
                                    webkitRelativePath: ""
                                },
                                fileUrl: JSON.parse(x).text,
                                className: "user-response",
                                attachmentType: $o(null == (f = JSON.parse(x)) ? void 0 : f.extension),
                                attachmentStatus: Mo.SUBMITTED,
                                status: null == c ? void 0 : c.status,
                                sessionEndTime: null == c ? void 0 : c.sessionEndTime
                            }, l === b.messages.length - 1 && c.isSystemIntent || !(null == (m = JSON.parse(x)) ? void 0 : m.text) || h.push(g)
                        }
                        if (null == c ? void 0 : c.response) {
                            if (n && y && n !== y && h.length > 0) {
                                const e = h[h.length - 1];
                                (null == e ? void 0 : e.isInactivityOrExpiry) || "sessionEnd" === (null == e ? void 0 : e.type) || h.push({
                                    type: "sessionEnd",
                                    content: "New Session Started",
                                    className: ""
                                })
                            }
                            y && (n = y);
                            const e = Bt(null == c ? void 0 : c.response, "HANDOVER" === (null == c ? void 0 : c.status) ? "HANDOVER_MESSAGES" : "MESSAGES", c);
                            null == e || e.forEach(e => {
                                var t, n;
                                "null" !== (null == (n = null == (t = null == e ? void 0 : e.content) ? void 0 : t.body) ? void 0 : n.text) && h.push(e)
                            })
                        }
                    }
                    we(h);
                    const x = V();
                    x[e] && (x[e].convo = JSON.stringify(h), z(x))
                } else {
                    const t = V();
                    t[e] && (Object.prototype.hasOwnProperty.call(t[e], "convo") && delete t[e].convo, z(t)), we(h)
                }
                return I !== Lo && Wt(void 0, h), h
            } catch (b) {
                return h
            }
        }, [i, N, e, t]);
        x.useEffect(() => {
            C && !at && rt(!0)
        }, [C]), x.useEffect(() => {
            (async () => {
                let n = [];
                if ("EMULATOR" === u || "WEB" === u && I) {
                    ye || be(u);
                    const o = (null == m ? void 0 : m.getAPIPrefix()) || v("API_PREFIX", "");
                    if (Ee(o), !nt || !at) return;
                    const a = V();
                    n = xe, N ? (we([]), a[e].sessionId && delete a[e].sessionId, a[e].agentDetails && delete a[e].agentDetails, a[e].isAgentChatting && delete a[e].isAgentChatting, z(a), n = await Ot(N)) : Z || Wt(), await bt(), await (async () => {
                        const n = null == m ? void 0 : m.getSessionId(e);
                        "SUBMITTED" === await ft.getStatus({
                            orgId: t,
                            botId: e,
                            channelId: p,
                            channelName: u,
                            leadId: i || N || "",
                            sessionId: n
                        }) && (it.current = !0)
                    })();
                    const r = ((e = xe) => {
                            if (0 === e.length) return null;
                            for (let t = e.length - 1; t >= 0; t--)
                                if ("bot-response" === e[t].className && e[t].timestamp && !e[t].isInactivityOrExpiry && !e[t].content.isSessionCleared) return e[t].timestamp;
                            return null
                        })(n),
                        s = 0 !== n.length && ("INACTIVE" === n[n.length - 1].status || "EXPIRED" === n[n.length - 1].status) || (() => {
                            var n;
                            try {
                                const o = V(),
                                    i = `inactivity_${t}_${e}`,
                                    a = null == (n = o[e]) ? void 0 : n[i];
                                if (a) return a
                            } catch (o) {}
                            return !1
                        })(),
                        l = 0 !== n.length && (Boolean(n[n.length - 1].sessionEndTime) || "EXPIRED" === n[n.length - 1].status);
                    Et(r || Date.now(), s, l)
                } else if ("SDK" === u) {
                    if (ye || be(u), !nt || !at) return;
                    i && (we([]), Ot(i), await bt())
                }
            })()
        }, [nt, at, I, u, i, N]), x.useEffect(() => {
            setTimeout(() => {
                Pt()
            }, 100)
        }, [Ce, xe]), x.useEffect(() => {
            const n = null == m ? void 0 : m.getSessionId(e),
                o = (null == m ? void 0 : m.getHandoverIsDone(e)) || !1;
            return n && o && (Ye(!1), Dt(n)), () => {
                n && o && le.closeConnection("handover", $u(t, e, n))
            }
        }, [xe]);
        const Tt = t => {
            ce.setTimeout(`rerender_${e}`, () => {
                Be(e => !e)
            }, t)
        };
        const jt = (n, a, r, s) => {
                let d = !1,
                    u = !1;
                Se(!0), n.startsWith("inactivity_trigger_") || (It(), At(!1)), !1 === (null == m ? void 0 : m.getHandoverIsDone(e)) && we(e => [...e, {
                    type: "loader",
                    content: "loading",
                    className: "bot-response"
                }]);
                let f = {
                    tenantId: t,
                    botId: e.toString(),
                    leadId: N || i,
                    intent: n,
                    provider: o,
                    channelId: p,
                    isSystemIntent: !!s
                };
                if (n.startsWith("inactivity_trigger_") && s) {
                    const e = n.replace("inactivity_trigger_", "");
                    f.nodeId = Number(e)
                }(async function() {
                    const e = await h(() =>
                            import ("./fp.esm-Tb-v5oxY.js"), __vite__mapDeps([17, 2, 3, 1, 4])),
                        t = await e.load(),
                        n = await t.get();
                    return null == n ? void 0 : n.visitorId
                })().then(t => {
                    f.deviceId = t;
                    const o = "EMULATOR" === ye ? null == m ? void 0 : m.getEmulatorLogs(f) : null == m ? void 0 : m.getResponse(f);
                    let i = !1;
                    o && o.then(t => {
                        let o = t;
                        "EMULATOR" === ye && (o = null == t ? void 0 : t.map(e => e.response)), o.forEach(e => {
                            var t, n, o;
                            if (e) {
                                const a = JSON.parse(e);
                                (null == a ? void 0 : a.type) && "csat" === (null == (t = null == a ? void 0 : a.type) ? void 0 : t.toLowerCase()) && setTimeout(async () => await Mt(c(l({}, null == a ? void 0 : a.csatData), {
                                    url: null == a ? void 0 : a.url
                                })), 1e3), "button" === a.type && a.faqAction ? (u = !0, Re(null == (o = null == (n = a.action) ? void 0 : n.buttons) ? void 0 : o.map(e => {
                                    var t;
                                    return null == (t = null == e ? void 0 : e.reply) ? void 0 : t.title
                                }))) : Re([]), ["button", "list"].includes(a.type) && (d = !0, je(d)), "list" === a.type && a.isDropDown ? Le(!0) : Ne && Le(!1), a.isSessionCleared && (i = !0, it.current = !1, It(), At(!1), Z && setTimeout(() => {
                                    Qt()
                                }, 5e3))
                            }
                        }), setTimeout(() => {
                            const r = Bt(o, "MESSAGES", void 0, "EMULATOR" === ye ? t : void 0),
                                s = r.map(e => {
                                    var t;
                                    return e.responseId || (null == (t = e.content) ? void 0 : t.messageId)
                                }).filter(Boolean);
                            wi("messageReceived", {
                                source: "bot",
                                messages: r,
                                sessionId: null == m ? void 0 : m.getSessionId(e)
                            });
                            const l = g(o);
                            y("bot_response_received", {
                                action: "API_RESPONSE",
                                sessionId: null == m ? void 0 : m.getSessionId(e),
                                responseIds: s,
                                responseCount: r.length,
                                inputMessageLength: n.length,
                                responseMessageTypes: r.map(e => e.type).filter(Boolean),
                                totalMessageLength: l
                            }), we(t => {
                                const n = [...Yt(t), ...a, ...r],
                                    o = V();
                                return o[e] && (o[e].convo = JSON.stringify(n), z(o)), n
                            }), Se(!1), i || n.startsWith("inactivity_trigger_") || Et()
                        }, 200), ke(u), Oe(d)
                    }, t => {
                        const o = V(),
                            i = [...Yt(xe), ...a];
                        o[e] && (o[e].convo = JSON.stringify(i), z(o)), we(i), Se(!1), n.startsWith("inactivity_trigger_") || Et(), b("bot_response_failed", {
                            action: "API_RESPONSE",
                            sessionId: null == m ? void 0 : m.getSessionId(e),
                            inputMessageLength: n.length,
                            errorMessage: t instanceof Error ? t.message : String(t)
                        })
                    })
                }).catch(e => {}), r && (f = l(l({}, f), r));
                try {
                    localStorage.getItem("lsqLeadId") && (f.lsqLeadId = localStorage.getItem("lsqLeadId"))
                } catch (v) {}
                je(d)
            },
            Nt = async e => {
                var t, n, o, a;
                const {
                    saveAs: r
                } = await h(async () => {
                    const {
                        saveAs: e
                    } = await
                    import ("./FileSaver.min-Cz-owXG3.js").then(e => e.F);
                    return {
                        saveAs: e
                    }
                }, __vite__mapDeps([18, 1, 2, 3, 4]));
                if ("SDK" !== u) {
                    const t = (null == e ? void 0 : e.split("/").pop()) || i || "";
                    r(e, t)
                } else try {
                    const i = (() => {
                            const e = navigator.userAgent;
                            let t = null;
                            return e.match(/android/i) ? "android" : e.match(/iPad|iPhone|iPod/i) ? "ios" : (t = null, t)
                        })(),
                        r = e.split(".").pop(),
                        s = {
                            displayName: So(),
                            url: e,
                            extension: r
                        };
                    "ios" === i ? null == (o = null == (n = null == (t = window.webkit) ? void 0 : t.messageHandlers) ? void 0 : n.onConverseAttachmentDownload) || o.postMessage(JSON.stringify(s)) : null == (a = null == window ? void 0 : window.LSQAndroidClient) || a.onConverseAttachmentDownload(JSON.stringify(s))
                } catch (s) {}
            },
            Lt = (e, t = !1) => {
                const n = t ? "max-h-10 overflow-auto" : "",
                    {
                        title: o
                    } = e.reply,
                    {
                        type: i,
                        value: a
                    } = e.ctaAction || {};
                switch (i) {
                    case "":
                    case null:
                    case void 0:
                    case "text":
                        return w.jsx("button", {
                            className: n,
                            type: "button",
                            onClick: () => {
                                y("Button Click: chat_button_text_click", {
                                    buttonString: "chat_button_text_click",
                                    action: "BTN_CLICK",
                                    buttonTitleLength: null == o ? void 0 : o.length,
                                    buttonType: i || "text"
                                }), Rt(o)
                            },
                            children: o
                        });
                    case "url":
                        return o && w.jsxs("button", {
                            className: n,
                            type: "button",
                            onClick: () => {
                                var e;
                                y("Button Click: chat_button_url_click", {
                                    buttonString: "chat_button_url_click",
                                    action: "BTN_CLICK",
                                    buttonTitleLength: null == o ? void 0 : o.length,
                                    buttonType: i,
                                    buttonValueLength: null == a ? void 0 : a.length
                                }), e = a, window.open(e, "_blank")
                            },
                            children: [w.jsx(M, {
                                size: 16,
                                className: "mr-2"
                            }), o]
                        });
                    case "download":
                        return o && w.jsxs("button", {
                            className: n,
                            type: "button",
                            onClick: () => {
                                y("Button Click: chat_button_download_click", {
                                    buttonString: "chat_button_download_click",
                                    action: "BTN_CLICK",
                                    buttonTitleLength: null == o ? void 0 : o.length,
                                    buttonType: i,
                                    buttonValueLength: null == a ? void 0 : a.length
                                }), Nt(a)
                            },
                            children: [w.jsx(F, {
                                size: 16,
                                className: "mr-2"
                            }), o]
                        });
                    case "call":
                        return o && w.jsxs(Ei, {
                            className: n,
                            phoneNumber: a,
                            children: [w.jsx(P, {
                                size: 16,
                                className: "mr-2"
                            }), o]
                        })
                }
            },
            Dt = n => {
                if (n) {
                    y("Button Click: handover_listener_initiated", {
                        buttonString: "handover_listener_initiated",
                        action: "BTN_CLICK",
                        apiPrefix: _e
                    }), It();
                    const i = ((e, t, n, o) => `${e}handover/web/getMessage?key=${Hu(t,n,o)}`)(_e, t, e, n);
                    try {
                        le.closeConnection("handover", $u(t, e, n));
                        const o = le.registerConnection("handover", $u(t, e, n), i),
                            a = Date.now();
                        y("Button Click: handover_sse_connection_initiated", {
                            buttonString: "handover_sse_connection_initiated",
                            action: "BTN_CLICK",
                            sessionId: n,
                            apiUrl: i,
                            timestamp: a
                        });
                        setTimeout(() => {
                            o.readyState === EventSource.OPEN ? y("Button Click: handover_sse_connection_ready", {
                                buttonString: "handover_sse_connection_ready",
                                action: "BTN_CLICK",
                                sessionId: n,
                                timeTakenMs: Date.now() - a
                            }) : o.readyState === EventSource.CLOSED && y("Button Click: handover_sse_connection_failed", {
                                buttonString: "handover_sse_connection_failed",
                                action: "BTN_CLICK",
                                sessionId: n,
                                readyState: o.readyState
                            })
                        }, 1e3), le.addEventListener("handover", $u(t, e, n), "message", i => {
                            var a;
                            const r = le.getConnectionHealth("handover", $u(t, e, n));
                            y("Button Click: handover_sse_raw_message_received", {
                                buttonString: "handover_sse_raw_message_received",
                                action: "BTN_CLICK",
                                sessionId: n,
                                lastEventId: i.lastEventId,
                                timestamp: Date.now(),
                                readyState: o.readyState,
                                connectionHealthy: r.isHealthy,
                                messageDataLength: null == (a = i.data) ? void 0 : a.length
                            }), r.isHealthy || y("Button Click: message_received_during_connection_issue", {
                                buttonString: "message_received_during_connection_issue",
                                action: "BTN_CLICK",
                                sessionId: n,
                                lastEventId: i.lastEventId,
                                readyState: r.readyState
                            }), Kt(i, n)
                        }), y("Button Click: handover_connection_setup_success", {
                            buttonString: "handover_connection_setup_success",
                            action: "BTN_CLICK",
                            apiUrl: i
                        })
                    } catch (o) {
                        y("Button Click: handover_connection_setup_failure", {
                            buttonString: "handover_connection_setup_failure",
                            action: "BTN_CLICK",
                            apiUrl: i,
                            error: o instanceof Error ? o.message : String(o)
                        })
                    }
                } else y("Button Click: handover_listener_initiation_failure", {
                    buttonString: "handover_listener_initiation_failure",
                    action: "BTN_CLICK",
                    reason: "no_session_id"
                })
            },
            Rt = (t, n = !1) => {
                y("Button Click: user_message_sent", {
                    buttonString: "user_message_sent",
                    action: "BTN_CLICK",
                    messageLength: t.length,
                    isDropDownSubmitted: n,
                    sessionId: null == m ? void 0 : m.getSessionId(e)
                });
                const o = {
                    type: "user-text",
                    content: t,
                    className: "user-response",
                    timestamp: Date.now(),
                    isDropDownSubmitted: n,
                    status: "ACTIVE",
                    sessionEndTime: null
                };
                we(t => {
                    const n = [...Yt(t), o],
                        i = V();
                    return i[e] && (i[e].convo = JSON.stringify(n), z(i)), n
                }), wi("messageSent", {
                    type: "text",
                    content: t,
                    timestamp: o.timestamp,
                    sessionId: null == m ? void 0 : m.getSessionId(e)
                }), jt(t, [])
            },
            Pt = () => {
                try {
                    const e = document.getElementById("convo-" + (xe.length - 1));
                    e && e.scrollIntoView({
                        behavior: "smooth",
                        block: "end",
                        inline: "end"
                    })
                } catch (e) {}
            },
            Ft = (t, n, o) => {
                let i;
                i = t.startsWith("[") ? JSON.parse(t) : [t];
                const a = [];
                i.forEach(e => {
                    const t = JSON.parse(e);
                    a.push({
                        type: "text",
                        content: l({
                            isSessionCleared: o || !1
                        }, t),
                        className: "bot-response",
                        timestamp: n || Date.now(),
                        isInactivityOrExpiry: !0,
                        status: o ? "EXPIRED" : "INACTIVE",
                        sessionEndTime: o ? n : null
                    })
                });
                const r = V();
                we(t => {
                    const n = [...t];
                    return a.forEach(e => {
                        n.push(e)
                    }), r[e] && (r[e].convo = JSON.stringify(n), z(r)), n
                }), setTimeout(() => {
                    Pt()
                }, 100)
            },
            Mt = async (t, n = !1) => {
                var o, i, a, r;
                if (!(null == m ? void 0 : m.getSessionId(e))) return;
                const s = {
                    question: (null == (o = t.csatQuestions) ? void 0 : o[0].questionText) || "",
                    response: t.thankYouMessage || "",
                    ratingId: (null == (i = t.csatQuestions) ? void 0 : i[0].ratingTypeId) || 0,
                    identityToken: "",
                    questionOrder: ((null == (a = t.csatQuestions) ? void 0 : a[0].questionOrder) || 0).toString(),
                    questionId: (null == (r = t.csatQuestions) ? void 0 : r[0].questionId) || 0,
                    csatSettings: Array.isArray(t.csatSettings) ? t.csatSettings : [],
                    csatData: t,
                    isAfterHandover: n
                };
                qe(!0), We(s)
            },
            Bt = (n, o, i, a) => {
                var r, s, l, c;
                let d = -1;
                const p = [];
                let u = null == m ? void 0 : m.getSessionId(e),
                    f = (null == m ? void 0 : m.getHandoverIsDone(e)) || !1;
                const h = V();
                if (n.forEach((n, r) => {
                        var s, l, c, g, v, y, b, x;
                        const w = JSON.parse(n);
                        if ((null == w ? void 0 : w.type) && ("service_csat" === (null == (s = null == w ? void 0 : w.type) ? void 0 : s.toLowerCase()) || "sales_csat" === (null == (l = null == w ? void 0 : w.type) ? void 0 : l.toLowerCase())) && (null == (c = null == w ? void 0 : w.body) ? void 0 : c.text)) try {
                            const e = JSON.parse(w.body.text);
                            setTimeout(async () => await Mt({
                                csatQuestions: e.csatQuestions || [],
                                thankYouMessage: e.thankYouMessage || "",
                                csatSettings: e.csatSettings || [],
                                url: e.url || ""
                            }, !0), 1e3)
                        } catch (I) {}
                        if (qu.isChatOpen && "hidden" !== document.visibilityState)(null == w ? void 0 : w.messageId) && (null == m || m.sendDeliveryStatus([w.messageId], t, e));
                        else {
                            const e = {
                                messageId: w.messageId || w.responseId,
                                text: w.body.text,
                                type: w.type,
                                action: w.action
                            };
                            "assignment-marker" !== w.type && "transfer-marker" !== w.type && (ie.current.unReadMessages = [...ie.current.unReadMessages || [], e], ie.current.notificationMessages = [...ie.current.notificationMessages || [], e])
                        }
                        const C = null == (g = null == w ? void 0 : w.type) ? void 0 : g.toLowerCase(),
                            S = w,
                            {
                                agentFirstName: _,
                                agentLastName: E
                            } = (null == w ? void 0 : w.agentDetails) || {};
                        if ("assignment-marker" === C || "transfer-marker" === C) {
                            p.push({
                                type: "agentDisplayName",
                                content: (null == (v = S.body) ? void 0 : v.text) || "",
                                className: "mx-auto",
                                messageId: w.messageId || w.responseId
                            });
                            try {
                                h[e] && (h[e].agentDetails = JSON.stringify({
                                    agentFirstName: _,
                                    agentLastName: E
                                }), h[e].isAgentChatting = "yes", z(h), ut(e => e + 1))
                            } catch (k) {}
                        }
                        if (!("text" !== C || w && w.body && "" !== w.body.text && w.body.text)) return p;
                        if (-1 === d && "assignment-marker" !== C && "transfer-marker" !== C && (d = r), (null == S ? void 0 : S.body) && (S.body.text = decodeURIComponent(encodeURIComponent(S.body.text))), w && "assignment-marker" !== C && "transfer-marker" !== C && S.body) {
                            const t = V(),
                                n = (null == (y = t[e]) ? void 0 : y.agentDetails) && JSON.parse(t[e].agentDetails);
                            w.messageId && !S.messageId && (S.messageId = w.messageId), p.push({
                                type: C,
                                content: S,
                                className: "bot-response",
                                hideLogo: r > d,
                                timestamp: S.timestamp || (null == i ? void 0 : i.startTime) || Date.now(),
                                showAgentLogo: (null == n ? void 0 : n.agentFirstName) && "HANDOVER_MESSAGES" === o,
                                showThumbsUpAndDown: "MESSAGES" === o && S.responseSource === Fo.AI,
                                feedbackResponse: S.feedbackResponse || Po.NEUTRAL,
                                responseId: S.responseId,
                                status: (null == i ? void 0 : i.status) || "ACTIVE",
                                sessionEndTime: (null == i ? void 0 : i.sessionEndTime) || (S.isSessionCleared ? Date.now() : null),
                                logs: a ? {
                                    nodes: null == (b = a[r]) ? void 0 : b.nodes,
                                    fallback: null == (x = a[r]) ? void 0 : x.fallback
                                } : void 0
                            })
                        }(null == w ? void 0 : w.sessionId) && (u = w.sessionId), f = !!(null == w ? void 0 : w.isHandoverDone)
                    }), h[e] && (h[e].unReadMessages = (null == (r = ie.current) ? void 0 : r.unReadMessages) || [], h[e].notificationMessages = (null == (s = ie.current) ? void 0 : s.notificationMessages) || [], z(h)), B((null == (l = ie.current) ? void 0 : l.unReadMessages) || []), H((null == (c = ie.current) ? void 0 : c.notificationMessages) || []), "MESSAGES" === o) {
                    const t = null == m ? void 0 : m.getSessionId(e);
                    t !== u && (it.current = !1, y("Button Click: handover_new_session_cleanup", {
                        buttonString: "handover_new_session_cleanup",
                        action: "BTN_CLICK",
                        reason: "new_session_started",
                        prevSessionId: t,
                        newSessionId: u
                    }), t && p.length > 0 && xe.length > 0 && p.unshift({
                        type: "sessionEnd",
                        content: "New Session Started",
                        className: ""
                    }), u && (null == m || m.setSessionId(u, e))), null == m || m.setHandoverIsDone(e, f)
                }
                return p
            },
            Vt = () => {
                Ze || (y("Button Click: end_chat_click", {
                    buttonString: "end_chat_click",
                    action: "BTN_CLICK",
                    chatStatus: "ending"
                }), Qt(!0), tt(!1))
            },
            zt = () => {
                Qe(e => (e && Vt(), !1))
            },
            Ut = (e, t) => {
                const n = t.timestamp || Date.now();
                for (let o = 0; o < e.length; o++) {
                    if (n < (e[o].timestamp || 0)) return o
                }
                return e.length
            },
            Ht = (e, t, n) => {
                const o = [],
                    i = new Set;
                let a = null;
                if (e.forEach(e => {
                        var r, s;
                        try {
                            const l = JSON.parse(e),
                                c = (null == l ? void 0 : l.messageId) || (null == l ? void 0 : l.responseId),
                                d = (null == (s = null == (r = null == l ? void 0 : l.type) ? void 0 : r.toLowerCase) ? void 0 : s.call(r)) || "";
                            if (!n || "service_csat" !== d && "sales_csat" !== d || (a = e), !c || t.has(c)) return;
                            o.push(e), i.add(c)
                        } catch (l) {
                            return
                        }
                    }), n && a) try {
                    const e = JSON.parse(a),
                        n = (null == e ? void 0 : e.messageId) || (null == e ? void 0 : e.responseId);
                    !n || t.has(n) || i.has(n) || (o.push(a), i.add(n))
                } catch (r) {}
                return o
            },
            $t = e => new Promise(t => setTimeout(t, e)),
            qt = async n => {
                var o;
                try {
                    const i = await (async e => {
                        for (let o = 1; o <= 3; o++) try {
                            return await (new hi).getSessionMessageSequence(e, t)
                        } catch (n) {
                            const {
                                errorInfo: t
                            } = yi(n);
                            y("handover_analytics_retry_attempt", {
                                action: "BTN_CLICK",
                                buttonString: "handover_analytics_retry_attempt",
                                sessionId: e,
                                attempt: o,
                                maxAttempts: 3,
                                error: t
                            }), o < 3 && await $t(1e3 * o)
                        }
                        return null
                    })(n);
                    if (!i) return void y("handover_analytics_fetch_failed", {
                        action: "BTN_CLICK",
                        buttonString: "handover_analytics_fetch_failed",
                        sessionId: n
                    });
                    const {
                        handoverNodes: a,
                        messageNodes: r
                    } = (null == (o = null == i ? void 0 : i.messages) ? void 0 : o.reduce((e, t) => {
                        const n = (null == t ? void 0 : t.response) || [];
                        return n.length ? ("HANDOVER" === (null == t ? void 0 : t.status) ? e.handoverNodes.push(...n) : e.messageNodes.push(...n), e) : e
                    }, {
                        handoverNodes: [],
                        messageNodes: []
                    })) || {
                        handoverNodes: [],
                        messageNodes: []
                    };
                    if (0 === a.length && 0 === r.length) return void y("handover_analytics_no_messages", {
                        action: "BTN_CLICK",
                        buttonString: "handover_analytics_no_messages",
                        sessionId: n
                    });
                    we(t => {
                        if (!vt.current) return t;
                        const o = yt(t),
                            i = Ht(a, o, !0),
                            s = Ht(r, o, !1);
                        if (0 === i.length && 0 === s.length) return y("handover_analytics_no_missing_messages", {
                            action: "BTN_CLICK",
                            buttonString: "handover_analytics_no_missing_messages",
                            sessionId: n
                        }), t;
                        const l = [...s.length > 0 ? Bt(s, "MESSAGES") : [], ...i.length > 0 ? Bt(i, "HANDOVER_MESSAGES") : []];
                        let c = [...t],
                            d = 0;
                        if (l.forEach(e => {
                                var t;
                                let n;
                                if (n = "agentDisplayName" === e.type ? e.messageId : (null == (t = e.content) ? void 0 : t.messageId) || e.responseId, n && o.has(n)) return;
                                const i = Ut(c, e);
                                c = [...c.slice(0, i), e, ...c.slice(i)], d++, n && o.add(n)
                            }), d > 0) {
                            const t = V();
                            return t[e] ? t[e].convo = JSON.stringify(c) : t[e] = {
                                convo: JSON.stringify(c)
                            }, z(t), y("handover_analytics_merged_messages", {
                                action: "BTN_CLICK",
                                buttonString: "handover_analytics_merged_messages",
                                sessionId: n,
                                addedMessagesCount: d,
                                missingNodesCount: s.length + i.length
                            }), c
                        }
                        return t
                    })
                } catch (i) {
                    const {
                        errorInfo: e
                    } = yi(i);
                    y("handover_analytics_session_messages_fetch_error", {
                        action: "BTN_CLICK",
                        buttonString: "handover_analytics_session_messages_fetch_error",
                        sessionId: n,
                        error: e
                    })
                }
            },
            Kt = (n, o) => {
                var i, a, r, s, l, c, d, p, u, f, h;
                let g;
                try {
                    if (!n.data) throw new Error("Message data is null");
                    if (g = JSON.parse(n.data), (!g || g.length <= 0) && "0" !== n.lastEventId) throw new Error("Message data is empty");
                    if ((null == (i = n.data) ? void 0 : i.length) === (null == (a = ht.current) ? void 0 : a.length)) return void y("Button Click: handover_message_duplicate", {
                        action: "BTN_CLICK",
                        buttonString: "handover_message_duplicate",
                        lastKnownDataLength: null == (r = ht.current) ? void 0 : r.length,
                        newDataLength: null == (s = n.data) ? void 0 : s.length,
                        timestamp: Date.now()
                    });
                    ht.current = n.data
                } catch (x) {
                    return void y("Button Click: handover_message_parse_error", {
                        action: "BTN_CLICK",
                        buttonString: "handover_message_parse_error",
                        error: x instanceof Error ? x.message : String(x),
                        dataLength: null != (c = null == (l = n.data) ? void 0 : l.length) ? c : 0
                    })
                }
                const v = V(),
                    b = null == (d = v[e]) ? void 0 : d.isAgentChatting;
                if (y("Button Click: handover_message_received", {
                        buttonString: "handover_message_received",
                        action: "BTN_CLICK",
                        lastEventId: n.lastEventId,
                        dataLength: (null == g ? void 0 : g.length) || 0,
                        isAgentChatting: b,
                        sessionId: o,
                        timestamp: Date.now(),
                        documentVisibility: document.visibilityState,
                        convoLength: xe.length,
                        isComponentMounted: vt.current
                    }), "0" === n.lastEventId && b) {
                    const n = o || (null == m ? void 0 : m.getSessionId(e));
                    return n && qt(n), y("Button Click: handover_session_end", {
                        buttonString: "handover_session_end",
                        action: "BTN_CLICK",
                        reason: "session_ended_by_agent"
                    }), null == m || m.setHandoverIsDone(e, !1), v[e].isHandoverDone = !1, o && le.closeConnection("handover", $u(t, e, o)), delete v[e].isAgentChatting, z(v), void(q && (Qe(!0), setTimeout(() => {
                        zt()
                    }, 5e3)))
                }
                if ((null == g ? void 0 : g.length) > 0) try {
                    const t = g.filter(e => {
                        try {
                            const t = JSON.parse(e);
                            return t && "object" == typeof t && Object.keys(t).length > 0
                        } catch (t) {
                            return !1
                        }
                    });
                    if (0 === t.length) return void y("Button Click: handover_message_empty", {
                        buttonString: "handover_message_empty",
                        action: "BTN_CLICK",
                        dataLength: null != (u = null == (p = n.data) ? void 0 : p.length) ? u : 0,
                        sessionId: o
                    });
                    const i = yt(xe),
                        a = t.filter(e => {
                            try {
                                const t = JSON.parse(e),
                                    n = (null == t ? void 0 : t.messageId) || (null == t ? void 0 : t.responseId);
                                if (!n) return !1;
                                return !i.has(n)
                            } catch (t) {
                                return !1
                            }
                        });
                    if (0 === a.length) return void y("Button Click: handover_message_duplicate", {
                        buttonString: "handover_message_duplicate",
                        action: "BTN_CLICK",
                        validNodesCount: t.length
                    });
                    y("Button Click: handover_message_processed", {
                        buttonString: "handover_message_processed",
                        action: "BTN_CLICK",
                        newNodesCount: a.length,
                        validNodesCount: t.length
                    });
                    const r = Bt(a, "HANDOVER_MESSAGES");
                    let s = new Set;
                    try {
                        const t = null == (f = V()[e]) ? void 0 : f.convo;
                        t && (s = yt(JSON.parse(t)))
                    } catch (w) {}
                    const l = r.filter(e => {
                        var t;
                        const n = "agentDisplayName" === e.type ? e.messageId : (null == (t = e.content) ? void 0 : t.messageId) || e.responseId;
                        return !n || !gt.current.has(n) && !s.has(n) && (gt.current.add(n), !0)
                    });
                    if (l.length > 0 && wi("messageReceived", {
                            source: "agent",
                            messages: l,
                            sessionId: o
                        }), !vt.current) return void y("Button Click: handover_message_skipped_unmounted", {
                        buttonString: "handover_message_skipped_unmounted",
                        action: "BTN_CLICK",
                        newNodesCount: a.length,
                        validNodesCount: t.length
                    });
                    const c = V(),
                        d = new Set;
                    we(t => {
                        if (!vt.current) return y("Button Click: handover_state_update_aborted", {
                            buttonString: "handover_state_update_aborted",
                            action: "BTN_CLICK",
                            reason: "component_unmounted_during_update"
                        }), t;
                        let n = [...t],
                            o = 0;
                        const i = yt(n);
                        if (r.forEach(e => {
                                var a;
                                let r;
                                r = "agentDisplayName" === e.type ? e.messageId : (null == (a = e.content) ? void 0 : a.messageId) || e.responseId;
                                if (r && i.has(r)) return y("Button Click: handover_message_duplicate_prevented", {
                                    buttonString: "handover_message_duplicate_prevented",
                                    action: "BTN_CLICK",
                                    messageId: r,
                                    messageType: e.type
                                }), t;
                                const s = Ut(n, e);
                                n = [...n.slice(0, s), e, ...n.slice(s)], o++, r && (d.add(r), i.add(r))
                            }), o > 0) return y("Button Click: handover_convo_state_updated", {
                            buttonString: "handover_convo_state_updated",
                            action: "BTN_CLICK",
                            messageIds: Array.from(d),
                            newConvoLength: n.length,
                            prevConvoLength: t.length,
                            addedMessagesCount: r.length,
                            actuallyAddedCount: o,
                            timestamp: Date.now()
                        }), c[e] ? c[e].convo = JSON.stringify(n) : c[e] = {
                            convo: JSON.stringify(n)
                        }, z(c), n; {
                            const e = r.map(e => {
                                var t;
                                return (null == (t = e.content) ? void 0 : t.messageId) || e.responseId
                            }).filter(Boolean);
                            y("Button Click: handover_convo_state_not_updated", {
                                buttonString: "handover_convo_state_not_updated",
                                action: "BTN_CLICK",
                                messageIds: e,
                                newConvoLength: n.length,
                                prevConvoLength: t.length,
                                addedMessagesCount: r.length,
                                actuallyAddedCount: o,
                                timestamp: Date.now()
                            })
                        }
                        return t
                    }), setTimeout(() => {
                        vt.current ? (Pt(), ut(e => e + 1), y("Button Click: handover_ui_update_attempted", {
                            buttonString: "handover_ui_update_attempted",
                            action: "BTN_CLICK",
                            scrollAttempted: !0,
                            forceUpdateTriggered: !0,
                            convoLength: xe.length,
                            timestamp: Date.now()
                        })) : y("Button Click: handover_ui_update_skipped", {
                            buttonString: "handover_ui_update_skipped",
                            action: "BTN_CLICK",
                            reason: "component_unmounted_before_scroll"
                        })
                    }, 100), setTimeout(() => {
                        const e = xe.map(e => {
                            var t;
                            let n;
                            return n = "agentDisplayName" === e.type ? e.messageId : (null == (t = e.content) ? void 0 : t.messageId) || e.responseId, n
                        });
                        Array.from(d).filter(t => -1 === e.indexOf(t)).length > 0 && y("Button Click: handover_missing_messages", {
                            buttonString: "handover_missing_messages",
                            action: "BTN_CLICK"
                        });
                        const t = xe.length;
                        y("Button Click: handover_ui_state_check", {
                            buttonString: "handover_ui_state_check",
                            action: "BTN_CLICK",
                            convo: xe,
                            convoLengthAfterDelay: t,
                            expectedIncrease: r.length,
                            timestamp: Date.now()
                        })
                    }, 500)
                } catch (x) {
                    const {
                        errorInfo: e,
                        errorDetails: t
                    } = yi(x);
                    y("Button Click: handover_message_parsing_error", {
                        buttonString: "handover_message_parsing_error",
                        action: "BTN_CLICK",
                        error: e,
                        errorDetails: t,
                        originalDataLength: null == (h = n.data) ? void 0 : h.length,
                        timestamp: Date.now()
                    }), vt.current && n.data && setTimeout(() => {
                        try {
                            y("Button Click: handover_message_retry_attempted", {
                                buttonString: "handover_message_retry_attempted",
                                action: "BTN_CLICK",
                                originalError: e,
                                retryTimestamp: Date.now()
                            }), Kt(n, o)
                        } catch (t) {
                            const {
                                errorInfo: n
                            } = yi(t);
                            y("Button Click: handover_message_retry_failed", {
                                buttonString: "handover_message_retry_failed",
                                action: "BTN_CLICK",
                                originalError: e,
                                retryError: n,
                                finalFailureTimestamp: Date.now()
                            })
                        }
                    }, 1e3)
                }
            },
            Wt = (t, n = []) => {
                const o = V();
                if (!("WEB" !== u || 0 !== (null == t ? void 0 : t.length) && (0 !== xe.length || o[e] && o[e].convo && JSON.parse(o[e].convo).length > 0) || (null == m ? void 0 : m.getHandoverIsDone(e)) || 0 !== (null == n ? void 0 : n.length))) {
                    const o = oe && D && !(null == t ? void 0 : t.length) && 0 === (null == n ? void 0 : n.length);
                    if (o) {
                        const t = {
                            type: "user-text",
                            content: L,
                            className: "user-response",
                            timestamp: Date.now(),
                            status: "ACTIVE",
                            sessionEndTime: null
                        };
                        we(n => {
                            const o = [...n, t],
                                i = V();
                            return i[e] && (i[e].convo = JSON.stringify(o), z(i)), o
                        })
                    }
                    At(!1), jt(L, t || xe, ie.current || {}, !o)
                }
            },
            Zt = x.useCallback(() => {
                const e = [...xe];
                e.pop(), we(e), fe(!1)
            }, [xe]),
            Gt = (e, t) => {
                const n = [...xe],
                    o = n.pop();
                o && (o.attachmentStatus = e, t && (o.failureMessage = t), n.push(o), we(n), fe(!1))
            },
            Jt = x.useCallback(async () => {
                ve(!0);
                const n = new FormData;
                n.append("attachment", de);
                const a = {
                    tenantId: t,
                    channelName: o,
                    provider: o,
                    channelId: p,
                    leadId: N || i,
                    botId: e,
                    fileName: me.name
                };
                try {
                    const t = await (null == m ? void 0 : m.submitAttachment(a, n));
                    if (null == t ? void 0 : t.response) {
                        t.response.forEach(e => {
                            var t;
                            let n = !1,
                                o = !1;
                            const i = JSON.parse(e);
                            "button" === i.type && i.faqAction ? (o = !0, Re(null == (t = i.action) ? void 0 : t.buttons.map(e => {
                                var t;
                                return null == (t = null == e ? void 0 : e.reply) ? void 0 : t.title
                            })), ke(o)) : Re([]), ["button", "list"].includes(i.type) && (n = !0, je(n))
                        });
                        const n = Bt(t.response, "MESSAGES");
                        setTimeout(() => {
                            const o = $o(me.type),
                                i = {
                                    type: "user-attachment",
                                    content: me,
                                    fileUrl: t.file_url,
                                    className: "user-response",
                                    attachmentType: o,
                                    attachmentStatus: Mo.SUBMITTED,
                                    timestamp: Date.now(),
                                    status: "ACTIVE",
                                    sessionEndTime: null
                                };
                            wi("messageSent", {
                                type: "attachment",
                                content: me,
                                fileUrl: t.file_url,
                                attachmentType: o,
                                timestamp: i.timestamp,
                                sessionId: null == m ? void 0 : m.getSessionId(e)
                            }), wi("messageReceived", {
                                source: "bot",
                                messages: n,
                                sessionId: null == m ? void 0 : m.getSessionId(e)
                            });
                            const a = [...xe];
                            a.pop(), fe(!1);
                            const r = [...a, i, ...n],
                                s = V();
                            s[e] && (s[e].convo = JSON.stringify(r), z(s)), we(r), setTimeout(() => {
                                Pt()
                            }, 100)
                        }, 200), ke(Ie), Oe(Te)
                    }
                } catch (r) {
                    "Request Entity Too Large" === r.response.data.message ? Gt(Mo.FAILED, "Request Entity Too Large") : Gt(Mo.FAILED)
                } finally {
                    ve(!1)
                }
            }, [de, t, o, p, i, N || i, e]),
            Yt = e => {
                const t = e.findIndex(e => "loader" === e.type);
                return t > -1 ? [...e.slice(0, t), ...e.slice(t + 1)] : e
            },
            Xt = e => {
                I !== Lo && Wt(e)
            },
            Qt = (n = !1) => {
                Ct(), Ge(!0);
                const o = [],
                    a = V();
                a[e] && a[e].convo && (delete a[e].convo, delete a[e].isHandoverDone, delete a[e].isAgentChatting, delete a[e].agentDetails, delete a[e].unReadMessages, delete a[e].notificationMessages), z(a), we(o), Re([]), je(!1), ke(!1), Oe(!1), fe(!1), ze(!1), B([]), H([]), ee(E || To), It(), it.current = !1, At(!1), ht.current = null;
                const r = [Uu(ye || "", t, e, i || ""), zu(ye || "", t, e, i || "")],
                    s = null == m ? void 0 : m.getSessionId(e),
                    l = null == m ? void 0 : m.getHandoverIsDone(e);
                s && l && r.push(Hu(t, e, s)), le.closeConnection("handover", $u(t, e, s || "")), Promise.all(r.map(e => null == m ? void 0 : m.clearBotCache(e))).then(() => {
                    ((e, t = !1) => {
                        Ge(!1), Ye(!!Z), t || Z || Xt(e)
                    })(o, n)
                })
            },
            en = () => {
                const t = V();
                t[Number(e)].notificationMessages = [], z(t), H([])
            },
            tn = () => {
                var t;
                if ("EMULATOR" !== ye && (null == U ? void 0 : U.length) > 0) {
                    const n = V(),
                        o = (null == (t = n[Number(e)]) ? void 0 : t.agentDetails) && JSON.parse(n[Number(e)].agentDetails),
                        i = U[ne],
                        {
                            type: a,
                            action: r
                        } = i || {};
                    return w.jsx(vr, {
                        notificationMessages: U,
                        cardIndex: ne,
                        handleCloseNotification: en,
                        toggleChat: f,
                        agentDetails: o,
                        changeHandoverConfig: O,
                        specifyTitleAndLogo: T,
                        botLogo: Q,
                        logo: E || "",
                        botId: e.toString(),
                        chatbotType: ye,
                        unReadMessageType: a || "",
                        action: r,
                        renderButtons: Lt
                    })
                }
                return null
            };
        return C ? te && _ ? w.jsxs("div", {
            className: "flex flex-col items-start overflow-hidden grow relative shadow-[0_4px_8px_0px_rgba(0,0,0,0.25)] bg-white " + (a ? "bg-[var(--primary)]" : (mt ? "" : "rounded-lg") + " w-full h-full"),
            children: [w.jsx(_i, {
                isOpen: et,
                onClose: () => tt(!1),
                closeOnClickOutside: !0,
                closeOnEsc: !0,
                testId: "end-chat-drawer",
                showOverlay: !0,
                position: "bottom",
                children: w.jsx(yr, {
                    onClose: () => tt(!1),
                    onConfirm: Vt
                })
            }), !A() && w.jsx(xr, l({}, {
                botTitle: st,
                botSubtitle: ct,
                botLogo: Q,
                botId: e,
                tenantId: t,
                leadId: N || i,
                chatbotType: ye,
                sendFirstMsg: Wt,
                setConvo: we,
                toggleChat: f,
                botService: m,
                logo: E,
                botType: I,
                setFaqActions: Re,
                setIsInteractiveResponse: je,
                setActionsShownInLastMessage: ke,
                setIsLastMessageInteractive: Oe,
                setIsAttachmentProcessing: fe,
                changeHandoverConfig: O,
                specifyTitleAndLogo: T,
                setIsDrawerExpanded: ze,
                setUnreadMessages: B,
                hideRefreshIcon: K,
                hideMinimiseIcon: W,
                refreshChat: Qt,
                refreshInProgress: Ze
            })), Je ? w.jsx(br, {
                welcomeMessage: G,
                welcomeButtonText: J,
                onWelcomeButtonClick: () => {
                    y("Button Click: welcome_button_click", {
                        buttonString: "welcome_button_click",
                        action: "BTN_CLICK",
                        welcomeMessage: G,
                        welcomeButtonText: J
                    }), Ye(!1), Xt(xe)
                }
            }) : w.jsx(Fr, l({}, {
                botLogo: Q,
                chatbotType: ye,
                leadId: N || i,
                convo: xe,
                setConvo: we,
                showTyping: Ce,
                sendUserResponse: Rt,
                onAttachmentCancellation: Zt,
                submitAttachment: Jt,
                logo: E,
                botId: e,
                tenantId: t,
                isAttachmentSubmitted: ge,
                changeHandoverConfig: O,
                specifyTitleAndLogo: T,
                isDrawerExpanded: Ve,
                setIsDrawerExpanded: ze,
                unReadMessages: R,
                setUnreadMessages: B,
                scrollToLatestMessage: Pt,
                showLogs: Ue,
                setShowLogs: He,
                typingIndicator: $,
                showEndChatButton: q,
                refreshChat: Qt,
                refreshInProgress: Ze,
                showWelcomeScreen: Z,
                welcomeMessage: G,
                welcomeButtonText: J,
                setIsEndChatOpen: tt,
                isEndChatConfirmationOpen: Xe,
                handleCloseEndChatConfirmation: zt,
                endChatButtonText: Y,
                downloadFile: Nt,
                renderButtons: Lt,
                setNotificationMessages: H
            })), w.jsx(Lu, c(l({}, {
                faqActions: De,
                convo: xe,
                setConvo: we,
                getBotResponse: jt,
                showLeadSquared: s,
                sendUserResponse: Rt,
                botId: e,
                setUploadedFileData: pe,
                isAttachmentProcessing: ue,
                setIsAttachmentProcessing: fe,
                setFileDetails: he,
                getConvoWithoutLoader: Yt,
                isWelcomeScreenOpen: Je,
                orgId: t,
                leadId: N || i || "",
                channelId: p,
                channelName: u,
                refreshInProgress: Ze,
                inactiveCsatAlreadySubmitted: it
            }), {
                disableTextInput: k,
                disableInputBox: d && Te,
                hideWhenLastMessageInteractive: d && Ae,
                actionsShownInLastMessage: d && Ie,
                showCsat: $e,
                setShowCsat: qe,
                csatConfigDetails: Ke
            }))]
        }) : null : w.jsx(w.Fragment, {
            children: tn()
        })
    }),
    Wu = Object.freeze(Object.defineProperty({
        __proto__: null,
        ChatBot: Du,
        ChatStatus: Ru,
        default: Ku,
        renderAgentLogo: Mu,
        renderAvatar: Pu,
        renderBotLogo: Fu
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Zu = e => {
        var t = e,
            {
                color: n
            } = t,
            o = d(t, ["color"]);
        const {
            size: i = 48
        } = o;
        return w.jsxs("svg", c(l({
            xmlns: "http://www.w3.org/2000/svg",
            width: i,
            height: i,
            fill: "none",
            viewBox: "0 0 48 48"
        }, o), {
            children: [w.jsx("circle", {
                cx: "24",
                cy: "24",
                r: "24",
                fill: n || "var(--primary)"
            }), w.jsx("path", {
                fill: "#fff",
                d: "M24 34H14V24c.001-1.325.262-2.635.765-3.851a9.74 9.74 0 012.164-3.22c1.905-1.895 4.44-2.945 7.07-2.929 2.632-.016 5.167 1.034 7.072 2.93a9.716 9.716 0 012.165 3.218C33.74 21.364 34 22.675 34 24c0 1.325-.26 2.636-.764 3.852a9.716 9.716 0 01-2.165 3.22c-1.905 1.895-4.44 2.945-7.072 2.928zm-6-8.47v2h9v-2h-9zm0-4.333v2h12V21.2l-12-.003z"
            })]
        }))
    },
    Gu = ({
        count: e
    }) => w.jsx("div", {
        className: "absolute top-[-4px] right-0 w-5 h-5 bg-[#FF4646] rounded-full flex items-center justify-center text-xs text-white border border-[#FFFFFF]",
        children: e
    }),
    Ju = ({
        colors: e,
        duration: t = 500,
        dotWidth: n = 6,
        spaceBetweenDots: o = 6
    }) => (x.useEffect(() => {
        const i = document.documentElement.style;
        i.setProperty("--loader-before-boxshadow", e[0]), i.setProperty("--loader-before-background", e[1]), i.setProperty("--loader-after-background", e[2]), i.setProperty("--loader-dot-width", `${n}px`), i.setProperty("--loader-translate-right-by", `${n+o}px`), i.setProperty("--loader-translate-left-by", `-${n+o}px`), i.setProperty("--loader-duration", t / 1e3 + "s");
        const a = setInterval(() => {
            var a, r;
            e.unshift(e.pop() || "");
            const s = null == (a = document.getElementById("loader-before")) ? void 0 : a.style,
                l = null == (r = document.getElementById("loader-after")) ? void 0 : r.style;
            s && l && (i.setProperty("--loader-before-boxshadow", e[0]), i.setProperty("--loader-before-background", e[1]), i.setProperty("--loader-after-background", e[2]), i.setProperty("--loader-dot-width", `${n}px`), i.setProperty("--loader-translate-right-by", `${n+o}px`), i.setProperty("--loader-translate-left-by", `-${n+o}px`), i.setProperty("--loader-duration", t / 1e3 + "s"))
        }, t);
        return () => clearInterval(a)
    }, []), w.jsxs("div", {
        id: "loader",
        children: [w.jsx("div", {
            id: "loader-before"
        }), w.jsx("div", {
            id: "loader-after"
        })]
    })),
    Yu = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ju
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    Xu = ({
        botId: e,
        cardIndex: t,
        isChatOpen: n
    }) => {
        var o;
        const i = (null == (o = V()[e]) ? void 0 : o.notificationMessages) || [];
        return (null == i ? void 0 : i.length) > 0 && !n ? w.jsx(Gu, {
            count: t + 1
        }) : null
    },
    Qu = ({
        handleBottomIconClick: e,
        currentIconSize: t,
        icon: n,
        parentWindowInnerWidth: o,
        smallerViewMaxWidthNumber: i,
        smallerViewIconSizeAsString: a,
        iconSizeAsString: r,
        botId: s,
        cardIndex: l,
        isChatOpen: c,
        chatbotType: d,
        isCollapsed: p,
        isLoading: u = !1
    }) => {
        const [f, m] = x.useState(n.collapsedView), [h, g] = x.useState(n.expandedView), v = e => {
            y("Button Click: bottom_icon_image_error", {
                buttonString: "bottom_icon_image_error",
                action: "BTN_CLICK",
                botId: s,
                cardIndex: l,
                isCollapsed: p,
                isFromCollapsed: e,
                icon: n,
                currentIconSize: t,
                errorType: "image_load_failed"
            }), e ? m("") : g("data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M6.32727%209.32126C6.53826%209.1153%206.82142%209%207.11627%209C7.41112%209%207.69429%209.1153%207.90527%209.32126L12.0003%2013.3503L16.0953%209.32276C16.3063%209.1168%2016.5894%209.0015%2016.8843%209.0015C17.1791%209.0015%2017.4623%209.1168%2017.6733%209.32276C18.1083%209.75176%2018.1083%2010.4478%2017.6733%2010.8768L12.7893%2015.6798C12.5783%2015.8857%2012.2951%2016.001%2012.0003%2016.001C11.7054%2016.001%2011.4223%2015.8857%2011.2113%2015.6798L6.32727%2010.8753C6.22368%2010.7741%206.14136%2010.6533%206.08516%2010.5198C6.02895%2010.3864%206%2010.2431%206%2010.0983C6%209.95347%206.02895%209.81014%206.08516%209.67671C6.14136%209.54327%206.22368%209.42242%206.32727%209.32126Z'%20fill='white'/%3e%3c/svg%3e")
        };
        return w.jsxs("div", {
            className: "relative flex justify-center items-center shrink-0 bg-[var(--primary)] " + (u ? "cursor-default" : "cursor-pointer"),
            "data-testid": "chat-bottom-icon",
            onClick: () => {
                y("Button Click: bottom_icon_click", {
                    buttonString: "bottom_icon_click",
                    action: "BTN_CLICK",
                    botId: s,
                    cardIndex: l,
                    isChatOpen: c,
                    chatbotType: d,
                    isCollapsed: p,
                    currentIconSize: t,
                    parentWindowInnerWidth: o,
                    smallerViewMaxWidthNumber: i,
                    smallerViewIconSizeAsString: a,
                    iconSizeAsString: r,
                    hasIcon: !!n,
                    iconType: p ? "collapsed" : "expanded"
                }), e()
            },
            style: {
                width: t,
                height: t,
                borderRadius: "50%"
            },
            children: [d !== Du.EMULATOR && w.jsx(Xu, {
                botId: s,
                cardIndex: l,
                isChatOpen: c
            }), u ? w.jsx(Ju, {
                colors: ["#ffffff", "#ffffff", "#ffffff"],
                duration: 800,
                dotWidth: 4,
                spaceBetweenDots: 4
            }) : w.jsxs(w.Fragment, {
                children: [w.jsx(Zu, {
                    "data-testid": "open-icon",
                    size: o <= i ? a : r,
                    className: "" + (!p || (n.collapsedView || f) && "" !== (n.collapsedView || f).trim() ? "d-none" : "")
                }), w.jsx("img", {
                    "data-testid": "chat-icon-img",
                    src: n.collapsedView || f || "data:,",
                    alt: "Collapsed icon",
                    onError: () => v(!0),
                    style: {
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        borderRadius: "50%"
                    },
                    className: "" + (p && (n.collapsedView || f) && "" !== (n.collapsedView || f).trim() ? "" : "d-none")
                }), w.jsx("img", {
                    "data-testid": "chat-icon-img",
                    src: n.expandedView || h || "data:,",
                    alt: "Expanded icon",
                    onError: () => v(!1),
                    style: {
                        width: "100%",
                        height: "100%",
                        objectFit: "contain",
                        objectPosition: "center",
                        borderRadius: "50%"
                    },
                    className: "" + (p ? "d-none" : "")
                })]
            })]
        })
    },
    ef = k(() => h(() => Promise.resolve().then(() => Wu), void 0)),
    tf = new Eo,
    nf = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: () => {
            const [e] = B(), t = Object.fromEntries(Array.from(e.entries())), {
                tenantId: n,
                botId: o,
                type: i,
                channelId: a,
                botName: r,
                automaticallyOpen: s,
                disableTextInput: p,
                sdkLeadId: u,
                iconSize: f,
                smallerViewIconSize: m,
                smallerViewMaxWidth: h
            } = t, g = d(t, ["tenantId", "botId", "type", "channelId", "botName", "automaticallyOpen", "disableTextInput", "sdkLeadId", "iconSize", "smallerViewIconSize", "smallerViewMaxWidth"]), {
                isPreviewOpen: b,
                parentWindowInnerWidth: C,
                setParentWindowInnerWidth: _,
                isMobileView: E
            } = S(), I = Number(null == h ? void 0 : h.match(/\d+/));
            if (u) {
                const e = V();
                try {
                    e[o].leadId = u, z(e)
                } catch (Ie) {}
            }
            if (Object.prototype.hasOwnProperty.call(g, "leadId")) try {
                localStorage.setItem("lsqLeadId", g.leadId)
            } catch (Ie) {}
            const [k, A] = x.useState(i === Du.SDK), [O, T] = x.useState(i === Du.SDK || i === Du.EMULATOR || window.parent === window), [j, N] = x.useState(!1), [L, D] = x.useState({
                channelId: "1",
                botId: 0,
                tenantId: -1,
                botName: "",
                title: "",
                subtitle: "",
                botColor: "",
                color: "",
                font_color: "",
                logo: "",
                helpText: "",
                showLeadSquared: !1,
                autoExpandBot: !1,
                showWelcomeScreen: !1,
                welcomeMessage: "Let's get started",
                welcomeButtonText: "Start now",
                showEndChatButton: !1,
                hideRefreshIcon: !1,
                hideMinimiseIcon: !1,
                provider: "",
                chatbotType: Du.WEB,
                botIcon: {
                    expandedView: "",
                    collapsedView: ""
                },
                botType: "",
                disableInputBox: !1,
                changeHandoverConfig: !1,
                specifyTitleAndLogo: "off",
                handoverConfig: {
                    title: null,
                    subtitle: null,
                    logo: null
                },
                delayToShowBotOrHelpText: 0,
                endChatButtonText: "End Chat",
                showCustomIntentAsFirstResponse: !1,
                isInitialized: !1
            }), [R, P] = x.useState(""), [F, M] = x.useState(""), [U, H] = x.useState(!1), [$, q] = x.useState(!1), [K, W] = x.useState(L.logo || To), [Z, G] = x.useState(!1), J = i === Du.SDK ? u : null == tf ? void 0 : tf.getLeadId(Number(o)), [Y, X] = x.useState(), [Q, ee] = x.useState("Hi"), [te, ne] = x.useState(!1), [oe, ie] = x.useState([]), [ae, re] = x.useState([]), [se, le] = x.useState(!1), ce = x.useRef({}), de = x.useRef(null), pe = x.useRef(null), ue = {};
            let fe = {};
            const [me, he] = x.useState(0), ge = x.useCallback(() => U && (Z || i !== Du.WEB || window.parent === window), [U, Z, i]);
            x.useEffect(() => {
                const e = V();
                e[o] && (e[o].unReadMessages && ie(e[o].unReadMessages), e[o].notificationMessages && re(e[o].notificationMessages))
            }, []), x.useEffect(() => {
                window.config = L
            }, [L]);
            x.useEffect(() => {
                window.addEventListener("message", async function(e) {
                    var t, s, d, p, u, f, m, h, g, y, b, x;
                    if (e.data.initialPosition && !U) return D(t => t.isInitialized ? t : c(l({}, t), {
                        isInitialized: !0,
                        isRight: "right" === e.data.initialPosition
                    })), void H(!0);
                    if ("closeNotification" === e.data.eventType) return void(() => {
                        const e = V();
                        e[Number(o)].notificationMessages = [], z(e), re([])
                    })();
                    if ("parentResize" === e.data.eventType && e.data.innerWidth) return void _(e.data.innerWidth);
                    if ("LsqConverseBotScriptReady" === e.data.appType) return _(e.data.innerWidth), void G(!0);
                    const w = e.data.leadUniqueIdentifier || (null == (s = null == (t = e.data) ? void 0 : t.loggedInUserInfo) ? void 0 : s.leadUniqueIdentifier) || (null == (p = null == (d = e.data) ? void 0 : d.visitorInfo) ? void 0 : p.leadUniqueIdentifier),
                        C = e.data.customIntent || (null == (f = null == (u = e.data) ? void 0 : u.loggedInUserInfo) ? void 0 : f.customIntent) || (null == (h = null == (m = e.data) ? void 0 : m.visitorInfo) ? void 0 : h.customIntent);
                    if (w) {
                        const e = V();
                        e[o].leadId = w, z(e), X(w)
                    }
                    if (C && (ee(C), ne(!0)), void 0 !== e.data.chatbotIsOpened && (A(e.data.chatbotIsOpened), T(e.data.chatbotIsOpened)), e.data.location) {
                        const t = {},
                            n = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${e.data.location.lat}&lon=${e.data.location.long}`;
                        try {
                            const o = await fetch(n),
                                i = await o.json();
                            t.city = i.address.city || i.address.county, t.country = i.address.country, t.postCode = i.address.postcode, t.latitude = e.data.location.lat, t.longitude = e.data.location.long, t.region = i.address.suburb, ue.locationInfo = t
                        } catch (K) {}
                    }(e.data.customIntent || e.data.ipAddress) && (ue.loggedInUserInfo = l({}, e.data)), e.data.system && (ue.systemInfo = e.data.system), e.data.autoUTM && (fe = l(l({}, fe), e.data.autoUTM)), e.data.loggedInUserInfo && (ue.loggedInUserInfo = e.data.loggedInUserInfo), e.data.visitorInfo && (ue.visitorInfo = e.data.visitorInfo), e.data.utmInfo && (fe = l(l({}, fe), e.data.utmInfo)), Object.keys(fe).length && (ue.utmInfo = fe), Zo(ce.current, ue) || (ce.current = ue);
                    const {
                        locationInfo: S
                    } = ue || {}, {
                        utm_source: E,
                        utm_medium: I,
                        utm_campaign: k,
                        utm_content: O,
                        utm_term: j
                    } = fe || {}, N = {
                        utm_source: E,
                        utm_medium: I,
                        utm_campaign: k,
                        utm_content: O,
                        utm_term: j,
                        appType: "Converse"
                    }, {
                        deviceType: L,
                        browser: R,
                        platform: P,
                        cookieEnabled: F,
                        language: M,
                        websiteUrl: B,
                        webpageUrl: $
                    } = ue.systemInfo || {}, q = {
                        id: n,
                        botId: o,
                        botName: r,
                        botType: window.config.botType,
                        tenantId: n,
                        chatbotType: window.config.chatbotType,
                        channelId: a,
                        channelName: i,
                        city: null == S ? void 0 : S.city,
                        country: null == S ? void 0 : S.country,
                        postCode: null == S ? void 0 : S.postCode,
                        region: null == S ? void 0 : S.region,
                        deviceType: L,
                        browser: R,
                        platform: P,
                        cookieEnabled: F,
                        language: M,
                        websiteUrl: B,
                        webpageUrl: $
                    };
                    if (o && n) {
                        if (!(null == (b = null == (y = null == (g = v("RESTRICTED_TENANT_IDS", "")) ? void 0 : g.replace(/\s+/g, "")) ? void 0 : y.split(",")) ? void 0 : b.includes(n))) try {
                            null == (x = window.pendo) || x.initialize({
                                visitor: N,
                                account: q,
                                excludeAllText: !0
                            })
                        } catch (Ie) {}
                    }
                })
            }, []), x.useEffect(() => {
                let e = !1;
                (window.location !== window.parent.location ? document.referrer : document.location.origin) === v().EMULATOR_URL && (e = !0), N(e), localStorage.getItem("convoDetails") || z({})
            }, []), x.useEffect(() => {
                if (!ge()) return;
                let e = {
                    height: 52,
                    width: 64,
                    isBotInitialized: U
                };
                const t = !k && ae.length > 0,
                    {
                        bottom: n,
                        left: o,
                        right: i,
                        isRight: a
                    } = L;
                e = c(l({}, e), a ? {
                    bottom: n,
                    right: i
                } : {
                    bottom: n,
                    left: o
                }), k ? e = c(l({}, e), {
                    height: 586,
                    width: 388
                }) : t && (e = c(l({}, e), {
                    height: 250,
                    width: 270
                })), "EMULATOR" === L.chatbotType && (e = c(l({}, e), {
                    bottom: 20,
                    right: 12
                }), k && (e = c(l({}, e), {
                    height: "85vh",
                    width: 388
                }), E && (e = c(l({}, e), {
                    height: "100vh",
                    width: "100%",
                    bottom: "0px",
                    right: "0px",
                    left: "0px"
                })))), pe.current && clearTimeout(pe.current), pe.current = setTimeout(() => {
                    var n;
                    null == (n = window.parent) || n.postMessage(c(l({}, e), {
                        notificationShown: t,
                        isIframeContentRendered: !0,
                        chatOpened: k,
                        appType: "LsqConverseBot"
                    }), "*")
                }, 50)
            }, [U, Z, $, k, ae, L, b, E]), x.useEffect(() => {
                if (o && n && tf) try {
                    null == window || window.clarity("set", "cv-bot-id", o), null == window || window.clarity("set", "tenantId", n)
                } catch (Ie) {}
                const e = l({}, L);
                if (o && (e.botId = Number(o)), localStorage.getItem("convoDetails")) {
                    const e = V();
                    e[o] || (e[o] = {}, z(e))
                }
                if (n && (e.tenantId = Number(n)), i && (e.provider = i), a && (e.channelId = a), r && (e.botName = r), i) switch (i.toUpperCase()) {
                    case "WEB":
                        e.chatbotType = Du.WEB, ye(Du.WEB, e);
                        break;
                    case "SDK":
                        e.chatbotType = Du.SDK, ye(Du.SDK, e);
                        break;
                    default:
                        e.chatbotType = Du.EMULATOR, e.channelId = "1", e.isRight = !0, e.isInitialized = !0, H(!0), le(!0), D(t => l(l({}, t), e))
                } else H(!0), le(!0), D(t => l(l({}, t), e))
            }, []), x.useEffect(() => {
                if (k) {
                    re([]), he(0);
                    const e = V();
                    return void(e[Number(o)] && (e[Number(o)].notificationMessages = [], z(e)))
                }
            }, [k]), x.useEffect(() => {
                var e;
                if (!k && L.chatbotType !== Du.EMULATOR) return be(!!s, k), (null == ae ? void 0 : ae.length) > 0 && (ve(), null == (e = window.parent) || e.postMessage({
                    notifications: ae,
                    delay: 1500,
                    appType: "showBotNotification"
                }, "*")), (null == ae ? void 0 : ae.length) > 1 && (de.current = setInterval(() => {
                    he(e => (e + 1 >= ae.length - 1 && clearInterval(de.current), e + 1))
                }, 1500)), () => {
                    de.current && clearInterval(de.current)
                }
            }, [k, ae]);
            const ve = () => {
                    new Audio("/audio/notification.mp3").play().then(() => {}).catch(e => {})
                },
                ye = (e, t) => {
                    null == tf || tf.getBotConfig(Number(n), e, a).then(e => {
                        const i = e.config,
                            {
                                title: a,
                                subtitle: r,
                                color: p,
                                font_color: u,
                                welcomeMessage: f,
                                welcomeButtonText: m
                            } = i,
                            h = d(i, ["title", "subtitle", "color", "font_color", "welcomeMessage", "welcomeButtonText"]),
                            g = c(l(l({}, t), h), {
                                botName: a,
                                subtitle: r,
                                botColor: p,
                                color: u,
                                botType: e.bot_type,
                                welcomeMessage: f || t.welcomeMessage,
                                welcomeButtonText: m || t.welcomeButtonText
                            }),
                            {
                                helpText: v,
                                left: y,
                                right: b,
                                botIcon: x,
                                delayToShowBotOrHelpText: w
                            } = g;
                        if (v && !$ && q(!0), !o && !n) try {
                            null == window || window.clarity("set", "cv-bot-id", e.bot_id), null == window || window.clarity("set", "tenantId", n)
                        } catch (Ie) {}
                        var C;
                        P(null == x ? void 0 : x.expandedView), M(null == x ? void 0 : x.collapsedView), g.botColor && (document.documentElement.style.setProperty("--primary", g.botColor), document.documentElement.style.setProperty("--dark-primary", zo(g.botColor, 20)), document.documentElement.style.setProperty("--rgb-primary", (C = (C = g.botColor).replace(/^#/, ""), `${parseInt(C.substring(0,2),16)}, ${parseInt(C.substring(2,4),16)}, ${parseInt(C.substring(4,6),16)}`)), document.documentElement.style.setProperty("--text-color", g.color)), y && y > 0 ? g.isRight = !1 : (b && b > 0 || (g.left = 0, g.right = 10), g.isRight = !0), g.isInitialized = !0, D(e => l(l({}, e), g)), H(!0);
                        const S = !!s || g.autoExpandBot;
                        w ? setTimeout(() => {
                            le(e => (e || (ve(), S && be(S)), !0))
                        }, 1e3 * w) : (le(!0), S && be(S))
                    }, e => {})
                },
                be = (e = !1, t) => {
                    let n;
                    n = void 0 !== t ? t : !k || e, A(n), he(0)
                },
                xe = () => i === Du.SDK,
                we = Number.isNaN(Number(m)) ? m : `${m}px`,
                Ce = Number.isNaN(Number(f)) ? f : `${f}px`;
            let Se = "48px";
            C <= I ? Se = we : Ce && (Se = Ce);
            const _e = {
                    handleBottomIconClick: () => {
                        y("Button Click: web_bot_wrapper_bottom_icon_click", {
                            buttonString: "web_bot_wrapper_bottom_icon_click",
                            action: "BTN_CLICK",
                            botId: o,
                            tenantId: n,
                            isChatOpen: k,
                            cardIndex: me,
                            config: {
                                chatbotType: L.chatbotType,
                                isRight: L.isRight,
                                isInitialized: L.isInitialized,
                                delayToShowBotOrHelpText: L.delayToShowBotOrHelpText,
                                autoExpandBot: L.autoExpandBot
                            },
                            showBotOrHelpTextAsPerDelay: se,
                            isMobileView: E,
                            isFullScreen: j
                        }), L.delayToShowBotOrHelpText && le(!0), be()
                    },
                    currentIconSize: Se,
                    parentWindowInnerWidth: C,
                    smallerViewMaxWidthNumber: I,
                    smallerViewIconSizeAsString: we,
                    iconSizeAsString: Ce,
                    botId: o,
                    cardIndex: me,
                    isChatOpen: k,
                    chatbotType: L.chatbotType
                },
                Ee = !(k && se);
            return L.isInitialized ? w.jsx(w.Fragment, {
                children: w.jsxs("div", {
                    className: `flex flex-col w-full h-full justify-end gap-3 ${L.isRight||"EMULATOR"===L.chatbotType?"items-end":"items-start"} ${E?"p-0":"pl-2 pr-3"}`,
                    children: [ge() && ce && ce.current && w.jsx(ef, c(l({}, c(l({}, L), {
                        leadId: J,
                        isFullScreen: j,
                        toggleChat: be,
                        botService: tf,
                        isChatOpen: k,
                        setIsChatOpen: A,
                        isChatOpenOnParent: O,
                        disableTextInput: !!p,
                        isChannelSDK: xe,
                        leadUniqueIdentifier: Y,
                        defaultIntent: Q,
                        hasCustomIntent: te,
                        unReadMessages: oe,
                        setUnreadMessages: ie,
                        notificationMessages: ae,
                        setNotificationMessages: re,
                        botLogo: K,
                        setBotLogo: W,
                        showBotOrHelpTextAsPerDelay: se,
                        cardIndex: me
                    })), {
                        ref: ce
                    })), !xe() && (E && O && !Ee ? null : w.jsx(Qu, c(l({}, _e), {
                        icon: {
                            expandedView: R,
                            collapsedView: F
                        },
                        isCollapsed: Ee,
                        isLoading: !ge()
                    })))]
                })
            }) : null
        }
    }, Symbol.toStringTag, {
        value: "Module"
    }));
export {
    Mo as A, No as D, ko as E, Vo as F, Ao as P, Hr as _, Ur as a, $r as b, qr as c, Io as d, Go as e, Oo as f, zr as g, qo as h, Jo as i, nf as j, hr as s
};