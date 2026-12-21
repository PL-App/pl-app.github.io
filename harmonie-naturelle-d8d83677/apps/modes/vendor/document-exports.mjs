var mu = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), Yt = /* @__PURE__ */ ((e) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, { get: (t, r) => (typeof require < "u" ? require : t)[r] }) : e)(function(e) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Calling `require` for "' + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), vu = Object.create, Us = Object.defineProperty, gu = Object.getOwnPropertyDescriptor, yu = Object.getOwnPropertyNames, wu = Object.getPrototypeOf, bu = Object.prototype.hasOwnProperty, Bs = (e, t) => () => (e && (t = e(e = 0)), t), he = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), xu = (e, t, r, n) => {
  if (t && typeof t == "object" || typeof t == "function") for (var a = yu(t), i = 0, s = a.length, o; i < s; i++)
    o = a[i], !bu.call(e, o) && o !== r && Us(e, o, {
      get: ((l) => t[l]).bind(null, o),
      enumerable: !(n = gu(t, o)) || n.enumerable
    });
  return e;
}, Pa = (e, t, r) => (r = e != null ? vu(wu(e)) : {}, xu(t || !e || !e.__esModule ? Us(r, "default", {
  value: e,
  enumerable: !0
}) : r, e)), Yr = /* @__PURE__ */ ((e) => typeof Yt < "u" ? Yt : typeof Proxy < "u" ? new Proxy(e, { get: (t, r) => (typeof Yt < "u" ? Yt : t)[r] }) : e)(function(e) {
  if (typeof Yt < "u") return Yt.apply(this, arguments);
  throw Error('Calling `require` for "' + e + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
function Ir(e) {
  "@babel/helpers - typeof";
  return Ir = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ir(e);
}
function Su(e, t) {
  if (Ir(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t || "default");
    if (Ir(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Eu(e) {
  var t = Su(e, "string");
  return Ir(t) == "symbol" ? t : t + "";
}
function ne(e, t, r) {
  return (t = Eu(t)) in e ? Object.defineProperty(e, t, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = r, e;
}
var gn = class {
  constructor(e) {
    ne(this, "rootKey", void 0), this.rootKey = e;
  }
}, Tu = Object.seal({}), oe = class extends gn {
  constructor(e) {
    super(e), ne(this, "root", void 0), this.root = new Array();
  }
  prepForXml(e) {
    var t;
    e.stack.push(this);
    const r = this.root.map((n) => n instanceof gn ? n.prepForXml(e) : n).filter((n) => n !== void 0);
    return e.stack.pop(), { [this.rootKey]: r.length ? r.length === 1 && (!((t = r[0]) === null || t === void 0) && t._attr) ? r[0] : r : Tu };
  }
  addChildElement(e) {
    return this.root.push(e), this;
  }
}, Ot = class extends oe {
  constructor(e, t) {
    super(e), ne(this, "includeIfEmpty", void 0), this.includeIfEmpty = t;
  }
  prepForXml(e) {
    const t = super.prepForXml(e);
    if (this.includeIfEmpty || t && (typeof t[this.rootKey] != "object" || Object.keys(t[this.rootKey]).length)) return t;
  }
};
function wi(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    t && (n = n.filter(function(a) {
      return Object.getOwnPropertyDescriptor(e, a).enumerable;
    })), r.push.apply(r, n);
  }
  return r;
}
function fe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wi(Object(r), !0).forEach(function(n) {
      ne(e, n, r[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : wi(Object(r)).forEach(function(n) {
      Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
    });
  }
  return e;
}
var xe = class extends gn {
  constructor(e) {
    super("_attr"), ne(this, "root", void 0), ne(this, "xmlKeys", void 0), this.root = e;
  }
  prepForXml(e) {
    const t = {};
    return Object.entries(this.root).forEach(([r, n]) => {
      if (n !== void 0) {
        const a = this.xmlKeys && this.xmlKeys[r] || r;
        t[a] = n;
      }
    }), { _attr: t };
  }
}, Ms = class extends gn {
  constructor(e) {
    super("_attr"), ne(this, "root", void 0), this.root = e;
  }
  prepForXml(e) {
    return { _attr: Object.values(this.root).filter(({ value: t }) => t !== void 0).reduce((t, { key: r, value: n }) => fe(fe({}, t), {}, { [r]: n }), {}) };
  }
}, He = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      val: "w:val",
      color: "w:color",
      fill: "w:fill",
      space: "w:space",
      sz: "w:sz",
      type: "w:type",
      rsidR: "w:rsidR",
      rsidRPr: "w:rsidRPr",
      rsidSect: "w:rsidSect",
      w: "w:w",
      h: "w:h",
      top: "w:top",
      right: "w:right",
      bottom: "w:bottom",
      left: "w:left",
      header: "w:header",
      footer: "w:footer",
      gutter: "w:gutter",
      linePitch: "w:linePitch",
      pos: "w:pos"
    });
  }
}, Ua = /* @__PURE__ */ he(((e, t) => {
  var r = typeof Reflect == "object" ? Reflect : null, n = r && typeof r.apply == "function" ? r.apply : function(R, D, k) {
    return Function.prototype.apply.call(R, D, k);
  }, a;
  r && typeof r.ownKeys == "function" ? a = r.ownKeys : Object.getOwnPropertySymbols ? a = function(R) {
    return Object.getOwnPropertyNames(R).concat(Object.getOwnPropertySymbols(R));
  } : a = function(R) {
    return Object.getOwnPropertyNames(R);
  };
  function i(g) {
    console && console.warn && console.warn(g);
  }
  var s = Number.isNaN || function(R) {
    return R !== R;
  };
  function o() {
    o.init.call(this);
  }
  t.exports = o, t.exports.once = C, o.EventEmitter = o, o.prototype._events = void 0, o.prototype._eventsCount = 0, o.prototype._maxListeners = void 0;
  var l = 10;
  function u(g) {
    if (typeof g != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof g);
  }
  Object.defineProperty(o, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return l;
    },
    set: function(g) {
      if (typeof g != "number" || g < 0 || s(g)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + g + ".");
      l = g;
    }
  }), o.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, o.prototype.setMaxListeners = function(R) {
    if (typeof R != "number" || R < 0 || s(R)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + R + ".");
    return this._maxListeners = R, this;
  };
  function h(g) {
    return g._maxListeners === void 0 ? o.defaultMaxListeners : g._maxListeners;
  }
  o.prototype.getMaxListeners = function() {
    return h(this);
  }, o.prototype.emit = function(R) {
    for (var D = [], k = 1; k < arguments.length; k++) D.push(arguments[k]);
    var j = R === "error", Q = this._events;
    if (Q !== void 0) j = j && Q.error === void 0;
    else if (!j) return !1;
    if (j) {
      var L;
      if (D.length > 0 && (L = D[0]), L instanceof Error) throw L;
      var W = /* @__PURE__ */ new Error("Unhandled error." + (L ? " (" + L.message + ")" : ""));
      throw W.context = L, W;
    }
    var A = Q[R];
    if (A === void 0) return !1;
    if (typeof A == "function") n(A, this, D);
    else
      for (var z = A.length, Z = w(A, z), k = 0; k < z; ++k) n(Z[k], this, D);
    return !0;
  };
  function m(g, R, D, k) {
    var j, Q, L;
    if (u(D), Q = g._events, Q === void 0 ? (Q = g._events = /* @__PURE__ */ Object.create(null), g._eventsCount = 0) : (Q.newListener !== void 0 && (g.emit("newListener", R, D.listener ? D.listener : D), Q = g._events), L = Q[R]), L === void 0)
      L = Q[R] = D, ++g._eventsCount;
    else if (typeof L == "function" ? L = Q[R] = k ? [D, L] : [L, D] : k ? L.unshift(D) : L.push(D), j = h(g), j > 0 && L.length > j && !L.warned) {
      L.warned = !0;
      var W = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + L.length + " " + String(R) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      W.name = "MaxListenersExceededWarning", W.emitter = g, W.type = R, W.count = L.length, i(W);
    }
    return g;
  }
  o.prototype.addListener = function(R, D) {
    return m(this, R, D, !1);
  }, o.prototype.on = o.prototype.addListener, o.prototype.prependListener = function(R, D) {
    return m(this, R, D, !0);
  };
  function d() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function p(g, R, D) {
    var k = {
      fired: !1,
      wrapFn: void 0,
      target: g,
      type: R,
      listener: D
    }, j = d.bind(k);
    return j.listener = D, k.wrapFn = j, j;
  }
  o.prototype.once = function(R, D) {
    return u(D), this.on(R, p(this, R, D)), this;
  }, o.prototype.prependOnceListener = function(R, D) {
    return u(D), this.prependListener(R, p(this, R, D)), this;
  }, o.prototype.removeListener = function(R, D) {
    var k, j, Q, L, W;
    if (u(D), j = this._events, j === void 0) return this;
    if (k = j[R], k === void 0) return this;
    if (k === D || k.listener === D) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete j[R], j.removeListener && this.emit("removeListener", R, k.listener || D));
    else if (typeof k != "function") {
      for (Q = -1, L = k.length - 1; L >= 0; L--) if (k[L] === D || k[L].listener === D) {
        W = k[L].listener, Q = L;
        break;
      }
      if (Q < 0) return this;
      Q === 0 ? k.shift() : S(k, Q), k.length === 1 && (j[R] = k[0]), j.removeListener !== void 0 && this.emit("removeListener", R, W || D);
    }
    return this;
  }, o.prototype.off = o.prototype.removeListener, o.prototype.removeAllListeners = function(R) {
    var D, k = this._events, j;
    if (k === void 0) return this;
    if (k.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : k[R] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete k[R]), this;
    if (arguments.length === 0) {
      var Q = Object.keys(k), L;
      for (j = 0; j < Q.length; ++j)
        L = Q[j], L !== "removeListener" && this.removeAllListeners(L);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (D = k[R], typeof D == "function") this.removeListener(R, D);
    else if (D !== void 0) for (j = D.length - 1; j >= 0; j--) this.removeListener(R, D[j]);
    return this;
  };
  function v(g, R, D) {
    var k = g._events;
    if (k === void 0) return [];
    var j = k[R];
    return j === void 0 ? [] : typeof j == "function" ? D ? [j.listener || j] : [j] : D ? T(j) : w(j, j.length);
  }
  o.prototype.listeners = function(R) {
    return v(this, R, !0);
  }, o.prototype.rawListeners = function(R) {
    return v(this, R, !1);
  }, o.listenerCount = function(g, R) {
    return typeof g.listenerCount == "function" ? g.listenerCount(R) : y.call(g, R);
  }, o.prototype.listenerCount = y;
  function y(g) {
    var R = this._events;
    if (R !== void 0) {
      var D = R[g];
      if (typeof D == "function") return 1;
      if (D !== void 0) return D.length;
    }
    return 0;
  }
  o.prototype.eventNames = function() {
    return this._eventsCount > 0 ? a(this._events) : [];
  };
  function w(g, R) {
    for (var D = new Array(R), k = 0; k < R; ++k) D[k] = g[k];
    return D;
  }
  function S(g, R) {
    for (; R + 1 < g.length; R++) g[R] = g[R + 1];
    g.pop();
  }
  function T(g) {
    for (var R = new Array(g.length), D = 0; D < R.length; ++D) R[D] = g[D].listener || g[D];
    return R;
  }
  function C(g, R) {
    return new Promise(function(D, k) {
      function j(L) {
        g.removeListener(R, Q), k(L);
      }
      function Q() {
        typeof g.removeListener == "function" && g.removeListener("error", j), D([].slice.call(arguments));
      }
      b(g, R, Q, { once: !0 }), R !== "error" && I(g, j, { once: !0 });
    });
  }
  function I(g, R, D) {
    typeof g.on == "function" && b(g, "error", R, D);
  }
  function b(g, R, D, k) {
    if (typeof g.on == "function") k.once ? g.once(R, D) : g.on(R, D);
    else if (typeof g.addEventListener == "function") g.addEventListener(R, function j(Q) {
      k.once && g.removeEventListener(R, j), D(Q);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof g);
  }
})), It = /* @__PURE__ */ he(((e, t) => {
  typeof Object.create == "function" ? t.exports = function(n, a) {
    a && (n.super_ = a, n.prototype = Object.create(a.prototype, { constructor: {
      value: n,
      enumerable: !1,
      writable: !0,
      configurable: !0
    } }));
  } : t.exports = function(n, a) {
    if (a) {
      n.super_ = a;
      var i = function() {
      };
      i.prototype = a.prototype, n.prototype = new i(), n.prototype.constructor = n;
    }
  };
})), We, dr = Bs((() => {
  We = globalThis || self;
}));
function _u(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
function ga() {
  throw new Error("setTimeout has not been defined");
}
function ya() {
  throw new Error("clearTimeout has not been defined");
}
function Gs(e) {
  if (it === setTimeout) return setTimeout(e, 0);
  if ((it === ga || !it) && setTimeout)
    return it = setTimeout, setTimeout(e, 0);
  try {
    return it(e, 0);
  } catch {
    try {
      return it.call(null, e, 0);
    } catch {
      return it.call(this, e, 0);
    }
  }
}
function ku(e) {
  if (st === clearTimeout) return clearTimeout(e);
  if ((st === ya || !st) && clearTimeout)
    return st = clearTimeout, clearTimeout(e);
  try {
    return st(e);
  } catch {
    try {
      return st.call(null, e);
    } catch {
      return st.call(this, e);
    }
  }
}
function Au() {
  !jt || !zt || (jt = !1, zt.length ? ut = zt.concat(ut) : Rr = -1, ut.length && Hs());
}
function Hs() {
  if (!jt) {
    var e = Gs(Au);
    jt = !0;
    for (var t = ut.length; t; ) {
      for (zt = ut, ut = []; ++Rr < t; ) zt && zt[Rr].run();
      Rr = -1, t = ut.length;
    }
    zt = null, jt = !1, ku(e);
  }
}
function bi(e, t) {
  this.fun = e, this.array = t;
}
function dt() {
}
var Vn, Ie, it, st, ut, jt, zt, Rr, xi, _e, Nt = Bs((() => {
  Vn = { exports: {} }, Ie = Vn.exports = {}, (function() {
    try {
      typeof setTimeout == "function" ? it = setTimeout : it = ga;
    } catch {
      it = ga;
    }
    try {
      typeof clearTimeout == "function" ? st = clearTimeout : st = ya;
    } catch {
      st = ya;
    }
  })(), ut = [], jt = !1, Rr = -1, Ie.nextTick = function(e) {
    var t = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
    ut.push(new bi(e, t)), ut.length === 1 && !jt && Gs(Hs);
  }, bi.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, Ie.title = "browser", Ie.browser = !0, Ie.env = {}, Ie.argv = [], Ie.version = "", Ie.versions = {}, Ie.on = dt, Ie.addListener = dt, Ie.once = dt, Ie.off = dt, Ie.removeListener = dt, Ie.removeAllListeners = dt, Ie.emit = dt, Ie.prependListener = dt, Ie.prependOnceListener = dt, Ie.listeners = function(e) {
    return [];
  }, Ie.binding = function(e) {
    throw new Error("process.binding is not supported");
  }, Ie.cwd = function() {
    return "/";
  }, Ie.chdir = function(e) {
    throw new Error("process.chdir is not supported");
  }, Ie.umask = function() {
    return 0;
  }, xi = Vn.exports, _e = /* @__PURE__ */ _u(xi);
})), Ws = /* @__PURE__ */ he(((e, t) => {
  t.exports = Ua().EventEmitter;
})), Ru = /* @__PURE__ */ he(((e) => {
  e.byteLength = l, e.toByteArray = h, e.fromByteArray = p;
  for (var t = [], r = [], n = typeof Uint8Array < "u" ? Uint8Array : Array, a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", i = 0, s = a.length; i < s; ++i)
    t[i] = a[i], r[a.charCodeAt(i)] = i;
  r[45] = 62, r[95] = 63;
  function o(v) {
    var y = v.length;
    if (y % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var w = v.indexOf("=");
    w === -1 && (w = y);
    var S = w === y ? 0 : 4 - w % 4;
    return [w, S];
  }
  function l(v) {
    var y = o(v), w = y[0], S = y[1];
    return (w + S) * 3 / 4 - S;
  }
  function u(v, y, w) {
    return (y + w) * 3 / 4 - w;
  }
  function h(v) {
    var y, w = o(v), S = w[0], T = w[1], C = new n(u(v, S, T)), I = 0, b = T > 0 ? S - 4 : S, g;
    for (g = 0; g < b; g += 4)
      y = r[v.charCodeAt(g)] << 18 | r[v.charCodeAt(g + 1)] << 12 | r[v.charCodeAt(g + 2)] << 6 | r[v.charCodeAt(g + 3)], C[I++] = y >> 16 & 255, C[I++] = y >> 8 & 255, C[I++] = y & 255;
    return T === 2 && (y = r[v.charCodeAt(g)] << 2 | r[v.charCodeAt(g + 1)] >> 4, C[I++] = y & 255), T === 1 && (y = r[v.charCodeAt(g)] << 10 | r[v.charCodeAt(g + 1)] << 4 | r[v.charCodeAt(g + 2)] >> 2, C[I++] = y >> 8 & 255, C[I++] = y & 255), C;
  }
  function m(v) {
    return t[v >> 18 & 63] + t[v >> 12 & 63] + t[v >> 6 & 63] + t[v & 63];
  }
  function d(v, y, w) {
    for (var S, T = [], C = y; C < w; C += 3)
      S = (v[C] << 16 & 16711680) + (v[C + 1] << 8 & 65280) + (v[C + 2] & 255), T.push(m(S));
    return T.join("");
  }
  function p(v) {
    for (var y, w = v.length, S = w % 3, T = [], C = 16383, I = 0, b = w - S; I < b; I += C) T.push(d(v, I, I + C > b ? b : I + C));
    return S === 1 ? (y = v[w - 1], T.push(t[y >> 2] + t[y << 4 & 63] + "==")) : S === 2 && (y = (v[w - 2] << 8) + v[w - 1], T.push(t[y >> 10] + t[y >> 4 & 63] + t[y << 2 & 63] + "=")), T.join("");
  }
})), Cu = /* @__PURE__ */ he(((e) => {
  e.read = function(t, r, n, a, i) {
    var s, o, l = i * 8 - a - 1, u = (1 << l) - 1, h = u >> 1, m = -7, d = n ? i - 1 : 0, p = n ? -1 : 1, v = t[r + d];
    for (d += p, s = v & (1 << -m) - 1, v >>= -m, m += l; m > 0; s = s * 256 + t[r + d], d += p, m -= 8) ;
    for (o = s & (1 << -m) - 1, s >>= -m, m += a; m > 0; o = o * 256 + t[r + d], d += p, m -= 8) ;
    if (s === 0) s = 1 - h;
    else {
      if (s === u) return o ? NaN : (v ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, a), s = s - h;
    }
    return (v ? -1 : 1) * o * Math.pow(2, s - a);
  }, e.write = function(t, r, n, a, i, s) {
    var o, l, u, h = s * 8 - i - 1, m = (1 << h) - 1, d = m >> 1, p = i === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, v = a ? 0 : s - 1, y = a ? 1 : -1, w = r < 0 || r === 0 && 1 / r < 0 ? 1 : 0;
    for (r = Math.abs(r), isNaN(r) || r === 1 / 0 ? (l = isNaN(r) ? 1 : 0, o = m) : (o = Math.floor(Math.log(r) / Math.LN2), r * (u = Math.pow(2, -o)) < 1 && (o--, u *= 2), o + d >= 1 ? r += p / u : r += p * Math.pow(2, 1 - d), r * u >= 2 && (o++, u /= 2), o + d >= m ? (l = 0, o = m) : o + d >= 1 ? (l = (r * u - 1) * Math.pow(2, i), o = o + d) : (l = r * Math.pow(2, d - 1) * Math.pow(2, i), o = 0)); i >= 8; t[n + v] = l & 255, v += y, l /= 256, i -= 8) ;
    for (o = o << i | l, h += i; h > 0; t[n + v] = o & 255, v += y, o /= 256, h -= 8) ;
    t[n + v - y] |= w * 128;
  };
})), Cn = /* @__PURE__ */ he(((e) => {
  var t = Ru(), r = Cu(), n = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
  e.Buffer = o, e.SlowBuffer = T, e.INSPECT_MAX_BYTES = 50;
  var a = 2147483647;
  e.kMaxLength = a, o.TYPED_ARRAY_SUPPORT = i(), !o.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function i() {
    try {
      var N = new Uint8Array(1), c = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(c, Uint8Array.prototype), Object.setPrototypeOf(N, c), N.foo() === 42;
    } catch {
      return !1;
    }
  }
  Object.defineProperty(o.prototype, "parent", {
    enumerable: !0,
    get: function() {
      if (o.isBuffer(this))
        return this.buffer;
    }
  }), Object.defineProperty(o.prototype, "offset", {
    enumerable: !0,
    get: function() {
      if (o.isBuffer(this))
        return this.byteOffset;
    }
  });
  function s(N) {
    if (N > a) throw new RangeError('The value "' + N + '" is invalid for option "size"');
    var c = new Uint8Array(N);
    return Object.setPrototypeOf(c, o.prototype), c;
  }
  function o(N, c, f) {
    if (typeof N == "number") {
      if (typeof c == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return m(N);
    }
    return l(N, c, f);
  }
  o.poolSize = 8192;
  function l(N, c, f) {
    if (typeof N == "string") return d(N, c);
    if (ArrayBuffer.isView(N)) return v(N);
    if (N == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof N);
    if (U(N, ArrayBuffer) || N && U(N.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (U(N, SharedArrayBuffer) || N && U(N.buffer, SharedArrayBuffer))) return y(N, c, f);
    if (typeof N == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var _ = N.valueOf && N.valueOf();
    if (_ != null && _ !== N) return o.from(_, c, f);
    var B = w(N);
    if (B) return B;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof N[Symbol.toPrimitive] == "function") return o.from(N[Symbol.toPrimitive]("string"), c, f);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof N);
  }
  o.from = function(N, c, f) {
    return l(N, c, f);
  }, Object.setPrototypeOf(o.prototype, Uint8Array.prototype), Object.setPrototypeOf(o, Uint8Array);
  function u(N) {
    if (typeof N != "number") throw new TypeError('"size" argument must be of type number');
    if (N < 0) throw new RangeError('The value "' + N + '" is invalid for option "size"');
  }
  function h(N, c, f) {
    return u(N), N <= 0 ? s(N) : c !== void 0 ? typeof f == "string" ? s(N).fill(c, f) : s(N).fill(c) : s(N);
  }
  o.alloc = function(N, c, f) {
    return h(N, c, f);
  };
  function m(N) {
    return u(N), s(N < 0 ? 0 : S(N) | 0);
  }
  o.allocUnsafe = function(N) {
    return m(N);
  }, o.allocUnsafeSlow = function(N) {
    return m(N);
  };
  function d(N, c) {
    if ((typeof c != "string" || c === "") && (c = "utf8"), !o.isEncoding(c)) throw new TypeError("Unknown encoding: " + c);
    var f = C(N, c) | 0, _ = s(f), B = _.write(N, c);
    return B !== f && (_ = _.slice(0, B)), _;
  }
  function p(N) {
    for (var c = N.length < 0 ? 0 : S(N.length) | 0, f = s(c), _ = 0; _ < c; _ += 1) f[_] = N[_] & 255;
    return f;
  }
  function v(N) {
    if (U(N, Uint8Array)) {
      var c = new Uint8Array(N);
      return y(c.buffer, c.byteOffset, c.byteLength);
    }
    return p(N);
  }
  function y(N, c, f) {
    if (c < 0 || N.byteLength < c) throw new RangeError('"offset" is outside of buffer bounds');
    if (N.byteLength < c + (f || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var _;
    return c === void 0 && f === void 0 ? _ = new Uint8Array(N) : f === void 0 ? _ = new Uint8Array(N, c) : _ = new Uint8Array(N, c, f), Object.setPrototypeOf(_, o.prototype), _;
  }
  function w(N) {
    if (o.isBuffer(N)) {
      var c = S(N.length) | 0, f = s(c);
      return f.length === 0 || N.copy(f, 0, 0, c), f;
    }
    if (N.length !== void 0)
      return typeof N.length != "number" || x(N.length) ? s(0) : p(N);
    if (N.type === "Buffer" && Array.isArray(N.data)) return p(N.data);
  }
  function S(N) {
    if (N >= a) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + a.toString(16) + " bytes");
    return N | 0;
  }
  function T(N) {
    return +N != N && (N = 0), o.alloc(+N);
  }
  o.isBuffer = function(c) {
    return c != null && c._isBuffer === !0 && c !== o.prototype;
  }, o.compare = function(c, f) {
    if (U(c, Uint8Array) && (c = o.from(c, c.offset, c.byteLength)), U(f, Uint8Array) && (f = o.from(f, f.offset, f.byteLength)), !o.isBuffer(c) || !o.isBuffer(f)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (c === f) return 0;
    for (var _ = c.length, B = f.length, K = 0, H = Math.min(_, B); K < H; ++K) if (c[K] !== f[K]) {
      _ = c[K], B = f[K];
      break;
    }
    return _ < B ? -1 : B < _ ? 1 : 0;
  }, o.isEncoding = function(c) {
    switch (String(c).toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "latin1":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return !0;
      default:
        return !1;
    }
  }, o.concat = function(c, f) {
    if (!Array.isArray(c)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (c.length === 0) return o.alloc(0);
    var _;
    if (f === void 0)
      for (f = 0, _ = 0; _ < c.length; ++_) f += c[_].length;
    var B = o.allocUnsafe(f), K = 0;
    for (_ = 0; _ < c.length; ++_) {
      var H = c[_];
      if (U(H, Uint8Array)) K + H.length > B.length ? o.from(H).copy(B, K) : Uint8Array.prototype.set.call(B, H, K);
      else if (o.isBuffer(H)) H.copy(B, K);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      K += H.length;
    }
    return B;
  };
  function C(N, c) {
    if (o.isBuffer(N)) return N.length;
    if (ArrayBuffer.isView(N) || U(N, ArrayBuffer)) return N.byteLength;
    if (typeof N != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof N);
    var f = N.length, _ = arguments.length > 2 && arguments[2] === !0;
    if (!_ && f === 0) return 0;
    for (var B = !1; ; ) switch (c) {
      case "ascii":
      case "latin1":
      case "binary":
        return f;
      case "utf8":
      case "utf-8":
        return E(N).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return f * 2;
      case "hex":
        return f >>> 1;
      case "base64":
        return ae(N).length;
      default:
        if (B) return _ ? -1 : E(N).length;
        c = ("" + c).toLowerCase(), B = !0;
    }
  }
  o.byteLength = C;
  function I(N, c, f) {
    var _ = !1;
    if ((c === void 0 || c < 0) && (c = 0), c > this.length || ((f === void 0 || f > this.length) && (f = this.length), f <= 0) || (f >>>= 0, c >>>= 0, f <= c)) return "";
    for (N || (N = "utf8"); ; ) switch (N) {
      case "hex":
        return X(this, c, f);
      case "utf8":
      case "utf-8":
        return A(this, c, f);
      case "ascii":
        return q(this, c, f);
      case "latin1":
      case "binary":
        return ie(this, c, f);
      case "base64":
        return W(this, c, f);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return ee(this, c, f);
      default:
        if (_) throw new TypeError("Unknown encoding: " + N);
        N = (N + "").toLowerCase(), _ = !0;
    }
  }
  o.prototype._isBuffer = !0;
  function b(N, c, f) {
    var _ = N[c];
    N[c] = N[f], N[f] = _;
  }
  o.prototype.swap16 = function() {
    var c = this.length;
    if (c % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var f = 0; f < c; f += 2) b(this, f, f + 1);
    return this;
  }, o.prototype.swap32 = function() {
    var c = this.length;
    if (c % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var f = 0; f < c; f += 4)
      b(this, f, f + 3), b(this, f + 1, f + 2);
    return this;
  }, o.prototype.swap64 = function() {
    var c = this.length;
    if (c % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var f = 0; f < c; f += 8)
      b(this, f, f + 7), b(this, f + 1, f + 6), b(this, f + 2, f + 5), b(this, f + 3, f + 4);
    return this;
  }, o.prototype.toString = function() {
    var c = this.length;
    return c === 0 ? "" : arguments.length === 0 ? A(this, 0, c) : I.apply(this, arguments);
  }, o.prototype.toLocaleString = o.prototype.toString, o.prototype.equals = function(c) {
    if (!o.isBuffer(c)) throw new TypeError("Argument must be a Buffer");
    return this === c ? !0 : o.compare(this, c) === 0;
  }, o.prototype.inspect = function() {
    var c = "", f = e.INSPECT_MAX_BYTES;
    return c = this.toString("hex", 0, f).replace(/(.{2})/g, "$1 ").trim(), this.length > f && (c += " ... "), "<Buffer " + c + ">";
  }, n && (o.prototype[n] = o.prototype.inspect), o.prototype.compare = function(c, f, _, B, K) {
    if (U(c, Uint8Array) && (c = o.from(c, c.offset, c.byteLength)), !o.isBuffer(c)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof c);
    if (f === void 0 && (f = 0), _ === void 0 && (_ = c ? c.length : 0), B === void 0 && (B = 0), K === void 0 && (K = this.length), f < 0 || _ > c.length || B < 0 || K > this.length) throw new RangeError("out of range index");
    if (B >= K && f >= _) return 0;
    if (B >= K) return -1;
    if (f >= _) return 1;
    if (f >>>= 0, _ >>>= 0, B >>>= 0, K >>>= 0, this === c) return 0;
    for (var H = K - B, se = _ - f, ue = Math.min(H, se), le = this.slice(B, K), pe = c.slice(f, _), be = 0; be < ue; ++be) if (le[be] !== pe[be]) {
      H = le[be], se = pe[be];
      break;
    }
    return H < se ? -1 : se < H ? 1 : 0;
  };
  function g(N, c, f, _, B) {
    if (N.length === 0) return -1;
    if (typeof f == "string" ? (_ = f, f = 0) : f > 2147483647 ? f = 2147483647 : f < -2147483648 && (f = -2147483648), f = +f, x(f) && (f = B ? 0 : N.length - 1), f < 0 && (f = N.length + f), f >= N.length) {
      if (B) return -1;
      f = N.length - 1;
    } else if (f < 0) if (B) f = 0;
    else return -1;
    if (typeof c == "string" && (c = o.from(c, _)), o.isBuffer(c))
      return c.length === 0 ? -1 : R(N, c, f, _, B);
    if (typeof c == "number")
      return c = c & 255, typeof Uint8Array.prototype.indexOf == "function" ? B ? Uint8Array.prototype.indexOf.call(N, c, f) : Uint8Array.prototype.lastIndexOf.call(N, c, f) : R(N, [c], f, _, B);
    throw new TypeError("val must be string, number or Buffer");
  }
  function R(N, c, f, _, B) {
    var K = 1, H = N.length, se = c.length;
    if (_ !== void 0 && (_ = String(_).toLowerCase(), _ === "ucs2" || _ === "ucs-2" || _ === "utf16le" || _ === "utf-16le")) {
      if (N.length < 2 || c.length < 2) return -1;
      K = 2, H /= 2, se /= 2, f /= 2;
    }
    function ue(Pe, Et) {
      return K === 1 ? Pe[Et] : Pe.readUInt16BE(Et * K);
    }
    var le;
    if (B) {
      var pe = -1;
      for (le = f; le < H; le++) if (ue(N, le) === ue(c, pe === -1 ? 0 : le - pe)) {
        if (pe === -1 && (pe = le), le - pe + 1 === se) return pe * K;
      } else
        pe !== -1 && (le -= le - pe), pe = -1;
    } else
      for (f + se > H && (f = H - se), le = f; le >= 0; le--) {
        for (var be = !0, Se = 0; Se < se; Se++) if (ue(N, le + Se) !== ue(c, Se)) {
          be = !1;
          break;
        }
        if (be) return le;
      }
    return -1;
  }
  o.prototype.includes = function(c, f, _) {
    return this.indexOf(c, f, _) !== -1;
  }, o.prototype.indexOf = function(c, f, _) {
    return g(this, c, f, _, !0);
  }, o.prototype.lastIndexOf = function(c, f, _) {
    return g(this, c, f, _, !1);
  };
  function D(N, c, f, _) {
    f = Number(f) || 0;
    var B = N.length - f;
    _ ? (_ = Number(_), _ > B && (_ = B)) : _ = B;
    var K = c.length;
    _ > K / 2 && (_ = K / 2);
    for (var H = 0; H < _; ++H) {
      var se = parseInt(c.substr(H * 2, 2), 16);
      if (x(se)) return H;
      N[f + H] = se;
    }
    return H;
  }
  function k(N, c, f, _) {
    return P(E(c, N.length - f), N, f, _);
  }
  function j(N, c, f, _) {
    return P(G(c), N, f, _);
  }
  function Q(N, c, f, _) {
    return P(ae(c), N, f, _);
  }
  function L(N, c, f, _) {
    return P(M(c, N.length - f), N, f, _);
  }
  o.prototype.write = function(c, f, _, B) {
    if (f === void 0)
      B = "utf8", _ = this.length, f = 0;
    else if (_ === void 0 && typeof f == "string")
      B = f, _ = this.length, f = 0;
    else if (isFinite(f))
      f = f >>> 0, isFinite(_) ? (_ = _ >>> 0, B === void 0 && (B = "utf8")) : (B = _, _ = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var K = this.length - f;
    if ((_ === void 0 || _ > K) && (_ = K), c.length > 0 && (_ < 0 || f < 0) || f > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    B || (B = "utf8");
    for (var H = !1; ; ) switch (B) {
      case "hex":
        return D(this, c, f, _);
      case "utf8":
      case "utf-8":
        return k(this, c, f, _);
      case "ascii":
      case "latin1":
      case "binary":
        return j(this, c, f, _);
      case "base64":
        return Q(this, c, f, _);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return L(this, c, f, _);
      default:
        if (H) throw new TypeError("Unknown encoding: " + B);
        B = ("" + B).toLowerCase(), H = !0;
    }
  }, o.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function W(N, c, f) {
    return c === 0 && f === N.length ? t.fromByteArray(N) : t.fromByteArray(N.slice(c, f));
  }
  function A(N, c, f) {
    f = Math.min(N.length, f);
    for (var _ = [], B = c; B < f; ) {
      var K = N[B], H = null, se = K > 239 ? 4 : K > 223 ? 3 : K > 191 ? 2 : 1;
      if (B + se <= f) {
        var ue, le, pe, be;
        switch (se) {
          case 1:
            K < 128 && (H = K);
            break;
          case 2:
            ue = N[B + 1], (ue & 192) === 128 && (be = (K & 31) << 6 | ue & 63, be > 127 && (H = be));
            break;
          case 3:
            ue = N[B + 1], le = N[B + 2], (ue & 192) === 128 && (le & 192) === 128 && (be = (K & 15) << 12 | (ue & 63) << 6 | le & 63, be > 2047 && (be < 55296 || be > 57343) && (H = be));
            break;
          case 4:
            ue = N[B + 1], le = N[B + 2], pe = N[B + 3], (ue & 192) === 128 && (le & 192) === 128 && (pe & 192) === 128 && (be = (K & 15) << 18 | (ue & 63) << 12 | (le & 63) << 6 | pe & 63, be > 65535 && be < 1114112 && (H = be));
        }
      }
      H === null ? (H = 65533, se = 1) : H > 65535 && (H -= 65536, _.push(H >>> 10 & 1023 | 55296), H = 56320 | H & 1023), _.push(H), B += se;
    }
    return Z(_);
  }
  var z = 4096;
  function Z(N) {
    var c = N.length;
    if (c <= z) return String.fromCharCode.apply(String, N);
    for (var f = "", _ = 0; _ < c; ) f += String.fromCharCode.apply(String, N.slice(_, _ += z));
    return f;
  }
  function q(N, c, f) {
    var _ = "";
    f = Math.min(N.length, f);
    for (var B = c; B < f; ++B) _ += String.fromCharCode(N[B] & 127);
    return _;
  }
  function ie(N, c, f) {
    var _ = "";
    f = Math.min(N.length, f);
    for (var B = c; B < f; ++B) _ += String.fromCharCode(N[B]);
    return _;
  }
  function X(N, c, f) {
    var _ = N.length;
    (!c || c < 0) && (c = 0), (!f || f < 0 || f > _) && (f = _);
    for (var B = "", K = c; K < f; ++K) B += $[N[K]];
    return B;
  }
  function ee(N, c, f) {
    for (var _ = N.slice(c, f), B = "", K = 0; K < _.length - 1; K += 2) B += String.fromCharCode(_[K] + _[K + 1] * 256);
    return B;
  }
  o.prototype.slice = function(c, f) {
    var _ = this.length;
    c = ~~c, f = f === void 0 ? _ : ~~f, c < 0 ? (c += _, c < 0 && (c = 0)) : c > _ && (c = _), f < 0 ? (f += _, f < 0 && (f = 0)) : f > _ && (f = _), f < c && (f = c);
    var B = this.subarray(c, f);
    return Object.setPrototypeOf(B, o.prototype), B;
  };
  function V(N, c, f) {
    if (N % 1 !== 0 || N < 0) throw new RangeError("offset is not uint");
    if (N + c > f) throw new RangeError("Trying to access beyond buffer length");
  }
  o.prototype.readUintLE = o.prototype.readUIntLE = function(c, f, _) {
    c = c >>> 0, f = f >>> 0, _ || V(c, f, this.length);
    for (var B = this[c], K = 1, H = 0; ++H < f && (K *= 256); ) B += this[c + H] * K;
    return B;
  }, o.prototype.readUintBE = o.prototype.readUIntBE = function(c, f, _) {
    c = c >>> 0, f = f >>> 0, _ || V(c, f, this.length);
    for (var B = this[c + --f], K = 1; f > 0 && (K *= 256); ) B += this[c + --f] * K;
    return B;
  }, o.prototype.readUint8 = o.prototype.readUInt8 = function(c, f) {
    return c = c >>> 0, f || V(c, 1, this.length), this[c];
  }, o.prototype.readUint16LE = o.prototype.readUInt16LE = function(c, f) {
    return c = c >>> 0, f || V(c, 2, this.length), this[c] | this[c + 1] << 8;
  }, o.prototype.readUint16BE = o.prototype.readUInt16BE = function(c, f) {
    return c = c >>> 0, f || V(c, 2, this.length), this[c] << 8 | this[c + 1];
  }, o.prototype.readUint32LE = o.prototype.readUInt32LE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), (this[c] | this[c + 1] << 8 | this[c + 2] << 16) + this[c + 3] * 16777216;
  }, o.prototype.readUint32BE = o.prototype.readUInt32BE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), this[c] * 16777216 + (this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3]);
  }, o.prototype.readIntLE = function(c, f, _) {
    c = c >>> 0, f = f >>> 0, _ || V(c, f, this.length);
    for (var B = this[c], K = 1, H = 0; ++H < f && (K *= 256); ) B += this[c + H] * K;
    return K *= 128, B >= K && (B -= Math.pow(2, 8 * f)), B;
  }, o.prototype.readIntBE = function(c, f, _) {
    c = c >>> 0, f = f >>> 0, _ || V(c, f, this.length);
    for (var B = f, K = 1, H = this[c + --B]; B > 0 && (K *= 256); ) H += this[c + --B] * K;
    return K *= 128, H >= K && (H -= Math.pow(2, 8 * f)), H;
  }, o.prototype.readInt8 = function(c, f) {
    return c = c >>> 0, f || V(c, 1, this.length), this[c] & 128 ? (255 - this[c] + 1) * -1 : this[c];
  }, o.prototype.readInt16LE = function(c, f) {
    c = c >>> 0, f || V(c, 2, this.length);
    var _ = this[c] | this[c + 1] << 8;
    return _ & 32768 ? _ | 4294901760 : _;
  }, o.prototype.readInt16BE = function(c, f) {
    c = c >>> 0, f || V(c, 2, this.length);
    var _ = this[c + 1] | this[c] << 8;
    return _ & 32768 ? _ | 4294901760 : _;
  }, o.prototype.readInt32LE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), this[c] | this[c + 1] << 8 | this[c + 2] << 16 | this[c + 3] << 24;
  }, o.prototype.readInt32BE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), this[c] << 24 | this[c + 1] << 16 | this[c + 2] << 8 | this[c + 3];
  }, o.prototype.readFloatLE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), r.read(this, c, !0, 23, 4);
  }, o.prototype.readFloatBE = function(c, f) {
    return c = c >>> 0, f || V(c, 4, this.length), r.read(this, c, !1, 23, 4);
  }, o.prototype.readDoubleLE = function(c, f) {
    return c = c >>> 0, f || V(c, 8, this.length), r.read(this, c, !0, 52, 8);
  }, o.prototype.readDoubleBE = function(c, f) {
    return c = c >>> 0, f || V(c, 8, this.length), r.read(this, c, !1, 52, 8);
  };
  function F(N, c, f, _, B, K) {
    if (!o.isBuffer(N)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (c > B || c < K) throw new RangeError('"value" argument is out of bounds');
    if (f + _ > N.length) throw new RangeError("Index out of range");
  }
  o.prototype.writeUintLE = o.prototype.writeUIntLE = function(c, f, _, B) {
    if (c = +c, f = f >>> 0, _ = _ >>> 0, !B) {
      var K = Math.pow(2, 8 * _) - 1;
      F(this, c, f, _, K, 0);
    }
    var H = 1, se = 0;
    for (this[f] = c & 255; ++se < _ && (H *= 256); ) this[f + se] = c / H & 255;
    return f + _;
  }, o.prototype.writeUintBE = o.prototype.writeUIntBE = function(c, f, _, B) {
    if (c = +c, f = f >>> 0, _ = _ >>> 0, !B) {
      var K = Math.pow(2, 8 * _) - 1;
      F(this, c, f, _, K, 0);
    }
    var H = _ - 1, se = 1;
    for (this[f + H] = c & 255; --H >= 0 && (se *= 256); ) this[f + H] = c / se & 255;
    return f + _;
  }, o.prototype.writeUint8 = o.prototype.writeUInt8 = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 1, 255, 0), this[f] = c & 255, f + 1;
  }, o.prototype.writeUint16LE = o.prototype.writeUInt16LE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 2, 65535, 0), this[f] = c & 255, this[f + 1] = c >>> 8, f + 2;
  }, o.prototype.writeUint16BE = o.prototype.writeUInt16BE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 2, 65535, 0), this[f] = c >>> 8, this[f + 1] = c & 255, f + 2;
  }, o.prototype.writeUint32LE = o.prototype.writeUInt32LE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 4, 4294967295, 0), this[f + 3] = c >>> 24, this[f + 2] = c >>> 16, this[f + 1] = c >>> 8, this[f] = c & 255, f + 4;
  }, o.prototype.writeUint32BE = o.prototype.writeUInt32BE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 4, 4294967295, 0), this[f] = c >>> 24, this[f + 1] = c >>> 16, this[f + 2] = c >>> 8, this[f + 3] = c & 255, f + 4;
  }, o.prototype.writeIntLE = function(c, f, _, B) {
    if (c = +c, f = f >>> 0, !B) {
      var K = Math.pow(2, 8 * _ - 1);
      F(this, c, f, _, K - 1, -K);
    }
    var H = 0, se = 1, ue = 0;
    for (this[f] = c & 255; ++H < _ && (se *= 256); )
      c < 0 && ue === 0 && this[f + H - 1] !== 0 && (ue = 1), this[f + H] = (c / se >> 0) - ue & 255;
    return f + _;
  }, o.prototype.writeIntBE = function(c, f, _, B) {
    if (c = +c, f = f >>> 0, !B) {
      var K = Math.pow(2, 8 * _ - 1);
      F(this, c, f, _, K - 1, -K);
    }
    var H = _ - 1, se = 1, ue = 0;
    for (this[f + H] = c & 255; --H >= 0 && (se *= 256); )
      c < 0 && ue === 0 && this[f + H + 1] !== 0 && (ue = 1), this[f + H] = (c / se >> 0) - ue & 255;
    return f + _;
  }, o.prototype.writeInt8 = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 1, 127, -128), c < 0 && (c = 255 + c + 1), this[f] = c & 255, f + 1;
  }, o.prototype.writeInt16LE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 2, 32767, -32768), this[f] = c & 255, this[f + 1] = c >>> 8, f + 2;
  }, o.prototype.writeInt16BE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 2, 32767, -32768), this[f] = c >>> 8, this[f + 1] = c & 255, f + 2;
  }, o.prototype.writeInt32LE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 4, 2147483647, -2147483648), this[f] = c & 255, this[f + 1] = c >>> 8, this[f + 2] = c >>> 16, this[f + 3] = c >>> 24, f + 4;
  }, o.prototype.writeInt32BE = function(c, f, _) {
    return c = +c, f = f >>> 0, _ || F(this, c, f, 4, 2147483647, -2147483648), c < 0 && (c = 4294967295 + c + 1), this[f] = c >>> 24, this[f + 1] = c >>> 16, this[f + 2] = c >>> 8, this[f + 3] = c & 255, f + 4;
  };
  function Y(N, c, f, _, B, K) {
    if (f + _ > N.length) throw new RangeError("Index out of range");
    if (f < 0) throw new RangeError("Index out of range");
  }
  function J(N, c, f, _, B) {
    return c = +c, f = f >>> 0, B || Y(N, c, f, 4, 34028234663852886e22, -34028234663852886e22), r.write(N, c, f, _, 23, 4), f + 4;
  }
  o.prototype.writeFloatLE = function(c, f, _) {
    return J(this, c, f, !0, _);
  }, o.prototype.writeFloatBE = function(c, f, _) {
    return J(this, c, f, !1, _);
  };
  function re(N, c, f, _, B) {
    return c = +c, f = f >>> 0, B || Y(N, c, f, 8, 17976931348623157e292, -17976931348623157e292), r.write(N, c, f, _, 52, 8), f + 8;
  }
  o.prototype.writeDoubleLE = function(c, f, _) {
    return re(this, c, f, !0, _);
  }, o.prototype.writeDoubleBE = function(c, f, _) {
    return re(this, c, f, !1, _);
  }, o.prototype.copy = function(c, f, _, B) {
    if (!o.isBuffer(c)) throw new TypeError("argument should be a Buffer");
    if (_ || (_ = 0), !B && B !== 0 && (B = this.length), f >= c.length && (f = c.length), f || (f = 0), B > 0 && B < _ && (B = _), B === _ || c.length === 0 || this.length === 0) return 0;
    if (f < 0) throw new RangeError("targetStart out of bounds");
    if (_ < 0 || _ >= this.length) throw new RangeError("Index out of range");
    if (B < 0) throw new RangeError("sourceEnd out of bounds");
    B > this.length && (B = this.length), c.length - f < B - _ && (B = c.length - f + _);
    var K = B - _;
    return this === c && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(f, _, B) : Uint8Array.prototype.set.call(c, this.subarray(_, B), f), K;
  }, o.prototype.fill = function(c, f, _, B) {
    if (typeof c == "string") {
      if (typeof f == "string" ? (B = f, f = 0, _ = this.length) : typeof _ == "string" && (B = _, _ = this.length), B !== void 0 && typeof B != "string") throw new TypeError("encoding must be a string");
      if (typeof B == "string" && !o.isEncoding(B)) throw new TypeError("Unknown encoding: " + B);
      if (c.length === 1) {
        var K = c.charCodeAt(0);
        (B === "utf8" && K < 128 || B === "latin1") && (c = K);
      }
    } else typeof c == "number" ? c = c & 255 : typeof c == "boolean" && (c = Number(c));
    if (f < 0 || this.length < f || this.length < _) throw new RangeError("Out of range index");
    if (_ <= f) return this;
    f = f >>> 0, _ = _ === void 0 ? this.length : _ >>> 0, c || (c = 0);
    var H;
    if (typeof c == "number") for (H = f; H < _; ++H) this[H] = c;
    else {
      var se = o.isBuffer(c) ? c : o.from(c, B), ue = se.length;
      if (ue === 0) throw new TypeError('The value "' + c + '" is invalid for argument "value"');
      for (H = 0; H < _ - f; ++H) this[H + f] = se[H % ue];
    }
    return this;
  };
  var ve = /[^+/0-9A-Za-z-_]/g;
  function O(N) {
    if (N = N.split("=")[0], N = N.trim().replace(ve, ""), N.length < 2) return "";
    for (; N.length % 4 !== 0; ) N = N + "=";
    return N;
  }
  function E(N, c) {
    c = c || 1 / 0;
    for (var f, _ = N.length, B = null, K = [], H = 0; H < _; ++H) {
      if (f = N.charCodeAt(H), f > 55295 && f < 57344) {
        if (!B) {
          if (f > 56319) {
            (c -= 3) > -1 && K.push(239, 191, 189);
            continue;
          } else if (H + 1 === _) {
            (c -= 3) > -1 && K.push(239, 191, 189);
            continue;
          }
          B = f;
          continue;
        }
        if (f < 56320) {
          (c -= 3) > -1 && K.push(239, 191, 189), B = f;
          continue;
        }
        f = (B - 55296 << 10 | f - 56320) + 65536;
      } else B && (c -= 3) > -1 && K.push(239, 191, 189);
      if (B = null, f < 128) {
        if ((c -= 1) < 0) break;
        K.push(f);
      } else if (f < 2048) {
        if ((c -= 2) < 0) break;
        K.push(f >> 6 | 192, f & 63 | 128);
      } else if (f < 65536) {
        if ((c -= 3) < 0) break;
        K.push(f >> 12 | 224, f >> 6 & 63 | 128, f & 63 | 128);
      } else if (f < 1114112) {
        if ((c -= 4) < 0) break;
        K.push(f >> 18 | 240, f >> 12 & 63 | 128, f >> 6 & 63 | 128, f & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return K;
  }
  function G(N) {
    for (var c = [], f = 0; f < N.length; ++f) c.push(N.charCodeAt(f) & 255);
    return c;
  }
  function M(N, c) {
    for (var f, _, B, K = [], H = 0; H < N.length && !((c -= 2) < 0); ++H)
      f = N.charCodeAt(H), _ = f >> 8, B = f % 256, K.push(B), K.push(_);
    return K;
  }
  function ae(N) {
    return t.toByteArray(O(N));
  }
  function P(N, c, f, _) {
    for (var B = 0; B < _ && !(B + f >= c.length || B >= N.length); ++B)
      c[B + f] = N[B];
    return B;
  }
  function U(N, c) {
    return N instanceof c || N != null && N.constructor != null && N.constructor.name != null && N.constructor.name === c.name;
  }
  function x(N) {
    return N !== N;
  }
  var $ = (function() {
    for (var N = "0123456789abcdef", c = new Array(256), f = 0; f < 16; ++f)
      for (var _ = f * 16, B = 0; B < 16; ++B) c[_ + B] = N[f] + N[B];
    return c;
  })();
})), zs = /* @__PURE__ */ he(((e, t) => {
  t.exports = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
    if (typeof Symbol.iterator == "symbol") return !0;
    var n = {}, a = /* @__PURE__ */ Symbol("test"), i = Object(a);
    if (typeof a == "string" || Object.prototype.toString.call(a) !== "[object Symbol]" || Object.prototype.toString.call(i) !== "[object Symbol]") return !1;
    var s = 42;
    n[a] = s;
    for (var o in n) return !1;
    if (typeof Object.keys == "function" && Object.keys(n).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(n).length !== 0) return !1;
    var l = Object.getOwnPropertySymbols(n);
    if (l.length !== 1 || l[0] !== a || !Object.prototype.propertyIsEnumerable.call(n, a)) return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var u = Object.getOwnPropertyDescriptor(n, a);
      if (u.value !== s || u.enumerable !== !0) return !1;
    }
    return !0;
  };
})), Ba = /* @__PURE__ */ he(((e, t) => {
  var r = zs();
  t.exports = function() {
    return r() && !!Symbol.toStringTag;
  };
})), js = /* @__PURE__ */ he(((e, t) => {
  t.exports = Object;
})), Ou = /* @__PURE__ */ he(((e, t) => {
  t.exports = Error;
})), Iu = /* @__PURE__ */ he(((e, t) => {
  t.exports = EvalError;
})), Nu = /* @__PURE__ */ he(((e, t) => {
  t.exports = RangeError;
})), Lu = /* @__PURE__ */ he(((e, t) => {
  t.exports = ReferenceError;
})), Vs = /* @__PURE__ */ he(((e, t) => {
  t.exports = SyntaxError;
})), On = /* @__PURE__ */ he(((e, t) => {
  t.exports = TypeError;
})), Du = /* @__PURE__ */ he(((e, t) => {
  t.exports = URIError;
})), Fu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.abs;
})), Pu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.floor;
})), Uu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.max;
})), Bu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.min;
})), Mu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.pow;
})), Gu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Math.round;
})), Hu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Number.isNaN || function(n) {
    return n !== n;
  };
})), Wu = /* @__PURE__ */ he(((e, t) => {
  var r = Hu();
  t.exports = function(a) {
    return r(a) || a === 0 ? a : a < 0 ? -1 : 1;
  };
})), zu = /* @__PURE__ */ he(((e, t) => {
  t.exports = Object.getOwnPropertyDescriptor;
})), Br = /* @__PURE__ */ he(((e, t) => {
  var r = zu();
  if (r) try {
    r([], "length");
  } catch {
    r = null;
  }
  t.exports = r;
})), In = /* @__PURE__ */ he(((e, t) => {
  var r = Object.defineProperty || !1;
  if (r) try {
    r({}, "a", { value: 1 });
  } catch {
    r = !1;
  }
  t.exports = r;
})), ju = /* @__PURE__ */ he(((e, t) => {
  var r = typeof Symbol < "u" && Symbol, n = zs();
  t.exports = function() {
    return typeof r != "function" || typeof Symbol != "function" || typeof r("foo") != "symbol" || typeof /* @__PURE__ */ Symbol("bar") != "symbol" ? !1 : n();
  };
})), qs = /* @__PURE__ */ he(((e, t) => {
  t.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), Ks = /* @__PURE__ */ he(((e, t) => {
  t.exports = js().getPrototypeOf || null;
})), Vu = /* @__PURE__ */ he(((e, t) => {
  var r = "Function.prototype.bind called on incompatible ", n = Object.prototype.toString, a = Math.max, i = "[object Function]", s = function(h, m) {
    for (var d = [], p = 0; p < h.length; p += 1) d[p] = h[p];
    for (var v = 0; v < m.length; v += 1) d[v + h.length] = m[v];
    return d;
  }, o = function(h, m) {
    for (var d = [], p = m || 0, v = 0; p < h.length; p += 1, v += 1) d[v] = h[p];
    return d;
  }, l = function(u, h) {
    for (var m = "", d = 0; d < u.length; d += 1)
      m += u[d], d + 1 < u.length && (m += h);
    return m;
  };
  t.exports = function(h) {
    var m = this;
    if (typeof m != "function" || n.apply(m) !== i) throw new TypeError(r + m);
    for (var d = o(arguments, 1), p, v = function() {
      if (this instanceof p) {
        var C = m.apply(this, s(d, arguments));
        return Object(C) === C ? C : this;
      }
      return m.apply(h, s(d, arguments));
    }, y = a(0, m.length - d.length), w = [], S = 0; S < y; S++) w[S] = "$" + S;
    if (p = Function("binder", "return function (" + l(w, ",") + "){ return binder.apply(this,arguments); }")(v), m.prototype) {
      var T = function() {
      };
      T.prototype = m.prototype, p.prototype = new T(), T.prototype = null;
    }
    return p;
  };
})), Mr = /* @__PURE__ */ he(((e, t) => {
  var r = Vu();
  t.exports = Function.prototype.bind || r;
})), Ma = /* @__PURE__ */ he(((e, t) => {
  t.exports = Function.prototype.call;
})), Ga = /* @__PURE__ */ he(((e, t) => {
  t.exports = Function.prototype.apply;
})), qu = /* @__PURE__ */ he(((e, t) => {
  t.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), $s = /* @__PURE__ */ he(((e, t) => {
  var r = Mr(), n = Ga(), a = Ma();
  t.exports = qu() || r.call(a, n);
})), Ha = /* @__PURE__ */ he(((e, t) => {
  var r = Mr(), n = On(), a = Ma(), i = $s();
  t.exports = function(o) {
    if (o.length < 1 || typeof o[0] != "function") throw new n("a function is required");
    return i(r, a, o);
  };
})), Ku = /* @__PURE__ */ he(((e, t) => {
  var r = Ha(), n = Br(), a;
  try {
    a = [].__proto__ === Array.prototype;
  } catch (l) {
    if (!l || typeof l != "object" || !("code" in l) || l.code !== "ERR_PROTO_ACCESS") throw l;
  }
  var i = !!a && n && n(Object.prototype, "__proto__"), s = Object, o = s.getPrototypeOf;
  t.exports = i && typeof i.get == "function" ? r([i.get]) : typeof o == "function" ? function(u) {
    return o(u == null ? u : s(u));
  } : !1;
})), Xs = /* @__PURE__ */ he(((e, t) => {
  var r = qs(), n = Ks(), a = Ku();
  t.exports = r ? function(s) {
    return r(s);
  } : n ? function(s) {
    if (!s || typeof s != "object" && typeof s != "function") throw new TypeError("getProto: not an object");
    return n(s);
  } : a ? function(s) {
    return a(s);
  } : null;
})), $u = /* @__PURE__ */ he(((e, t) => {
  var r = Function.prototype.call, n = Object.prototype.hasOwnProperty;
  t.exports = Mr().call(r, n);
})), Ys = /* @__PURE__ */ he(((e, t) => {
  var r, n = js(), a = Ou(), i = Iu(), s = Nu(), o = Lu(), l = Vs(), u = On(), h = Du(), m = Fu(), d = Pu(), p = Uu(), v = Bu(), y = Mu(), w = Gu(), S = Wu(), T = Function, C = function(M) {
    try {
      return T('"use strict"; return (' + M + ").constructor;")();
    } catch {
    }
  }, I = Br(), b = In(), g = function() {
    throw new u();
  }, R = I ? (function() {
    try {
      return arguments.callee, g;
    } catch {
      try {
        return I(arguments, "callee").get;
      } catch {
        return g;
      }
    }
  })() : g, D = ju()(), k = Xs(), j = Ks(), Q = qs(), L = Ga(), W = Ma(), A = {}, z = typeof Uint8Array > "u" || !k ? r : k(Uint8Array), Z = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? r : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? r : ArrayBuffer,
    "%ArrayIteratorPrototype%": D && k ? k([][Symbol.iterator]()) : r,
    "%AsyncFromSyncIteratorPrototype%": r,
    "%AsyncFunction%": A,
    "%AsyncGenerator%": A,
    "%AsyncGeneratorFunction%": A,
    "%AsyncIteratorPrototype%": A,
    "%Atomics%": typeof Atomics > "u" ? r : Atomics,
    "%BigInt%": typeof BigInt > "u" ? r : BigInt,
    "%BigInt64Array%": typeof BigInt64Array > "u" ? r : BigInt64Array,
    "%BigUint64Array%": typeof BigUint64Array > "u" ? r : BigUint64Array,
    "%Boolean%": Boolean,
    "%DataView%": typeof DataView > "u" ? r : DataView,
    "%Date%": Date,
    "%decodeURI%": decodeURI,
    "%decodeURIComponent%": decodeURIComponent,
    "%encodeURI%": encodeURI,
    "%encodeURIComponent%": encodeURIComponent,
    "%Error%": a,
    "%eval%": eval,
    "%EvalError%": i,
    "%Float16Array%": typeof Float16Array > "u" ? r : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? r : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? r : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? r : FinalizationRegistry,
    "%Function%": T,
    "%GeneratorFunction%": A,
    "%Int8Array%": typeof Int8Array > "u" ? r : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? r : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? r : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": D && k ? k(k([][Symbol.iterator]())) : r,
    "%JSON%": typeof JSON == "object" ? JSON : r,
    "%Map%": typeof Map > "u" ? r : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !D || !k ? r : k((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": n,
    "%Object.getOwnPropertyDescriptor%": I,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? r : Promise,
    "%Proxy%": typeof Proxy > "u" ? r : Proxy,
    "%RangeError%": s,
    "%ReferenceError%": o,
    "%Reflect%": typeof Reflect > "u" ? r : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? r : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !D || !k ? r : k((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? r : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": D && k ? k(""[Symbol.iterator]()) : r,
    "%Symbol%": D ? Symbol : r,
    "%SyntaxError%": l,
    "%ThrowTypeError%": R,
    "%TypedArray%": z,
    "%TypeError%": u,
    "%Uint8Array%": typeof Uint8Array > "u" ? r : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? r : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? r : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? r : Uint32Array,
    "%URIError%": h,
    "%WeakMap%": typeof WeakMap > "u" ? r : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? r : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? r : WeakSet,
    "%Function.prototype.call%": W,
    "%Function.prototype.apply%": L,
    "%Object.defineProperty%": b,
    "%Object.getPrototypeOf%": j,
    "%Math.abs%": m,
    "%Math.floor%": d,
    "%Math.max%": p,
    "%Math.min%": v,
    "%Math.pow%": y,
    "%Math.round%": w,
    "%Math.sign%": S,
    "%Reflect.getPrototypeOf%": Q
  };
  if (k) try {
    null.error;
  } catch (M) {
    Z["%Error.prototype%"] = k(k(M));
  }
  var q = function M(ae) {
    var P;
    if (ae === "%AsyncFunction%") P = C("async function () {}");
    else if (ae === "%GeneratorFunction%") P = C("function* () {}");
    else if (ae === "%AsyncGeneratorFunction%") P = C("async function* () {}");
    else if (ae === "%AsyncGenerator%") {
      var U = M("%AsyncGeneratorFunction%");
      U && (P = U.prototype);
    } else if (ae === "%AsyncIteratorPrototype%") {
      var x = M("%AsyncGenerator%");
      x && k && (P = k(x.prototype));
    }
    return Z[ae] = P, P;
  }, ie = {
    __proto__: null,
    "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
    "%ArrayPrototype%": ["Array", "prototype"],
    "%ArrayProto_entries%": [
      "Array",
      "prototype",
      "entries"
    ],
    "%ArrayProto_forEach%": [
      "Array",
      "prototype",
      "forEach"
    ],
    "%ArrayProto_keys%": [
      "Array",
      "prototype",
      "keys"
    ],
    "%ArrayProto_values%": [
      "Array",
      "prototype",
      "values"
    ],
    "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
    "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
    "%AsyncGeneratorPrototype%": [
      "AsyncGeneratorFunction",
      "prototype",
      "prototype"
    ],
    "%BooleanPrototype%": ["Boolean", "prototype"],
    "%DataViewPrototype%": ["DataView", "prototype"],
    "%DatePrototype%": ["Date", "prototype"],
    "%ErrorPrototype%": ["Error", "prototype"],
    "%EvalErrorPrototype%": ["EvalError", "prototype"],
    "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
    "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
    "%FunctionPrototype%": ["Function", "prototype"],
    "%Generator%": ["GeneratorFunction", "prototype"],
    "%GeneratorPrototype%": [
      "GeneratorFunction",
      "prototype",
      "prototype"
    ],
    "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
    "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
    "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
    "%JSONParse%": ["JSON", "parse"],
    "%JSONStringify%": ["JSON", "stringify"],
    "%MapPrototype%": ["Map", "prototype"],
    "%NumberPrototype%": ["Number", "prototype"],
    "%ObjectPrototype%": ["Object", "prototype"],
    "%ObjProto_toString%": [
      "Object",
      "prototype",
      "toString"
    ],
    "%ObjProto_valueOf%": [
      "Object",
      "prototype",
      "valueOf"
    ],
    "%PromisePrototype%": ["Promise", "prototype"],
    "%PromiseProto_then%": [
      "Promise",
      "prototype",
      "then"
    ],
    "%Promise_all%": ["Promise", "all"],
    "%Promise_reject%": ["Promise", "reject"],
    "%Promise_resolve%": ["Promise", "resolve"],
    "%RangeErrorPrototype%": ["RangeError", "prototype"],
    "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
    "%RegExpPrototype%": ["RegExp", "prototype"],
    "%SetPrototype%": ["Set", "prototype"],
    "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
    "%StringPrototype%": ["String", "prototype"],
    "%SymbolPrototype%": ["Symbol", "prototype"],
    "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
    "%TypedArrayPrototype%": ["TypedArray", "prototype"],
    "%TypeErrorPrototype%": ["TypeError", "prototype"],
    "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
    "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
    "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
    "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
    "%URIErrorPrototype%": ["URIError", "prototype"],
    "%WeakMapPrototype%": ["WeakMap", "prototype"],
    "%WeakSetPrototype%": ["WeakSet", "prototype"]
  }, X = Mr(), ee = $u(), V = X.call(W, Array.prototype.concat), F = X.call(L, Array.prototype.splice), Y = X.call(W, String.prototype.replace), J = X.call(W, String.prototype.slice), re = X.call(W, RegExp.prototype.exec), ve = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, O = /\\(\\)?/g, E = function(ae) {
    var P = J(ae, 0, 1), U = J(ae, -1);
    if (P === "%" && U !== "%") throw new l("invalid intrinsic syntax, expected closing `%`");
    if (U === "%" && P !== "%") throw new l("invalid intrinsic syntax, expected opening `%`");
    var x = [];
    return Y(ae, ve, function($, N, c, f) {
      x[x.length] = c ? Y(f, O, "$1") : N || $;
    }), x;
  }, G = function(ae, P) {
    var U = ae, x;
    if (ee(ie, U) && (x = ie[U], U = "%" + x[0] + "%"), ee(Z, U)) {
      var $ = Z[U];
      if ($ === A && ($ = q(U)), typeof $ > "u" && !P) throw new u("intrinsic " + ae + " exists, but is not available. Please file an issue!");
      return {
        alias: x,
        name: U,
        value: $
      };
    }
    throw new l("intrinsic " + ae + " does not exist!");
  };
  t.exports = function(ae, P) {
    if (typeof ae != "string" || ae.length === 0) throw new u("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof P != "boolean") throw new u('"allowMissing" argument must be a boolean');
    if (re(/^%?[^%]*%?$/, ae) === null) throw new l("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var U = E(ae), x = U.length > 0 ? U[0] : "", $ = G("%" + x + "%", P), N = $.name, c = $.value, f = !1, _ = $.alias;
    _ && (x = _[0], F(U, V([0, 1], _)));
    for (var B = 1, K = !0; B < U.length; B += 1) {
      var H = U[B], se = J(H, 0, 1), ue = J(H, -1);
      if ((se === '"' || se === "'" || se === "`" || ue === '"' || ue === "'" || ue === "`") && se !== ue) throw new l("property names with quotes must have matching quotes");
      if ((H === "constructor" || !K) && (f = !0), x += "." + H, N = "%" + x + "%", ee(Z, N)) c = Z[N];
      else if (c != null) {
        if (!(H in c)) {
          if (!P) throw new u("base intrinsic for " + ae + " exists, but the property is not available.");
          return;
        }
        if (I && B + 1 >= U.length) {
          var le = I(c, H);
          K = !!le, K && "get" in le && !("originalValue" in le.get) ? c = le.get : c = c[H];
        } else
          K = ee(c, H), c = c[H];
        K && !f && (Z[N] = c);
      }
    }
    return c;
  };
})), Zs = /* @__PURE__ */ he(((e, t) => {
  var r = Ys(), n = Ha(), a = n([r("%String.prototype.indexOf%")]);
  t.exports = function(s, o) {
    var l = r(s, !!o);
    return typeof l == "function" && a(s, ".prototype.") > -1 ? n([l]) : l;
  };
})), Xu = /* @__PURE__ */ he(((e, t) => {
  var r = Ba()(), n = Zs()("Object.prototype.toString"), a = function(l) {
    return r && l && typeof l == "object" && Symbol.toStringTag in l ? !1 : n(l) === "[object Arguments]";
  }, i = function(l) {
    return a(l) ? !0 : l !== null && typeof l == "object" && "length" in l && typeof l.length == "number" && l.length >= 0 && n(l) !== "[object Array]" && "callee" in l && n(l.callee) === "[object Function]";
  }, s = (function() {
    return a(arguments);
  })();
  a.isLegacyArguments = i, t.exports = s ? a : i;
})), Yu = /* @__PURE__ */ he(((e, t) => {
  var r = Object.prototype.toString, n = Function.prototype.toString, a = /^\s*(?:function)?\*/, i = Ba()(), s = Object.getPrototypeOf, o = function() {
    if (!i) return !1;
    try {
      return Function("return function*() {}")();
    } catch {
    }
  }, l;
  t.exports = function(h) {
    if (typeof h != "function") return !1;
    if (a.test(n.call(h))) return !0;
    if (!i) return r.call(h) === "[object GeneratorFunction]";
    if (!s) return !1;
    if (typeof l > "u") {
      var m = o();
      l = m ? s(m) : !1;
    }
    return s(h) === l;
  };
})), Zu = /* @__PURE__ */ he(((e, t) => {
  var r = Function.prototype.toString, n = typeof Reflect == "object" && Reflect !== null && Reflect.apply, a, i;
  if (typeof n == "function" && typeof Object.defineProperty == "function") try {
    a = Object.defineProperty({}, "length", { get: function() {
      throw i;
    } }), i = {}, n(function() {
      throw 42;
    }, null, a);
  } catch (I) {
    I !== i && (n = null);
  }
  else n = null;
  var s = /^\s*class\b/, o = function(b) {
    try {
      var g = r.call(b);
      return s.test(g);
    } catch {
      return !1;
    }
  }, l = function(b) {
    try {
      return o(b) ? !1 : (r.call(b), !0);
    } catch {
      return !1;
    }
  }, u = Object.prototype.toString, h = "[object Object]", m = "[object Function]", d = "[object GeneratorFunction]", p = "[object HTMLAllCollection]", v = "[object HTML document.all class]", y = "[object HTMLCollection]", w = typeof Symbol == "function" && !!Symbol.toStringTag, S = !(0 in [,]), T = function() {
    return !1;
  };
  if (typeof document == "object") {
    var C = document.all;
    u.call(C) === u.call(document.all) && (T = function(b) {
      if ((S || !b) && (typeof b > "u" || typeof b == "object")) try {
        var g = u.call(b);
        return (g === p || g === v || g === y || g === h) && b("") == null;
      } catch {
      }
      return !1;
    });
  }
  t.exports = n ? function(b) {
    if (T(b)) return !0;
    if (!b || typeof b != "function" && typeof b != "object") return !1;
    try {
      n(b, null, a);
    } catch (g) {
      if (g !== i) return !1;
    }
    return !o(b) && l(b);
  } : function(b) {
    if (T(b)) return !0;
    if (!b || typeof b != "function" && typeof b != "object") return !1;
    if (w) return l(b);
    if (o(b)) return !1;
    var g = u.call(b);
    return g !== m && g !== d && !/^\[object HTML/.test(g) ? !1 : l(b);
  };
})), Ju = /* @__PURE__ */ he(((e, t) => {
  var r = Zu(), n = Object.prototype.toString, a = Object.prototype.hasOwnProperty, i = function(h, m, d) {
    for (var p = 0, v = h.length; p < v; p++) a.call(h, p) && (d == null ? m(h[p], p, h) : m.call(d, h[p], p, h));
  }, s = function(h, m, d) {
    for (var p = 0, v = h.length; p < v; p++) d == null ? m(h.charAt(p), p, h) : m.call(d, h.charAt(p), p, h);
  }, o = function(h, m, d) {
    for (var p in h) a.call(h, p) && (d == null ? m(h[p], p, h) : m.call(d, h[p], p, h));
  };
  function l(u) {
    return n.call(u) === "[object Array]";
  }
  t.exports = function(h, m, d) {
    if (!r(m)) throw new TypeError("iterator must be a function");
    var p;
    arguments.length >= 3 && (p = d), l(h) ? i(h, m, p) : typeof h == "string" ? s(h, m, p) : o(h, m, p);
  };
})), Qu = /* @__PURE__ */ he(((e, t) => {
  t.exports = [
    "Float32Array",
    "Float64Array",
    "Int8Array",
    "Int16Array",
    "Int32Array",
    "Uint8Array",
    "Uint8ClampedArray",
    "Uint16Array",
    "Uint32Array",
    "BigInt64Array",
    "BigUint64Array"
  ];
})), ec = /* @__PURE__ */ he(((e, t) => {
  dr();
  var r = Qu(), n = typeof globalThis > "u" ? We : globalThis;
  t.exports = function() {
    for (var i = [], s = 0; s < r.length; s++) typeof n[r[s]] == "function" && (i[i.length] = r[s]);
    return i;
  };
})), tc = /* @__PURE__ */ he(((e, t) => {
  var r = In(), n = Vs(), a = On(), i = Br();
  t.exports = function(o, l, u) {
    if (!o || typeof o != "object" && typeof o != "function") throw new a("`obj` must be an object or a function`");
    if (typeof l != "string" && typeof l != "symbol") throw new a("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new a("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new a("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new a("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new a("`loose`, if provided, must be a boolean");
    var h = arguments.length > 3 ? arguments[3] : null, m = arguments.length > 4 ? arguments[4] : null, d = arguments.length > 5 ? arguments[5] : null, p = arguments.length > 6 ? arguments[6] : !1, v = !!i && i(o, l);
    if (r) r(o, l, {
      configurable: d === null && v ? v.configurable : !d,
      enumerable: h === null && v ? v.enumerable : !h,
      value: u,
      writable: m === null && v ? v.writable : !m
    });
    else if (p || !h && !m && !d) o[l] = u;
    else throw new n("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  };
})), rc = /* @__PURE__ */ he(((e, t) => {
  var r = In(), n = function() {
    return !!r;
  };
  n.hasArrayLengthDefineBug = function() {
    if (!r) return null;
    try {
      return r([], "length", { value: 1 }).length !== 1;
    } catch {
      return !0;
    }
  }, t.exports = n;
})), nc = /* @__PURE__ */ he(((e, t) => {
  var r = Ys(), n = tc(), a = rc()(), i = Br(), s = On(), o = r("%Math.floor%");
  t.exports = function(u, h) {
    if (typeof u != "function") throw new s("`fn` is not a function");
    if (typeof h != "number" || h < 0 || h > 4294967295 || o(h) !== h) throw new s("`length` must be a positive 32-bit integer");
    var m = arguments.length > 2 && !!arguments[2], d = !0, p = !0;
    if ("length" in u && i) {
      var v = i(u, "length");
      v && !v.configurable && (d = !1), v && !v.writable && (p = !1);
    }
    return (d || p || !m) && (a ? n(u, "length", h, !0, !0) : n(u, "length", h)), u;
  };
})), ac = /* @__PURE__ */ he(((e, t) => {
  var r = Mr(), n = Ga(), a = $s();
  t.exports = function() {
    return a(r, n, arguments);
  };
})), ic = /* @__PURE__ */ he(((e, t) => {
  var r = nc(), n = In(), a = Ha(), i = ac();
  t.exports = function(o) {
    var l = a(arguments), u = o.length - (arguments.length - 1);
    return r(l, 1 + (u > 0 ? u : 0), !0);
  }, n ? n(t.exports, "apply", { value: i }) : t.exports.apply = i;
})), Js = /* @__PURE__ */ he(((e, t) => {
  dr();
  var r = Ju(), n = ec(), a = ic(), i = Zs(), s = Br(), o = Xs(), l = i("Object.prototype.toString"), u = Ba()(), h = typeof globalThis > "u" ? We : globalThis, m = n(), d = i("String.prototype.slice"), p = i("Array.prototype.indexOf", !0) || function(T, C) {
    for (var I = 0; I < T.length; I += 1) if (T[I] === C) return I;
    return -1;
  }, v = { __proto__: null };
  u && s && o ? r(m, function(S) {
    var T = new h[S]();
    if (Symbol.toStringTag in T && o) {
      var C = o(T), I = s(C, Symbol.toStringTag);
      !I && C && (I = s(o(C), Symbol.toStringTag)), v["$" + S] = a(I.get);
    }
  }) : r(m, function(S) {
    var T = new h[S](), C = T.slice || T.set;
    C && (v["$" + S] = a(C));
  });
  var y = function(T) {
    var C = !1;
    return r(v, function(I, b) {
      if (!C) try {
        "$" + I(T) === b && (C = d(b, 1));
      } catch {
      }
    }), C;
  }, w = function(T) {
    var C = !1;
    return r(v, function(I, b) {
      if (!C) try {
        I(T), C = d(b, 1);
      } catch {
      }
    }), C;
  };
  t.exports = function(T) {
    if (!T || typeof T != "object") return !1;
    if (!u) {
      var C = d(l(T), 8, -1);
      return p(m, C) > -1 ? C : C !== "Object" ? !1 : w(T);
    }
    return s ? y(T) : null;
  };
})), sc = /* @__PURE__ */ he(((e, t) => {
  var r = Js();
  t.exports = function(a) {
    return !!r(a);
  };
})), oc = /* @__PURE__ */ he(((e) => {
  var t = Xu(), r = Yu(), n = Js(), a = sc();
  function i(_) {
    return _.call.bind(_);
  }
  var s = typeof BigInt < "u", o = typeof Symbol < "u", l = i(Object.prototype.toString), u = i(Number.prototype.valueOf), h = i(String.prototype.valueOf), m = i(Boolean.prototype.valueOf);
  if (s) var d = i(BigInt.prototype.valueOf);
  if (o) var p = i(Symbol.prototype.valueOf);
  function v(_, B) {
    if (typeof _ != "object") return !1;
    try {
      return B(_), !0;
    } catch {
      return !1;
    }
  }
  e.isArgumentsObject = t, e.isGeneratorFunction = r, e.isTypedArray = a;
  function y(_) {
    return typeof Promise < "u" && _ instanceof Promise || _ !== null && typeof _ == "object" && typeof _.then == "function" && typeof _.catch == "function";
  }
  e.isPromise = y;
  function w(_) {
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(_) : a(_) || Y(_);
  }
  e.isArrayBufferView = w;
  function S(_) {
    return n(_) === "Uint8Array";
  }
  e.isUint8Array = S;
  function T(_) {
    return n(_) === "Uint8ClampedArray";
  }
  e.isUint8ClampedArray = T;
  function C(_) {
    return n(_) === "Uint16Array";
  }
  e.isUint16Array = C;
  function I(_) {
    return n(_) === "Uint32Array";
  }
  e.isUint32Array = I;
  function b(_) {
    return n(_) === "Int8Array";
  }
  e.isInt8Array = b;
  function g(_) {
    return n(_) === "Int16Array";
  }
  e.isInt16Array = g;
  function R(_) {
    return n(_) === "Int32Array";
  }
  e.isInt32Array = R;
  function D(_) {
    return n(_) === "Float32Array";
  }
  e.isFloat32Array = D;
  function k(_) {
    return n(_) === "Float64Array";
  }
  e.isFloat64Array = k;
  function j(_) {
    return n(_) === "BigInt64Array";
  }
  e.isBigInt64Array = j;
  function Q(_) {
    return n(_) === "BigUint64Array";
  }
  e.isBigUint64Array = Q;
  function L(_) {
    return l(_) === "[object Map]";
  }
  L.working = typeof Map < "u" && L(/* @__PURE__ */ new Map());
  function W(_) {
    return typeof Map > "u" ? !1 : L.working ? L(_) : _ instanceof Map;
  }
  e.isMap = W;
  function A(_) {
    return l(_) === "[object Set]";
  }
  A.working = typeof Set < "u" && A(/* @__PURE__ */ new Set());
  function z(_) {
    return typeof Set > "u" ? !1 : A.working ? A(_) : _ instanceof Set;
  }
  e.isSet = z;
  function Z(_) {
    return l(_) === "[object WeakMap]";
  }
  Z.working = typeof WeakMap < "u" && Z(/* @__PURE__ */ new WeakMap());
  function q(_) {
    return typeof WeakMap > "u" ? !1 : Z.working ? Z(_) : _ instanceof WeakMap;
  }
  e.isWeakMap = q;
  function ie(_) {
    return l(_) === "[object WeakSet]";
  }
  ie.working = typeof WeakSet < "u" && ie(/* @__PURE__ */ new WeakSet());
  function X(_) {
    return ie(_);
  }
  e.isWeakSet = X;
  function ee(_) {
    return l(_) === "[object ArrayBuffer]";
  }
  ee.working = typeof ArrayBuffer < "u" && ee(/* @__PURE__ */ new ArrayBuffer());
  function V(_) {
    return typeof ArrayBuffer > "u" ? !1 : ee.working ? ee(_) : _ instanceof ArrayBuffer;
  }
  e.isArrayBuffer = V;
  function F(_) {
    return l(_) === "[object DataView]";
  }
  F.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && F(new DataView(/* @__PURE__ */ new ArrayBuffer(1), 0, 1));
  function Y(_) {
    return typeof DataView > "u" ? !1 : F.working ? F(_) : _ instanceof DataView;
  }
  e.isDataView = Y;
  var J = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
  function re(_) {
    return l(_) === "[object SharedArrayBuffer]";
  }
  function ve(_) {
    return typeof J > "u" ? !1 : (typeof re.working > "u" && (re.working = re(new J())), re.working ? re(_) : _ instanceof J);
  }
  e.isSharedArrayBuffer = ve;
  function O(_) {
    return l(_) === "[object AsyncFunction]";
  }
  e.isAsyncFunction = O;
  function E(_) {
    return l(_) === "[object Map Iterator]";
  }
  e.isMapIterator = E;
  function G(_) {
    return l(_) === "[object Set Iterator]";
  }
  e.isSetIterator = G;
  function M(_) {
    return l(_) === "[object Generator]";
  }
  e.isGeneratorObject = M;
  function ae(_) {
    return l(_) === "[object WebAssembly.Module]";
  }
  e.isWebAssemblyCompiledModule = ae;
  function P(_) {
    return v(_, u);
  }
  e.isNumberObject = P;
  function U(_) {
    return v(_, h);
  }
  e.isStringObject = U;
  function x(_) {
    return v(_, m);
  }
  e.isBooleanObject = x;
  function $(_) {
    return s && v(_, d);
  }
  e.isBigIntObject = $;
  function N(_) {
    return o && v(_, p);
  }
  e.isSymbolObject = N;
  function c(_) {
    return P(_) || U(_) || x(_) || $(_) || N(_);
  }
  e.isBoxedPrimitive = c;
  function f(_) {
    return typeof Uint8Array < "u" && (V(_) || ve(_));
  }
  e.isAnyArrayBuffer = f, [
    "isProxy",
    "isExternal",
    "isModuleNamespaceObject"
  ].forEach(function(_) {
    Object.defineProperty(e, _, {
      enumerable: !1,
      value: function() {
        throw new Error(_ + " is not supported in userland");
      }
    });
  });
})), lc = /* @__PURE__ */ he(((e, t) => {
  t.exports = function(n) {
    return n && typeof n == "object" && typeof n.copy == "function" && typeof n.fill == "function" && typeof n.readUInt8 == "function";
  };
})), Qs = /* @__PURE__ */ he(((e) => {
  Nt();
  var t = Object.getOwnPropertyDescriptors || function(Y) {
    for (var J = Object.keys(Y), re = {}, ve = 0; ve < J.length; ve++) re[J[ve]] = Object.getOwnPropertyDescriptor(Y, J[ve]);
    return re;
  }, r = /%[sdj%]/g;
  e.format = function(F) {
    if (!b(F)) {
      for (var Y = [], J = 0; J < arguments.length; J++) Y.push(s(arguments[J]));
      return Y.join(" ");
    }
    for (var J = 1, re = arguments, ve = re.length, O = String(F).replace(r, function(G) {
      if (G === "%%") return "%";
      if (J >= ve) return G;
      switch (G) {
        case "%s":
          return String(re[J++]);
        case "%d":
          return Number(re[J++]);
        case "%j":
          try {
            return JSON.stringify(re[J++]);
          } catch {
            return "[Circular]";
          }
        default:
          return G;
      }
    }), E = re[J]; J < ve; E = re[++J]) T(E) || !k(E) ? O += " " + E : O += " " + s(E);
    return O;
  }, e.deprecate = function(F, Y) {
    if (typeof _e < "u" && _e.noDeprecation === !0) return F;
    if (typeof _e > "u") return function() {
      return e.deprecate(F, Y).apply(this, arguments);
    };
    var J = !1;
    function re() {
      if (!J) {
        if (_e.throwDeprecation) throw new Error(Y);
        _e.traceDeprecation ? console.trace(Y) : console.error(Y), J = !0;
      }
      return F.apply(this, arguments);
    }
    return re;
  };
  var n = {}, a = /^$/;
  if (_e.env.NODE_DEBUG) {
    var i = _e.env.NODE_DEBUG;
    i = i.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), a = new RegExp("^" + i + "$", "i");
  }
  e.debuglog = function(F) {
    if (F = F.toUpperCase(), !n[F]) if (a.test(F)) {
      var Y = _e.pid;
      n[F] = function() {
        var J = e.format.apply(e, arguments);
        console.error("%s %d: %s", F, Y, J);
      };
    } else n[F] = function() {
    };
    return n[F];
  };
  function s(F, Y) {
    var J = {
      seen: [],
      stylize: l
    };
    return arguments.length >= 3 && (J.depth = arguments[2]), arguments.length >= 4 && (J.colors = arguments[3]), S(Y) ? J.showHidden = Y : Y && e._extend(J, Y), R(J.showHidden) && (J.showHidden = !1), R(J.depth) && (J.depth = 2), R(J.colors) && (J.colors = !1), R(J.customInspect) && (J.customInspect = !0), J.colors && (J.stylize = o), h(J, F, J.depth);
  }
  e.inspect = s, s.colors = {
    bold: [1, 22],
    italic: [3, 23],
    underline: [4, 24],
    inverse: [7, 27],
    white: [37, 39],
    grey: [90, 39],
    black: [30, 39],
    blue: [34, 39],
    cyan: [36, 39],
    green: [32, 39],
    magenta: [35, 39],
    red: [31, 39],
    yellow: [33, 39]
  }, s.styles = {
    special: "cyan",
    number: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    date: "magenta",
    regexp: "red"
  };
  function o(F, Y) {
    var J = s.styles[Y];
    return J ? "\x1B[" + s.colors[J][0] + "m" + F + "\x1B[" + s.colors[J][1] + "m" : F;
  }
  function l(F, Y) {
    return F;
  }
  function u(F) {
    var Y = {};
    return F.forEach(function(J, re) {
      Y[J] = !0;
    }), Y;
  }
  function h(F, Y, J) {
    if (F.customInspect && Y && L(Y.inspect) && Y.inspect !== e.inspect && !(Y.constructor && Y.constructor.prototype === Y)) {
      var re = Y.inspect(J, F);
      return b(re) || (re = h(F, re, J)), re;
    }
    var ve = m(F, Y);
    if (ve) return ve;
    var O = Object.keys(Y), E = u(O);
    if (F.showHidden && (O = Object.getOwnPropertyNames(Y)), Q(Y) && (O.indexOf("message") >= 0 || O.indexOf("description") >= 0)) return d(Y);
    if (O.length === 0) {
      if (L(Y)) {
        var G = Y.name ? ": " + Y.name : "";
        return F.stylize("[Function" + G + "]", "special");
      }
      if (D(Y)) return F.stylize(RegExp.prototype.toString.call(Y), "regexp");
      if (j(Y)) return F.stylize(Date.prototype.toString.call(Y), "date");
      if (Q(Y)) return d(Y);
    }
    var M = "", ae = !1, P = ["{", "}"];
    if (w(Y) && (ae = !0, P = ["[", "]"]), L(Y) && (M = " [Function" + (Y.name ? ": " + Y.name : "") + "]"), D(Y) && (M = " " + RegExp.prototype.toString.call(Y)), j(Y) && (M = " " + Date.prototype.toUTCString.call(Y)), Q(Y) && (M = " " + d(Y)), O.length === 0 && (!ae || Y.length == 0)) return P[0] + M + P[1];
    if (J < 0) return D(Y) ? F.stylize(RegExp.prototype.toString.call(Y), "regexp") : F.stylize("[Object]", "special");
    F.seen.push(Y);
    var U;
    return ae ? U = p(F, Y, J, E, O) : U = O.map(function(x) {
      return v(F, Y, J, E, x, ae);
    }), F.seen.pop(), y(U, M, P);
  }
  function m(F, Y) {
    if (R(Y)) return F.stylize("undefined", "undefined");
    if (b(Y)) {
      var J = "'" + JSON.stringify(Y).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
      return F.stylize(J, "string");
    }
    if (I(Y)) return F.stylize("" + Y, "number");
    if (S(Y)) return F.stylize("" + Y, "boolean");
    if (T(Y)) return F.stylize("null", "null");
  }
  function d(F) {
    return "[" + Error.prototype.toString.call(F) + "]";
  }
  function p(F, Y, J, re, ve) {
    for (var O = [], E = 0, G = Y.length; E < G; ++E) ie(Y, String(E)) ? O.push(v(F, Y, J, re, String(E), !0)) : O.push("");
    return ve.forEach(function(M) {
      M.match(/^\d+$/) || O.push(v(F, Y, J, re, M, !0));
    }), O;
  }
  function v(F, Y, J, re, ve, O) {
    var E, G, M = Object.getOwnPropertyDescriptor(Y, ve) || { value: Y[ve] };
    if (M.get ? M.set ? G = F.stylize("[Getter/Setter]", "special") : G = F.stylize("[Getter]", "special") : M.set && (G = F.stylize("[Setter]", "special")), ie(re, ve) || (E = "[" + ve + "]"), G || (F.seen.indexOf(M.value) < 0 ? (T(J) ? G = h(F, M.value, null) : G = h(F, M.value, J - 1), G.indexOf(`
`) > -1 && (O ? G = G.split(`
`).map(function(ae) {
      return "  " + ae;
    }).join(`
`).slice(2) : G = `
` + G.split(`
`).map(function(ae) {
      return "   " + ae;
    }).join(`
`))) : G = F.stylize("[Circular]", "special")), R(E)) {
      if (O && ve.match(/^\d+$/)) return G;
      E = JSON.stringify("" + ve), E.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (E = E.slice(1, -1), E = F.stylize(E, "name")) : (E = E.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), E = F.stylize(E, "string"));
    }
    return E + ": " + G;
  }
  function y(F, Y, J) {
    var re = 0;
    return F.reduce(function(ve, O) {
      return re++, O.indexOf(`
`) >= 0 && re++, ve + O.replace(/\u001b\[\d\d?m/g, "").length + 1;
    }, 0) > 60 ? J[0] + (Y === "" ? "" : Y + `
 `) + " " + F.join(`,
  `) + " " + J[1] : J[0] + Y + " " + F.join(", ") + " " + J[1];
  }
  e.types = oc();
  function w(F) {
    return Array.isArray(F);
  }
  e.isArray = w;
  function S(F) {
    return typeof F == "boolean";
  }
  e.isBoolean = S;
  function T(F) {
    return F === null;
  }
  e.isNull = T;
  function C(F) {
    return F == null;
  }
  e.isNullOrUndefined = C;
  function I(F) {
    return typeof F == "number";
  }
  e.isNumber = I;
  function b(F) {
    return typeof F == "string";
  }
  e.isString = b;
  function g(F) {
    return typeof F == "symbol";
  }
  e.isSymbol = g;
  function R(F) {
    return F === void 0;
  }
  e.isUndefined = R;
  function D(F) {
    return k(F) && A(F) === "[object RegExp]";
  }
  e.isRegExp = D, e.types.isRegExp = D;
  function k(F) {
    return typeof F == "object" && F !== null;
  }
  e.isObject = k;
  function j(F) {
    return k(F) && A(F) === "[object Date]";
  }
  e.isDate = j, e.types.isDate = j;
  function Q(F) {
    return k(F) && (A(F) === "[object Error]" || F instanceof Error);
  }
  e.isError = Q, e.types.isNativeError = Q;
  function L(F) {
    return typeof F == "function";
  }
  e.isFunction = L;
  function W(F) {
    return F === null || typeof F == "boolean" || typeof F == "number" || typeof F == "string" || typeof F == "symbol" || typeof F > "u";
  }
  e.isPrimitive = W, e.isBuffer = lc();
  function A(F) {
    return Object.prototype.toString.call(F);
  }
  function z(F) {
    return F < 10 ? "0" + F.toString(10) : F.toString(10);
  }
  var Z = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  function q() {
    var F = /* @__PURE__ */ new Date(), Y = [
      z(F.getHours()),
      z(F.getMinutes()),
      z(F.getSeconds())
    ].join(":");
    return [
      F.getDate(),
      Z[F.getMonth()],
      Y
    ].join(" ");
  }
  e.log = function() {
    console.log("%s - %s", q(), e.format.apply(e, arguments));
  }, e.inherits = It(), e._extend = function(F, Y) {
    if (!Y || !k(Y)) return F;
    for (var J = Object.keys(Y), re = J.length; re--; ) F[J[re]] = Y[J[re]];
    return F;
  };
  function ie(F, Y) {
    return Object.prototype.hasOwnProperty.call(F, Y);
  }
  var X = typeof Symbol < "u" ? /* @__PURE__ */ Symbol("util.promisify.custom") : void 0;
  e.promisify = function(Y) {
    if (typeof Y != "function") throw new TypeError('The "original" argument must be of type Function');
    if (X && Y[X]) {
      var J = Y[X];
      if (typeof J != "function") throw new TypeError('The "util.promisify.custom" argument must be of type Function');
      return Object.defineProperty(J, X, {
        value: J,
        enumerable: !1,
        writable: !1,
        configurable: !0
      }), J;
    }
    function J() {
      for (var re, ve, O = new Promise(function(M, ae) {
        re = M, ve = ae;
      }), E = [], G = 0; G < arguments.length; G++) E.push(arguments[G]);
      E.push(function(M, ae) {
        M ? ve(M) : re(ae);
      });
      try {
        Y.apply(this, E);
      } catch (M) {
        ve(M);
      }
      return O;
    }
    return Object.setPrototypeOf(J, Object.getPrototypeOf(Y)), X && Object.defineProperty(J, X, {
      value: J,
      enumerable: !1,
      writable: !1,
      configurable: !0
    }), Object.defineProperties(J, t(Y));
  }, e.promisify.custom = X;
  function ee(F, Y) {
    if (!F) {
      var J = /* @__PURE__ */ new Error("Promise was rejected with a falsy value");
      J.reason = F, F = J;
    }
    return Y(F);
  }
  function V(F) {
    if (typeof F != "function") throw new TypeError('The "original" argument must be of type Function');
    function Y() {
      for (var J = [], re = 0; re < arguments.length; re++) J.push(arguments[re]);
      var ve = J.pop();
      if (typeof ve != "function") throw new TypeError("The last argument must be of type Function");
      var O = this, E = function() {
        return ve.apply(O, arguments);
      };
      F.apply(this, J).then(function(G) {
        _e.nextTick(E.bind(null, null, G));
      }, function(G) {
        _e.nextTick(ee.bind(null, G, E));
      });
    }
    return Object.setPrototypeOf(Y, Object.getPrototypeOf(F)), Object.defineProperties(Y, t(F)), Y;
  }
  e.callbackify = V;
})), uc = /* @__PURE__ */ he(((e, t) => {
  function r(v, y) {
    var w = Object.keys(v);
    if (Object.getOwnPropertySymbols) {
      var S = Object.getOwnPropertySymbols(v);
      y && (S = S.filter(function(T) {
        return Object.getOwnPropertyDescriptor(v, T).enumerable;
      })), w.push.apply(w, S);
    }
    return w;
  }
  function n(v) {
    for (var y = 1; y < arguments.length; y++) {
      var w = arguments[y] != null ? arguments[y] : {};
      y % 2 ? r(Object(w), !0).forEach(function(S) {
        a(v, S, w[S]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(w)) : r(Object(w)).forEach(function(S) {
        Object.defineProperty(v, S, Object.getOwnPropertyDescriptor(w, S));
      });
    }
    return v;
  }
  function a(v, y, w) {
    return y = l(y), y in v ? Object.defineProperty(v, y, {
      value: w,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : v[y] = w, v;
  }
  function i(v, y) {
    if (!(v instanceof y)) throw new TypeError("Cannot call a class as a function");
  }
  function s(v, y) {
    for (var w = 0; w < y.length; w++) {
      var S = y[w];
      S.enumerable = S.enumerable || !1, S.configurable = !0, "value" in S && (S.writable = !0), Object.defineProperty(v, l(S.key), S);
    }
  }
  function o(v, y, w) {
    return y && s(v.prototype, y), w && s(v, w), Object.defineProperty(v, "prototype", { writable: !1 }), v;
  }
  function l(v) {
    var y = u(v, "string");
    return typeof y == "symbol" ? y : String(y);
  }
  function u(v, y) {
    if (typeof v != "object" || v === null) return v;
    var w = v[Symbol.toPrimitive];
    if (w !== void 0) {
      var S = w.call(v, y || "default");
      if (typeof S != "object") return S;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (y === "string" ? String : Number)(v);
  }
  var h = Cn().Buffer, m = Qs().inspect, d = m && m.custom || "inspect";
  function p(v, y, w) {
    h.prototype.copy.call(v, y, w);
  }
  t.exports = /* @__PURE__ */ (function() {
    function v() {
      i(this, v), this.head = null, this.tail = null, this.length = 0;
    }
    return o(v, [
      {
        key: "push",
        value: function(w) {
          var S = {
            data: w,
            next: null
          };
          this.length > 0 ? this.tail.next = S : this.head = S, this.tail = S, ++this.length;
        }
      },
      {
        key: "unshift",
        value: function(w) {
          var S = {
            data: w,
            next: this.head
          };
          this.length === 0 && (this.tail = S), this.head = S, ++this.length;
        }
      },
      {
        key: "shift",
        value: function() {
          if (this.length !== 0) {
            var w = this.head.data;
            return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, w;
          }
        }
      },
      {
        key: "clear",
        value: function() {
          this.head = this.tail = null, this.length = 0;
        }
      },
      {
        key: "join",
        value: function(w) {
          if (this.length === 0) return "";
          for (var S = this.head, T = "" + S.data; S = S.next; ) T += w + S.data;
          return T;
        }
      },
      {
        key: "concat",
        value: function(w) {
          if (this.length === 0) return h.alloc(0);
          for (var S = h.allocUnsafe(w >>> 0), T = this.head, C = 0; T; )
            p(T.data, S, C), C += T.data.length, T = T.next;
          return S;
        }
      },
      {
        key: "consume",
        value: function(w, S) {
          var T;
          return w < this.head.data.length ? (T = this.head.data.slice(0, w), this.head.data = this.head.data.slice(w)) : w === this.head.data.length ? T = this.shift() : T = S ? this._getString(w) : this._getBuffer(w), T;
        }
      },
      {
        key: "first",
        value: function() {
          return this.head.data;
        }
      },
      {
        key: "_getString",
        value: function(w) {
          var S = this.head, T = 1, C = S.data;
          for (w -= C.length; S = S.next; ) {
            var I = S.data, b = w > I.length ? I.length : w;
            if (b === I.length ? C += I : C += I.slice(0, w), w -= b, w === 0) {
              b === I.length ? (++T, S.next ? this.head = S.next : this.head = this.tail = null) : (this.head = S, S.data = I.slice(b));
              break;
            }
            ++T;
          }
          return this.length -= T, C;
        }
      },
      {
        key: "_getBuffer",
        value: function(w) {
          var S = h.allocUnsafe(w), T = this.head, C = 1;
          for (T.data.copy(S), w -= T.data.length; T = T.next; ) {
            var I = T.data, b = w > I.length ? I.length : w;
            if (I.copy(S, S.length - w, 0, b), w -= b, w === 0) {
              b === I.length ? (++C, T.next ? this.head = T.next : this.head = this.tail = null) : (this.head = T, T.data = I.slice(b));
              break;
            }
            ++C;
          }
          return this.length -= C, S;
        }
      },
      {
        key: d,
        value: function(w, S) {
          return m(this, n(n({}, S), {}, {
            depth: 0,
            customInspect: !1
          }));
        }
      }
    ]), v;
  })();
})), eo = /* @__PURE__ */ he(((e, t) => {
  Nt();
  function r(l, u) {
    var h = this, m = this._readableState && this._readableState.destroyed, d = this._writableState && this._writableState.destroyed;
    return m || d ? (u ? u(l) : l && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, _e.nextTick(s, this, l)) : _e.nextTick(s, this, l)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(l || null, function(p) {
      !u && p ? h._writableState ? h._writableState.errorEmitted ? _e.nextTick(a, h) : (h._writableState.errorEmitted = !0, _e.nextTick(n, h, p)) : _e.nextTick(n, h, p) : u ? (_e.nextTick(a, h), u(p)) : _e.nextTick(a, h);
    }), this);
  }
  function n(l, u) {
    s(l, u), a(l);
  }
  function a(l) {
    l._writableState && !l._writableState.emitClose || l._readableState && !l._readableState.emitClose || l.emit("close");
  }
  function i() {
    this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
  }
  function s(l, u) {
    l.emit("error", u);
  }
  function o(l, u) {
    var h = l._readableState, m = l._writableState;
    h && h.autoDestroy || m && m.autoDestroy ? l.destroy(u) : l.emit("error", u);
  }
  t.exports = {
    destroy: r,
    undestroy: i,
    errorOrDestroy: o
  };
})), mr = /* @__PURE__ */ he(((e, t) => {
  function r(u, h) {
    u.prototype = Object.create(h.prototype), u.prototype.constructor = u, u.__proto__ = h;
  }
  var n = {};
  function a(u, h, m) {
    m || (m = Error);
    function d(v, y, w) {
      return typeof h == "string" ? h : h(v, y, w);
    }
    var p = /* @__PURE__ */ (function(v) {
      r(y, v);
      function y(w, S, T) {
        return v.call(this, d(w, S, T)) || this;
      }
      return y;
    })(m);
    p.prototype.name = m.name, p.prototype.code = u, n[u] = p;
  }
  function i(u, h) {
    if (Array.isArray(u)) {
      var m = u.length;
      return u = u.map(function(d) {
        return String(d);
      }), m > 2 ? "one of ".concat(h, " ").concat(u.slice(0, m - 1).join(", "), ", or ") + u[m - 1] : m === 2 ? "one of ".concat(h, " ").concat(u[0], " or ").concat(u[1]) : "of ".concat(h, " ").concat(u[0]);
    } else return "of ".concat(h, " ").concat(String(u));
  }
  function s(u, h, m) {
    return u.substr(!m || m < 0 ? 0 : +m, h.length) === h;
  }
  function o(u, h, m) {
    return (m === void 0 || m > u.length) && (m = u.length), u.substring(m - h.length, m) === h;
  }
  function l(u, h, m) {
    return typeof m != "number" && (m = 0), m + h.length > u.length ? !1 : u.indexOf(h, m) !== -1;
  }
  a("ERR_INVALID_OPT_VALUE", function(u, h) {
    return 'The value "' + h + '" is invalid for option "' + u + '"';
  }, TypeError), a("ERR_INVALID_ARG_TYPE", function(u, h, m) {
    var d;
    typeof h == "string" && s(h, "not ") ? (d = "must not be", h = h.replace(/^not /, "")) : d = "must be";
    var p;
    if (o(u, " argument")) p = "The ".concat(u, " ").concat(d, " ").concat(i(h, "type"));
    else {
      var v = l(u, ".") ? "property" : "argument";
      p = 'The "'.concat(u, '" ').concat(v, " ").concat(d, " ").concat(i(h, "type"));
    }
    return p += ". Received type ".concat(typeof m), p;
  }, TypeError), a("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), a("ERR_METHOD_NOT_IMPLEMENTED", function(u) {
    return "The " + u + " method is not implemented";
  }), a("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), a("ERR_STREAM_DESTROYED", function(u) {
    return "Cannot call " + u + " after a stream was destroyed";
  }), a("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), a("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), a("ERR_STREAM_WRITE_AFTER_END", "write after end"), a("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), a("ERR_UNKNOWN_ENCODING", function(u) {
    return "Unknown encoding: " + u;
  }, TypeError), a("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), t.exports.codes = n;
})), to = /* @__PURE__ */ he(((e, t) => {
  var r = mr().codes.ERR_INVALID_OPT_VALUE;
  function n(i, s, o) {
    return i.highWaterMark != null ? i.highWaterMark : s ? i[o] : null;
  }
  function a(i, s, o, l) {
    var u = n(s, l, o);
    if (u != null) {
      if (!(isFinite(u) && Math.floor(u) === u) || u < 0) throw new r(l ? o : "highWaterMark", u);
      return Math.floor(u);
    }
    return i.objectMode ? 16 : 16 * 1024;
  }
  t.exports = { getHighWaterMark: a };
})), cc = /* @__PURE__ */ he(((e, t) => {
  dr(), t.exports = r;
  function r(a, i) {
    if (n("noDeprecation")) return a;
    var s = !1;
    function o() {
      if (!s) {
        if (n("throwDeprecation")) throw new Error(i);
        n("traceDeprecation") ? console.trace(i) : console.warn(i), s = !0;
      }
      return a.apply(this, arguments);
    }
    return o;
  }
  function n(a) {
    try {
      if (!We.localStorage) return !1;
    } catch {
      return !1;
    }
    var i = We.localStorage[a];
    return i == null ? !1 : String(i).toLowerCase() === "true";
  }
})), ro = /* @__PURE__ */ he(((e, t) => {
  dr(), Nt(), t.exports = k;
  function r(O) {
    var E = this;
    this.next = null, this.entry = null, this.finish = function() {
      ve(E, O);
    };
  }
  var n;
  k.WritableState = R;
  var a = { deprecate: cc() }, i = Ws(), s = Cn().Buffer, o = (typeof We < "u" ? We : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function l(O) {
    return s.from(O);
  }
  function u(O) {
    return s.isBuffer(O) || O instanceof o;
  }
  var h = eo(), m = to().getHighWaterMark, d = mr().codes, p = d.ERR_INVALID_ARG_TYPE, v = d.ERR_METHOD_NOT_IMPLEMENTED, y = d.ERR_MULTIPLE_CALLBACK, w = d.ERR_STREAM_CANNOT_PIPE, S = d.ERR_STREAM_DESTROYED, T = d.ERR_STREAM_NULL_VALUES, C = d.ERR_STREAM_WRITE_AFTER_END, I = d.ERR_UNKNOWN_ENCODING, b = h.errorOrDestroy;
  It()(k, i);
  function g() {
  }
  function R(O, E, G) {
    n = n || or(), O = O || {}, typeof G != "boolean" && (G = E instanceof n), this.objectMode = !!O.objectMode, G && (this.objectMode = this.objectMode || !!O.writableObjectMode), this.highWaterMark = m(this, O, "writableHighWaterMark", G), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    var M = O.decodeStrings === !1;
    this.decodeStrings = !M, this.defaultEncoding = O.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(ae) {
      q(E, ae);
    }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = O.emitClose !== !1, this.autoDestroy = !!O.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new r(this);
  }
  R.prototype.getBuffer = function() {
    for (var E = this.bufferedRequest, G = []; E; )
      G.push(E), E = E.next;
    return G;
  }, (function() {
    try {
      Object.defineProperty(R.prototype, "buffer", { get: a.deprecate(function() {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
    } catch {
    }
  })();
  var D;
  typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (D = Function.prototype[Symbol.hasInstance], Object.defineProperty(k, Symbol.hasInstance, { value: function(E) {
    return D.call(this, E) ? !0 : this !== k ? !1 : E && E._writableState instanceof R;
  } })) : D = function(E) {
    return E instanceof this;
  };
  function k(O) {
    n = n || or();
    var E = this instanceof n;
    if (!E && !D.call(k, this)) return new k(O);
    this._writableState = new R(O, this, E), this.writable = !0, O && (typeof O.write == "function" && (this._write = O.write), typeof O.writev == "function" && (this._writev = O.writev), typeof O.destroy == "function" && (this._destroy = O.destroy), typeof O.final == "function" && (this._final = O.final)), i.call(this);
  }
  k.prototype.pipe = function() {
    b(this, new w());
  };
  function j(O, E) {
    var G = new C();
    b(O, G), _e.nextTick(E, G);
  }
  function Q(O, E, G, M) {
    var ae;
    return G === null ? ae = new T() : typeof G != "string" && !E.objectMode && (ae = new p("chunk", ["string", "Buffer"], G)), ae ? (b(O, ae), _e.nextTick(M, ae), !1) : !0;
  }
  k.prototype.write = function(O, E, G) {
    var M = this._writableState, ae = !1, P = !M.objectMode && u(O);
    return P && !s.isBuffer(O) && (O = l(O)), typeof E == "function" && (G = E, E = null), P ? E = "buffer" : E || (E = M.defaultEncoding), typeof G != "function" && (G = g), M.ending ? j(this, G) : (P || Q(this, M, O, G)) && (M.pendingcb++, ae = W(this, M, P, O, E, G)), ae;
  }, k.prototype.cork = function() {
    this._writableState.corked++;
  }, k.prototype.uncork = function() {
    var O = this._writableState;
    O.corked && (O.corked--, !O.writing && !O.corked && !O.bufferProcessing && O.bufferedRequest && ee(this, O));
  }, k.prototype.setDefaultEncoding = function(E) {
    if (typeof E == "string" && (E = E.toLowerCase()), !([
      "hex",
      "utf8",
      "utf-8",
      "ascii",
      "binary",
      "base64",
      "ucs2",
      "ucs-2",
      "utf16le",
      "utf-16le",
      "raw"
    ].indexOf((E + "").toLowerCase()) > -1)) throw new I(E);
    return this._writableState.defaultEncoding = E, this;
  }, Object.defineProperty(k.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  });
  function L(O, E, G) {
    return !O.objectMode && O.decodeStrings !== !1 && typeof E == "string" && (E = s.from(E, G)), E;
  }
  Object.defineProperty(k.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function W(O, E, G, M, ae, P) {
    if (!G) {
      var U = L(E, M, ae);
      M !== U && (G = !0, ae = "buffer", M = U);
    }
    var x = E.objectMode ? 1 : M.length;
    E.length += x;
    var $ = E.length < E.highWaterMark;
    if ($ || (E.needDrain = !0), E.writing || E.corked) {
      var N = E.lastBufferedRequest;
      E.lastBufferedRequest = {
        chunk: M,
        encoding: ae,
        isBuf: G,
        callback: P,
        next: null
      }, N ? N.next = E.lastBufferedRequest : E.bufferedRequest = E.lastBufferedRequest, E.bufferedRequestCount += 1;
    } else A(O, E, !1, x, M, ae, P);
    return $;
  }
  function A(O, E, G, M, ae, P, U) {
    E.writelen = M, E.writecb = U, E.writing = !0, E.sync = !0, E.destroyed ? E.onwrite(new S("write")) : G ? O._writev(ae, E.onwrite) : O._write(ae, P, E.onwrite), E.sync = !1;
  }
  function z(O, E, G, M, ae) {
    --E.pendingcb, G ? (_e.nextTick(ae, M), _e.nextTick(J, O, E), O._writableState.errorEmitted = !0, b(O, M)) : (ae(M), O._writableState.errorEmitted = !0, b(O, M), J(O, E));
  }
  function Z(O) {
    O.writing = !1, O.writecb = null, O.length -= O.writelen, O.writelen = 0;
  }
  function q(O, E) {
    var G = O._writableState, M = G.sync, ae = G.writecb;
    if (typeof ae != "function") throw new y();
    if (Z(G), E) z(O, G, M, E, ae);
    else {
      var P = V(G) || O.destroyed;
      !P && !G.corked && !G.bufferProcessing && G.bufferedRequest && ee(O, G), M ? _e.nextTick(ie, O, G, P, ae) : ie(O, G, P, ae);
    }
  }
  function ie(O, E, G, M) {
    G || X(O, E), E.pendingcb--, M(), J(O, E);
  }
  function X(O, E) {
    E.length === 0 && E.needDrain && (E.needDrain = !1, O.emit("drain"));
  }
  function ee(O, E) {
    E.bufferProcessing = !0;
    var G = E.bufferedRequest;
    if (O._writev && G && G.next) {
      var M = E.bufferedRequestCount, ae = new Array(M), P = E.corkedRequestsFree;
      P.entry = G;
      for (var U = 0, x = !0; G; )
        ae[U] = G, G.isBuf || (x = !1), G = G.next, U += 1;
      ae.allBuffers = x, A(O, E, !0, E.length, ae, "", P.finish), E.pendingcb++, E.lastBufferedRequest = null, P.next ? (E.corkedRequestsFree = P.next, P.next = null) : E.corkedRequestsFree = new r(E), E.bufferedRequestCount = 0;
    } else {
      for (; G; ) {
        var $ = G.chunk, N = G.encoding, c = G.callback;
        if (A(O, E, !1, E.objectMode ? 1 : $.length, $, N, c), G = G.next, E.bufferedRequestCount--, E.writing) break;
      }
      G === null && (E.lastBufferedRequest = null);
    }
    E.bufferedRequest = G, E.bufferProcessing = !1;
  }
  k.prototype._write = function(O, E, G) {
    G(new v("_write()"));
  }, k.prototype._writev = null, k.prototype.end = function(O, E, G) {
    var M = this._writableState;
    return typeof O == "function" ? (G = O, O = null, E = null) : typeof E == "function" && (G = E, E = null), O != null && this.write(O, E), M.corked && (M.corked = 1, this.uncork()), M.ending || re(this, M, G), this;
  }, Object.defineProperty(k.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function V(O) {
    return O.ending && O.length === 0 && O.bufferedRequest === null && !O.finished && !O.writing;
  }
  function F(O, E) {
    O._final(function(G) {
      E.pendingcb--, G && b(O, G), E.prefinished = !0, O.emit("prefinish"), J(O, E);
    });
  }
  function Y(O, E) {
    !E.prefinished && !E.finalCalled && (typeof O._final == "function" && !E.destroyed ? (E.pendingcb++, E.finalCalled = !0, _e.nextTick(F, O, E)) : (E.prefinished = !0, O.emit("prefinish")));
  }
  function J(O, E) {
    var G = V(E);
    if (G && (Y(O, E), E.pendingcb === 0 && (E.finished = !0, O.emit("finish"), E.autoDestroy))) {
      var M = O._readableState;
      (!M || M.autoDestroy && M.endEmitted) && O.destroy();
    }
    return G;
  }
  function re(O, E, G) {
    E.ending = !0, J(O, E), G && (E.finished ? _e.nextTick(G) : O.once("finish", G)), E.ended = !0, O.writable = !1;
  }
  function ve(O, E, G) {
    var M = O.entry;
    for (O.entry = null; M; ) {
      var ae = M.callback;
      E.pendingcb--, ae(G), M = M.next;
    }
    E.corkedRequestsFree.next = O;
  }
  Object.defineProperty(k.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._writableState === void 0 ? !1 : this._writableState.destroyed;
    },
    set: function(E) {
      this._writableState && (this._writableState.destroyed = E);
    }
  }), k.prototype.destroy = h.destroy, k.prototype._undestroy = h.undestroy, k.prototype._destroy = function(O, E) {
    E(O);
  };
})), or = /* @__PURE__ */ he(((e, t) => {
  Nt();
  var r = Object.keys || function(m) {
    var d = [];
    for (var p in m) d.push(p);
    return d;
  };
  t.exports = l;
  var n = no(), a = ro();
  It()(l, n);
  for (var i = r(a.prototype), s = 0; s < i.length; s++) {
    var o = i[s];
    l.prototype[o] || (l.prototype[o] = a.prototype[o]);
  }
  function l(m) {
    if (!(this instanceof l)) return new l(m);
    n.call(this, m), a.call(this, m), this.allowHalfOpen = !0, m && (m.readable === !1 && (this.readable = !1), m.writable === !1 && (this.writable = !1), m.allowHalfOpen === !1 && (this.allowHalfOpen = !1, this.once("end", u)));
  }
  Object.defineProperty(l.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  }), Object.defineProperty(l.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  }), Object.defineProperty(l.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function u() {
    this._writableState.ended || _e.nextTick(h, this);
  }
  function h(m) {
    m.end();
  }
  Object.defineProperty(l.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(d) {
      this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = d, this._writableState.destroyed = d);
    }
  });
})), hc = /* @__PURE__ */ he(((e, t) => {
  var r = Cn(), n = r.Buffer;
  function a(s, o) {
    for (var l in s) o[l] = s[l];
  }
  n.from && n.alloc && n.allocUnsafe && n.allocUnsafeSlow ? t.exports = r : (a(r, e), e.Buffer = i);
  function i(s, o, l) {
    return n(s, o, l);
  }
  a(n, i), i.from = function(s, o, l) {
    if (typeof s == "number") throw new TypeError("Argument must not be a number");
    return n(s, o, l);
  }, i.alloc = function(s, o, l) {
    if (typeof s != "number") throw new TypeError("Argument must be a number");
    var u = n(s);
    return o !== void 0 ? typeof l == "string" ? u.fill(o, l) : u.fill(o) : u.fill(0), u;
  }, i.allocUnsafe = function(s) {
    if (typeof s != "number") throw new TypeError("Argument must be a number");
    return n(s);
  }, i.allocUnsafeSlow = function(s) {
    if (typeof s != "number") throw new TypeError("Argument must be a number");
    return r.SlowBuffer(s);
  };
})), wa = /* @__PURE__ */ he(((e) => {
  var t = hc().Buffer, r = t.isEncoding || function(T) {
    switch (T = "" + T, T && T.toLowerCase()) {
      case "hex":
      case "utf8":
      case "utf-8":
      case "ascii":
      case "binary":
      case "base64":
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
      case "raw":
        return !0;
      default:
        return !1;
    }
  };
  function n(T) {
    if (!T) return "utf8";
    for (var C; ; ) switch (T) {
      case "utf8":
      case "utf-8":
        return "utf8";
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return "utf16le";
      case "latin1":
      case "binary":
        return "latin1";
      case "base64":
      case "ascii":
      case "hex":
        return T;
      default:
        if (C) return;
        T = ("" + T).toLowerCase(), C = !0;
    }
  }
  function a(T) {
    var C = n(T);
    if (typeof C != "string" && (t.isEncoding === r || !r(T))) throw new Error("Unknown encoding: " + T);
    return C || T;
  }
  e.StringDecoder = i;
  function i(T) {
    this.encoding = a(T);
    var C;
    switch (this.encoding) {
      case "utf16le":
        this.text = d, this.end = p, C = 4;
        break;
      case "utf8":
        this.fillLast = u, C = 4;
        break;
      case "base64":
        this.text = v, this.end = y, C = 3;
        break;
      default:
        this.write = w, this.end = S;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = t.allocUnsafe(C);
  }
  i.prototype.write = function(T) {
    if (T.length === 0) return "";
    var C, I;
    if (this.lastNeed) {
      if (C = this.fillLast(T), C === void 0) return "";
      I = this.lastNeed, this.lastNeed = 0;
    } else I = 0;
    return I < T.length ? C ? C + this.text(T, I) : this.text(T, I) : C || "";
  }, i.prototype.end = m, i.prototype.text = h, i.prototype.fillLast = function(T) {
    if (this.lastNeed <= T.length)
      return T.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    T.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, T.length), this.lastNeed -= T.length;
  };
  function s(T) {
    return T <= 127 ? 0 : T >> 5 === 6 ? 2 : T >> 4 === 14 ? 3 : T >> 3 === 30 ? 4 : T >> 6 === 2 ? -1 : -2;
  }
  function o(T, C, I) {
    var b = C.length - 1;
    if (b < I) return 0;
    var g = s(C[b]);
    return g >= 0 ? (g > 0 && (T.lastNeed = g - 1), g) : --b < I || g === -2 ? 0 : (g = s(C[b]), g >= 0 ? (g > 0 && (T.lastNeed = g - 2), g) : --b < I || g === -2 ? 0 : (g = s(C[b]), g >= 0 ? (g > 0 && (g === 2 ? g = 0 : T.lastNeed = g - 3), g) : 0));
  }
  function l(T, C, I) {
    if ((C[0] & 192) !== 128)
      return T.lastNeed = 0, "\uFFFD";
    if (T.lastNeed > 1 && C.length > 1) {
      if ((C[1] & 192) !== 128)
        return T.lastNeed = 1, "\uFFFD";
      if (T.lastNeed > 2 && C.length > 2 && (C[2] & 192) !== 128)
        return T.lastNeed = 2, "\uFFFD";
    }
  }
  function u(T) {
    var C = this.lastTotal - this.lastNeed, I = l(this, T, C);
    if (I !== void 0) return I;
    if (this.lastNeed <= T.length)
      return T.copy(this.lastChar, C, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    T.copy(this.lastChar, C, 0, T.length), this.lastNeed -= T.length;
  }
  function h(T, C) {
    var I = o(this, T, C);
    if (!this.lastNeed) return T.toString("utf8", C);
    this.lastTotal = I;
    var b = T.length - (I - this.lastNeed);
    return T.copy(this.lastChar, 0, b), T.toString("utf8", C, b);
  }
  function m(T) {
    var C = T && T.length ? this.write(T) : "";
    return this.lastNeed ? C + "\uFFFD" : C;
  }
  function d(T, C) {
    if ((T.length - C) % 2 === 0) {
      var I = T.toString("utf16le", C);
      if (I) {
        var b = I.charCodeAt(I.length - 1);
        if (b >= 55296 && b <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = T[T.length - 2], this.lastChar[1] = T[T.length - 1], I.slice(0, -1);
      }
      return I;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = T[T.length - 1], T.toString("utf16le", C, T.length - 1);
  }
  function p(T) {
    var C = T && T.length ? this.write(T) : "";
    if (this.lastNeed) {
      var I = this.lastTotal - this.lastNeed;
      return C + this.lastChar.toString("utf16le", 0, I);
    }
    return C;
  }
  function v(T, C) {
    var I = (T.length - C) % 3;
    return I === 0 ? T.toString("base64", C) : (this.lastNeed = 3 - I, this.lastTotal = 3, I === 1 ? this.lastChar[0] = T[T.length - 1] : (this.lastChar[0] = T[T.length - 2], this.lastChar[1] = T[T.length - 1]), T.toString("base64", C, T.length - I));
  }
  function y(T) {
    var C = T && T.length ? this.write(T) : "";
    return this.lastNeed ? C + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : C;
  }
  function w(T) {
    return T.toString(this.encoding);
  }
  function S(T) {
    return T && T.length ? this.write(T) : "";
  }
})), Wa = /* @__PURE__ */ he(((e, t) => {
  var r = mr().codes.ERR_STREAM_PREMATURE_CLOSE;
  function n(o) {
    var l = !1;
    return function() {
      if (!l) {
        l = !0;
        for (var u = arguments.length, h = new Array(u), m = 0; m < u; m++) h[m] = arguments[m];
        o.apply(this, h);
      }
    };
  }
  function a() {
  }
  function i(o) {
    return o.setHeader && typeof o.abort == "function";
  }
  function s(o, l, u) {
    if (typeof l == "function") return s(o, null, l);
    l || (l = {}), u = n(u || a);
    var h = l.readable || l.readable !== !1 && o.readable, m = l.writable || l.writable !== !1 && o.writable, d = function() {
      o.writable || v();
    }, p = o._writableState && o._writableState.finished, v = function() {
      m = !1, p = !0, h || u.call(o);
    }, y = o._readableState && o._readableState.endEmitted, w = function() {
      h = !1, y = !0, m || u.call(o);
    }, S = function(b) {
      u.call(o, b);
    }, T = function() {
      var b;
      if (h && !y)
        return (!o._readableState || !o._readableState.ended) && (b = new r()), u.call(o, b);
      if (m && !p)
        return (!o._writableState || !o._writableState.ended) && (b = new r()), u.call(o, b);
    }, C = function() {
      o.req.on("finish", v);
    };
    return i(o) ? (o.on("complete", v), o.on("abort", T), o.req ? C() : o.on("request", C)) : m && !o._writableState && (o.on("end", d), o.on("close", d)), o.on("end", w), o.on("finish", v), l.error !== !1 && o.on("error", S), o.on("close", T), function() {
      o.removeListener("complete", v), o.removeListener("abort", T), o.removeListener("request", C), o.req && o.req.removeListener("finish", v), o.removeListener("end", d), o.removeListener("close", d), o.removeListener("finish", v), o.removeListener("end", w), o.removeListener("error", S), o.removeListener("close", T);
    };
  }
  t.exports = s;
})), fc = /* @__PURE__ */ he(((e, t) => {
  Nt();
  var r;
  function n(I, b, g) {
    return b = a(b), b in I ? Object.defineProperty(I, b, {
      value: g,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : I[b] = g, I;
  }
  function a(I) {
    var b = i(I, "string");
    return typeof b == "symbol" ? b : String(b);
  }
  function i(I, b) {
    if (typeof I != "object" || I === null) return I;
    var g = I[Symbol.toPrimitive];
    if (g !== void 0) {
      var R = g.call(I, b || "default");
      if (typeof R != "object") return R;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (b === "string" ? String : Number)(I);
  }
  var s = Wa(), o = /* @__PURE__ */ Symbol("lastResolve"), l = /* @__PURE__ */ Symbol("lastReject"), u = /* @__PURE__ */ Symbol("error"), h = /* @__PURE__ */ Symbol("ended"), m = /* @__PURE__ */ Symbol("lastPromise"), d = /* @__PURE__ */ Symbol("handlePromise"), p = /* @__PURE__ */ Symbol("stream");
  function v(I, b) {
    return {
      value: I,
      done: b
    };
  }
  function y(I) {
    var b = I[o];
    if (b !== null) {
      var g = I[p].read();
      g !== null && (I[m] = null, I[o] = null, I[l] = null, b(v(g, !1)));
    }
  }
  function w(I) {
    _e.nextTick(y, I);
  }
  function S(I, b) {
    return function(g, R) {
      I.then(function() {
        if (b[h]) {
          g(v(void 0, !0));
          return;
        }
        b[d](g, R);
      }, R);
    };
  }
  var T = Object.getPrototypeOf(function() {
  }), C = Object.setPrototypeOf((r = {
    get stream() {
      return this[p];
    },
    next: function() {
      var b = this, g = this[u];
      if (g !== null) return Promise.reject(g);
      if (this[h]) return Promise.resolve(v(void 0, !0));
      if (this[p].destroyed) return new Promise(function(j, Q) {
        _e.nextTick(function() {
          b[u] ? Q(b[u]) : j(v(void 0, !0));
        });
      });
      var R = this[m], D;
      if (R) D = new Promise(S(R, this));
      else {
        var k = this[p].read();
        if (k !== null) return Promise.resolve(v(k, !1));
        D = new Promise(this[d]);
      }
      return this[m] = D, D;
    }
  }, n(r, Symbol.asyncIterator, function() {
    return this;
  }), n(r, "return", function() {
    var b = this;
    return new Promise(function(g, R) {
      b[p].destroy(null, function(D) {
        if (D) {
          R(D);
          return;
        }
        g(v(void 0, !0));
      });
    });
  }), r), T);
  t.exports = function(b) {
    var g, R = Object.create(C, (g = {}, n(g, p, {
      value: b,
      writable: !0
    }), n(g, o, {
      value: null,
      writable: !0
    }), n(g, l, {
      value: null,
      writable: !0
    }), n(g, u, {
      value: null,
      writable: !0
    }), n(g, h, {
      value: b._readableState.endEmitted,
      writable: !0
    }), n(g, d, {
      value: function(k, j) {
        var Q = R[p].read();
        Q ? (R[m] = null, R[o] = null, R[l] = null, k(v(Q, !1))) : (R[o] = k, R[l] = j);
      },
      writable: !0
    }), g));
    return R[m] = null, s(b, function(D) {
      if (D && D.code !== "ERR_STREAM_PREMATURE_CLOSE") {
        var k = R[l];
        k !== null && (R[m] = null, R[o] = null, R[l] = null, k(D)), R[u] = D;
        return;
      }
      var j = R[o];
      j !== null && (R[m] = null, R[o] = null, R[l] = null, j(v(void 0, !0))), R[h] = !0;
    }), b.on("readable", w.bind(null, R)), R;
  };
})), pc = /* @__PURE__ */ he(((e, t) => {
  t.exports = function() {
    throw new Error("Readable.from is not available in the browser");
  };
})), no = /* @__PURE__ */ he(((e, t) => {
  dr(), Nt(), t.exports = j;
  var r;
  j.ReadableState = k, Ua().EventEmitter;
  var n = function(U, x) {
    return U.listeners(x).length;
  }, a = Ws(), i = Cn().Buffer, s = (typeof We < "u" ? We : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function o(P) {
    return i.from(P);
  }
  function l(P) {
    return i.isBuffer(P) || P instanceof s;
  }
  var u = Qs(), h;
  u && u.debuglog ? h = u.debuglog("stream") : h = function() {
  };
  var m = uc(), d = eo(), p = to().getHighWaterMark, v = mr().codes, y = v.ERR_INVALID_ARG_TYPE, w = v.ERR_STREAM_PUSH_AFTER_EOF, S = v.ERR_METHOD_NOT_IMPLEMENTED, T = v.ERR_STREAM_UNSHIFT_AFTER_END_EVENT, C, I, b;
  It()(j, a);
  var g = d.errorOrDestroy, R = [
    "error",
    "close",
    "destroy",
    "pause",
    "resume"
  ];
  function D(P, U, x) {
    if (typeof P.prependListener == "function") return P.prependListener(U, x);
    !P._events || !P._events[U] ? P.on(U, x) : Array.isArray(P._events[U]) ? P._events[U].unshift(x) : P._events[U] = [x, P._events[U]];
  }
  function k(P, U, x) {
    r = r || or(), P = P || {}, typeof x != "boolean" && (x = U instanceof r), this.objectMode = !!P.objectMode, x && (this.objectMode = this.objectMode || !!P.readableObjectMode), this.highWaterMark = p(this, P, "readableHighWaterMark", x), this.buffer = new m(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = P.emitClose !== !1, this.autoDestroy = !!P.autoDestroy, this.destroyed = !1, this.defaultEncoding = P.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, P.encoding && (C || (C = wa().StringDecoder), this.decoder = new C(P.encoding), this.encoding = P.encoding);
  }
  function j(P) {
    if (r = r || or(), !(this instanceof j)) return new j(P);
    var U = this instanceof r;
    this._readableState = new k(P, this, U), this.readable = !0, P && (typeof P.read == "function" && (this._read = P.read), typeof P.destroy == "function" && (this._destroy = P.destroy)), a.call(this);
  }
  Object.defineProperty(j.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 ? !1 : this._readableState.destroyed;
    },
    set: function(U) {
      this._readableState && (this._readableState.destroyed = U);
    }
  }), j.prototype.destroy = d.destroy, j.prototype._undestroy = d.undestroy, j.prototype._destroy = function(P, U) {
    U(P);
  }, j.prototype.push = function(P, U) {
    var x = this._readableState, $;
    return x.objectMode ? $ = !0 : typeof P == "string" && (U = U || x.defaultEncoding, U !== x.encoding && (P = i.from(P, U), U = ""), $ = !0), Q(this, P, U, !1, $);
  }, j.prototype.unshift = function(P) {
    return Q(this, P, null, !0, !1);
  };
  function Q(P, U, x, $, N) {
    h("readableAddChunk", U);
    var c = P._readableState;
    if (U === null)
      c.reading = !1, q(P, c);
    else {
      var f;
      if (N || (f = W(c, U)), f) g(P, f);
      else if (c.objectMode || U && U.length > 0)
        if (typeof U != "string" && !c.objectMode && Object.getPrototypeOf(U) !== i.prototype && (U = o(U)), $) c.endEmitted ? g(P, new T()) : L(P, c, U, !0);
        else if (c.ended) g(P, new w());
        else {
          if (c.destroyed) return !1;
          c.reading = !1, c.decoder && !x ? (U = c.decoder.write(U), c.objectMode || U.length !== 0 ? L(P, c, U, !1) : ee(P, c)) : L(P, c, U, !1);
        }
      else $ || (c.reading = !1, ee(P, c));
    }
    return !c.ended && (c.length < c.highWaterMark || c.length === 0);
  }
  function L(P, U, x, $) {
    U.flowing && U.length === 0 && !U.sync ? (U.awaitDrain = 0, P.emit("data", x)) : (U.length += U.objectMode ? 1 : x.length, $ ? U.buffer.unshift(x) : U.buffer.push(x), U.needReadable && ie(P)), ee(P, U);
  }
  function W(P, U) {
    var x;
    return !l(U) && typeof U != "string" && U !== void 0 && !P.objectMode && (x = new y("chunk", [
      "string",
      "Buffer",
      "Uint8Array"
    ], U)), x;
  }
  j.prototype.isPaused = function() {
    return this._readableState.flowing === !1;
  }, j.prototype.setEncoding = function(P) {
    C || (C = wa().StringDecoder);
    var U = new C(P);
    this._readableState.decoder = U, this._readableState.encoding = this._readableState.decoder.encoding;
    for (var x = this._readableState.buffer.head, $ = ""; x !== null; )
      $ += U.write(x.data), x = x.next;
    return this._readableState.buffer.clear(), $ !== "" && this._readableState.buffer.push($), this._readableState.length = $.length, this;
  };
  var A = 1073741824;
  function z(P) {
    return P >= A ? P = A : (P--, P |= P >>> 1, P |= P >>> 2, P |= P >>> 4, P |= P >>> 8, P |= P >>> 16, P++), P;
  }
  function Z(P, U) {
    return P <= 0 || U.length === 0 && U.ended ? 0 : U.objectMode ? 1 : P !== P ? U.flowing && U.length ? U.buffer.head.data.length : U.length : (P > U.highWaterMark && (U.highWaterMark = z(P)), P <= U.length ? P : U.ended ? U.length : (U.needReadable = !0, 0));
  }
  j.prototype.read = function(P) {
    h("read", P), P = parseInt(P, 10);
    var U = this._readableState, x = P;
    if (P !== 0 && (U.emittedReadable = !1), P === 0 && U.needReadable && ((U.highWaterMark !== 0 ? U.length >= U.highWaterMark : U.length > 0) || U.ended))
      return h("read: emitReadable", U.length, U.ended), U.length === 0 && U.ended ? G(this) : ie(this), null;
    if (P = Z(P, U), P === 0 && U.ended)
      return U.length === 0 && G(this), null;
    var $ = U.needReadable;
    h("need readable", $), (U.length === 0 || U.length - P < U.highWaterMark) && ($ = !0, h("length less than watermark", $)), U.ended || U.reading ? ($ = !1, h("reading or ended", $)) : $ && (h("do read"), U.reading = !0, U.sync = !0, U.length === 0 && (U.needReadable = !0), this._read(U.highWaterMark), U.sync = !1, U.reading || (P = Z(x, U)));
    var N;
    return P > 0 ? N = E(P, U) : N = null, N === null ? (U.needReadable = U.length <= U.highWaterMark, P = 0) : (U.length -= P, U.awaitDrain = 0), U.length === 0 && (U.ended || (U.needReadable = !0), x !== P && U.ended && G(this)), N !== null && this.emit("data", N), N;
  };
  function q(P, U) {
    if (h("onEofChunk"), !U.ended) {
      if (U.decoder) {
        var x = U.decoder.end();
        x && x.length && (U.buffer.push(x), U.length += U.objectMode ? 1 : x.length);
      }
      U.ended = !0, U.sync ? ie(P) : (U.needReadable = !1, U.emittedReadable || (U.emittedReadable = !0, X(P)));
    }
  }
  function ie(P) {
    var U = P._readableState;
    h("emitReadable", U.needReadable, U.emittedReadable), U.needReadable = !1, U.emittedReadable || (h("emitReadable", U.flowing), U.emittedReadable = !0, _e.nextTick(X, P));
  }
  function X(P) {
    var U = P._readableState;
    h("emitReadable_", U.destroyed, U.length, U.ended), !U.destroyed && (U.length || U.ended) && (P.emit("readable"), U.emittedReadable = !1), U.needReadable = !U.flowing && !U.ended && U.length <= U.highWaterMark, O(P);
  }
  function ee(P, U) {
    U.readingMore || (U.readingMore = !0, _e.nextTick(V, P, U));
  }
  function V(P, U) {
    for (; !U.reading && !U.ended && (U.length < U.highWaterMark || U.flowing && U.length === 0); ) {
      var x = U.length;
      if (h("maybeReadMore read 0"), P.read(0), x === U.length) break;
    }
    U.readingMore = !1;
  }
  j.prototype._read = function(P) {
    g(this, new S("_read()"));
  }, j.prototype.pipe = function(P, U) {
    var x = this, $ = this._readableState;
    switch ($.pipesCount) {
      case 0:
        $.pipes = P;
        break;
      case 1:
        $.pipes = [$.pipes, P];
        break;
      default:
        $.pipes.push(P);
        break;
    }
    $.pipesCount += 1, h("pipe count=%d opts=%j", $.pipesCount, U);
    var N = (!U || U.end !== !1) && P !== _e.stdout && P !== _e.stderr ? f : pe;
    $.endEmitted ? _e.nextTick(N) : x.once("end", N), P.on("unpipe", c);
    function c(be, Se) {
      h("onunpipe"), be === x && Se && Se.hasUnpiped === !1 && (Se.hasUnpiped = !0, K());
    }
    function f() {
      h("onend"), P.end();
    }
    var _ = F(x);
    P.on("drain", _);
    var B = !1;
    function K() {
      h("cleanup"), P.removeListener("close", ue), P.removeListener("finish", le), P.removeListener("drain", _), P.removeListener("error", se), P.removeListener("unpipe", c), x.removeListener("end", f), x.removeListener("end", pe), x.removeListener("data", H), B = !0, $.awaitDrain && (!P._writableState || P._writableState.needDrain) && _();
    }
    x.on("data", H);
    function H(be) {
      h("ondata");
      var Se = P.write(be);
      h("dest.write", Se), Se === !1 && (($.pipesCount === 1 && $.pipes === P || $.pipesCount > 1 && ae($.pipes, P) !== -1) && !B && (h("false write response, pause", $.awaitDrain), $.awaitDrain++), x.pause());
    }
    function se(be) {
      h("onerror", be), pe(), P.removeListener("error", se), n(P, "error") === 0 && g(P, be);
    }
    D(P, "error", se);
    function ue() {
      P.removeListener("finish", le), pe();
    }
    P.once("close", ue);
    function le() {
      h("onfinish"), P.removeListener("close", ue), pe();
    }
    P.once("finish", le);
    function pe() {
      h("unpipe"), x.unpipe(P);
    }
    return P.emit("pipe", x), $.flowing || (h("pipe resume"), x.resume()), P;
  };
  function F(P) {
    return function() {
      var x = P._readableState;
      h("pipeOnDrain", x.awaitDrain), x.awaitDrain && x.awaitDrain--, x.awaitDrain === 0 && n(P, "data") && (x.flowing = !0, O(P));
    };
  }
  j.prototype.unpipe = function(P) {
    var U = this._readableState, x = { hasUnpiped: !1 };
    if (U.pipesCount === 0) return this;
    if (U.pipesCount === 1)
      return P && P !== U.pipes ? this : (P || (P = U.pipes), U.pipes = null, U.pipesCount = 0, U.flowing = !1, P && P.emit("unpipe", this, x), this);
    if (!P) {
      var $ = U.pipes, N = U.pipesCount;
      U.pipes = null, U.pipesCount = 0, U.flowing = !1;
      for (var c = 0; c < N; c++) $[c].emit("unpipe", this, { hasUnpiped: !1 });
      return this;
    }
    var f = ae(U.pipes, P);
    return f === -1 ? this : (U.pipes.splice(f, 1), U.pipesCount -= 1, U.pipesCount === 1 && (U.pipes = U.pipes[0]), P.emit("unpipe", this, x), this);
  }, j.prototype.on = function(P, U) {
    var x = a.prototype.on.call(this, P, U), $ = this._readableState;
    return P === "data" ? ($.readableListening = this.listenerCount("readable") > 0, $.flowing !== !1 && this.resume()) : P === "readable" && !$.endEmitted && !$.readableListening && ($.readableListening = $.needReadable = !0, $.flowing = !1, $.emittedReadable = !1, h("on readable", $.length, $.reading), $.length ? ie(this) : $.reading || _e.nextTick(J, this)), x;
  }, j.prototype.addListener = j.prototype.on, j.prototype.removeListener = function(P, U) {
    var x = a.prototype.removeListener.call(this, P, U);
    return P === "readable" && _e.nextTick(Y, this), x;
  }, j.prototype.removeAllListeners = function(P) {
    var U = a.prototype.removeAllListeners.apply(this, arguments);
    return (P === "readable" || P === void 0) && _e.nextTick(Y, this), U;
  };
  function Y(P) {
    var U = P._readableState;
    U.readableListening = P.listenerCount("readable") > 0, U.resumeScheduled && !U.paused ? U.flowing = !0 : P.listenerCount("data") > 0 && P.resume();
  }
  function J(P) {
    h("readable nexttick read 0"), P.read(0);
  }
  j.prototype.resume = function() {
    var P = this._readableState;
    return P.flowing || (h("resume"), P.flowing = !P.readableListening, re(this, P)), P.paused = !1, this;
  };
  function re(P, U) {
    U.resumeScheduled || (U.resumeScheduled = !0, _e.nextTick(ve, P, U));
  }
  function ve(P, U) {
    h("resume", U.reading), U.reading || P.read(0), U.resumeScheduled = !1, P.emit("resume"), O(P), U.flowing && !U.reading && P.read(0);
  }
  j.prototype.pause = function() {
    return h("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (h("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this;
  };
  function O(P) {
    var U = P._readableState;
    for (h("flow", U.flowing); U.flowing && P.read() !== null; ) ;
  }
  j.prototype.wrap = function(P) {
    var U = this, x = this._readableState, $ = !1;
    P.on("end", function() {
      if (h("wrapped end"), x.decoder && !x.ended) {
        var f = x.decoder.end();
        f && f.length && U.push(f);
      }
      U.push(null);
    }), P.on("data", function(f) {
      h("wrapped data"), x.decoder && (f = x.decoder.write(f)), !(x.objectMode && f == null) && (!x.objectMode && (!f || !f.length) || U.push(f) || ($ = !0, P.pause()));
    });
    for (var N in P) this[N] === void 0 && typeof P[N] == "function" && (this[N] = /* @__PURE__ */ (function(_) {
      return function() {
        return P[_].apply(P, arguments);
      };
    })(N));
    for (var c = 0; c < R.length; c++) P.on(R[c], this.emit.bind(this, R[c]));
    return this._read = function(f) {
      h("wrapped _read", f), $ && ($ = !1, P.resume());
    }, this;
  }, typeof Symbol == "function" && (j.prototype[Symbol.asyncIterator] = function() {
    return I === void 0 && (I = fc()), I(this);
  }), Object.defineProperty(j.prototype, "readableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._readableState.highWaterMark;
    }
  }), Object.defineProperty(j.prototype, "readableBuffer", {
    enumerable: !1,
    get: function() {
      return this._readableState && this._readableState.buffer;
    }
  }), Object.defineProperty(j.prototype, "readableFlowing", {
    enumerable: !1,
    get: function() {
      return this._readableState.flowing;
    },
    set: function(U) {
      this._readableState && (this._readableState.flowing = U);
    }
  }), j._fromList = E, Object.defineProperty(j.prototype, "readableLength", {
    enumerable: !1,
    get: function() {
      return this._readableState.length;
    }
  });
  function E(P, U) {
    if (U.length === 0) return null;
    var x;
    return U.objectMode ? x = U.buffer.shift() : !P || P >= U.length ? (U.decoder ? x = U.buffer.join("") : U.buffer.length === 1 ? x = U.buffer.first() : x = U.buffer.concat(U.length), U.buffer.clear()) : x = U.buffer.consume(P, U.decoder), x;
  }
  function G(P) {
    var U = P._readableState;
    h("endReadable", U.endEmitted), U.endEmitted || (U.ended = !0, _e.nextTick(M, U, P));
  }
  function M(P, U) {
    if (h("endReadableNT", P.endEmitted, P.length), !P.endEmitted && P.length === 0 && (P.endEmitted = !0, U.readable = !1, U.emit("end"), P.autoDestroy)) {
      var x = U._writableState;
      (!x || x.autoDestroy && x.finished) && U.destroy();
    }
  }
  typeof Symbol == "function" && (j.from = function(P, U) {
    return b === void 0 && (b = pc()), b(j, P, U);
  });
  function ae(P, U) {
    for (var x = 0, $ = P.length; x < $; x++) if (P[x] === U) return x;
    return -1;
  }
})), ao = /* @__PURE__ */ he(((e, t) => {
  t.exports = u;
  var r = mr().codes, n = r.ERR_METHOD_NOT_IMPLEMENTED, a = r.ERR_MULTIPLE_CALLBACK, i = r.ERR_TRANSFORM_ALREADY_TRANSFORMING, s = r.ERR_TRANSFORM_WITH_LENGTH_0, o = or();
  It()(u, o);
  function l(d, p) {
    var v = this._transformState;
    v.transforming = !1;
    var y = v.writecb;
    if (y === null) return this.emit("error", new a());
    v.writechunk = null, v.writecb = null, p != null && this.push(p), y(d);
    var w = this._readableState;
    w.reading = !1, (w.needReadable || w.length < w.highWaterMark) && this._read(w.highWaterMark);
  }
  function u(d) {
    if (!(this instanceof u)) return new u(d);
    o.call(this, d), this._transformState = {
      afterTransform: l.bind(this),
      needTransform: !1,
      transforming: !1,
      writecb: null,
      writechunk: null,
      writeencoding: null
    }, this._readableState.needReadable = !0, this._readableState.sync = !1, d && (typeof d.transform == "function" && (this._transform = d.transform), typeof d.flush == "function" && (this._flush = d.flush)), this.on("prefinish", h);
  }
  function h() {
    var d = this;
    typeof this._flush == "function" && !this._readableState.destroyed ? this._flush(function(p, v) {
      m(d, p, v);
    }) : m(this, null, null);
  }
  u.prototype.push = function(d, p) {
    return this._transformState.needTransform = !1, o.prototype.push.call(this, d, p);
  }, u.prototype._transform = function(d, p, v) {
    v(new n("_transform()"));
  }, u.prototype._write = function(d, p, v) {
    var y = this._transformState;
    if (y.writecb = v, y.writechunk = d, y.writeencoding = p, !y.transforming) {
      var w = this._readableState;
      (y.needTransform || w.needReadable || w.length < w.highWaterMark) && this._read(w.highWaterMark);
    }
  }, u.prototype._read = function(d) {
    var p = this._transformState;
    p.writechunk !== null && !p.transforming ? (p.transforming = !0, this._transform(p.writechunk, p.writeencoding, p.afterTransform)) : p.needTransform = !0;
  }, u.prototype._destroy = function(d, p) {
    o.prototype._destroy.call(this, d, function(v) {
      p(v);
    });
  };
  function m(d, p, v) {
    if (p) return d.emit("error", p);
    if (v != null && d.push(v), d._writableState.length) throw new s();
    if (d._transformState.transforming) throw new i();
    return d.push(null);
  }
})), dc = /* @__PURE__ */ he(((e, t) => {
  t.exports = n;
  var r = ao();
  It()(n, r);
  function n(a) {
    if (!(this instanceof n)) return new n(a);
    r.call(this, a);
  }
  n.prototype._transform = function(a, i, s) {
    s(null, a);
  };
})), mc = /* @__PURE__ */ he(((e, t) => {
  var r;
  function n(v) {
    var y = !1;
    return function() {
      y || (y = !0, v.apply(void 0, arguments));
    };
  }
  var a = mr().codes, i = a.ERR_MISSING_ARGS, s = a.ERR_STREAM_DESTROYED;
  function o(v) {
    if (v) throw v;
  }
  function l(v) {
    return v.setHeader && typeof v.abort == "function";
  }
  function u(v, y, w, S) {
    S = n(S);
    var T = !1;
    v.on("close", function() {
      T = !0;
    }), r === void 0 && (r = Wa()), r(v, {
      readable: y,
      writable: w
    }, function(I) {
      if (I) return S(I);
      T = !0, S();
    });
    var C = !1;
    return function(I) {
      if (!T && !C) {
        if (C = !0, l(v)) return v.abort();
        if (typeof v.destroy == "function") return v.destroy();
        S(I || new s("pipe"));
      }
    };
  }
  function h(v) {
    v();
  }
  function m(v, y) {
    return v.pipe(y);
  }
  function d(v) {
    return !v.length || typeof v[v.length - 1] != "function" ? o : v.pop();
  }
  function p() {
    for (var v = arguments.length, y = new Array(v), w = 0; w < v; w++) y[w] = arguments[w];
    var S = d(y);
    if (Array.isArray(y[0]) && (y = y[0]), y.length < 2) throw new i("streams");
    var T, C = y.map(function(I, b) {
      var g = b < y.length - 1;
      return u(I, g, b > 0, function(R) {
        T || (T = R), R && C.forEach(h), !g && (C.forEach(h), S(T));
      });
    });
    return y.reduce(m);
  }
  t.exports = p;
})), za = /* @__PURE__ */ he(((e, t) => {
  t.exports = n;
  var r = Ua().EventEmitter;
  It()(n, r), n.Readable = no(), n.Writable = ro(), n.Duplex = or(), n.Transform = ao(), n.PassThrough = dc(), n.finished = Wa(), n.pipeline = mc(), n.Stream = n;
  function n() {
    r.call(this);
  }
  n.prototype.pipe = function(a, i) {
    var s = this;
    function o(v) {
      a.writable && a.write(v) === !1 && s.pause && s.pause();
    }
    s.on("data", o);
    function l() {
      s.readable && s.resume && s.resume();
    }
    a.on("drain", l), !a._isStdio && (!i || i.end !== !1) && (s.on("end", h), s.on("close", m));
    var u = !1;
    function h() {
      u || (u = !0, a.end());
    }
    function m() {
      u || (u = !0, typeof a.destroy == "function" && a.destroy());
    }
    function d(v) {
      if (p(), r.listenerCount(this, "error") === 0) throw v;
    }
    s.on("error", d), a.on("error", d);
    function p() {
      s.removeListener("data", o), a.removeListener("drain", l), s.removeListener("end", h), s.removeListener("close", m), s.removeListener("error", d), a.removeListener("error", d), s.removeListener("end", p), s.removeListener("close", p), a.removeListener("close", p);
    }
    return s.on("end", p), s.on("close", p), a.on("close", p), a.emit("pipe", s), a;
  };
})), vc = /* @__PURE__ */ he(((e) => {
  (function(t) {
    t.parser = function(O, E) {
      return new n(O, E);
    }, t.SAXParser = n, t.SAXStream = h, t.createStream = u, t.MAX_BUFFER_LENGTH = 64 * 1024;
    var r = [
      "comment",
      "sgmlDecl",
      "textNode",
      "tagName",
      "doctype",
      "procInstName",
      "procInstBody",
      "entity",
      "attribName",
      "attribValue",
      "cdata",
      "script"
    ];
    t.EVENTS = [
      "text",
      "processinginstruction",
      "sgmldeclaration",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "opencdata",
      "cdata",
      "closecdata",
      "error",
      "end",
      "ready",
      "script",
      "opennamespace",
      "closenamespace"
    ];
    function n(O, E) {
      if (!(this instanceof n)) return new n(O, E);
      var G = this;
      i(G), G.q = G.c = "", G.bufferCheckPosition = t.MAX_BUFFER_LENGTH, G.opt = E || {}, G.opt.lowercase = G.opt.lowercase || G.opt.lowercasetags, G.looseCase = G.opt.lowercase ? "toLowerCase" : "toUpperCase", G.tags = [], G.closed = G.closedRoot = G.sawRoot = !1, G.tag = G.error = null, G.strict = !!O, G.noscript = !!(O || G.opt.noscript), G.state = k.BEGIN, G.strictEntities = G.opt.strictEntities, G.ENTITIES = G.strictEntities ? Object.create(t.XML_ENTITIES) : Object.create(t.ENTITIES), G.attribList = [], G.opt.xmlns && (G.ns = Object.create(y)), G.trackPosition = G.opt.position !== !1, G.trackPosition && (G.position = G.line = G.column = 0), Q(G, "onready");
    }
    Object.create || (Object.create = function(O) {
      function E() {
      }
      return E.prototype = O, new E();
    }), Object.keys || (Object.keys = function(O) {
      var E = [];
      for (var G in O) O.hasOwnProperty(G) && E.push(G);
      return E;
    });
    function a(O) {
      for (var E = Math.max(t.MAX_BUFFER_LENGTH, 10), G = 0, M = 0, ae = r.length; M < ae; M++) {
        var P = O[r[M]].length;
        if (P > E) switch (r[M]) {
          case "textNode":
            W(O);
            break;
          case "cdata":
            L(O, "oncdata", O.cdata), O.cdata = "";
            break;
          case "script":
            L(O, "onscript", O.script), O.script = "";
            break;
          default:
            z(O, "Max buffer length exceeded: " + r[M]);
        }
        G = Math.max(G, P);
      }
      O.bufferCheckPosition = t.MAX_BUFFER_LENGTH - G + O.position;
    }
    function i(O) {
      for (var E = 0, G = r.length; E < G; E++) O[r[E]] = "";
    }
    function s(O) {
      W(O), O.cdata !== "" && (L(O, "oncdata", O.cdata), O.cdata = ""), O.script !== "" && (L(O, "onscript", O.script), O.script = "");
    }
    n.prototype = {
      end: function() {
        Z(this);
      },
      write: ve,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        s(this);
      }
    };
    var o;
    try {
      o = za().Stream;
    } catch {
      o = function() {
      };
    }
    var l = t.EVENTS.filter(function(O) {
      return O !== "error" && O !== "end";
    });
    function u(O, E) {
      return new h(O, E);
    }
    function h(O, E) {
      if (!(this instanceof h)) return new h(O, E);
      o.apply(this), this._parser = new n(O, E), this.writable = !0, this.readable = !0;
      var G = this;
      this._parser.onend = function() {
        G.emit("end");
      }, this._parser.onerror = function(M) {
        G.emit("error", M), G._parser.error = null;
      }, this._decoder = null, l.forEach(function(M) {
        Object.defineProperty(G, "on" + M, {
          get: function() {
            return G._parser["on" + M];
          },
          set: function(ae) {
            if (!ae)
              return G.removeAllListeners(M), G._parser["on" + M] = ae, ae;
            G.on(M, ae);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    h.prototype = Object.create(o.prototype, { constructor: { value: h } }), h.prototype.write = function(O) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(O)) {
        if (!this._decoder) {
          var E = wa().StringDecoder;
          this._decoder = new E("utf8");
        }
        O = this._decoder.write(O);
      }
      return this._parser.write(O.toString()), this.emit("data", O), !0;
    }, h.prototype.end = function(O) {
      return O && O.length && this.write(O), this._parser.end(), !0;
    }, h.prototype.on = function(O, E) {
      var G = this;
      return !G._parser["on" + O] && l.indexOf(O) !== -1 && (G._parser["on" + O] = function() {
        var M = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        M.splice(0, 0, O), G.emit.apply(G, M);
      }), o.prototype.on.call(G, O, E);
    };
    var m = "[CDATA[", d = "DOCTYPE", p = "http://www.w3.org/XML/1998/namespace", v = "http://www.w3.org/2000/xmlns/", y = {
      xml: p,
      xmlns: v
    }, w = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, S = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, T = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, C = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function I(O) {
      return O === " " || O === `
` || O === "\r" || O === "	";
    }
    function b(O) {
      return O === '"' || O === "'";
    }
    function g(O) {
      return O === ">" || I(O);
    }
    function R(O, E) {
      return O.test(E);
    }
    function D(O, E) {
      return !R(O, E);
    }
    var k = 0;
    t.STATE = {
      BEGIN: k++,
      BEGIN_WHITESPACE: k++,
      TEXT: k++,
      TEXT_ENTITY: k++,
      OPEN_WAKA: k++,
      SGML_DECL: k++,
      SGML_DECL_QUOTED: k++,
      DOCTYPE: k++,
      DOCTYPE_QUOTED: k++,
      DOCTYPE_DTD: k++,
      DOCTYPE_DTD_QUOTED: k++,
      COMMENT_STARTING: k++,
      COMMENT: k++,
      COMMENT_ENDING: k++,
      COMMENT_ENDED: k++,
      CDATA: k++,
      CDATA_ENDING: k++,
      CDATA_ENDING_2: k++,
      PROC_INST: k++,
      PROC_INST_BODY: k++,
      PROC_INST_ENDING: k++,
      OPEN_TAG: k++,
      OPEN_TAG_SLASH: k++,
      ATTRIB: k++,
      ATTRIB_NAME: k++,
      ATTRIB_NAME_SAW_WHITE: k++,
      ATTRIB_VALUE: k++,
      ATTRIB_VALUE_QUOTED: k++,
      ATTRIB_VALUE_CLOSED: k++,
      ATTRIB_VALUE_UNQUOTED: k++,
      ATTRIB_VALUE_ENTITY_Q: k++,
      ATTRIB_VALUE_ENTITY_U: k++,
      CLOSE_TAG: k++,
      CLOSE_TAG_SAW_WHITE: k++,
      SCRIPT: k++,
      SCRIPT_ENDING: k++
    }, t.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, t.ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'",
      AElig: 198,
      Aacute: 193,
      Acirc: 194,
      Agrave: 192,
      Aring: 197,
      Atilde: 195,
      Auml: 196,
      Ccedil: 199,
      ETH: 208,
      Eacute: 201,
      Ecirc: 202,
      Egrave: 200,
      Euml: 203,
      Iacute: 205,
      Icirc: 206,
      Igrave: 204,
      Iuml: 207,
      Ntilde: 209,
      Oacute: 211,
      Ocirc: 212,
      Ograve: 210,
      Oslash: 216,
      Otilde: 213,
      Ouml: 214,
      THORN: 222,
      Uacute: 218,
      Ucirc: 219,
      Ugrave: 217,
      Uuml: 220,
      Yacute: 221,
      aacute: 225,
      acirc: 226,
      aelig: 230,
      agrave: 224,
      aring: 229,
      atilde: 227,
      auml: 228,
      ccedil: 231,
      eacute: 233,
      ecirc: 234,
      egrave: 232,
      eth: 240,
      euml: 235,
      iacute: 237,
      icirc: 238,
      igrave: 236,
      iuml: 239,
      ntilde: 241,
      oacute: 243,
      ocirc: 244,
      ograve: 242,
      oslash: 248,
      otilde: 245,
      ouml: 246,
      szlig: 223,
      thorn: 254,
      uacute: 250,
      ucirc: 251,
      ugrave: 249,
      uuml: 252,
      yacute: 253,
      yuml: 255,
      copy: 169,
      reg: 174,
      nbsp: 160,
      iexcl: 161,
      cent: 162,
      pound: 163,
      curren: 164,
      yen: 165,
      brvbar: 166,
      sect: 167,
      uml: 168,
      ordf: 170,
      laquo: 171,
      not: 172,
      shy: 173,
      macr: 175,
      deg: 176,
      plusmn: 177,
      sup1: 185,
      sup2: 178,
      sup3: 179,
      acute: 180,
      micro: 181,
      para: 182,
      middot: 183,
      cedil: 184,
      ordm: 186,
      raquo: 187,
      frac14: 188,
      frac12: 189,
      frac34: 190,
      iquest: 191,
      times: 215,
      divide: 247,
      OElig: 338,
      oelig: 339,
      Scaron: 352,
      scaron: 353,
      Yuml: 376,
      fnof: 402,
      circ: 710,
      tilde: 732,
      Alpha: 913,
      Beta: 914,
      Gamma: 915,
      Delta: 916,
      Epsilon: 917,
      Zeta: 918,
      Eta: 919,
      Theta: 920,
      Iota: 921,
      Kappa: 922,
      Lambda: 923,
      Mu: 924,
      Nu: 925,
      Xi: 926,
      Omicron: 927,
      Pi: 928,
      Rho: 929,
      Sigma: 931,
      Tau: 932,
      Upsilon: 933,
      Phi: 934,
      Chi: 935,
      Psi: 936,
      Omega: 937,
      alpha: 945,
      beta: 946,
      gamma: 947,
      delta: 948,
      epsilon: 949,
      zeta: 950,
      eta: 951,
      theta: 952,
      iota: 953,
      kappa: 954,
      lambda: 955,
      mu: 956,
      nu: 957,
      xi: 958,
      omicron: 959,
      pi: 960,
      rho: 961,
      sigmaf: 962,
      sigma: 963,
      tau: 964,
      upsilon: 965,
      phi: 966,
      chi: 967,
      psi: 968,
      omega: 969,
      thetasym: 977,
      upsih: 978,
      piv: 982,
      ensp: 8194,
      emsp: 8195,
      thinsp: 8201,
      zwnj: 8204,
      zwj: 8205,
      lrm: 8206,
      rlm: 8207,
      ndash: 8211,
      mdash: 8212,
      lsquo: 8216,
      rsquo: 8217,
      sbquo: 8218,
      ldquo: 8220,
      rdquo: 8221,
      bdquo: 8222,
      dagger: 8224,
      Dagger: 8225,
      bull: 8226,
      hellip: 8230,
      permil: 8240,
      prime: 8242,
      Prime: 8243,
      lsaquo: 8249,
      rsaquo: 8250,
      oline: 8254,
      frasl: 8260,
      euro: 8364,
      image: 8465,
      weierp: 8472,
      real: 8476,
      trade: 8482,
      alefsym: 8501,
      larr: 8592,
      uarr: 8593,
      rarr: 8594,
      darr: 8595,
      harr: 8596,
      crarr: 8629,
      lArr: 8656,
      uArr: 8657,
      rArr: 8658,
      dArr: 8659,
      hArr: 8660,
      forall: 8704,
      part: 8706,
      exist: 8707,
      empty: 8709,
      nabla: 8711,
      isin: 8712,
      notin: 8713,
      ni: 8715,
      prod: 8719,
      sum: 8721,
      minus: 8722,
      lowast: 8727,
      radic: 8730,
      prop: 8733,
      infin: 8734,
      ang: 8736,
      and: 8743,
      or: 8744,
      cap: 8745,
      cup: 8746,
      int: 8747,
      there4: 8756,
      sim: 8764,
      cong: 8773,
      asymp: 8776,
      ne: 8800,
      equiv: 8801,
      le: 8804,
      ge: 8805,
      sub: 8834,
      sup: 8835,
      nsub: 8836,
      sube: 8838,
      supe: 8839,
      oplus: 8853,
      otimes: 8855,
      perp: 8869,
      sdot: 8901,
      lceil: 8968,
      rceil: 8969,
      lfloor: 8970,
      rfloor: 8971,
      lang: 9001,
      rang: 9002,
      loz: 9674,
      spades: 9824,
      clubs: 9827,
      hearts: 9829,
      diams: 9830
    }, Object.keys(t.ENTITIES).forEach(function(O) {
      var E = t.ENTITIES[O], G = typeof E == "number" ? String.fromCharCode(E) : E;
      t.ENTITIES[O] = G;
    });
    for (var j in t.STATE) t.STATE[t.STATE[j]] = j;
    k = t.STATE;
    function Q(O, E, G) {
      O[E] && O[E](G);
    }
    function L(O, E, G) {
      O.textNode && W(O), Q(O, E, G);
    }
    function W(O) {
      O.textNode = A(O.opt, O.textNode), O.textNode && Q(O, "ontext", O.textNode), O.textNode = "";
    }
    function A(O, E) {
      return O.trim && (E = E.trim()), O.normalize && (E = E.replace(/\s+/g, " ")), E;
    }
    function z(O, E) {
      return W(O), O.trackPosition && (E += `
Line: ` + O.line + `
Column: ` + O.column + `
Char: ` + O.c), E = new Error(E), O.error = E, Q(O, "onerror", E), O;
    }
    function Z(O) {
      return O.sawRoot && !O.closedRoot && q(O, "Unclosed root tag"), O.state !== k.BEGIN && O.state !== k.BEGIN_WHITESPACE && O.state !== k.TEXT && z(O, "Unexpected end"), W(O), O.c = "", O.closed = !0, Q(O, "onend"), n.call(O, O.strict, O.opt), O;
    }
    function q(O, E) {
      if (typeof O != "object" || !(O instanceof n)) throw new Error("bad call to strictFail");
      O.strict && z(O, E);
    }
    function ie(O) {
      O.strict || (O.tagName = O.tagName[O.looseCase]());
      var E = O.tags[O.tags.length - 1] || O, G = O.tag = {
        name: O.tagName,
        attributes: {}
      };
      O.opt.xmlns && (G.ns = E.ns), O.attribList.length = 0, L(O, "onopentagstart", G);
    }
    function X(O, E) {
      var G = O.indexOf(":") < 0 ? ["", O] : O.split(":"), M = G[0], ae = G[1];
      return E && O === "xmlns" && (M = "xmlns", ae = ""), {
        prefix: M,
        local: ae
      };
    }
    function ee(O) {
      if (O.strict || (O.attribName = O.attribName[O.looseCase]()), O.attribList.indexOf(O.attribName) !== -1 || O.tag.attributes.hasOwnProperty(O.attribName)) {
        O.attribName = O.attribValue = "";
        return;
      }
      if (O.opt.xmlns) {
        var E = X(O.attribName, !0), G = E.prefix, M = E.local;
        if (G === "xmlns") if (M === "xml" && O.attribValue !== p) q(O, "xml: prefix must be bound to " + p + `
Actual: ` + O.attribValue);
        else if (M === "xmlns" && O.attribValue !== v) q(O, "xmlns: prefix must be bound to " + v + `
Actual: ` + O.attribValue);
        else {
          var ae = O.tag, P = O.tags[O.tags.length - 1] || O;
          ae.ns === P.ns && (ae.ns = Object.create(P.ns)), ae.ns[M] = O.attribValue;
        }
        O.attribList.push([O.attribName, O.attribValue]);
      } else
        O.tag.attributes[O.attribName] = O.attribValue, L(O, "onattribute", {
          name: O.attribName,
          value: O.attribValue
        });
      O.attribName = O.attribValue = "";
    }
    function V(O, E) {
      if (O.opt.xmlns) {
        var G = O.tag, M = X(O.tagName);
        G.prefix = M.prefix, G.local = M.local, G.uri = G.ns[M.prefix] || "", G.prefix && !G.uri && (q(O, "Unbound namespace prefix: " + JSON.stringify(O.tagName)), G.uri = M.prefix);
        var ae = O.tags[O.tags.length - 1] || O;
        G.ns && ae.ns !== G.ns && Object.keys(G.ns).forEach(function(H) {
          L(O, "onopennamespace", {
            prefix: H,
            uri: G.ns[H]
          });
        });
        for (var P = 0, U = O.attribList.length; P < U; P++) {
          var x = O.attribList[P], $ = x[0], N = x[1], c = X($, !0), f = c.prefix, _ = c.local, B = f === "" ? "" : G.ns[f] || "", K = {
            name: $,
            value: N,
            prefix: f,
            local: _,
            uri: B
          };
          f && f !== "xmlns" && !B && (q(O, "Unbound namespace prefix: " + JSON.stringify(f)), K.uri = f), O.tag.attributes[$] = K, L(O, "onattribute", K);
        }
        O.attribList.length = 0;
      }
      O.tag.isSelfClosing = !!E, O.sawRoot = !0, O.tags.push(O.tag), L(O, "onopentag", O.tag), E || (!O.noscript && O.tagName.toLowerCase() === "script" ? O.state = k.SCRIPT : O.state = k.TEXT, O.tag = null, O.tagName = ""), O.attribName = O.attribValue = "", O.attribList.length = 0;
    }
    function F(O) {
      if (!O.tagName) {
        q(O, "Weird empty close tag."), O.textNode += "</>", O.state = k.TEXT;
        return;
      }
      if (O.script) {
        if (O.tagName !== "script") {
          O.script += "</" + O.tagName + ">", O.tagName = "", O.state = k.SCRIPT;
          return;
        }
        L(O, "onscript", O.script), O.script = "";
      }
      var E = O.tags.length, G = O.tagName;
      O.strict || (G = G[O.looseCase]());
      for (var M = G; E-- && O.tags[E].name !== M; ) q(O, "Unexpected close tag");
      if (E < 0) {
        q(O, "Unmatched closing tag: " + O.tagName), O.textNode += "</" + O.tagName + ">", O.state = k.TEXT;
        return;
      }
      O.tagName = G;
      for (var ae = O.tags.length; ae-- > E; ) {
        var P = O.tag = O.tags.pop();
        O.tagName = O.tag.name, L(O, "onclosetag", O.tagName);
        var U = {};
        for (var x in P.ns) U[x] = P.ns[x];
        var $ = O.tags[O.tags.length - 1] || O;
        O.opt.xmlns && P.ns !== $.ns && Object.keys(P.ns).forEach(function(N) {
          var c = P.ns[N];
          L(O, "onclosenamespace", {
            prefix: N,
            uri: c
          });
        });
      }
      E === 0 && (O.closedRoot = !0), O.tagName = O.attribValue = O.attribName = "", O.attribList.length = 0, O.state = k.TEXT;
    }
    function Y(O) {
      var E = O.entity, G = E.toLowerCase(), M, ae = "";
      return O.ENTITIES[E] ? O.ENTITIES[E] : O.ENTITIES[G] ? O.ENTITIES[G] : (E = G, E.charAt(0) === "#" && (E.charAt(1) === "x" ? (E = E.slice(2), M = parseInt(E, 16), ae = M.toString(16)) : (E = E.slice(1), M = parseInt(E, 10), ae = M.toString(10))), E = E.replace(/^0+/, ""), isNaN(M) || ae.toLowerCase() !== E ? (q(O, "Invalid character entity"), "&" + O.entity + ";") : String.fromCodePoint(M));
    }
    function J(O, E) {
      E === "<" ? (O.state = k.OPEN_WAKA, O.startTagPosition = O.position) : I(E) || (q(O, "Non-whitespace before first tag."), O.textNode = E, O.state = k.TEXT);
    }
    function re(O, E) {
      var G = "";
      return E < O.length && (G = O.charAt(E)), G;
    }
    function ve(O) {
      var E = this;
      if (this.error) throw this.error;
      if (E.closed) return z(E, "Cannot write after close. Assign an onready handler.");
      if (O === null) return Z(E);
      typeof O == "object" && (O = O.toString());
      for (var G = 0, M = ""; M = re(O, G++), E.c = M, !!M; )
        switch (E.trackPosition && (E.position++, M === `
` ? (E.line++, E.column = 0) : E.column++), E.state) {
          case k.BEGIN:
            if (E.state = k.BEGIN_WHITESPACE, M === "\uFEFF") continue;
            J(E, M);
            continue;
          case k.BEGIN_WHITESPACE:
            J(E, M);
            continue;
          case k.TEXT:
            if (E.sawRoot && !E.closedRoot) {
              for (var ae = G - 1; M && M !== "<" && M !== "&"; )
                M = re(O, G++), M && E.trackPosition && (E.position++, M === `
` ? (E.line++, E.column = 0) : E.column++);
              E.textNode += O.substring(ae, G - 1);
            }
            M === "<" && !(E.sawRoot && E.closedRoot && !E.strict) ? (E.state = k.OPEN_WAKA, E.startTagPosition = E.position) : (!I(M) && (!E.sawRoot || E.closedRoot) && q(E, "Text data outside of root node."), M === "&" ? E.state = k.TEXT_ENTITY : E.textNode += M);
            continue;
          case k.SCRIPT:
            M === "<" ? E.state = k.SCRIPT_ENDING : E.script += M;
            continue;
          case k.SCRIPT_ENDING:
            M === "/" ? E.state = k.CLOSE_TAG : (E.script += "<" + M, E.state = k.SCRIPT);
            continue;
          case k.OPEN_WAKA:
            if (M === "!")
              E.state = k.SGML_DECL, E.sgmlDecl = "";
            else if (!I(M))
              if (R(w, M))
                E.state = k.OPEN_TAG, E.tagName = M;
              else if (M === "/")
                E.state = k.CLOSE_TAG, E.tagName = "";
              else if (M === "?")
                E.state = k.PROC_INST, E.procInstName = E.procInstBody = "";
              else {
                if (q(E, "Unencoded <"), E.startTagPosition + 1 < E.position) {
                  var P = E.position - E.startTagPosition;
                  M = new Array(P).join(" ") + M;
                }
                E.textNode += "<" + M, E.state = k.TEXT;
              }
            continue;
          case k.SGML_DECL:
            (E.sgmlDecl + M).toUpperCase() === m ? (L(E, "onopencdata"), E.state = k.CDATA, E.sgmlDecl = "", E.cdata = "") : E.sgmlDecl + M === "--" ? (E.state = k.COMMENT, E.comment = "", E.sgmlDecl = "") : (E.sgmlDecl + M).toUpperCase() === d ? (E.state = k.DOCTYPE, (E.doctype || E.sawRoot) && q(E, "Inappropriately located doctype declaration"), E.doctype = "", E.sgmlDecl = "") : M === ">" ? (L(E, "onsgmldeclaration", E.sgmlDecl), E.sgmlDecl = "", E.state = k.TEXT) : (b(M) && (E.state = k.SGML_DECL_QUOTED), E.sgmlDecl += M);
            continue;
          case k.SGML_DECL_QUOTED:
            M === E.q && (E.state = k.SGML_DECL, E.q = ""), E.sgmlDecl += M;
            continue;
          case k.DOCTYPE:
            M === ">" ? (E.state = k.TEXT, L(E, "ondoctype", E.doctype), E.doctype = !0) : (E.doctype += M, M === "[" ? E.state = k.DOCTYPE_DTD : b(M) && (E.state = k.DOCTYPE_QUOTED, E.q = M));
            continue;
          case k.DOCTYPE_QUOTED:
            E.doctype += M, M === E.q && (E.q = "", E.state = k.DOCTYPE);
            continue;
          case k.DOCTYPE_DTD:
            E.doctype += M, M === "]" ? E.state = k.DOCTYPE : b(M) && (E.state = k.DOCTYPE_DTD_QUOTED, E.q = M);
            continue;
          case k.DOCTYPE_DTD_QUOTED:
            E.doctype += M, M === E.q && (E.state = k.DOCTYPE_DTD, E.q = "");
            continue;
          case k.COMMENT:
            M === "-" ? E.state = k.COMMENT_ENDING : E.comment += M;
            continue;
          case k.COMMENT_ENDING:
            M === "-" ? (E.state = k.COMMENT_ENDED, E.comment = A(E.opt, E.comment), E.comment && L(E, "oncomment", E.comment), E.comment = "") : (E.comment += "-" + M, E.state = k.COMMENT);
            continue;
          case k.COMMENT_ENDED:
            M !== ">" ? (q(E, "Malformed comment"), E.comment += "--" + M, E.state = k.COMMENT) : E.state = k.TEXT;
            continue;
          case k.CDATA:
            M === "]" ? E.state = k.CDATA_ENDING : E.cdata += M;
            continue;
          case k.CDATA_ENDING:
            M === "]" ? E.state = k.CDATA_ENDING_2 : (E.cdata += "]" + M, E.state = k.CDATA);
            continue;
          case k.CDATA_ENDING_2:
            M === ">" ? (E.cdata && L(E, "oncdata", E.cdata), L(E, "onclosecdata"), E.cdata = "", E.state = k.TEXT) : M === "]" ? E.cdata += "]" : (E.cdata += "]]" + M, E.state = k.CDATA);
            continue;
          case k.PROC_INST:
            M === "?" ? E.state = k.PROC_INST_ENDING : I(M) ? E.state = k.PROC_INST_BODY : E.procInstName += M;
            continue;
          case k.PROC_INST_BODY:
            if (!E.procInstBody && I(M)) continue;
            M === "?" ? E.state = k.PROC_INST_ENDING : E.procInstBody += M;
            continue;
          case k.PROC_INST_ENDING:
            M === ">" ? (L(E, "onprocessinginstruction", {
              name: E.procInstName,
              body: E.procInstBody
            }), E.procInstName = E.procInstBody = "", E.state = k.TEXT) : (E.procInstBody += "?" + M, E.state = k.PROC_INST_BODY);
            continue;
          case k.OPEN_TAG:
            R(S, M) ? E.tagName += M : (ie(E), M === ">" ? V(E) : M === "/" ? E.state = k.OPEN_TAG_SLASH : (I(M) || q(E, "Invalid character in tag name"), E.state = k.ATTRIB));
            continue;
          case k.OPEN_TAG_SLASH:
            M === ">" ? (V(E, !0), F(E)) : (q(E, "Forward-slash in opening tag not followed by >"), E.state = k.ATTRIB);
            continue;
          case k.ATTRIB:
            if (I(M)) continue;
            M === ">" ? V(E) : M === "/" ? E.state = k.OPEN_TAG_SLASH : R(w, M) ? (E.attribName = M, E.attribValue = "", E.state = k.ATTRIB_NAME) : q(E, "Invalid attribute name");
            continue;
          case k.ATTRIB_NAME:
            M === "=" ? E.state = k.ATTRIB_VALUE : M === ">" ? (q(E, "Attribute without value"), E.attribValue = E.attribName, ee(E), V(E)) : I(M) ? E.state = k.ATTRIB_NAME_SAW_WHITE : R(S, M) ? E.attribName += M : q(E, "Invalid attribute name");
            continue;
          case k.ATTRIB_NAME_SAW_WHITE:
            if (M === "=") E.state = k.ATTRIB_VALUE;
            else {
              if (I(M)) continue;
              q(E, "Attribute without value"), E.tag.attributes[E.attribName] = "", E.attribValue = "", L(E, "onattribute", {
                name: E.attribName,
                value: ""
              }), E.attribName = "", M === ">" ? V(E) : R(w, M) ? (E.attribName = M, E.state = k.ATTRIB_NAME) : (q(E, "Invalid attribute name"), E.state = k.ATTRIB);
            }
            continue;
          case k.ATTRIB_VALUE:
            if (I(M)) continue;
            b(M) ? (E.q = M, E.state = k.ATTRIB_VALUE_QUOTED) : (q(E, "Unquoted attribute value"), E.state = k.ATTRIB_VALUE_UNQUOTED, E.attribValue = M);
            continue;
          case k.ATTRIB_VALUE_QUOTED:
            if (M !== E.q) {
              M === "&" ? E.state = k.ATTRIB_VALUE_ENTITY_Q : E.attribValue += M;
              continue;
            }
            ee(E), E.q = "", E.state = k.ATTRIB_VALUE_CLOSED;
            continue;
          case k.ATTRIB_VALUE_CLOSED:
            I(M) ? E.state = k.ATTRIB : M === ">" ? V(E) : M === "/" ? E.state = k.OPEN_TAG_SLASH : R(w, M) ? (q(E, "No whitespace between attributes"), E.attribName = M, E.attribValue = "", E.state = k.ATTRIB_NAME) : q(E, "Invalid attribute name");
            continue;
          case k.ATTRIB_VALUE_UNQUOTED:
            if (!g(M)) {
              M === "&" ? E.state = k.ATTRIB_VALUE_ENTITY_U : E.attribValue += M;
              continue;
            }
            ee(E), M === ">" ? V(E) : E.state = k.ATTRIB;
            continue;
          case k.CLOSE_TAG:
            if (E.tagName) M === ">" ? F(E) : R(S, M) ? E.tagName += M : E.script ? (E.script += "</" + E.tagName, E.tagName = "", E.state = k.SCRIPT) : (I(M) || q(E, "Invalid tagname in closing tag"), E.state = k.CLOSE_TAG_SAW_WHITE);
            else {
              if (I(M)) continue;
              D(w, M) ? E.script ? (E.script += "</" + M, E.state = k.SCRIPT) : q(E, "Invalid tagname in closing tag.") : E.tagName = M;
            }
            continue;
          case k.CLOSE_TAG_SAW_WHITE:
            if (I(M)) continue;
            M === ">" ? F(E) : q(E, "Invalid characters in closing tag");
            continue;
          case k.TEXT_ENTITY:
          case k.ATTRIB_VALUE_ENTITY_Q:
          case k.ATTRIB_VALUE_ENTITY_U:
            var U, x;
            switch (E.state) {
              case k.TEXT_ENTITY:
                U = k.TEXT, x = "textNode";
                break;
              case k.ATTRIB_VALUE_ENTITY_Q:
                U = k.ATTRIB_VALUE_QUOTED, x = "attribValue";
                break;
              case k.ATTRIB_VALUE_ENTITY_U:
                U = k.ATTRIB_VALUE_UNQUOTED, x = "attribValue";
                break;
            }
            M === ";" ? (E[x] += Y(E), E.entity = "", E.state = U) : R(E.entity.length ? C : T, M) ? E.entity += M : (q(E, "Invalid character in entity name"), E[x] += "&" + E.entity + M, E.entity = "", E.state = U);
            continue;
          default:
            throw new Error(E, "Unknown state: " + E.state);
        }
      return E.position >= E.bufferCheckPosition && a(E), E;
    }
    String.fromCodePoint || (function() {
      var O = String.fromCharCode, E = Math.floor, G = function() {
        var M = 16384, ae = [], P, U, x = -1, $ = arguments.length;
        if (!$) return "";
        for (var N = ""; ++x < $; ) {
          var c = Number(arguments[x]);
          if (!isFinite(c) || c < 0 || c > 1114111 || E(c) !== c) throw RangeError("Invalid code point: " + c);
          c <= 65535 ? ae.push(c) : (c -= 65536, P = (c >> 10) + 55296, U = c % 1024 + 56320, ae.push(P, U)), (x + 1 === $ || ae.length > M) && (N += O.apply(null, ae), ae.length = 0);
        }
        return N;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: G,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = G;
    })();
  })(typeof e > "u" ? e.sax = {} : e);
})), ja = /* @__PURE__ */ he(((e, t) => {
  t.exports = { isArray: function(r) {
    return Array.isArray ? Array.isArray(r) : Object.prototype.toString.call(r) === "[object Array]";
  } };
})), Va = /* @__PURE__ */ he(((e, t) => {
  var r = ja().isArray;
  t.exports = {
    copyOptions: function(n) {
      var a, i = {};
      for (a in n) n.hasOwnProperty(a) && (i[a] = n[a]);
      return i;
    },
    ensureFlagExists: function(n, a) {
      (!(n in a) || typeof a[n] != "boolean") && (a[n] = !1);
    },
    ensureSpacesExists: function(n) {
      (!("spaces" in n) || typeof n.spaces != "number" && typeof n.spaces != "string") && (n.spaces = 0);
    },
    ensureAlwaysArrayExists: function(n) {
      (!("alwaysArray" in n) || typeof n.alwaysArray != "boolean" && !r(n.alwaysArray)) && (n.alwaysArray = !1);
    },
    ensureKeyExists: function(n, a) {
      (!(n + "Key" in a) || typeof a[n + "Key"] != "string") && (a[n + "Key"] = a.compact ? "_" + n : n);
    },
    checkFnExists: function(n, a) {
      return n + "Fn" in a;
    }
  };
})), io = /* @__PURE__ */ he(((e, t) => {
  var r = vc(), n = {
    on: function() {
    },
    parse: function() {
    }
  }, a = Va(), i = ja().isArray, s, o = !0, l;
  function u(b) {
    return s = a.copyOptions(b), a.ensureFlagExists("ignoreDeclaration", s), a.ensureFlagExists("ignoreInstruction", s), a.ensureFlagExists("ignoreAttributes", s), a.ensureFlagExists("ignoreText", s), a.ensureFlagExists("ignoreComment", s), a.ensureFlagExists("ignoreCdata", s), a.ensureFlagExists("ignoreDoctype", s), a.ensureFlagExists("compact", s), a.ensureFlagExists("alwaysChildren", s), a.ensureFlagExists("addParent", s), a.ensureFlagExists("trim", s), a.ensureFlagExists("nativeType", s), a.ensureFlagExists("nativeTypeAttributes", s), a.ensureFlagExists("sanitize", s), a.ensureFlagExists("instructionHasAttributes", s), a.ensureFlagExists("captureSpacesBetweenElements", s), a.ensureAlwaysArrayExists(s), a.ensureKeyExists("declaration", s), a.ensureKeyExists("instruction", s), a.ensureKeyExists("attributes", s), a.ensureKeyExists("text", s), a.ensureKeyExists("comment", s), a.ensureKeyExists("cdata", s), a.ensureKeyExists("doctype", s), a.ensureKeyExists("type", s), a.ensureKeyExists("name", s), a.ensureKeyExists("elements", s), a.ensureKeyExists("parent", s), a.checkFnExists("doctype", s), a.checkFnExists("instruction", s), a.checkFnExists("cdata", s), a.checkFnExists("comment", s), a.checkFnExists("text", s), a.checkFnExists("instructionName", s), a.checkFnExists("elementName", s), a.checkFnExists("attributeName", s), a.checkFnExists("attributeValue", s), a.checkFnExists("attributes", s), s;
  }
  function h(b) {
    var g = Number(b);
    if (!isNaN(g)) return g;
    var R = b.toLowerCase();
    return R === "true" ? !0 : R === "false" ? !1 : b;
  }
  function m(b, g) {
    var R;
    if (s.compact) {
      if (!l[s[b + "Key"]] && (i(s.alwaysArray) ? s.alwaysArray.indexOf(s[b + "Key"]) !== -1 : s.alwaysArray) && (l[s[b + "Key"]] = []), l[s[b + "Key"]] && !i(l[s[b + "Key"]]) && (l[s[b + "Key"]] = [l[s[b + "Key"]]]), b + "Fn" in s && typeof g == "string" && (g = s[b + "Fn"](g, l)), b === "instruction" && ("instructionFn" in s || "instructionNameFn" in s)) {
        for (R in g) if (g.hasOwnProperty(R)) if ("instructionFn" in s) g[R] = s.instructionFn(g[R], R, l);
        else {
          var D = g[R];
          delete g[R], g[s.instructionNameFn(R, D, l)] = D;
        }
      }
      i(l[s[b + "Key"]]) ? l[s[b + "Key"]].push(g) : l[s[b + "Key"]] = g;
    } else {
      l[s.elementsKey] || (l[s.elementsKey] = []);
      var k = {};
      if (k[s.typeKey] = b, b === "instruction") {
        for (R in g) if (g.hasOwnProperty(R)) break;
        k[s.nameKey] = "instructionNameFn" in s ? s.instructionNameFn(R, g, l) : R, s.instructionHasAttributes ? (k[s.attributesKey] = g[R][s.attributesKey], "instructionFn" in s && (k[s.attributesKey] = s.instructionFn(k[s.attributesKey], R, l))) : ("instructionFn" in s && (g[R] = s.instructionFn(g[R], R, l)), k[s.instructionKey] = g[R]);
      } else
        b + "Fn" in s && (g = s[b + "Fn"](g, l)), k[s[b + "Key"]] = g;
      s.addParent && (k[s.parentKey] = l), l[s.elementsKey].push(k);
    }
  }
  function d(b) {
    if ("attributesFn" in s && b && (b = s.attributesFn(b, l)), (s.trim || "attributeValueFn" in s || "attributeNameFn" in s || s.nativeTypeAttributes) && b) {
      var g;
      for (g in b) if (b.hasOwnProperty(g) && (s.trim && (b[g] = b[g].trim()), s.nativeTypeAttributes && (b[g] = h(b[g])), "attributeValueFn" in s && (b[g] = s.attributeValueFn(b[g], g, l)), "attributeNameFn" in s)) {
        var R = b[g];
        delete b[g], b[s.attributeNameFn(g, b[g], l)] = R;
      }
    }
    return b;
  }
  function p(b) {
    var g = {};
    if (b.body && (b.name.toLowerCase() === "xml" || s.instructionHasAttributes)) {
      for (var R = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\w+))\s*/g, D; (D = R.exec(b.body)) !== null; ) g[D[1]] = D[2] || D[3] || D[4];
      g = d(g);
    }
    if (b.name.toLowerCase() === "xml") {
      if (s.ignoreDeclaration) return;
      l[s.declarationKey] = {}, Object.keys(g).length && (l[s.declarationKey][s.attributesKey] = g), s.addParent && (l[s.declarationKey][s.parentKey] = l);
    } else {
      if (s.ignoreInstruction) return;
      s.trim && (b.body = b.body.trim());
      var k = {};
      s.instructionHasAttributes && Object.keys(g).length ? (k[b.name] = {}, k[b.name][s.attributesKey] = g) : k[b.name] = b.body, m("instruction", k);
    }
  }
  function v(b, g) {
    var R;
    if (typeof b == "object" && (g = b.attributes, b = b.name), g = d(g), "elementNameFn" in s && (b = s.elementNameFn(b, l)), s.compact) {
      if (R = {}, !s.ignoreAttributes && g && Object.keys(g).length) {
        R[s.attributesKey] = {};
        var D;
        for (D in g) g.hasOwnProperty(D) && (R[s.attributesKey][D] = g[D]);
      }
      !(b in l) && (i(s.alwaysArray) ? s.alwaysArray.indexOf(b) !== -1 : s.alwaysArray) && (l[b] = []), l[b] && !i(l[b]) && (l[b] = [l[b]]), i(l[b]) ? l[b].push(R) : l[b] = R;
    } else
      l[s.elementsKey] || (l[s.elementsKey] = []), R = {}, R[s.typeKey] = "element", R[s.nameKey] = b, !s.ignoreAttributes && g && Object.keys(g).length && (R[s.attributesKey] = g), s.alwaysChildren && (R[s.elementsKey] = []), l[s.elementsKey].push(R);
    R[s.parentKey] = l, l = R;
  }
  function y(b) {
    s.ignoreText || !b.trim() && !s.captureSpacesBetweenElements || (s.trim && (b = b.trim()), s.nativeType && (b = h(b)), s.sanitize && (b = b.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), m("text", b));
  }
  function w(b) {
    s.ignoreComment || (s.trim && (b = b.trim()), m("comment", b));
  }
  function S(b) {
    var g = l[s.parentKey];
    s.addParent || delete l[s.parentKey], l = g;
  }
  function T(b) {
    s.ignoreCdata || (s.trim && (b = b.trim()), m("cdata", b));
  }
  function C(b) {
    s.ignoreDoctype || (b = b.replace(/^ /, ""), s.trim && (b = b.trim()), m("doctype", b));
  }
  function I(b) {
    b.note = b;
  }
  t.exports = function(b, g) {
    var R = o ? r.parser(!0, {}) : R = new n.Parser("UTF-8"), D = {};
    if (l = D, s = u(g), o ? (R.opt = { strictEntities: !0 }, R.onopentag = v, R.ontext = y, R.oncomment = w, R.onclosetag = S, R.onerror = I, R.oncdata = T, R.ondoctype = C, R.onprocessinginstruction = p) : (R.on("startElement", v), R.on("text", y), R.on("comment", w), R.on("endElement", S), R.on("error", I)), o) R.write(b).close();
    else if (!R.parse(b)) throw new Error("XML parsing error: " + R.getError());
    if (D[s.elementsKey]) {
      var k = D[s.elementsKey];
      delete D[s.elementsKey], D[s.elementsKey] = k, delete D.text;
    }
    return D;
  };
})), gc = /* @__PURE__ */ he(((e, t) => {
  var r = Va(), n = io();
  function a(i) {
    var s = r.copyOptions(i);
    return r.ensureSpacesExists(s), s;
  }
  t.exports = function(i, s) {
    var o = a(s), l = n(i, o), u, h = "compact" in o && o.compact ? "_parent" : "parent";
    return "addParent" in o && o.addParent ? u = JSON.stringify(l, function(m, d) {
      return m === h ? "_" : d;
    }, o.spaces) : u = JSON.stringify(l, null, o.spaces), u.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  };
})), so = /* @__PURE__ */ he(((e, t) => {
  var r = Va(), n = ja().isArray, a, i;
  function s(b) {
    var g = r.copyOptions(b);
    return r.ensureFlagExists("ignoreDeclaration", g), r.ensureFlagExists("ignoreInstruction", g), r.ensureFlagExists("ignoreAttributes", g), r.ensureFlagExists("ignoreText", g), r.ensureFlagExists("ignoreComment", g), r.ensureFlagExists("ignoreCdata", g), r.ensureFlagExists("ignoreDoctype", g), r.ensureFlagExists("compact", g), r.ensureFlagExists("indentText", g), r.ensureFlagExists("indentCdata", g), r.ensureFlagExists("indentAttributes", g), r.ensureFlagExists("indentInstruction", g), r.ensureFlagExists("fullTagEmptyElement", g), r.ensureFlagExists("noQuotesForNativeAttributes", g), r.ensureSpacesExists(g), typeof g.spaces == "number" && (g.spaces = Array(g.spaces + 1).join(" ")), r.ensureKeyExists("declaration", g), r.ensureKeyExists("instruction", g), r.ensureKeyExists("attributes", g), r.ensureKeyExists("text", g), r.ensureKeyExists("comment", g), r.ensureKeyExists("cdata", g), r.ensureKeyExists("doctype", g), r.ensureKeyExists("type", g), r.ensureKeyExists("name", g), r.ensureKeyExists("elements", g), r.checkFnExists("doctype", g), r.checkFnExists("instruction", g), r.checkFnExists("cdata", g), r.checkFnExists("comment", g), r.checkFnExists("text", g), r.checkFnExists("instructionName", g), r.checkFnExists("elementName", g), r.checkFnExists("attributeName", g), r.checkFnExists("attributeValue", g), r.checkFnExists("attributes", g), r.checkFnExists("fullTagEmptyElement", g), g;
  }
  function o(b, g, R) {
    return (!R && b.spaces ? `
` : "") + Array(g + 1).join(b.spaces);
  }
  function l(b, g, R) {
    if (g.ignoreAttributes) return "";
    "attributesFn" in g && (b = g.attributesFn(b, i, a));
    var D, k, j, Q, L = [];
    for (D in b) b.hasOwnProperty(D) && b[D] !== null && b[D] !== void 0 && (Q = g.noQuotesForNativeAttributes && typeof b[D] != "string" ? "" : '"', k = "" + b[D], k = k.replace(/"/g, "&quot;"), j = "attributeNameFn" in g ? g.attributeNameFn(D, k, i, a) : D, L.push(g.spaces && g.indentAttributes ? o(g, R + 1, !1) : " "), L.push(j + "=" + Q + ("attributeValueFn" in g ? g.attributeValueFn(k, D, i, a) : k) + Q));
    return b && Object.keys(b).length && g.spaces && g.indentAttributes && L.push(o(g, R, !1)), L.join("");
  }
  function u(b, g, R) {
    return a = b, i = "xml", g.ignoreDeclaration ? "" : "<?xml" + l(b[g.attributesKey], g, R) + "?>";
  }
  function h(b, g, R) {
    if (g.ignoreInstruction) return "";
    var D;
    for (D in b) if (b.hasOwnProperty(D)) break;
    var k = "instructionNameFn" in g ? g.instructionNameFn(D, b[D], i, a) : D;
    if (typeof b[D] == "object")
      return a = b, i = k, "<?" + k + l(b[D][g.attributesKey], g, R) + "?>";
    var j = b[D] ? b[D] : "";
    return "instructionFn" in g && (j = g.instructionFn(j, D, i, a)), "<?" + k + (j ? " " + j : "") + "?>";
  }
  function m(b, g) {
    return g.ignoreComment ? "" : "<!--" + ("commentFn" in g ? g.commentFn(b, i, a) : b) + "-->";
  }
  function d(b, g) {
    return g.ignoreCdata ? "" : "<![CDATA[" + ("cdataFn" in g ? g.cdataFn(b, i, a) : b.replace("]]>", "]]]]><![CDATA[>")) + "]]>";
  }
  function p(b, g) {
    return g.ignoreDoctype ? "" : "<!DOCTYPE " + ("doctypeFn" in g ? g.doctypeFn(b, i, a) : b) + ">";
  }
  function v(b, g) {
    return g.ignoreText ? "" : (b = "" + b, b = b.replace(/&amp;/g, "&"), b = b.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "textFn" in g ? g.textFn(b, i, a) : b);
  }
  function y(b, g) {
    var R;
    if (b.elements && b.elements.length) for (R = 0; R < b.elements.length; ++R) switch (b.elements[R][g.typeKey]) {
      case "text":
        if (g.indentText) return !0;
        break;
      case "cdata":
        if (g.indentCdata) return !0;
        break;
      case "instruction":
        if (g.indentInstruction) return !0;
        break;
      case "doctype":
      case "comment":
      case "element":
        return !0;
      default:
        return !0;
    }
    return !1;
  }
  function w(b, g, R) {
    a = b, i = b.name;
    var D = [], k = "elementNameFn" in g ? g.elementNameFn(b.name, b) : b.name;
    D.push("<" + k), b[g.attributesKey] && D.push(l(b[g.attributesKey], g, R));
    var j = b[g.elementsKey] && b[g.elementsKey].length || b[g.attributesKey] && b[g.attributesKey]["xml:space"] === "preserve";
    return j || ("fullTagEmptyElementFn" in g ? j = g.fullTagEmptyElementFn(b.name, b) : j = g.fullTagEmptyElement), j ? (D.push(">"), b[g.elementsKey] && b[g.elementsKey].length && (D.push(S(b[g.elementsKey], g, R + 1)), a = b, i = b.name), D.push(g.spaces && y(b, g) ? `
` + Array(R + 1).join(g.spaces) : ""), D.push("</" + k + ">")) : D.push("/>"), D.join("");
  }
  function S(b, g, R, D) {
    return b.reduce(function(k, j) {
      var Q = o(g, R, D && !k);
      switch (j.type) {
        case "element":
          return k + Q + w(j, g, R);
        case "comment":
          return k + Q + m(j[g.commentKey], g);
        case "doctype":
          return k + Q + p(j[g.doctypeKey], g);
        case "cdata":
          return k + (g.indentCdata ? Q : "") + d(j[g.cdataKey], g);
        case "text":
          return k + (g.indentText ? Q : "") + v(j[g.textKey], g);
        case "instruction":
          var L = {};
          return L[j[g.nameKey]] = j[g.attributesKey] ? j : j[g.instructionKey], k + (g.indentInstruction ? Q : "") + h(L, g, R);
      }
    }, "");
  }
  function T(b, g, R) {
    var D;
    for (D in b) if (b.hasOwnProperty(D)) switch (D) {
      case g.parentKey:
      case g.attributesKey:
        break;
      case g.textKey:
        if (g.indentText || R) return !0;
        break;
      case g.cdataKey:
        if (g.indentCdata || R) return !0;
        break;
      case g.instructionKey:
        if (g.indentInstruction || R) return !0;
        break;
      case g.doctypeKey:
      case g.commentKey:
        return !0;
      default:
        return !0;
    }
    return !1;
  }
  function C(b, g, R, D, k) {
    a = b, i = g;
    var j = "elementNameFn" in R ? R.elementNameFn(g, b) : g;
    if (typeof b > "u" || b === null || b === "") return "fullTagEmptyElementFn" in R && R.fullTagEmptyElementFn(g, b) || R.fullTagEmptyElement ? "<" + j + "></" + j + ">" : "<" + j + "/>";
    var Q = [];
    if (g) {
      if (Q.push("<" + j), typeof b != "object")
        return Q.push(">" + v(b, R) + "</" + j + ">"), Q.join("");
      b[R.attributesKey] && Q.push(l(b[R.attributesKey], R, D));
      var L = T(b, R, !0) || b[R.attributesKey] && b[R.attributesKey]["xml:space"] === "preserve";
      if (L || ("fullTagEmptyElementFn" in R ? L = R.fullTagEmptyElementFn(g, b) : L = R.fullTagEmptyElement), L) Q.push(">");
      else
        return Q.push("/>"), Q.join("");
    }
    return Q.push(I(b, R, D + 1, !1)), a = b, i = g, g && Q.push((k ? o(R, D, !1) : "") + "</" + j + ">"), Q.join("");
  }
  function I(b, g, R, D) {
    var k, j, Q, L = [];
    for (j in b) if (b.hasOwnProperty(j))
      for (Q = n(b[j]) ? b[j] : [b[j]], k = 0; k < Q.length; ++k) {
        switch (j) {
          case g.declarationKey:
            L.push(u(Q[k], g, R));
            break;
          case g.instructionKey:
            L.push((g.indentInstruction ? o(g, R, D) : "") + h(Q[k], g, R));
            break;
          case g.attributesKey:
          case g.parentKey:
            break;
          case g.textKey:
            L.push((g.indentText ? o(g, R, D) : "") + v(Q[k], g));
            break;
          case g.cdataKey:
            L.push((g.indentCdata ? o(g, R, D) : "") + d(Q[k], g));
            break;
          case g.doctypeKey:
            L.push(o(g, R, D) + p(Q[k], g));
            break;
          case g.commentKey:
            L.push(o(g, R, D) + m(Q[k], g));
            break;
          default:
            L.push(o(g, R, D) + C(Q[k], j, g, R, T(Q[k], g)));
        }
        D = D && !L.length;
      }
    return L.join("");
  }
  t.exports = function(b, g) {
    g = s(g);
    var R = [];
    return a = b, i = "_root_", g.compact ? R.push(I(b, g, 0, !0)) : (b[g.declarationKey] && R.push(u(b[g.declarationKey], g, 0)), b[g.elementsKey] && b[g.elementsKey].length && R.push(S(b[g.elementsKey], g, 0, !R.length))), R.join("");
  };
})), yc = /* @__PURE__ */ he(((e, t) => {
  var r = so();
  t.exports = function(n, a) {
    n instanceof Buffer && (n = n.toString());
    var i = null;
    if (typeof n == "string") try {
      i = JSON.parse(n);
    } catch {
      throw new Error("The JSON structure is invalid");
    }
    else i = n;
    return r(i, a);
  };
})), Nn = (/* @__PURE__ */ he(((e, t) => {
  t.exports = {
    xml2js: io(),
    xml2json: gc(),
    js2xml: so(),
    json2xml: yc()
  };
})))(), qa = (e) => {
  switch (e.type) {
    case void 0:
    case "element":
      const t = new bc(e.name, e.attributes), r = e.elements || [];
      for (const n of r) {
        const a = qa(n);
        a !== void 0 && t.push(a);
      }
      return t;
    case "text":
      return e.text;
    default:
      return;
  }
}, wc = class extends xe {
}, bc = class extends oe {
  static fromXmlString(e) {
    return qa((0, Nn.xml2js)(e, { compact: !1 }));
  }
  constructor(e, t) {
    super(e), t && this.root.push(new wc(t));
  }
  push(e) {
    this.root.push(e);
  }
}, xc = class extends oe {
  constructor(e) {
    super(""), ne(this, "_attr", void 0), this._attr = e;
  }
  prepForXml(e) {
    return { _attr: this._attr };
  }
}, oo = class extends oe {
  constructor(e, t) {
    super(e), t && (this.root = t.root);
  }
}, Ge = (e) => {
  if (isNaN(e)) throw new Error(`Invalid value '${e}' specified. Must be an integer.`);
  return Math.floor(e);
}, Ln = (e) => {
  const t = Ge(e);
  if (t < 0) throw new Error(`Invalid value '${e}' specified. Must be a positive integer.`);
  return t;
}, lo = (e, t) => {
  const r = t * 2;
  if (e.length !== r || isNaN(+`0x${e}`)) throw new Error(`Invalid hex value '${e}'. Expected ${r} digit hex value`);
  return e;
}, Si = (e) => lo(e, 1), Ka = (e) => {
  const t = e.slice(-2), r = e.substring(0, e.length - 2);
  return `${Number(r)}${t}`;
}, uo = (e) => {
  const t = Ka(e);
  if (parseFloat(t) < 0) throw new Error(`Invalid value '${t}' specified. Expected a positive number.`);
  return t;
}, lr = (e) => e === "auto" ? e : lo(e.charAt(0) === "#" ? e.substring(1) : e, 3), gt = (e) => typeof e == "string" ? Ka(e) : Ge(e), Sc = (e) => typeof e == "string" ? uo(e) : Ln(e), Me = (e) => typeof e == "string" ? uo(e) : Ln(e), Ec = (e) => {
  const t = e.substring(0, e.length - 1);
  return `${Number(t)}%`;
}, co = (e) => typeof e == "number" ? Ge(e) : e.slice(-1) === "%" ? Ec(e) : Ka(e), Tc = Ln, _c = Ln, kc = (e) => e.toISOString(), ce = class extends oe {
  constructor(e, t = !0) {
    super(e), t !== !0 && this.root.push(new He({ val: t }));
  }
}, qn = class extends oe {
  constructor(e, t) {
    super(e), this.root.push(new He({ val: Sc(t) }));
  }
}, Ac = class extends oe {
}, Vt = class extends oe {
  constructor(e, t) {
    super(e), this.root.push(new He({ val: t }));
  }
}, Sr = (e, t) => new de({
  name: e,
  attributes: { value: {
    key: "w:val",
    value: t
  } }
}), Cr = class extends oe {
  constructor(e, t) {
    super(e), this.root.push(new He({ val: t }));
  }
}, Pt = class extends oe {
  constructor(e, t) {
    super(e), this.root.push(t);
  }
}, de = class extends oe {
  constructor({ name: e, attributes: t, children: r }) {
    super(e), t && this.root.push(new Ms(t)), r && this.root.push(...r);
  }
}, Be = {
  START: "start",
  CENTER: "center",
  END: "end",
  BOTH: "both",
  MEDIUM_KASHIDA: "mediumKashida",
  DISTRIBUTE: "distribute",
  NUM_TAB: "numTab",
  HIGH_KASHIDA: "highKashida",
  LOW_KASHIDA: "lowKashida",
  THAI_DISTRIBUTE: "thaiDistribute",
  LEFT: "left",
  RIGHT: "right",
  JUSTIFIED: "both"
}, ho = (e) => new de({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Oe = (e, { color: t, size: r, space: n, style: a }) => new de({
  name: e,
  attributes: {
    style: {
      key: "w:val",
      value: a
    },
    color: {
      key: "w:color",
      value: t === void 0 ? void 0 : lr(t)
    },
    size: {
      key: "w:sz",
      value: r === void 0 ? void 0 : Tc(r)
    },
    space: {
      key: "w:space",
      value: n === void 0 ? void 0 : _c(n)
    }
  }
}), vr = {
  SINGLE: "single",
  DASH_DOT_STROKED: "dashDotStroked",
  DASHED: "dashed",
  DASH_SMALL_GAP: "dashSmallGap",
  DOT_DASH: "dotDash",
  DOT_DOT_DASH: "dotDotDash",
  DOTTED: "dotted",
  DOUBLE: "double",
  DOUBLE_WAVE: "doubleWave",
  INSET: "inset",
  NIL: "nil",
  NONE: "none",
  OUTSET: "outset",
  THICK: "thick",
  THICK_THIN_LARGE_GAP: "thickThinLargeGap",
  THICK_THIN_MEDIUM_GAP: "thickThinMediumGap",
  THICK_THIN_SMALL_GAP: "thickThinSmallGap",
  THIN_THICK_LARGE_GAP: "thinThickLargeGap",
  THIN_THICK_MEDIUM_GAP: "thinThickMediumGap",
  THIN_THICK_SMALL_GAP: "thinThickSmallGap",
  THIN_THICK_THIN_LARGE_GAP: "thinThickThinLargeGap",
  THIN_THICK_THIN_MEDIUM_GAP: "thinThickThinMediumGap",
  THIN_THICK_THIN_SMALL_GAP: "thinThickThinSmallGap",
  THREE_D_EMBOSS: "threeDEmboss",
  THREE_D_ENGRAVE: "threeDEngrave",
  TRIPLE: "triple",
  WAVE: "wave"
}, Rc = class extends Ot {
  constructor(e) {
    super("w:pBdr"), e.top && this.root.push(Oe("w:top", e.top)), e.bottom && this.root.push(Oe("w:bottom", e.bottom)), e.left && this.root.push(Oe("w:left", e.left)), e.right && this.root.push(Oe("w:right", e.right)), e.between && this.root.push(Oe("w:between", e.between));
  }
}, Cc = class extends oe {
  constructor() {
    super("w:pBdr");
    const e = Oe("w:bottom", {
      color: "auto",
      space: 1,
      style: vr.SINGLE,
      size: 6
    });
    this.root.push(e);
  }
}, Oc = ({ start: e, end: t, left: r, right: n, hanging: a, firstLine: i, firstLineChars: s }) => new de({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : gt(e)
    },
    end: {
      key: "w:end",
      value: t === void 0 ? void 0 : gt(t)
    },
    left: {
      key: "w:left",
      value: r === void 0 ? void 0 : gt(r)
    },
    right: {
      key: "w:right",
      value: n === void 0 ? void 0 : gt(n)
    },
    hanging: {
      key: "w:hanging",
      value: a === void 0 ? void 0 : Me(a)
    },
    firstLine: {
      key: "w:firstLine",
      value: i === void 0 ? void 0 : Me(i)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: s === void 0 ? void 0 : Ge(s)
    }
  }
}), Ic = () => new de({ name: "w:br" }), $a = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
}, Xa = (e, t) => new de({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: e
    },
    dirty: {
      key: "w:dirty",
      value: t
    }
  }
}), Zr = (e) => Xa($a.BEGIN, e), Jr = (e) => Xa($a.SEPARATE, e), Qr = (e) => Xa($a.END, e), ur = {
  DEFAULT: "default",
  PRESERVE: "preserve"
}, cr = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { space: "xml:space" });
  }
}, Nc = class extends oe {
  constructor() {
    super("w:instrText"), this.root.push(new cr({ space: ur.PRESERVE })), this.root.push("PAGE");
  }
}, Lc = class extends oe {
  constructor() {
    super("w:instrText"), this.root.push(new cr({ space: ur.PRESERVE })), this.root.push("NUMPAGES");
  }
}, Dc = class extends oe {
  constructor() {
    super("w:instrText"), this.root.push(new cr({ space: ur.PRESERVE })), this.root.push("SECTIONPAGES");
  }
}, Fc = class extends oe {
  constructor() {
    super("w:instrText"), this.root.push(new cr({ space: ur.PRESERVE })), this.root.push("SECTION");
  }
}, Dn = ({ fill: e, color: t, type: r }) => new de({
  name: "w:shd",
  attributes: {
    fill: {
      key: "w:fill",
      value: e === void 0 ? void 0 : lr(e)
    },
    color: {
      key: "w:color",
      value: t === void 0 ? void 0 : lr(t)
    },
    type: {
      key: "w:val",
      value: r
    }
  }
}), je = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
}, Pc = class extends oe {
  constructor(e) {
    super("w:del"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Uc = class extends oe {
  constructor(e) {
    super("w:ins"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Bc = { DOT: "dot" }, Mc = (e = Bc.DOT) => new de({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Gc = class extends oe {
  constructor(e) {
    super("w:spacing"), this.root.push(new He({ val: gt(e) }));
  }
}, Hc = class extends oe {
  constructor(e) {
    super("w:color"), this.root.push(new He({ val: lr(e) }));
  }
}, Wc = class extends oe {
  constructor(e) {
    super("w:highlight"), this.root.push(new He({ val: e }));
  }
}, zc = class extends oe {
  constructor(e) {
    super("w:highlightCs"), this.root.push(new He({ val: e }));
  }
}, jc = (e) => new de({
  name: "w:lang",
  attributes: {
    value: {
      key: "w:val",
      value: e.value
    },
    eastAsia: {
      key: "w:eastAsia",
      value: e.eastAsia
    },
    bidirectional: {
      key: "w:bidi",
      value: e.bidirectional
    }
  }
}), Kn = (e, t) => {
  if (typeof e == "string") {
    const n = e;
    return new de({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: n
        },
        cs: {
          key: "w:cs",
          value: n
        },
        eastAsia: {
          key: "w:eastAsia",
          value: n
        },
        hAnsi: {
          key: "w:hAnsi",
          value: n
        },
        hint: {
          key: "w:hint",
          value: t
        }
      }
    });
  }
  const r = e;
  return new de({
    name: "w:rFonts",
    attributes: {
      ascii: {
        key: "w:ascii",
        value: r.ascii
      },
      cs: {
        key: "w:cs",
        value: r.cs
      },
      eastAsia: {
        key: "w:eastAsia",
        value: r.eastAsia
      },
      hAnsi: {
        key: "w:hAnsi",
        value: r.hAnsi
      },
      hint: {
        key: "w:hint",
        value: r.hint
      }
    }
  });
}, fo = (e) => new de({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Vc = () => fo("superscript"), qc = () => fo("subscript"), po = {
  SINGLE: "single",
  WORDS: "words",
  DOUBLE: "double",
  THICK: "thick",
  DOTTED: "dotted",
  DOTTEDHEAVY: "dottedHeavy",
  DASH: "dash",
  DASHEDHEAVY: "dashedHeavy",
  DASHLONG: "dashLong",
  DASHLONGHEAVY: "dashLongHeavy",
  DOTDASH: "dotDash",
  DASHDOTHEAVY: "dashDotHeavy",
  DOTDOTDASH: "dotDotDash",
  DASHDOTDOTHEAVY: "dashDotDotHeavy",
  WAVE: "wave",
  WAVYHEAVY: "wavyHeavy",
  WAVYDOUBLE: "wavyDouble",
  NONE: "none"
}, Kc = (e = po.SINGLE, t) => new de({
  name: "w:u",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    color: {
      key: "w:color",
      value: t === void 0 ? void 0 : lr(t)
    }
  }
}), Lt = class extends Ot {
  constructor(e) {
    if (super("w:rPr"), !e) return;
    if (e.style && this.push(new Vt("w:rStyle", e.style)), e.font && (typeof e.font == "string" ? this.push(Kn(e.font)) : "name" in e.font ? this.push(Kn(e.font.name, e.font.hint)) : this.push(Kn(e.font))), e.bold !== void 0 && this.push(new ce("w:b", e.bold)), e.boldComplexScript === void 0 && e.bold !== void 0 || e.boldComplexScript) {
      var t;
      this.push(new ce("w:bCs", (t = e.boldComplexScript) !== null && t !== void 0 ? t : e.bold));
    }
    if (e.italics !== void 0 && this.push(new ce("w:i", e.italics)), e.italicsComplexScript === void 0 && e.italics !== void 0 || e.italicsComplexScript) {
      var r;
      this.push(new ce("w:iCs", (r = e.italicsComplexScript) !== null && r !== void 0 ? r : e.italics));
    }
    e.smallCaps !== void 0 ? this.push(new ce("w:smallCaps", e.smallCaps)) : e.allCaps !== void 0 && this.push(new ce("w:caps", e.allCaps)), e.strike !== void 0 && this.push(new ce("w:strike", e.strike)), e.doubleStrike !== void 0 && this.push(new ce("w:dstrike", e.doubleStrike)), e.emboss !== void 0 && this.push(new ce("w:emboss", e.emboss)), e.imprint !== void 0 && this.push(new ce("w:imprint", e.imprint)), e.noProof !== void 0 && this.push(new ce("w:noProof", e.noProof)), e.snapToGrid !== void 0 && this.push(new ce("w:snapToGrid", e.snapToGrid)), e.vanish && this.push(new ce("w:vanish", e.vanish)), e.color && this.push(new Hc(e.color)), e.characterSpacing && this.push(new Gc(e.characterSpacing)), e.scale !== void 0 && this.push(new Cr("w:w", e.scale)), e.kern && this.push(new qn("w:kern", e.kern)), e.position && this.push(new Vt("w:position", e.position)), e.size !== void 0 && this.push(new qn("w:sz", e.size));
    const n = e.sizeComplexScript === void 0 || e.sizeComplexScript === !0 ? e.size : e.sizeComplexScript;
    n && this.push(new qn("w:szCs", n)), e.highlight && this.push(new Wc(e.highlight));
    const a = e.highlightComplexScript === void 0 || e.highlightComplexScript === !0 ? e.highlight : e.highlightComplexScript;
    a && this.push(new zc(a)), e.underline && this.push(Kc(e.underline.type, e.underline.color)), e.effect && this.push(new Vt("w:effect", e.effect)), e.border && this.push(Oe("w:bdr", e.border)), e.shading && this.push(Dn(e.shading)), e.subScript && this.push(qc()), e.superScript && this.push(Vc()), e.rightToLeft !== void 0 && this.push(new ce("w:rtl", e.rightToLeft)), e.emphasisMark && this.push(Mc(e.emphasisMark.type)), e.language && this.push(jc(e.language)), e.specVanish && this.push(new ce("w:specVanish", e.vanish)), e.math && this.push(new ce("w:oMath", e.math)), e.revision && this.push(new Xc(e.revision));
  }
  push(e) {
    this.root.push(e);
  }
}, $c = class extends Lt {
  constructor(e) {
    super(e), e?.insertion && this.push(new Uc(e.insertion)), e?.deletion && this.push(new Pc(e.deletion));
  }
}, Xc = class extends oe {
  constructor(e) {
    super("w:rPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.addChildElement(new Lt(e));
  }
}, ba = class extends oe {
  constructor(e) {
    if (super("w:t"), typeof e == "string")
      this.root.push(new cr({ space: ur.PRESERVE })), this.root.push(e);
    else {
      var t;
      this.root.push(new cr({ space: (t = e.space) !== null && t !== void 0 ? t : ur.DEFAULT })), this.root.push(e.text);
    }
  }
}, en = {
  CURRENT: "CURRENT",
  TOTAL_PAGES: "TOTAL_PAGES",
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  CURRENT_SECTION: "SECTION"
}, Xt = class extends oe {
  constructor(e) {
    if (super("w:r"), ne(this, "properties", void 0), this.properties = new Lt(e), this.root.push(this.properties), e.break) for (let t = 0; t < e.break; t++) this.root.push(Ic());
    if (e.children) for (const t of e.children) {
      if (typeof t == "string") {
        switch (t) {
          case en.CURRENT:
            this.root.push(Zr()), this.root.push(new Nc()), this.root.push(Jr()), this.root.push(Qr());
            break;
          case en.TOTAL_PAGES:
            this.root.push(Zr()), this.root.push(new Lc()), this.root.push(Jr()), this.root.push(Qr());
            break;
          case en.TOTAL_PAGES_IN_SECTION:
            this.root.push(Zr()), this.root.push(new Dc()), this.root.push(Jr()), this.root.push(Qr());
            break;
          case en.CURRENT_SECTION:
            this.root.push(Zr()), this.root.push(new Fc()), this.root.push(Jr()), this.root.push(Qr());
            break;
          default:
            this.root.push(new ba(t));
            break;
        }
        continue;
      }
      this.root.push(t);
    }
    else e.text !== void 0 && this.root.push(new ba(e.text));
  }
}, Ye = class extends Xt {
  constructor(e) {
    super(typeof e == "string" ? { text: e } : e);
  }
}, Gr = /* @__PURE__ */ he(((e, t) => {
  t.exports = r;
  function r(n, a) {
    if (!n) throw new Error(a || "Assertion failed");
  }
  r.equal = function(a, i, s) {
    if (a != i) throw new Error(s || "Assertion failed: " + a + " != " + i);
  };
})), ft = /* @__PURE__ */ he(((e) => {
  var t = Gr();
  e.inherits = It();
  function r(L, W) {
    return (L.charCodeAt(W) & 64512) !== 55296 || W < 0 || W + 1 >= L.length ? !1 : (L.charCodeAt(W + 1) & 64512) === 56320;
  }
  function n(L, W) {
    if (Array.isArray(L)) return L.slice();
    if (!L) return [];
    var A = [];
    if (typeof L == "string")
      if (W) {
        if (W === "hex")
          for (L = L.replace(/[^a-z0-9]+/gi, ""), L.length % 2 !== 0 && (L = "0" + L), Z = 0; Z < L.length; Z += 2) A.push(parseInt(L[Z] + L[Z + 1], 16));
      } else for (var z = 0, Z = 0; Z < L.length; Z++) {
        var q = L.charCodeAt(Z);
        q < 128 ? A[z++] = q : q < 2048 ? (A[z++] = q >> 6 | 192, A[z++] = q & 63 | 128) : r(L, Z) ? (q = 65536 + ((q & 1023) << 10) + (L.charCodeAt(++Z) & 1023), A[z++] = q >> 18 | 240, A[z++] = q >> 12 & 63 | 128, A[z++] = q >> 6 & 63 | 128, A[z++] = q & 63 | 128) : (A[z++] = q >> 12 | 224, A[z++] = q >> 6 & 63 | 128, A[z++] = q & 63 | 128);
      }
    else for (Z = 0; Z < L.length; Z++) A[Z] = L[Z] | 0;
    return A;
  }
  e.toArray = n;
  function a(L) {
    for (var W = "", A = 0; A < L.length; A++) W += o(L[A].toString(16));
    return W;
  }
  e.toHex = a;
  function i(L) {
    return (L >>> 24 | L >>> 8 & 65280 | L << 8 & 16711680 | (L & 255) << 24) >>> 0;
  }
  e.htonl = i;
  function s(L, W) {
    for (var A = "", z = 0; z < L.length; z++) {
      var Z = L[z];
      W === "little" && (Z = i(Z)), A += l(Z.toString(16));
    }
    return A;
  }
  e.toHex32 = s;
  function o(L) {
    return L.length === 1 ? "0" + L : L;
  }
  e.zero2 = o;
  function l(L) {
    return L.length === 7 ? "0" + L : L.length === 6 ? "00" + L : L.length === 5 ? "000" + L : L.length === 4 ? "0000" + L : L.length === 3 ? "00000" + L : L.length === 2 ? "000000" + L : L.length === 1 ? "0000000" + L : L;
  }
  e.zero8 = l;
  function u(L, W, A, z) {
    var Z = A - W;
    t(Z % 4 === 0);
    for (var q = new Array(Z / 4), ie = 0, X = W; ie < q.length; ie++, X += 4) {
      var ee;
      z === "big" ? ee = L[X] << 24 | L[X + 1] << 16 | L[X + 2] << 8 | L[X + 3] : ee = L[X + 3] << 24 | L[X + 2] << 16 | L[X + 1] << 8 | L[X], q[ie] = ee >>> 0;
    }
    return q;
  }
  e.join32 = u;
  function h(L, W) {
    for (var A = new Array(L.length * 4), z = 0, Z = 0; z < L.length; z++, Z += 4) {
      var q = L[z];
      W === "big" ? (A[Z] = q >>> 24, A[Z + 1] = q >>> 16 & 255, A[Z + 2] = q >>> 8 & 255, A[Z + 3] = q & 255) : (A[Z + 3] = q >>> 24, A[Z + 2] = q >>> 16 & 255, A[Z + 1] = q >>> 8 & 255, A[Z] = q & 255);
    }
    return A;
  }
  e.split32 = h;
  function m(L, W) {
    return L >>> W | L << 32 - W;
  }
  e.rotr32 = m;
  function d(L, W) {
    return L << W | L >>> 32 - W;
  }
  e.rotl32 = d;
  function p(L, W) {
    return L + W >>> 0;
  }
  e.sum32 = p;
  function v(L, W, A) {
    return L + W + A >>> 0;
  }
  e.sum32_3 = v;
  function y(L, W, A, z) {
    return L + W + A + z >>> 0;
  }
  e.sum32_4 = y;
  function w(L, W, A, z, Z) {
    return L + W + A + z + Z >>> 0;
  }
  e.sum32_5 = w;
  function S(L, W, A, z) {
    var Z = L[W], q = z + L[W + 1] >>> 0;
    L[W] = (q < z ? 1 : 0) + A + Z >>> 0, L[W + 1] = q;
  }
  e.sum64 = S;
  function T(L, W, A, z) {
    return (W + z >>> 0 < W ? 1 : 0) + L + A >>> 0;
  }
  e.sum64_hi = T;
  function C(L, W, A, z) {
    return W + z >>> 0;
  }
  e.sum64_lo = C;
  function I(L, W, A, z, Z, q, ie, X) {
    var ee = 0, V = W;
    return V = V + z >>> 0, ee += V < W ? 1 : 0, V = V + q >>> 0, ee += V < q ? 1 : 0, V = V + X >>> 0, ee += V < X ? 1 : 0, L + A + Z + ie + ee >>> 0;
  }
  e.sum64_4_hi = I;
  function b(L, W, A, z, Z, q, ie, X) {
    return W + z + q + X >>> 0;
  }
  e.sum64_4_lo = b;
  function g(L, W, A, z, Z, q, ie, X, ee, V) {
    var F = 0, Y = W;
    return Y = Y + z >>> 0, F += Y < W ? 1 : 0, Y = Y + q >>> 0, F += Y < q ? 1 : 0, Y = Y + X >>> 0, F += Y < X ? 1 : 0, Y = Y + V >>> 0, F += Y < V ? 1 : 0, L + A + Z + ie + ee + F >>> 0;
  }
  e.sum64_5_hi = g;
  function R(L, W, A, z, Z, q, ie, X, ee, V) {
    return W + z + q + X + V >>> 0;
  }
  e.sum64_5_lo = R;
  function D(L, W, A) {
    return (W << 32 - A | L >>> A) >>> 0;
  }
  e.rotr64_hi = D;
  function k(L, W, A) {
    return (L << 32 - A | W >>> A) >>> 0;
  }
  e.rotr64_lo = k;
  function j(L, W, A) {
    return L >>> A;
  }
  e.shr64_hi = j;
  function Q(L, W, A) {
    return (L << 32 - A | W >>> A) >>> 0;
  }
  e.shr64_lo = Q;
})), Hr = /* @__PURE__ */ he(((e) => {
  var t = ft(), r = Gr();
  function n() {
    this.pending = null, this.pendingTotal = 0, this.blockSize = this.constructor.blockSize, this.outSize = this.constructor.outSize, this.hmacStrength = this.constructor.hmacStrength, this.padLength = this.constructor.padLength / 8, this.endian = "big", this._delta8 = this.blockSize / 8, this._delta32 = this.blockSize / 32;
  }
  e.BlockHash = n, n.prototype.update = function(i, s) {
    if (i = t.toArray(i, s), this.pending ? this.pending = this.pending.concat(i) : this.pending = i, this.pendingTotal += i.length, this.pending.length >= this._delta8) {
      i = this.pending;
      var o = i.length % this._delta8;
      this.pending = i.slice(i.length - o, i.length), this.pending.length === 0 && (this.pending = null), i = t.join32(i, 0, i.length - o, this.endian);
      for (var l = 0; l < i.length; l += this._delta32) this._update(i, l, l + this._delta32);
    }
    return this;
  }, n.prototype.digest = function(i) {
    return this.update(this._pad()), r(this.pending === null), this._digest(i);
  }, n.prototype._pad = function() {
    var i = this.pendingTotal, s = this._delta8, o = s - (i + this.padLength) % s, l = new Array(o + this.padLength);
    l[0] = 128;
    for (var u = 1; u < o; u++) l[u] = 0;
    if (i <<= 3, this.endian === "big") {
      for (var h = 8; h < this.padLength; h++) l[u++] = 0;
      l[u++] = 0, l[u++] = 0, l[u++] = 0, l[u++] = 0, l[u++] = i >>> 24 & 255, l[u++] = i >>> 16 & 255, l[u++] = i >>> 8 & 255, l[u++] = i & 255;
    } else
      for (l[u++] = i & 255, l[u++] = i >>> 8 & 255, l[u++] = i >>> 16 & 255, l[u++] = i >>> 24 & 255, l[u++] = 0, l[u++] = 0, l[u++] = 0, l[u++] = 0, h = 8; h < this.padLength; h++) l[u++] = 0;
    return l;
  };
})), mo = /* @__PURE__ */ he(((e) => {
  var t = ft().rotr32;
  function r(h, m, d, p) {
    if (h === 0) return n(m, d, p);
    if (h === 1 || h === 3) return i(m, d, p);
    if (h === 2) return a(m, d, p);
  }
  e.ft_1 = r;
  function n(h, m, d) {
    return h & m ^ ~h & d;
  }
  e.ch32 = n;
  function a(h, m, d) {
    return h & m ^ h & d ^ m & d;
  }
  e.maj32 = a;
  function i(h, m, d) {
    return h ^ m ^ d;
  }
  e.p32 = i;
  function s(h) {
    return t(h, 2) ^ t(h, 13) ^ t(h, 22);
  }
  e.s0_256 = s;
  function o(h) {
    return t(h, 6) ^ t(h, 11) ^ t(h, 25);
  }
  e.s1_256 = o;
  function l(h) {
    return t(h, 7) ^ t(h, 18) ^ h >>> 3;
  }
  e.g0_256 = l;
  function u(h) {
    return t(h, 17) ^ t(h, 19) ^ h >>> 10;
  }
  e.g1_256 = u;
})), Yc = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = Hr(), a = mo(), i = r.rotl32, s = r.sum32, o = r.sum32_5, l = a.ft_1, u = n.BlockHash, h = [
    1518500249,
    1859775393,
    2400959708,
    3395469782
  ];
  function m() {
    if (!(this instanceof m)) return new m();
    u.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.W = new Array(80);
  }
  r.inherits(m, u), t.exports = m, m.blockSize = 512, m.outSize = 160, m.hmacStrength = 80, m.padLength = 64, m.prototype._update = function(p, v) {
    for (var y = this.W, w = 0; w < 16; w++) y[w] = p[v + w];
    for (; w < y.length; w++) y[w] = i(y[w - 3] ^ y[w - 8] ^ y[w - 14] ^ y[w - 16], 1);
    var S = this.h[0], T = this.h[1], C = this.h[2], I = this.h[3], b = this.h[4];
    for (w = 0; w < y.length; w++) {
      var g = ~~(w / 20), R = o(i(S, 5), l(g, T, C, I), b, y[w], h[g]);
      b = I, I = C, C = i(T, 30), T = S, S = R;
    }
    this.h[0] = s(this.h[0], S), this.h[1] = s(this.h[1], T), this.h[2] = s(this.h[2], C), this.h[3] = s(this.h[3], I), this.h[4] = s(this.h[4], b);
  }, m.prototype._digest = function(p) {
    return p === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), vo = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = Hr(), a = mo(), i = Gr(), s = r.sum32, o = r.sum32_4, l = r.sum32_5, u = a.ch32, h = a.maj32, m = a.s0_256, d = a.s1_256, p = a.g0_256, v = a.g1_256, y = n.BlockHash, w = [
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ];
  function S() {
    if (!(this instanceof S)) return new S();
    y.call(this), this.h = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ], this.k = w, this.W = new Array(64);
  }
  r.inherits(S, y), t.exports = S, S.blockSize = 512, S.outSize = 256, S.hmacStrength = 192, S.padLength = 64, S.prototype._update = function(C, I) {
    for (var b = this.W, g = 0; g < 16; g++) b[g] = C[I + g];
    for (; g < b.length; g++) b[g] = o(v(b[g - 2]), b[g - 7], p(b[g - 15]), b[g - 16]);
    var R = this.h[0], D = this.h[1], k = this.h[2], j = this.h[3], Q = this.h[4], L = this.h[5], W = this.h[6], A = this.h[7];
    for (i(this.k.length === b.length), g = 0; g < b.length; g++) {
      var z = l(A, d(Q), u(Q, L, W), this.k[g], b[g]), Z = s(m(R), h(R, D, k));
      A = W, W = L, L = Q, Q = s(j, z), j = k, k = D, D = R, R = s(z, Z);
    }
    this.h[0] = s(this.h[0], R), this.h[1] = s(this.h[1], D), this.h[2] = s(this.h[2], k), this.h[3] = s(this.h[3], j), this.h[4] = s(this.h[4], Q), this.h[5] = s(this.h[5], L), this.h[6] = s(this.h[6], W), this.h[7] = s(this.h[7], A);
  }, S.prototype._digest = function(C) {
    return C === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), Zc = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = vo();
  function a() {
    if (!(this instanceof a)) return new a();
    n.call(this), this.h = [
      3238371032,
      914150663,
      812702999,
      4144912697,
      4290775857,
      1750603025,
      1694076839,
      3204075428
    ];
  }
  r.inherits(a, n), t.exports = a, a.blockSize = 512, a.outSize = 224, a.hmacStrength = 192, a.padLength = 64, a.prototype._digest = function(s) {
    return s === "hex" ? r.toHex32(this.h.slice(0, 7), "big") : r.split32(this.h.slice(0, 7), "big");
  };
})), go = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = Hr(), a = Gr(), i = r.rotr64_hi, s = r.rotr64_lo, o = r.shr64_hi, l = r.shr64_lo, u = r.sum64, h = r.sum64_hi, m = r.sum64_lo, d = r.sum64_4_hi, p = r.sum64_4_lo, v = r.sum64_5_hi, y = r.sum64_5_lo, w = n.BlockHash, S = [
    1116352408,
    3609767458,
    1899447441,
    602891725,
    3049323471,
    3964484399,
    3921009573,
    2173295548,
    961987163,
    4081628472,
    1508970993,
    3053834265,
    2453635748,
    2937671579,
    2870763221,
    3664609560,
    3624381080,
    2734883394,
    310598401,
    1164996542,
    607225278,
    1323610764,
    1426881987,
    3590304994,
    1925078388,
    4068182383,
    2162078206,
    991336113,
    2614888103,
    633803317,
    3248222580,
    3479774868,
    3835390401,
    2666613458,
    4022224774,
    944711139,
    264347078,
    2341262773,
    604807628,
    2007800933,
    770255983,
    1495990901,
    1249150122,
    1856431235,
    1555081692,
    3175218132,
    1996064986,
    2198950837,
    2554220882,
    3999719339,
    2821834349,
    766784016,
    2952996808,
    2566594879,
    3210313671,
    3203337956,
    3336571891,
    1034457026,
    3584528711,
    2466948901,
    113926993,
    3758326383,
    338241895,
    168717936,
    666307205,
    1188179964,
    773529912,
    1546045734,
    1294757372,
    1522805485,
    1396182291,
    2643833823,
    1695183700,
    2343527390,
    1986661051,
    1014477480,
    2177026350,
    1206759142,
    2456956037,
    344077627,
    2730485921,
    1290863460,
    2820302411,
    3158454273,
    3259730800,
    3505952657,
    3345764771,
    106217008,
    3516065817,
    3606008344,
    3600352804,
    1432725776,
    4094571909,
    1467031594,
    275423344,
    851169720,
    430227734,
    3100823752,
    506948616,
    1363258195,
    659060556,
    3750685593,
    883997877,
    3785050280,
    958139571,
    3318307427,
    1322822218,
    3812723403,
    1537002063,
    2003034995,
    1747873779,
    3602036899,
    1955562222,
    1575990012,
    2024104815,
    1125592928,
    2227730452,
    2716904306,
    2361852424,
    442776044,
    2428436474,
    593698344,
    2756734187,
    3733110249,
    3204031479,
    2999351573,
    3329325298,
    3815920427,
    3391569614,
    3928383900,
    3515267271,
    566280711,
    3940187606,
    3454069534,
    4118630271,
    4000239992,
    116418474,
    1914138554,
    174292421,
    2731055270,
    289380356,
    3203993006,
    460393269,
    320620315,
    685471733,
    587496836,
    852142971,
    1086792851,
    1017036298,
    365543100,
    1126000580,
    2618297676,
    1288033470,
    3409855158,
    1501505948,
    4234509866,
    1607167915,
    987167468,
    1816402316,
    1246189591
  ];
  function T() {
    if (!(this instanceof T)) return new T();
    w.call(this), this.h = [
      1779033703,
      4089235720,
      3144134277,
      2227873595,
      1013904242,
      4271175723,
      2773480762,
      1595750129,
      1359893119,
      2917565137,
      2600822924,
      725511199,
      528734635,
      4215389547,
      1541459225,
      327033209
    ], this.k = S, this.W = new Array(160);
  }
  r.inherits(T, w), t.exports = T, T.blockSize = 1024, T.outSize = 512, T.hmacStrength = 192, T.padLength = 128, T.prototype._prepareBlock = function(Z, q) {
    for (var ie = this.W, X = 0; X < 32; X++) ie[X] = Z[q + X];
    for (; X < ie.length; X += 2) {
      var ee = W(ie[X - 4], ie[X - 3]), V = A(ie[X - 4], ie[X - 3]), F = ie[X - 14], Y = ie[X - 13], J = Q(ie[X - 30], ie[X - 29]), re = L(ie[X - 30], ie[X - 29]), ve = ie[X - 32], O = ie[X - 31];
      ie[X] = d(ee, V, F, Y, J, re, ve, O), ie[X + 1] = p(ee, V, F, Y, J, re, ve, O);
    }
  }, T.prototype._update = function(Z, q) {
    this._prepareBlock(Z, q);
    var ie = this.W, X = this.h[0], ee = this.h[1], V = this.h[2], F = this.h[3], Y = this.h[4], J = this.h[5], re = this.h[6], ve = this.h[7], O = this.h[8], E = this.h[9], G = this.h[10], M = this.h[11], ae = this.h[12], P = this.h[13], U = this.h[14], x = this.h[15];
    a(this.k.length === ie.length);
    for (var $ = 0; $ < ie.length; $ += 2) {
      var N = U, c = x, f = k(O, E), _ = j(O, E), B = C(O, E, G, M, ae, P), K = I(O, E, G, M, ae, P), H = this.k[$], se = this.k[$ + 1], ue = ie[$], le = ie[$ + 1], pe = v(N, c, f, _, B, K, H, se, ue, le), be = y(N, c, f, _, B, K, H, se, ue, le);
      N = R(X, ee), c = D(X, ee), f = b(X, ee, V, F, Y, J), _ = g(X, ee, V, F, Y, J);
      var Se = h(N, c, f, _), Pe = m(N, c, f, _);
      U = ae, x = P, ae = G, P = M, G = O, M = E, O = h(re, ve, pe, be), E = m(ve, ve, pe, be), re = Y, ve = J, Y = V, J = F, V = X, F = ee, X = h(pe, be, Se, Pe), ee = m(pe, be, Se, Pe);
    }
    u(this.h, 0, X, ee), u(this.h, 2, V, F), u(this.h, 4, Y, J), u(this.h, 6, re, ve), u(this.h, 8, O, E), u(this.h, 10, G, M), u(this.h, 12, ae, P), u(this.h, 14, U, x);
  }, T.prototype._digest = function(Z) {
    return Z === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
  function C(z, Z, q, ie, X) {
    var ee = z & q ^ ~z & X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function I(z, Z, q, ie, X, ee) {
    var V = Z & ie ^ ~Z & ee;
    return V < 0 && (V += 4294967296), V;
  }
  function b(z, Z, q, ie, X) {
    var ee = z & q ^ z & X ^ q & X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function g(z, Z, q, ie, X, ee) {
    var V = Z & ie ^ Z & ee ^ ie & ee;
    return V < 0 && (V += 4294967296), V;
  }
  function R(z, Z) {
    var q = i(z, Z, 28), ie = i(Z, z, 2), X = i(Z, z, 7), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function D(z, Z) {
    var q = s(z, Z, 28), ie = s(Z, z, 2), X = s(Z, z, 7), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function k(z, Z) {
    var q = i(z, Z, 14), ie = i(z, Z, 18), X = i(Z, z, 9), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function j(z, Z) {
    var q = s(z, Z, 14), ie = s(z, Z, 18), X = s(Z, z, 9), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function Q(z, Z) {
    var q = i(z, Z, 1), ie = i(z, Z, 8), X = o(z, Z, 7), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function L(z, Z) {
    var q = s(z, Z, 1), ie = s(z, Z, 8), X = l(z, Z, 7), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function W(z, Z) {
    var q = i(z, Z, 19), ie = i(Z, z, 29), X = o(z, Z, 6), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
  function A(z, Z) {
    var q = s(z, Z, 19), ie = s(Z, z, 29), X = l(z, Z, 6), ee = q ^ ie ^ X;
    return ee < 0 && (ee += 4294967296), ee;
  }
})), Jc = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = go();
  function a() {
    if (!(this instanceof a)) return new a();
    n.call(this), this.h = [
      3418070365,
      3238371032,
      1654270250,
      914150663,
      2438529370,
      812702999,
      355462360,
      4144912697,
      1731405415,
      4290775857,
      2394180231,
      1750603025,
      3675008525,
      1694076839,
      1203062813,
      3204075428
    ];
  }
  r.inherits(a, n), t.exports = a, a.blockSize = 1024, a.outSize = 384, a.hmacStrength = 192, a.padLength = 128, a.prototype._digest = function(s) {
    return s === "hex" ? r.toHex32(this.h.slice(0, 12), "big") : r.split32(this.h.slice(0, 12), "big");
  };
})), Qc = /* @__PURE__ */ he(((e) => {
  e.sha1 = Yc(), e.sha224 = Zc(), e.sha256 = vo(), e.sha384 = Jc(), e.sha512 = go();
})), eh = /* @__PURE__ */ he(((e) => {
  var t = ft(), r = Hr(), n = t.rotl32, a = t.sum32, i = t.sum32_3, s = t.sum32_4, o = r.BlockHash;
  function l() {
    if (!(this instanceof l)) return new l();
    o.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.endian = "little";
  }
  t.inherits(l, o), e.ripemd160 = l, l.blockSize = 512, l.outSize = 160, l.hmacStrength = 192, l.padLength = 64, l.prototype._update = function(S, T) {
    for (var C = this.h[0], I = this.h[1], b = this.h[2], g = this.h[3], R = this.h[4], D = C, k = I, j = b, Q = g, L = R, W = 0; W < 80; W++) {
      var A = a(n(s(C, u(W, I, b, g), S[d[W] + T], h(W)), v[W]), R);
      C = R, R = g, g = n(b, 10), b = I, I = A, A = a(n(s(D, u(79 - W, k, j, Q), S[p[W] + T], m(W)), y[W]), L), D = L, L = Q, Q = n(j, 10), j = k, k = A;
    }
    A = i(this.h[1], b, Q), this.h[1] = i(this.h[2], g, L), this.h[2] = i(this.h[3], R, D), this.h[3] = i(this.h[4], C, k), this.h[4] = i(this.h[0], I, j), this.h[0] = A;
  }, l.prototype._digest = function(S) {
    return S === "hex" ? t.toHex32(this.h, "little") : t.split32(this.h, "little");
  };
  function u(w, S, T, C) {
    return w <= 15 ? S ^ T ^ C : w <= 31 ? S & T | ~S & C : w <= 47 ? (S | ~T) ^ C : w <= 63 ? S & C | T & ~C : S ^ (T | ~C);
  }
  function h(w) {
    return w <= 15 ? 0 : w <= 31 ? 1518500249 : w <= 47 ? 1859775393 : w <= 63 ? 2400959708 : 2840853838;
  }
  function m(w) {
    return w <= 15 ? 1352829926 : w <= 31 ? 1548603684 : w <= 47 ? 1836072691 : w <= 63 ? 2053994217 : 0;
  }
  var d = [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    7,
    4,
    13,
    1,
    10,
    6,
    15,
    3,
    12,
    0,
    9,
    5,
    2,
    14,
    11,
    8,
    3,
    10,
    14,
    4,
    9,
    15,
    8,
    1,
    2,
    7,
    0,
    6,
    13,
    11,
    5,
    12,
    1,
    9,
    11,
    10,
    0,
    8,
    12,
    4,
    13,
    3,
    7,
    15,
    14,
    5,
    6,
    2,
    4,
    0,
    5,
    9,
    7,
    12,
    2,
    10,
    14,
    1,
    3,
    8,
    11,
    6,
    15,
    13
  ], p = [
    5,
    14,
    7,
    0,
    9,
    2,
    11,
    4,
    13,
    6,
    15,
    8,
    1,
    10,
    3,
    12,
    6,
    11,
    3,
    7,
    0,
    13,
    5,
    10,
    14,
    15,
    8,
    12,
    4,
    9,
    1,
    2,
    15,
    5,
    1,
    3,
    7,
    14,
    6,
    9,
    11,
    8,
    12,
    2,
    10,
    0,
    4,
    13,
    8,
    6,
    4,
    1,
    3,
    11,
    15,
    0,
    5,
    12,
    2,
    13,
    9,
    7,
    10,
    14,
    12,
    15,
    10,
    4,
    1,
    5,
    8,
    7,
    6,
    2,
    13,
    14,
    0,
    3,
    9,
    11
  ], v = [
    11,
    14,
    15,
    12,
    5,
    8,
    7,
    9,
    11,
    13,
    14,
    15,
    6,
    7,
    9,
    8,
    7,
    6,
    8,
    13,
    11,
    9,
    7,
    15,
    7,
    12,
    15,
    9,
    11,
    7,
    13,
    12,
    11,
    13,
    6,
    7,
    14,
    9,
    13,
    15,
    14,
    8,
    13,
    6,
    5,
    12,
    7,
    5,
    11,
    12,
    14,
    15,
    14,
    15,
    9,
    8,
    9,
    14,
    5,
    6,
    8,
    6,
    5,
    12,
    9,
    15,
    5,
    11,
    6,
    8,
    13,
    12,
    5,
    12,
    13,
    14,
    11,
    8,
    5,
    6
  ], y = [
    8,
    9,
    9,
    11,
    13,
    15,
    15,
    5,
    7,
    7,
    8,
    11,
    14,
    14,
    12,
    6,
    9,
    13,
    15,
    7,
    12,
    8,
    9,
    11,
    7,
    7,
    12,
    7,
    6,
    15,
    13,
    11,
    9,
    7,
    15,
    11,
    8,
    6,
    6,
    14,
    12,
    13,
    5,
    14,
    13,
    13,
    7,
    5,
    15,
    5,
    8,
    11,
    14,
    14,
    6,
    14,
    6,
    9,
    12,
    9,
    12,
    5,
    15,
    8,
    8,
    5,
    12,
    9,
    12,
    5,
    14,
    6,
    8,
    13,
    6,
    5,
    15,
    13,
    11,
    11
  ];
})), th = /* @__PURE__ */ he(((e, t) => {
  var r = ft(), n = Gr();
  function a(i, s, o) {
    if (!(this instanceof a)) return new a(i, s, o);
    this.Hash = i, this.blockSize = i.blockSize / 8, this.outSize = i.outSize / 8, this.inner = null, this.outer = null, this._init(r.toArray(s, o));
  }
  t.exports = a, a.prototype._init = function(s) {
    s.length > this.blockSize && (s = new this.Hash().update(s).digest()), n(s.length <= this.blockSize);
    for (var o = s.length; o < this.blockSize; o++) s.push(0);
    for (o = 0; o < s.length; o++) s[o] ^= 54;
    for (this.inner = new this.Hash().update(s), o = 0; o < s.length; o++) s[o] ^= 106;
    this.outer = new this.Hash().update(s);
  }, a.prototype.update = function(s, o) {
    return this.inner.update(s, o), this;
  }, a.prototype.digest = function(s) {
    return this.outer.update(this.inner.digest()), this.outer.digest(s);
  };
})), rh = /* @__PURE__ */ Pa((/* @__PURE__ */ he(((e) => {
  var t = e;
  t.utils = ft(), t.common = Hr(), t.sha = Qc(), t.ripemd = eh(), t.hmac = th(), t.sha1 = t.sha.sha1, t.sha256 = t.sha.sha256, t.sha224 = t.sha.sha224, t.sha384 = t.sha.sha384, t.sha512 = t.sha.sha512, t.ripemd160 = t.ripemd.ripemd160;
})))(), 1), nh = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", ah = (e, t = 21) => (r = t) => {
  let n = "", a = r | 0;
  for (; a--; ) n += e[Math.random() * e.length | 0];
  return n;
}, ih = (e = 21) => {
  let t = "", r = e | 0;
  for (; r--; ) t += nh[Math.random() * 64 | 0];
  return t;
}, Xe = (e) => Math.floor(e * 72 * 20), Fn = (e = 0) => {
  let t = e;
  return () => ++t;
}, sh = () => Fn(), oh = () => Fn(1), lh = () => Fn(), uh = () => Fn(), yo = () => ih().toLowerCase(), Ei = (e) => rh.default.sha1().update(e instanceof ArrayBuffer ? new Uint8Array(e) : e).digest("hex"), Er = (e) => ah("1234567890abcdef", e)(), ch = () => `${Er(8)}-${Er(4)}-${Er(4)}-${Er(4)}-${Er(12)}`, hn = (e) => new Uint8Array(new TextEncoder().encode(e)), hh = {
  CHARACTER: "character",
  COLUMN: "column",
  INSIDE_MARGIN: "insideMargin",
  LEFT_MARGIN: "leftMargin",
  MARGIN: "margin",
  OUTSIDE_MARGIN: "outsideMargin",
  PAGE: "page",
  RIGHT_MARGIN: "rightMargin"
}, fh = {
  BOTTOM_MARGIN: "bottomMargin",
  INSIDE_MARGIN: "insideMargin",
  LINE: "line",
  MARGIN: "margin",
  OUTSIDE_MARGIN: "outsideMargin",
  PAGE: "page",
  PARAGRAPH: "paragraph",
  TOP_MARGIN: "topMargin"
}, ph = () => new de({
  name: "wp:simplePos",
  attributes: {
    x: {
      key: "x",
      value: 0
    },
    y: {
      key: "y",
      value: 0
    }
  }
}), wo = (e) => new de({
  name: "wp:align",
  children: [e]
}), bo = (e) => new de({
  name: "wp:posOffset",
  children: [e.toString()]
}), dh = ({ relative: e, align: t, offset: r }) => new de({
  name: "wp:positionH",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: e ?? hh.PAGE
  } },
  children: [(() => {
    if (t) return wo(t);
    if (r !== void 0) return bo(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), mh = ({ relative: e, align: t, offset: r }) => new de({
  name: "wp:positionV",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: e ?? fh.PAGE
  } },
  children: [(() => {
    if (t) return wo(t);
    if (r !== void 0) return bo(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), vh = (e = {}) => {
  var t, r, n, a;
  return new de({
    name: "wps:bodyPr",
    attributes: {
      lIns: {
        key: "lIns",
        value: (t = e.margins) === null || t === void 0 ? void 0 : t.left
      },
      rIns: {
        key: "rIns",
        value: (r = e.margins) === null || r === void 0 ? void 0 : r.right
      },
      tIns: {
        key: "tIns",
        value: (n = e.margins) === null || n === void 0 ? void 0 : n.top
      },
      bIns: {
        key: "bIns",
        value: (a = e.margins) === null || a === void 0 ? void 0 : a.bottom
      },
      anchor: {
        key: "anchor",
        value: e.verticalAnchor
      }
    },
    children: [...e.noAutoFit ? [new ce("a:noAutofit", e.noAutoFit)] : []]
  });
}, gh = (e = { txBox: "1" }) => new de({
  name: "wps:cNvSpPr",
  attributes: { txBox: {
    key: "txBox",
    value: e.txBox
  } }
}), yh = (e) => new de({
  name: "w:txbxContent",
  children: [...e]
}), wh = (e) => new de({
  name: "wps:txbx",
  children: [yh(e)]
}), bh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      cx: "cx",
      cy: "cy"
    });
  }
}, xh = class extends oe {
  constructor(e, t) {
    super("a:ext"), ne(this, "attributes", void 0), this.attributes = new bh({
      cx: e,
      cy: t
    }), this.root.push(this.attributes);
  }
}, Sh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      x: "x",
      y: "y"
    });
  }
}, Eh = class extends oe {
  constructor(e, t) {
    super("a:off"), this.root.push(new Sh({
      x: e ?? 0,
      y: t ?? 0
    }));
  }
}, Th = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      flipVertical: "flipV",
      flipHorizontal: "flipH",
      rotation: "rot"
    });
  }
}, xo = class extends oe {
  constructor(e) {
    var t, r, n, a;
    super("a:xfrm"), ne(this, "extents", void 0), ne(this, "offset", void 0), this.root.push(new Th({
      flipVertical: (t = e.flip) === null || t === void 0 ? void 0 : t.vertical,
      flipHorizontal: (r = e.flip) === null || r === void 0 ? void 0 : r.horizontal,
      rotation: e.rotation
    })), this.offset = new Eh((n = e.offset) === null || n === void 0 || (n = n.emus) === null || n === void 0 ? void 0 : n.x, (a = e.offset) === null || a === void 0 || (a = a.emus) === null || a === void 0 ? void 0 : a.y), this.extents = new xh(e.emus.x, e.emus.y), this.root.push(this.offset), this.root.push(this.extents);
  }
}, So = () => new de({ name: "a:noFill" }), _h = (e) => new de({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: e.value
  } }
}), kh = (e) => new de({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: e.value
  } }
}), xa = (e) => new de({
  name: "a:solidFill",
  children: [e.type === "rgb" ? _h(e) : kh(e)]
}), Ah = (e) => new de({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: e.width
    },
    cap: {
      key: "cap",
      value: e.cap
    },
    compoundLine: {
      key: "cmpd",
      value: e.compoundLine
    },
    align: {
      key: "algn",
      value: e.align
    }
  },
  children: [e.type === "noFill" ? So() : e.solidFillType === "rgb" ? xa({
    type: "rgb",
    value: e.value
  }) : xa({
    type: "scheme",
    value: e.value
  })]
}), Rh = class extends oe {
  constructor() {
    super("a:avLst");
  }
}, Ch = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { prst: "prst" });
  }
}, Oh = class extends oe {
  constructor() {
    super("a:prstGeom"), this.root.push(new Ch({ prst: "rect" })), this.root.push(new Rh());
  }
}, Ih = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { bwMode: "bwMode" });
  }
}, Eo = class extends oe {
  constructor({ element: e, outline: t, solidFill: r, transform: n }) {
    super(`${e}:spPr`), ne(this, "form", void 0), this.root.push(new Ih({ bwMode: "auto" })), this.form = new xo(n), this.root.push(this.form), this.root.push(new Oh()), t && (this.root.push(So()), this.root.push(Ah(t))), r && this.root.push(xa(r));
  }
}, Ti = (e) => new de({
  name: "wps:wsp",
  children: [
    gh(e.nonVisualProperties),
    new Eo({
      element: "wps",
      transform: e.transformation,
      outline: e.outline,
      solidFill: e.solidFill
    }),
    wh(e.children),
    vh(e.bodyProperties)
  ]
}), $n = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { uri: "uri" });
  }
}, Nh = (e) => new de({
  name: "asvg:svgBlip",
  attributes: {
    asvg: {
      key: "xmlns:asvg",
      value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
    },
    embed: {
      key: "r:embed",
      value: `rId{${e.fileName}}`
    }
  }
}), Lh = (e) => new de({
  name: "a:ext",
  attributes: { uri: {
    key: "uri",
    value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
  } },
  children: [Nh(e)]
}), Dh = (e) => new de({
  name: "a:extLst",
  children: [Lh(e)]
}), Fh = (e) => new de({
  name: "a:blip",
  attributes: {
    embed: {
      key: "r:embed",
      value: `rId{${e.type === "svg" ? e.fallback.fileName : e.fileName}}`
    },
    cstate: {
      key: "cstate",
      value: "none"
    }
  },
  children: e.type === "svg" ? [Dh(e)] : []
}), Ph = class extends oe {
  constructor() {
    super("a:srcRect");
  }
}, Uh = class extends oe {
  constructor() {
    super("a:fillRect");
  }
}, Bh = class extends oe {
  constructor() {
    super("a:stretch"), this.root.push(new Uh());
  }
}, Mh = class extends oe {
  constructor(e) {
    super("pic:blipFill"), this.root.push(Fh(e)), this.root.push(new Ph()), this.root.push(new Bh());
  }
}, Gh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      noChangeAspect: "noChangeAspect",
      noChangeArrowheads: "noChangeArrowheads"
    });
  }
}, Hh = class extends oe {
  constructor() {
    super("a:picLocks"), this.root.push(new Gh({
      noChangeAspect: 1,
      noChangeArrowheads: 1
    }));
  }
}, Wh = class extends oe {
  constructor() {
    super("pic:cNvPicPr"), this.root.push(new Hh());
  }
}, To = (e, t) => new de({
  name: "a:hlinkClick",
  attributes: fe(fe({}, t ? { xmlns: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } } : {}), {}, { id: {
    key: "r:id",
    value: `rId${e}`
  } })
}), zh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "id",
      name: "name",
      descr: "descr"
    });
  }
}, jh = class extends oe {
  constructor() {
    super("pic:cNvPr"), this.root.push(new zh({
      id: 0,
      name: "",
      descr: ""
    }));
  }
  prepForXml(e) {
    for (let t = e.stack.length - 1; t >= 0; t--) {
      const r = e.stack[t];
      if (r instanceof Pn) {
        this.root.push(To(r.linkId, !1));
        break;
      }
    }
    return super.prepForXml(e);
  }
}, Vh = class extends oe {
  constructor() {
    super("pic:nvPicPr"), this.root.push(new jh()), this.root.push(new Wh());
  }
}, qh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { xmlns: "xmlns:pic" });
  }
}, _i = class extends oe {
  constructor({ mediaData: e, transform: t, outline: r }) {
    super("pic:pic"), this.root.push(new qh({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" })), this.root.push(new Vh()), this.root.push(new Mh(e)), this.root.push(new Eo({
      element: "pic",
      transform: t,
      outline: r
    }));
  }
}, Kh = (e) => new de({
  name: "wpg:grpSpPr",
  children: [new xo(e)]
}), $h = () => new de({ name: "wpg:cNvGrpSpPr" }), Xh = (e) => new de({
  name: "wpg:wgp",
  children: [
    $h(),
    Kh(e.transformation),
    ...e.children
  ]
}), Yh = class extends oe {
  constructor({ mediaData: e, transform: t, outline: r, solidFill: n }) {
    if (super("a:graphicData"), e.type === "wps") {
      this.root.push(new $n({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
      const a = Ti(fe(fe({}, e.data), {}, {
        transformation: t,
        outline: r,
        solidFill: n
      }));
      this.root.push(a);
    } else if (e.type === "wpg") {
      this.root.push(new $n({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
      const a = Xh({
        children: e.children.map((i) => i.type === "wps" ? Ti(fe(fe({}, i.data), {}, {
          transformation: i.transformation,
          outline: i.outline,
          solidFill: i.solidFill
        })) : new _i({
          mediaData: i,
          transform: i.transformation,
          outline: i.outline
        })),
        transformation: t
      });
      this.root.push(a);
    } else {
      this.root.push(new $n({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
      const a = new _i({
        mediaData: e,
        transform: t,
        outline: r
      });
      this.root.push(a);
    }
  }
}, Zh = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { a: "xmlns:a" });
  }
}, _o = class extends oe {
  constructor({ mediaData: e, transform: t, outline: r, solidFill: n }) {
    super("a:graphic"), ne(this, "data", void 0), this.root.push(new Zh({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" })), this.data = new Yh({
      mediaData: e,
      transform: t,
      outline: r,
      solidFill: n
    }), this.root.push(this.data);
  }
}, tn = {
  NONE: 0,
  SQUARE: 1,
  TIGHT: 2,
  TOP_AND_BOTTOM: 3
}, Jh = {
  BOTH_SIDES: "bothSides",
  LEFT: "left",
  RIGHT: "right",
  LARGEST: "largest"
}, ki = () => new de({ name: "wp:wrapNone" }), Qh = (e, t = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0
}) => new de({
  name: "wp:wrapSquare",
  attributes: {
    wrapText: {
      key: "wrapText",
      value: e.side || Jh.BOTH_SIDES
    },
    distT: {
      key: "distT",
      value: t.top
    },
    distB: {
      key: "distB",
      value: t.bottom
    },
    distL: {
      key: "distL",
      value: t.left
    },
    distR: {
      key: "distR",
      value: t.right
    }
  }
}), ef = (e = {
  top: 0,
  bottom: 0
}) => new de({
  name: "wp:wrapTight",
  attributes: {
    distT: {
      key: "distT",
      value: e.top
    },
    distB: {
      key: "distB",
      value: e.bottom
    }
  }
}), tf = (e = {
  top: 0,
  bottom: 0
}) => new de({
  name: "wp:wrapTopAndBottom",
  attributes: {
    distT: {
      key: "distT",
      value: e.top
    },
    distB: {
      key: "distB",
      value: e.bottom
    }
  }
}), ko = class extends oe {
  constructor({ name: e, description: t, title: r, id: n } = {
    name: "",
    description: "",
    title: ""
  }) {
    super("wp:docPr"), ne(this, "docPropertiesUniqueNumericId", lh());
    const a = {
      id: {
        key: "id",
        value: n ?? this.docPropertiesUniqueNumericId()
      },
      name: {
        key: "name",
        value: e
      }
    };
    t != null && (a.description = {
      key: "descr",
      value: t
    }), r != null && (a.title = {
      key: "title",
      value: r
    }), this.root.push(new Ms(a));
  }
  prepForXml(e) {
    for (let t = e.stack.length - 1; t >= 0; t--) {
      const r = e.stack[t];
      if (r instanceof Pn) {
        this.root.push(To(r.linkId, !0));
        break;
      }
    }
    return super.prepForXml(e);
  }
}, Ao = ({ top: e, right: t, bottom: r, left: n }) => new de({
  name: "wp:effectExtent",
  attributes: {
    top: {
      key: "t",
      value: e
    },
    right: {
      key: "r",
      value: t
    },
    bottom: {
      key: "b",
      value: r
    },
    left: {
      key: "l",
      value: n
    }
  }
}), Ro = ({ x: e, y: t }) => new de({
  name: "wp:extent",
  attributes: {
    x: {
      key: "cx",
      value: e
    },
    y: {
      key: "cy",
      value: t
    }
  }
}), rf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      xmlns: "xmlns:a",
      noChangeAspect: "noChangeAspect"
    });
  }
}, nf = class extends oe {
  constructor() {
    super("a:graphicFrameLocks"), this.root.push(new rf({
      xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
      noChangeAspect: 1
    }));
  }
}, Co = () => new de({
  name: "wp:cNvGraphicFramePr",
  children: [new nf()]
}), af = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      distT: "distT",
      distB: "distB",
      distL: "distL",
      distR: "distR",
      allowOverlap: "allowOverlap",
      behindDoc: "behindDoc",
      layoutInCell: "layoutInCell",
      locked: "locked",
      relativeHeight: "relativeHeight",
      simplePos: "simplePos"
    });
  }
}, sf = class extends oe {
  constructor({ mediaData: e, transform: t, drawingOptions: r }) {
    super("wp:anchor");
    const n = fe({
      allowOverlap: !0,
      behindDocument: !1,
      lockAnchor: !1,
      layoutInCell: !0,
      verticalPosition: {},
      horizontalPosition: {}
    }, r.floating);
    if (this.root.push(new af({
      distT: n.margins && n.margins.top || 0,
      distB: n.margins && n.margins.bottom || 0,
      distL: n.margins && n.margins.left || 0,
      distR: n.margins && n.margins.right || 0,
      simplePos: "0",
      allowOverlap: n.allowOverlap === !0 ? "1" : "0",
      behindDoc: n.behindDocument === !0 ? "1" : "0",
      locked: n.lockAnchor === !0 ? "1" : "0",
      layoutInCell: n.layoutInCell === !0 ? "1" : "0",
      relativeHeight: n.zIndex ? n.zIndex : t.emus.y
    })), this.root.push(ph()), this.root.push(dh(n.horizontalPosition)), this.root.push(mh(n.verticalPosition)), this.root.push(Ro({
      x: t.emus.x,
      y: t.emus.y
    })), this.root.push(Ao({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    })), r.floating !== void 0 && r.floating.wrap !== void 0) switch (r.floating.wrap.type) {
      case tn.SQUARE:
        this.root.push(Qh(r.floating.wrap, r.floating.margins));
        break;
      case tn.TIGHT:
        this.root.push(ef(r.floating.margins));
        break;
      case tn.TOP_AND_BOTTOM:
        this.root.push(tf(r.floating.margins));
        break;
      case tn.NONE:
      default:
        this.root.push(ki());
    }
    else this.root.push(ki());
    this.root.push(new ko(r.docProperties)), this.root.push(Co()), this.root.push(new _o({
      mediaData: e,
      transform: t,
      outline: r.outline,
      solidFill: r.solidFill
    }));
  }
}, of = ({ mediaData: e, transform: t, docProperties: r, outline: n, solidFill: a }) => {
  var i, s, o, l;
  return new de({
    name: "wp:inline",
    attributes: {
      distanceTop: {
        key: "distT",
        value: 0
      },
      distanceBottom: {
        key: "distB",
        value: 0
      },
      distanceLeft: {
        key: "distL",
        value: 0
      },
      distanceRight: {
        key: "distR",
        value: 0
      }
    },
    children: [
      Ro({
        x: t.emus.x,
        y: t.emus.y
      }),
      Ao(n ? {
        top: ((i = n.width) !== null && i !== void 0 ? i : 9525) * 2,
        right: ((s = n.width) !== null && s !== void 0 ? s : 9525) * 2,
        bottom: ((o = n.width) !== null && o !== void 0 ? o : 9525) * 2,
        left: ((l = n.width) !== null && l !== void 0 ? l : 9525) * 2
      } : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }),
      new ko(r),
      Co(),
      new _o({
        mediaData: e,
        transform: t,
        outline: n,
        solidFill: a
      })
    ]
  });
}, lf = class extends oe {
  constructor(e, t = {}) {
    super("w:drawing"), t.floating ? this.root.push(new sf({
      mediaData: e,
      transform: e.transformation,
      drawingOptions: t
    })) : this.root.push(of({
      mediaData: e,
      transform: e.transformation,
      docProperties: t.docProperties,
      outline: t.outline,
      solidFill: t.solidFill
    }));
  }
}, uf = (e) => {
  const t = e.indexOf(";base64,"), r = t === -1 ? 0 : t + 8;
  return new Uint8Array(atob(e.substring(r)).split("").map((n) => n.charCodeAt(0)));
}, cf = (e) => typeof e == "string" ? uf(e) : e, Xn = (e, t) => ({
  data: cf(e.data),
  fileName: t,
  transformation: {
    pixels: {
      x: Math.round(e.transformation.width),
      y: Math.round(e.transformation.height)
    },
    emus: {
      x: Math.round(e.transformation.width * 9525),
      y: Math.round(e.transformation.height * 9525)
    },
    flip: e.transformation.flip,
    rotation: e.transformation.rotation ? e.transformation.rotation * 6e4 : void 0
  }
}), hf = class extends oe {
  constructor(e) {
    var t = (...s) => (super(...s), ne(this, "imageData", void 0), this);
    const r = `${Ei(e.data)}.${e.type}`, n = e.type === "svg" ? fe(fe({ type: e.type }, Xn(e, r)), {}, { fallback: fe({ type: e.fallback.type }, Xn(fe(fe({}, e.fallback), {}, { transformation: e.transformation }), `${Ei(e.fallback.data)}.${e.fallback.type}`)) }) : fe({ type: e.type }, Xn(e, r)), a = new lf(n, {
      floating: e.floating,
      docProperties: e.altText,
      outline: e.outline
    }), i = new Xt({ children: [a] });
    e.insertion ? (t("w:ins"), this.root.push(new je({
      id: e.insertion.id,
      author: e.insertion.author,
      date: e.insertion.date
    })), this.addChildElement(i)) : e.deletion ? (t("w:del"), this.root.push(new je({
      id: e.deletion.id,
      author: e.deletion.author,
      date: e.deletion.date
    })), this.addChildElement(i)) : (t("w:r"), this.root.push(new Lt({})), this.root.push(a)), this.imageData = n;
  }
  prepForXml(e) {
    return e.file.Media.addImage(this.imageData.fileName, this.imageData), this.imageData.type === "svg" && e.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback), super.prepForXml(e);
  }
}, ff = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, Oo = { EXTERNAL: "External" }, pf = (e, t, r, n) => new de({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: e
    },
    type: {
      key: "Type",
      value: t
    },
    target: {
      key: "Target",
      value: r
    },
    targetMode: {
      key: "TargetMode",
      value: n
    }
  }
}), Dt = class extends oe {
  constructor() {
    super("Relationships"), this.root.push(new ff({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  addRelationship(e, t, r, n) {
    this.root.push(pf(`rId${e}`, t, r, n));
  }
  get RelationshipCount() {
    return this.root.length - 1;
  }
}, df = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
}, mf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      "xmlns:cx": "xmlns:cx",
      "xmlns:cx1": "xmlns:cx1",
      "xmlns:cx2": "xmlns:cx2",
      "xmlns:cx3": "xmlns:cx3",
      "xmlns:cx4": "xmlns:cx4",
      "xmlns:cx5": "xmlns:cx5",
      "xmlns:cx6": "xmlns:cx6",
      "xmlns:cx7": "xmlns:cx7",
      "xmlns:cx8": "xmlns:cx8",
      "xmlns:mc": "xmlns:mc",
      "xmlns:aink": "xmlns:aink",
      "xmlns:am3d": "xmlns:am3d",
      "xmlns:o": "xmlns:o",
      "xmlns:r": "xmlns:r",
      "xmlns:m": "xmlns:m",
      "xmlns:v": "xmlns:v",
      "xmlns:wp14": "xmlns:wp14",
      "xmlns:wp": "xmlns:wp",
      "xmlns:w10": "xmlns:w10",
      "xmlns:w": "xmlns:w",
      "xmlns:w14": "xmlns:w14",
      "xmlns:w15": "xmlns:w15",
      "xmlns:w16cex": "xmlns:w16cex",
      "xmlns:w16cid": "xmlns:w16cid",
      "xmlns:w16": "xmlns:w16",
      "xmlns:w16sdtdh": "xmlns:w16sdtdh",
      "xmlns:w16se": "xmlns:w16se",
      "xmlns:wpg": "xmlns:wpg",
      "xmlns:wpi": "xmlns:wpi",
      "xmlns:wne": "xmlns:wne",
      "xmlns:wps": "xmlns:wps"
    });
  }
}, Ai = class extends oe {
  constructor({ id: e, initials: t, author: r, date: n = /* @__PURE__ */ new Date(), children: a }, i) {
    super("w:comment"), ne(this, "paraId", void 0), this.paraId = i, this.root.push(new df({
      id: e,
      initials: t,
      author: r,
      date: n.toISOString()
    }));
    for (const s of a) this.root.push(s);
  }
  prepForXml(e) {
    const t = super.prepForXml(e);
    if (!t || !this.paraId) return t;
    const r = t["w:comment"];
    if (!Array.isArray(r)) return t;
    for (let n = r.length - 1; n >= 0; n--) {
      const a = r[n];
      if (a && typeof a == "object" && "w:p" in a) {
        const i = a["w:p"];
        Array.isArray(i) && i.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return t;
  }
}, vf = (e) => (e + 1).toString(16).toUpperCase().padStart(8, "0"), gf = class extends oe {
  constructor({ children: e }) {
    if (super("w:comments"), ne(this, "relationships", void 0), ne(this, "threadData", void 0), this.root.push(new mf({
      "xmlns:cx": "http://schemas.microsoft.com/office/drawing/2014/chartex",
      "xmlns:cx1": "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      "xmlns:cx2": "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      "xmlns:cx3": "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      "xmlns:cx4": "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      "xmlns:cx5": "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      "xmlns:cx6": "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      "xmlns:cx7": "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      "xmlns:cx8": "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:aink": "http://schemas.microsoft.com/office/drawing/2016/ink",
      "xmlns:am3d": "http://schemas.microsoft.com/office/drawing/2017/model3d",
      "xmlns:o": "urn:schemas-microsoft-com:office:office",
      "xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      "xmlns:m": "http://schemas.openxmlformats.org/officeDocument/2006/math",
      "xmlns:v": "urn:schemas-microsoft-com:vml",
      "xmlns:wp14": "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      "xmlns:wp": "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      "xmlns:w10": "urn:schemas-microsoft-com:office:word",
      "xmlns:w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      "xmlns:w14": "http://schemas.microsoft.com/office/word/2010/wordml",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "xmlns:w16cex": "http://schemas.microsoft.com/office/word/2018/wordml/cex",
      "xmlns:w16cid": "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      "xmlns:w16": "http://schemas.microsoft.com/office/word/2018/wordml",
      "xmlns:w16sdtdh": "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
      "xmlns:w16se": "http://schemas.microsoft.com/office/word/2015/wordml/symex",
      "xmlns:wpg": "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      "xmlns:wpi": "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      "xmlns:wne": "http://schemas.microsoft.com/office/word/2006/wordml",
      "xmlns:wps": "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    })), e.some((t) => t.parentId !== void 0)) {
      const t = new Map(e.map((r) => [r.id, vf(r.id)]));
      for (const r of e) this.root.push(new Ai(r, t.get(r.id)));
      this.threadData = e.map((r) => ({
        paraId: t.get(r.id),
        parentParaId: r.parentId !== void 0 ? t.get(r.parentId) : void 0,
        done: r.resolved
      }));
    } else for (const t of e) this.root.push(new Ai(t));
    this.relationships = new Dt();
  }
  get Relationships() {
    return this.relationships;
  }
  get ThreadData() {
    return this.threadData;
  }
}, yf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, wf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
}, bf = class extends oe {
  constructor(e) {
    super("w15:commentEx"), this.root.push(new wf({
      paraId: e.paraId,
      paraIdParent: e.parentParaId,
      done: e.done !== void 0 ? e.done ? "1" : "0" : void 0
    }));
  }
}, xf = class extends oe {
  constructor(e) {
    super("w15:commentsEx"), this.root.push(new yf({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const t of e) this.root.push(new bf(t));
  }
}, Sf = class extends Ac {
  constructor() {
    super("w:endnoteRef");
  }
}, Ef = {
  COLUMN: "column",
  PAGE: "page"
}, Tf = class extends oe {
  constructor(e) {
    super("w:br"), this.root.push(new He({ type: e }));
  }
}, _f = class extends Xt {
  constructor() {
    super({}), this.root.push(new Tf(Ef.PAGE));
  }
}, kf = class extends oe {
  constructor() {
    super("w:pageBreakBefore");
  }
}, hr = {
  AT_LEAST: "atLeast",
  EXACTLY: "exactly",
  EXACT: "exact",
  AUTO: "auto"
}, Af = ({ after: e, before: t, line: r, lineRule: n, beforeAutoSpacing: a, afterAutoSpacing: i }) => new de({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: e
    },
    before: {
      key: "w:before",
      value: t
    },
    line: {
      key: "w:line",
      value: r
    },
    lineRule: {
      key: "w:lineRule",
      value: n
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: a
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: i
    }
  }
}), Zt = {
  HEADING_1: "Heading1",
  HEADING_2: "Heading2",
  HEADING_3: "Heading3",
  HEADING_4: "Heading4",
  HEADING_5: "Heading5",
  HEADING_6: "Heading6",
  TITLE: "Title"
}, Ar = (e) => new de({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Ri = {
  LEFT: "left",
  RIGHT: "right",
  CENTER: "center",
  BAR: "bar",
  CLEAR: "clear",
  DECIMAL: "decimal",
  END: "end",
  NUM: "num",
  START: "start"
}, Rf = ({ type: e, position: t, leader: r }) => new de({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: e
    },
    pos: {
      key: "w:pos",
      value: t
    },
    leader: {
      key: "w:leader",
      value: r
    }
  }
}), Cf = (e) => new de({
  name: "w:tabs",
  children: e.map((t) => Rf(t))
}), Yn = class extends oe {
  constructor(e, t) {
    super("w:numPr"), this.root.push(new Of(t)), this.root.push(new If(e));
  }
}, Of = class extends oe {
  constructor(e) {
    if (super("w:ilvl"), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new He({ val: e }));
  }
}, If = class extends oe {
  constructor(e) {
    super("w:numId"), this.root.push(new He({ val: typeof e == "string" ? `{${e}}` : e }));
  }
}, Io = class extends oe {
  constructor(...e) {
    super(...e), ne(this, "fileChild", /* @__PURE__ */ Symbol());
  }
}, Nf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor"
    });
  }
}, Pn = class extends oe {
  constructor(e, t, r) {
    super("w:hyperlink"), ne(this, "linkId", void 0), this.linkId = t;
    const n = new Nf({
      history: 1,
      anchor: r || void 0,
      id: r ? void 0 : `rId${this.linkId}`
    });
    this.root.push(n), e.forEach((a) => {
      this.root.push(a);
    });
  }
}, No = class extends oe {
  constructor(e) {
    super("w:externalHyperlink"), ne(this, "options", void 0), this.options = e;
  }
}, Lf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
}, Df = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { id: "w:id" });
  }
}, Ff = class {
  constructor(e) {
    ne(this, "bookmarkUniqueNumericId", uh()), ne(this, "start", void 0), ne(this, "children", void 0), ne(this, "end", void 0);
    const t = this.bookmarkUniqueNumericId();
    this.start = new Pf(e.id, t), this.children = e.children, this.end = new Uf(t);
  }
}, Pf = class extends oe {
  constructor(e, t) {
    super("w:bookmarkStart");
    const r = new Lf({
      name: e,
      id: t
    });
    this.root.push(r);
  }
}, Uf = class extends oe {
  constructor(e) {
    super("w:bookmarkEnd");
    const t = new Df({ id: e });
    this.root.push(t);
  }
}, Bf = (e) => new de({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), rn = ({ id: e, fontKey: t, subsetted: r }, n) => new de({
  name: n,
  attributes: fe({ id: {
    key: "r:id",
    value: e
  } }, t ? { fontKey: {
    key: "w:fontKey",
    value: `{${t}}`
  } } : {}),
  children: [...r ? [new ce("w:subsetted", r)] : []]
}), Mf = ({ name: e, altName: t, panose1: r, charset: n, family: a, notTrueType: i, pitch: s, sig: o, embedRegular: l, embedBold: u, embedItalic: h, embedBoldItalic: m }) => new de({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: e
  } },
  children: [
    ...t ? [Sr("w:altName", t)] : [],
    ...r ? [Sr("w:panose1", r)] : [],
    ...n ? [Sr("w:charset", n)] : [],
    ...a ? [Sr("w:family", a)] : [],
    ...i ? [new ce("w:notTrueType", i)] : [],
    ...s ? [Sr("w:pitch", s)] : [],
    ...o ? [new de({
      name: "w:sig",
      attributes: {
        usb0: {
          key: "w:usb0",
          value: o.usb0
        },
        usb1: {
          key: "w:usb1",
          value: o.usb1
        },
        usb2: {
          key: "w:usb2",
          value: o.usb2
        },
        usb3: {
          key: "w:usb3",
          value: o.usb3
        },
        csb0: {
          key: "w:csb0",
          value: o.csb0
        },
        csb1: {
          key: "w:csb1",
          value: o.csb1
        }
      }
    })] : [],
    ...l ? [rn(l, "w:embedRegular")] : [],
    ...u ? [rn(u, "w:embedBold")] : [],
    ...h ? [rn(h, "w:embedItalic")] : [],
    ...m ? [rn(m, "w:embedBoldItalic")] : []
  ]
}), Gf = ({ name: e, index: t, fontKey: r, characterSet: n }) => Mf({
  name: e,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: n,
  family: "auto",
  pitch: "variable",
  embedRegular: {
    fontKey: r,
    id: `rId${t}`
  }
}), Hf = (e) => new de({
  name: "w:fonts",
  attributes: {
    mc: {
      key: "xmlns:mc",
      value: "http://schemas.openxmlformats.org/markup-compatibility/2006"
    },
    r: {
      key: "xmlns:r",
      value: "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    },
    w: {
      key: "xmlns:w",
      value: "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
    },
    w14: {
      key: "xmlns:w14",
      value: "http://schemas.microsoft.com/office/word/2010/wordml"
    },
    w15: {
      key: "xmlns:w15",
      value: "http://schemas.microsoft.com/office/word/2012/wordml"
    },
    w16cex: {
      key: "xmlns:w16cex",
      value: "http://schemas.microsoft.com/office/word/2018/wordml/cex"
    },
    w16cid: {
      key: "xmlns:w16cid",
      value: "http://schemas.microsoft.com/office/word/2016/wordml/cid"
    },
    w16: {
      key: "xmlns:w16",
      value: "http://schemas.microsoft.com/office/word/2018/wordml"
    },
    w16sdtdh: {
      key: "xmlns:w16sdtdh",
      value: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash"
    },
    w16se: {
      key: "xmlns:w16se",
      value: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    },
    Ignorable: {
      key: "mc:Ignorable",
      value: "w14 w15 w16se w16cid w16 w16cex w16sdtdh"
    }
  },
  children: e.map((t, r) => Gf({
    name: t.name,
    index: r + 1,
    fontKey: t.fontKey,
    characterSet: t.characterSet
  }))
}), Lo = class {
  constructor(e) {
    ne(this, "options", void 0), ne(this, "fontTable", void 0), ne(this, "relationships", void 0), ne(this, "fontOptionsWithKey", []), this.options = e, this.fontOptionsWithKey = e.map((t) => fe(fe({}, t), {}, { fontKey: ch() })), this.fontTable = Hf(this.fontOptionsWithKey), this.relationships = new Dt();
    for (let t = 0; t < e.length; t++) this.relationships.addRelationship(t + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${t + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
}, Wf = () => new de({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}), zf = (e) => {
  var t, r;
  return new de({
    name: "w:framePr",
    attributes: {
      anchorLock: {
        key: "w:anchorLock",
        value: e.anchorLock
      },
      dropCap: {
        key: "w:dropCap",
        value: e.dropCap
      },
      width: {
        key: "w:w",
        value: e.width
      },
      height: {
        key: "w:h",
        value: e.height
      },
      x: {
        key: "w:x",
        value: e.position ? e.position.x : void 0
      },
      y: {
        key: "w:y",
        value: e.position ? e.position.y : void 0
      },
      anchorHorizontal: {
        key: "w:hAnchor",
        value: e.anchor.horizontal
      },
      anchorVertical: {
        key: "w:vAnchor",
        value: e.anchor.vertical
      },
      spaceHorizontal: {
        key: "w:hSpace",
        value: (t = e.space) === null || t === void 0 ? void 0 : t.horizontal
      },
      spaceVertical: {
        key: "w:vSpace",
        value: (r = e.space) === null || r === void 0 ? void 0 : r.vertical
      },
      rule: {
        key: "w:hRule",
        value: e.rule
      },
      alignmentX: {
        key: "w:xAlign",
        value: e.alignment ? e.alignment.x : void 0
      },
      alignmentY: {
        key: "w:yAlign",
        value: e.alignment ? e.alignment.y : void 0
      },
      lines: {
        key: "w:lines",
        value: e.lines
      },
      wrap: {
        key: "w:wrap",
        value: e.wrap
      }
    }
  });
}, qt = class extends Ot {
  constructor(e) {
    if (super("w:pPr", e?.includeIfEmpty), ne(this, "numberingReferences", []), !e) return this;
    if (e.heading && this.push(Ar(e.heading)), e.bullet && this.push(Ar("ListParagraph")), e.numbering && !e.style && !e.heading && (e.numbering.custom || this.push(Ar("ListParagraph"))), e.style && this.push(Ar(e.style)), e.keepNext !== void 0 && this.push(new ce("w:keepNext", e.keepNext)), e.keepLines !== void 0 && this.push(new ce("w:keepLines", e.keepLines)), e.pageBreakBefore && this.push(new kf()), e.frame && this.push(zf(e.frame)), e.widowControl !== void 0 && this.push(new ce("w:widowControl", e.widowControl)), e.bullet && this.push(new Yn(1, e.bullet.level)), e.numbering) {
      var t, r;
      this.numberingReferences.push({
        reference: e.numbering.reference,
        instance: (t = e.numbering.instance) !== null && t !== void 0 ? t : 0
      }), this.push(new Yn(`${e.numbering.reference}-${(r = e.numbering.instance) !== null && r !== void 0 ? r : 0}`, e.numbering.level));
    } else e.numbering === !1 && this.push(new Yn(0, 0));
    e.border && this.push(new Rc(e.border)), e.thematicBreak && this.push(new Cc()), e.shading && this.push(Dn(e.shading)), e.wordWrap && this.push(Wf()), e.overflowPunctuation && this.push(new ce("w:overflowPunct", e.overflowPunctuation));
    const n = [
      ...e.rightTabStop !== void 0 ? [{
        type: Ri.RIGHT,
        position: e.rightTabStop
      }] : [],
      ...e.tabStops ? e.tabStops : [],
      ...e.leftTabStop !== void 0 ? [{
        type: Ri.LEFT,
        position: e.leftTabStop
      }] : []
    ];
    n.length > 0 && this.push(Cf(n)), e.bidirectional !== void 0 && this.push(new ce("w:bidi", e.bidirectional)), e.spacing && this.push(Af(e.spacing)), e.indent && this.push(Oc(e.indent)), e.contextualSpacing !== void 0 && this.push(new ce("w:contextualSpacing", e.contextualSpacing)), e.alignment && this.push(ho(e.alignment)), e.outlineLevel !== void 0 && this.push(Bf(e.outlineLevel)), e.suppressLineNumbers !== void 0 && this.push(new ce("w:suppressLineNumbers", e.suppressLineNumbers)), e.autoSpaceEastAsianText !== void 0 && this.push(new ce("w:autoSpaceDN", e.autoSpaceEastAsianText)), e.run && this.push(new $c(e.run)), e.revision && this.push(new jf(e.revision));
  }
  push(e) {
    this.root.push(e);
  }
  prepForXml(e) {
    if (!(e.viewWrapper instanceof Lo)) for (const t of this.numberingReferences) e.file.Numbering.createConcreteNumberingInstance(t.reference, t.instance);
    return super.prepForXml(e);
  }
}, jf = class extends oe {
  constructor(e) {
    super("w:pPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new qt(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, $e = class extends Io {
  constructor(e) {
    if (super("w:p"), ne(this, "properties", void 0), typeof e == "string")
      return this.properties = new qt({}), this.root.push(this.properties), this.root.push(new Ye(e)), this;
    if (this.properties = new qt(e), this.root.push(this.properties), e.text && this.root.push(new Ye(e.text)), e.children) for (const t of e.children) {
      if (t instanceof Ff) {
        this.root.push(t.start);
        for (const r of t.children) this.root.push(r);
        this.root.push(t.end);
        continue;
      }
      this.root.push(t);
    }
  }
  prepForXml(e) {
    for (const t of this.root) if (t instanceof No) {
      const r = this.root.indexOf(t), n = new Pn(t.options.children, yo());
      e.viewWrapper.Relationships.addRelationship(n.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", t.options.link, Oo.EXTERNAL), this.root[r] = n;
    }
    return super.prepForXml(e);
  }
  addRunToFront(e) {
    return this.root.splice(1, 0, e), this;
  }
}, Vf = (e) => new de({
  name: "w:gridCol",
  attributes: e !== void 0 ? { width: {
    key: "w:w",
    value: Me(e)
  } } : void 0
}), Do = class extends oe {
  constructor(e, t) {
    super("w:tblGrid");
    for (const r of e) this.root.push(Vf(r));
    t && this.root.push(new Kf(t));
  }
}, qf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { id: "w:id" });
  }
}, Kf = class extends oe {
  constructor(e) {
    super("w:tblGridChange"), this.root.push(new qf({ id: e.id })), this.root.push(new Do(e.columnWidths));
  }
}, $f = class extends oe {
  constructor(e) {
    super("w:ins"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Xf = class extends oe {
  constructor(e) {
    super("w:del"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Yf = class extends oe {
  constructor(e) {
    super("w:cellIns"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Zf = class extends oe {
  constructor(e) {
    super("w:cellDel"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    }));
  }
}, Jf = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date",
      verticalMerge: "w:vMerge",
      verticalMergeOriginal: "w:vMergeOrig"
    });
  }
}, Qf = class extends oe {
  constructor(e) {
    super("w:cellMerge"), this.root.push(new Jf(e));
  }
}, Fo = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
}, F1 = fe(fe({}, Fo), {}, { BOTH: "both" }), Po = (e) => new de({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value: e
  } }
}), Uo = ({ marginUnitType: e = Kt.DXA, top: t, left: r, bottom: n, right: a }) => [
  {
    name: "w:top",
    size: t
  },
  {
    name: "w:left",
    size: r
  },
  {
    name: "w:bottom",
    size: n
  },
  {
    name: "w:right",
    size: a
  }
].filter((i) => i.size !== void 0).map(({ name: i, size: s }) => yn(i, {
  type: e,
  size: s
})), ep = (e) => {
  const t = Uo(e);
  if (t.length !== 0)
    return new de({
      name: "w:tblCellMar",
      children: t
    });
}, tp = (e) => {
  const t = Uo(e);
  if (t.length !== 0)
    return new de({
      name: "w:tcMar",
      children: t
    });
}, Kt = {
  AUTO: "auto",
  DXA: "dxa",
  NIL: "nil",
  PERCENTAGE: "pct"
}, yn = (e, { type: t = Kt.AUTO, size: r }) => {
  let n = r;
  return t === Kt.PERCENTAGE && typeof r == "number" && (n = `${r}%`), new de({
    name: e,
    attributes: {
      type: {
        key: "w:type",
        value: t
      },
      size: {
        key: "w:w",
        value: co(n)
      }
    }
  });
}, rp = class extends Ot {
  constructor(e) {
    super("w:tcBorders"), e.top && this.root.push(Oe("w:top", e.top)), e.start && this.root.push(Oe("w:start", e.start)), e.left && this.root.push(Oe("w:left", e.left)), e.bottom && this.root.push(Oe("w:bottom", e.bottom)), e.end && this.root.push(Oe("w:end", e.end)), e.right && this.root.push(Oe("w:right", e.right));
  }
}, np = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, ap = class extends oe {
  constructor(e) {
    super("w:gridSpan"), this.root.push(new np({ val: Ge(e) }));
  }
}, Bo = {
  CONTINUE: "continue",
  RESTART: "restart"
}, ip = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, Ci = class extends oe {
  constructor(e) {
    super("w:vMerge"), this.root.push(new ip({ val: e }));
  }
}, sp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, op = class extends oe {
  constructor(e) {
    super("w:textDirection"), this.root.push(new sp({ val: e }));
  }
}, Mo = class extends Ot {
  constructor(e) {
    if (super("w:tcPr", e.includeIfEmpty), e.width && this.root.push(yn("w:tcW", e.width)), e.columnSpan && this.root.push(new ap(e.columnSpan)), e.verticalMerge ? this.root.push(new Ci(e.verticalMerge)) : e.rowSpan && e.rowSpan > 1 && this.root.push(new Ci(Bo.RESTART)), e.borders && this.root.push(new rp(e.borders)), e.shading && this.root.push(Dn(e.shading)), e.margins) {
      const t = tp(e.margins);
      t && this.root.push(t);
    }
    e.textDirection && this.root.push(new op(e.textDirection)), e.verticalAlign && this.root.push(Po(e.verticalAlign)), e.insertion && this.root.push(new Yf(e.insertion)), e.deletion && this.root.push(new Zf(e.deletion)), e.revision && this.root.push(new lp(e.revision)), e.cellMerge && this.root.push(new Qf(e.cellMerge));
  }
}, lp = class extends oe {
  constructor(e) {
    super("w:tcPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Mo(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, Ya = class extends oe {
  constructor(e) {
    super("w:tc"), ne(this, "options", void 0), this.options = e, this.root.push(new Mo(e));
    for (const t of e.children) this.root.push(t);
  }
  prepForXml(e) {
    return this.root[this.root.length - 1] instanceof $e || this.root.push(new $e({})), super.prepForXml(e);
  }
}, Jt = {
  style: vr.NONE,
  size: 0,
  color: "auto"
}, Qt = {
  style: vr.SINGLE,
  size: 4,
  color: "auto"
}, Go = class extends oe {
  constructor(e) {
    var t, r, n, a, i, s;
    super("w:tblBorders"), this.root.push(Oe("w:top", (t = e.top) !== null && t !== void 0 ? t : Qt)), this.root.push(Oe("w:left", (r = e.left) !== null && r !== void 0 ? r : Qt)), this.root.push(Oe("w:bottom", (n = e.bottom) !== null && n !== void 0 ? n : Qt)), this.root.push(Oe("w:right", (a = e.right) !== null && a !== void 0 ? a : Qt)), this.root.push(Oe("w:insideH", (i = e.insideHorizontal) !== null && i !== void 0 ? i : Qt)), this.root.push(Oe("w:insideV", (s = e.insideVertical) !== null && s !== void 0 ? s : Qt));
  }
};
ne(Go, "NONE", {
  top: Jt,
  bottom: Jt,
  left: Jt,
  right: Jt,
  insideHorizontal: Jt,
  insideVertical: Jt
});
var up = (e) => new de({
  name: "w:tblOverlap",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), cp = ({ horizontalAnchor: e, verticalAnchor: t, absoluteHorizontalPosition: r, relativeHorizontalPosition: n, absoluteVerticalPosition: a, relativeVerticalPosition: i, bottomFromText: s, topFromText: o, leftFromText: l, rightFromText: u, overlap: h }) => new de({
  name: "w:tblpPr",
  attributes: {
    leftFromText: {
      key: "w:leftFromText",
      value: l === void 0 ? void 0 : Me(l)
    },
    rightFromText: {
      key: "w:rightFromText",
      value: u === void 0 ? void 0 : Me(u)
    },
    topFromText: {
      key: "w:topFromText",
      value: o === void 0 ? void 0 : Me(o)
    },
    bottomFromText: {
      key: "w:bottomFromText",
      value: s === void 0 ? void 0 : Me(s)
    },
    absoluteHorizontalPosition: {
      key: "w:tblpX",
      value: r === void 0 ? void 0 : gt(r)
    },
    absoluteVerticalPosition: {
      key: "w:tblpY",
      value: a === void 0 ? void 0 : gt(a)
    },
    horizontalAnchor: {
      key: "w:horzAnchor",
      value: e
    },
    relativeHorizontalPosition: {
      key: "w:tblpXSpec",
      value: n
    },
    relativeVerticalPosition: {
      key: "w:tblpYSpec",
      value: i
    },
    verticalAnchor: {
      key: "w:vertAnchor",
      value: t
    }
  },
  children: h ? [up(h)] : void 0
}), Ho = {
  AUTOFIT: "autofit",
  FIXED: "fixed"
}, hp = (e) => new de({
  name: "w:tblLayout",
  attributes: { type: {
    key: "w:type",
    value: e
  } }
}), fp = {
  DXA: "dxa",
  NIL: "nil"
}, Wo = ({ type: e = fp.DXA, value: t }) => new de({
  name: "w:tblCellSpacing",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    value: {
      key: "w:w",
      value: co(t)
    }
  }
}), pp = ({ firstRow: e, lastRow: t, firstColumn: r, lastColumn: n, noHBand: a, noVBand: i }) => new de({
  name: "w:tblLook",
  attributes: {
    firstRow: {
      key: "w:firstRow",
      value: e
    },
    lastRow: {
      key: "w:lastRow",
      value: t
    },
    firstColumn: {
      key: "w:firstColumn",
      value: r
    },
    lastColumn: {
      key: "w:lastColumn",
      value: n
    },
    noHBand: {
      key: "w:noHBand",
      value: a
    },
    noVBand: {
      key: "w:noVBand",
      value: i
    }
  }
}), zo = class extends Ot {
  constructor(e) {
    if (super("w:tblPr", e.includeIfEmpty), e.style && this.root.push(new Vt("w:tblStyle", e.style)), e.float && this.root.push(cp(e.float)), e.visuallyRightToLeft !== void 0 && this.root.push(new ce("w:bidiVisual", e.visuallyRightToLeft)), e.width && this.root.push(yn("w:tblW", e.width)), e.alignment && this.root.push(ho(e.alignment)), e.indent && this.root.push(yn("w:tblInd", e.indent)), e.borders && this.root.push(new Go(e.borders)), e.shading && this.root.push(Dn(e.shading)), e.layout && this.root.push(hp(e.layout)), e.cellMargin) {
      const t = ep(e.cellMargin);
      t && this.root.push(t);
    }
    e.tableLook && this.root.push(pp(e.tableLook)), e.cellSpacing && this.root.push(Wo(e.cellSpacing)), e.revision && this.root.push(new dp(e.revision));
  }
}, dp = class extends oe {
  constructor(e) {
    super("w:tblPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new zo(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, jo = class extends Io {
  constructor({ rows: e, width: t, columnWidths: r = Array(Math.max(...e.map((y) => y.CellCount))).fill(100), columnWidthsRevision: n, margins: a, indent: i, float: s, layout: o, style: l, borders: u, alignment: h, visuallyRightToLeft: m, tableLook: d, cellSpacing: p, revision: v }) {
    super("w:tbl"), this.root.push(new zo({
      borders: u ?? {},
      width: t ?? { size: 100 },
      indent: i,
      float: s,
      layout: o,
      style: l,
      alignment: h,
      cellMargin: a,
      visuallyRightToLeft: m,
      tableLook: d,
      cellSpacing: p,
      revision: v
    })), this.root.push(new Do(r, n));
    for (const y of e) this.root.push(y);
    e.forEach((y, w) => {
      if (w === e.length - 1) return;
      let S = 0;
      y.cells.forEach((T) => {
        if (T.options.rowSpan && T.options.rowSpan > 1) {
          const C = new Ya({
            rowSpan: T.options.rowSpan - 1,
            columnSpan: T.options.columnSpan,
            borders: T.options.borders,
            children: [],
            verticalMerge: Bo.CONTINUE
          });
          e[w + 1].addCellToColumnIndex(C, S);
        }
        S += T.options.columnSpan || 1;
      });
    });
  }
}, mp = (e, t) => new de({
  name: "w:trHeight",
  attributes: {
    value: {
      key: "w:val",
      value: Me(e)
    },
    rule: {
      key: "w:hRule",
      value: t
    }
  }
}), Vo = class extends Ot {
  constructor(e) {
    super("w:trPr", e.includeIfEmpty), e.cantSplit !== void 0 && this.root.push(new ce("w:cantSplit", e.cantSplit)), e.tableHeader !== void 0 && this.root.push(new ce("w:tblHeader", e.tableHeader)), e.height && this.root.push(mp(e.height.value, e.height.rule)), e.cellSpacing && this.root.push(Wo(e.cellSpacing)), e.insertion && this.root.push(new $f(e.insertion)), e.deletion && this.root.push(new Xf(e.deletion)), e.revision && this.root.push(new vp(e.revision));
  }
}, vp = class extends oe {
  constructor(e) {
    super("w:trPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new Vo(fe(fe({}, e), {}, { includeIfEmpty: !0 })));
  }
}, Za = class extends oe {
  constructor(e) {
    super("w:tr"), ne(this, "options", void 0), this.options = e, this.root.push(new Vo(e));
    for (const t of e.children) this.root.push(t);
  }
  get CellCount() {
    return this.options.children.length;
  }
  get cells() {
    return this.root.filter((e) => e instanceof Ya);
  }
  addCellToIndex(e, t) {
    this.root.splice(t + 1, 0, e);
  }
  addCellToColumnIndex(e, t) {
    const r = this.columnIndexToRootIndex(t, !0);
    this.addCellToIndex(e, r - 1);
  }
  rootIndexToColumnIndex(e) {
    if (e < 1 || e >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
    let t = 0;
    for (let r = 1; r < e; r++) {
      const n = this.root[r];
      t += n.options.columnSpan || 1;
    }
    return t;
  }
  columnIndexToRootIndex(e, t = !1) {
    if (e < 0) throw new Error("cell 'columnIndex' should not less than zero");
    let r = 0, n = 1;
    for (; r <= e; ) {
      if (n >= this.root.length) {
        if (t) return this.root.length;
        throw new Error(`cell 'columnIndex' should not great than ${r - 1}`);
      }
      const a = this.root[n];
      n += 1, r += a && a.options.columnSpan || 1;
    }
    return n - 1;
  }
}, gp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, yp = class extends oe {
  constructor() {
    super("Properties"), this.root.push(new gp({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
}, wp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, mt = (e, t) => new de({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    extension: {
      key: "Extension",
      value: t
    }
  }
}), ze = (e, t) => new de({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: e
    },
    partName: {
      key: "PartName",
      value: t
    }
  }
}), bp = class extends oe {
  constructor() {
    super("Types"), this.root.push(new wp({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(mt("image/png", "png")), this.root.push(mt("image/jpeg", "jpeg")), this.root.push(mt("image/jpeg", "jpg")), this.root.push(mt("image/bmp", "bmp")), this.root.push(mt("image/gif", "gif")), this.root.push(mt("image/svg+xml", "svg")), this.root.push(mt("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(mt("application/xml", "xml")), this.root.push(mt("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(ze("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml")), this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
  }
  addCommentsExtended() {
    this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  addFooter(e) {
    this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${e}.xml`));
  }
  addHeader(e) {
    this.root.push(ze("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${e}.xml`));
  }
}, Sa = {
  wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
  mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
  o: "urn:schemas-microsoft-com:office:office",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
  v: "urn:schemas-microsoft-com:vml",
  wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
  wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
  w10: "urn:schemas-microsoft-com:office:word",
  w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  w14: "http://schemas.microsoft.com/office/word/2010/wordml",
  w15: "http://schemas.microsoft.com/office/word/2012/wordml",
  wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
  wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
  wne: "http://schemas.microsoft.com/office/word/2006/wordml",
  wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
  cp: "http://schemas.openxmlformats.org/package/2006/metadata/core-properties",
  dc: "http://purl.org/dc/elements/1.1/",
  dcterms: "http://purl.org/dc/terms/",
  dcmitype: "http://purl.org/dc/dcmitype/",
  xsi: "http://www.w3.org/2001/XMLSchema-instance",
  cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
  cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
  cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
  cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
  cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
  cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
  cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
  cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
  cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
  aink: "http://schemas.microsoft.com/office/drawing/2016/ink",
  am3d: "http://schemas.microsoft.com/office/drawing/2017/model3d",
  w16cex: "http://schemas.microsoft.com/office/word/2018/wordml/cex",
  w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
  w16: "http://schemas.microsoft.com/office/word/2018/wordml",
  w16sdtdh: "http://schemas.microsoft.com/office/word/2020/wordml/sdtdatahash",
  w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
}, Un = class extends xe {
  constructor(e, t) {
    super(fe({ Ignorable: t }, Object.fromEntries(e.map((r) => [r, Sa[r]])))), ne(this, "xmlKeys", fe({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(Sa).map((r) => [r, `xmlns:${r}`]))));
  }
}, xp = class extends oe {
  constructor(e) {
    super("cp:coreProperties"), this.root.push(new Un([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ])), e.title && this.root.push(new Pt("dc:title", e.title)), e.subject && this.root.push(new Pt("dc:subject", e.subject)), e.creator && this.root.push(new Pt("dc:creator", e.creator)), e.keywords && this.root.push(new Pt("cp:keywords", e.keywords)), e.description && this.root.push(new Pt("dc:description", e.description)), e.lastModifiedBy && this.root.push(new Pt("cp:lastModifiedBy", e.lastModifiedBy)), e.revision && this.root.push(new Pt("cp:revision", String(e.revision))), this.root.push(new Oi("dcterms:created")), this.root.push(new Oi("dcterms:modified"));
  }
}, Sp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { type: "xsi:type" });
  }
}, Oi = class extends oe {
  constructor(e) {
    super(e), this.root.push(new Sp({ type: "dcterms:W3CDTF" })), this.root.push(kc(/* @__PURE__ */ new Date()));
  }
}, Ep = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Tp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
}, _p = class extends oe {
  constructor(e, t) {
    super("property"), this.root.push(new Tp({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: e.toString(),
      name: t.name
    })), this.root.push(new kp(t.value));
  }
}, kp = class extends oe {
  constructor(e) {
    super("vt:lpwstr"), this.root.push(e);
  }
}, Ap = class extends oe {
  constructor(e) {
    super("Properties"), ne(this, "nextId", void 0), ne(this, "properties", []), this.root.push(new Ep({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    })), this.nextId = 2;
    for (const t of e) this.addCustomProperty(t);
  }
  prepForXml(e) {
    return this.properties.forEach((t) => this.root.push(t)), super.prepForXml(e);
  }
  addCustomProperty(e) {
    this.properties.push(new _p(this.nextId++, e));
  }
}, Rp = ({ space: e, count: t, separate: r, equalWidth: n, children: a }) => new de({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: e === void 0 ? void 0 : Me(e)
    },
    count: {
      key: "w:num",
      value: t === void 0 ? void 0 : Ge(t)
    },
    separate: {
      key: "w:sep",
      value: r
    },
    equalWidth: {
      key: "w:equalWidth",
      value: n
    }
  },
  children: !n && a ? a : void 0
}), Cp = ({ type: e, linePitch: t, charSpace: r }) => new de({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: e
    },
    linePitch: {
      key: "w:linePitch",
      value: Ge(t)
    },
    charSpace: {
      key: "w:charSpace",
      value: r ? Ge(r) : void 0
    }
  }
}), nr = {
  DEFAULT: "default",
  FIRST: "first",
  EVEN: "even"
}, Ii = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
}, Zn = (e, t) => new de({
  name: e,
  attributes: {
    type: {
      key: "w:type",
      value: t.type || nr.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${t.id}`
    }
  }
}), Op = ({ countBy: e, start: t, restart: r, distance: n }) => new de({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: e === void 0 ? void 0 : Ge(e)
    },
    start: {
      key: "w:start",
      value: t === void 0 ? void 0 : Ge(t)
    },
    restart: {
      key: "w:restart",
      value: r
    },
    distance: {
      key: "w:distance",
      value: n === void 0 ? void 0 : Me(n)
    }
  }
}), Ni = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
}, Ip = class extends Ot {
  constructor(e) {
    if (super("w:pgBorders"), !e) return this;
    e.pageBorders ? this.root.push(new Ni({
      display: e.pageBorders.display,
      offsetFrom: e.pageBorders.offsetFrom,
      zOrder: e.pageBorders.zOrder
    })) : this.root.push(new Ni({})), e.pageBorderTop && this.root.push(Oe("w:top", e.pageBorderTop)), e.pageBorderLeft && this.root.push(Oe("w:left", e.pageBorderLeft)), e.pageBorderBottom && this.root.push(Oe("w:bottom", e.pageBorderBottom)), e.pageBorderRight && this.root.push(Oe("w:right", e.pageBorderRight));
  }
}, Np = (e, t, r, n, a, i, s) => new de({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: gt(e)
    },
    right: {
      key: "w:right",
      value: Me(t)
    },
    bottom: {
      key: "w:bottom",
      value: gt(r)
    },
    left: {
      key: "w:left",
      value: Me(n)
    },
    header: {
      key: "w:header",
      value: Me(a)
    },
    footer: {
      key: "w:footer",
      value: Me(i)
    },
    gutter: {
      key: "w:gutter",
      value: Me(s)
    }
  }
}), Lp = ({ start: e, formatType: t, separator: r }) => new de({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: e === void 0 ? void 0 : Ge(e)
    },
    formatType: {
      key: "w:fmt",
      value: t
    },
    separator: {
      key: "w:chapSep",
      value: r
    }
  }
}), wn = {
  PORTRAIT: "portrait",
  LANDSCAPE: "landscape"
}, Dp = ({ width: e, height: t, orientation: r, code: n }) => {
  const a = Me(e), i = Me(t);
  return new de({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: r === wn.LANDSCAPE ? i : a
      },
      height: {
        key: "w:h",
        value: r === wn.LANDSCAPE ? a : i
      },
      orientation: {
        key: "w:orient",
        value: r
      },
      code: {
        key: "w:code",
        value: n
      }
    }
  });
}, Fp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, Pp = class extends oe {
  constructor(e) {
    super("w:textDirection"), this.root.push(new Fp({ val: e }));
  }
}, Up = (e) => new de({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value: e
  } }
}), Ut = {
  TOP: 1440,
  RIGHT: 1440,
  BOTTOM: 1440,
  LEFT: 1440,
  HEADER: 708,
  FOOTER: 708,
  GUTTER: 0
}, Jn = {
  WIDTH: 11906,
  HEIGHT: 16838,
  ORIENTATION: wn.PORTRAIT
}, qo = class extends oe {
  constructor({ page: { size: { width: e = Jn.WIDTH, height: t = Jn.HEIGHT, orientation: r = Jn.ORIENTATION, code: n } = {}, margin: { top: a = Ut.TOP, right: i = Ut.RIGHT, bottom: s = Ut.BOTTOM, left: o = Ut.LEFT, header: l = Ut.HEADER, footer: u = Ut.FOOTER, gutter: h = Ut.GUTTER } = {}, pageNumbers: m = {}, borders: d, textDirection: p } = {}, grid: { linePitch: v = 360, charSpace: y, type: w } = {}, headerWrapperGroup: S = {}, footerWrapperGroup: T = {}, lineNumbers: C, titlePage: I, verticalAlign: b, column: g, type: R, revision: D } = {}) {
    super("w:sectPr"), this.addHeaderFooterGroup(Ii.HEADER, S), this.addHeaderFooterGroup(Ii.FOOTER, T), R && this.root.push(Up(R)), this.root.push(Dp({
      width: e,
      height: t,
      orientation: r,
      code: n
    })), this.root.push(Np(a, i, s, o, l, u, h)), d && this.root.push(new Ip(d)), C && this.root.push(Op(C)), this.root.push(Lp(m)), g && this.root.push(Rp(g)), b && this.root.push(Po(b)), I !== void 0 && this.root.push(new ce("w:titlePg", I)), p && this.root.push(new Pp(p)), D && this.root.push(new Bp(D)), this.root.push(Cp({
      linePitch: v,
      charSpace: y,
      type: w
    }));
  }
  addHeaderFooterGroup(e, t) {
    t.default && this.root.push(Zn(e, {
      type: nr.DEFAULT,
      id: t.default.View.ReferenceId
    })), t.first && this.root.push(Zn(e, {
      type: nr.FIRST,
      id: t.first.View.ReferenceId
    })), t.even && this.root.push(Zn(e, {
      type: nr.EVEN,
      id: t.even.View.ReferenceId
    }));
  }
}, Bp = class extends oe {
  constructor(e) {
    super("w:sectPrChange"), this.root.push(new je({
      id: e.id,
      author: e.author,
      date: e.date
    })), this.root.push(new qo(e));
  }
}, Mp = class extends oe {
  constructor() {
    super("w:body"), ne(this, "sections", []);
  }
  addSection(e) {
    const t = this.sections.pop();
    this.root.push(this.createSectionParagraph(t)), this.sections.push(new qo(e));
  }
  prepForXml(e) {
    return this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop())), super.prepForXml(e);
  }
  push(e) {
    this.root.push(e);
  }
  createSectionParagraph(e) {
    const t = new $e({}), r = new qt({});
    return r.push(e), t.addChildElement(r), t;
  }
}, Gp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      color: "w:color",
      themeColor: "w:themeColor",
      themeShade: "w:themeShade",
      themeTint: "w:themeTint"
    });
  }
}, Hp = class extends oe {
  constructor(e) {
    super("w:background"), this.root.push(new Gp({
      color: e.color === void 0 ? void 0 : lr(e.color),
      themeColor: e.themeColor,
      themeShade: e.themeShade === void 0 ? void 0 : Si(e.themeShade),
      themeTint: e.themeTint === void 0 ? void 0 : Si(e.themeTint)
    }));
  }
}, Wp = class extends oe {
  constructor(e) {
    super("w:document"), ne(this, "body", void 0), this.root.push(new Un([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps",
      "cx",
      "cx1",
      "cx2",
      "cx3",
      "cx4",
      "cx5",
      "cx6",
      "cx7",
      "cx8",
      "aink",
      "am3d",
      "w16cex",
      "w16cid",
      "w16",
      "w16sdtdh",
      "w16se"
    ], "w14 w15 wp14")), this.body = new Mp(), e.background && this.root.push(new Hp(e.background)), this.root.push(this.body);
  }
  add(e) {
    return this.body.push(e), this;
  }
  get Body() {
    return this.body;
  }
}, zp = class {
  constructor(e) {
    ne(this, "document", void 0), ne(this, "relationships", void 0), this.document = new Wp(e), this.relationships = new Dt();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
}, jp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Vp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, qp = class extends Xt {
  constructor() {
    super({ style: "EndnoteReference" }), this.root.push(new Sf());
  }
}, Li = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
}, Qn = class extends oe {
  constructor(e) {
    super("w:endnote"), this.root.push(new Vp({
      type: e.type,
      id: e.id
    }));
    for (let t = 0; t < e.children.length; t++) {
      const r = e.children[t];
      t === 0 && r.addRunToFront(new qp()), this.root.push(r);
    }
  }
}, Kp = class extends oe {
  constructor() {
    super("w:continuationSeparator");
  }
}, Ko = class extends Xt {
  constructor() {
    super({}), this.root.push(new Kp());
  }
}, $p = class extends oe {
  constructor() {
    super("w:separator");
  }
}, $o = class extends Xt {
  constructor() {
    super({}), this.root.push(new $p());
  }
}, Xp = class extends oe {
  constructor() {
    super("w:endnotes"), this.root.push(new jp({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new Qn({
      id: -1,
      type: Li.SEPARATOR,
      children: [new $e({
        spacing: {
          after: 0,
          line: 240,
          lineRule: hr.AUTO
        },
        children: [new $o()]
      })]
    });
    this.root.push(e);
    const t = new Qn({
      id: 0,
      type: Li.CONTINUATION_SEPARATOR,
      children: [new $e({
        spacing: {
          after: 0,
          line: 240,
          lineRule: hr.AUTO
        },
        children: [new Ko()]
      })]
    });
    this.root.push(t);
  }
  createEndnote(e, t) {
    const r = new Qn({
      id: e,
      children: t
    });
    this.root.push(r);
  }
}, Yp = class {
  constructor() {
    ne(this, "endnotes", void 0), ne(this, "relationships", void 0), this.endnotes = new Xp(), this.relationships = new Dt();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
}, Zp = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type"
    });
  }
}, Jp = class extends oo {
  constructor(e, t) {
    super("w:ftr", t), ne(this, "refId", void 0), this.refId = e, t || this.root.push(new Zp({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
}, Qp = class {
  constructor(e, t, r) {
    ne(this, "media", void 0), ne(this, "footer", void 0), ne(this, "relationships", void 0), this.media = e, this.footer = new Jp(t, r), this.relationships = new Dt();
  }
  add(e) {
    this.footer.add(e);
  }
  addChildElement(e) {
    this.footer.addChildElement(e);
  }
  get View() {
    return this.footer;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, ed = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, td = class extends oe {
  constructor() {
    super("w:footnoteRef");
  }
}, rd = class extends Xt {
  constructor() {
    super({ style: "FootnoteReference" }), this.root.push(new td());
  }
}, Di = {
  SEPERATOR: "separator",
  CONTINUATION_SEPERATOR: "continuationSeparator"
}, ea = class extends oe {
  constructor(e) {
    super("w:footnote"), this.root.push(new ed({
      type: e.type,
      id: e.id
    }));
    for (let t = 0; t < e.children.length; t++) {
      const r = e.children[t];
      t === 0 && r.addRunToFront(new rd()), this.root.push(r);
    }
  }
}, nd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, ad = class extends oe {
  constructor() {
    super("w:footnotes"), this.root.push(new nd({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    }));
    const e = new ea({
      id: -1,
      type: Di.SEPERATOR,
      children: [new $e({
        spacing: {
          after: 0,
          line: 240,
          lineRule: hr.AUTO
        },
        children: [new $o()]
      })]
    });
    this.root.push(e);
    const t = new ea({
      id: 0,
      type: Di.CONTINUATION_SEPERATOR,
      children: [new $e({
        spacing: {
          after: 0,
          line: 240,
          lineRule: hr.AUTO
        },
        children: [new Ko()]
      })]
    });
    this.root.push(t);
  }
  createFootNote(e, t) {
    const r = new ea({
      id: e,
      children: t
    });
    this.root.push(r);
  }
}, id = class {
  constructor() {
    ne(this, "footnotess", void 0), ne(this, "relationships", void 0), this.footnotess = new ad(), this.relationships = new Dt();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
}, sd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      cp: "xmlns:cp",
      dc: "xmlns:dc",
      dcterms: "xmlns:dcterms",
      dcmitype: "xmlns:dcmitype",
      xsi: "xmlns:xsi",
      type: "xsi:type",
      cx: "xmlns:cx",
      cx1: "xmlns:cx1",
      cx2: "xmlns:cx2",
      cx3: "xmlns:cx3",
      cx4: "xmlns:cx4",
      cx5: "xmlns:cx5",
      cx6: "xmlns:cx6",
      cx7: "xmlns:cx7",
      cx8: "xmlns:cx8",
      w16cid: "xmlns:w16cid",
      w16se: "xmlns:w16se"
    });
  }
}, od = class extends oo {
  constructor(e, t) {
    super("w:hdr", t), ne(this, "refId", void 0), this.refId = e, t || this.root.push(new sd({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      cx: "http://schemas.microsoft.com/office/drawing/2014/chartex",
      cx1: "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex",
      cx2: "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex",
      cx3: "http://schemas.microsoft.com/office/drawing/2016/5/9/chartex",
      cx4: "http://schemas.microsoft.com/office/drawing/2016/5/10/chartex",
      cx5: "http://schemas.microsoft.com/office/drawing/2016/5/11/chartex",
      cx6: "http://schemas.microsoft.com/office/drawing/2016/5/12/chartex",
      cx7: "http://schemas.microsoft.com/office/drawing/2016/5/13/chartex",
      cx8: "http://schemas.microsoft.com/office/drawing/2016/5/14/chartex",
      w16cid: "http://schemas.microsoft.com/office/word/2016/wordml/cid",
      w16se: "http://schemas.microsoft.com/office/word/2015/wordml/symex"
    }));
  }
  get ReferenceId() {
    return this.refId;
  }
  add(e) {
    this.root.push(e);
  }
}, ld = class {
  constructor(e, t, r) {
    ne(this, "media", void 0), ne(this, "header", void 0), ne(this, "relationships", void 0), this.media = e, this.header = new od(t, r), this.relationships = new Dt();
  }
  add(e) {
    return this.header.add(e), this;
  }
  addChildElement(e) {
    this.header.addChildElement(e);
  }
  get View() {
    return this.header;
  }
  get Relationships() {
    return this.relationships;
  }
  get Media() {
    return this.media;
  }
}, Xo = class {
  constructor() {
    ne(this, "map", void 0), this.map = /* @__PURE__ */ new Map();
  }
  addImage(e, t) {
    this.map.set(e, t);
  }
  get Array() {
    return Array.from(this.map.values());
  }
}, vt = {
  DECIMAL: "decimal",
  UPPER_ROMAN: "upperRoman",
  LOWER_ROMAN: "lowerRoman",
  UPPER_LETTER: "upperLetter",
  LOWER_LETTER: "lowerLetter",
  ORDINAL: "ordinal",
  CARDINAL_TEXT: "cardinalText",
  ORDINAL_TEXT: "ordinalText",
  HEX: "hex",
  CHICAGO: "chicago",
  IDEOGRAPH__DIGITAL: "ideographDigital",
  JAPANESE_COUNTING: "japaneseCounting",
  AIUEO: "aiueo",
  IROHA: "iroha",
  DECIMAL_FULL_WIDTH: "decimalFullWidth",
  DECIMAL_HALF_WIDTH: "decimalHalfWidth",
  JAPANESE_LEGAL: "japaneseLegal",
  JAPANESE_DIGITAL_TEN_THOUSAND: "japaneseDigitalTenThousand",
  DECIMAL_ENCLOSED_CIRCLE: "decimalEnclosedCircle",
  DECIMAL_FULL_WIDTH2: "decimalFullWidth2",
  AIUEO_FULL_WIDTH: "aiueoFullWidth",
  IROHA_FULL_WIDTH: "irohaFullWidth",
  DECIMAL_ZERO: "decimalZero",
  BULLET: "bullet",
  GANADA: "ganada",
  CHOSUNG: "chosung",
  DECIMAL_ENCLOSED_FULLSTOP: "decimalEnclosedFullstop",
  DECIMAL_ENCLOSED_PARENTHESES: "decimalEnclosedParen",
  DECIMAL_ENCLOSED_CIRCLE_CHINESE: "decimalEnclosedCircleChinese",
  IDEOGRAPH_ENCLOSED_CIRCLE: "ideographEnclosedCircle",
  IDEOGRAPH_TRADITIONAL: "ideographTraditional",
  IDEOGRAPH_ZODIAC: "ideographZodiac",
  IDEOGRAPH_ZODIAC_TRADITIONAL: "ideographZodiacTraditional",
  TAIWANESE_COUNTING: "taiwaneseCounting",
  IDEOGRAPH_LEGAL_TRADITIONAL: "ideographLegalTraditional",
  TAIWANESE_COUNTING_THOUSAND: "taiwaneseCountingThousand",
  TAIWANESE_DIGITAL: "taiwaneseDigital",
  CHINESE_COUNTING: "chineseCounting",
  CHINESE_LEGAL_SIMPLIFIED: "chineseLegalSimplified",
  CHINESE_COUNTING_THOUSAND: "chineseCountingThousand",
  KOREAN_DIGITAL: "koreanDigital",
  KOREAN_COUNTING: "koreanCounting",
  KOREAN_LEGAL: "koreanLegal",
  KOREAN_DIGITAL2: "koreanDigital2",
  VIETNAMESE_COUNTING: "vietnameseCounting",
  RUSSIAN_LOWER: "russianLower",
  RUSSIAN_UPPER: "russianUpper",
  NONE: "none",
  NUMBER_IN_DASH: "numberInDash",
  HEBREW1: "hebrew1",
  HEBREW2: "hebrew2",
  ARABIC_ALPHA: "arabicAlpha",
  ARABIC_ABJAD: "arabicAbjad",
  HINDI_VOWELS: "hindiVowels",
  HINDI_CONSONANTS: "hindiConsonants",
  HINDI_NUMBERS: "hindiNumbers",
  HINDI_COUNTING: "hindiCounting",
  THAI_LETTERS: "thaiLetters",
  THAI_NUMBERS: "thaiNumbers",
  THAI_COUNTING: "thaiCounting",
  BAHT_TEXT: "bahtText",
  DOLLAR_TEXT: "dollarText",
  CUSTOM: "custom"
}, ud = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w15:tentative"
    });
  }
}, cd = class extends oe {
  constructor(e) {
    super("w:numFmt"), this.root.push(new He({ val: e }));
  }
}, hd = class extends oe {
  constructor(e) {
    super("w:lvlText"), this.root.push(new He({ val: e }));
  }
}, fd = class extends oe {
  constructor(e) {
    super("w:lvlJc"), this.root.push(new He({ val: e }));
  }
}, pd = class extends oe {
  constructor(e) {
    super("w:suff"), this.root.push(new He({ val: e }));
  }
}, dd = class extends oe {
  constructor() {
    super("w:isLgl");
  }
}, md = class extends oe {
  constructor({ level: e, format: t, text: r, alignment: n = Be.START, start: a = 1, style: i, suffix: s, isLegalNumberingStyle: o }) {
    if (super("w:lvl"), ne(this, "paragraphProperties", void 0), ne(this, "runProperties", void 0), this.root.push(new Cr("w:start", Ge(a))), t && this.root.push(new cd(t)), s && this.root.push(new pd(s)), o && this.root.push(new dd()), r && this.root.push(new hd(r)), this.root.push(new fd(n)), i?.style && this.root.push(Ar(i.style)), this.paragraphProperties = new qt(i && i.paragraph), this.runProperties = new Lt(i && i.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), e > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new ud({
      ilvl: Ge(e),
      tentative: 1
    }));
  }
}, vd = class extends md {
}, gd = class extends oe {
  constructor(e) {
    super("w:multiLevelType"), this.root.push(new He({ val: e }));
  }
}, yd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
}, Fi = class extends oe {
  constructor(e, t) {
    super("w:abstractNum"), ne(this, "id", void 0), this.root.push(new yd({
      abstractNumId: Ge(e),
      restartNumberingAfterBreak: 0
    })), this.root.push(new gd("hybridMultilevel")), this.id = e;
    for (const r of t) this.root.push(new vd(r));
  }
}, wd = class extends oe {
  constructor(e) {
    super("w:abstractNumId"), this.root.push(new He({ val: e }));
  }
}, bd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { numId: "w:numId" });
  }
}, Pi = class extends oe {
  constructor(e) {
    if (super("w:num"), ne(this, "numId", void 0), ne(this, "reference", void 0), ne(this, "instance", void 0), this.numId = e.numId, this.reference = e.reference, this.instance = e.instance, this.root.push(new bd({ numId: Ge(e.numId) })), this.root.push(new wd(Ge(e.abstractNumId))), e.overrideLevels && e.overrideLevels.length) for (const t of e.overrideLevels) this.root.push(new Sd(t.num, t.start));
  }
}, xd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
}, Sd = class extends oe {
  constructor(e, t) {
    super("w:lvlOverride"), this.root.push(new xd({ ilvl: e })), t !== void 0 && this.root.push(new Td(t));
  }
}, Ed = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, Td = class extends oe {
  constructor(e) {
    super("w:startOverride"), this.root.push(new Ed({ val: e }));
  }
}, _d = class extends oe {
  constructor(e) {
    super("w:numbering"), ne(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), ne(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), ne(this, "referenceConfigMap", /* @__PURE__ */ new Map()), ne(this, "abstractNumUniqueNumericId", sh()), ne(this, "concreteNumUniqueNumericId", oh()), this.root.push(new Un([
      "wpc",
      "mc",
      "o",
      "r",
      "m",
      "v",
      "wp14",
      "wp",
      "w10",
      "w",
      "w14",
      "w15",
      "wpg",
      "wpi",
      "wne",
      "wps"
    ], "w14 w15 wp14"));
    const t = new Fi(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: vt.BULLET,
        text: "●",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: Xe(0.5),
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 1,
        format: vt.BULLET,
        text: "○",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: Xe(1),
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 2,
        format: vt.BULLET,
        text: "■",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 3,
        format: vt.BULLET,
        text: "●",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 4,
        format: vt.BULLET,
        text: "○",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 5,
        format: vt.BULLET,
        text: "■",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 6,
        format: vt.BULLET,
        text: "●",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 7,
        format: vt.BULLET,
        text: "●",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: Xe(0.25)
        } } }
      },
      {
        level: 8,
        format: vt.BULLET,
        text: "●",
        alignment: Be.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: Xe(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set("default-bullet-numbering", new Pi({
      numId: 1,
      abstractNumId: t.id,
      reference: "default-bullet-numbering",
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    })), this.abstractNumberingMap.set("default-bullet-numbering", t);
    for (const r of e.config)
      this.abstractNumberingMap.set(r.reference, new Fi(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels);
  }
  prepForXml(e) {
    for (const t of this.abstractNumberingMap.values()) this.root.push(t);
    for (const t of this.concreteNumberingMap.values()) this.root.push(t);
    return super.prepForXml(e);
  }
  createConcreteNumberingInstance(e, t) {
    const r = this.abstractNumberingMap.get(e);
    if (!r) return;
    const n = `${e}-${t}`;
    if (this.concreteNumberingMap.has(n)) return;
    const a = this.referenceConfigMap.get(e), i = a && a[0].start, s = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: r.id,
      reference: e,
      instance: t,
      overrideLevels: [typeof i == "number" && Number.isInteger(i) ? {
        num: 0,
        start: i
      } : {
        num: 0,
        start: 1
      }]
    };
    this.concreteNumberingMap.set(n, new Pi(s));
  }
  get ConcreteNumbering() {
    return Array.from(this.concreteNumberingMap.values());
  }
  get ReferenceConfig() {
    return Array.from(this.referenceConfigMap.values());
  }
}, kd = (e) => new de({
  name: "w:compatSetting",
  attributes: {
    version: {
      key: "w:val",
      value: e
    },
    name: {
      key: "w:name",
      value: "compatibilityMode"
    },
    uri: {
      key: "w:uri",
      value: "http://schemas.microsoft.com/office/word"
    }
  }
}), Ad = class extends oe {
  constructor(e) {
    super("w:compat"), e.version && this.root.push(kd(e.version)), e.useSingleBorderforContiguousCells && this.root.push(new ce("w:useSingleBorderforContiguousCells", e.useSingleBorderforContiguousCells)), e.wordPerfectJustification && this.root.push(new ce("w:wpJustification", e.wordPerfectJustification)), e.noTabStopForHangingIndent && this.root.push(new ce("w:noTabHangInd", e.noTabStopForHangingIndent)), e.noLeading && this.root.push(new ce("w:noLeading", e.noLeading)), e.spaceForUnderline && this.root.push(new ce("w:spaceForUL", e.spaceForUnderline)), e.noColumnBalance && this.root.push(new ce("w:noColumnBalance", e.noColumnBalance)), e.balanceSingleByteDoubleByteWidth && this.root.push(new ce("w:balanceSingleByteDoubleByteWidth", e.balanceSingleByteDoubleByteWidth)), e.noExtraLineSpacing && this.root.push(new ce("w:noExtraLineSpacing", e.noExtraLineSpacing)), e.doNotLeaveBackslashAlone && this.root.push(new ce("w:doNotLeaveBackslashAlone", e.doNotLeaveBackslashAlone)), e.underlineTrailingSpaces && this.root.push(new ce("w:ulTrailSpace", e.underlineTrailingSpaces)), e.doNotExpandShiftReturn && this.root.push(new ce("w:doNotExpandShiftReturn", e.doNotExpandShiftReturn)), e.spacingInWholePoints && this.root.push(new ce("w:spacingInWholePoints", e.spacingInWholePoints)), e.lineWrapLikeWord6 && this.root.push(new ce("w:lineWrapLikeWord6", e.lineWrapLikeWord6)), e.printBodyTextBeforeHeader && this.root.push(new ce("w:printBodyTextBeforeHeader", e.printBodyTextBeforeHeader)), e.printColorsBlack && this.root.push(new ce("w:printColBlack", e.printColorsBlack)), e.spaceWidth && this.root.push(new ce("w:wpSpaceWidth", e.spaceWidth)), e.showBreaksInFrames && this.root.push(new ce("w:showBreaksInFrames", e.showBreaksInFrames)), e.subFontBySize && this.root.push(new ce("w:subFontBySize", e.subFontBySize)), e.suppressBottomSpacing && this.root.push(new ce("w:suppressBottomSpacing", e.suppressBottomSpacing)), e.suppressTopSpacing && this.root.push(new ce("w:suppressTopSpacing", e.suppressTopSpacing)), e.suppressSpacingAtTopOfPage && this.root.push(new ce("w:suppressSpacingAtTopOfPage", e.suppressSpacingAtTopOfPage)), e.suppressTopSpacingWP && this.root.push(new ce("w:suppressTopSpacingWP", e.suppressTopSpacingWP)), e.suppressSpBfAfterPgBrk && this.root.push(new ce("w:suppressSpBfAfterPgBrk", e.suppressSpBfAfterPgBrk)), e.swapBordersFacingPages && this.root.push(new ce("w:swapBordersFacingPages", e.swapBordersFacingPages)), e.convertMailMergeEsc && this.root.push(new ce("w:convMailMergeEsc", e.convertMailMergeEsc)), e.truncateFontHeightsLikeWP6 && this.root.push(new ce("w:truncateFontHeightsLikeWP6", e.truncateFontHeightsLikeWP6)), e.macWordSmallCaps && this.root.push(new ce("w:mwSmallCaps", e.macWordSmallCaps)), e.usePrinterMetrics && this.root.push(new ce("w:usePrinterMetrics", e.usePrinterMetrics)), e.doNotSuppressParagraphBorders && this.root.push(new ce("w:doNotSuppressParagraphBorders", e.doNotSuppressParagraphBorders)), e.wrapTrailSpaces && this.root.push(new ce("w:wrapTrailSpaces", e.wrapTrailSpaces)), e.footnoteLayoutLikeWW8 && this.root.push(new ce("w:footnoteLayoutLikeWW8", e.footnoteLayoutLikeWW8)), e.shapeLayoutLikeWW8 && this.root.push(new ce("w:shapeLayoutLikeWW8", e.shapeLayoutLikeWW8)), e.alignTablesRowByRow && this.root.push(new ce("w:alignTablesRowByRow", e.alignTablesRowByRow)), e.forgetLastTabAlignment && this.root.push(new ce("w:forgetLastTabAlignment", e.forgetLastTabAlignment)), e.adjustLineHeightInTable && this.root.push(new ce("w:adjustLineHeightInTable", e.adjustLineHeightInTable)), e.autoSpaceLikeWord95 && this.root.push(new ce("w:autoSpaceLikeWord95", e.autoSpaceLikeWord95)), e.noSpaceRaiseLower && this.root.push(new ce("w:noSpaceRaiseLower", e.noSpaceRaiseLower)), e.doNotUseHTMLParagraphAutoSpacing && this.root.push(new ce("w:doNotUseHTMLParagraphAutoSpacing", e.doNotUseHTMLParagraphAutoSpacing)), e.layoutRawTableWidth && this.root.push(new ce("w:layoutRawTableWidth", e.layoutRawTableWidth)), e.layoutTableRowsApart && this.root.push(new ce("w:layoutTableRowsApart", e.layoutTableRowsApart)), e.useWord97LineBreakRules && this.root.push(new ce("w:useWord97LineBreakRules", e.useWord97LineBreakRules)), e.doNotBreakWrappedTables && this.root.push(new ce("w:doNotBreakWrappedTables", e.doNotBreakWrappedTables)), e.doNotSnapToGridInCell && this.root.push(new ce("w:doNotSnapToGridInCell", e.doNotSnapToGridInCell)), e.selectFieldWithFirstOrLastCharacter && this.root.push(new ce("w:selectFldWithFirstOrLastChar", e.selectFieldWithFirstOrLastCharacter)), e.applyBreakingRules && this.root.push(new ce("w:applyBreakingRules", e.applyBreakingRules)), e.doNotWrapTextWithPunctuation && this.root.push(new ce("w:doNotWrapTextWithPunct", e.doNotWrapTextWithPunctuation)), e.doNotUseEastAsianBreakRules && this.root.push(new ce("w:doNotUseEastAsianBreakRules", e.doNotUseEastAsianBreakRules)), e.useWord2002TableStyleRules && this.root.push(new ce("w:useWord2002TableStyleRules", e.useWord2002TableStyleRules)), e.growAutofit && this.root.push(new ce("w:growAutofit", e.growAutofit)), e.useFELayout && this.root.push(new ce("w:useFELayout", e.useFELayout)), e.useNormalStyleForList && this.root.push(new ce("w:useNormalStyleForList", e.useNormalStyleForList)), e.doNotUseIndentAsNumberingTabStop && this.root.push(new ce("w:doNotUseIndentAsNumberingTabStop", e.doNotUseIndentAsNumberingTabStop)), e.useAlternateEastAsianLineBreakRules && this.root.push(new ce("w:useAltKinsokuLineBreakRules", e.useAlternateEastAsianLineBreakRules)), e.allowSpaceOfSameStyleInTable && this.root.push(new ce("w:allowSpaceOfSameStyleInTable", e.allowSpaceOfSameStyleInTable)), e.doNotSuppressIndentation && this.root.push(new ce("w:doNotSuppressIndentation", e.doNotSuppressIndentation)), e.doNotAutofitConstrainedTables && this.root.push(new ce("w:doNotAutofitConstrainedTables", e.doNotAutofitConstrainedTables)), e.autofitToFirstFixedWidthCell && this.root.push(new ce("w:autofitToFirstFixedWidthCell", e.autofitToFirstFixedWidthCell)), e.underlineTabInNumberingList && this.root.push(new ce("w:underlineTabInNumList", e.underlineTabInNumberingList)), e.displayHangulFixedWidth && this.root.push(new ce("w:displayHangulFixedWidth", e.displayHangulFixedWidth)), e.splitPgBreakAndParaMark && this.root.push(new ce("w:splitPgBreakAndParaMark", e.splitPgBreakAndParaMark)), e.doNotVerticallyAlignCellWithSp && this.root.push(new ce("w:doNotVertAlignCellWithSp", e.doNotVerticallyAlignCellWithSp)), e.doNotBreakConstrainedForcedTable && this.root.push(new ce("w:doNotBreakConstrainedForcedTable", e.doNotBreakConstrainedForcedTable)), e.ignoreVerticalAlignmentInTextboxes && this.root.push(new ce("w:doNotVertAlignInTxbx", e.ignoreVerticalAlignmentInTextboxes)), e.useAnsiKerningPairs && this.root.push(new ce("w:useAnsiKerningPairs", e.useAnsiKerningPairs)), e.cachedColumnBalance && this.root.push(new ce("w:cachedColBalance", e.cachedColumnBalance));
  }
}, Rd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      wpc: "xmlns:wpc",
      mc: "xmlns:mc",
      o: "xmlns:o",
      r: "xmlns:r",
      m: "xmlns:m",
      v: "xmlns:v",
      wp14: "xmlns:wp14",
      wp: "xmlns:wp",
      w10: "xmlns:w10",
      w: "xmlns:w",
      w14: "xmlns:w14",
      w15: "xmlns:w15",
      wpg: "xmlns:wpg",
      wpi: "xmlns:wpi",
      wne: "xmlns:wne",
      wps: "xmlns:wps",
      Ignorable: "mc:Ignorable"
    });
  }
}, Cd = class extends oe {
  constructor(e) {
    var t, r, n, a, i, s, o, l;
    super("w:settings"), this.root.push(new Rd({
      wpc: "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      mc: "http://schemas.openxmlformats.org/markup-compatibility/2006",
      o: "urn:schemas-microsoft-com:office:office",
      r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
      m: "http://schemas.openxmlformats.org/officeDocument/2006/math",
      v: "urn:schemas-microsoft-com:vml",
      wp14: "http://schemas.microsoft.com/office/word/2010/wordprocessingDrawing",
      wp: "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing",
      w10: "urn:schemas-microsoft-com:office:word",
      w: "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
      w14: "http://schemas.microsoft.com/office/word/2010/wordml",
      w15: "http://schemas.microsoft.com/office/word/2012/wordml",
      wpg: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup",
      wpi: "http://schemas.microsoft.com/office/word/2010/wordprocessingInk",
      wne: "http://schemas.microsoft.com/office/word/2006/wordml",
      wps: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape",
      Ignorable: "w14 w15 wp14"
    })), this.root.push(new ce("w:displayBackgroundShape", !0)), e.trackRevisions !== void 0 && this.root.push(new ce("w:trackRevisions", e.trackRevisions)), e.evenAndOddHeaders !== void 0 && this.root.push(new ce("w:evenAndOddHeaders", e.evenAndOddHeaders)), e.updateFields !== void 0 && this.root.push(new ce("w:updateFields", e.updateFields)), e.defaultTabStop !== void 0 && this.root.push(new Cr("w:defaultTabStop", e.defaultTabStop)), ((t = e.hyphenation) === null || t === void 0 ? void 0 : t.autoHyphenation) !== void 0 && this.root.push(new ce("w:autoHyphenation", e.hyphenation.autoHyphenation)), ((r = e.hyphenation) === null || r === void 0 ? void 0 : r.hyphenationZone) !== void 0 && this.root.push(new Cr("w:hyphenationZone", e.hyphenation.hyphenationZone)), ((n = e.hyphenation) === null || n === void 0 ? void 0 : n.consecutiveHyphenLimit) !== void 0 && this.root.push(new Cr("w:consecutiveHyphenLimit", e.hyphenation.consecutiveHyphenLimit)), ((a = e.hyphenation) === null || a === void 0 ? void 0 : a.doNotHyphenateCaps) !== void 0 && this.root.push(new ce("w:doNotHyphenateCaps", e.hyphenation.doNotHyphenateCaps)), this.root.push(new Ad(fe(fe({}, (i = e.compatibility) !== null && i !== void 0 ? i : {}), {}, { version: (s = (o = (l = e.compatibility) === null || l === void 0 ? void 0 : l.version) !== null && o !== void 0 ? o : e.compatibilityModeVersion) !== null && s !== void 0 ? s : 15 })));
  }
}, Yo = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", { val: "w:val" });
  }
}, Od = class extends oe {
  constructor(e) {
    super("w:name"), this.root.push(new Yo({ val: e }));
  }
}, Id = class extends oe {
  constructor(e) {
    super("w:uiPriority"), this.root.push(new Yo({ val: Ge(e) }));
  }
}, Nd = class extends xe {
  constructor(...e) {
    super(...e), ne(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
}, Zo = class extends oe {
  constructor(e, t) {
    super("w:style"), this.root.push(new Nd(e)), t.name && this.root.push(new Od(t.name)), t.basedOn && this.root.push(new Vt("w:basedOn", t.basedOn)), t.next && this.root.push(new Vt("w:next", t.next)), t.link && this.root.push(new Vt("w:link", t.link)), t.uiPriority !== void 0 && this.root.push(new Id(t.uiPriority)), t.semiHidden !== void 0 && this.root.push(new ce("w:semiHidden", t.semiHidden)), t.unhideWhenUsed !== void 0 && this.root.push(new ce("w:unhideWhenUsed", t.unhideWhenUsed)), t.quickFormat !== void 0 && this.root.push(new ce("w:qFormat", t.quickFormat));
  }
}, Wr = class extends Zo {
  constructor(e) {
    super({
      type: "paragraph",
      styleId: e.id
    }, e), ne(this, "paragraphProperties", void 0), ne(this, "runProperties", void 0), this.paragraphProperties = new qt(e.paragraph), this.runProperties = new Lt(e.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
  }
}, gr = class extends Zo {
  constructor(e) {
    super({
      type: "character",
      styleId: e.id
    }, fe({
      uiPriority: 99,
      unhideWhenUsed: !0
    }, e)), ne(this, "runProperties", void 0), this.runProperties = new Lt(e.run), this.root.push(this.runProperties);
  }
}, Ft = class extends Wr {
  constructor(e) {
    super(fe({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0
    }, e));
  }
}, Ld = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Title",
      name: "Title"
    }, e));
  }
}, Dd = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading1",
      name: "Heading 1"
    }, e));
  }
}, Fd = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading2",
      name: "Heading 2"
    }, e));
  }
}, Pd = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading3",
      name: "Heading 3"
    }, e));
  }
}, Ud = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading4",
      name: "Heading 4"
    }, e));
  }
}, Bd = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading5",
      name: "Heading 5"
    }, e));
  }
}, Md = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Heading6",
      name: "Heading 6"
    }, e));
  }
}, Gd = class extends Ft {
  constructor(e) {
    super(fe({
      id: "Strong",
      name: "Strong"
    }, e));
  }
}, Hd = class extends Wr {
  constructor(e) {
    super(fe({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: !0
    }, e));
  }
}, Wd = class extends Wr {
  constructor(e) {
    super(fe({
      id: "FootnoteText",
      name: "footnote text",
      link: "FootnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: hr.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, zd = class extends gr {
  constructor(e) {
    super(fe({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, jd = class extends gr {
  constructor(e) {
    super(fe({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, Vd = class extends Wr {
  constructor(e) {
    super(fe({
      id: "EndnoteText",
      name: "endnote text",
      link: "EndnoteTextChar",
      basedOn: "Normal",
      uiPriority: 99,
      semiHidden: !0,
      unhideWhenUsed: !0,
      paragraph: { spacing: {
        after: 0,
        line: 240,
        lineRule: hr.AUTO
      } },
      run: { size: 20 }
    }, e));
  }
}, qd = class extends gr {
  constructor(e) {
    super(fe({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, e));
  }
}, Kd = class extends gr {
  constructor(e) {
    super(fe({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, e));
  }
}, $d = class extends gr {
  constructor(e) {
    super(fe({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: po.SINGLE }
      }
    }, e));
  }
}, ta = class extends oe {
  constructor(e) {
    if (super("w:styles"), e.initialStyles && this.root.push(e.initialStyles), e.importedStyles) for (const t of e.importedStyles) this.root.push(t);
    if (e.paragraphStyles) for (const t of e.paragraphStyles) this.root.push(new Wr(t));
    if (e.characterStyles) for (const t of e.characterStyles) this.root.push(new gr(t));
  }
}, Xd = class extends oe {
  constructor(e) {
    super("w:pPrDefault"), this.root.push(new qt(e));
  }
}, Yd = class extends oe {
  constructor(e) {
    super("w:rPrDefault"), this.root.push(new Lt(e));
  }
}, Zd = class extends oe {
  constructor(e) {
    super("w:docDefaults"), ne(this, "runPropertiesDefaults", void 0), ne(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new Yd(e.run), this.paragraphPropertiesDefaults = new Xd(e.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
  }
}, Jd = class {
  newInstance(e) {
    const t = (0, Nn.xml2js)(e, { compact: !1 });
    let r;
    for (const a of t.elements || []) a.name === "w:styles" && (r = a);
    if (r === void 0) throw new Error("can not find styles element");
    const n = r.elements || [];
    return {
      initialStyles: new xc(r.attributes),
      importedStyles: n.map((a) => qa(a))
    };
  }
}, ra = class {
  newInstance(e = {}) {
    var t;
    return {
      initialStyles: new Un([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: [
        new Zd((t = e.document) !== null && t !== void 0 ? t : {}),
        new Ld(fe({ run: { size: 56 } }, e.title)),
        new Dd(fe({ run: {
          color: "2E74B5",
          size: 32
        } }, e.heading1)),
        new Fd(fe({ run: {
          color: "2E74B5",
          size: 26
        } }, e.heading2)),
        new Pd(fe({ run: {
          color: "1F4D78",
          size: 24
        } }, e.heading3)),
        new Ud(fe({ run: {
          color: "2E74B5",
          italics: !0
        } }, e.heading4)),
        new Bd(fe({ run: { color: "2E74B5" } }, e.heading5)),
        new Md(fe({ run: { color: "1F4D78" } }, e.heading6)),
        new Gd(fe({ run: { bold: !0 } }, e.strong)),
        new Hd(e.listParagraph || {}),
        new $d(e.hyperlink || {}),
        new zd(e.footnoteReference || {}),
        new Wd(e.footnoteText || {}),
        new jd(e.footnoteTextChar || {}),
        new qd(e.endnoteReference || {}),
        new Vd(e.endnoteText || {}),
        new Kd(e.endnoteTextChar || {})
      ]
    };
  }
}, Qd = class {
  constructor(e) {
    var t, r, n, a, i, s, o, l, u, h, m, d;
    if (ne(this, "currentRelationshipId", 1), ne(this, "documentWrapper", void 0), ne(this, "headers", []), ne(this, "footers", []), ne(this, "coreProperties", void 0), ne(this, "numbering", void 0), ne(this, "media", void 0), ne(this, "fileRelationships", void 0), ne(this, "footnotesWrapper", void 0), ne(this, "endnotesWrapper", void 0), ne(this, "settings", void 0), ne(this, "contentTypes", void 0), ne(this, "customProperties", void 0), ne(this, "appProperties", void 0), ne(this, "styles", void 0), ne(this, "comments", void 0), ne(this, "commentsExtended", void 0), ne(this, "fontWrapper", void 0), this.coreProperties = new xp(fe(fe({}, e), {}, {
      creator: (t = e.creator) !== null && t !== void 0 ? t : "Un-named",
      revision: (r = e.revision) !== null && r !== void 0 ? r : 1,
      lastModifiedBy: (n = e.lastModifiedBy) !== null && n !== void 0 ? n : "Un-named"
    })), this.numbering = new _d(e.numbering ? e.numbering : { config: [] }), this.comments = new gf((a = e.comments) !== null && a !== void 0 ? a : { children: [] }), this.comments.ThreadData && (this.commentsExtended = new xf(this.comments.ThreadData)), this.fileRelationships = new Dt(), this.customProperties = new Ap((i = e.customProperties) !== null && i !== void 0 ? i : []), this.appProperties = new yp(), this.footnotesWrapper = new id(), this.endnotesWrapper = new Yp(), this.contentTypes = new bp(), this.documentWrapper = new zp({ background: e.background }), this.settings = new Cd({
      compatibilityModeVersion: e.compatabilityModeVersion,
      compatibility: e.compatibility,
      evenAndOddHeaders: !!e.evenAndOddHeaderAndFooters,
      trackRevisions: (s = e.features) === null || s === void 0 ? void 0 : s.trackRevisions,
      updateFields: (o = e.features) === null || o === void 0 ? void 0 : o.updateFields,
      defaultTabStop: e.defaultTabStop,
      hyphenation: {
        autoHyphenation: (l = e.hyphenation) === null || l === void 0 ? void 0 : l.autoHyphenation,
        hyphenationZone: (u = e.hyphenation) === null || u === void 0 ? void 0 : u.hyphenationZone,
        consecutiveHyphenLimit: (h = e.hyphenation) === null || h === void 0 ? void 0 : h.consecutiveHyphenLimit,
        doNotHyphenateCaps: (m = e.hyphenation) === null || m === void 0 ? void 0 : m.doNotHyphenateCaps
      }
    }), this.media = new Xo(), e.externalStyles !== void 0) {
      var p;
      const v = new ra().newInstance((p = e.styles) === null || p === void 0 ? void 0 : p.default), y = new Jd().newInstance(e.externalStyles);
      this.styles = new ta(fe(fe({}, y), {}, { importedStyles: [...v.importedStyles, ...y.importedStyles] }));
    } else if (e.styles) {
      const v = new ra().newInstance(e.styles.default);
      this.styles = new ta(fe(fe({}, v), e.styles));
    } else {
      const v = new ra();
      this.styles = new ta(v.newInstance());
    }
    this.addDefaultRelationships();
    for (const v of e.sections) this.addSection(v);
    if (e.footnotes) for (const v in e.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(v), e.footnotes[v].children);
    if (e.endnotes) for (const v in e.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(v), e.endnotes[v].children);
    this.fontWrapper = new Lo((d = e.fonts) !== null && d !== void 0 ? d : []);
  }
  addSection({ headers: e = {}, footers: t = {}, children: r, properties: n }) {
    this.documentWrapper.View.Body.addSection(fe(fe({}, n), {}, {
      headerWrapperGroup: {
        default: e.default ? this.createHeader(e.default) : void 0,
        first: e.first ? this.createHeader(e.first) : void 0,
        even: e.even ? this.createHeader(e.even) : void 0
      },
      footerWrapperGroup: {
        default: t.default ? this.createFooter(t.default) : void 0,
        first: t.first ? this.createFooter(t.first) : void 0,
        even: t.even ? this.createFooter(t.even) : void 0
      }
    }));
    for (const a of r) this.documentWrapper.View.add(a);
  }
  createHeader(e) {
    const t = new ld(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addHeaderToDocument(t), t;
  }
  createFooter(e) {
    const t = new Qp(this.media, this.currentRelationshipId++);
    for (const r of e.options.children) t.add(r);
    return this.addFooterToDocument(t), t;
  }
  addHeaderToDocument(e, t = nr.DEFAULT) {
    this.headers.push({
      header: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(e, t = nr.DEFAULT) {
    this.footers.push({
      footer: e,
      type: t
    }), this.documentWrapper.Relationships.addRelationship(e.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
  }
  addDefaultRelationships() {
    this.fileRelationships.addRelationship(1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument", "word/document.xml"), this.fileRelationships.addRelationship(2, "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties", "docProps/core.xml"), this.fileRelationships.addRelationship(3, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties", "docProps/app.xml"), this.fileRelationships.addRelationship(4, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties", "docProps/custom.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles", "styles.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering", "numbering.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footnotes", "footnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/endnotes", "endnotes.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/settings", "settings.xml"), this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/comments", "comments.xml"), this.commentsExtended && (this.documentWrapper.Relationships.addRelationship(this.currentRelationshipId++, "http://schemas.microsoft.com/office/2011/relationships/commentsExtended", "commentsExtended.xml"), this.contentTypes.addCommentsExtended());
  }
  get Document() {
    return this.documentWrapper;
  }
  get Styles() {
    return this.styles;
  }
  get CoreProperties() {
    return this.coreProperties;
  }
  get Numbering() {
    return this.numbering;
  }
  get Media() {
    return this.media;
  }
  get FileRelationships() {
    return this.fileRelationships;
  }
  get Headers() {
    return this.headers.map((e) => e.header);
  }
  get Footers() {
    return this.footers.map((e) => e.footer);
  }
  get ContentTypes() {
    return this.contentTypes;
  }
  get CustomProperties() {
    return this.customProperties;
  }
  get AppProperties() {
    return this.appProperties;
  }
  get FootNotes() {
    return this.footnotesWrapper;
  }
  get Endnotes() {
    return this.endnotesWrapper;
  }
  get Settings() {
    return this.settings;
  }
  get Comments() {
    return this.comments;
  }
  get CommentsExtended() {
    return this.commentsExtended;
  }
  get FontTable() {
    return this.fontWrapper;
  }
}, em = /* @__PURE__ */ he(((e, t) => {
  dr(), Nt(), (function(r) {
    typeof e == "object" && typeof t < "u" ? t.exports = r() : typeof define == "function" && define.amd ? define([], r) : (typeof window < "u" ? window : typeof We < "u" ? We : typeof self < "u" ? self : this).JSZip = r();
  })(function() {
    return (function r(n, a, i) {
      function s(u, h) {
        if (!a[u]) {
          if (!n[u]) {
            var m = typeof Yr == "function" && Yr;
            if (!h && m) return m(u, !0);
            if (o) return o(u, !0);
            var d = /* @__PURE__ */ new Error("Cannot find module '" + u + "'");
            throw d.code = "MODULE_NOT_FOUND", d;
          }
          var p = a[u] = { exports: {} };
          n[u][0].call(p.exports, function(v) {
            var y = n[u][1][v];
            return s(y || v);
          }, p, p.exports, r, n, a, i);
        }
        return a[u].exports;
      }
      for (var o = typeof Yr == "function" && Yr, l = 0; l < i.length; l++) s(i[l]);
      return s;
    })({
      1: [function(r, n, a) {
        "use strict";
        var i = r("./utils"), s = r("./support"), o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        a.encode = function(l) {
          for (var u, h, m, d, p, v, y, w = [], S = 0, T = l.length, C = T, I = i.getTypeOf(l) !== "string"; S < l.length; ) C = T - S, m = I ? (u = l[S++], h = S < T ? l[S++] : 0, S < T ? l[S++] : 0) : (u = l.charCodeAt(S++), h = S < T ? l.charCodeAt(S++) : 0, S < T ? l.charCodeAt(S++) : 0), d = u >> 2, p = (3 & u) << 4 | h >> 4, v = 1 < C ? (15 & h) << 2 | m >> 6 : 64, y = 2 < C ? 63 & m : 64, w.push(o.charAt(d) + o.charAt(p) + o.charAt(v) + o.charAt(y));
          return w.join("");
        }, a.decode = function(l) {
          var u, h, m, d, p, v, y = 0, w = 0, S = "data:";
          if (l.substr(0, S.length) === S) throw new Error("Invalid base64 input, it looks like a data url.");
          var T, C = 3 * (l = l.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (l.charAt(l.length - 1) === o.charAt(64) && C--, l.charAt(l.length - 2) === o.charAt(64) && C--, C % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (T = s.uint8array ? new Uint8Array(0 | C) : new Array(0 | C); y < l.length; ) u = o.indexOf(l.charAt(y++)) << 2 | (d = o.indexOf(l.charAt(y++))) >> 4, h = (15 & d) << 4 | (p = o.indexOf(l.charAt(y++))) >> 2, m = (3 & p) << 6 | (v = o.indexOf(l.charAt(y++))), T[w++] = u, p !== 64 && (T[w++] = h), v !== 64 && (T[w++] = m);
          return T;
        };
      }, {
        "./support": 30,
        "./utils": 32
      }],
      2: [function(r, n, a) {
        "use strict";
        var i = r("./external"), s = r("./stream/DataWorker"), o = r("./stream/Crc32Probe"), l = r("./stream/DataLengthProbe");
        function u(h, m, d, p, v) {
          this.compressedSize = h, this.uncompressedSize = m, this.crc32 = d, this.compression = p, this.compressedContent = v;
        }
        u.prototype = {
          getContentWorker: function() {
            var h = new s(i.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new l("data_length")), m = this;
            return h.on("end", function() {
              if (this.streamInfo.data_length !== m.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), h;
          },
          getCompressedWorker: function() {
            return new s(i.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          }
        }, u.createWorkerFrom = function(h, m, d) {
          return h.pipe(new o()).pipe(new l("uncompressedSize")).pipe(m.compressWorker(d)).pipe(new l("compressedSize")).withStreamInfo("compression", m);
        }, n.exports = u;
      }, {
        "./external": 6,
        "./stream/Crc32Probe": 25,
        "./stream/DataLengthProbe": 26,
        "./stream/DataWorker": 27
      }],
      3: [function(r, n, a) {
        "use strict";
        var i = r("./stream/GenericWorker");
        a.STORE = {
          magic: "\0\0",
          compressWorker: function() {
            return new i("STORE compression");
          },
          uncompressWorker: function() {
            return new i("STORE decompression");
          }
        }, a.DEFLATE = r("./flate");
      }, {
        "./flate": 7,
        "./stream/GenericWorker": 28
      }],
      4: [function(r, n, a) {
        "use strict";
        var i = r("./utils"), s = (function() {
          for (var o, l = [], u = 0; u < 256; u++) {
            o = u;
            for (var h = 0; h < 8; h++) o = 1 & o ? 3988292384 ^ o >>> 1 : o >>> 1;
            l[u] = o;
          }
          return l;
        })();
        n.exports = function(o, l) {
          return o !== void 0 && o.length ? i.getTypeOf(o) !== "string" ? (function(u, h, m, d) {
            var p = s, v = d + m;
            u ^= -1;
            for (var y = d; y < v; y++) u = u >>> 8 ^ p[255 & (u ^ h[y])];
            return -1 ^ u;
          })(0 | l, o, o.length, 0) : (function(u, h, m, d) {
            var p = s, v = d + m;
            u ^= -1;
            for (var y = d; y < v; y++) u = u >>> 8 ^ p[255 & (u ^ h.charCodeAt(y))];
            return -1 ^ u;
          })(0 | l, o, o.length, 0) : 0;
        };
      }, { "./utils": 32 }],
      5: [function(r, n, a) {
        "use strict";
        a.base64 = !1, a.binary = !1, a.dir = !1, a.createFolders = !0, a.date = null, a.compression = null, a.compressionOptions = null, a.comment = null, a.unixPermissions = null, a.dosPermissions = null;
      }, {}],
      6: [function(r, n, a) {
        "use strict";
        var i = null;
        i = typeof Promise < "u" ? Promise : r("lie"), n.exports = { Promise: i };
      }, { lie: 37 }],
      7: [function(r, n, a) {
        "use strict";
        var i = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", s = r("pako"), o = r("./utils"), l = r("./stream/GenericWorker"), u = i ? "uint8array" : "array";
        function h(m, d) {
          l.call(this, "FlateWorker/" + m), this._pako = null, this._pakoAction = m, this._pakoOptions = d, this.meta = {};
        }
        a.magic = "\b\0", o.inherits(h, l), h.prototype.processChunk = function(m) {
          this.meta = m.meta, this._pako === null && this._createPako(), this._pako.push(o.transformTo(u, m.data), !1);
        }, h.prototype.flush = function() {
          l.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
        }, h.prototype.cleanUp = function() {
          l.prototype.cleanUp.call(this), this._pako = null;
        }, h.prototype._createPako = function() {
          this._pako = new s[this._pakoAction]({
            raw: !0,
            level: this._pakoOptions.level || -1
          });
          var m = this;
          this._pako.onData = function(d) {
            m.push({
              data: d,
              meta: m.meta
            });
          };
        }, a.compressWorker = function(m) {
          return new h("Deflate", m);
        }, a.uncompressWorker = function() {
          return new h("Inflate", {});
        };
      }, {
        "./stream/GenericWorker": 28,
        "./utils": 32,
        pako: 38
      }],
      8: [function(r, n, a) {
        "use strict";
        function i(p, v) {
          var y, w = "";
          for (y = 0; y < v; y++) w += String.fromCharCode(255 & p), p >>>= 8;
          return w;
        }
        function s(p, v, y, w, S, T) {
          var C, I, b = p.file, g = p.compression, R = T !== u.utf8encode, D = o.transformTo("string", T(b.name)), k = o.transformTo("string", u.utf8encode(b.name)), j = b.comment, Q = o.transformTo("string", T(j)), L = o.transformTo("string", u.utf8encode(j)), W = k.length !== b.name.length, A = L.length !== j.length, z = "", Z = "", q = "", ie = b.dir, X = b.date, ee = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0
          };
          v && !y || (ee.crc32 = p.crc32, ee.compressedSize = p.compressedSize, ee.uncompressedSize = p.uncompressedSize);
          var V = 0;
          v && (V |= 8), R || !W && !A || (V |= 2048);
          var F = 0, Y = 0;
          ie && (F |= 16), S === "UNIX" ? (Y = 798, F |= (function(re, ve) {
            var O = re;
            return re || (O = ve ? 16893 : 33204), (65535 & O) << 16;
          })(b.unixPermissions, ie)) : (Y = 20, F |= (function(re) {
            return 63 & (re || 0);
          })(b.dosPermissions)), C = X.getUTCHours(), C <<= 6, C |= X.getUTCMinutes(), C <<= 5, C |= X.getUTCSeconds() / 2, I = X.getUTCFullYear() - 1980, I <<= 4, I |= X.getUTCMonth() + 1, I <<= 5, I |= X.getUTCDate(), W && (Z = i(1, 1) + i(h(D), 4) + k, z += "up" + i(Z.length, 2) + Z), A && (q = i(1, 1) + i(h(Q), 4) + L, z += "uc" + i(q.length, 2) + q);
          var J = "";
          return J += `
\0`, J += i(V, 2), J += g.magic, J += i(C, 2), J += i(I, 2), J += i(ee.crc32, 4), J += i(ee.compressedSize, 4), J += i(ee.uncompressedSize, 4), J += i(D.length, 2), J += i(z.length, 2), {
            fileRecord: m.LOCAL_FILE_HEADER + J + D + z,
            dirRecord: m.CENTRAL_FILE_HEADER + i(Y, 2) + J + i(Q.length, 2) + "\0\0\0\0" + i(F, 4) + i(w, 4) + D + z + Q
          };
        }
        var o = r("../utils"), l = r("../stream/GenericWorker"), u = r("../utf8"), h = r("../crc32"), m = r("../signature");
        function d(p, v, y, w) {
          l.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = v, this.zipPlatform = y, this.encodeFileName = w, this.streamFiles = p, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        o.inherits(d, l), d.prototype.push = function(p) {
          var v = p.meta.percent || 0, y = this.entriesCount, w = this._sources.length;
          this.accumulate ? this.contentBuffer.push(p) : (this.bytesWritten += p.data.length, l.prototype.push.call(this, {
            data: p.data,
            meta: {
              currentFile: this.currentFile,
              percent: y ? (v + 100 * (y - w - 1)) / y : 100
            }
          }));
        }, d.prototype.openedSource = function(p) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = p.file.name;
          var v = this.streamFiles && !p.file.dir;
          if (v) {
            var y = s(p, v, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({
              data: y.fileRecord,
              meta: { percent: 0 }
            });
          } else this.accumulate = !0;
        }, d.prototype.closedSource = function(p) {
          this.accumulate = !1;
          var v = this.streamFiles && !p.file.dir, y = s(p, v, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(y.dirRecord), v) this.push({
            data: (function(w) {
              return m.DATA_DESCRIPTOR + i(w.crc32, 4) + i(w.compressedSize, 4) + i(w.uncompressedSize, 4);
            })(p),
            meta: { percent: 100 }
          });
          else for (this.push({
            data: y.fileRecord,
            meta: { percent: 0 }
          }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, d.prototype.flush = function() {
          for (var p = this.bytesWritten, v = 0; v < this.dirRecords.length; v++) this.push({
            data: this.dirRecords[v],
            meta: { percent: 100 }
          });
          var y = this.bytesWritten - p, w = (function(S, T, C, I, b) {
            var g = o.transformTo("string", b(I));
            return m.CENTRAL_DIRECTORY_END + "\0\0\0\0" + i(S, 2) + i(S, 2) + i(T, 4) + i(C, 4) + i(g.length, 2) + g;
          })(this.dirRecords.length, y, p, this.zipComment, this.encodeFileName);
          this.push({
            data: w,
            meta: { percent: 100 }
          });
        }, d.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, d.prototype.registerPrevious = function(p) {
          this._sources.push(p);
          var v = this;
          return p.on("data", function(y) {
            v.processChunk(y);
          }), p.on("end", function() {
            v.closedSource(v.previous.streamInfo), v._sources.length ? v.prepareNextSource() : v.end();
          }), p.on("error", function(y) {
            v.error(y);
          }), this;
        }, d.prototype.resume = function() {
          return !!l.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
        }, d.prototype.error = function(p) {
          var v = this._sources;
          if (!l.prototype.error.call(this, p)) return !1;
          for (var y = 0; y < v.length; y++) try {
            v[y].error(p);
          } catch {
          }
          return !0;
        }, d.prototype.lock = function() {
          l.prototype.lock.call(this);
          for (var p = this._sources, v = 0; v < p.length; v++) p[v].lock();
        }, n.exports = d;
      }, {
        "../crc32": 4,
        "../signature": 23,
        "../stream/GenericWorker": 28,
        "../utf8": 31,
        "../utils": 32
      }],
      9: [function(r, n, a) {
        "use strict";
        var i = r("../compressions"), s = r("./ZipFileWorker");
        a.generateWorker = function(o, l, u) {
          var h = new s(l.streamFiles, u, l.platform, l.encodeFileName), m = 0;
          try {
            o.forEach(function(d, p) {
              m++;
              var v = (function(T, C) {
                var I = T || C, b = i[I];
                if (!b) throw new Error(I + " is not a valid compression method !");
                return b;
              })(p.options.compression, l.compression), y = p.options.compressionOptions || l.compressionOptions || {}, w = p.dir, S = p.date;
              p._compressWorker(v, y).withStreamInfo("file", {
                name: d,
                dir: w,
                date: S,
                comment: p.comment || "",
                unixPermissions: p.unixPermissions,
                dosPermissions: p.dosPermissions
              }).pipe(h);
            }), h.entriesCount = m;
          } catch (d) {
            h.error(d);
          }
          return h;
        };
      }, {
        "../compressions": 3,
        "./ZipFileWorker": 8
      }],
      10: [function(r, n, a) {
        "use strict";
        function i() {
          if (!(this instanceof i)) return new i();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var s = new i();
            for (var o in this) typeof this[o] != "function" && (s[o] = this[o]);
            return s;
          };
        }
        (i.prototype = r("./object")).loadAsync = r("./load"), i.support = r("./support"), i.defaults = r("./defaults"), i.version = "3.10.1", i.loadAsync = function(s, o) {
          return new i().loadAsync(s, o);
        }, i.external = r("./external"), n.exports = i;
      }, {
        "./defaults": 5,
        "./external": 6,
        "./load": 11,
        "./object": 15,
        "./support": 30
      }],
      11: [function(r, n, a) {
        "use strict";
        var i = r("./utils"), s = r("./external"), o = r("./utf8"), l = r("./zipEntries"), u = r("./stream/Crc32Probe"), h = r("./nodejsUtils");
        function m(d) {
          return new s.Promise(function(p, v) {
            var y = d.decompressed.getContentWorker().pipe(new u());
            y.on("error", function(w) {
              v(w);
            }).on("end", function() {
              y.streamInfo.crc32 !== d.decompressed.crc32 ? v(/* @__PURE__ */ new Error("Corrupted zip : CRC32 mismatch")) : p();
            }).resume();
          });
        }
        n.exports = function(d, p) {
          var v = this;
          return p = i.extend(p || {}, {
            base64: !1,
            checkCRC32: !1,
            optimizedBinaryString: !1,
            createFolders: !1,
            decodeFileName: o.utf8decode
          }), h.isNode && h.isStream(d) ? s.Promise.reject(/* @__PURE__ */ new Error("JSZip can't accept a stream when loading a zip file.")) : i.prepareContent("the loaded zip file", d, !0, p.optimizedBinaryString, p.base64).then(function(y) {
            var w = new l(p);
            return w.load(y), w;
          }).then(function(y) {
            var w = [s.Promise.resolve(y)], S = y.files;
            if (p.checkCRC32) for (var T = 0; T < S.length; T++) w.push(m(S[T]));
            return s.Promise.all(w);
          }).then(function(y) {
            for (var w = y.shift(), S = w.files, T = 0; T < S.length; T++) {
              var C = S[T], I = C.fileNameStr, b = i.resolve(C.fileNameStr);
              v.file(b, C.decompressed, {
                binary: !0,
                optimizedBinaryString: !0,
                date: C.date,
                dir: C.dir,
                comment: C.fileCommentStr.length ? C.fileCommentStr : null,
                unixPermissions: C.unixPermissions,
                dosPermissions: C.dosPermissions,
                createFolders: p.createFolders
              }), C.dir || (v.file(b).unsafeOriginalName = I);
            }
            return w.zipComment.length && (v.comment = w.zipComment), v;
          });
        };
      }, {
        "./external": 6,
        "./nodejsUtils": 14,
        "./stream/Crc32Probe": 25,
        "./utf8": 31,
        "./utils": 32,
        "./zipEntries": 33
      }],
      12: [function(r, n, a) {
        "use strict";
        var i = r("../utils"), s = r("../stream/GenericWorker");
        function o(l, u) {
          s.call(this, "Nodejs stream input adapter for " + l), this._upstreamEnded = !1, this._bindStream(u);
        }
        i.inherits(o, s), o.prototype._bindStream = function(l) {
          var u = this;
          (this._stream = l).pause(), l.on("data", function(h) {
            u.push({
              data: h,
              meta: { percent: 0 }
            });
          }).on("error", function(h) {
            u.isPaused ? this.generatedError = h : u.error(h);
          }).on("end", function() {
            u.isPaused ? u._upstreamEnded = !0 : u.end();
          });
        }, o.prototype.pause = function() {
          return !!s.prototype.pause.call(this) && (this._stream.pause(), !0);
        }, o.prototype.resume = function() {
          return !!s.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
        }, n.exports = o;
      }, {
        "../stream/GenericWorker": 28,
        "../utils": 32
      }],
      13: [function(r, n, a) {
        "use strict";
        var i = r("readable-stream").Readable;
        function s(o, l, u) {
          i.call(this, l), this._helper = o;
          var h = this;
          o.on("data", function(m, d) {
            h.push(m) || h._helper.pause(), u && u(d);
          }).on("error", function(m) {
            h.emit("error", m);
          }).on("end", function() {
            h.push(null);
          });
        }
        r("../utils").inherits(s, i), s.prototype._read = function() {
          this._helper.resume();
        }, n.exports = s;
      }, {
        "../utils": 32,
        "readable-stream": 16
      }],
      14: [function(r, n, a) {
        "use strict";
        n.exports = {
          isNode: typeof Buffer < "u",
          newBufferFrom: function(i, s) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(i, s);
            if (typeof i == "number") throw new Error('The "data" argument must not be a number');
            return new Buffer(i, s);
          },
          allocBuffer: function(i) {
            if (Buffer.alloc) return Buffer.alloc(i);
            var s = new Buffer(i);
            return s.fill(0), s;
          },
          isBuffer: function(i) {
            return Buffer.isBuffer(i);
          },
          isStream: function(i) {
            return i && typeof i.on == "function" && typeof i.pause == "function" && typeof i.resume == "function";
          }
        };
      }, {}],
      15: [function(r, n, a) {
        "use strict";
        function i(I, b, g) {
          var R, D = o.getTypeOf(b), k = o.extend(g || {}, h);
          k.date = k.date || /* @__PURE__ */ new Date(), k.compression !== null && (k.compression = k.compression.toUpperCase()), typeof k.unixPermissions == "string" && (k.unixPermissions = parseInt(k.unixPermissions, 8)), k.unixPermissions && 16384 & k.unixPermissions && (k.dir = !0), k.dosPermissions && 16 & k.dosPermissions && (k.dir = !0), k.dir && (I = S(I)), k.createFolders && (R = w(I)) && T.call(this, R, !0);
          var j = D === "string" && k.binary === !1 && k.base64 === !1;
          g && g.binary !== void 0 || (k.binary = !j), (b instanceof m && b.uncompressedSize === 0 || k.dir || !b || b.length === 0) && (k.base64 = !1, k.binary = !0, b = "", k.compression = "STORE", D = "string");
          var Q = null;
          Q = b instanceof m || b instanceof l ? b : v.isNode && v.isStream(b) ? new y(I, b) : o.prepareContent(I, b, k.binary, k.optimizedBinaryString, k.base64);
          var L = new d(I, Q, k);
          this.files[I] = L;
        }
        var s = r("./utf8"), o = r("./utils"), l = r("./stream/GenericWorker"), u = r("./stream/StreamHelper"), h = r("./defaults"), m = r("./compressedObject"), d = r("./zipObject"), p = r("./generate"), v = r("./nodejsUtils"), y = r("./nodejs/NodejsStreamInputAdapter"), w = function(I) {
          I.slice(-1) === "/" && (I = I.substring(0, I.length - 1));
          var b = I.lastIndexOf("/");
          return 0 < b ? I.substring(0, b) : "";
        }, S = function(I) {
          return I.slice(-1) !== "/" && (I += "/"), I;
        }, T = function(I, b) {
          return b = b !== void 0 ? b : h.createFolders, I = S(I), this.files[I] || i.call(this, I, null, {
            dir: !0,
            createFolders: b
          }), this.files[I];
        };
        function C(I) {
          return Object.prototype.toString.call(I) === "[object RegExp]";
        }
        n.exports = {
          load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          forEach: function(I) {
            var b, g, R;
            for (b in this.files) R = this.files[b], (g = b.slice(this.root.length, b.length)) && b.slice(0, this.root.length) === this.root && I(g, R);
          },
          filter: function(I) {
            var b = [];
            return this.forEach(function(g, R) {
              I(g, R) && b.push(R);
            }), b;
          },
          file: function(I, b, g) {
            if (arguments.length !== 1) return I = this.root + I, i.call(this, I, b, g), this;
            if (C(I)) {
              var R = I;
              return this.filter(function(k, j) {
                return !j.dir && R.test(k);
              });
            }
            var D = this.files[this.root + I];
            return D && !D.dir ? D : null;
          },
          folder: function(I) {
            if (!I) return this;
            if (C(I)) return this.filter(function(D, k) {
              return k.dir && I.test(D);
            });
            var b = this.root + I, g = T.call(this, b), R = this.clone();
            return R.root = g.name, R;
          },
          remove: function(I) {
            I = this.root + I;
            var b = this.files[I];
            if (b || (I.slice(-1) !== "/" && (I += "/"), b = this.files[I]), b && !b.dir) delete this.files[I];
            else for (var g = this.filter(function(D, k) {
              return k.name.slice(0, I.length) === I;
            }), R = 0; R < g.length; R++) delete this.files[g[R].name];
            return this;
          },
          generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          generateInternalStream: function(I) {
            var b, g = {};
            try {
              if ((g = o.extend(I || {}, {
                streamFiles: !1,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: s.utf8encode
              })).type = g.type.toLowerCase(), g.compression = g.compression.toUpperCase(), g.type === "binarystring" && (g.type = "string"), !g.type) throw new Error("No output type specified.");
              o.checkSupport(g.type), g.platform !== "darwin" && g.platform !== "freebsd" && g.platform !== "linux" && g.platform !== "sunos" || (g.platform = "UNIX"), g.platform === "win32" && (g.platform = "DOS");
              var R = g.comment || this.comment || "";
              b = p.generateWorker(this, g, R);
            } catch (D) {
              (b = new l("error")).error(D);
            }
            return new u(b, g.type || "string", g.mimeType);
          },
          generateAsync: function(I, b) {
            return this.generateInternalStream(I).accumulate(b);
          },
          generateNodeStream: function(I, b) {
            return (I = I || {}).type || (I.type = "nodebuffer"), this.generateInternalStream(I).toNodejsStream(b);
          }
        };
      }, {
        "./compressedObject": 2,
        "./defaults": 5,
        "./generate": 9,
        "./nodejs/NodejsStreamInputAdapter": 12,
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31,
        "./utils": 32,
        "./zipObject": 35
      }],
      16: [function(r, n, a) {
        "use strict";
        n.exports = r("stream");
      }, { stream: void 0 }],
      17: [function(r, n, a) {
        "use strict";
        var i = r("./DataReader");
        function s(o) {
          i.call(this, o);
          for (var l = 0; l < this.data.length; l++) o[l] = 255 & o[l];
        }
        r("../utils").inherits(s, i), s.prototype.byteAt = function(o) {
          return this.data[this.zero + o];
        }, s.prototype.lastIndexOfSignature = function(o) {
          for (var l = o.charCodeAt(0), u = o.charCodeAt(1), h = o.charCodeAt(2), m = o.charCodeAt(3), d = this.length - 4; 0 <= d; --d) if (this.data[d] === l && this.data[d + 1] === u && this.data[d + 2] === h && this.data[d + 3] === m) return d - this.zero;
          return -1;
        }, s.prototype.readAndCheckSignature = function(o) {
          var l = o.charCodeAt(0), u = o.charCodeAt(1), h = o.charCodeAt(2), m = o.charCodeAt(3), d = this.readData(4);
          return l === d[0] && u === d[1] && h === d[2] && m === d[3];
        }, s.prototype.readData = function(o) {
          if (this.checkOffset(o), o === 0) return [];
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, l;
        }, n.exports = s;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      18: [function(r, n, a) {
        "use strict";
        var i = r("../utils");
        function s(o) {
          this.data = o, this.length = o.length, this.index = 0, this.zero = 0;
        }
        s.prototype = {
          checkOffset: function(o) {
            this.checkIndex(this.index + o);
          },
          checkIndex: function(o) {
            if (this.length < this.zero + o || o < 0) throw new Error("End of data reached (data length = " + this.length + ", asked index = " + o + "). Corrupted zip ?");
          },
          setIndex: function(o) {
            this.checkIndex(o), this.index = o;
          },
          skip: function(o) {
            this.setIndex(this.index + o);
          },
          byteAt: function() {
          },
          readInt: function(o) {
            var l, u = 0;
            for (this.checkOffset(o), l = this.index + o - 1; l >= this.index; l--) u = (u << 8) + this.byteAt(l);
            return this.index += o, u;
          },
          readString: function(o) {
            return i.transformTo("string", this.readData(o));
          },
          readData: function() {
          },
          lastIndexOfSignature: function() {
          },
          readAndCheckSignature: function() {
          },
          readDate: function() {
            var o = this.readInt(4);
            return new Date(Date.UTC(1980 + (o >> 25 & 127), (o >> 21 & 15) - 1, o >> 16 & 31, o >> 11 & 31, o >> 5 & 63, (31 & o) << 1));
          }
        }, n.exports = s;
      }, { "../utils": 32 }],
      19: [function(r, n, a) {
        "use strict";
        var i = r("./Uint8ArrayReader");
        function s(o) {
          i.call(this, o);
        }
        r("../utils").inherits(s, i), s.prototype.readData = function(o) {
          this.checkOffset(o);
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, l;
        }, n.exports = s;
      }, {
        "../utils": 32,
        "./Uint8ArrayReader": 21
      }],
      20: [function(r, n, a) {
        "use strict";
        var i = r("./DataReader");
        function s(o) {
          i.call(this, o);
        }
        r("../utils").inherits(s, i), s.prototype.byteAt = function(o) {
          return this.data.charCodeAt(this.zero + o);
        }, s.prototype.lastIndexOfSignature = function(o) {
          return this.data.lastIndexOf(o) - this.zero;
        }, s.prototype.readAndCheckSignature = function(o) {
          return o === this.readData(4);
        }, s.prototype.readData = function(o) {
          this.checkOffset(o);
          var l = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, l;
        }, n.exports = s;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      21: [function(r, n, a) {
        "use strict";
        var i = r("./ArrayReader");
        function s(o) {
          i.call(this, o);
        }
        r("../utils").inherits(s, i), s.prototype.readData = function(o) {
          if (this.checkOffset(o), o === 0) return new Uint8Array(0);
          var l = this.data.subarray(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, l;
        }, n.exports = s;
      }, {
        "../utils": 32,
        "./ArrayReader": 17
      }],
      22: [function(r, n, a) {
        "use strict";
        var i = r("../utils"), s = r("../support"), o = r("./ArrayReader"), l = r("./StringReader"), u = r("./NodeBufferReader"), h = r("./Uint8ArrayReader");
        n.exports = function(m) {
          var d = i.getTypeOf(m);
          return i.checkSupport(d), d !== "string" || s.uint8array ? d === "nodebuffer" ? new u(m) : s.uint8array ? new h(i.transformTo("uint8array", m)) : new o(i.transformTo("array", m)) : new l(m);
        };
      }, {
        "../support": 30,
        "../utils": 32,
        "./ArrayReader": 17,
        "./NodeBufferReader": 19,
        "./StringReader": 20,
        "./Uint8ArrayReader": 21
      }],
      23: [function(r, n, a) {
        "use strict";
        a.LOCAL_FILE_HEADER = "PK", a.CENTRAL_FILE_HEADER = "PK", a.CENTRAL_DIRECTORY_END = "PK", a.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", a.ZIP64_CENTRAL_DIRECTORY_END = "PK", a.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}],
      24: [function(r, n, a) {
        "use strict";
        var i = r("./GenericWorker"), s = r("../utils");
        function o(l) {
          i.call(this, "ConvertWorker to " + l), this.destType = l;
        }
        s.inherits(o, i), o.prototype.processChunk = function(l) {
          this.push({
            data: s.transformTo(this.destType, l.data),
            meta: l.meta
          });
        }, n.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      25: [function(r, n, a) {
        "use strict";
        var i = r("./GenericWorker"), s = r("../crc32");
        function o() {
          i.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        r("../utils").inherits(o, i), o.prototype.processChunk = function(l) {
          this.streamInfo.crc32 = s(l.data, this.streamInfo.crc32 || 0), this.push(l);
        }, n.exports = o;
      }, {
        "../crc32": 4,
        "../utils": 32,
        "./GenericWorker": 28
      }],
      26: [function(r, n, a) {
        "use strict";
        var i = r("../utils"), s = r("./GenericWorker");
        function o(l) {
          s.call(this, "DataLengthProbe for " + l), this.propName = l, this.withStreamInfo(l, 0);
        }
        i.inherits(o, s), o.prototype.processChunk = function(l) {
          if (l) {
            var u = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = u + l.data.length;
          }
          s.prototype.processChunk.call(this, l);
        }, n.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      27: [function(r, n, a) {
        "use strict";
        var i = r("../utils"), s = r("./GenericWorker");
        function o(l) {
          s.call(this, "DataWorker");
          var u = this;
          this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, l.then(function(h) {
            u.dataIsReady = !0, u.data = h, u.max = h && h.length || 0, u.type = i.getTypeOf(h), u.isPaused || u._tickAndRepeat();
          }, function(h) {
            u.error(h);
          });
        }
        i.inherits(o, s), o.prototype.cleanUp = function() {
          s.prototype.cleanUp.call(this), this.data = null;
        }, o.prototype.resume = function() {
          return !!s.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, i.delay(this._tickAndRepeat, [], this)), !0);
        }, o.prototype._tickAndRepeat = function() {
          this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (i.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
        }, o.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return !1;
          var l = null, u = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              l = this.data.substring(this.index, u);
              break;
            case "uint8array":
              l = this.data.subarray(this.index, u);
              break;
            case "array":
            case "nodebuffer":
              l = this.data.slice(this.index, u);
          }
          return this.index = u, this.push({
            data: l,
            meta: { percent: this.max ? this.index / this.max * 100 : 0 }
          });
        }, n.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      28: [function(r, n, a) {
        "use strict";
        function i(s) {
          this.name = s || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
            data: [],
            end: [],
            error: []
          }, this.previous = null;
        }
        i.prototype = {
          push: function(s) {
            this.emit("data", s);
          },
          end: function() {
            if (this.isFinished) return !1;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = !0;
            } catch (s) {
              this.emit("error", s);
            }
            return !0;
          },
          error: function(s) {
            return !this.isFinished && (this.isPaused ? this.generatedError = s : (this.isFinished = !0, this.emit("error", s), this.previous && this.previous.error(s), this.cleanUp()), !0);
          },
          on: function(s, o) {
            return this._listeners[s].push(o), this;
          },
          cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          },
          emit: function(s, o) {
            if (this._listeners[s]) for (var l = 0; l < this._listeners[s].length; l++) this._listeners[s][l].call(this, o);
          },
          pipe: function(s) {
            return s.registerPrevious(this);
          },
          registerPrevious: function(s) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = s.streamInfo, this.mergeStreamInfo(), this.previous = s;
            var o = this;
            return s.on("data", function(l) {
              o.processChunk(l);
            }), s.on("end", function() {
              o.end();
            }), s.on("error", function(l) {
              o.error(l);
            }), this;
          },
          pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
          },
          resume: function() {
            if (!this.isPaused || this.isFinished) return !1;
            var s = this.isPaused = !1;
            return this.generatedError && (this.error(this.generatedError), s = !0), this.previous && this.previous.resume(), !s;
          },
          flush: function() {
          },
          processChunk: function(s) {
            this.push(s);
          },
          withStreamInfo: function(s, o) {
            return this.extraStreamInfo[s] = o, this.mergeStreamInfo(), this;
          },
          mergeStreamInfo: function() {
            for (var s in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, s) && (this.streamInfo[s] = this.extraStreamInfo[s]);
          },
          lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = !0, this.previous && this.previous.lock();
          },
          toString: function() {
            var s = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + s : s;
          }
        }, n.exports = i;
      }, {}],
      29: [function(r, n, a) {
        "use strict";
        var i = r("../utils"), s = r("./ConvertWorker"), o = r("./GenericWorker"), l = r("../base64"), u = r("../support"), h = r("../external"), m = null;
        if (u.nodestream) try {
          m = r("../nodejs/NodejsStreamOutputAdapter");
        } catch {
        }
        function d(v, y) {
          return new h.Promise(function(w, S) {
            var T = [], C = v._internalType, I = v._outputType, b = v._mimeType;
            v.on("data", function(g, R) {
              T.push(g), y && y(R);
            }).on("error", function(g) {
              T = [], S(g);
            }).on("end", function() {
              try {
                w((function(g, R, D) {
                  switch (g) {
                    case "blob":
                      return i.newBlob(i.transformTo("arraybuffer", R), D);
                    case "base64":
                      return l.encode(R);
                    default:
                      return i.transformTo(g, R);
                  }
                })(I, (function(g, R) {
                  var D, k = 0, j = null, Q = 0;
                  for (D = 0; D < R.length; D++) Q += R[D].length;
                  switch (g) {
                    case "string":
                      return R.join("");
                    case "array":
                      return Array.prototype.concat.apply([], R);
                    case "uint8array":
                      for (j = new Uint8Array(Q), D = 0; D < R.length; D++) j.set(R[D], k), k += R[D].length;
                      return j;
                    case "nodebuffer":
                      return Buffer.concat(R);
                    default:
                      throw new Error("concat : unsupported type '" + g + "'");
                  }
                })(C, T), b));
              } catch (g) {
                S(g);
              }
              T = [];
            }).resume();
          });
        }
        function p(v, y, w) {
          var S = y;
          switch (y) {
            case "blob":
            case "arraybuffer":
              S = "uint8array";
              break;
            case "base64":
              S = "string";
          }
          try {
            this._internalType = S, this._outputType = y, this._mimeType = w, i.checkSupport(S), this._worker = v.pipe(new s(S)), v.lock();
          } catch (T) {
            this._worker = new o("error"), this._worker.error(T);
          }
        }
        p.prototype = {
          accumulate: function(v) {
            return d(this, v);
          },
          on: function(v, y) {
            var w = this;
            return v === "data" ? this._worker.on(v, function(S) {
              y.call(w, S.data, S.meta);
            }) : this._worker.on(v, function() {
              i.delay(y, arguments, w);
            }), this;
          },
          resume: function() {
            return i.delay(this._worker.resume, [], this._worker), this;
          },
          pause: function() {
            return this._worker.pause(), this;
          },
          toNodejsStream: function(v) {
            if (i.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
            return new m(this, { objectMode: this._outputType !== "nodebuffer" }, v);
          }
        }, n.exports = p;
      }, {
        "../base64": 1,
        "../external": 6,
        "../nodejs/NodejsStreamOutputAdapter": 13,
        "../support": 30,
        "../utils": 32,
        "./ConvertWorker": 24,
        "./GenericWorker": 28
      }],
      30: [function(r, n, a) {
        "use strict";
        if (a.base64 = !0, a.array = !0, a.string = !0, a.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", a.nodebuffer = typeof Buffer < "u", a.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") a.blob = !1;
        else {
          var i = /* @__PURE__ */ new ArrayBuffer(0);
          try {
            a.blob = new Blob([i], { type: "application/zip" }).size === 0;
          } catch {
            try {
              var s = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              s.append(i), a.blob = s.getBlob("application/zip").size === 0;
            } catch {
              a.blob = !1;
            }
          }
        }
        try {
          a.nodestream = !!r("readable-stream").Readable;
        } catch {
          a.nodestream = !1;
        }
      }, { "readable-stream": 16 }],
      31: [function(r, n, a) {
        "use strict";
        for (var i = r("./utils"), s = r("./support"), o = r("./nodejsUtils"), l = r("./stream/GenericWorker"), u = new Array(256), h = 0; h < 256; h++) u[h] = 252 <= h ? 6 : 248 <= h ? 5 : 240 <= h ? 4 : 224 <= h ? 3 : 192 <= h ? 2 : 1;
        u[254] = u[254] = 1;
        function m() {
          l.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function d() {
          l.call(this, "utf-8 encode");
        }
        a.utf8encode = function(p) {
          return s.nodebuffer ? o.newBufferFrom(p, "utf-8") : (function(v) {
            var y, w, S, T, C, I = v.length, b = 0;
            for (T = 0; T < I; T++) (64512 & (w = v.charCodeAt(T))) == 55296 && T + 1 < I && (64512 & (S = v.charCodeAt(T + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (S - 56320), T++), b += w < 128 ? 1 : w < 2048 ? 2 : w < 65536 ? 3 : 4;
            for (y = s.uint8array ? new Uint8Array(b) : new Array(b), T = C = 0; C < b; T++) (64512 & (w = v.charCodeAt(T))) == 55296 && T + 1 < I && (64512 & (S = v.charCodeAt(T + 1))) == 56320 && (w = 65536 + (w - 55296 << 10) + (S - 56320), T++), w < 128 ? y[C++] = w : (w < 2048 ? y[C++] = 192 | w >>> 6 : (w < 65536 ? y[C++] = 224 | w >>> 12 : (y[C++] = 240 | w >>> 18, y[C++] = 128 | w >>> 12 & 63), y[C++] = 128 | w >>> 6 & 63), y[C++] = 128 | 63 & w);
            return y;
          })(p);
        }, a.utf8decode = function(p) {
          return s.nodebuffer ? i.transformTo("nodebuffer", p).toString("utf-8") : (function(v) {
            var y, w, S, T, C = v.length, I = new Array(2 * C);
            for (y = w = 0; y < C; ) if ((S = v[y++]) < 128) I[w++] = S;
            else if (4 < (T = u[S])) I[w++] = 65533, y += T - 1;
            else {
              for (S &= T === 2 ? 31 : T === 3 ? 15 : 7; 1 < T && y < C; ) S = S << 6 | 63 & v[y++], T--;
              1 < T ? I[w++] = 65533 : S < 65536 ? I[w++] = S : (S -= 65536, I[w++] = 55296 | S >> 10 & 1023, I[w++] = 56320 | 1023 & S);
            }
            return I.length !== w && (I.subarray ? I = I.subarray(0, w) : I.length = w), i.applyFromCharCode(I);
          })(p = i.transformTo(s.uint8array ? "uint8array" : "array", p));
        }, i.inherits(m, l), m.prototype.processChunk = function(p) {
          var v = i.transformTo(s.uint8array ? "uint8array" : "array", p.data);
          if (this.leftOver && this.leftOver.length) {
            if (s.uint8array) {
              var y = v;
              (v = new Uint8Array(y.length + this.leftOver.length)).set(this.leftOver, 0), v.set(y, this.leftOver.length);
            } else v = this.leftOver.concat(v);
            this.leftOver = null;
          }
          var w = (function(T, C) {
            var I;
            for ((C = C || T.length) > T.length && (C = T.length), I = C - 1; 0 <= I && (192 & T[I]) == 128; ) I--;
            return I < 0 || I === 0 ? C : I + u[T[I]] > C ? I : C;
          })(v), S = v;
          w !== v.length && (s.uint8array ? (S = v.subarray(0, w), this.leftOver = v.subarray(w, v.length)) : (S = v.slice(0, w), this.leftOver = v.slice(w, v.length))), this.push({
            data: a.utf8decode(S),
            meta: p.meta
          });
        }, m.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({
            data: a.utf8decode(this.leftOver),
            meta: {}
          }), this.leftOver = null);
        }, a.Utf8DecodeWorker = m, i.inherits(d, l), d.prototype.processChunk = function(p) {
          this.push({
            data: a.utf8encode(p.data),
            meta: p.meta
          });
        }, a.Utf8EncodeWorker = d;
      }, {
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./support": 30,
        "./utils": 32
      }],
      32: [function(r, n, a) {
        "use strict";
        var i = r("./support"), s = r("./base64"), o = r("./nodejsUtils"), l = r("./external");
        function u(y) {
          return y;
        }
        function h(y, w) {
          for (var S = 0; S < y.length; ++S) w[S] = 255 & y.charCodeAt(S);
          return w;
        }
        r("setimmediate"), a.newBlob = function(y, w) {
          a.checkSupport("blob");
          try {
            return new Blob([y], { type: w });
          } catch {
            try {
              var S = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return S.append(y), S.getBlob(w);
            } catch {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var m = {
          stringifyByChunk: function(y, w, S) {
            var T = [], C = 0, I = y.length;
            if (I <= S) return String.fromCharCode.apply(null, y);
            for (; C < I; ) w === "array" || w === "nodebuffer" ? T.push(String.fromCharCode.apply(null, y.slice(C, Math.min(C + S, I)))) : T.push(String.fromCharCode.apply(null, y.subarray(C, Math.min(C + S, I)))), C += S;
            return T.join("");
          },
          stringifyByChar: function(y) {
            for (var w = "", S = 0; S < y.length; S++) w += String.fromCharCode(y[S]);
            return w;
          },
          applyCanBeUsed: {
            uint8array: (function() {
              try {
                return i.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
              } catch {
                return !1;
              }
            })(),
            nodebuffer: (function() {
              try {
                return i.nodebuffer && String.fromCharCode.apply(null, o.allocBuffer(1)).length === 1;
              } catch {
                return !1;
              }
            })()
          }
        };
        function d(y) {
          var w = 65536, S = a.getTypeOf(y), T = !0;
          if (S === "uint8array" ? T = m.applyCanBeUsed.uint8array : S === "nodebuffer" && (T = m.applyCanBeUsed.nodebuffer), T) for (; 1 < w; ) try {
            return m.stringifyByChunk(y, S, w);
          } catch {
            w = Math.floor(w / 2);
          }
          return m.stringifyByChar(y);
        }
        function p(y, w) {
          for (var S = 0; S < y.length; S++) w[S] = y[S];
          return w;
        }
        a.applyFromCharCode = d;
        var v = {};
        v.string = {
          string: u,
          array: function(y) {
            return h(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return v.string.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return h(y, new Uint8Array(y.length));
          },
          nodebuffer: function(y) {
            return h(y, o.allocBuffer(y.length));
          }
        }, v.array = {
          string: d,
          array: u,
          arraybuffer: function(y) {
            return new Uint8Array(y).buffer;
          },
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return o.newBufferFrom(y);
          }
        }, v.arraybuffer = {
          string: function(y) {
            return d(new Uint8Array(y));
          },
          array: function(y) {
            return p(new Uint8Array(y), new Array(y.byteLength));
          },
          arraybuffer: u,
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return o.newBufferFrom(new Uint8Array(y));
          }
        }, v.uint8array = {
          string: d,
          array: function(y) {
            return p(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return y.buffer;
          },
          uint8array: u,
          nodebuffer: function(y) {
            return o.newBufferFrom(y);
          }
        }, v.nodebuffer = {
          string: d,
          array: function(y) {
            return p(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return v.nodebuffer.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return p(y, new Uint8Array(y.length));
          },
          nodebuffer: u
        }, a.transformTo = function(y, w) {
          return w = w || "", y ? (a.checkSupport(y), v[a.getTypeOf(w)][y](w)) : w;
        }, a.resolve = function(y) {
          for (var w = y.split("/"), S = [], T = 0; T < w.length; T++) {
            var C = w[T];
            C === "." || C === "" && T !== 0 && T !== w.length - 1 || (C === ".." ? S.pop() : S.push(C));
          }
          return S.join("/");
        }, a.getTypeOf = function(y) {
          return typeof y == "string" ? "string" : Object.prototype.toString.call(y) === "[object Array]" ? "array" : i.nodebuffer && o.isBuffer(y) ? "nodebuffer" : i.uint8array && y instanceof Uint8Array ? "uint8array" : i.arraybuffer && y instanceof ArrayBuffer ? "arraybuffer" : void 0;
        }, a.checkSupport = function(y) {
          if (!i[y.toLowerCase()]) throw new Error(y + " is not supported by this platform");
        }, a.MAX_VALUE_16BITS = 65535, a.MAX_VALUE_32BITS = -1, a.pretty = function(y) {
          var w, S, T = "";
          for (S = 0; S < (y || "").length; S++) T += "\\x" + ((w = y.charCodeAt(S)) < 16 ? "0" : "") + w.toString(16).toUpperCase();
          return T;
        }, a.delay = function(y, w, S) {
          setImmediate(function() {
            y.apply(S || null, w || []);
          });
        }, a.inherits = function(y, w) {
          function S() {
          }
          S.prototype = w.prototype, y.prototype = new S();
        }, a.extend = function() {
          var y, w, S = {};
          for (y = 0; y < arguments.length; y++) for (w in arguments[y]) Object.prototype.hasOwnProperty.call(arguments[y], w) && S[w] === void 0 && (S[w] = arguments[y][w]);
          return S;
        }, a.prepareContent = function(y, w, S, T, C) {
          return l.Promise.resolve(w).then(function(I) {
            return i.blob && (I instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(I)) !== -1) && typeof FileReader < "u" ? new l.Promise(function(b, g) {
              var R = new FileReader();
              R.onload = function(D) {
                b(D.target.result);
              }, R.onerror = function(D) {
                g(D.target.error);
              }, R.readAsArrayBuffer(I);
            }) : I;
          }).then(function(I) {
            var b = a.getTypeOf(I);
            return b ? (b === "arraybuffer" ? I = a.transformTo("uint8array", I) : b === "string" && (C ? I = s.decode(I) : S && T !== !0 && (I = (function(g) {
              return h(g, i.uint8array ? new Uint8Array(g.length) : new Array(g.length));
            })(I))), I) : l.Promise.reject(/* @__PURE__ */ new Error("Can't read the data of '" + y + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, {
        "./base64": 1,
        "./external": 6,
        "./nodejsUtils": 14,
        "./support": 30,
        setimmediate: 54
      }],
      33: [function(r, n, a) {
        "use strict";
        var i = r("./reader/readerFor"), s = r("./utils"), o = r("./signature"), l = r("./zipEntry"), u = r("./support");
        function h(m) {
          this.files = [], this.loadOptions = m;
        }
        h.prototype = {
          checkSignature: function(m) {
            if (!this.reader.readAndCheckSignature(m)) {
              this.reader.index -= 4;
              var d = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + s.pretty(d) + ", expected " + s.pretty(m) + ")");
            }
          },
          isSignature: function(m, d) {
            var p = this.reader.index;
            this.reader.setIndex(m);
            var v = this.reader.readString(4) === d;
            return this.reader.setIndex(p), v;
          },
          readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var m = this.reader.readData(this.zipCommentLength), d = u.uint8array ? "uint8array" : "array", p = s.transformTo(d, m);
            this.zipComment = this.loadOptions.decodeFileName(p);
          },
          readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var m, d, p, v = this.zip64EndOfCentralSize - 44; 0 < v; ) m = this.reader.readInt(2), d = this.reader.readInt(4), p = this.reader.readData(d), this.zip64ExtensibleData[m] = {
              id: m,
              length: d,
              value: p
            };
          },
          readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          },
          readLocalFiles: function() {
            var m, d;
            for (m = 0; m < this.files.length; m++) d = this.files[m], this.reader.setIndex(d.localHeaderOffset), this.checkSignature(o.LOCAL_FILE_HEADER), d.readLocalPart(this.reader), d.handleUTF8(), d.processAttributes();
          },
          readCentralDir: function() {
            var m;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(o.CENTRAL_FILE_HEADER); ) (m = new l({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(m);
            if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          },
          readEndOfCentral: function() {
            var m = this.reader.lastIndexOfSignature(o.CENTRAL_DIRECTORY_END);
            if (m < 0) throw this.isSignature(0, o.LOCAL_FILE_HEADER) ? /* @__PURE__ */ new Error("Corrupted zip: can't find end of central directory") : /* @__PURE__ */ new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
            this.reader.setIndex(m);
            var d = m;
            if (this.checkSignature(o.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === s.MAX_VALUE_16BITS || this.diskWithCentralDirStart === s.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === s.MAX_VALUE_16BITS || this.centralDirRecords === s.MAX_VALUE_16BITS || this.centralDirSize === s.MAX_VALUE_32BITS || this.centralDirOffset === s.MAX_VALUE_32BITS) {
              if (this.zip64 = !0, (m = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(m), this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, o.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var p = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (p += 20, p += 12 + this.zip64EndOfCentralSize);
            var v = d - p;
            if (0 < v) this.isSignature(d, o.CENTRAL_FILE_HEADER) || (this.reader.zero = v);
            else if (v < 0) throw new Error("Corrupted zip: missing " + Math.abs(v) + " bytes.");
          },
          prepareReader: function(m) {
            this.reader = i(m);
          },
          load: function(m) {
            this.prepareReader(m), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          }
        }, n.exports = h;
      }, {
        "./reader/readerFor": 22,
        "./signature": 23,
        "./support": 30,
        "./utils": 32,
        "./zipEntry": 34
      }],
      34: [function(r, n, a) {
        "use strict";
        var i = r("./reader/readerFor"), s = r("./utils"), o = r("./compressedObject"), l = r("./crc32"), u = r("./utf8"), h = r("./compressions"), m = r("./support");
        function d(p, v) {
          this.options = p, this.loadOptions = v;
        }
        d.prototype = {
          isEncrypted: function() {
            return (1 & this.bitFlag) == 1;
          },
          useUTF8: function() {
            return (2048 & this.bitFlag) == 2048;
          },
          readLocalPart: function(p) {
            var v, y;
            if (p.skip(22), this.fileNameLength = p.readInt(2), y = p.readInt(2), this.fileName = p.readData(this.fileNameLength), p.skip(y), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if ((v = (function(w) {
              for (var S in h) if (Object.prototype.hasOwnProperty.call(h, S) && h[S].magic === w) return h[S];
              return null;
            })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + s.pretty(this.compressionMethod) + " unknown (inner file : " + s.transformTo("string", this.fileName) + ")");
            this.decompressed = new o(this.compressedSize, this.uncompressedSize, this.crc32, v, p.readData(this.compressedSize));
          },
          readCentralPart: function(p) {
            this.versionMadeBy = p.readInt(2), p.skip(2), this.bitFlag = p.readInt(2), this.compressionMethod = p.readString(2), this.date = p.readDate(), this.crc32 = p.readInt(4), this.compressedSize = p.readInt(4), this.uncompressedSize = p.readInt(4);
            var v = p.readInt(2);
            if (this.extraFieldsLength = p.readInt(2), this.fileCommentLength = p.readInt(2), this.diskNumberStart = p.readInt(2), this.internalFileAttributes = p.readInt(2), this.externalFileAttributes = p.readInt(4), this.localHeaderOffset = p.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            p.skip(v), this.readExtraFields(p), this.parseZIP64ExtraField(p), this.fileComment = p.readData(this.fileCommentLength);
          },
          processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var p = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), p == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), p == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
          },
          parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var p = i(this.extraFields[1].value);
              this.uncompressedSize === s.MAX_VALUE_32BITS && (this.uncompressedSize = p.readInt(8)), this.compressedSize === s.MAX_VALUE_32BITS && (this.compressedSize = p.readInt(8)), this.localHeaderOffset === s.MAX_VALUE_32BITS && (this.localHeaderOffset = p.readInt(8)), this.diskNumberStart === s.MAX_VALUE_32BITS && (this.diskNumberStart = p.readInt(4));
            }
          },
          readExtraFields: function(p) {
            var v, y, w, S = p.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); p.index + 4 < S; ) v = p.readInt(2), y = p.readInt(2), w = p.readData(y), this.extraFields[v] = {
              id: v,
              length: y,
              value: w
            };
            p.setIndex(S);
          },
          handleUTF8: function() {
            var p = m.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = u.utf8decode(this.fileName), this.fileCommentStr = u.utf8decode(this.fileComment);
            else {
              var v = this.findExtraFieldUnicodePath();
              if (v !== null) this.fileNameStr = v;
              else {
                var y = s.transformTo(p, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(y);
              }
              var w = this.findExtraFieldUnicodeComment();
              if (w !== null) this.fileCommentStr = w;
              else {
                var S = s.transformTo(p, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(S);
              }
            }
          },
          findExtraFieldUnicodePath: function() {
            var p = this.extraFields[28789];
            if (p) {
              var v = i(p.value);
              return v.readInt(1) !== 1 || l(this.fileName) !== v.readInt(4) ? null : u.utf8decode(v.readData(p.length - 5));
            }
            return null;
          },
          findExtraFieldUnicodeComment: function() {
            var p = this.extraFields[25461];
            if (p) {
              var v = i(p.value);
              return v.readInt(1) !== 1 || l(this.fileComment) !== v.readInt(4) ? null : u.utf8decode(v.readData(p.length - 5));
            }
            return null;
          }
        }, n.exports = d;
      }, {
        "./compressedObject": 2,
        "./compressions": 3,
        "./crc32": 4,
        "./reader/readerFor": 22,
        "./support": 30,
        "./utf8": 31,
        "./utils": 32
      }],
      35: [function(r, n, a) {
        "use strict";
        function i(v, y, w) {
          this.name = v, this.dir = w.dir, this.date = w.date, this.comment = w.comment, this.unixPermissions = w.unixPermissions, this.dosPermissions = w.dosPermissions, this._data = y, this._dataBinary = w.binary, this.options = {
            compression: w.compression,
            compressionOptions: w.compressionOptions
          };
        }
        var s = r("./stream/StreamHelper"), o = r("./stream/DataWorker"), l = r("./utf8"), u = r("./compressedObject"), h = r("./stream/GenericWorker");
        i.prototype = {
          internalStream: function(v) {
            var y = null, w = "string";
            try {
              if (!v) throw new Error("No output type specified.");
              var S = (w = v.toLowerCase()) === "string" || w === "text";
              w !== "binarystring" && w !== "text" || (w = "string"), y = this._decompressWorker();
              var T = !this._dataBinary;
              T && !S && (y = y.pipe(new l.Utf8EncodeWorker())), !T && S && (y = y.pipe(new l.Utf8DecodeWorker()));
            } catch (C) {
              (y = new h("error")).error(C);
            }
            return new s(y, w, "");
          },
          async: function(v, y) {
            return this.internalStream(v).accumulate(y);
          },
          nodeStream: function(v, y) {
            return this.internalStream(v || "nodebuffer").toNodejsStream(y);
          },
          _compressWorker: function(v, y) {
            if (this._data instanceof u && this._data.compression.magic === v.magic) return this._data.getCompressedWorker();
            var w = this._decompressWorker();
            return this._dataBinary || (w = w.pipe(new l.Utf8EncodeWorker())), u.createWorkerFrom(w, v, y);
          },
          _decompressWorker: function() {
            return this._data instanceof u ? this._data.getContentWorker() : this._data instanceof h ? this._data : new o(this._data);
          }
        };
        for (var m = [
          "asText",
          "asBinary",
          "asNodeBuffer",
          "asUint8Array",
          "asArrayBuffer"
        ], d = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, p = 0; p < m.length; p++) i.prototype[m[p]] = d;
        n.exports = i;
      }, {
        "./compressedObject": 2,
        "./stream/DataWorker": 27,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31
      }],
      36: [function(r, n, a) {
        (function(i) {
          "use strict";
          var s, o, l = i.MutationObserver || i.WebKitMutationObserver;
          if (l) {
            var u = 0, h = new l(v), m = i.document.createTextNode("");
            h.observe(m, { characterData: !0 }), s = function() {
              m.data = u = ++u % 2;
            };
          } else if (i.setImmediate || i.MessageChannel === void 0) s = "document" in i && "onreadystatechange" in i.document.createElement("script") ? function() {
            var y = i.document.createElement("script");
            y.onreadystatechange = function() {
              v(), y.onreadystatechange = null, y.parentNode.removeChild(y), y = null;
            }, i.document.documentElement.appendChild(y);
          } : function() {
            setTimeout(v, 0);
          };
          else {
            var d = new i.MessageChannel();
            d.port1.onmessage = v, s = function() {
              d.port2.postMessage(0);
            };
          }
          var p = [];
          function v() {
            var y, w;
            o = !0;
            for (var S = p.length; S; ) {
              for (w = p, p = [], y = -1; ++y < S; ) w[y]();
              S = p.length;
            }
            o = !1;
          }
          n.exports = function(y) {
            p.push(y) !== 1 || o || s();
          };
        }).call(this, typeof We < "u" ? We : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}],
      37: [function(r, n, a) {
        "use strict";
        var i = r("immediate");
        function s() {
        }
        var o = {}, l = ["REJECTED"], u = ["FULFILLED"], h = ["PENDING"];
        function m(S) {
          if (typeof S != "function") throw new TypeError("resolver must be a function");
          this.state = h, this.queue = [], this.outcome = void 0, S !== s && y(this, S);
        }
        function d(S, T, C) {
          this.promise = S, typeof T == "function" && (this.onFulfilled = T, this.callFulfilled = this.otherCallFulfilled), typeof C == "function" && (this.onRejected = C, this.callRejected = this.otherCallRejected);
        }
        function p(S, T, C) {
          i(function() {
            var I;
            try {
              I = T(C);
            } catch (b) {
              return o.reject(S, b);
            }
            I === S ? o.reject(S, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : o.resolve(S, I);
          });
        }
        function v(S) {
          var T = S && S.then;
          if (S && (typeof S == "object" || typeof S == "function") && typeof T == "function") return function() {
            T.apply(S, arguments);
          };
        }
        function y(S, T) {
          var C = !1;
          function I(R) {
            C || (C = !0, o.reject(S, R));
          }
          function b(R) {
            C || (C = !0, o.resolve(S, R));
          }
          var g = w(function() {
            T(b, I);
          });
          g.status === "error" && I(g.value);
        }
        function w(S, T) {
          var C = {};
          try {
            C.value = S(T), C.status = "success";
          } catch (I) {
            C.status = "error", C.value = I;
          }
          return C;
        }
        (n.exports = m).prototype.finally = function(S) {
          if (typeof S != "function") return this;
          var T = this.constructor;
          return this.then(function(C) {
            return T.resolve(S()).then(function() {
              return C;
            });
          }, function(C) {
            return T.resolve(S()).then(function() {
              throw C;
            });
          });
        }, m.prototype.catch = function(S) {
          return this.then(null, S);
        }, m.prototype.then = function(S, T) {
          if (typeof S != "function" && this.state === u || typeof T != "function" && this.state === l) return this;
          var C = new this.constructor(s);
          return this.state !== h ? p(C, this.state === u ? S : T, this.outcome) : this.queue.push(new d(C, S, T)), C;
        }, d.prototype.callFulfilled = function(S) {
          o.resolve(this.promise, S);
        }, d.prototype.otherCallFulfilled = function(S) {
          p(this.promise, this.onFulfilled, S);
        }, d.prototype.callRejected = function(S) {
          o.reject(this.promise, S);
        }, d.prototype.otherCallRejected = function(S) {
          p(this.promise, this.onRejected, S);
        }, o.resolve = function(S, T) {
          var C = w(v, T);
          if (C.status === "error") return o.reject(S, C.value);
          var I = C.value;
          if (I) y(S, I);
          else {
            S.state = u, S.outcome = T;
            for (var b = -1, g = S.queue.length; ++b < g; ) S.queue[b].callFulfilled(T);
          }
          return S;
        }, o.reject = function(S, T) {
          S.state = l, S.outcome = T;
          for (var C = -1, I = S.queue.length; ++C < I; ) S.queue[C].callRejected(T);
          return S;
        }, m.resolve = function(S) {
          return S instanceof this ? S : o.resolve(new this(s), S);
        }, m.reject = function(S) {
          var T = new this(s);
          return o.reject(T, S);
        }, m.all = function(S) {
          var T = this;
          if (Object.prototype.toString.call(S) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var C = S.length, I = !1;
          if (!C) return this.resolve([]);
          for (var b = new Array(C), g = 0, R = -1, D = new this(s); ++R < C; ) k(S[R], R);
          return D;
          function k(j, Q) {
            T.resolve(j).then(function(L) {
              b[Q] = L, ++g !== C || I || (I = !0, o.resolve(D, b));
            }, function(L) {
              I || (I = !0, o.reject(D, L));
            });
          }
        }, m.race = function(S) {
          var T = this;
          if (Object.prototype.toString.call(S) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var C = S.length, I = !1;
          if (!C) return this.resolve([]);
          for (var b = -1, g = new this(s); ++b < C; ) R = S[b], T.resolve(R).then(function(D) {
            I || (I = !0, o.resolve(g, D));
          }, function(D) {
            I || (I = !0, o.reject(g, D));
          });
          var R;
          return g;
        };
      }, { immediate: 36 }],
      38: [function(r, n, a) {
        "use strict";
        var i = {};
        (0, r("./lib/utils/common").assign)(i, r("./lib/deflate"), r("./lib/inflate"), r("./lib/zlib/constants")), n.exports = i;
      }, {
        "./lib/deflate": 39,
        "./lib/inflate": 40,
        "./lib/utils/common": 41,
        "./lib/zlib/constants": 44
      }],
      39: [function(r, n, a) {
        "use strict";
        var i = r("./zlib/deflate"), s = r("./utils/common"), o = r("./utils/strings"), l = r("./zlib/messages"), u = r("./zlib/zstream"), h = Object.prototype.toString, m = 0, d = -1, p = 0, v = 8;
        function y(S) {
          if (!(this instanceof y)) return new y(S);
          this.options = s.assign({
            level: d,
            method: v,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: p,
            to: ""
          }, S || {});
          var T = this.options;
          T.raw && 0 < T.windowBits ? T.windowBits = -T.windowBits : T.gzip && 0 < T.windowBits && T.windowBits < 16 && (T.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new u(), this.strm.avail_out = 0;
          var C = i.deflateInit2(this.strm, T.level, T.method, T.windowBits, T.memLevel, T.strategy);
          if (C !== m) throw new Error(l[C]);
          if (T.header && i.deflateSetHeader(this.strm, T.header), T.dictionary) {
            var I;
            if (I = typeof T.dictionary == "string" ? o.string2buf(T.dictionary) : h.call(T.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(T.dictionary) : T.dictionary, (C = i.deflateSetDictionary(this.strm, I)) !== m) throw new Error(l[C]);
            this._dict_set = !0;
          }
        }
        function w(S, T) {
          var C = new y(T);
          if (C.push(S, !0), C.err) throw C.msg || l[C.err];
          return C.result;
        }
        y.prototype.push = function(S, T) {
          var C, I, b = this.strm, g = this.options.chunkSize;
          if (this.ended) return !1;
          I = T === ~~T ? T : T === !0 ? 4 : 0, typeof S == "string" ? b.input = o.string2buf(S) : h.call(S) === "[object ArrayBuffer]" ? b.input = new Uint8Array(S) : b.input = S, b.next_in = 0, b.avail_in = b.input.length;
          do {
            if (b.avail_out === 0 && (b.output = new s.Buf8(g), b.next_out = 0, b.avail_out = g), (C = i.deflate(b, I)) !== 1 && C !== m) return this.onEnd(C), !(this.ended = !0);
            b.avail_out !== 0 && (b.avail_in !== 0 || I !== 4 && I !== 2) || (this.options.to === "string" ? this.onData(o.buf2binstring(s.shrinkBuf(b.output, b.next_out))) : this.onData(s.shrinkBuf(b.output, b.next_out)));
          } while ((0 < b.avail_in || b.avail_out === 0) && C !== 1);
          return I === 4 ? (C = i.deflateEnd(this.strm), this.onEnd(C), this.ended = !0, C === m) : I !== 2 || (this.onEnd(m), !(b.avail_out = 0));
        }, y.prototype.onData = function(S) {
          this.chunks.push(S);
        }, y.prototype.onEnd = function(S) {
          S === m && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = s.flattenChunks(this.chunks)), this.chunks = [], this.err = S, this.msg = this.strm.msg;
        }, a.Deflate = y, a.deflate = w, a.deflateRaw = function(S, T) {
          return (T = T || {}).raw = !0, w(S, T);
        }, a.gzip = function(S, T) {
          return (T = T || {}).gzip = !0, w(S, T);
        };
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/deflate": 46,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      40: [function(r, n, a) {
        "use strict";
        var i = r("./zlib/inflate"), s = r("./utils/common"), o = r("./utils/strings"), l = r("./zlib/constants"), u = r("./zlib/messages"), h = r("./zlib/zstream"), m = r("./zlib/gzheader"), d = Object.prototype.toString;
        function p(y) {
          if (!(this instanceof p)) return new p(y);
          this.options = s.assign({
            chunkSize: 16384,
            windowBits: 0,
            to: ""
          }, y || {});
          var w = this.options;
          w.raw && 0 <= w.windowBits && w.windowBits < 16 && (w.windowBits = -w.windowBits, w.windowBits === 0 && (w.windowBits = -15)), !(0 <= w.windowBits && w.windowBits < 16) || y && y.windowBits || (w.windowBits += 32), 15 < w.windowBits && w.windowBits < 48 && (15 & w.windowBits) == 0 && (w.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new h(), this.strm.avail_out = 0;
          var S = i.inflateInit2(this.strm, w.windowBits);
          if (S !== l.Z_OK) throw new Error(u[S]);
          this.header = new m(), i.inflateGetHeader(this.strm, this.header);
        }
        function v(y, w) {
          var S = new p(w);
          if (S.push(y, !0), S.err) throw S.msg || u[S.err];
          return S.result;
        }
        p.prototype.push = function(y, w) {
          var S, T, C, I, b, g, R = this.strm, D = this.options.chunkSize, k = this.options.dictionary, j = !1;
          if (this.ended) return !1;
          T = w === ~~w ? w : w === !0 ? l.Z_FINISH : l.Z_NO_FLUSH, typeof y == "string" ? R.input = o.binstring2buf(y) : d.call(y) === "[object ArrayBuffer]" ? R.input = new Uint8Array(y) : R.input = y, R.next_in = 0, R.avail_in = R.input.length;
          do {
            if (R.avail_out === 0 && (R.output = new s.Buf8(D), R.next_out = 0, R.avail_out = D), (S = i.inflate(R, l.Z_NO_FLUSH)) === l.Z_NEED_DICT && k && (g = typeof k == "string" ? o.string2buf(k) : d.call(k) === "[object ArrayBuffer]" ? new Uint8Array(k) : k, S = i.inflateSetDictionary(this.strm, g)), S === l.Z_BUF_ERROR && j === !0 && (S = l.Z_OK, j = !1), S !== l.Z_STREAM_END && S !== l.Z_OK) return this.onEnd(S), !(this.ended = !0);
            R.next_out && (R.avail_out !== 0 && S !== l.Z_STREAM_END && (R.avail_in !== 0 || T !== l.Z_FINISH && T !== l.Z_SYNC_FLUSH) || (this.options.to === "string" ? (C = o.utf8border(R.output, R.next_out), I = R.next_out - C, b = o.buf2string(R.output, C), R.next_out = I, R.avail_out = D - I, I && s.arraySet(R.output, R.output, C, I, 0), this.onData(b)) : this.onData(s.shrinkBuf(R.output, R.next_out)))), R.avail_in === 0 && R.avail_out === 0 && (j = !0);
          } while ((0 < R.avail_in || R.avail_out === 0) && S !== l.Z_STREAM_END);
          return S === l.Z_STREAM_END && (T = l.Z_FINISH), T === l.Z_FINISH ? (S = i.inflateEnd(this.strm), this.onEnd(S), this.ended = !0, S === l.Z_OK) : T !== l.Z_SYNC_FLUSH || (this.onEnd(l.Z_OK), !(R.avail_out = 0));
        }, p.prototype.onData = function(y) {
          this.chunks.push(y);
        }, p.prototype.onEnd = function(y) {
          y === l.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = s.flattenChunks(this.chunks)), this.chunks = [], this.err = y, this.msg = this.strm.msg;
        }, a.Inflate = p, a.inflate = v, a.inflateRaw = function(y, w) {
          return (w = w || {}).raw = !0, v(y, w);
        }, a.ungzip = v;
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/constants": 44,
        "./zlib/gzheader": 47,
        "./zlib/inflate": 49,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      41: [function(r, n, a) {
        "use strict";
        var i = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
        a.assign = function(l) {
          for (var u = Array.prototype.slice.call(arguments, 1); u.length; ) {
            var h = u.shift();
            if (h) {
              if (typeof h != "object") throw new TypeError(h + "must be non-object");
              for (var m in h) h.hasOwnProperty(m) && (l[m] = h[m]);
            }
          }
          return l;
        }, a.shrinkBuf = function(l, u) {
          return l.length === u ? l : l.subarray ? l.subarray(0, u) : (l.length = u, l);
        };
        var s = {
          arraySet: function(l, u, h, m, d) {
            if (u.subarray && l.subarray) l.set(u.subarray(h, h + m), d);
            else for (var p = 0; p < m; p++) l[d + p] = u[h + p];
          },
          flattenChunks: function(l) {
            var u, h, m, d, p, v;
            for (u = m = 0, h = l.length; u < h; u++) m += l[u].length;
            for (v = new Uint8Array(m), u = d = 0, h = l.length; u < h; u++) p = l[u], v.set(p, d), d += p.length;
            return v;
          }
        }, o = {
          arraySet: function(l, u, h, m, d) {
            for (var p = 0; p < m; p++) l[d + p] = u[h + p];
          },
          flattenChunks: function(l) {
            return [].concat.apply([], l);
          }
        };
        a.setTyped = function(l) {
          l ? (a.Buf8 = Uint8Array, a.Buf16 = Uint16Array, a.Buf32 = Int32Array, a.assign(a, s)) : (a.Buf8 = Array, a.Buf16 = Array, a.Buf32 = Array, a.assign(a, o));
        }, a.setTyped(i);
      }, {}],
      42: [function(r, n, a) {
        "use strict";
        var i = r("./common"), s = !0, o = !0;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch {
          s = !1;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch {
          o = !1;
        }
        for (var l = new i.Buf8(256), u = 0; u < 256; u++) l[u] = 252 <= u ? 6 : 248 <= u ? 5 : 240 <= u ? 4 : 224 <= u ? 3 : 192 <= u ? 2 : 1;
        function h(m, d) {
          if (d < 65537 && (m.subarray && o || !m.subarray && s)) return String.fromCharCode.apply(null, i.shrinkBuf(m, d));
          for (var p = "", v = 0; v < d; v++) p += String.fromCharCode(m[v]);
          return p;
        }
        l[254] = l[254] = 1, a.string2buf = function(m) {
          var d, p, v, y, w, S = m.length, T = 0;
          for (y = 0; y < S; y++) (64512 & (p = m.charCodeAt(y))) == 55296 && y + 1 < S && (64512 & (v = m.charCodeAt(y + 1))) == 56320 && (p = 65536 + (p - 55296 << 10) + (v - 56320), y++), T += p < 128 ? 1 : p < 2048 ? 2 : p < 65536 ? 3 : 4;
          for (d = new i.Buf8(T), y = w = 0; w < T; y++) (64512 & (p = m.charCodeAt(y))) == 55296 && y + 1 < S && (64512 & (v = m.charCodeAt(y + 1))) == 56320 && (p = 65536 + (p - 55296 << 10) + (v - 56320), y++), p < 128 ? d[w++] = p : (p < 2048 ? d[w++] = 192 | p >>> 6 : (p < 65536 ? d[w++] = 224 | p >>> 12 : (d[w++] = 240 | p >>> 18, d[w++] = 128 | p >>> 12 & 63), d[w++] = 128 | p >>> 6 & 63), d[w++] = 128 | 63 & p);
          return d;
        }, a.buf2binstring = function(m) {
          return h(m, m.length);
        }, a.binstring2buf = function(m) {
          for (var d = new i.Buf8(m.length), p = 0, v = d.length; p < v; p++) d[p] = m.charCodeAt(p);
          return d;
        }, a.buf2string = function(m, d) {
          var p, v, y, w, S = d || m.length, T = new Array(2 * S);
          for (p = v = 0; p < S; ) if ((y = m[p++]) < 128) T[v++] = y;
          else if (4 < (w = l[y])) T[v++] = 65533, p += w - 1;
          else {
            for (y &= w === 2 ? 31 : w === 3 ? 15 : 7; 1 < w && p < S; ) y = y << 6 | 63 & m[p++], w--;
            1 < w ? T[v++] = 65533 : y < 65536 ? T[v++] = y : (y -= 65536, T[v++] = 55296 | y >> 10 & 1023, T[v++] = 56320 | 1023 & y);
          }
          return h(T, v);
        }, a.utf8border = function(m, d) {
          var p;
          for ((d = d || m.length) > m.length && (d = m.length), p = d - 1; 0 <= p && (192 & m[p]) == 128; ) p--;
          return p < 0 || p === 0 ? d : p + l[m[p]] > d ? p : d;
        };
      }, { "./common": 41 }],
      43: [function(r, n, a) {
        "use strict";
        n.exports = function(i, s, o, l) {
          for (var u = 65535 & i | 0, h = i >>> 16 & 65535 | 0, m = 0; o !== 0; ) {
            for (o -= m = 2e3 < o ? 2e3 : o; h = h + (u = u + s[l++] | 0) | 0, --m; ) ;
            u %= 65521, h %= 65521;
          }
          return u | h << 16 | 0;
        };
      }, {}],
      44: [function(r, n, a) {
        "use strict";
        n.exports = {
          Z_NO_FLUSH: 0,
          Z_PARTIAL_FLUSH: 1,
          Z_SYNC_FLUSH: 2,
          Z_FULL_FLUSH: 3,
          Z_FINISH: 4,
          Z_BLOCK: 5,
          Z_TREES: 6,
          Z_OK: 0,
          Z_STREAM_END: 1,
          Z_NEED_DICT: 2,
          Z_ERRNO: -1,
          Z_STREAM_ERROR: -2,
          Z_DATA_ERROR: -3,
          Z_BUF_ERROR: -5,
          Z_NO_COMPRESSION: 0,
          Z_BEST_SPEED: 1,
          Z_BEST_COMPRESSION: 9,
          Z_DEFAULT_COMPRESSION: -1,
          Z_FILTERED: 1,
          Z_HUFFMAN_ONLY: 2,
          Z_RLE: 3,
          Z_FIXED: 4,
          Z_DEFAULT_STRATEGY: 0,
          Z_BINARY: 0,
          Z_TEXT: 1,
          Z_UNKNOWN: 2,
          Z_DEFLATED: 8
        };
      }, {}],
      45: [function(r, n, a) {
        "use strict";
        var i = (function() {
          for (var s, o = [], l = 0; l < 256; l++) {
            s = l;
            for (var u = 0; u < 8; u++) s = 1 & s ? 3988292384 ^ s >>> 1 : s >>> 1;
            o[l] = s;
          }
          return o;
        })();
        n.exports = function(s, o, l, u) {
          var h = i, m = u + l;
          s ^= -1;
          for (var d = u; d < m; d++) s = s >>> 8 ^ h[255 & (s ^ o[d])];
          return -1 ^ s;
        };
      }, {}],
      46: [function(r, n, a) {
        "use strict";
        var i, s = r("../utils/common"), o = r("./trees"), l = r("./adler32"), u = r("./crc32"), h = r("./messages"), m = 0, d = 4, p = 0, v = -2, y = -1, w = 4, S = 2, T = 8, C = 9, I = 286, b = 30, g = 19, R = 2 * I + 1, D = 15, k = 3, j = 258, Q = j + k + 1, L = 42, W = 113, A = 1, z = 2, Z = 3, q = 4;
        function ie(x, $) {
          return x.msg = h[$], $;
        }
        function X(x) {
          return (x << 1) - (4 < x ? 9 : 0);
        }
        function ee(x) {
          for (var $ = x.length; 0 <= --$; ) x[$] = 0;
        }
        function V(x) {
          var $ = x.state, N = $.pending;
          N > x.avail_out && (N = x.avail_out), N !== 0 && (s.arraySet(x.output, $.pending_buf, $.pending_out, N, x.next_out), x.next_out += N, $.pending_out += N, x.total_out += N, x.avail_out -= N, $.pending -= N, $.pending === 0 && ($.pending_out = 0));
        }
        function F(x, $) {
          o._tr_flush_block(x, 0 <= x.block_start ? x.block_start : -1, x.strstart - x.block_start, $), x.block_start = x.strstart, V(x.strm);
        }
        function Y(x, $) {
          x.pending_buf[x.pending++] = $;
        }
        function J(x, $) {
          x.pending_buf[x.pending++] = $ >>> 8 & 255, x.pending_buf[x.pending++] = 255 & $;
        }
        function re(x, $) {
          var N, c, f = x.max_chain_length, _ = x.strstart, B = x.prev_length, K = x.nice_match, H = x.strstart > x.w_size - Q ? x.strstart - (x.w_size - Q) : 0, se = x.window, ue = x.w_mask, le = x.prev, pe = x.strstart + j, be = se[_ + B - 1], Se = se[_ + B];
          x.prev_length >= x.good_match && (f >>= 2), K > x.lookahead && (K = x.lookahead);
          do
            if (se[(N = $) + B] === Se && se[N + B - 1] === be && se[N] === se[_] && se[++N] === se[_ + 1]) {
              _ += 2, N++;
              do
                ;
              while (se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && se[++_] === se[++N] && _ < pe);
              if (c = j - (pe - _), _ = pe - j, B < c) {
                if (x.match_start = $, K <= (B = c)) break;
                be = se[_ + B - 1], Se = se[_ + B];
              }
            }
          while (($ = le[$ & ue]) > H && --f != 0);
          return B <= x.lookahead ? B : x.lookahead;
        }
        function ve(x) {
          var $, N, c, f, _, B, K, H, se, ue, le = x.w_size;
          do {
            if (f = x.window_size - x.lookahead - x.strstart, x.strstart >= le + (le - Q)) {
              for (s.arraySet(x.window, x.window, le, le, 0), x.match_start -= le, x.strstart -= le, x.block_start -= le, $ = N = x.hash_size; c = x.head[--$], x.head[$] = le <= c ? c - le : 0, --N; ) ;
              for ($ = N = le; c = x.prev[--$], x.prev[$] = le <= c ? c - le : 0, --N; ) ;
              f += le;
            }
            if (x.strm.avail_in === 0) break;
            if (B = x.strm, K = x.window, H = x.strstart + x.lookahead, se = f, ue = void 0, ue = B.avail_in, se < ue && (ue = se), N = ue === 0 ? 0 : (B.avail_in -= ue, s.arraySet(K, B.input, B.next_in, ue, H), B.state.wrap === 1 ? B.adler = l(B.adler, K, ue, H) : B.state.wrap === 2 && (B.adler = u(B.adler, K, ue, H)), B.next_in += ue, B.total_in += ue, ue), x.lookahead += N, x.lookahead + x.insert >= k) for (_ = x.strstart - x.insert, x.ins_h = x.window[_], x.ins_h = (x.ins_h << x.hash_shift ^ x.window[_ + 1]) & x.hash_mask; x.insert && (x.ins_h = (x.ins_h << x.hash_shift ^ x.window[_ + k - 1]) & x.hash_mask, x.prev[_ & x.w_mask] = x.head[x.ins_h], x.head[x.ins_h] = _, _++, x.insert--, !(x.lookahead + x.insert < k)); ) ;
          } while (x.lookahead < Q && x.strm.avail_in !== 0);
        }
        function O(x, $) {
          for (var N, c; ; ) {
            if (x.lookahead < Q) {
              if (ve(x), x.lookahead < Q && $ === m) return A;
              if (x.lookahead === 0) break;
            }
            if (N = 0, x.lookahead >= k && (x.ins_h = (x.ins_h << x.hash_shift ^ x.window[x.strstart + k - 1]) & x.hash_mask, N = x.prev[x.strstart & x.w_mask] = x.head[x.ins_h], x.head[x.ins_h] = x.strstart), N !== 0 && x.strstart - N <= x.w_size - Q && (x.match_length = re(x, N)), x.match_length >= k) if (c = o._tr_tally(x, x.strstart - x.match_start, x.match_length - k), x.lookahead -= x.match_length, x.match_length <= x.max_lazy_match && x.lookahead >= k) {
              for (x.match_length--; x.strstart++, x.ins_h = (x.ins_h << x.hash_shift ^ x.window[x.strstart + k - 1]) & x.hash_mask, N = x.prev[x.strstart & x.w_mask] = x.head[x.ins_h], x.head[x.ins_h] = x.strstart, --x.match_length != 0; ) ;
              x.strstart++;
            } else x.strstart += x.match_length, x.match_length = 0, x.ins_h = x.window[x.strstart], x.ins_h = (x.ins_h << x.hash_shift ^ x.window[x.strstart + 1]) & x.hash_mask;
            else c = o._tr_tally(x, 0, x.window[x.strstart]), x.lookahead--, x.strstart++;
            if (c && (F(x, !1), x.strm.avail_out === 0)) return A;
          }
          return x.insert = x.strstart < k - 1 ? x.strstart : k - 1, $ === d ? (F(x, !0), x.strm.avail_out === 0 ? Z : q) : x.last_lit && (F(x, !1), x.strm.avail_out === 0) ? A : z;
        }
        function E(x, $) {
          for (var N, c, f; ; ) {
            if (x.lookahead < Q) {
              if (ve(x), x.lookahead < Q && $ === m) return A;
              if (x.lookahead === 0) break;
            }
            if (N = 0, x.lookahead >= k && (x.ins_h = (x.ins_h << x.hash_shift ^ x.window[x.strstart + k - 1]) & x.hash_mask, N = x.prev[x.strstart & x.w_mask] = x.head[x.ins_h], x.head[x.ins_h] = x.strstart), x.prev_length = x.match_length, x.prev_match = x.match_start, x.match_length = k - 1, N !== 0 && x.prev_length < x.max_lazy_match && x.strstart - N <= x.w_size - Q && (x.match_length = re(x, N), x.match_length <= 5 && (x.strategy === 1 || x.match_length === k && 4096 < x.strstart - x.match_start) && (x.match_length = k - 1)), x.prev_length >= k && x.match_length <= x.prev_length) {
              for (f = x.strstart + x.lookahead - k, c = o._tr_tally(x, x.strstart - 1 - x.prev_match, x.prev_length - k), x.lookahead -= x.prev_length - 1, x.prev_length -= 2; ++x.strstart <= f && (x.ins_h = (x.ins_h << x.hash_shift ^ x.window[x.strstart + k - 1]) & x.hash_mask, N = x.prev[x.strstart & x.w_mask] = x.head[x.ins_h], x.head[x.ins_h] = x.strstart), --x.prev_length != 0; ) ;
              if (x.match_available = 0, x.match_length = k - 1, x.strstart++, c && (F(x, !1), x.strm.avail_out === 0)) return A;
            } else if (x.match_available) {
              if ((c = o._tr_tally(x, 0, x.window[x.strstart - 1])) && F(x, !1), x.strstart++, x.lookahead--, x.strm.avail_out === 0) return A;
            } else x.match_available = 1, x.strstart++, x.lookahead--;
          }
          return x.match_available && (c = o._tr_tally(x, 0, x.window[x.strstart - 1]), x.match_available = 0), x.insert = x.strstart < k - 1 ? x.strstart : k - 1, $ === d ? (F(x, !0), x.strm.avail_out === 0 ? Z : q) : x.last_lit && (F(x, !1), x.strm.avail_out === 0) ? A : z;
        }
        function G(x, $, N, c, f) {
          this.good_length = x, this.max_lazy = $, this.nice_length = N, this.max_chain = c, this.func = f;
        }
        function M() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = T, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new s.Buf16(2 * R), this.dyn_dtree = new s.Buf16(2 * (2 * b + 1)), this.bl_tree = new s.Buf16(2 * (2 * g + 1)), ee(this.dyn_ltree), ee(this.dyn_dtree), ee(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new s.Buf16(D + 1), this.heap = new s.Buf16(2 * I + 1), ee(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new s.Buf16(2 * I + 1), ee(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function ae(x) {
          var $;
          return x && x.state ? (x.total_in = x.total_out = 0, x.data_type = S, ($ = x.state).pending = 0, $.pending_out = 0, $.wrap < 0 && ($.wrap = -$.wrap), $.status = $.wrap ? L : W, x.adler = $.wrap === 2 ? 0 : 1, $.last_flush = m, o._tr_init($), p) : ie(x, v);
        }
        function P(x) {
          var $ = ae(x);
          return $ === p && (function(N) {
            N.window_size = 2 * N.w_size, ee(N.head), N.max_lazy_match = i[N.level].max_lazy, N.good_match = i[N.level].good_length, N.nice_match = i[N.level].nice_length, N.max_chain_length = i[N.level].max_chain, N.strstart = 0, N.block_start = 0, N.lookahead = 0, N.insert = 0, N.match_length = N.prev_length = k - 1, N.match_available = 0, N.ins_h = 0;
          })(x.state), $;
        }
        function U(x, $, N, c, f, _) {
          if (!x) return v;
          var B = 1;
          if ($ === y && ($ = 6), c < 0 ? (B = 0, c = -c) : 15 < c && (B = 2, c -= 16), f < 1 || C < f || N !== T || c < 8 || 15 < c || $ < 0 || 9 < $ || _ < 0 || w < _) return ie(x, v);
          c === 8 && (c = 9);
          var K = new M();
          return (x.state = K).strm = x, K.wrap = B, K.gzhead = null, K.w_bits = c, K.w_size = 1 << K.w_bits, K.w_mask = K.w_size - 1, K.hash_bits = f + 7, K.hash_size = 1 << K.hash_bits, K.hash_mask = K.hash_size - 1, K.hash_shift = ~~((K.hash_bits + k - 1) / k), K.window = new s.Buf8(2 * K.w_size), K.head = new s.Buf16(K.hash_size), K.prev = new s.Buf16(K.w_size), K.lit_bufsize = 1 << f + 6, K.pending_buf_size = 4 * K.lit_bufsize, K.pending_buf = new s.Buf8(K.pending_buf_size), K.d_buf = 1 * K.lit_bufsize, K.l_buf = 3 * K.lit_bufsize, K.level = $, K.strategy = _, K.method = N, P(x);
        }
        i = [
          new G(0, 0, 0, 0, function(x, $) {
            var N = 65535;
            for (N > x.pending_buf_size - 5 && (N = x.pending_buf_size - 5); ; ) {
              if (x.lookahead <= 1) {
                if (ve(x), x.lookahead === 0 && $ === m) return A;
                if (x.lookahead === 0) break;
              }
              x.strstart += x.lookahead, x.lookahead = 0;
              var c = x.block_start + N;
              if ((x.strstart === 0 || x.strstart >= c) && (x.lookahead = x.strstart - c, x.strstart = c, F(x, !1), x.strm.avail_out === 0) || x.strstart - x.block_start >= x.w_size - Q && (F(x, !1), x.strm.avail_out === 0)) return A;
            }
            return x.insert = 0, $ === d ? (F(x, !0), x.strm.avail_out === 0 ? Z : q) : (x.strstart > x.block_start && (F(x, !1), x.strm.avail_out), A);
          }),
          new G(4, 4, 8, 4, O),
          new G(4, 5, 16, 8, O),
          new G(4, 6, 32, 32, O),
          new G(4, 4, 16, 16, E),
          new G(8, 16, 32, 32, E),
          new G(8, 16, 128, 128, E),
          new G(8, 32, 128, 256, E),
          new G(32, 128, 258, 1024, E),
          new G(32, 258, 258, 4096, E)
        ], a.deflateInit = function(x, $) {
          return U(x, $, T, 15, 8, 0);
        }, a.deflateInit2 = U, a.deflateReset = P, a.deflateResetKeep = ae, a.deflateSetHeader = function(x, $) {
          return x && x.state ? x.state.wrap !== 2 ? v : (x.state.gzhead = $, p) : v;
        }, a.deflate = function(x, $) {
          var N, c, f, _;
          if (!x || !x.state || 5 < $ || $ < 0) return x ? ie(x, v) : v;
          if (c = x.state, !x.output || !x.input && x.avail_in !== 0 || c.status === 666 && $ !== d) return ie(x, x.avail_out === 0 ? -5 : v);
          if (c.strm = x, N = c.last_flush, c.last_flush = $, c.status === L) if (c.wrap === 2) x.adler = 0, Y(c, 31), Y(c, 139), Y(c, 8), c.gzhead ? (Y(c, (c.gzhead.text ? 1 : 0) + (c.gzhead.hcrc ? 2 : 0) + (c.gzhead.extra ? 4 : 0) + (c.gzhead.name ? 8 : 0) + (c.gzhead.comment ? 16 : 0)), Y(c, 255 & c.gzhead.time), Y(c, c.gzhead.time >> 8 & 255), Y(c, c.gzhead.time >> 16 & 255), Y(c, c.gzhead.time >> 24 & 255), Y(c, c.level === 9 ? 2 : 2 <= c.strategy || c.level < 2 ? 4 : 0), Y(c, 255 & c.gzhead.os), c.gzhead.extra && c.gzhead.extra.length && (Y(c, 255 & c.gzhead.extra.length), Y(c, c.gzhead.extra.length >> 8 & 255)), c.gzhead.hcrc && (x.adler = u(x.adler, c.pending_buf, c.pending, 0)), c.gzindex = 0, c.status = 69) : (Y(c, 0), Y(c, 0), Y(c, 0), Y(c, 0), Y(c, 0), Y(c, c.level === 9 ? 2 : 2 <= c.strategy || c.level < 2 ? 4 : 0), Y(c, 3), c.status = W);
          else {
            var B = T + (c.w_bits - 8 << 4) << 8;
            B |= (2 <= c.strategy || c.level < 2 ? 0 : c.level < 6 ? 1 : c.level === 6 ? 2 : 3) << 6, c.strstart !== 0 && (B |= 32), B += 31 - B % 31, c.status = W, J(c, B), c.strstart !== 0 && (J(c, x.adler >>> 16), J(c, 65535 & x.adler)), x.adler = 1;
          }
          if (c.status === 69) if (c.gzhead.extra) {
            for (f = c.pending; c.gzindex < (65535 & c.gzhead.extra.length) && (c.pending !== c.pending_buf_size || (c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), V(x), f = c.pending, c.pending !== c.pending_buf_size)); ) Y(c, 255 & c.gzhead.extra[c.gzindex]), c.gzindex++;
            c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), c.gzindex === c.gzhead.extra.length && (c.gzindex = 0, c.status = 73);
          } else c.status = 73;
          if (c.status === 73) if (c.gzhead.name) {
            f = c.pending;
            do {
              if (c.pending === c.pending_buf_size && (c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), V(x), f = c.pending, c.pending === c.pending_buf_size)) {
                _ = 1;
                break;
              }
              _ = c.gzindex < c.gzhead.name.length ? 255 & c.gzhead.name.charCodeAt(c.gzindex++) : 0, Y(c, _);
            } while (_ !== 0);
            c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), _ === 0 && (c.gzindex = 0, c.status = 91);
          } else c.status = 91;
          if (c.status === 91) if (c.gzhead.comment) {
            f = c.pending;
            do {
              if (c.pending === c.pending_buf_size && (c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), V(x), f = c.pending, c.pending === c.pending_buf_size)) {
                _ = 1;
                break;
              }
              _ = c.gzindex < c.gzhead.comment.length ? 255 & c.gzhead.comment.charCodeAt(c.gzindex++) : 0, Y(c, _);
            } while (_ !== 0);
            c.gzhead.hcrc && c.pending > f && (x.adler = u(x.adler, c.pending_buf, c.pending - f, f)), _ === 0 && (c.status = 103);
          } else c.status = 103;
          if (c.status === 103 && (c.gzhead.hcrc ? (c.pending + 2 > c.pending_buf_size && V(x), c.pending + 2 <= c.pending_buf_size && (Y(c, 255 & x.adler), Y(c, x.adler >> 8 & 255), x.adler = 0, c.status = W)) : c.status = W), c.pending !== 0) {
            if (V(x), x.avail_out === 0) return c.last_flush = -1, p;
          } else if (x.avail_in === 0 && X($) <= X(N) && $ !== d) return ie(x, -5);
          if (c.status === 666 && x.avail_in !== 0) return ie(x, -5);
          if (x.avail_in !== 0 || c.lookahead !== 0 || $ !== m && c.status !== 666) {
            var K = c.strategy === 2 ? (function(H, se) {
              for (var ue; ; ) {
                if (H.lookahead === 0 && (ve(H), H.lookahead === 0)) {
                  if (se === m) return A;
                  break;
                }
                if (H.match_length = 0, ue = o._tr_tally(H, 0, H.window[H.strstart]), H.lookahead--, H.strstart++, ue && (F(H, !1), H.strm.avail_out === 0)) return A;
              }
              return H.insert = 0, se === d ? (F(H, !0), H.strm.avail_out === 0 ? Z : q) : H.last_lit && (F(H, !1), H.strm.avail_out === 0) ? A : z;
            })(c, $) : c.strategy === 3 ? (function(H, se) {
              for (var ue, le, pe, be, Se = H.window; ; ) {
                if (H.lookahead <= j) {
                  if (ve(H), H.lookahead <= j && se === m) return A;
                  if (H.lookahead === 0) break;
                }
                if (H.match_length = 0, H.lookahead >= k && 0 < H.strstart && (le = Se[pe = H.strstart - 1]) === Se[++pe] && le === Se[++pe] && le === Se[++pe]) {
                  be = H.strstart + j;
                  do
                    ;
                  while (le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && le === Se[++pe] && pe < be);
                  H.match_length = j - (be - pe), H.match_length > H.lookahead && (H.match_length = H.lookahead);
                }
                if (H.match_length >= k ? (ue = o._tr_tally(H, 1, H.match_length - k), H.lookahead -= H.match_length, H.strstart += H.match_length, H.match_length = 0) : (ue = o._tr_tally(H, 0, H.window[H.strstart]), H.lookahead--, H.strstart++), ue && (F(H, !1), H.strm.avail_out === 0)) return A;
              }
              return H.insert = 0, se === d ? (F(H, !0), H.strm.avail_out === 0 ? Z : q) : H.last_lit && (F(H, !1), H.strm.avail_out === 0) ? A : z;
            })(c, $) : i[c.level].func(c, $);
            if (K !== Z && K !== q || (c.status = 666), K === A || K === Z) return x.avail_out === 0 && (c.last_flush = -1), p;
            if (K === z && ($ === 1 ? o._tr_align(c) : $ !== 5 && (o._tr_stored_block(c, 0, 0, !1), $ === 3 && (ee(c.head), c.lookahead === 0 && (c.strstart = 0, c.block_start = 0, c.insert = 0))), V(x), x.avail_out === 0)) return c.last_flush = -1, p;
          }
          return $ !== d ? p : c.wrap <= 0 ? 1 : (c.wrap === 2 ? (Y(c, 255 & x.adler), Y(c, x.adler >> 8 & 255), Y(c, x.adler >> 16 & 255), Y(c, x.adler >> 24 & 255), Y(c, 255 & x.total_in), Y(c, x.total_in >> 8 & 255), Y(c, x.total_in >> 16 & 255), Y(c, x.total_in >> 24 & 255)) : (J(c, x.adler >>> 16), J(c, 65535 & x.adler)), V(x), 0 < c.wrap && (c.wrap = -c.wrap), c.pending !== 0 ? p : 1);
        }, a.deflateEnd = function(x) {
          var $;
          return x && x.state ? ($ = x.state.status) !== L && $ !== 69 && $ !== 73 && $ !== 91 && $ !== 103 && $ !== W && $ !== 666 ? ie(x, v) : (x.state = null, $ === W ? ie(x, -3) : p) : v;
        }, a.deflateSetDictionary = function(x, $) {
          var N, c, f, _, B, K, H, se, ue = $.length;
          if (!x || !x.state || (_ = (N = x.state).wrap) === 2 || _ === 1 && N.status !== L || N.lookahead) return v;
          for (_ === 1 && (x.adler = l(x.adler, $, ue, 0)), N.wrap = 0, ue >= N.w_size && (_ === 0 && (ee(N.head), N.strstart = 0, N.block_start = 0, N.insert = 0), se = new s.Buf8(N.w_size), s.arraySet(se, $, ue - N.w_size, N.w_size, 0), $ = se, ue = N.w_size), B = x.avail_in, K = x.next_in, H = x.input, x.avail_in = ue, x.next_in = 0, x.input = $, ve(N); N.lookahead >= k; ) {
            for (c = N.strstart, f = N.lookahead - (k - 1); N.ins_h = (N.ins_h << N.hash_shift ^ N.window[c + k - 1]) & N.hash_mask, N.prev[c & N.w_mask] = N.head[N.ins_h], N.head[N.ins_h] = c, c++, --f; ) ;
            N.strstart = c, N.lookahead = k - 1, ve(N);
          }
          return N.strstart += N.lookahead, N.block_start = N.strstart, N.insert = N.lookahead, N.lookahead = 0, N.match_length = N.prev_length = k - 1, N.match_available = 0, x.next_in = K, x.input = H, x.avail_in = B, N.wrap = _, p;
        }, a.deflateInfo = "pako deflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./messages": 51,
        "./trees": 52
      }],
      47: [function(r, n, a) {
        "use strict";
        n.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
        };
      }, {}],
      48: [function(r, n, a) {
        "use strict";
        n.exports = function(i, s) {
          var o = i.state, l = i.next_in, u, h, m, d, p, v, y, w, S, T, C, I, b, g, R, D, k, j, Q, L, W, A = i.input, z;
          u = l + (i.avail_in - 5), h = i.next_out, z = i.output, m = h - (s - i.avail_out), d = h + (i.avail_out - 257), p = o.dmax, v = o.wsize, y = o.whave, w = o.wnext, S = o.window, T = o.hold, C = o.bits, I = o.lencode, b = o.distcode, g = (1 << o.lenbits) - 1, R = (1 << o.distbits) - 1;
          e: do {
            C < 15 && (T += A[l++] << C, C += 8, T += A[l++] << C, C += 8), D = I[T & g];
            t: for (; ; ) {
              if (T >>>= k = D >>> 24, C -= k, (k = D >>> 16 & 255) === 0) z[h++] = 65535 & D;
              else {
                if (!(16 & k)) {
                  if ((64 & k) == 0) {
                    D = I[(65535 & D) + (T & (1 << k) - 1)];
                    continue t;
                  }
                  if (32 & k) {
                    o.mode = 12;
                    break e;
                  }
                  i.msg = "invalid literal/length code", o.mode = 30;
                  break e;
                }
                j = 65535 & D, (k &= 15) && (C < k && (T += A[l++] << C, C += 8), j += T & (1 << k) - 1, T >>>= k, C -= k), C < 15 && (T += A[l++] << C, C += 8, T += A[l++] << C, C += 8), D = b[T & R];
                r: for (; ; ) {
                  if (T >>>= k = D >>> 24, C -= k, !(16 & (k = D >>> 16 & 255))) {
                    if ((64 & k) == 0) {
                      D = b[(65535 & D) + (T & (1 << k) - 1)];
                      continue r;
                    }
                    i.msg = "invalid distance code", o.mode = 30;
                    break e;
                  }
                  if (Q = 65535 & D, C < (k &= 15) && (T += A[l++] << C, (C += 8) < k && (T += A[l++] << C, C += 8)), p < (Q += T & (1 << k) - 1)) {
                    i.msg = "invalid distance too far back", o.mode = 30;
                    break e;
                  }
                  if (T >>>= k, C -= k, (k = h - m) < Q) {
                    if (y < (k = Q - k) && o.sane) {
                      i.msg = "invalid distance too far back", o.mode = 30;
                      break e;
                    }
                    if (W = S, (L = 0) === w) {
                      if (L += v - k, k < j) {
                        for (j -= k; z[h++] = S[L++], --k; ) ;
                        L = h - Q, W = z;
                      }
                    } else if (w < k) {
                      if (L += v + w - k, (k -= w) < j) {
                        for (j -= k; z[h++] = S[L++], --k; ) ;
                        if (L = 0, w < j) {
                          for (j -= k = w; z[h++] = S[L++], --k; ) ;
                          L = h - Q, W = z;
                        }
                      }
                    } else if (L += w - k, k < j) {
                      for (j -= k; z[h++] = S[L++], --k; ) ;
                      L = h - Q, W = z;
                    }
                    for (; 2 < j; ) z[h++] = W[L++], z[h++] = W[L++], z[h++] = W[L++], j -= 3;
                    j && (z[h++] = W[L++], 1 < j && (z[h++] = W[L++]));
                  } else {
                    for (L = h - Q; z[h++] = z[L++], z[h++] = z[L++], z[h++] = z[L++], 2 < (j -= 3); ) ;
                    j && (z[h++] = z[L++], 1 < j && (z[h++] = z[L++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (l < u && h < d);
          l -= j = C >> 3, T &= (1 << (C -= j << 3)) - 1, i.next_in = l, i.next_out = h, i.avail_in = l < u ? u - l + 5 : 5 - (l - u), i.avail_out = h < d ? d - h + 257 : 257 - (h - d), o.hold = T, o.bits = C;
        };
      }, {}],
      49: [function(r, n, a) {
        "use strict";
        var i = r("../utils/common"), s = r("./adler32"), o = r("./crc32"), l = r("./inffast"), u = r("./inftrees"), h = 1, m = 2, d = 0, p = -2, v = 1, y = 852, w = 592;
        function S(L) {
          return (L >>> 24 & 255) + (L >>> 8 & 65280) + ((65280 & L) << 8) + ((255 & L) << 24);
        }
        function T() {
          this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new i.Buf16(320), this.work = new i.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function C(L) {
          var W;
          return L && L.state ? (W = L.state, L.total_in = L.total_out = W.total = 0, L.msg = "", W.wrap && (L.adler = 1 & W.wrap), W.mode = v, W.last = 0, W.havedict = 0, W.dmax = 32768, W.head = null, W.hold = 0, W.bits = 0, W.lencode = W.lendyn = new i.Buf32(y), W.distcode = W.distdyn = new i.Buf32(w), W.sane = 1, W.back = -1, d) : p;
        }
        function I(L) {
          var W;
          return L && L.state ? ((W = L.state).wsize = 0, W.whave = 0, W.wnext = 0, C(L)) : p;
        }
        function b(L, W) {
          var A, z;
          return L && L.state ? (z = L.state, W < 0 ? (A = 0, W = -W) : (A = 1 + (W >> 4), W < 48 && (W &= 15)), W && (W < 8 || 15 < W) ? p : (z.window !== null && z.wbits !== W && (z.window = null), z.wrap = A, z.wbits = W, I(L))) : p;
        }
        function g(L, W) {
          var A, z;
          return L ? (z = new T(), (L.state = z).window = null, (A = b(L, W)) !== d && (L.state = null), A) : p;
        }
        var R, D, k = !0;
        function j(L) {
          if (k) {
            var W;
            for (R = new i.Buf32(512), D = new i.Buf32(32), W = 0; W < 144; ) L.lens[W++] = 8;
            for (; W < 256; ) L.lens[W++] = 9;
            for (; W < 280; ) L.lens[W++] = 7;
            for (; W < 288; ) L.lens[W++] = 8;
            for (u(h, L.lens, 0, 288, R, 0, L.work, { bits: 9 }), W = 0; W < 32; ) L.lens[W++] = 5;
            u(m, L.lens, 0, 32, D, 0, L.work, { bits: 5 }), k = !1;
          }
          L.lencode = R, L.lenbits = 9, L.distcode = D, L.distbits = 5;
        }
        function Q(L, W, A, z) {
          var Z, q = L.state;
          return q.window === null && (q.wsize = 1 << q.wbits, q.wnext = 0, q.whave = 0, q.window = new i.Buf8(q.wsize)), z >= q.wsize ? (i.arraySet(q.window, W, A - q.wsize, q.wsize, 0), q.wnext = 0, q.whave = q.wsize) : (z < (Z = q.wsize - q.wnext) && (Z = z), i.arraySet(q.window, W, A - z, Z, q.wnext), (z -= Z) ? (i.arraySet(q.window, W, A - z, z, 0), q.wnext = z, q.whave = q.wsize) : (q.wnext += Z, q.wnext === q.wsize && (q.wnext = 0), q.whave < q.wsize && (q.whave += Z))), 0;
        }
        a.inflateReset = I, a.inflateReset2 = b, a.inflateResetKeep = C, a.inflateInit = function(L) {
          return g(L, 15);
        }, a.inflateInit2 = g, a.inflate = function(L, W) {
          var A, z, Z, q, ie, X, ee, V, F, Y, J, re, ve, O, E, G, M, ae, P, U, x, $, N, c, f = 0, _ = new i.Buf8(4), B = [
            16,
            17,
            18,
            0,
            8,
            7,
            9,
            6,
            10,
            5,
            11,
            4,
            12,
            3,
            13,
            2,
            14,
            1,
            15
          ];
          if (!L || !L.state || !L.output || !L.input && L.avail_in !== 0) return p;
          (A = L.state).mode === 12 && (A.mode = 13), ie = L.next_out, Z = L.output, ee = L.avail_out, q = L.next_in, z = L.input, X = L.avail_in, V = A.hold, F = A.bits, Y = X, J = ee, $ = d;
          e: for (; ; ) switch (A.mode) {
            case v:
              if (A.wrap === 0) {
                A.mode = 13;
                break;
              }
              for (; F < 16; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if (2 & A.wrap && V === 35615) {
                _[A.check = 0] = 255 & V, _[1] = V >>> 8 & 255, A.check = o(A.check, _, 2, 0), F = V = 0, A.mode = 2;
                break;
              }
              if (A.flags = 0, A.head && (A.head.done = !1), !(1 & A.wrap) || (((255 & V) << 8) + (V >> 8)) % 31) {
                L.msg = "incorrect header check", A.mode = 30;
                break;
              }
              if ((15 & V) != 8) {
                L.msg = "unknown compression method", A.mode = 30;
                break;
              }
              if (F -= 4, x = 8 + (15 & (V >>>= 4)), A.wbits === 0) A.wbits = x;
              else if (x > A.wbits) {
                L.msg = "invalid window size", A.mode = 30;
                break;
              }
              A.dmax = 1 << x, L.adler = A.check = 1, A.mode = 512 & V ? 10 : 12, F = V = 0;
              break;
            case 2:
              for (; F < 16; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if (A.flags = V, (255 & A.flags) != 8) {
                L.msg = "unknown compression method", A.mode = 30;
                break;
              }
              if (57344 & A.flags) {
                L.msg = "unknown header flags set", A.mode = 30;
                break;
              }
              A.head && (A.head.text = V >> 8 & 1), 512 & A.flags && (_[0] = 255 & V, _[1] = V >>> 8 & 255, A.check = o(A.check, _, 2, 0)), F = V = 0, A.mode = 3;
            case 3:
              for (; F < 32; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              A.head && (A.head.time = V), 512 & A.flags && (_[0] = 255 & V, _[1] = V >>> 8 & 255, _[2] = V >>> 16 & 255, _[3] = V >>> 24 & 255, A.check = o(A.check, _, 4, 0)), F = V = 0, A.mode = 4;
            case 4:
              for (; F < 16; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              A.head && (A.head.xflags = 255 & V, A.head.os = V >> 8), 512 & A.flags && (_[0] = 255 & V, _[1] = V >>> 8 & 255, A.check = o(A.check, _, 2, 0)), F = V = 0, A.mode = 5;
            case 5:
              if (1024 & A.flags) {
                for (; F < 16; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                A.length = V, A.head && (A.head.extra_len = V), 512 & A.flags && (_[0] = 255 & V, _[1] = V >>> 8 & 255, A.check = o(A.check, _, 2, 0)), F = V = 0;
              } else A.head && (A.head.extra = null);
              A.mode = 6;
            case 6:
              if (1024 & A.flags && (X < (re = A.length) && (re = X), re && (A.head && (x = A.head.extra_len - A.length, A.head.extra || (A.head.extra = new Array(A.head.extra_len)), i.arraySet(A.head.extra, z, q, re, x)), 512 & A.flags && (A.check = o(A.check, z, re, q)), X -= re, q += re, A.length -= re), A.length)) break e;
              A.length = 0, A.mode = 7;
            case 7:
              if (2048 & A.flags) {
                if (X === 0) break e;
                for (re = 0; x = z[q + re++], A.head && x && A.length < 65536 && (A.head.name += String.fromCharCode(x)), x && re < X; ) ;
                if (512 & A.flags && (A.check = o(A.check, z, re, q)), X -= re, q += re, x) break e;
              } else A.head && (A.head.name = null);
              A.length = 0, A.mode = 8;
            case 8:
              if (4096 & A.flags) {
                if (X === 0) break e;
                for (re = 0; x = z[q + re++], A.head && x && A.length < 65536 && (A.head.comment += String.fromCharCode(x)), x && re < X; ) ;
                if (512 & A.flags && (A.check = o(A.check, z, re, q)), X -= re, q += re, x) break e;
              } else A.head && (A.head.comment = null);
              A.mode = 9;
            case 9:
              if (512 & A.flags) {
                for (; F < 16; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                if (V !== (65535 & A.check)) {
                  L.msg = "header crc mismatch", A.mode = 30;
                  break;
                }
                F = V = 0;
              }
              A.head && (A.head.hcrc = A.flags >> 9 & 1, A.head.done = !0), L.adler = A.check = 0, A.mode = 12;
              break;
            case 10:
              for (; F < 32; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              L.adler = A.check = S(V), F = V = 0, A.mode = 11;
            case 11:
              if (A.havedict === 0) return L.next_out = ie, L.avail_out = ee, L.next_in = q, L.avail_in = X, A.hold = V, A.bits = F, 2;
              L.adler = A.check = 1, A.mode = 12;
            case 12:
              if (W === 5 || W === 6) break e;
            case 13:
              if (A.last) {
                V >>>= 7 & F, F -= 7 & F, A.mode = 27;
                break;
              }
              for (; F < 3; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              switch (A.last = 1 & V, F -= 1, 3 & (V >>>= 1)) {
                case 0:
                  A.mode = 14;
                  break;
                case 1:
                  if (j(A), A.mode = 20, W !== 6) break;
                  V >>>= 2, F -= 2;
                  break e;
                case 2:
                  A.mode = 17;
                  break;
                case 3:
                  L.msg = "invalid block type", A.mode = 30;
              }
              V >>>= 2, F -= 2;
              break;
            case 14:
              for (V >>>= 7 & F, F -= 7 & F; F < 32; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if ((65535 & V) != (V >>> 16 ^ 65535)) {
                L.msg = "invalid stored block lengths", A.mode = 30;
                break;
              }
              if (A.length = 65535 & V, F = V = 0, A.mode = 15, W === 6) break e;
            case 15:
              A.mode = 16;
            case 16:
              if (re = A.length) {
                if (X < re && (re = X), ee < re && (re = ee), re === 0) break e;
                i.arraySet(Z, z, q, re, ie), X -= re, q += re, ee -= re, ie += re, A.length -= re;
                break;
              }
              A.mode = 12;
              break;
            case 17:
              for (; F < 14; ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if (A.nlen = 257 + (31 & V), V >>>= 5, F -= 5, A.ndist = 1 + (31 & V), V >>>= 5, F -= 5, A.ncode = 4 + (15 & V), V >>>= 4, F -= 4, 286 < A.nlen || 30 < A.ndist) {
                L.msg = "too many length or distance symbols", A.mode = 30;
                break;
              }
              A.have = 0, A.mode = 18;
            case 18:
              for (; A.have < A.ncode; ) {
                for (; F < 3; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                A.lens[B[A.have++]] = 7 & V, V >>>= 3, F -= 3;
              }
              for (; A.have < 19; ) A.lens[B[A.have++]] = 0;
              if (A.lencode = A.lendyn, A.lenbits = 7, N = { bits: A.lenbits }, $ = u(0, A.lens, 0, 19, A.lencode, 0, A.work, N), A.lenbits = N.bits, $) {
                L.msg = "invalid code lengths set", A.mode = 30;
                break;
              }
              A.have = 0, A.mode = 19;
            case 19:
              for (; A.have < A.nlen + A.ndist; ) {
                for (; G = (f = A.lencode[V & (1 << A.lenbits) - 1]) >>> 16 & 255, M = 65535 & f, !((E = f >>> 24) <= F); ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                if (M < 16) V >>>= E, F -= E, A.lens[A.have++] = M;
                else {
                  if (M === 16) {
                    for (c = E + 2; F < c; ) {
                      if (X === 0) break e;
                      X--, V += z[q++] << F, F += 8;
                    }
                    if (V >>>= E, F -= E, A.have === 0) {
                      L.msg = "invalid bit length repeat", A.mode = 30;
                      break;
                    }
                    x = A.lens[A.have - 1], re = 3 + (3 & V), V >>>= 2, F -= 2;
                  } else if (M === 17) {
                    for (c = E + 3; F < c; ) {
                      if (X === 0) break e;
                      X--, V += z[q++] << F, F += 8;
                    }
                    F -= E, x = 0, re = 3 + (7 & (V >>>= E)), V >>>= 3, F -= 3;
                  } else {
                    for (c = E + 7; F < c; ) {
                      if (X === 0) break e;
                      X--, V += z[q++] << F, F += 8;
                    }
                    F -= E, x = 0, re = 11 + (127 & (V >>>= E)), V >>>= 7, F -= 7;
                  }
                  if (A.have + re > A.nlen + A.ndist) {
                    L.msg = "invalid bit length repeat", A.mode = 30;
                    break;
                  }
                  for (; re--; ) A.lens[A.have++] = x;
                }
              }
              if (A.mode === 30) break;
              if (A.lens[256] === 0) {
                L.msg = "invalid code -- missing end-of-block", A.mode = 30;
                break;
              }
              if (A.lenbits = 9, N = { bits: A.lenbits }, $ = u(h, A.lens, 0, A.nlen, A.lencode, 0, A.work, N), A.lenbits = N.bits, $) {
                L.msg = "invalid literal/lengths set", A.mode = 30;
                break;
              }
              if (A.distbits = 6, A.distcode = A.distdyn, N = { bits: A.distbits }, $ = u(m, A.lens, A.nlen, A.ndist, A.distcode, 0, A.work, N), A.distbits = N.bits, $) {
                L.msg = "invalid distances set", A.mode = 30;
                break;
              }
              if (A.mode = 20, W === 6) break e;
            case 20:
              A.mode = 21;
            case 21:
              if (6 <= X && 258 <= ee) {
                L.next_out = ie, L.avail_out = ee, L.next_in = q, L.avail_in = X, A.hold = V, A.bits = F, l(L, J), ie = L.next_out, Z = L.output, ee = L.avail_out, q = L.next_in, z = L.input, X = L.avail_in, V = A.hold, F = A.bits, A.mode === 12 && (A.back = -1);
                break;
              }
              for (A.back = 0; G = (f = A.lencode[V & (1 << A.lenbits) - 1]) >>> 16 & 255, M = 65535 & f, !((E = f >>> 24) <= F); ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if (G && (240 & G) == 0) {
                for (ae = E, P = G, U = M; G = (f = A.lencode[U + ((V & (1 << ae + P) - 1) >> ae)]) >>> 16 & 255, M = 65535 & f, !(ae + (E = f >>> 24) <= F); ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                V >>>= ae, F -= ae, A.back += ae;
              }
              if (V >>>= E, F -= E, A.back += E, A.length = M, G === 0) {
                A.mode = 26;
                break;
              }
              if (32 & G) {
                A.back = -1, A.mode = 12;
                break;
              }
              if (64 & G) {
                L.msg = "invalid literal/length code", A.mode = 30;
                break;
              }
              A.extra = 15 & G, A.mode = 22;
            case 22:
              if (A.extra) {
                for (c = A.extra; F < c; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                A.length += V & (1 << A.extra) - 1, V >>>= A.extra, F -= A.extra, A.back += A.extra;
              }
              A.was = A.length, A.mode = 23;
            case 23:
              for (; G = (f = A.distcode[V & (1 << A.distbits) - 1]) >>> 16 & 255, M = 65535 & f, !((E = f >>> 24) <= F); ) {
                if (X === 0) break e;
                X--, V += z[q++] << F, F += 8;
              }
              if ((240 & G) == 0) {
                for (ae = E, P = G, U = M; G = (f = A.distcode[U + ((V & (1 << ae + P) - 1) >> ae)]) >>> 16 & 255, M = 65535 & f, !(ae + (E = f >>> 24) <= F); ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                V >>>= ae, F -= ae, A.back += ae;
              }
              if (V >>>= E, F -= E, A.back += E, 64 & G) {
                L.msg = "invalid distance code", A.mode = 30;
                break;
              }
              A.offset = M, A.extra = 15 & G, A.mode = 24;
            case 24:
              if (A.extra) {
                for (c = A.extra; F < c; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                A.offset += V & (1 << A.extra) - 1, V >>>= A.extra, F -= A.extra, A.back += A.extra;
              }
              if (A.offset > A.dmax) {
                L.msg = "invalid distance too far back", A.mode = 30;
                break;
              }
              A.mode = 25;
            case 25:
              if (ee === 0) break e;
              if (re = J - ee, A.offset > re) {
                if ((re = A.offset - re) > A.whave && A.sane) {
                  L.msg = "invalid distance too far back", A.mode = 30;
                  break;
                }
                ve = re > A.wnext ? (re -= A.wnext, A.wsize - re) : A.wnext - re, re > A.length && (re = A.length), O = A.window;
              } else O = Z, ve = ie - A.offset, re = A.length;
              for (ee < re && (re = ee), ee -= re, A.length -= re; Z[ie++] = O[ve++], --re; ) ;
              A.length === 0 && (A.mode = 21);
              break;
            case 26:
              if (ee === 0) break e;
              Z[ie++] = A.length, ee--, A.mode = 21;
              break;
            case 27:
              if (A.wrap) {
                for (; F < 32; ) {
                  if (X === 0) break e;
                  X--, V |= z[q++] << F, F += 8;
                }
                if (J -= ee, L.total_out += J, A.total += J, J && (L.adler = A.check = A.flags ? o(A.check, Z, J, ie - J) : s(A.check, Z, J, ie - J)), J = ee, (A.flags ? V : S(V)) !== A.check) {
                  L.msg = "incorrect data check", A.mode = 30;
                  break;
                }
                F = V = 0;
              }
              A.mode = 28;
            case 28:
              if (A.wrap && A.flags) {
                for (; F < 32; ) {
                  if (X === 0) break e;
                  X--, V += z[q++] << F, F += 8;
                }
                if (V !== (4294967295 & A.total)) {
                  L.msg = "incorrect length check", A.mode = 30;
                  break;
                }
                F = V = 0;
              }
              A.mode = 29;
            case 29:
              $ = 1;
              break e;
            case 30:
              $ = -3;
              break e;
            case 31:
              return -4;
            default:
              return p;
          }
          return L.next_out = ie, L.avail_out = ee, L.next_in = q, L.avail_in = X, A.hold = V, A.bits = F, (A.wsize || J !== L.avail_out && A.mode < 30 && (A.mode < 27 || W !== 4)) && Q(L, L.output, L.next_out, J - L.avail_out) ? (A.mode = 31, -4) : (Y -= L.avail_in, J -= L.avail_out, L.total_in += Y, L.total_out += J, A.total += J, A.wrap && J && (L.adler = A.check = A.flags ? o(A.check, Z, J, L.next_out - J) : s(A.check, Z, J, L.next_out - J)), L.data_type = A.bits + (A.last ? 64 : 0) + (A.mode === 12 ? 128 : 0) + (A.mode === 20 || A.mode === 15 ? 256 : 0), (Y == 0 && J === 0 || W === 4) && $ === d && ($ = -5), $);
        }, a.inflateEnd = function(L) {
          if (!L || !L.state) return p;
          var W = L.state;
          return W.window && (W.window = null), L.state = null, d;
        }, a.inflateGetHeader = function(L, W) {
          var A;
          return L && L.state ? (2 & (A = L.state).wrap) == 0 ? p : ((A.head = W).done = !1, d) : p;
        }, a.inflateSetDictionary = function(L, W) {
          var A, z = W.length;
          return L && L.state ? (A = L.state).wrap !== 0 && A.mode !== 11 ? p : A.mode === 11 && s(1, W, z, 0) !== A.check ? -3 : Q(L, W, z, z) ? (A.mode = 31, -4) : (A.havedict = 1, d) : p;
        }, a.inflateInfo = "pako inflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./inffast": 48,
        "./inftrees": 50
      }],
      50: [function(r, n, a) {
        "use strict";
        var i = r("../utils/common"), s = [
          3,
          4,
          5,
          6,
          7,
          8,
          9,
          10,
          11,
          13,
          15,
          17,
          19,
          23,
          27,
          31,
          35,
          43,
          51,
          59,
          67,
          83,
          99,
          115,
          131,
          163,
          195,
          227,
          258,
          0,
          0
        ], o = [
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          16,
          17,
          17,
          17,
          17,
          18,
          18,
          18,
          18,
          19,
          19,
          19,
          19,
          20,
          20,
          20,
          20,
          21,
          21,
          21,
          21,
          16,
          72,
          78
        ], l = [
          1,
          2,
          3,
          4,
          5,
          7,
          9,
          13,
          17,
          25,
          33,
          49,
          65,
          97,
          129,
          193,
          257,
          385,
          513,
          769,
          1025,
          1537,
          2049,
          3073,
          4097,
          6145,
          8193,
          12289,
          16385,
          24577,
          0,
          0
        ], u = [
          16,
          16,
          16,
          16,
          17,
          17,
          18,
          18,
          19,
          19,
          20,
          20,
          21,
          21,
          22,
          22,
          23,
          23,
          24,
          24,
          25,
          25,
          26,
          26,
          27,
          27,
          28,
          28,
          29,
          29,
          64,
          64
        ];
        n.exports = function(h, m, d, p, v, y, w, S) {
          var T, C, I, b, g, R, D, k, j, Q = S.bits, L = 0, W = 0, A = 0, z = 0, Z = 0, q = 0, ie = 0, X = 0, ee = 0, V = 0, F = null, Y = 0, J = new i.Buf16(16), re = new i.Buf16(16), ve = null, O = 0;
          for (L = 0; L <= 15; L++) J[L] = 0;
          for (W = 0; W < p; W++) J[m[d + W]]++;
          for (Z = Q, z = 15; 1 <= z && J[z] === 0; z--) ;
          if (z < Z && (Z = z), z === 0) return v[y++] = 20971520, v[y++] = 20971520, S.bits = 1, 0;
          for (A = 1; A < z && J[A] === 0; A++) ;
          for (Z < A && (Z = A), L = X = 1; L <= 15; L++) if (X <<= 1, (X -= J[L]) < 0) return -1;
          if (0 < X && (h === 0 || z !== 1)) return -1;
          for (re[1] = 0, L = 1; L < 15; L++) re[L + 1] = re[L] + J[L];
          for (W = 0; W < p; W++) m[d + W] !== 0 && (w[re[m[d + W]]++] = W);
          if (R = h === 0 ? (F = ve = w, 19) : h === 1 ? (F = s, Y -= 257, ve = o, O -= 257, 256) : (F = l, ve = u, -1), L = A, g = y, ie = W = V = 0, I = -1, b = (ee = 1 << (q = Z)) - 1, h === 1 && 852 < ee || h === 2 && 592 < ee) return 1;
          for (; ; ) {
            for (D = L - ie, j = w[W] < R ? (k = 0, w[W]) : w[W] > R ? (k = ve[O + w[W]], F[Y + w[W]]) : (k = 96, 0), T = 1 << L - ie, A = C = 1 << q; v[g + (V >> ie) + (C -= T)] = D << 24 | k << 16 | j | 0, C !== 0; ) ;
            for (T = 1 << L - 1; V & T; ) T >>= 1;
            if (T !== 0 ? (V &= T - 1, V += T) : V = 0, W++, --J[L] == 0) {
              if (L === z) break;
              L = m[d + w[W]];
            }
            if (Z < L && (V & b) !== I) {
              for (ie === 0 && (ie = Z), g += A, X = 1 << (q = L - ie); q + ie < z && !((X -= J[q + ie]) <= 0); ) q++, X <<= 1;
              if (ee += 1 << q, h === 1 && 852 < ee || h === 2 && 592 < ee) return 1;
              v[I = V & b] = Z << 24 | q << 16 | g - y | 0;
            }
          }
          return V !== 0 && (v[g + V] = L - ie << 24 | 4194304), S.bits = Z, 0;
        };
      }, { "../utils/common": 41 }],
      51: [function(r, n, a) {
        "use strict";
        n.exports = {
          2: "need dictionary",
          1: "stream end",
          0: "",
          "-1": "file error",
          "-2": "stream error",
          "-3": "data error",
          "-4": "insufficient memory",
          "-5": "buffer error",
          "-6": "incompatible version"
        };
      }, {}],
      52: [function(r, n, a) {
        "use strict";
        var i = r("../utils/common"), s = 0, o = 1;
        function l(f) {
          for (var _ = f.length; 0 <= --_; ) f[_] = 0;
        }
        var u = 0, h = 29, m = 256, d = m + 1 + h, p = 30, v = 19, y = 2 * d + 1, w = 15, S = 16, T = 7, C = 256, I = 16, b = 17, g = 18, R = [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          1,
          1,
          1,
          1,
          2,
          2,
          2,
          2,
          3,
          3,
          3,
          3,
          4,
          4,
          4,
          4,
          5,
          5,
          5,
          5,
          0
        ], D = [
          0,
          0,
          0,
          0,
          1,
          1,
          2,
          2,
          3,
          3,
          4,
          4,
          5,
          5,
          6,
          6,
          7,
          7,
          8,
          8,
          9,
          9,
          10,
          10,
          11,
          11,
          12,
          12,
          13,
          13
        ], k = [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          2,
          3,
          7
        ], j = [
          16,
          17,
          18,
          0,
          8,
          7,
          9,
          6,
          10,
          5,
          11,
          4,
          12,
          3,
          13,
          2,
          14,
          1,
          15
        ], Q = new Array(2 * (d + 2));
        l(Q);
        var L = new Array(2 * p);
        l(L);
        var W = new Array(512);
        l(W);
        var A = new Array(256);
        l(A);
        var z = new Array(h);
        l(z);
        var Z, q, ie, X = new Array(p);
        function ee(f, _, B, K, H) {
          this.static_tree = f, this.extra_bits = _, this.extra_base = B, this.elems = K, this.max_length = H, this.has_stree = f && f.length;
        }
        function V(f, _) {
          this.dyn_tree = f, this.max_code = 0, this.stat_desc = _;
        }
        function F(f) {
          return f < 256 ? W[f] : W[256 + (f >>> 7)];
        }
        function Y(f, _) {
          f.pending_buf[f.pending++] = 255 & _, f.pending_buf[f.pending++] = _ >>> 8 & 255;
        }
        function J(f, _, B) {
          f.bi_valid > S - B ? (f.bi_buf |= _ << f.bi_valid & 65535, Y(f, f.bi_buf), f.bi_buf = _ >> S - f.bi_valid, f.bi_valid += B - S) : (f.bi_buf |= _ << f.bi_valid & 65535, f.bi_valid += B);
        }
        function re(f, _, B) {
          J(f, B[2 * _], B[2 * _ + 1]);
        }
        function ve(f, _) {
          for (var B = 0; B |= 1 & f, f >>>= 1, B <<= 1, 0 < --_; ) ;
          return B >>> 1;
        }
        function O(f, _, B) {
          var K, H, se = new Array(w + 1), ue = 0;
          for (K = 1; K <= w; K++) se[K] = ue = ue + B[K - 1] << 1;
          for (H = 0; H <= _; H++) {
            var le = f[2 * H + 1];
            le !== 0 && (f[2 * H] = ve(se[le]++, le));
          }
        }
        function E(f) {
          var _;
          for (_ = 0; _ < d; _++) f.dyn_ltree[2 * _] = 0;
          for (_ = 0; _ < p; _++) f.dyn_dtree[2 * _] = 0;
          for (_ = 0; _ < v; _++) f.bl_tree[2 * _] = 0;
          f.dyn_ltree[2 * C] = 1, f.opt_len = f.static_len = 0, f.last_lit = f.matches = 0;
        }
        function G(f) {
          8 < f.bi_valid ? Y(f, f.bi_buf) : 0 < f.bi_valid && (f.pending_buf[f.pending++] = f.bi_buf), f.bi_buf = 0, f.bi_valid = 0;
        }
        function M(f, _, B, K) {
          var H = 2 * _, se = 2 * B;
          return f[H] < f[se] || f[H] === f[se] && K[_] <= K[B];
        }
        function ae(f, _, B) {
          for (var K = f.heap[B], H = B << 1; H <= f.heap_len && (H < f.heap_len && M(_, f.heap[H + 1], f.heap[H], f.depth) && H++, !M(_, K, f.heap[H], f.depth)); ) f.heap[B] = f.heap[H], B = H, H <<= 1;
          f.heap[B] = K;
        }
        function P(f, _, B) {
          var K, H, se, ue, le = 0;
          if (f.last_lit !== 0) for (; K = f.pending_buf[f.d_buf + 2 * le] << 8 | f.pending_buf[f.d_buf + 2 * le + 1], H = f.pending_buf[f.l_buf + le], le++, K === 0 ? re(f, H, _) : (re(f, (se = A[H]) + m + 1, _), (ue = R[se]) !== 0 && J(f, H -= z[se], ue), re(f, se = F(--K), B), (ue = D[se]) !== 0 && J(f, K -= X[se], ue)), le < f.last_lit; ) ;
          re(f, C, _);
        }
        function U(f, _) {
          var B, K, H, se = _.dyn_tree, ue = _.stat_desc.static_tree, le = _.stat_desc.has_stree, pe = _.stat_desc.elems, be = -1;
          for (f.heap_len = 0, f.heap_max = y, B = 0; B < pe; B++) se[2 * B] !== 0 ? (f.heap[++f.heap_len] = be = B, f.depth[B] = 0) : se[2 * B + 1] = 0;
          for (; f.heap_len < 2; ) se[2 * (H = f.heap[++f.heap_len] = be < 2 ? ++be : 0)] = 1, f.depth[H] = 0, f.opt_len--, le && (f.static_len -= ue[2 * H + 1]);
          for (_.max_code = be, B = f.heap_len >> 1; 1 <= B; B--) ae(f, se, B);
          for (H = pe; B = f.heap[1], f.heap[1] = f.heap[f.heap_len--], ae(f, se, 1), K = f.heap[1], f.heap[--f.heap_max] = B, f.heap[--f.heap_max] = K, se[2 * H] = se[2 * B] + se[2 * K], f.depth[H] = (f.depth[B] >= f.depth[K] ? f.depth[B] : f.depth[K]) + 1, se[2 * B + 1] = se[2 * K + 1] = H, f.heap[1] = H++, ae(f, se, 1), 2 <= f.heap_len; ) ;
          f.heap[--f.heap_max] = f.heap[1], (function(Se, Pe) {
            var Et, rt, br, Le, $r, jn, pt = Pe.dyn_tree, gi = Pe.max_code, fu = Pe.stat_desc.static_tree, pu = Pe.stat_desc.has_stree, du = Pe.stat_desc.extra_bits, yi = Pe.stat_desc.extra_base, xr = Pe.stat_desc.max_length, Xr = 0;
            for (Le = 0; Le <= w; Le++) Se.bl_count[Le] = 0;
            for (pt[2 * Se.heap[Se.heap_max] + 1] = 0, Et = Se.heap_max + 1; Et < y; Et++) xr < (Le = pt[2 * pt[2 * (rt = Se.heap[Et]) + 1] + 1] + 1) && (Le = xr, Xr++), pt[2 * rt + 1] = Le, gi < rt || (Se.bl_count[Le]++, $r = 0, yi <= rt && ($r = du[rt - yi]), jn = pt[2 * rt], Se.opt_len += jn * (Le + $r), pu && (Se.static_len += jn * (fu[2 * rt + 1] + $r)));
            if (Xr !== 0) {
              do {
                for (Le = xr - 1; Se.bl_count[Le] === 0; ) Le--;
                Se.bl_count[Le]--, Se.bl_count[Le + 1] += 2, Se.bl_count[xr]--, Xr -= 2;
              } while (0 < Xr);
              for (Le = xr; Le !== 0; Le--) for (rt = Se.bl_count[Le]; rt !== 0; ) gi < (br = Se.heap[--Et]) || (pt[2 * br + 1] !== Le && (Se.opt_len += (Le - pt[2 * br + 1]) * pt[2 * br], pt[2 * br + 1] = Le), rt--);
            }
          })(f, _), O(se, be, f.bl_count);
        }
        function x(f, _, B) {
          var K, H, se = -1, ue = _[1], le = 0, pe = 7, be = 4;
          for (ue === 0 && (pe = 138, be = 3), _[2 * (B + 1) + 1] = 65535, K = 0; K <= B; K++) H = ue, ue = _[2 * (K + 1) + 1], ++le < pe && H === ue || (le < be ? f.bl_tree[2 * H] += le : H !== 0 ? (H !== se && f.bl_tree[2 * H]++, f.bl_tree[2 * I]++) : le <= 10 ? f.bl_tree[2 * b]++ : f.bl_tree[2 * g]++, se = H, be = (le = 0) === ue ? (pe = 138, 3) : H === ue ? (pe = 6, 3) : (pe = 7, 4));
        }
        function $(f, _, B) {
          var K, H, se = -1, ue = _[1], le = 0, pe = 7, be = 4;
          for (ue === 0 && (pe = 138, be = 3), K = 0; K <= B; K++) if (H = ue, ue = _[2 * (K + 1) + 1], !(++le < pe && H === ue)) {
            if (le < be) for (; re(f, H, f.bl_tree), --le != 0; ) ;
            else H !== 0 ? (H !== se && (re(f, H, f.bl_tree), le--), re(f, I, f.bl_tree), J(f, le - 3, 2)) : le <= 10 ? (re(f, b, f.bl_tree), J(f, le - 3, 3)) : (re(f, g, f.bl_tree), J(f, le - 11, 7));
            se = H, be = (le = 0) === ue ? (pe = 138, 3) : H === ue ? (pe = 6, 3) : (pe = 7, 4);
          }
        }
        l(X);
        var N = !1;
        function c(f, _, B, K) {
          J(f, (u << 1) + (K ? 1 : 0), 3), (function(H, se, ue, le) {
            G(H), le && (Y(H, ue), Y(H, ~ue)), i.arraySet(H.pending_buf, H.window, se, ue, H.pending), H.pending += ue;
          })(f, _, B, !0);
        }
        a._tr_init = function(f) {
          N || ((function() {
            var _, B, K, H, se, ue = new Array(w + 1);
            for (H = K = 0; H < h - 1; H++) for (z[H] = K, _ = 0; _ < 1 << R[H]; _++) A[K++] = H;
            for (A[K - 1] = H, H = se = 0; H < 16; H++) for (X[H] = se, _ = 0; _ < 1 << D[H]; _++) W[se++] = H;
            for (se >>= 7; H < p; H++) for (X[H] = se << 7, _ = 0; _ < 1 << D[H] - 7; _++) W[256 + se++] = H;
            for (B = 0; B <= w; B++) ue[B] = 0;
            for (_ = 0; _ <= 143; ) Q[2 * _ + 1] = 8, _++, ue[8]++;
            for (; _ <= 255; ) Q[2 * _ + 1] = 9, _++, ue[9]++;
            for (; _ <= 279; ) Q[2 * _ + 1] = 7, _++, ue[7]++;
            for (; _ <= 287; ) Q[2 * _ + 1] = 8, _++, ue[8]++;
            for (O(Q, d + 1, ue), _ = 0; _ < p; _++) L[2 * _ + 1] = 5, L[2 * _] = ve(_, 5);
            Z = new ee(Q, R, m + 1, d, w), q = new ee(L, D, 0, p, w), ie = new ee(new Array(0), k, 0, v, T);
          })(), N = !0), f.l_desc = new V(f.dyn_ltree, Z), f.d_desc = new V(f.dyn_dtree, q), f.bl_desc = new V(f.bl_tree, ie), f.bi_buf = 0, f.bi_valid = 0, E(f);
        }, a._tr_stored_block = c, a._tr_flush_block = function(f, _, B, K) {
          var H, se, ue = 0;
          0 < f.level ? (f.strm.data_type === 2 && (f.strm.data_type = (function(le) {
            var pe, be = 4093624447;
            for (pe = 0; pe <= 31; pe++, be >>>= 1) if (1 & be && le.dyn_ltree[2 * pe] !== 0) return s;
            if (le.dyn_ltree[18] !== 0 || le.dyn_ltree[20] !== 0 || le.dyn_ltree[26] !== 0) return o;
            for (pe = 32; pe < m; pe++) if (le.dyn_ltree[2 * pe] !== 0) return o;
            return s;
          })(f)), U(f, f.l_desc), U(f, f.d_desc), ue = (function(le) {
            var pe;
            for (x(le, le.dyn_ltree, le.l_desc.max_code), x(le, le.dyn_dtree, le.d_desc.max_code), U(le, le.bl_desc), pe = v - 1; 3 <= pe && le.bl_tree[2 * j[pe] + 1] === 0; pe--) ;
            return le.opt_len += 3 * (pe + 1) + 5 + 5 + 4, pe;
          })(f), H = f.opt_len + 3 + 7 >>> 3, (se = f.static_len + 3 + 7 >>> 3) <= H && (H = se)) : H = se = B + 5, B + 4 <= H && _ !== -1 ? c(f, _, B, K) : f.strategy === 4 || se === H ? (J(f, 2 + (K ? 1 : 0), 3), P(f, Q, L)) : (J(f, 4 + (K ? 1 : 0), 3), (function(le, pe, be, Se) {
            var Pe;
            for (J(le, pe - 257, 5), J(le, be - 1, 5), J(le, Se - 4, 4), Pe = 0; Pe < Se; Pe++) J(le, le.bl_tree[2 * j[Pe] + 1], 3);
            $(le, le.dyn_ltree, pe - 1), $(le, le.dyn_dtree, be - 1);
          })(f, f.l_desc.max_code + 1, f.d_desc.max_code + 1, ue + 1), P(f, f.dyn_ltree, f.dyn_dtree)), E(f), K && G(f);
        }, a._tr_tally = function(f, _, B) {
          return f.pending_buf[f.d_buf + 2 * f.last_lit] = _ >>> 8 & 255, f.pending_buf[f.d_buf + 2 * f.last_lit + 1] = 255 & _, f.pending_buf[f.l_buf + f.last_lit] = 255 & B, f.last_lit++, _ === 0 ? f.dyn_ltree[2 * B]++ : (f.matches++, _--, f.dyn_ltree[2 * (A[B] + m + 1)]++, f.dyn_dtree[2 * F(_)]++), f.last_lit === f.lit_bufsize - 1;
        }, a._tr_align = function(f) {
          J(f, 2, 3), re(f, C, Q), (function(_) {
            _.bi_valid === 16 ? (Y(_, _.bi_buf), _.bi_buf = 0, _.bi_valid = 0) : 8 <= _.bi_valid && (_.pending_buf[_.pending++] = 255 & _.bi_buf, _.bi_buf >>= 8, _.bi_valid -= 8);
          })(f);
        };
      }, { "../utils/common": 41 }],
      53: [function(r, n, a) {
        "use strict";
        n.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}],
      54: [function(r, n, a) {
        (function(i) {
          (function(s, o) {
            "use strict";
            if (!s.setImmediate) {
              var l, u, h, m, d = 1, p = {}, v = !1, y = s.document, w = Object.getPrototypeOf && Object.getPrototypeOf(s);
              w = w && w.setTimeout ? w : s, l = {}.toString.call(s.process) === "[object process]" ? function(I) {
                _e.nextTick(function() {
                  T(I);
                });
              } : (function() {
                if (s.postMessage && !s.importScripts) {
                  var I = !0, b = s.onmessage;
                  return s.onmessage = function() {
                    I = !1;
                  }, s.postMessage("", "*"), s.onmessage = b, I;
                }
              })() ? (m = "setImmediate$" + Math.random() + "$", s.addEventListener ? s.addEventListener("message", C, !1) : s.attachEvent("onmessage", C), function(I) {
                s.postMessage(m + I, "*");
              }) : s.MessageChannel ? ((h = new MessageChannel()).port1.onmessage = function(I) {
                T(I.data);
              }, function(I) {
                h.port2.postMessage(I);
              }) : y && "onreadystatechange" in y.createElement("script") ? (u = y.documentElement, function(I) {
                var b = y.createElement("script");
                b.onreadystatechange = function() {
                  T(I), b.onreadystatechange = null, u.removeChild(b), b = null;
                }, u.appendChild(b);
              }) : function(I) {
                setTimeout(T, 0, I);
              }, w.setImmediate = function(I) {
                typeof I != "function" && (I = new Function("" + I));
                for (var b = new Array(arguments.length - 1), g = 0; g < b.length; g++) b[g] = arguments[g + 1];
                return p[d] = {
                  callback: I,
                  args: b
                }, l(d), d++;
              }, w.clearImmediate = S;
            }
            function S(I) {
              delete p[I];
            }
            function T(I) {
              if (v) setTimeout(T, 0, I);
              else {
                var b = p[I];
                if (b) {
                  v = !0;
                  try {
                    (function(g) {
                      var R = g.callback, D = g.args;
                      switch (D.length) {
                        case 0:
                          R();
                          break;
                        case 1:
                          R(D[0]);
                          break;
                        case 2:
                          R(D[0], D[1]);
                          break;
                        case 3:
                          R(D[0], D[1], D[2]);
                          break;
                        default:
                          R.apply(o, D);
                      }
                    })(b);
                  } finally {
                    S(I), v = !1;
                  }
                }
              }
            }
            function C(I) {
              I.source === s && typeof I.data == "string" && I.data.indexOf(m) === 0 && T(+I.data.slice(m.length));
            }
          })(typeof self > "u" ? i === void 0 ? this : i : self);
        }).call(this, typeof We < "u" ? We : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}]
    }, {}, [10])(10);
  });
})), tm = /* @__PURE__ */ he(((e, t) => {
  var r = {
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;",
    "<": "&lt;",
    ">": "&gt;"
  };
  function n(a) {
    return a && a.replace ? a.replace(/([&"<>'])/g, function(i, s) {
      return r[s];
    }) : a;
  }
  t.exports = n;
})), rm = /* @__PURE__ */ he(((e, t) => {
  Nt();
  var r = tm(), n = za().Stream, a = "    ";
  function i(m, d) {
    typeof d != "object" && (d = { indent: d });
    var p = d.stream ? new n() : null, v = "", y = !1, w = d.indent ? d.indent === !0 ? a : d.indent : "", S = !0;
    function T(R) {
      S ? _e.nextTick(R) : R();
    }
    function C(R, D) {
      if (D !== void 0 && (v += D), R && !y && (p = p || new n(), y = !0), R && y) {
        var k = v;
        T(function() {
          p.emit("data", k);
        }), v = "";
      }
    }
    function I(R, D) {
      u(C, l(R, w, w ? 1 : 0), D);
    }
    function b() {
      if (p) {
        var R = v;
        T(function() {
          p.emit("data", R), p.emit("end"), p.readable = !1, p.emit("close");
        });
      }
    }
    function g(R) {
      var D = {
        version: "1.0",
        encoding: R.encoding || "UTF-8"
      };
      R.standalone && (D.standalone = R.standalone), I({ "?xml": { _attr: D } }), v = v.replace("/>", "?>");
    }
    return T(function() {
      S = !1;
    }), d.declaration && g(d.declaration), m && m.forEach ? m.forEach(function(R, D) {
      var k;
      D + 1 === m.length && (k = b), I(R, k);
    }) : I(m, b), p ? (p.readable = !0, p) : v;
  }
  function s() {
    var m = { _elem: l(Array.prototype.slice.call(arguments)) };
    return m.push = function(d) {
      if (!this.append) throw new Error("not assigned to a parent!");
      var p = this, v = this._elem.indent;
      u(this.append, l(d, v, this._elem.icount + (v ? 1 : 0)), function() {
        p.append(!0);
      });
    }, m.close = function(d) {
      d !== void 0 && this.push(d), this.end && this.end();
    }, m;
  }
  function o(m, d) {
    return new Array(d || 0).join(m || "");
  }
  function l(m, d, p) {
    p = p || 0;
    var v = o(d, p), y, w = m, S = !1;
    if (typeof m == "object" && (y = Object.keys(m)[0], w = m[y], w && w._elem))
      return w._elem.name = y, w._elem.icount = p, w._elem.indent = d, w._elem.indents = v, w._elem.interrupt = w, w._elem;
    var T = [], C = [], I;
    function b(g) {
      Object.keys(g).forEach(function(R) {
        T.push(h(R, g[R]));
      });
    }
    switch (typeof w) {
      case "object":
        if (w === null) break;
        w._attr && b(w._attr), w._cdata && C.push(("<![CDATA[" + w._cdata).replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>"), w.forEach && (I = !1, C.push(""), w.forEach(function(g) {
          typeof g == "object" ? Object.keys(g)[0] == "_attr" ? b(g._attr) : C.push(l(g, d, p + 1)) : (C.pop(), I = !0, C.push(r(g)));
        }), I || C.push(""));
        break;
      default:
        C.push(r(w));
    }
    return {
      name: y,
      interrupt: S,
      attributes: T,
      content: C,
      icount: p,
      indents: v,
      indent: d
    };
  }
  function u(m, d, p) {
    if (typeof d != "object") return m(!1, d);
    var v = d.interrupt ? 1 : d.content.length;
    function y() {
      for (; d.content.length; ) {
        var S = d.content.shift();
        if (S !== void 0) {
          if (w(S)) return;
          u(m, S);
        }
      }
      m(!1, (v > 1 ? d.indents : "") + (d.name ? "</" + d.name + ">" : "") + (d.indent && !p ? `
` : "")), p && p();
    }
    function w(S) {
      return S.interrupt ? (S.interrupt.append = m, S.interrupt.end = y, S.interrupt = !1, m(!0), !0) : !1;
    }
    if (m(!1, d.indents + (d.name ? "<" + d.name : "") + (d.attributes.length ? " " + d.attributes.join(" ") : "") + (v ? d.name ? ">" : "" : d.name ? "/>" : "") + (d.indent && v > 1 ? `
` : "")), !v) return m(!1, d.indent ? `
` : "");
    w(d) || y();
  }
  function h(m, d) {
    return m + '="' + r(d) + '"';
  }
  t.exports = i, t.exports.element = t.exports.Element = s;
})), nm = za(), ar = /* @__PURE__ */ Pa(em(), 1), Ce = /* @__PURE__ */ Pa(rm(), 1), Tr = 0, na = 32, am = 32, im = (e, t) => {
  const r = t.replace(/-/g, "");
  if (r.length !== am) throw new Error(`Error: Cannot extract GUID from font filename: ${t}`);
  const n = r.replace(/(..)/g, "$1 ").trim().split(" ").map((s) => parseInt(s, 16));
  n.reverse();
  const a = e.slice(Tr, na).map((s, o) => s ^ n[o % n.length]), i = new Uint8Array(Tr + a.length + Math.max(0, e.length - na));
  return i.set(e.slice(0, Tr)), i.set(a, Tr), i.set(e.slice(na), Tr + a.length), i;
}, Ja = class {
  format(e, t = { stack: [] }) {
    const r = e.prepForXml(t);
    if (r) return r;
    throw Error("XMLComponent did not format correctly");
  }
}, Jo = class {
  replace(e, t, r) {
    let n = e;
    return t.forEach((a, i) => {
      n = n.replace(new RegExp(`{${a.fileName}}`, "g"), (r + i).toString());
    }), n;
  }
  getMediaData(e, t) {
    return t.Array.filter((r) => e.search(`{${r.fileName}}`) > 0);
  }
}, sm = class {
  replace(e, t) {
    let r = e;
    for (const n of t) r = r.replace(new RegExp(`{${n.reference}-${n.instance}}`, "g"), n.numId.toString());
    return r;
  }
}, om = class {
  constructor() {
    ne(this, "formatter", void 0), ne(this, "imageReplacer", void 0), ne(this, "numberingReplacer", void 0), this.formatter = new Ja(), this.imageReplacer = new Jo(), this.numberingReplacer = new sm();
  }
  compile(e, t, r = []) {
    const n = new ar.default(), a = this.xmlifyFile(e, t), i = new Map(Object.entries(a));
    for (const [, s] of i) if (Array.isArray(s)) for (const o of s) n.file(o.path, hn(o.data));
    else n.file(s.path, hn(s.data));
    for (const s of r) n.file(s.path, hn(s.data));
    for (const s of e.Media.Array) s.type !== "svg" ? n.file(`word/media/${s.fileName}`, s.data) : (n.file(`word/media/${s.fileName}`, s.data), n.file(`word/media/${s.fallback.fileName}`, s.fallback.data));
    for (const [s, { data: o, fontKey: l }] of e.FontTable.fontOptionsWithKey.entries()) n.file(`word/fonts/font${s + 1}.odttf`, im(o, l));
    return n;
  }
  xmlifyFile(e, t) {
    const r = e.Document.Relationships.RelationshipCount + 1, n = (0, Ce.default)(this.formatter.format(e.Document.View, {
      viewWrapper: e.Document,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), a = e.Comments.Relationships.RelationshipCount + 1, i = (0, Ce.default)(this.formatter.format(e.Comments, {
      viewWrapper: {
        View: e.Comments,
        Relationships: e.Comments.Relationships
      },
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), s = e.FootNotes.Relationships.RelationshipCount + 1, o = (0, Ce.default)(this.formatter.format(e.FootNotes.View, {
      viewWrapper: e.FootNotes,
      file: e,
      stack: []
    }), {
      indent: t,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), l = this.imageReplacer.getMediaData(n, e.Media), u = this.imageReplacer.getMediaData(i, e.Media), h = this.imageReplacer.getMediaData(o, e.Media);
    return fe(fe({
      Relationships: {
        data: (l.forEach((m, d) => {
          e.Document.Relationships.addRelationship(r + d, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${m.fileName}`);
        }), e.Document.Relationships.addRelationship(e.Document.Relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), (0, Ce.default)(this.formatter.format(e.Document.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const m = this.imageReplacer.replace(n, l, r);
          return this.numberingReplacer.replace(m, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const m = (0, Ce.default)(this.formatter.format(e.Styles, {
            viewWrapper: e.Document,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(m, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: (0, Ce.default)(this.formatter.format(e.CoreProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      Numbering: {
        data: (0, Ce.default)(this.formatter.format(e.Numbering, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/numbering.xml"
      },
      FileRelationships: {
        data: (0, Ce.default)(this.formatter.format(e.FileRelationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: e.Headers.map((m, d) => {
        const p = (0, Ce.default)(this.formatter.format(m.View, {
          viewWrapper: m,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(p, e.Media).forEach((v, y) => {
          m.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
        }), {
          data: (0, Ce.default)(this.formatter.format(m.Relationships, {
            viewWrapper: m,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${d + 1}.xml.rels`
        };
      }),
      FooterRelationships: e.Footers.map((m, d) => {
        const p = (0, Ce.default)(this.formatter.format(m.View, {
          viewWrapper: m,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(p, e.Media).forEach((v, y) => {
          m.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${v.fileName}`);
        }), {
          data: (0, Ce.default)(this.formatter.format(m.Relationships, {
            viewWrapper: m,
            file: e,
            stack: []
          }), {
            indent: t,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${d + 1}.xml.rels`
        };
      }),
      Headers: e.Headers.map((m, d) => {
        const p = (0, Ce.default)(this.formatter.format(m.View, {
          viewWrapper: m,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), v = this.imageReplacer.getMediaData(p, e.Media), y = this.imageReplacer.replace(p, v, 0);
        return {
          data: this.numberingReplacer.replace(y, e.Numbering.ConcreteNumbering),
          path: `word/header${d + 1}.xml`
        };
      }),
      Footers: e.Footers.map((m, d) => {
        const p = (0, Ce.default)(this.formatter.format(m.View, {
          viewWrapper: m,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }), v = this.imageReplacer.getMediaData(p, e.Media), y = this.imageReplacer.replace(p, v, 0);
        return {
          data: this.numberingReplacer.replace(y, e.Numbering.ConcreteNumbering),
          path: `word/footer${d + 1}.xml`
        };
      }),
      ContentTypes: {
        data: (0, Ce.default)(this.formatter.format(e.ContentTypes, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      },
      CustomProperties: {
        data: (0, Ce.default)(this.formatter.format(e.CustomProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: (0, Ce.default)(this.formatter.format(e.AppProperties, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const m = this.imageReplacer.replace(o, h, s);
          return this.numberingReplacer.replace(m, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (h.forEach((m, d) => {
          e.FootNotes.Relationships.addRelationship(s + d, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${m.fileName}`);
        }), (0, Ce.default)(this.formatter.format(e.FootNotes.Relationships, {
          viewWrapper: e.FootNotes,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (0, Ce.default)(this.formatter.format(e.Endnotes.View, {
          viewWrapper: e.Endnotes,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (0, Ce.default)(this.formatter.format(e.Endnotes.Relationships, {
          viewWrapper: e.Endnotes,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: (0, Ce.default)(this.formatter.format(e.Settings, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      },
      Comments: {
        data: (() => {
          const m = this.imageReplacer.replace(i, u, a);
          return this.numberingReplacer.replace(m, e.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (u.forEach((m, d) => {
          e.Comments.Relationships.addRelationship(a + d, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${m.fileName}`);
        }), (0, Ce.default)(this.formatter.format(e.Comments.Relationships, {
          viewWrapper: {
            View: e.Comments,
            Relationships: e.Comments.Relationships
          },
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/comments.xml.rels"
      }
    }, e.CommentsExtended ? { CommentsExtended: {
      data: (0, Ce.default)(this.formatter.format(e.CommentsExtended, {
        viewWrapper: {
          View: e.CommentsExtended,
          Relationships: e.Comments.Relationships
        },
        file: e,
        stack: []
      }), {
        indent: t,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), {}, {
      FontTable: {
        data: (0, Ce.default)(this.formatter.format(e.FontTable.View, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: (0, Ce.default)(this.formatter.format(e.FontTable.Relationships, {
          viewWrapper: e.Document,
          file: e,
          stack: []
        }), {
          indent: t,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/fontTable.xml.rels"
      }
    });
  }
};
function Ui(e, t, r, n, a, i, s) {
  try {
    var o = e[i](s), l = o.value;
  } catch (u) {
    r(u);
    return;
  }
  o.done ? t(l) : Promise.resolve(l).then(n, a);
}
function Qa(e) {
  return function() {
    var t = this, r = arguments;
    return new Promise(function(n, a) {
      var i = e.apply(t, r);
      function s(l) {
        Ui(i, n, a, s, o, "next", l);
      }
      function o(l) {
        Ui(i, n, a, s, o, "throw", l);
      }
      s(void 0);
    });
  };
}
var lm = {
  NONE: "",
  WITH_2_BLANKS: "  ",
  WITH_4_BLANKS: "    ",
  WITH_TAB: "	"
}, Bi = (e) => e === !0 ? lm.WITH_2_BLANKS : e === !1 ? void 0 : e, fn = class rr {
  static pack(t, r, n) {
    var a = this;
    return Qa(function* (i, s, o, l = []) {
      return a.compiler.compile(i, Bi(o), l).generateAsync({
        type: s,
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        compression: "DEFLATE"
      });
    }).apply(this, arguments);
  }
  static toString(t, r, n = []) {
    return rr.pack(t, "string", r, n);
  }
  static toBuffer(t, r, n = []) {
    return rr.pack(t, "nodebuffer", r, n);
  }
  static toBase64String(t, r, n = []) {
    return rr.pack(t, "base64", r, n);
  }
  static toBlob(t, r, n = []) {
    return rr.pack(t, "blob", r, n);
  }
  static toArrayBuffer(t, r, n = []) {
    return rr.pack(t, "arraybuffer", r, n);
  }
  static toStream(t, r, n = []) {
    const a = new nm.Stream();
    return this.compiler.compile(t, Bi(r), n).generateAsync({
      type: "nodebuffer",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    }).then((i) => {
      a.emit("data", i), a.emit("end");
    }), a;
  }
};
ne(fn, "compiler", new om());
var um = new Ja(), Bn = (e) => (0, Nn.xml2js)(e, {
  compact: !1,
  captureSpacesBetweenElements: !0
}), Qo = (e) => {
  var t;
  return (t = Bn((0, Ce.default)(um.format(new ba({ text: e })))).elements[0].elements) !== null && t !== void 0 ? t : [];
}, el = (e) => fe(fe({}, e), {}, { attributes: { "xml:space": "preserve" } }), ei = (e, t) => {
  var r, n;
  return (r = (n = e.elements) === null || n === void 0 ? void 0 : n.filter((a) => a.name === t)[0].elements) !== null && r !== void 0 ? r : [];
}, er = (e, t, r) => {
  const n = ei(e, "Types");
  n.some((a) => {
    var i, s;
    return a.type === "element" && a.name === "Default" && (a == null || (i = a.attributes) === null || i === void 0 ? void 0 : i.ContentType) === t && (a == null || (s = a.attributes) === null || s === void 0 ? void 0 : s.Extension) === r;
  }) || n.push({
    attributes: {
      ContentType: t,
      Extension: r
    },
    name: "Default",
    type: "element"
  });
}, cm = (e) => {
  const t = parseInt(e.substring(3), 10);
  return isNaN(t) ? 0 : t;
}, hm = (e) => ei(e, "Relationships").map((t) => {
  var r, n;
  return cm((r = (n = t.attributes) === null || n === void 0 || (n = n.Id) === null || n === void 0 ? void 0 : n.toString()) !== null && r !== void 0 ? r : "");
}).reduce((t, r) => Math.max(t, r), 0) + 1, Mi = (e, t, r, n, a) => {
  const i = ei(e, "Relationships");
  return i.push({
    attributes: {
      Id: `rId${t}`,
      Type: r,
      Target: n,
      TargetMode: a
    },
    name: "Relationship",
    type: "element"
  }), i;
}, fm = class extends Error {
  constructor(e) {
    super(`Token ${e} not found`), this.name = "TokenNotFoundError";
  }
}, pm = (e, t) => {
  var r;
  for (let s = 0; s < ((r = e.elements) !== null && r !== void 0 ? r : []).length; s++) {
    const o = e.elements[s];
    if (o.type === "element" && o.name === "w:r") {
      var n;
      const l = ((n = o.elements) !== null && n !== void 0 ? n : []).filter((u) => u.type === "element" && u.name === "w:t");
      for (const u of l) {
        var a, i;
        if (!((a = u.elements) === null || a === void 0) && a[0] && !((i = u.elements[0].text) === null || i === void 0) && i.includes(t))
          return s;
      }
    }
  }
  throw new fm(t);
}, dm = (e, t) => {
  var r, n;
  let a = -1;
  const i = (r = (n = e.elements) === null || n === void 0 ? void 0 : n.map((s, o) => {
    if (a !== -1) return s;
    if (s.type === "element" && s.name === "w:t") {
      var l, u;
      const h = ((l = (u = s.elements) === null || u === void 0 || (u = u[0]) === null || u === void 0 ? void 0 : u.text) !== null && l !== void 0 ? l : "").split(t), m = h.map((d) => fe(fe(fe({}, s), el(s)), {}, { elements: Qo(d) }));
      return h.length > 1 && (a = o), m;
    } else return s;
  }).flat()) !== null && r !== void 0 ? r : [];
  return {
    left: fe(fe({}, JSON.parse(JSON.stringify(e))), {}, { elements: i.slice(0, a + 1) }),
    right: fe(fe({}, JSON.parse(JSON.stringify(e))), {}, { elements: i.slice(a + 1) })
  };
}, _r = {
  START: 0,
  MIDDLE: 1,
  END: 2
}, mm = ({ paragraphElement: e, renderedParagraph: t, originalText: r, replacementText: n }) => {
  const a = t.text.indexOf(r), i = a + r.length - 1;
  let s = _r.START;
  for (const o of t.runs) for (const { text: l, index: u, start: h, end: m } of o.parts) switch (s) {
    case _r.START:
      if (a >= h && a <= m) {
        const d = a - h, p = Math.min(i, m) - h, v = o.text.substring(d, p + 1);
        if (v === "") continue;
        const y = l.replace(v, n);
        aa(e.elements[o.index].elements[u], y), s = _r.MIDDLE;
        continue;
      }
      break;
    case _r.MIDDLE:
      if (i <= m) {
        const d = l.substring(i - h + 1);
        aa(e.elements[o.index].elements[u], d);
        const p = e.elements[o.index].elements[u];
        e.elements[o.index].elements[u] = el(p), s = _r.END;
      } else aa(e.elements[o.index].elements[u], "");
      break;
    default:
  }
  return e;
}, aa = (e, t) => (e.elements = Qo(t), e), vm = (e) => {
  if (e.element.name !== "w:p") throw new Error(`Invalid node type: ${e.element.name}`);
  if (!e.element.elements) return {
    text: "",
    runs: [],
    index: -1,
    pathToParagraph: []
  };
  let t = 0;
  const r = e.element.elements.map((n, a) => ({
    element: n,
    i: a
  })).filter(({ element: n }) => n.name === "w:r").map(({ element: n, i: a }) => {
    const i = gm(n, a, t);
    return t += i.text.length, i;
  }).filter((n) => !!n);
  return {
    text: r.reduce((n, a) => n + a.text, ""),
    runs: r,
    index: e.index,
    pathToParagraph: tl(e)
  };
}, gm = (e, t, r) => {
  if (!e.elements) return {
    text: "",
    parts: [],
    index: -1,
    start: r,
    end: r
  };
  let n = r;
  const a = e.elements.map((i, s) => {
    var o, l;
    return i.name === "w:t" && i.elements && i.elements.length > 0 ? {
      text: (o = (l = i.elements[0].text) === null || l === void 0 ? void 0 : l.toString()) !== null && o !== void 0 ? o : "",
      index: s,
      start: n,
      end: (() => {
        var u, h;
        return n += ((u = (h = i.elements[0].text) === null || h === void 0 ? void 0 : h.toString()) !== null && u !== void 0 ? u : "").length - 1, n;
      })()
    } : void 0;
  }).filter((i) => !!i).map((i) => i);
  return {
    text: a.reduce((i, s) => i + s.text, ""),
    parts: a,
    index: t,
    start: r,
    end: n
  };
}, tl = (e) => e.parent ? [...tl(e.parent), e.index] : [e.index], Gi = (e) => {
  var t, r;
  return (t = (r = e.element.elements) === null || r === void 0 ? void 0 : r.map((n, a) => ({
    element: n,
    index: a,
    parent: e
  }))) !== null && t !== void 0 ? t : [];
}, rl = (e) => {
  let t = [];
  const r = [...Gi({
    element: e,
    index: 0,
    parent: void 0
  })];
  let n;
  for (; r.length > 0; )
    n = r.shift(), n.element.name === "w:p" && (t = [...t, vm(n)]), r.push(...Gi(n));
  return t;
}, ym = (e, t) => rl(e).filter((r) => r.text.includes(t)), wm = new Ja(), ia = "ɵ", bm = ({ json: e, patch: t, patchText: r, context: n, keepOriginalStyles: a = !0 }) => {
  const i = ym(e, r);
  if (i.length === 0) return {
    element: e,
    didFindOccurrence: !1
  };
  for (const s of i) {
    const o = t.children.map((l) => Bn((0, Ce.default)(wm.format(l, n)))).map((l) => l.elements[0]);
    switch (t.type) {
      case Hi.DOCUMENT: {
        const l = xm(e, s.pathToParagraph), u = Sm(s.pathToParagraph);
        l.elements.splice(u, 1, ...o);
        break;
      }
      case Hi.PARAGRAPH:
      default: {
        const l = nl(e, s.pathToParagraph);
        mm({
          paragraphElement: l,
          renderedParagraph: s,
          originalText: r,
          replacementText: ia
        });
        const u = pm(l, ia), h = l.elements[u], { left: m, right: d } = dm(h, ia);
        let p = o, v = d;
        if (a) {
          const y = h.elements.filter((w) => w.type === "element" && w.name === "w:rPr");
          p = o.map((w) => {
            var S;
            return fe(fe({}, w), {}, { elements: [...y, ...(S = w.elements) !== null && S !== void 0 ? S : []] });
          }), v = fe(fe({}, d), {}, { elements: [...y, ...d.elements] });
        }
        l.elements.splice(u, 1, m, ...p, v);
        break;
      }
    }
  }
  return {
    element: e,
    didFindOccurrence: !0
  };
}, nl = (e, t) => {
  let r = e;
  for (let n = 1; n < t.length; n++) {
    const a = t[n];
    r = r.elements[a];
  }
  return r;
}, xm = (e, t) => nl(e, t.slice(0, t.length - 1)), Sm = (e) => e[e.length - 1], Hi = {
  DOCUMENT: "file",
  PARAGRAPH: "paragraph"
}, Wi = new Jo(), Em = new Uint8Array([255, 254]), Tm = new Uint8Array([254, 255]), zi = (e, t) => {
  if (e.length !== t.length) return !1;
  for (let r = 0; r < e.length; r++) if (e[r] !== t[r]) return !1;
  return !0;
}, P1 = (function() {
  var e = Qa(function* ({ outputType: t, data: r, patches: n, keepOriginalStyles: a, placeholderDelimiters: i = {
    start: "{{",
    end: "}}"
  }, recursive: s = !0 }) {
    const o = r instanceof ar.default ? r : yield ar.default.loadAsync(r), l = /* @__PURE__ */ new Map(), u = { Media: new Xo() }, h = /* @__PURE__ */ new Map(), m = [], d = [];
    let p = !1;
    const v = /* @__PURE__ */ new Map();
    for (const [C, I] of Object.entries(o.files)) {
      const b = yield I.async("uint8array"), g = b.slice(0, 2);
      if (zi(g, Em) || zi(g, Tm)) {
        v.set(C, b);
        continue;
      }
      if (!C.endsWith(".xml") && !C.endsWith(".rels")) {
        v.set(C, b);
        continue;
      }
      const R = Bn(yield I.async("text"));
      if (C === "word/document.xml") {
        var y;
        const D = (y = R.elements) === null || y === void 0 ? void 0 : y.find((k) => k.name === "w:document");
        if (D && D.attributes) {
          for (const k of [
            "mc",
            "wp",
            "r",
            "w15",
            "m"
          ]) D.attributes[`xmlns:${k}`] = Sa[k];
          D.attributes["mc:Ignorable"] = `${D.attributes["mc:Ignorable"] || ""} w15`.trim();
        }
      }
      if (C.startsWith("word/") && !C.endsWith(".xml.rels")) {
        const D = {
          file: u,
          viewWrapper: { Relationships: { addRelationship: (L, W, A, z) => {
            d.push({
              key: C,
              hyperlink: {
                id: L,
                link: A
              }
            });
          } } },
          stack: []
        };
        if (l.set(C, D), !i?.start.trim() || !i?.end.trim()) throw new Error("Both start and end delimiters must be non-empty strings.");
        const { start: k, end: j } = i;
        for (const [L, W] of Object.entries(n)) {
          const A = `${k}${L}${j}`;
          for (; ; ) {
            const { didFindOccurrence: z } = bm({
              json: R,
              patch: fe(fe({}, W), {}, { children: W.children.map((Z) => {
                if (Z instanceof No) {
                  const q = new Pn(Z.options.children, yo());
                  return d.push({
                    key: C,
                    hyperlink: {
                      id: q.linkId,
                      link: Z.options.link
                    }
                  }), q;
                } else return Z;
              }) }),
              patchText: A,
              context: D,
              keepOriginalStyles: a
            });
            if (!s || !z) break;
          }
        }
        const Q = Wi.getMediaData(JSON.stringify(R), D.file.Media);
        Q.length > 0 && (p = !0, m.push({
          key: C,
          mediaDatas: Q
        }));
      }
      h.set(C, R);
    }
    for (const { key: C, mediaDatas: I } of m) {
      var w;
      const b = `word/_rels/${C.split("/").pop()}.rels`, g = (w = h.get(b)) !== null && w !== void 0 ? w : ji();
      h.set(b, g);
      const R = hm(g), D = Wi.replace(JSON.stringify(h.get(C)), I, R);
      h.set(C, JSON.parse(D));
      for (let k = 0; k < I.length; k++) {
        const { fileName: j } = I[k];
        Mi(g, R + k, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${j}`);
      }
    }
    for (const { key: C, hyperlink: I } of d) {
      var S;
      const b = `word/_rels/${C.split("/").pop()}.rels`, g = (S = h.get(b)) !== null && S !== void 0 ? S : ji();
      h.set(b, g), Mi(g, I.id, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", I.link, Oo.EXTERNAL);
    }
    if (p) {
      const C = h.get("[Content_Types].xml");
      if (!C) throw new Error("Could not find content types file");
      er(C, "image/png", "png"), er(C, "image/jpeg", "jpeg"), er(C, "image/jpeg", "jpg"), er(C, "image/bmp", "bmp"), er(C, "image/gif", "gif"), er(C, "image/svg+xml", "svg");
    }
    const T = new ar.default();
    for (const [C, I] of h) {
      const b = _m(I);
      T.file(C, hn(b));
    }
    for (const [C, I] of v) T.file(C, I);
    for (const { data: C, fileName: I } of u.Media.Array) T.file(`word/media/${I}`, C);
    return T.generateAsync({
      type: t,
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    });
  });
  return function(r) {
    return e.apply(this, arguments);
  };
})(), _m = (e) => (0, Nn.js2xml)(e, { attributeValueFn: (t) => String(t).replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") }), ji = () => ({
  declaration: { attributes: {
    version: "1.0",
    encoding: "UTF-8",
    standalone: "yes"
  } },
  elements: [{
    type: "element",
    name: "Relationships",
    attributes: { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" },
    elements: []
  }]
}), U1 = (function() {
  var e = Qa(function* ({ data: t }) {
    const r = t instanceof ar.default ? t : yield ar.default.loadAsync(t), n = /* @__PURE__ */ new Set();
    for (const [a, i] of Object.entries(r.files))
      !a.endsWith(".xml") && !a.endsWith(".rels") || a.startsWith("word/") && !a.endsWith(".xml.rels") && rl(Bn(yield i.async("text"))).forEach((s) => km(s.text).forEach((o) => n.add(o)));
    return Array.from(n);
  });
  return function(r) {
    return e.apply(this, arguments);
  };
})(), km = (e) => {
  var t;
  const r = /* @__PURE__ */ new RegExp("(?<=\\{\\{).+?(?=\\}\\})", "gs");
  return (t = e.match(r)) !== null && t !== void 0 ? t : [];
}, ti = /* @__PURE__ */ mu(((e, t) => {
  t.exports = {};
}));
String.prototype.codePointAt || (function() {
  var e = (function() {
    try {
      var r = {}, n = Object.defineProperty, a = n(r, r, r) && n;
    } catch {
    }
    return a;
  })(), t = function(r) {
    if (this == null) throw TypeError();
    var n = String(this), a = n.length, i = r ? Number(r) : 0;
    if (i != i && (i = 0), !(i < 0 || i >= a)) {
      var s = n.charCodeAt(i), o;
      return s >= 55296 && s <= 56319 && a > i + 1 && (o = n.charCodeAt(i + 1), o >= 56320 && o <= 57343) ? (s - 55296) * 1024 + o - 56320 + 65536 : s;
    }
  };
  e ? e(String.prototype, "codePointAt", {
    value: t,
    configurable: !0,
    writable: !0
  }) : String.prototype.codePointAt = t;
})();
var ri = 0, al = -3;
function Nr() {
  this.table = new Uint16Array(16), this.trans = new Uint16Array(288);
}
function Am(e, t) {
  this.source = e, this.sourceIndex = 0, this.tag = 0, this.bitcount = 0, this.dest = t, this.destLen = 0, this.ltree = new Nr(), this.dtree = new Nr();
}
var il = new Nr(), sl = new Nr(), ni = new Uint8Array(30), ai = new Uint16Array(30), ol = new Uint8Array(30), ll = new Uint16Array(30), Rm = new Uint8Array([
  16,
  17,
  18,
  0,
  8,
  7,
  9,
  6,
  10,
  5,
  11,
  4,
  12,
  3,
  13,
  2,
  14,
  1,
  15
]), Vi = new Nr(), nt = new Uint8Array(320);
function ul(e, t, r, n) {
  var a, i;
  for (a = 0; a < r; ++a) e[a] = 0;
  for (a = 0; a < 30 - r; ++a) e[a + r] = a / r | 0;
  for (i = n, a = 0; a < 30; ++a)
    t[a] = i, i += 1 << e[a];
}
function Cm(e, t) {
  var r;
  for (r = 0; r < 7; ++r) e.table[r] = 0;
  for (e.table[7] = 24, e.table[8] = 152, e.table[9] = 112, r = 0; r < 24; ++r) e.trans[r] = 256 + r;
  for (r = 0; r < 144; ++r) e.trans[24 + r] = r;
  for (r = 0; r < 8; ++r) e.trans[168 + r] = 280 + r;
  for (r = 0; r < 112; ++r) e.trans[176 + r] = 144 + r;
  for (r = 0; r < 5; ++r) t.table[r] = 0;
  for (t.table[5] = 32, r = 0; r < 32; ++r) t.trans[r] = r;
}
var qi = new Uint16Array(16);
function sa(e, t, r, n) {
  var a, i;
  for (a = 0; a < 16; ++a) e.table[a] = 0;
  for (a = 0; a < n; ++a) e.table[t[r + a]]++;
  for (e.table[0] = 0, i = 0, a = 0; a < 16; ++a)
    qi[a] = i, i += e.table[a];
  for (a = 0; a < n; ++a) t[r + a] && (e.trans[qi[t[r + a]]++] = a);
}
function Om(e) {
  e.bitcount-- || (e.tag = e.source[e.sourceIndex++], e.bitcount = 7);
  var t = e.tag & 1;
  return e.tag >>>= 1, t;
}
function ot(e, t, r) {
  if (!t) return r;
  for (; e.bitcount < 24; )
    e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
  var n = e.tag & 65535 >>> 16 - t;
  return e.tag >>>= t, e.bitcount -= t, n + r;
}
function Ea(e, t) {
  for (; e.bitcount < 24; )
    e.tag |= e.source[e.sourceIndex++] << e.bitcount, e.bitcount += 8;
  var r = 0, n = 0, a = 0, i = e.tag;
  do
    n = 2 * n + (i & 1), i >>>= 1, ++a, r += t.table[a], n -= t.table[a];
  while (n >= 0);
  return e.tag = i, e.bitcount -= a, t.trans[r + n];
}
function Im(e, t, r) {
  var n, a, i, s, o, l;
  for (n = ot(e, 5, 257), a = ot(e, 5, 1), i = ot(e, 4, 4), s = 0; s < 19; ++s) nt[s] = 0;
  for (s = 0; s < i; ++s) {
    var u = ot(e, 3, 0);
    nt[Rm[s]] = u;
  }
  for (sa(Vi, nt, 0, 19), o = 0; o < n + a; ) {
    var h = Ea(e, Vi);
    switch (h) {
      case 16:
        var m = nt[o - 1];
        for (l = ot(e, 2, 3); l; --l) nt[o++] = m;
        break;
      case 17:
        for (l = ot(e, 3, 3); l; --l) nt[o++] = 0;
        break;
      case 18:
        for (l = ot(e, 7, 11); l; --l) nt[o++] = 0;
        break;
      default:
        nt[o++] = h;
        break;
    }
  }
  sa(t, nt, 0, n), sa(r, nt, n, a);
}
function Ki(e, t, r) {
  for (; ; ) {
    var n = Ea(e, t);
    if (n === 256) return ri;
    if (n < 256) e.dest[e.destLen++] = n;
    else {
      var a, i, s, o;
      for (n -= 257, a = ot(e, ni[n], ai[n]), i = Ea(e, r), s = e.destLen - ot(e, ol[i], ll[i]), o = s; o < s + a; ++o) e.dest[e.destLen++] = e.dest[o];
    }
  }
}
function Nm(e) {
  for (var t, r, n; e.bitcount > 8; )
    e.sourceIndex--, e.bitcount -= 8;
  if (t = e.source[e.sourceIndex + 1], t = 256 * t + e.source[e.sourceIndex], r = e.source[e.sourceIndex + 3], r = 256 * r + e.source[e.sourceIndex + 2], t !== (~r & 65535)) return al;
  for (e.sourceIndex += 4, n = t; n; --n) e.dest[e.destLen++] = e.source[e.sourceIndex++];
  return e.bitcount = 0, ri;
}
function Lm(e, t) {
  var r = new Am(e, t), n, a, i;
  do {
    switch (n = Om(r), a = ot(r, 2, 0), a) {
      case 0:
        i = Nm(r);
        break;
      case 1:
        i = Ki(r, il, sl);
        break;
      case 2:
        Im(r, r.ltree, r.dtree), i = Ki(r, r.ltree, r.dtree);
        break;
      default:
        i = al;
    }
    if (i !== ri) throw new Error("Data error");
  } while (!n);
  return r.destLen < r.dest.length ? typeof r.dest.slice == "function" ? r.dest.slice(0, r.destLen) : r.dest.subarray(0, r.destLen) : r.dest;
}
Cm(il, sl);
ul(ni, ai, 4, 3);
ul(ol, ll, 2, 1);
ni[28] = 0;
ai[28] = 258;
var Dm = Lm;
function tr(e, t, r, n, a) {
  return Math.pow(1 - a, 3) * e + 3 * Math.pow(1 - a, 2) * a * t + 3 * (1 - a) * Math.pow(a, 2) * r + Math.pow(a, 3) * n;
}
function St() {
  this.x1 = NaN, this.y1 = NaN, this.x2 = NaN, this.y2 = NaN;
}
St.prototype.isEmpty = function() {
  return isNaN(this.x1) || isNaN(this.y1) || isNaN(this.x2) || isNaN(this.y2);
};
St.prototype.addPoint = function(e, t) {
  typeof e == "number" && ((isNaN(this.x1) || isNaN(this.x2)) && (this.x1 = e, this.x2 = e), e < this.x1 && (this.x1 = e), e > this.x2 && (this.x2 = e)), typeof t == "number" && ((isNaN(this.y1) || isNaN(this.y2)) && (this.y1 = t, this.y2 = t), t < this.y1 && (this.y1 = t), t > this.y2 && (this.y2 = t));
};
St.prototype.addX = function(e) {
  this.addPoint(e, null);
};
St.prototype.addY = function(e) {
  this.addPoint(null, e);
};
St.prototype.addBezier = function(e, t, r, n, a, i, s, o) {
  var l = [e, t], u = [r, n], h = [a, i], m = [s, o];
  this.addPoint(e, t), this.addPoint(s, o);
  for (var d = 0; d <= 1; d++) {
    var p = 6 * l[d] - 12 * u[d] + 6 * h[d], v = -3 * l[d] + 9 * u[d] - 9 * h[d] + 3 * m[d], y = 3 * u[d] - 3 * l[d];
    if (v === 0) {
      if (p === 0) continue;
      var w = -y / p;
      0 < w && w < 1 && (d === 0 && this.addX(tr(l[d], u[d], h[d], m[d], w)), d === 1 && this.addY(tr(l[d], u[d], h[d], m[d], w)));
      continue;
    }
    var S = Math.pow(p, 2) - 4 * y * v;
    if (!(S < 0)) {
      var T = (-p + Math.sqrt(S)) / (2 * v);
      0 < T && T < 1 && (d === 0 && this.addX(tr(l[d], u[d], h[d], m[d], T)), d === 1 && this.addY(tr(l[d], u[d], h[d], m[d], T)));
      var C = (-p - Math.sqrt(S)) / (2 * v);
      0 < C && C < 1 && (d === 0 && this.addX(tr(l[d], u[d], h[d], m[d], C)), d === 1 && this.addY(tr(l[d], u[d], h[d], m[d], C)));
    }
  }
};
St.prototype.addQuad = function(e, t, r, n, a, i) {
  var s = e + 0.6666666666666666 * (r - e), o = t + 2 / 3 * (n - t), l = s + 1 / 3 * (a - e), u = o + 1 / 3 * (i - t);
  this.addBezier(e, t, s, o, l, u, a, i);
};
function Fe() {
  this.commands = [], this.fill = "black", this.stroke = null, this.strokeWidth = 1;
}
Fe.prototype.moveTo = function(e, t) {
  this.commands.push({
    type: "M",
    x: e,
    y: t
  });
};
Fe.prototype.lineTo = function(e, t) {
  this.commands.push({
    type: "L",
    x: e,
    y: t
  });
};
Fe.prototype.curveTo = Fe.prototype.bezierCurveTo = function(e, t, r, n, a, i) {
  this.commands.push({
    type: "C",
    x1: e,
    y1: t,
    x2: r,
    y2: n,
    x: a,
    y: i
  });
};
Fe.prototype.quadTo = Fe.prototype.quadraticCurveTo = function(e, t, r, n) {
  this.commands.push({
    type: "Q",
    x1: e,
    y1: t,
    x: r,
    y: n
  });
};
Fe.prototype.close = Fe.prototype.closePath = function() {
  this.commands.push({ type: "Z" });
};
Fe.prototype.extend = function(e) {
  if (e.commands) e = e.commands;
  else if (e instanceof St) {
    var t = e;
    this.moveTo(t.x1, t.y1), this.lineTo(t.x2, t.y1), this.lineTo(t.x2, t.y2), this.lineTo(t.x1, t.y2), this.close();
    return;
  }
  Array.prototype.push.apply(this.commands, e);
};
Fe.prototype.getBoundingBox = function() {
  for (var e = new St(), t = 0, r = 0, n = 0, a = 0, i = 0; i < this.commands.length; i++) {
    var s = this.commands[i];
    switch (s.type) {
      case "M":
        e.addPoint(s.x, s.y), t = n = s.x, r = a = s.y;
        break;
      case "L":
        e.addPoint(s.x, s.y), n = s.x, a = s.y;
        break;
      case "Q":
        e.addQuad(n, a, s.x1, s.y1, s.x, s.y), n = s.x, a = s.y;
        break;
      case "C":
        e.addBezier(n, a, s.x1, s.y1, s.x2, s.y2, s.x, s.y), n = s.x, a = s.y;
        break;
      case "Z":
        n = t, a = r;
        break;
      default:
        throw new Error("Unexpected path command " + s.type);
    }
  }
  return e.isEmpty() && e.addPoint(0, 0), e;
};
Fe.prototype.draw = function(e) {
  e.beginPath();
  for (var t = 0; t < this.commands.length; t += 1) {
    var r = this.commands[t];
    r.type === "M" ? e.moveTo(r.x, r.y) : r.type === "L" ? e.lineTo(r.x, r.y) : r.type === "C" ? e.bezierCurveTo(r.x1, r.y1, r.x2, r.y2, r.x, r.y) : r.type === "Q" ? e.quadraticCurveTo(r.x1, r.y1, r.x, r.y) : r.type === "Z" && e.closePath();
  }
  this.fill && (e.fillStyle = this.fill, e.fill()), this.stroke && (e.strokeStyle = this.stroke, e.lineWidth = this.strokeWidth, e.stroke());
};
Fe.prototype.toPathData = function(e) {
  e = e !== void 0 ? e : 2;
  function t(s) {
    return Math.round(s) === s ? "" + Math.round(s) : s.toFixed(e);
  }
  function r() {
    for (var s = arguments, o = "", l = 0; l < arguments.length; l += 1) {
      var u = s[l];
      u >= 0 && l > 0 && (o += " "), o += t(u);
    }
    return o;
  }
  for (var n = "", a = 0; a < this.commands.length; a += 1) {
    var i = this.commands[a];
    i.type === "M" ? n += "M" + r(i.x, i.y) : i.type === "L" ? n += "L" + r(i.x, i.y) : i.type === "C" ? n += "C" + r(i.x1, i.y1, i.x2, i.y2, i.x, i.y) : i.type === "Q" ? n += "Q" + r(i.x1, i.y1, i.x, i.y) : i.type === "Z" && (n += "Z");
  }
  return n;
};
Fe.prototype.toSVG = function(e) {
  var t = '<path d="';
  return t += this.toPathData(e), t += '"', this.fill && this.fill !== "black" && (this.fill === null ? t += ' fill="none"' : t += ' fill="' + this.fill + '"'), this.stroke && (t += ' stroke="' + this.stroke + '" stroke-width="' + this.strokeWidth + '"'), t += "/>", t;
};
Fe.prototype.toDOMElement = function(e) {
  var t = this.toPathData(e), r = document.createElementNS("http://www.w3.org/2000/svg", "path");
  return r.setAttribute("d", t), r;
};
function cl(e) {
  throw new Error(e);
}
function $i(e, t) {
  e || cl(t);
}
var Ee = {
  fail: cl,
  argument: $i,
  assert: $i
}, Xi = 32768, Yi = 2147483648, fr = {}, me = {}, Te = {};
function et(e) {
  return function() {
    return e;
  };
}
me.BYTE = function(e) {
  return Ee.argument(e >= 0 && e <= 255, "Byte value should be between 0 and 255."), [e];
};
Te.BYTE = et(1);
me.CHAR = function(e) {
  return [e.charCodeAt(0)];
};
Te.CHAR = et(1);
me.CHARARRAY = function(e) {
  typeof e > "u" && (e = "", console.warn("Undefined CHARARRAY encountered and treated as an empty string. This is probably caused by a missing glyph name."));
  for (var t = [], r = 0; r < e.length; r += 1) t[r] = e.charCodeAt(r);
  return t;
};
Te.CHARARRAY = function(e) {
  return typeof e > "u" ? 0 : e.length;
};
me.USHORT = function(e) {
  return [e >> 8 & 255, e & 255];
};
Te.USHORT = et(2);
me.SHORT = function(e) {
  return e >= Xi && (e = -(2 * Xi - e)), [e >> 8 & 255, e & 255];
};
Te.SHORT = et(2);
me.UINT24 = function(e) {
  return [
    e >> 16 & 255,
    e >> 8 & 255,
    e & 255
  ];
};
Te.UINT24 = et(3);
me.ULONG = function(e) {
  return [
    e >> 24 & 255,
    e >> 16 & 255,
    e >> 8 & 255,
    e & 255
  ];
};
Te.ULONG = et(4);
me.LONG = function(e) {
  return e >= Yi && (e = -(2 * Yi - e)), [
    e >> 24 & 255,
    e >> 16 & 255,
    e >> 8 & 255,
    e & 255
  ];
};
Te.LONG = et(4);
me.FIXED = me.ULONG;
Te.FIXED = Te.ULONG;
me.FWORD = me.SHORT;
Te.FWORD = Te.SHORT;
me.UFWORD = me.USHORT;
Te.UFWORD = Te.USHORT;
me.LONGDATETIME = function(e) {
  return [
    0,
    0,
    0,
    0,
    e >> 24 & 255,
    e >> 16 & 255,
    e >> 8 & 255,
    e & 255
  ];
};
Te.LONGDATETIME = et(8);
me.TAG = function(e) {
  return Ee.argument(e.length === 4, "Tag should be exactly 4 ASCII characters."), [
    e.charCodeAt(0),
    e.charCodeAt(1),
    e.charCodeAt(2),
    e.charCodeAt(3)
  ];
};
Te.TAG = et(4);
me.Card8 = me.BYTE;
Te.Card8 = Te.BYTE;
me.Card16 = me.USHORT;
Te.Card16 = Te.USHORT;
me.OffSize = me.BYTE;
Te.OffSize = Te.BYTE;
me.SID = me.USHORT;
Te.SID = Te.USHORT;
me.NUMBER = function(e) {
  return e >= -107 && e <= 107 ? [e + 139] : e >= 108 && e <= 1131 ? (e = e - 108, [(e >> 8) + 247, e & 255]) : e >= -1131 && e <= -108 ? (e = -e - 108, [(e >> 8) + 251, e & 255]) : e >= -32768 && e <= 32767 ? me.NUMBER16(e) : me.NUMBER32(e);
};
Te.NUMBER = function(e) {
  return me.NUMBER(e).length;
};
me.NUMBER16 = function(e) {
  return [
    28,
    e >> 8 & 255,
    e & 255
  ];
};
Te.NUMBER16 = et(3);
me.NUMBER32 = function(e) {
  return [
    29,
    e >> 24 & 255,
    e >> 16 & 255,
    e >> 8 & 255,
    e & 255
  ];
};
Te.NUMBER32 = et(5);
me.REAL = function(e) {
  var t = e.toString(), r = /\.(\d*?)(?:9{5,20}|0{5,20})\d{0,2}(?:e(.+)|$)/.exec(t);
  if (r) {
    var n = parseFloat("1e" + ((r[2] ? +r[2] : 0) + r[1].length));
    t = (Math.round(e * n) / n).toString();
  }
  for (var a = "", i = 0, s = t.length; i < s; i += 1) {
    var o = t[i];
    o === "e" ? a += t[++i] === "-" ? "c" : "b" : o === "." ? a += "a" : o === "-" ? a += "e" : a += o;
  }
  a += a.length & 1 ? "f" : "ff";
  for (var l = [30], u = 0, h = a.length; u < h; u += 2) l.push(parseInt(a.substr(u, 2), 16));
  return l;
};
Te.REAL = function(e) {
  return me.REAL(e).length;
};
me.NAME = me.CHARARRAY;
Te.NAME = Te.CHARARRAY;
me.STRING = me.CHARARRAY;
Te.STRING = Te.CHARARRAY;
fr.UTF8 = function(e, t, r) {
  for (var n = [], a = r, i = 0; i < a; i++, t += 1) n[i] = e.getUint8(t);
  return String.fromCharCode.apply(null, n);
};
fr.UTF16 = function(e, t, r) {
  for (var n = [], a = r / 2, i = 0; i < a; i++, t += 2) n[i] = e.getUint16(t);
  return String.fromCharCode.apply(null, n);
};
me.UTF16 = function(e) {
  for (var t = [], r = 0; r < e.length; r += 1) {
    var n = e.charCodeAt(r);
    t[t.length] = n >> 8 & 255, t[t.length] = n & 255;
  }
  return t;
};
Te.UTF16 = function(e) {
  return e.length * 2;
};
var Ta = {
  "x-mac-croatian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®Š™´¨≠ŽØ∞±≤≥∆µ∂∑∏š∫ªºΩžø¿¡¬√ƒ≈Ć«Č… ÀÃÕŒœĐ—“”‘’÷◊©⁄€‹›Æ»–·‚„‰ÂćÁčÈÍÎÏÌÓÔđÒÚÛÙıˆ˜¯πË˚¸Êæˇ",
  "x-mac-cyrillic": "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ†°Ґ£§•¶І®©™Ђђ≠Ѓѓ∞±≤≥іµґЈЄєЇїЉљЊњјЅ¬√ƒ≈∆«»… ЋћЌќѕ–—“”‘’÷„ЎўЏџ№Ёёяабвгдежзийклмнопрстуфхцчшщъыьэю",
  "x-mac-gaelic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØḂ±≤≥ḃĊċḊḋḞḟĠġṀæøṁṖṗɼƒſṠ«»… ÀÃÕŒœ–—“”‘’ṡẛÿŸṪ€‹›Ŷŷṫ·Ỳỳ⁊ÂÊÁËÈÍÎÏÌÓÔ♣ÒÚÛÙıÝýŴŵẄẅẀẁẂẃ",
  "x-mac-greek": "Ä¹²É³ÖÜ΅àâä΄¨çéèêë£™îï•½‰ôö¦€ùûü†ΓΔΘΛΞΠß®©ΣΪ§≠°·Α±≤≥¥ΒΕΖΗΙΚΜΦΫΨΩάΝ¬ΟΡ≈Τ«»… ΥΧΆΈœ–―“”‘’÷ΉΊΌΎέήίόΏύαβψδεφγηιξκλμνοπώρστθωςχυζϊϋΐΰ­",
  "x-mac-icelandic": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûüÝ°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€ÐðÞþý·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
  "x-mac-inuit": "ᐃᐄᐅᐆᐊᐋᐱᐲᐳᐴᐸᐹᑉᑎᑏᑐᑑᑕᑖᑦᑭᑮᑯᑰᑲᑳᒃᒋᒌᒍᒎᒐᒑ°ᒡᒥᒦ•¶ᒧ®©™ᒨᒪᒫᒻᓂᓃᓄᓅᓇᓈᓐᓯᓰᓱᓲᓴᓵᔅᓕᓖᓗᓘᓚᓛᓪᔨᔩᔪᔫᔭ… ᔮᔾᕕᕖᕗ–—“”‘’ᕘᕙᕚᕝᕆᕇᕈᕉᕋᕌᕐᕿᖀᖁᖂᖃᖄᖅᖏᖐᖑᖒᖓᖔᖕᙱᙲᙳᙴᙵᙶᖖᖠᖡᖢᖣᖤᖥᖦᕼŁł",
  "x-mac-ce": "ÄĀāÉĄÖÜáąČäčĆćéŹźĎíďĒēĖóėôöõúĚěü†°Ę£§•¶ß®©™ę¨≠ģĮįĪ≤≥īĶ∂∑łĻļĽľĹĺŅņŃ¬√ńŇ∆«»… ňŐÕőŌ–—“”‘’÷◊ōŔŕŘ‹›řŖŗŠ‚„šŚśÁŤťÍŽžŪÓÔūŮÚůŰűŲųÝýķŻŁżĢˇ",
  macintosh: "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›ﬁﬂ‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
  "x-mac-romanian": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ĂȘ∞±≤≥¥µ∂∑∏π∫ªºΩăș¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸ⁄€‹›Țț‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙıˆ˜¯˘˙˚¸˝˛ˇ",
  "x-mac-turkish": "ÄÅÇÉÑÖÜáàâäãåçéèêëíìîïñóòôöõúùûü†°¢£§•¶ß®©™´¨≠ÆØ∞±≤≥¥µ∂∑∏π∫ªºΩæø¿¡¬√ƒ≈∆«»… ÀÃÕŒœ–—“”‘’÷◊ÿŸĞğİıŞş‡·‚„‰ÂÊÁËÈÍÎÏÌÓÔÒÚÛÙˆ˜¯˘˙˚¸˝˛ˇ"
};
fr.MACSTRING = function(e, t, r, n) {
  var a = Ta[n];
  if (a !== void 0) {
    for (var i = "", s = 0; s < r; s++) {
      var o = e.getUint8(t + s);
      o <= 127 ? i += String.fromCharCode(o) : i += a[o & 127];
    }
    return i;
  }
};
var nn = typeof WeakMap == "function" && /* @__PURE__ */ new WeakMap(), an, Fm = function(e) {
  if (!an) {
    an = {};
    for (var t in Ta) an[t] = new String(t);
  }
  var r = an[e];
  if (r !== void 0) {
    if (nn) {
      var n = nn.get(r);
      if (n !== void 0) return n;
    }
    var a = Ta[e];
    if (a !== void 0) {
      for (var i = {}, s = 0; s < a.length; s++) i[a.charCodeAt(s)] = s + 128;
      return nn && nn.set(r, i), i;
    }
  }
};
me.MACSTRING = function(e, t) {
  var r = Fm(t);
  if (r !== void 0) {
    for (var n = [], a = 0; a < e.length; a++) {
      var i = e.charCodeAt(a);
      if (i >= 128 && (i = r[i], i === void 0))
        return;
      n[a] = i;
    }
    return n;
  }
};
Te.MACSTRING = function(e, t) {
  var r = me.MACSTRING(e, t);
  return r !== void 0 ? r.length : 0;
};
function _a(e) {
  return e >= -128 && e <= 127;
}
function Pm(e, t, r) {
  for (var n = 0, a = e.length; t < a && n < 64 && e[t] === 0; )
    ++t, ++n;
  return r.push(128 | n - 1), t;
}
function Um(e, t, r) {
  for (var n = 0, a = e.length, i = t; i < a && n < 64; ) {
    var s = e[i];
    if (!_a(s) || s === 0 && i + 1 < a && e[i + 1] === 0) break;
    ++i, ++n;
  }
  r.push(n - 1);
  for (var o = t; o < i; ++o) r.push(e[o] + 256 & 255);
  return i;
}
function Bm(e, t, r) {
  for (var n = 0, a = e.length, i = t; i < a && n < 64; ) {
    var s = e[i];
    if (s === 0 || _a(s) && i + 1 < a && _a(e[i + 1])) break;
    ++i, ++n;
  }
  r.push(64 | n - 1);
  for (var o = t; o < i; ++o) {
    var l = e[o];
    r.push(l + 65536 >> 8 & 255, l + 256 & 255);
  }
  return i;
}
me.VARDELTAS = function(e) {
  for (var t = 0, r = []; t < e.length; ) {
    var n = e[t];
    n === 0 ? t = Pm(e, t, r) : n >= -128 && n <= 127 ? t = Um(e, t, r) : t = Bm(e, t, r);
  }
  return r;
};
me.INDEX = function(e) {
  for (var t = 1, r = [t], n = [], a = 0; a < e.length; a += 1) {
    var i = me.OBJECT(e[a]);
    Array.prototype.push.apply(n, i), t += i.length, r.push(t);
  }
  if (n.length === 0) return [0, 0];
  for (var s = [], o = 1 + Math.floor(Math.log(t) / Math.log(2)) / 8 | 0, l = [
    void 0,
    me.BYTE,
    me.USHORT,
    me.UINT24,
    me.ULONG
  ][o], u = 0; u < r.length; u += 1) {
    var h = l(r[u]);
    Array.prototype.push.apply(s, h);
  }
  return Array.prototype.concat(me.Card16(e.length), me.OffSize(o), s, n);
};
Te.INDEX = function(e) {
  return me.INDEX(e).length;
};
me.DICT = function(e) {
  for (var t = [], r = Object.keys(e), n = r.length, a = 0; a < n; a += 1) {
    var i = parseInt(r[a], 0), s = e[i];
    t = t.concat(me.OPERAND(s.value, s.type)), t = t.concat(me.OPERATOR(i));
  }
  return t;
};
Te.DICT = function(e) {
  return me.DICT(e).length;
};
me.OPERATOR = function(e) {
  return e < 1200 ? [e] : [12, e - 1200];
};
me.OPERAND = function(e, t) {
  var r = [];
  if (Array.isArray(t)) for (var n = 0; n < t.length; n += 1)
    Ee.argument(e.length === t.length, "Not enough arguments given for type" + t), r = r.concat(me.OPERAND(e[n], t[n]));
  else if (t === "SID") r = r.concat(me.NUMBER(e));
  else if (t === "offset") r = r.concat(me.NUMBER32(e));
  else if (t === "number") r = r.concat(me.NUMBER(e));
  else if (t === "real") r = r.concat(me.REAL(e));
  else throw new Error("Unknown operand type " + t);
  return r;
};
me.OP = me.BYTE;
Te.OP = Te.BYTE;
var sn = typeof WeakMap == "function" && /* @__PURE__ */ new WeakMap();
me.CHARSTRING = function(e) {
  if (sn) {
    var t = sn.get(e);
    if (t !== void 0) return t;
  }
  for (var r = [], n = e.length, a = 0; a < n; a += 1) {
    var i = e[a];
    r = r.concat(me[i.type](i.value));
  }
  return sn && sn.set(e, r), r;
};
Te.CHARSTRING = function(e) {
  return me.CHARSTRING(e).length;
};
me.OBJECT = function(e) {
  var t = me[e.type];
  return Ee.argument(t !== void 0, "No encoding function for type " + e.type), t(e.value);
};
Te.OBJECT = function(e) {
  var t = Te[e.type];
  return Ee.argument(t !== void 0, "No sizeOf function for type " + e.type), t(e.value);
};
me.TABLE = function(e) {
  for (var t = [], r = e.fields.length, n = [], a = [], i = 0; i < r; i += 1) {
    var s = e.fields[i], o = me[s.type];
    Ee.argument(o !== void 0, "No encoding function for field type " + s.type + " (" + s.name + ")");
    var l = e[s.name];
    l === void 0 && (l = s.value);
    var u = o(l);
    s.type === "TABLE" ? (a.push(t.length), t = t.concat([0, 0]), n.push(u)) : t = t.concat(u);
  }
  for (var h = 0; h < n.length; h += 1) {
    var m = a[h], d = t.length;
    Ee.argument(d < 65536, "Table " + e.tableName + " too big."), t[m] = d >> 8, t[m + 1] = d & 255, t = t.concat(n[h]);
  }
  return t;
};
Te.TABLE = function(e) {
  for (var t = 0, r = e.fields.length, n = 0; n < r; n += 1) {
    var a = e.fields[n], i = Te[a.type];
    Ee.argument(i !== void 0, "No sizeOf function for field type " + a.type + " (" + a.name + ")");
    var s = e[a.name];
    s === void 0 && (s = a.value), t += i(s), a.type === "TABLE" && (t += 2);
  }
  return t;
};
me.RECORD = me.TABLE;
Te.RECORD = Te.TABLE;
me.LITERAL = function(e) {
  return e;
};
Te.LITERAL = function(e) {
  return e.length;
};
function Ue(e, t, r) {
  if (t.length && (t[0].name !== "coverageFormat" || t[0].value === 1)) for (var n = 0; n < t.length; n += 1) {
    var a = t[n];
    this[a.name] = a.value;
  }
  if (this.tableName = e, this.fields = t, r)
    for (var i = Object.keys(r), s = 0; s < i.length; s += 1) {
      var o = i[s], l = r[o];
      this[o] !== void 0 && (this[o] = l);
    }
}
Ue.prototype.encode = function() {
  return me.TABLE(this);
};
Ue.prototype.sizeOf = function() {
  return Te.TABLE(this);
};
function Lr(e, t, r) {
  r === void 0 && (r = t.length);
  var n = new Array(t.length + 1);
  n[0] = {
    name: e + "Count",
    type: "USHORT",
    value: r
  };
  for (var a = 0; a < t.length; a++) n[a + 1] = {
    name: e + a,
    type: "USHORT",
    value: t[a]
  };
  return n;
}
function ka(e, t, r) {
  var n = t.length, a = new Array(n + 1);
  a[0] = {
    name: e + "Count",
    type: "USHORT",
    value: n
  };
  for (var i = 0; i < n; i++) a[i + 1] = {
    name: e + i,
    type: "TABLE",
    value: r(t[i], i)
  };
  return a;
}
function Dr(e, t, r) {
  var n = t.length, a = [];
  a[0] = {
    name: e + "Count",
    type: "USHORT",
    value: n
  };
  for (var i = 0; i < n; i++) a = a.concat(r(t[i], i));
  return a;
}
function bn(e) {
  e.format === 1 ? Ue.call(this, "coverageTable", [{
    name: "coverageFormat",
    type: "USHORT",
    value: 1
  }].concat(Lr("glyph", e.glyphs))) : e.format === 2 ? Ue.call(this, "coverageTable", [{
    name: "coverageFormat",
    type: "USHORT",
    value: 2
  }].concat(Dr("rangeRecord", e.ranges, function(t) {
    return [
      {
        name: "startGlyphID",
        type: "USHORT",
        value: t.start
      },
      {
        name: "endGlyphID",
        type: "USHORT",
        value: t.end
      },
      {
        name: "startCoverageIndex",
        type: "USHORT",
        value: t.index
      }
    ];
  }))) : Ee.assert(!1, "Coverage format must be 1 or 2.");
}
bn.prototype = Object.create(Ue.prototype);
bn.prototype.constructor = bn;
function xn(e) {
  Ue.call(this, "scriptListTable", Dr("scriptRecord", e, function(t, r) {
    var n = t.script, a = n.defaultLangSys;
    return Ee.assert(!!a, "Unable to write GSUB: script " + t.tag + " has no default language system."), [{
      name: "scriptTag" + r,
      type: "TAG",
      value: t.tag
    }, {
      name: "script" + r,
      type: "TABLE",
      value: new Ue("scriptTable", [{
        name: "defaultLangSys",
        type: "TABLE",
        value: new Ue("defaultLangSys", [{
          name: "lookupOrder",
          type: "USHORT",
          value: 0
        }, {
          name: "reqFeatureIndex",
          type: "USHORT",
          value: a.reqFeatureIndex
        }].concat(Lr("featureIndex", a.featureIndexes)))
      }].concat(Dr("langSys", n.langSysRecords, function(i, s) {
        var o = i.langSys;
        return [{
          name: "langSysTag" + s,
          type: "TAG",
          value: i.tag
        }, {
          name: "langSys" + s,
          type: "TABLE",
          value: new Ue("langSys", [{
            name: "lookupOrder",
            type: "USHORT",
            value: 0
          }, {
            name: "reqFeatureIndex",
            type: "USHORT",
            value: o.reqFeatureIndex
          }].concat(Lr("featureIndex", o.featureIndexes)))
        }];
      })))
    }];
  }));
}
xn.prototype = Object.create(Ue.prototype);
xn.prototype.constructor = xn;
function Sn(e) {
  Ue.call(this, "featureListTable", Dr("featureRecord", e, function(t, r) {
    var n = t.feature;
    return [{
      name: "featureTag" + r,
      type: "TAG",
      value: t.tag
    }, {
      name: "feature" + r,
      type: "TABLE",
      value: new Ue("featureTable", [{
        name: "featureParams",
        type: "USHORT",
        value: n.featureParams
      }].concat(Lr("lookupListIndex", n.lookupListIndexes)))
    }];
  }));
}
Sn.prototype = Object.create(Ue.prototype);
Sn.prototype.constructor = Sn;
function En(e, t) {
  Ue.call(this, "lookupListTable", ka("lookup", e, function(r) {
    var n = t[r.lookupType];
    return Ee.assert(!!n, "Unable to write GSUB lookup type " + r.lookupType + " tables."), new Ue("lookupTable", [{
      name: "lookupType",
      type: "USHORT",
      value: r.lookupType
    }, {
      name: "lookupFlag",
      type: "USHORT",
      value: r.lookupFlag
    }].concat(ka("subtable", r.subtables, n)));
  }));
}
En.prototype = Object.create(Ue.prototype);
En.prototype.constructor = En;
var ge = {
  Table: Ue,
  Record: Ue,
  Coverage: bn,
  ScriptList: xn,
  FeatureList: Sn,
  LookupList: En,
  ushortList: Lr,
  tableList: ka,
  recordList: Dr
};
function Zi(e, t) {
  return e.getUint8(t);
}
function Tn(e, t) {
  return e.getUint16(t, !1);
}
function Mm(e, t) {
  return e.getInt16(t, !1);
}
function ii(e, t) {
  return e.getUint32(t, !1);
}
function hl(e, t) {
  return e.getInt16(t, !1) + e.getUint16(t + 2, !1) / 65535;
}
function Gm(e, t) {
  for (var r = "", n = t; n < t + 4; n += 1) r += String.fromCharCode(e.getInt8(n));
  return r;
}
function Hm(e, t, r) {
  for (var n = 0, a = 0; a < r; a += 1)
    n <<= 8, n += e.getUint8(t + a);
  return n;
}
function Wm(e, t, r) {
  for (var n = [], a = t; a < r; a += 1) n.push(e.getUint8(a));
  return n;
}
function zm(e) {
  for (var t = "", r = 0; r < e.length; r += 1) t += String.fromCharCode(e[r]);
  return t;
}
var jm = {
  byte: 1,
  uShort: 2,
  short: 2,
  uLong: 4,
  fixed: 4,
  longDateTime: 8,
  tag: 4
};
function te(e, t) {
  this.data = e, this.offset = t, this.relativeOffset = 0;
}
te.prototype.parseByte = function() {
  var e = this.data.getUint8(this.offset + this.relativeOffset);
  return this.relativeOffset += 1, e;
};
te.prototype.parseChar = function() {
  var e = this.data.getInt8(this.offset + this.relativeOffset);
  return this.relativeOffset += 1, e;
};
te.prototype.parseCard8 = te.prototype.parseByte;
te.prototype.parseUShort = function() {
  var e = this.data.getUint16(this.offset + this.relativeOffset);
  return this.relativeOffset += 2, e;
};
te.prototype.parseCard16 = te.prototype.parseUShort;
te.prototype.parseSID = te.prototype.parseUShort;
te.prototype.parseOffset16 = te.prototype.parseUShort;
te.prototype.parseShort = function() {
  var e = this.data.getInt16(this.offset + this.relativeOffset);
  return this.relativeOffset += 2, e;
};
te.prototype.parseF2Dot14 = function() {
  var e = this.data.getInt16(this.offset + this.relativeOffset) / 16384;
  return this.relativeOffset += 2, e;
};
te.prototype.parseULong = function() {
  var e = ii(this.data, this.offset + this.relativeOffset);
  return this.relativeOffset += 4, e;
};
te.prototype.parseOffset32 = te.prototype.parseULong;
te.prototype.parseFixed = function() {
  var e = hl(this.data, this.offset + this.relativeOffset);
  return this.relativeOffset += 4, e;
};
te.prototype.parseString = function(e) {
  var t = this.data, r = this.offset + this.relativeOffset, n = "";
  this.relativeOffset += e;
  for (var a = 0; a < e; a++) n += String.fromCharCode(t.getUint8(r + a));
  return n;
};
te.prototype.parseTag = function() {
  return this.parseString(4);
};
te.prototype.parseLongDateTime = function() {
  var e = ii(this.data, this.offset + this.relativeOffset + 4);
  return e -= 2082844800, this.relativeOffset += 8, e;
};
te.prototype.parseVersion = function(e) {
  var t = Tn(this.data, this.offset + this.relativeOffset), r = Tn(this.data, this.offset + this.relativeOffset + 2);
  return this.relativeOffset += 4, e === void 0 && (e = 4096), t + r / e / 10;
};
te.prototype.skip = function(e, t) {
  t === void 0 && (t = 1), this.relativeOffset += jm[e] * t;
};
te.prototype.parseULongList = function(e) {
  e === void 0 && (e = this.parseULong());
  for (var t = new Array(e), r = this.data, n = this.offset + this.relativeOffset, a = 0; a < e; a++)
    t[a] = r.getUint32(n), n += 4;
  return this.relativeOffset += e * 4, t;
};
te.prototype.parseOffset16List = te.prototype.parseUShortList = function(e) {
  e === void 0 && (e = this.parseUShort());
  for (var t = new Array(e), r = this.data, n = this.offset + this.relativeOffset, a = 0; a < e; a++)
    t[a] = r.getUint16(n), n += 2;
  return this.relativeOffset += e * 2, t;
};
te.prototype.parseShortList = function(e) {
  for (var t = new Array(e), r = this.data, n = this.offset + this.relativeOffset, a = 0; a < e; a++)
    t[a] = r.getInt16(n), n += 2;
  return this.relativeOffset += e * 2, t;
};
te.prototype.parseByteList = function(e) {
  for (var t = new Array(e), r = this.data, n = this.offset + this.relativeOffset, a = 0; a < e; a++) t[a] = r.getUint8(n++);
  return this.relativeOffset += e, t;
};
te.prototype.parseList = function(e, t) {
  t || (t = e, e = this.parseUShort());
  for (var r = new Array(e), n = 0; n < e; n++) r[n] = t.call(this);
  return r;
};
te.prototype.parseList32 = function(e, t) {
  t || (t = e, e = this.parseULong());
  for (var r = new Array(e), n = 0; n < e; n++) r[n] = t.call(this);
  return r;
};
te.prototype.parseRecordList = function(e, t) {
  t || (t = e, e = this.parseUShort());
  for (var r = new Array(e), n = Object.keys(t), a = 0; a < e; a++) {
    for (var i = {}, s = 0; s < n.length; s++) {
      var o = n[s];
      i[o] = t[o].call(this);
    }
    r[a] = i;
  }
  return r;
};
te.prototype.parseRecordList32 = function(e, t) {
  t || (t = e, e = this.parseULong());
  for (var r = new Array(e), n = Object.keys(t), a = 0; a < e; a++) {
    for (var i = {}, s = 0; s < n.length; s++) {
      var o = n[s];
      i[o] = t[o].call(this);
    }
    r[a] = i;
  }
  return r;
};
te.prototype.parseStruct = function(e) {
  if (typeof e == "function") return e.call(this);
  for (var t = Object.keys(e), r = {}, n = 0; n < t.length; n++) {
    var a = t[n];
    r[a] = e[a].call(this);
  }
  return r;
};
te.prototype.parseValueRecord = function(e) {
  if (e === void 0 && (e = this.parseUShort()), e !== 0) {
    var t = {};
    return e & 1 && (t.xPlacement = this.parseShort()), e & 2 && (t.yPlacement = this.parseShort()), e & 4 && (t.xAdvance = this.parseShort()), e & 8 && (t.yAdvance = this.parseShort()), e & 16 && (t.xPlaDevice = void 0, this.parseShort()), e & 32 && (t.yPlaDevice = void 0, this.parseShort()), e & 64 && (t.xAdvDevice = void 0, this.parseShort()), e & 128 && (t.yAdvDevice = void 0, this.parseShort()), t;
  }
};
te.prototype.parseValueRecordList = function() {
  for (var e = this.parseUShort(), t = this.parseUShort(), r = new Array(t), n = 0; n < t; n++) r[n] = this.parseValueRecord(e);
  return r;
};
te.prototype.parsePointer = function(e) {
  var t = this.parseOffset16();
  if (t > 0) return new te(this.data, this.offset + t).parseStruct(e);
};
te.prototype.parsePointer32 = function(e) {
  var t = this.parseOffset32();
  if (t > 0) return new te(this.data, this.offset + t).parseStruct(e);
};
te.prototype.parseListOfLists = function(e) {
  for (var t = this.parseOffset16List(), r = t.length, n = this.relativeOffset, a = new Array(r), i = 0; i < r; i++) {
    var s = t[i];
    if (s === 0) {
      a[i] = void 0;
      continue;
    }
    if (this.relativeOffset = s, e) {
      for (var o = this.parseOffset16List(), l = new Array(o.length), u = 0; u < o.length; u++)
        this.relativeOffset = s + o[u], l[u] = e.call(this);
      a[i] = l;
    } else a[i] = this.parseUShortList();
  }
  return this.relativeOffset = n, a;
};
te.prototype.parseCoverage = function() {
  var e = this.offset + this.relativeOffset, t = this.parseUShort(), r = this.parseUShort();
  if (t === 1) return {
    format: 1,
    glyphs: this.parseUShortList(r)
  };
  if (t === 2) {
    for (var n = new Array(r), a = 0; a < r; a++) n[a] = {
      start: this.parseUShort(),
      end: this.parseUShort(),
      index: this.parseUShort()
    };
    return {
      format: 2,
      ranges: n
    };
  }
  throw new Error("0x" + e.toString(16) + ": Coverage format must be 1 or 2.");
};
te.prototype.parseClassDef = function() {
  var e = this.offset + this.relativeOffset, t = this.parseUShort();
  if (t === 1) return {
    format: 1,
    startGlyph: this.parseUShort(),
    classes: this.parseUShortList()
  };
  if (t === 2) return {
    format: 2,
    ranges: this.parseRecordList({
      start: te.uShort,
      end: te.uShort,
      classId: te.uShort
    })
  };
  throw new Error("0x" + e.toString(16) + ": ClassDef format must be 1 or 2.");
};
te.list = function(e, t) {
  return function() {
    return this.parseList(e, t);
  };
};
te.list32 = function(e, t) {
  return function() {
    return this.parseList32(e, t);
  };
};
te.recordList = function(e, t) {
  return function() {
    return this.parseRecordList(e, t);
  };
};
te.recordList32 = function(e, t) {
  return function() {
    return this.parseRecordList32(e, t);
  };
};
te.pointer = function(e) {
  return function() {
    return this.parsePointer(e);
  };
};
te.pointer32 = function(e) {
  return function() {
    return this.parsePointer32(e);
  };
};
te.tag = te.prototype.parseTag;
te.byte = te.prototype.parseByte;
te.uShort = te.offset16 = te.prototype.parseUShort;
te.uShortList = te.prototype.parseUShortList;
te.uLong = te.offset32 = te.prototype.parseULong;
te.uLongList = te.prototype.parseULongList;
te.struct = te.prototype.parseStruct;
te.coverage = te.prototype.parseCoverage;
te.classDef = te.prototype.parseClassDef;
var Ji = {
  reserved: te.uShort,
  reqFeatureIndex: te.uShort,
  featureIndexes: te.uShortList
};
te.prototype.parseScriptList = function() {
  return this.parsePointer(te.recordList({
    tag: te.tag,
    script: te.pointer({
      defaultLangSys: te.pointer(Ji),
      langSysRecords: te.recordList({
        tag: te.tag,
        langSys: te.pointer(Ji)
      })
    })
  })) || [];
};
te.prototype.parseFeatureList = function() {
  return this.parsePointer(te.recordList({
    tag: te.tag,
    feature: te.pointer({
      featureParams: te.offset16,
      lookupListIndexes: te.uShortList
    })
  })) || [];
};
te.prototype.parseLookupList = function(e) {
  return this.parsePointer(te.list(te.pointer(function() {
    var t = this.parseUShort();
    Ee.argument(1 <= t && t <= 9, "GPOS/GSUB lookup type " + t + " unknown.");
    var r = this.parseUShort(), n = r & 16;
    return {
      lookupType: t,
      lookupFlag: r,
      subtables: this.parseList(te.pointer(e[t])),
      markFilteringSet: n ? this.parseUShort() : void 0
    };
  }))) || [];
};
te.prototype.parseFeatureVariationsList = function() {
  return this.parsePointer32(function() {
    var e = this.parseUShort(), t = this.parseUShort();
    return Ee.argument(e === 1 && t < 1, "GPOS/GSUB feature variations table unknown."), this.parseRecordList32({
      conditionSetOffset: te.offset32,
      featureTableSubstitutionOffset: te.offset32
    });
  }) || [];
};
var we = {
  getByte: Zi,
  getCard8: Zi,
  getUShort: Tn,
  getCard16: Tn,
  getShort: Mm,
  getULong: ii,
  getFixed: hl,
  getTag: Gm,
  getOffset: Hm,
  getBytes: Wm,
  bytesToString: zm,
  Parser: te
};
function Vm(e, t) {
  t.parseUShort(), e.length = t.parseULong(), e.language = t.parseULong();
  var r;
  e.groupCount = r = t.parseULong(), e.glyphIndexMap = {};
  for (var n = 0; n < r; n += 1)
    for (var a = t.parseULong(), i = t.parseULong(), s = t.parseULong(), o = a; o <= i; o += 1)
      e.glyphIndexMap[o] = s, s++;
}
function qm(e, t, r, n, a) {
  e.length = t.parseUShort(), e.language = t.parseUShort();
  var i;
  e.segCount = i = t.parseUShort() >> 1, t.skip("uShort", 3), e.glyphIndexMap = {};
  for (var s = new we.Parser(r, n + a + 14), o = new we.Parser(r, n + a + 16 + i * 2), l = new we.Parser(r, n + a + 16 + i * 4), u = new we.Parser(r, n + a + 16 + i * 6), h = n + a + 16 + i * 8, m = 0; m < i - 1; m += 1)
    for (var d = void 0, p = s.parseUShort(), v = o.parseUShort(), y = l.parseShort(), w = u.parseUShort(), S = v; S <= p; S += 1)
      w !== 0 ? (h = u.offset + u.relativeOffset - 2, h += w, h += (S - v) * 2, d = we.getUShort(r, h), d !== 0 && (d = d + y & 65535)) : d = S + y & 65535, e.glyphIndexMap[S] = d;
}
function Km(e, t) {
  var r = {};
  r.version = we.getUShort(e, t), Ee.argument(r.version === 0, "cmap table version should be 0."), r.numTables = we.getUShort(e, t + 2);
  for (var n = -1, a = r.numTables - 1; a >= 0; a -= 1) {
    var i = we.getUShort(e, t + 4 + a * 8), s = we.getUShort(e, t + 4 + a * 8 + 2);
    if (i === 3 && (s === 0 || s === 1 || s === 10) || i === 0 && (s === 0 || s === 1 || s === 2 || s === 3 || s === 4)) {
      n = we.getULong(e, t + 4 + a * 8 + 4);
      break;
    }
  }
  if (n === -1) throw new Error("No valid cmap sub-tables found.");
  var o = new we.Parser(e, t + n);
  if (r.format = o.parseUShort(), r.format === 12) Vm(r, o);
  else if (r.format === 4) qm(r, o, e, t, n);
  else throw new Error("Only format 4 and 12 cmap tables are supported (found format " + r.format + ").");
  return r;
}
function $m(e, t, r) {
  e.segments.push({
    end: t,
    start: t,
    delta: -(t - r),
    offset: 0,
    glyphIndex: r
  });
}
function Xm(e) {
  e.segments.push({
    end: 65535,
    start: 65535,
    delta: 1,
    offset: 0
  });
}
function Ym(e) {
  var t = !0, r;
  for (r = e.length - 1; r > 0; r -= 1) if (e.get(r).unicode > 65535) {
    console.log("Adding CMAP format 12 (needed!)"), t = !1;
    break;
  }
  var n = [
    {
      name: "version",
      type: "USHORT",
      value: 0
    },
    {
      name: "numTables",
      type: "USHORT",
      value: t ? 1 : 2
    },
    {
      name: "platformID",
      type: "USHORT",
      value: 3
    },
    {
      name: "encodingID",
      type: "USHORT",
      value: 1
    },
    {
      name: "offset",
      type: "ULONG",
      value: t ? 12 : 20
    }
  ];
  t || (n = n.concat([
    {
      name: "cmap12PlatformID",
      type: "USHORT",
      value: 3
    },
    {
      name: "cmap12EncodingID",
      type: "USHORT",
      value: 10
    },
    {
      name: "cmap12Offset",
      type: "ULONG",
      value: 0
    }
  ])), n = n.concat([
    {
      name: "format",
      type: "USHORT",
      value: 4
    },
    {
      name: "cmap4Length",
      type: "USHORT",
      value: 0
    },
    {
      name: "language",
      type: "USHORT",
      value: 0
    },
    {
      name: "segCountX2",
      type: "USHORT",
      value: 0
    },
    {
      name: "searchRange",
      type: "USHORT",
      value: 0
    },
    {
      name: "entrySelector",
      type: "USHORT",
      value: 0
    },
    {
      name: "rangeShift",
      type: "USHORT",
      value: 0
    }
  ]);
  var a = new ge.Table("cmap", n);
  for (a.segments = [], r = 0; r < e.length; r += 1) {
    for (var i = e.get(r), s = 0; s < i.unicodes.length; s += 1) $m(a, i.unicodes[s], r);
    a.segments = a.segments.sort(function(S, T) {
      return S.start - T.start;
    });
  }
  Xm(a);
  var o = a.segments.length, l = 0, u = [], h = [], m = [], d = [], p = [], v = [];
  for (r = 0; r < o; r += 1) {
    var y = a.segments[r];
    y.end <= 65535 && y.start <= 65535 ? (u = u.concat({
      name: "end_" + r,
      type: "USHORT",
      value: y.end
    }), h = h.concat({
      name: "start_" + r,
      type: "USHORT",
      value: y.start
    }), m = m.concat({
      name: "idDelta_" + r,
      type: "SHORT",
      value: y.delta
    }), d = d.concat({
      name: "idRangeOffset_" + r,
      type: "USHORT",
      value: y.offset
    }), y.glyphId !== void 0 && (p = p.concat({
      name: "glyph_" + r,
      type: "USHORT",
      value: y.glyphId
    }))) : l += 1, !t && y.glyphIndex !== void 0 && (v = v.concat({
      name: "cmap12Start_" + r,
      type: "ULONG",
      value: y.start
    }), v = v.concat({
      name: "cmap12End_" + r,
      type: "ULONG",
      value: y.end
    }), v = v.concat({
      name: "cmap12Glyph_" + r,
      type: "ULONG",
      value: y.glyphIndex
    }));
  }
  if (a.segCountX2 = (o - l) * 2, a.searchRange = Math.pow(2, Math.floor(Math.log(o - l) / Math.log(2))) * 2, a.entrySelector = Math.log(a.searchRange / 2) / Math.log(2), a.rangeShift = a.segCountX2 - a.searchRange, a.fields = a.fields.concat(u), a.fields.push({
    name: "reservedPad",
    type: "USHORT",
    value: 0
  }), a.fields = a.fields.concat(h), a.fields = a.fields.concat(m), a.fields = a.fields.concat(d), a.fields = a.fields.concat(p), a.cmap4Length = 14 + u.length * 2 + 2 + h.length * 2 + m.length * 2 + d.length * 2 + p.length * 2, !t) {
    var w = 16 + v.length * 4;
    a.cmap12Offset = 20 + a.cmap4Length, a.fields = a.fields.concat([
      {
        name: "cmap12Format",
        type: "USHORT",
        value: 12
      },
      {
        name: "cmap12Reserved",
        type: "USHORT",
        value: 0
      },
      {
        name: "cmap12Length",
        type: "ULONG",
        value: w
      },
      {
        name: "cmap12Language",
        type: "ULONG",
        value: 0
      },
      {
        name: "cmap12nGroups",
        type: "ULONG",
        value: v.length / 3
      }
    ]), a.fields = a.fields.concat(v);
  }
  return a;
}
var fl = {
  parse: Km,
  make: Ym
}, pn = [
  ".notdef",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quoteright",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "quoteleft",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "exclamdown",
  "cent",
  "sterling",
  "fraction",
  "yen",
  "florin",
  "section",
  "currency",
  "quotesingle",
  "quotedblleft",
  "guillemotleft",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "endash",
  "dagger",
  "daggerdbl",
  "periodcentered",
  "paragraph",
  "bullet",
  "quotesinglbase",
  "quotedblbase",
  "quotedblright",
  "guillemotright",
  "ellipsis",
  "perthousand",
  "questiondown",
  "grave",
  "acute",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "dieresis",
  "ring",
  "cedilla",
  "hungarumlaut",
  "ogonek",
  "caron",
  "emdash",
  "AE",
  "ordfeminine",
  "Lslash",
  "Oslash",
  "OE",
  "ordmasculine",
  "ae",
  "dotlessi",
  "lslash",
  "oslash",
  "oe",
  "germandbls",
  "onesuperior",
  "logicalnot",
  "mu",
  "trademark",
  "Eth",
  "onehalf",
  "plusminus",
  "Thorn",
  "onequarter",
  "divide",
  "brokenbar",
  "degree",
  "thorn",
  "threequarters",
  "twosuperior",
  "registered",
  "minus",
  "eth",
  "multiply",
  "threesuperior",
  "copyright",
  "Aacute",
  "Acircumflex",
  "Adieresis",
  "Agrave",
  "Aring",
  "Atilde",
  "Ccedilla",
  "Eacute",
  "Ecircumflex",
  "Edieresis",
  "Egrave",
  "Iacute",
  "Icircumflex",
  "Idieresis",
  "Igrave",
  "Ntilde",
  "Oacute",
  "Ocircumflex",
  "Odieresis",
  "Ograve",
  "Otilde",
  "Scaron",
  "Uacute",
  "Ucircumflex",
  "Udieresis",
  "Ugrave",
  "Yacute",
  "Ydieresis",
  "Zcaron",
  "aacute",
  "acircumflex",
  "adieresis",
  "agrave",
  "aring",
  "atilde",
  "ccedilla",
  "eacute",
  "ecircumflex",
  "edieresis",
  "egrave",
  "iacute",
  "icircumflex",
  "idieresis",
  "igrave",
  "ntilde",
  "oacute",
  "ocircumflex",
  "odieresis",
  "ograve",
  "otilde",
  "scaron",
  "uacute",
  "ucircumflex",
  "udieresis",
  "ugrave",
  "yacute",
  "ydieresis",
  "zcaron",
  "exclamsmall",
  "Hungarumlautsmall",
  "dollaroldstyle",
  "dollarsuperior",
  "ampersandsmall",
  "Acutesmall",
  "parenleftsuperior",
  "parenrightsuperior",
  "266 ff",
  "onedotenleader",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "questionsmall",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "isuperior",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "ff",
  "ffi",
  "ffl",
  "parenleftinferior",
  "parenrightinferior",
  "Circumflexsmall",
  "hyphensuperior",
  "Gravesmall",
  "Asmall",
  "Bsmall",
  "Csmall",
  "Dsmall",
  "Esmall",
  "Fsmall",
  "Gsmall",
  "Hsmall",
  "Ismall",
  "Jsmall",
  "Ksmall",
  "Lsmall",
  "Msmall",
  "Nsmall",
  "Osmall",
  "Psmall",
  "Qsmall",
  "Rsmall",
  "Ssmall",
  "Tsmall",
  "Usmall",
  "Vsmall",
  "Wsmall",
  "Xsmall",
  "Ysmall",
  "Zsmall",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "Tildesmall",
  "exclamdownsmall",
  "centoldstyle",
  "Lslashsmall",
  "Scaronsmall",
  "Zcaronsmall",
  "Dieresissmall",
  "Brevesmall",
  "Caronsmall",
  "Dotaccentsmall",
  "Macronsmall",
  "figuredash",
  "hypheninferior",
  "Ogoneksmall",
  "Ringsmall",
  "Cedillasmall",
  "questiondownsmall",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "zerosuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior",
  "Agravesmall",
  "Aacutesmall",
  "Acircumflexsmall",
  "Atildesmall",
  "Adieresissmall",
  "Aringsmall",
  "AEsmall",
  "Ccedillasmall",
  "Egravesmall",
  "Eacutesmall",
  "Ecircumflexsmall",
  "Edieresissmall",
  "Igravesmall",
  "Iacutesmall",
  "Icircumflexsmall",
  "Idieresissmall",
  "Ethsmall",
  "Ntildesmall",
  "Ogravesmall",
  "Oacutesmall",
  "Ocircumflexsmall",
  "Otildesmall",
  "Odieresissmall",
  "OEsmall",
  "Oslashsmall",
  "Ugravesmall",
  "Uacutesmall",
  "Ucircumflexsmall",
  "Udieresissmall",
  "Yacutesmall",
  "Thornsmall",
  "Ydieresissmall",
  "001.000",
  "001.001",
  "001.002",
  "001.003",
  "Black",
  "Bold",
  "Book",
  "Light",
  "Medium",
  "Regular",
  "Roman",
  "Semibold"
], Zm = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quoteright",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "quoteleft",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "exclamdown",
  "cent",
  "sterling",
  "fraction",
  "yen",
  "florin",
  "section",
  "currency",
  "quotesingle",
  "quotedblleft",
  "guillemotleft",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "",
  "endash",
  "dagger",
  "daggerdbl",
  "periodcentered",
  "",
  "paragraph",
  "bullet",
  "quotesinglbase",
  "quotedblbase",
  "quotedblright",
  "guillemotright",
  "ellipsis",
  "perthousand",
  "",
  "questiondown",
  "",
  "grave",
  "acute",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "dieresis",
  "",
  "ring",
  "cedilla",
  "",
  "hungarumlaut",
  "ogonek",
  "caron",
  "emdash",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "AE",
  "",
  "ordfeminine",
  "",
  "",
  "",
  "",
  "Lslash",
  "Oslash",
  "OE",
  "ordmasculine",
  "",
  "",
  "",
  "",
  "",
  "ae",
  "",
  "",
  "",
  "dotlessi",
  "",
  "",
  "lslash",
  "oslash",
  "oe",
  "germandbls"
], Jm = [
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "space",
  "exclamsmall",
  "Hungarumlautsmall",
  "",
  "dollaroldstyle",
  "dollarsuperior",
  "ampersandsmall",
  "Acutesmall",
  "parenleftsuperior",
  "parenrightsuperior",
  "twodotenleader",
  "onedotenleader",
  "comma",
  "hyphen",
  "period",
  "fraction",
  "zerooldstyle",
  "oneoldstyle",
  "twooldstyle",
  "threeoldstyle",
  "fouroldstyle",
  "fiveoldstyle",
  "sixoldstyle",
  "sevenoldstyle",
  "eightoldstyle",
  "nineoldstyle",
  "colon",
  "semicolon",
  "commasuperior",
  "threequartersemdash",
  "periodsuperior",
  "questionsmall",
  "",
  "asuperior",
  "bsuperior",
  "centsuperior",
  "dsuperior",
  "esuperior",
  "",
  "",
  "isuperior",
  "",
  "",
  "lsuperior",
  "msuperior",
  "nsuperior",
  "osuperior",
  "",
  "",
  "rsuperior",
  "ssuperior",
  "tsuperior",
  "",
  "ff",
  "fi",
  "fl",
  "ffi",
  "ffl",
  "parenleftinferior",
  "",
  "parenrightinferior",
  "Circumflexsmall",
  "hyphensuperior",
  "Gravesmall",
  "Asmall",
  "Bsmall",
  "Csmall",
  "Dsmall",
  "Esmall",
  "Fsmall",
  "Gsmall",
  "Hsmall",
  "Ismall",
  "Jsmall",
  "Ksmall",
  "Lsmall",
  "Msmall",
  "Nsmall",
  "Osmall",
  "Psmall",
  "Qsmall",
  "Rsmall",
  "Ssmall",
  "Tsmall",
  "Usmall",
  "Vsmall",
  "Wsmall",
  "Xsmall",
  "Ysmall",
  "Zsmall",
  "colonmonetary",
  "onefitted",
  "rupiah",
  "Tildesmall",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "exclamdownsmall",
  "centoldstyle",
  "Lslashsmall",
  "",
  "",
  "Scaronsmall",
  "Zcaronsmall",
  "Dieresissmall",
  "Brevesmall",
  "Caronsmall",
  "",
  "Dotaccentsmall",
  "",
  "",
  "Macronsmall",
  "",
  "",
  "figuredash",
  "hypheninferior",
  "",
  "",
  "Ogoneksmall",
  "Ringsmall",
  "Cedillasmall",
  "",
  "",
  "",
  "onequarter",
  "onehalf",
  "threequarters",
  "questiondownsmall",
  "oneeighth",
  "threeeighths",
  "fiveeighths",
  "seveneighths",
  "onethird",
  "twothirds",
  "",
  "",
  "zerosuperior",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "foursuperior",
  "fivesuperior",
  "sixsuperior",
  "sevensuperior",
  "eightsuperior",
  "ninesuperior",
  "zeroinferior",
  "oneinferior",
  "twoinferior",
  "threeinferior",
  "fourinferior",
  "fiveinferior",
  "sixinferior",
  "seveninferior",
  "eightinferior",
  "nineinferior",
  "centinferior",
  "dollarinferior",
  "periodinferior",
  "commainferior",
  "Agravesmall",
  "Aacutesmall",
  "Acircumflexsmall",
  "Atildesmall",
  "Adieresissmall",
  "Aringsmall",
  "AEsmall",
  "Ccedillasmall",
  "Egravesmall",
  "Eacutesmall",
  "Ecircumflexsmall",
  "Edieresissmall",
  "Igravesmall",
  "Iacutesmall",
  "Icircumflexsmall",
  "Idieresissmall",
  "Ethsmall",
  "Ntildesmall",
  "Ogravesmall",
  "Oacutesmall",
  "Ocircumflexsmall",
  "Otildesmall",
  "Odieresissmall",
  "OEsmall",
  "Oslashsmall",
  "Ugravesmall",
  "Uacutesmall",
  "Ucircumflexsmall",
  "Udieresissmall",
  "Yacutesmall",
  "Thornsmall",
  "Ydieresissmall"
], Gt = [
  ".notdef",
  ".null",
  "nonmarkingreturn",
  "space",
  "exclam",
  "quotedbl",
  "numbersign",
  "dollar",
  "percent",
  "ampersand",
  "quotesingle",
  "parenleft",
  "parenright",
  "asterisk",
  "plus",
  "comma",
  "hyphen",
  "period",
  "slash",
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "colon",
  "semicolon",
  "less",
  "equal",
  "greater",
  "question",
  "at",
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "bracketleft",
  "backslash",
  "bracketright",
  "asciicircum",
  "underscore",
  "grave",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
  "braceleft",
  "bar",
  "braceright",
  "asciitilde",
  "Adieresis",
  "Aring",
  "Ccedilla",
  "Eacute",
  "Ntilde",
  "Odieresis",
  "Udieresis",
  "aacute",
  "agrave",
  "acircumflex",
  "adieresis",
  "atilde",
  "aring",
  "ccedilla",
  "eacute",
  "egrave",
  "ecircumflex",
  "edieresis",
  "iacute",
  "igrave",
  "icircumflex",
  "idieresis",
  "ntilde",
  "oacute",
  "ograve",
  "ocircumflex",
  "odieresis",
  "otilde",
  "uacute",
  "ugrave",
  "ucircumflex",
  "udieresis",
  "dagger",
  "degree",
  "cent",
  "sterling",
  "section",
  "bullet",
  "paragraph",
  "germandbls",
  "registered",
  "copyright",
  "trademark",
  "acute",
  "dieresis",
  "notequal",
  "AE",
  "Oslash",
  "infinity",
  "plusminus",
  "lessequal",
  "greaterequal",
  "yen",
  "mu",
  "partialdiff",
  "summation",
  "product",
  "pi",
  "integral",
  "ordfeminine",
  "ordmasculine",
  "Omega",
  "ae",
  "oslash",
  "questiondown",
  "exclamdown",
  "logicalnot",
  "radical",
  "florin",
  "approxequal",
  "Delta",
  "guillemotleft",
  "guillemotright",
  "ellipsis",
  "nonbreakingspace",
  "Agrave",
  "Atilde",
  "Otilde",
  "OE",
  "oe",
  "endash",
  "emdash",
  "quotedblleft",
  "quotedblright",
  "quoteleft",
  "quoteright",
  "divide",
  "lozenge",
  "ydieresis",
  "Ydieresis",
  "fraction",
  "currency",
  "guilsinglleft",
  "guilsinglright",
  "fi",
  "fl",
  "daggerdbl",
  "periodcentered",
  "quotesinglbase",
  "quotedblbase",
  "perthousand",
  "Acircumflex",
  "Ecircumflex",
  "Aacute",
  "Edieresis",
  "Egrave",
  "Iacute",
  "Icircumflex",
  "Idieresis",
  "Igrave",
  "Oacute",
  "Ocircumflex",
  "apple",
  "Ograve",
  "Uacute",
  "Ucircumflex",
  "Ugrave",
  "dotlessi",
  "circumflex",
  "tilde",
  "macron",
  "breve",
  "dotaccent",
  "ring",
  "cedilla",
  "hungarumlaut",
  "ogonek",
  "caron",
  "Lslash",
  "lslash",
  "Scaron",
  "scaron",
  "Zcaron",
  "zcaron",
  "brokenbar",
  "Eth",
  "eth",
  "Yacute",
  "yacute",
  "Thorn",
  "thorn",
  "minus",
  "multiply",
  "onesuperior",
  "twosuperior",
  "threesuperior",
  "onehalf",
  "onequarter",
  "threequarters",
  "franc",
  "Gbreve",
  "gbreve",
  "Idotaccent",
  "Scedilla",
  "scedilla",
  "Cacute",
  "cacute",
  "Ccaron",
  "ccaron",
  "dcroat"
];
function pl(e) {
  this.font = e;
}
pl.prototype.charToGlyphIndex = function(e) {
  var t = e.codePointAt(0), r = this.font.glyphs;
  if (r) {
    for (var n = 0; n < r.length; n += 1)
      for (var a = r.get(n), i = 0; i < a.unicodes.length; i += 1) if (a.unicodes[i] === t) return n;
  }
  return null;
};
function dl(e) {
  this.cmap = e;
}
dl.prototype.charToGlyphIndex = function(e) {
  return this.cmap.glyphIndexMap[e.codePointAt(0)] || 0;
};
function _n(e, t) {
  this.encoding = e, this.charset = t;
}
_n.prototype.charToGlyphIndex = function(e) {
  var t = e.codePointAt(0), r = this.encoding[t];
  return this.charset.indexOf(r);
};
function si(e) {
  switch (e.version) {
    case 1:
      this.names = Gt.slice();
      break;
    case 2:
      this.names = new Array(e.numberOfGlyphs);
      for (var t = 0; t < e.numberOfGlyphs; t++) e.glyphNameIndex[t] < Gt.length ? this.names[t] = Gt[e.glyphNameIndex[t]] : this.names[t] = e.names[e.glyphNameIndex[t] - Gt.length];
      break;
    case 2.5:
      this.names = new Array(e.numberOfGlyphs);
      for (var r = 0; r < e.numberOfGlyphs; r++) this.names[r] = Gt[r + e.glyphNameIndex[r]];
      break;
    case 3:
      this.names = [];
      break;
    default:
      this.names = [];
      break;
  }
}
si.prototype.nameToGlyphIndex = function(e) {
  return this.names.indexOf(e);
};
si.prototype.glyphIndexToName = function(e) {
  return this.names[e];
};
function Qm(e) {
  for (var t, r = e.tables.cmap.glyphIndexMap, n = Object.keys(r), a = 0; a < n.length; a += 1) {
    var i = n[a], s = r[i];
    t = e.glyphs.get(s), t.addUnicode(parseInt(i));
  }
  for (var o = 0; o < e.glyphs.length; o += 1)
    t = e.glyphs.get(o), e.cffEncoding ? e.isCIDFont ? t.name = "gid" + o : t.name = e.cffEncoding.charset[o] : e.glyphNames.names && (t.name = e.glyphNames.glyphIndexToName(o));
}
function ev(e) {
  e._IndexToUnicodeMap = {};
  for (var t = e.tables.cmap.glyphIndexMap, r = Object.keys(t), n = 0; n < r.length; n += 1) {
    var a = r[n], i = t[a];
    e._IndexToUnicodeMap[i] === void 0 ? e._IndexToUnicodeMap[i] = { unicodes: [parseInt(a)] } : e._IndexToUnicodeMap[i].unicodes.push(parseInt(a));
  }
}
function tv(e, t) {
  t.lowMemory ? ev(e) : Qm(e);
}
function rv(e, t, r, n, a) {
  e.beginPath(), e.moveTo(t, r), e.lineTo(n, a), e.stroke();
}
var Bt = { line: rv };
function nv(e, t) {
  var r = t || new Fe();
  return {
    configurable: !0,
    get: function() {
      return typeof r == "function" && (r = r()), r;
    },
    set: function(n) {
      r = n;
    }
  };
}
function Ve(e) {
  this.bindConstructorValues(e);
}
Ve.prototype.bindConstructorValues = function(e) {
  this.index = e.index || 0, this.name = e.name || null, this.unicode = e.unicode || void 0, this.unicodes = e.unicodes || e.unicode !== void 0 ? [e.unicode] : [], "xMin" in e && (this.xMin = e.xMin), "yMin" in e && (this.yMin = e.yMin), "xMax" in e && (this.xMax = e.xMax), "yMax" in e && (this.yMax = e.yMax), "advanceWidth" in e && (this.advanceWidth = e.advanceWidth), Object.defineProperty(this, "path", nv(this, e.path));
};
Ve.prototype.addUnicode = function(e) {
  this.unicodes.length === 0 && (this.unicode = e), this.unicodes.push(e);
};
Ve.prototype.getBoundingBox = function() {
  return this.path.getBoundingBox();
};
Ve.prototype.getPath = function(e, t, r, n, a) {
  e = e !== void 0 ? e : 0, t = t !== void 0 ? t : 0, r = r !== void 0 ? r : 72;
  var i, s;
  n || (n = {});
  var o = n.xScale, l = n.yScale;
  if (n.hinting && a && a.hinting && (s = this.path && a.hinting.exec(this, r)), s)
    i = a.hinting.getCommands(s), e = Math.round(e), t = Math.round(t), o = l = 1;
  else {
    i = this.path.commands;
    var u = 1 / (this.path.unitsPerEm || 1e3) * r;
    o === void 0 && (o = u), l === void 0 && (l = u);
  }
  for (var h = new Fe(), m = 0; m < i.length; m += 1) {
    var d = i[m];
    d.type === "M" ? h.moveTo(e + d.x * o, t + -d.y * l) : d.type === "L" ? h.lineTo(e + d.x * o, t + -d.y * l) : d.type === "Q" ? h.quadraticCurveTo(e + d.x1 * o, t + -d.y1 * l, e + d.x * o, t + -d.y * l) : d.type === "C" ? h.curveTo(e + d.x1 * o, t + -d.y1 * l, e + d.x2 * o, t + -d.y2 * l, e + d.x * o, t + -d.y * l) : d.type === "Z" && h.closePath();
  }
  return h;
};
Ve.prototype.getContours = function() {
  if (this.points === void 0) return [];
  for (var e = [], t = [], r = 0; r < this.points.length; r += 1) {
    var n = this.points[r];
    t.push(n), n.lastPointOfContour && (e.push(t), t = []);
  }
  return Ee.argument(t.length === 0, "There are still points left in the current contour."), e;
};
Ve.prototype.getMetrics = function() {
  for (var e = this.path.commands, t = [], r = [], n = 0; n < e.length; n += 1) {
    var a = e[n];
    a.type !== "Z" && (t.push(a.x), r.push(a.y)), (a.type === "Q" || a.type === "C") && (t.push(a.x1), r.push(a.y1)), a.type === "C" && (t.push(a.x2), r.push(a.y2));
  }
  var i = {
    xMin: Math.min.apply(null, t),
    yMin: Math.min.apply(null, r),
    xMax: Math.max.apply(null, t),
    yMax: Math.max.apply(null, r),
    leftSideBearing: this.leftSideBearing
  };
  return isFinite(i.xMin) || (i.xMin = 0), isFinite(i.xMax) || (i.xMax = this.advanceWidth), isFinite(i.yMin) || (i.yMin = 0), isFinite(i.yMax) || (i.yMax = 0), i.rightSideBearing = this.advanceWidth - i.leftSideBearing - (i.xMax - i.xMin), i;
};
Ve.prototype.draw = function(e, t, r, n, a) {
  this.getPath(t, r, n, a).draw(e);
};
Ve.prototype.drawPoints = function(e, t, r, n) {
  function a(m, d, p, v) {
    e.beginPath();
    for (var y = 0; y < m.length; y += 1)
      e.moveTo(d + m[y].x * v, p + m[y].y * v), e.arc(d + m[y].x * v, p + m[y].y * v, 2, 0, Math.PI * 2, !1);
    e.closePath(), e.fill();
  }
  t = t !== void 0 ? t : 0, r = r !== void 0 ? r : 0, n = n !== void 0 ? n : 24;
  for (var i = 1 / this.path.unitsPerEm * n, s = [], o = [], l = this.path, u = 0; u < l.commands.length; u += 1) {
    var h = l.commands[u];
    h.x !== void 0 && s.push({
      x: h.x,
      y: -h.y
    }), h.x1 !== void 0 && o.push({
      x: h.x1,
      y: -h.y1
    }), h.x2 !== void 0 && o.push({
      x: h.x2,
      y: -h.y2
    });
  }
  e.fillStyle = "blue", a(s, t, r, i), e.fillStyle = "red", a(o, t, r, i);
};
Ve.prototype.drawMetrics = function(e, t, r, n) {
  var a;
  t = t !== void 0 ? t : 0, r = r !== void 0 ? r : 0, n = n !== void 0 ? n : 24, a = 1 / this.path.unitsPerEm * n, e.lineWidth = 1, e.strokeStyle = "black", Bt.line(e, t, -1e4, t, 1e4), Bt.line(e, -1e4, r, 1e4, r);
  var i = this.xMin || 0, s = this.yMin || 0, o = this.xMax || 0, l = this.yMax || 0, u = this.advanceWidth || 0;
  e.strokeStyle = "blue", Bt.line(e, t + i * a, -1e4, t + i * a, 1e4), Bt.line(e, t + o * a, -1e4, t + o * a, 1e4), Bt.line(e, -1e4, r + -s * a, 1e4, r + -s * a), Bt.line(e, -1e4, r + -l * a, 1e4, r + -l * a), e.strokeStyle = "green", Bt.line(e, t + u * a, -1e4, t + u * a, 1e4);
};
function on(e, t, r) {
  Object.defineProperty(e, t, {
    get: function() {
      return e.path, e[r];
    },
    set: function(n) {
      e[r] = n;
    },
    enumerable: !0,
    configurable: !0
  });
}
function oi(e, t) {
  if (this.font = e, this.glyphs = {}, Array.isArray(t)) for (var r = 0; r < t.length; r++) {
    var n = t[r];
    n.path.unitsPerEm = e.unitsPerEm, this.glyphs[r] = n;
  }
  this.length = t && t.length || 0;
}
oi.prototype.get = function(e) {
  if (this.glyphs[e] === void 0) {
    this.font._push(e), typeof this.glyphs[e] == "function" && (this.glyphs[e] = this.glyphs[e]());
    var t = this.glyphs[e], r = this.font._IndexToUnicodeMap[e];
    if (r) for (var n = 0; n < r.unicodes.length; n++) t.addUnicode(r.unicodes[n]);
    this.font.cffEncoding ? this.font.isCIDFont ? t.name = "gid" + e : t.name = this.font.cffEncoding.charset[e] : this.font.glyphNames.names && (t.name = this.font.glyphNames.glyphIndexToName(e)), this.glyphs[e].advanceWidth = this.font._hmtxTableData[e].advanceWidth, this.glyphs[e].leftSideBearing = this.font._hmtxTableData[e].leftSideBearing;
  } else typeof this.glyphs[e] == "function" && (this.glyphs[e] = this.glyphs[e]());
  return this.glyphs[e];
};
oi.prototype.push = function(e, t) {
  this.glyphs[e] = t, this.length++;
};
function av(e, t) {
  return new Ve({
    index: t,
    font: e
  });
}
function iv(e, t, r, n, a, i) {
  return function() {
    var s = new Ve({
      index: t,
      font: e
    });
    return s.path = function() {
      r(s, n, a);
      var o = i(e.glyphs, s);
      return o.unitsPerEm = e.unitsPerEm, o;
    }, on(s, "xMin", "_xMin"), on(s, "xMax", "_xMax"), on(s, "yMin", "_yMin"), on(s, "yMax", "_yMax"), s;
  };
}
function sv(e, t, r, n) {
  return function() {
    var a = new Ve({
      index: t,
      font: e
    });
    return a.path = function() {
      var i = r(e, a, n);
      return i.unitsPerEm = e.unitsPerEm, i;
    }, a;
  };
}
var ht = {
  GlyphSet: oi,
  glyphLoader: av,
  ttfGlyphLoader: iv,
  cffGlyphLoader: sv
};
function ml(e, t) {
  if (e === t) return !0;
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return !1;
    for (var r = 0; r < e.length; r += 1) if (!ml(e[r], t[r])) return !1;
    return !0;
  } else return !1;
}
function Aa(e) {
  var t;
  return e.length < 1240 ? t = 107 : e.length < 33900 ? t = 1131 : t = 32768, t;
}
function kt(e, t, r) {
  var n = [], a = [], i = we.getCard16(e, t), s, o;
  if (i !== 0) {
    var l = we.getByte(e, t + 2);
    s = t + (i + 1) * l + 2;
    for (var u = t + 3, h = 0; h < i + 1; h += 1)
      n.push(we.getOffset(e, u, l)), u += l;
    o = s + n[i];
  } else o = t + 2;
  for (var m = 0; m < n.length - 1; m += 1) {
    var d = we.getBytes(e, s + n[m], s + n[m + 1]);
    r && (d = r(d)), a.push(d);
  }
  return {
    objects: a,
    startOffset: t,
    endOffset: o
  };
}
function ov(e, t) {
  var r = [], n = we.getCard16(e, t), a, i;
  if (n !== 0) {
    var s = we.getByte(e, t + 2);
    a = t + (n + 1) * s + 2;
    for (var o = t + 3, l = 0; l < n + 1; l += 1)
      r.push(we.getOffset(e, o, s)), o += s;
    i = a + r[n];
  } else i = t + 2;
  return {
    offsets: r,
    startOffset: t,
    endOffset: i
  };
}
function lv(e, t, r, n, a) {
  var i = we.getCard16(r, n), s = 0;
  if (i !== 0) {
    var o = we.getByte(r, n + 2);
    s = n + (i + 1) * o + 2;
  }
  var l = we.getBytes(r, s + t[e], s + t[e + 1]);
  return a && (l = a(l)), l;
}
function uv(e) {
  for (var t = "", r = 15, n = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    ".",
    "E",
    "E-",
    null,
    "-"
  ]; ; ) {
    var a = e.parseByte(), i = a >> 4, s = a & 15;
    if (i === r || (t += n[i], s === r)) break;
    t += n[s];
  }
  return parseFloat(t);
}
function cv(e, t) {
  var r, n, a, i;
  if (t === 28)
    return r = e.parseByte(), n = e.parseByte(), r << 8 | n;
  if (t === 29)
    return r = e.parseByte(), n = e.parseByte(), a = e.parseByte(), i = e.parseByte(), r << 24 | n << 16 | a << 8 | i;
  if (t === 30) return uv(e);
  if (t >= 32 && t <= 246) return t - 139;
  if (t >= 247 && t <= 250)
    return r = e.parseByte(), (t - 247) * 256 + r + 108;
  if (t >= 251 && t <= 254)
    return r = e.parseByte(), -(t - 251) * 256 - r - 108;
  throw new Error("Invalid b0 " + t);
}
function hv(e) {
  for (var t = {}, r = 0; r < e.length; r += 1) {
    var n = e[r][0], a = e[r][1], i = void 0;
    if (a.length === 1 ? i = a[0] : i = a, t.hasOwnProperty(n) && !isNaN(t[n])) throw new Error("Object " + t + " already has key " + n);
    t[n] = i;
  }
  return t;
}
function vl(e, t, r) {
  t = t !== void 0 ? t : 0;
  var n = new we.Parser(e, t), a = [], i = [];
  for (r = r !== void 0 ? r : e.length; n.relativeOffset < r; ) {
    var s = n.parseByte();
    s <= 21 ? (s === 12 && (s = 1200 + n.parseByte()), a.push([s, i]), i = []) : i.push(cv(n, s));
  }
  return hv(a);
}
function Or(e, t) {
  return t <= 390 ? t = pn[t] : t = e[t - 391], t;
}
function gl(e, t, r) {
  for (var n = {}, a, i = 0; i < t.length; i += 1) {
    var s = t[i];
    if (Array.isArray(s.type)) {
      var o = [];
      o.length = s.type.length;
      for (var l = 0; l < s.type.length; l++)
        a = e[s.op] !== void 0 ? e[s.op][l] : void 0, a === void 0 && (a = s.value !== void 0 && s.value[l] !== void 0 ? s.value[l] : null), s.type[l] === "SID" && (a = Or(r, a)), o[l] = a;
      n[s.name] = o;
    } else
      a = e[s.op], a === void 0 && (a = s.value !== void 0 ? s.value : null), s.type === "SID" && (a = Or(r, a)), n[s.name] = a;
  }
  return n;
}
function fv(e, t) {
  var r = {};
  return r.formatMajor = we.getCard8(e, t), r.formatMinor = we.getCard8(e, t + 1), r.size = we.getCard8(e, t + 2), r.offsetSize = we.getCard8(e, t + 3), r.startOffset = t, r.endOffset = t + 4, r;
}
var yl = [
  {
    name: "version",
    op: 0,
    type: "SID"
  },
  {
    name: "notice",
    op: 1,
    type: "SID"
  },
  {
    name: "copyright",
    op: 1200,
    type: "SID"
  },
  {
    name: "fullName",
    op: 2,
    type: "SID"
  },
  {
    name: "familyName",
    op: 3,
    type: "SID"
  },
  {
    name: "weight",
    op: 4,
    type: "SID"
  },
  {
    name: "isFixedPitch",
    op: 1201,
    type: "number",
    value: 0
  },
  {
    name: "italicAngle",
    op: 1202,
    type: "number",
    value: 0
  },
  {
    name: "underlinePosition",
    op: 1203,
    type: "number",
    value: -100
  },
  {
    name: "underlineThickness",
    op: 1204,
    type: "number",
    value: 50
  },
  {
    name: "paintType",
    op: 1205,
    type: "number",
    value: 0
  },
  {
    name: "charstringType",
    op: 1206,
    type: "number",
    value: 2
  },
  {
    name: "fontMatrix",
    op: 1207,
    type: [
      "real",
      "real",
      "real",
      "real",
      "real",
      "real"
    ],
    value: [
      1e-3,
      0,
      0,
      1e-3,
      0,
      0
    ]
  },
  {
    name: "uniqueId",
    op: 13,
    type: "number"
  },
  {
    name: "fontBBox",
    op: 5,
    type: [
      "number",
      "number",
      "number",
      "number"
    ],
    value: [
      0,
      0,
      0,
      0
    ]
  },
  {
    name: "strokeWidth",
    op: 1208,
    type: "number",
    value: 0
  },
  {
    name: "xuid",
    op: 14,
    type: [],
    value: null
  },
  {
    name: "charset",
    op: 15,
    type: "offset",
    value: 0
  },
  {
    name: "encoding",
    op: 16,
    type: "offset",
    value: 0
  },
  {
    name: "charStrings",
    op: 17,
    type: "offset",
    value: 0
  },
  {
    name: "private",
    op: 18,
    type: ["number", "offset"],
    value: [0, 0]
  },
  {
    name: "ros",
    op: 1230,
    type: [
      "SID",
      "SID",
      "number"
    ]
  },
  {
    name: "cidFontVersion",
    op: 1231,
    type: "number",
    value: 0
  },
  {
    name: "cidFontRevision",
    op: 1232,
    type: "number",
    value: 0
  },
  {
    name: "cidFontType",
    op: 1233,
    type: "number",
    value: 0
  },
  {
    name: "cidCount",
    op: 1234,
    type: "number",
    value: 8720
  },
  {
    name: "uidBase",
    op: 1235,
    type: "number"
  },
  {
    name: "fdArray",
    op: 1236,
    type: "offset"
  },
  {
    name: "fdSelect",
    op: 1237,
    type: "offset"
  },
  {
    name: "fontName",
    op: 1238,
    type: "SID"
  }
], wl = [
  {
    name: "subrs",
    op: 19,
    type: "offset",
    value: 0
  },
  {
    name: "defaultWidthX",
    op: 20,
    type: "number",
    value: 0
  },
  {
    name: "nominalWidthX",
    op: 21,
    type: "number",
    value: 0
  }
];
function pv(e, t) {
  return gl(vl(e, 0, e.byteLength), yl, t);
}
function bl(e, t, r, n) {
  return gl(vl(e, t, r), wl, n);
}
function Qi(e, t, r, n) {
  for (var a = [], i = 0; i < r.length; i += 1) {
    var s = pv(new DataView(new Uint8Array(r[i]).buffer), n);
    s._subrs = [], s._subrsBias = 0, s._defaultWidthX = 0, s._nominalWidthX = 0;
    var o = s.private[0], l = s.private[1];
    if (o !== 0 && l !== 0) {
      var u = bl(e, l + t, o, n);
      s._defaultWidthX = u.defaultWidthX, s._nominalWidthX = u.nominalWidthX, u.subrs !== 0 && (s._subrs = kt(e, l + u.subrs + t).objects, s._subrsBias = Aa(s._subrs)), s._privateDict = u;
    }
    a.push(s);
  }
  return a;
}
function dv(e, t, r, n) {
  var a, i, s = new we.Parser(e, t);
  r -= 1;
  var o = [".notdef"], l = s.parseCard8();
  if (l === 0) for (var u = 0; u < r; u += 1)
    a = s.parseSID(), o.push(Or(n, a));
  else if (l === 1) for (; o.length <= r; ) {
    a = s.parseSID(), i = s.parseCard8();
    for (var h = 0; h <= i; h += 1)
      o.push(Or(n, a)), a += 1;
  }
  else if (l === 2) for (; o.length <= r; ) {
    a = s.parseSID(), i = s.parseCard16();
    for (var m = 0; m <= i; m += 1)
      o.push(Or(n, a)), a += 1;
  }
  else throw new Error("Unknown charset format " + l);
  return o;
}
function mv(e, t, r) {
  var n, a = {}, i = new we.Parser(e, t), s = i.parseCard8();
  if (s === 0)
    for (var o = i.parseCard8(), l = 0; l < o; l += 1)
      n = i.parseCard8(), a[n] = l;
  else if (s === 1) {
    var u = i.parseCard8();
    n = 1;
    for (var h = 0; h < u; h += 1)
      for (var m = i.parseCard8(), d = i.parseCard8(), p = m; p <= m + d; p += 1)
        a[p] = n, n += 1;
  } else throw new Error("Unknown encoding format " + s);
  return new _n(a, r);
}
function es(e, t, r) {
  var n, a, i, s, o = new Fe(), l = [], u = 0, h = !1, m = !1, d = 0, p = 0, v, y, w, S;
  if (e.isCIDFont) {
    var T = e.tables.cff.topDict._fdSelect[t.index], C = e.tables.cff.topDict._fdArray[T];
    v = C._subrs, y = C._subrsBias, w = C._defaultWidthX, S = C._nominalWidthX;
  } else
    v = e.tables.cff.topDict._subrs, y = e.tables.cff.topDict._subrsBias, w = e.tables.cff.topDict._defaultWidthX, S = e.tables.cff.topDict._nominalWidthX;
  var I = w;
  function b(D, k) {
    m && o.closePath(), o.moveTo(D, k), m = !0;
  }
  function g() {
    l.length % 2 !== 0 && !h && (I = l.shift() + S), u += l.length >> 1, l.length = 0, h = !0;
  }
  function R(D) {
    for (var k, j, Q, L, W, A, z, Z, q, ie, X, ee, V = 0; V < D.length; ) {
      var F = D[V];
      switch (V += 1, F) {
        case 1:
          g();
          break;
        case 3:
          g();
          break;
        case 4:
          l.length > 1 && !h && (I = l.shift() + S, h = !0), p += l.pop(), b(d, p);
          break;
        case 5:
          for (; l.length > 0; )
            d += l.shift(), p += l.shift(), o.lineTo(d, p);
          break;
        case 6:
          for (; l.length > 0 && (d += l.shift(), o.lineTo(d, p), l.length !== 0); )
            p += l.shift(), o.lineTo(d, p);
          break;
        case 7:
          for (; l.length > 0 && (p += l.shift(), o.lineTo(d, p), l.length !== 0); )
            d += l.shift(), o.lineTo(d, p);
          break;
        case 8:
          for (; l.length > 0; )
            n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s + l.shift(), o.curveTo(n, a, i, s, d, p);
          break;
        case 10:
          W = l.pop() + y, A = v[W], A && R(A);
          break;
        case 11:
          return;
        case 12:
          switch (F = D[V], V += 1, F) {
            case 35:
              n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), z = i + l.shift(), Z = s + l.shift(), q = z + l.shift(), ie = Z + l.shift(), X = q + l.shift(), ee = ie + l.shift(), d = X + l.shift(), p = ee + l.shift(), l.shift(), o.curveTo(n, a, i, s, z, Z), o.curveTo(q, ie, X, ee, d, p);
              break;
            case 34:
              n = d + l.shift(), a = p, i = n + l.shift(), s = a + l.shift(), z = i + l.shift(), Z = s, q = z + l.shift(), ie = s, X = q + l.shift(), ee = p, d = X + l.shift(), o.curveTo(n, a, i, s, z, Z), o.curveTo(q, ie, X, ee, d, p);
              break;
            case 36:
              n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), z = i + l.shift(), Z = s, q = z + l.shift(), ie = s, X = q + l.shift(), ee = ie + l.shift(), d = X + l.shift(), o.curveTo(n, a, i, s, z, Z), o.curveTo(q, ie, X, ee, d, p);
              break;
            case 37:
              n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), z = i + l.shift(), Z = s + l.shift(), q = z + l.shift(), ie = Z + l.shift(), X = q + l.shift(), ee = ie + l.shift(), Math.abs(X - d) > Math.abs(ee - p) ? d = X + l.shift() : p = ee + l.shift(), o.curveTo(n, a, i, s, z, Z), o.curveTo(q, ie, X, ee, d, p);
              break;
            default:
              console.log("Glyph " + t.index + ": unknown operator 1200" + F), l.length = 0;
          }
          break;
        case 14:
          l.length > 0 && !h && (I = l.shift() + S, h = !0), m && (o.closePath(), m = !1);
          break;
        case 18:
          g();
          break;
        case 19:
        case 20:
          g(), V += u + 7 >> 3;
          break;
        case 21:
          l.length > 2 && !h && (I = l.shift() + S, h = !0), p += l.pop(), d += l.pop(), b(d, p);
          break;
        case 22:
          l.length > 1 && !h && (I = l.shift() + S, h = !0), d += l.pop(), b(d, p);
          break;
        case 23:
          g();
          break;
        case 24:
          for (; l.length > 2; )
            n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s + l.shift(), o.curveTo(n, a, i, s, d, p);
          d += l.shift(), p += l.shift(), o.lineTo(d, p);
          break;
        case 25:
          for (; l.length > 6; )
            d += l.shift(), p += l.shift(), o.lineTo(d, p);
          n = d + l.shift(), a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s + l.shift(), o.curveTo(n, a, i, s, d, p);
          break;
        case 26:
          for (l.length % 2 && (d += l.shift()); l.length > 0; )
            n = d, a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i, p = s + l.shift(), o.curveTo(n, a, i, s, d, p);
          break;
        case 27:
          for (l.length % 2 && (p += l.shift()); l.length > 0; )
            n = d + l.shift(), a = p, i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s, o.curveTo(n, a, i, s, d, p);
          break;
        case 28:
          k = D[V], j = D[V + 1], l.push((k << 24 | j << 16) >> 16), V += 2;
          break;
        case 29:
          W = l.pop() + e.gsubrsBias, A = e.gsubrs[W], A && R(A);
          break;
        case 30:
          for (; l.length > 0 && (n = d, a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s + (l.length === 1 ? l.shift() : 0), o.curveTo(n, a, i, s, d, p), l.length !== 0); )
            n = d + l.shift(), a = p, i = n + l.shift(), s = a + l.shift(), p = s + l.shift(), d = i + (l.length === 1 ? l.shift() : 0), o.curveTo(n, a, i, s, d, p);
          break;
        case 31:
          for (; l.length > 0 && (n = d + l.shift(), a = p, i = n + l.shift(), s = a + l.shift(), p = s + l.shift(), d = i + (l.length === 1 ? l.shift() : 0), o.curveTo(n, a, i, s, d, p), l.length !== 0); )
            n = d, a = p + l.shift(), i = n + l.shift(), s = a + l.shift(), d = i + l.shift(), p = s + (l.length === 1 ? l.shift() : 0), o.curveTo(n, a, i, s, d, p);
          break;
        default:
          F < 32 ? console.log("Glyph " + t.index + ": unknown operator " + F) : F < 247 ? l.push(F - 139) : F < 251 ? (k = D[V], V += 1, l.push((F - 247) * 256 + k + 108)) : F < 255 ? (k = D[V], V += 1, l.push(-(F - 251) * 256 - k - 108)) : (k = D[V], j = D[V + 1], Q = D[V + 2], L = D[V + 3], V += 4, l.push((k << 24 | j << 16 | Q << 8 | L) / 65536));
      }
    }
  }
  return R(r), t.advanceWidth = I, o;
}
function vv(e, t, r, n) {
  var a = [], i, s = new we.Parser(e, t), o = s.parseCard8();
  if (o === 0) for (var l = 0; l < r; l++) {
    if (i = s.parseCard8(), i >= n) throw new Error("CFF table CID Font FDSelect has bad FD index value " + i + " (FD count " + n + ")");
    a.push(i);
  }
  else if (o === 3) {
    var u = s.parseCard16(), h = s.parseCard16();
    if (h !== 0) throw new Error("CFF Table CID Font FDSelect format 3 range has bad initial GID " + h);
    for (var m, d = 0; d < u; d++) {
      if (i = s.parseCard8(), m = s.parseCard16(), i >= n) throw new Error("CFF table CID Font FDSelect has bad FD index value " + i + " (FD count " + n + ")");
      if (m > r) throw new Error("CFF Table CID Font FDSelect format 3 range has bad GID " + m);
      for (; h < m; h++) a.push(i);
      h = m;
    }
    if (m !== r) throw new Error("CFF Table CID Font FDSelect format 3 range has bad final GID " + m);
  } else throw new Error("CFF Table CID Font FDSelect table has unsupported format " + o);
  return a;
}
function gv(e, t, r, n) {
  r.tables.cff = {};
  var a = kt(e, kt(e, fv(e, t).endOffset, we.bytesToString).endOffset), i = kt(e, a.endOffset, we.bytesToString);
  r.gsubrs = kt(e, i.endOffset).objects, r.gsubrsBias = Aa(r.gsubrs);
  var s = Qi(e, t, a.objects, i.objects);
  if (s.length !== 1) throw new Error("CFF table has too many fonts in 'FontSet' - count of fonts NameIndex.length = " + s.length);
  var o = s[0];
  if (r.tables.cff.topDict = o, o._privateDict && (r.defaultWidthX = o._privateDict.defaultWidthX, r.nominalWidthX = o._privateDict.nominalWidthX), o.ros[0] !== void 0 && o.ros[1] !== void 0 && (r.isCIDFont = !0), r.isCIDFont) {
    var l = o.fdArray, u = o.fdSelect;
    if (l === 0 || u === 0) throw new Error("Font is marked as a CID font, but FDArray and/or FDSelect information is missing");
    l += t;
    var h = Qi(e, t, kt(e, l).objects, i.objects);
    o._fdArray = h, u += t, o._fdSelect = vv(e, u, r.numGlyphs, h.length);
  }
  var m = t + o.private[1], d = bl(e, m, o.private[0], i.objects);
  r.defaultWidthX = d.defaultWidthX, r.nominalWidthX = d.nominalWidthX, d.subrs !== 0 ? (r.subrs = kt(e, m + d.subrs).objects, r.subrsBias = Aa(r.subrs)) : (r.subrs = [], r.subrsBias = 0);
  var p;
  n.lowMemory ? (p = ov(e, t + o.charStrings), r.nGlyphs = p.offsets.length) : (p = kt(e, t + o.charStrings), r.nGlyphs = p.objects.length);
  var v = dv(e, t + o.charset, r.nGlyphs, i.objects);
  if (o.encoding === 0 ? r.cffEncoding = new _n(Zm, v) : o.encoding === 1 ? r.cffEncoding = new _n(Jm, v) : r.cffEncoding = mv(e, t + o.encoding, v), r.encoding = r.encoding || r.cffEncoding, r.glyphs = new ht.GlyphSet(r), n.lowMemory) r._push = function(S) {
    var T = lv(S, p.offsets, e, t + o.charStrings);
    r.glyphs.push(S, ht.cffGlyphLoader(r, S, es, T));
  };
  else for (var y = 0; y < r.nGlyphs; y += 1) {
    var w = p.objects[y];
    r.glyphs.push(y, ht.cffGlyphLoader(r, y, es, w));
  }
}
function xl(e, t) {
  var r, n = pn.indexOf(e);
  return n >= 0 && (r = n), n = t.indexOf(e), n >= 0 ? r = n + pn.length : (r = pn.length + t.length, t.push(e)), r;
}
function yv() {
  return new ge.Record("Header", [
    {
      name: "major",
      type: "Card8",
      value: 1
    },
    {
      name: "minor",
      type: "Card8",
      value: 0
    },
    {
      name: "hdrSize",
      type: "Card8",
      value: 4
    },
    {
      name: "major",
      type: "Card8",
      value: 1
    }
  ]);
}
function wv(e) {
  var t = new ge.Record("Name INDEX", [{
    name: "names",
    type: "INDEX",
    value: []
  }]);
  t.names = [];
  for (var r = 0; r < e.length; r += 1) t.names.push({
    name: "name_" + r,
    type: "NAME",
    value: e[r]
  });
  return t;
}
function Sl(e, t, r) {
  for (var n = {}, a = 0; a < e.length; a += 1) {
    var i = e[a], s = t[i.name];
    s !== void 0 && !ml(s, i.value) && (i.type === "SID" && (s = xl(s, r)), n[i.op] = {
      name: i.name,
      type: i.type,
      value: s
    });
  }
  return n;
}
function ts(e, t) {
  var r = new ge.Record("Top DICT", [{
    name: "dict",
    type: "DICT",
    value: {}
  }]);
  return r.dict = Sl(yl, e, t), r;
}
function rs(e) {
  var t = new ge.Record("Top DICT INDEX", [{
    name: "topDicts",
    type: "INDEX",
    value: []
  }]);
  return t.topDicts = [{
    name: "topDict_0",
    type: "TABLE",
    value: e
  }], t;
}
function bv(e) {
  var t = new ge.Record("String INDEX", [{
    name: "strings",
    type: "INDEX",
    value: []
  }]);
  t.strings = [];
  for (var r = 0; r < e.length; r += 1) t.strings.push({
    name: "string_" + r,
    type: "STRING",
    value: e[r]
  });
  return t;
}
function xv() {
  return new ge.Record("Global Subr INDEX", [{
    name: "subrs",
    type: "INDEX",
    value: []
  }]);
}
function Sv(e, t) {
  for (var r = new ge.Record("Charsets", [{
    name: "format",
    type: "Card8",
    value: 0
  }]), n = 0; n < e.length; n += 1) {
    var a = e[n], i = xl(a, t);
    r.fields.push({
      name: "glyph_" + n,
      type: "SID",
      value: i
    });
  }
  return r;
}
function Ev(e) {
  var t = [], r = e.path;
  t.push({
    name: "width",
    type: "NUMBER",
    value: e.advanceWidth
  });
  for (var n = 0, a = 0, i = 0; i < r.commands.length; i += 1) {
    var s = void 0, o = void 0, l = r.commands[i];
    if (l.type === "Q") {
      var u = 0.3333333333333333, h = 2 / 3;
      l = {
        type: "C",
        x: l.x,
        y: l.y,
        x1: Math.round(u * n + h * l.x1),
        y1: Math.round(u * a + h * l.y1),
        x2: Math.round(u * l.x + h * l.x1),
        y2: Math.round(u * l.y + h * l.y1)
      };
    }
    if (l.type === "M")
      s = Math.round(l.x - n), o = Math.round(l.y - a), t.push({
        name: "dx",
        type: "NUMBER",
        value: s
      }), t.push({
        name: "dy",
        type: "NUMBER",
        value: o
      }), t.push({
        name: "rmoveto",
        type: "OP",
        value: 21
      }), n = Math.round(l.x), a = Math.round(l.y);
    else if (l.type === "L")
      s = Math.round(l.x - n), o = Math.round(l.y - a), t.push({
        name: "dx",
        type: "NUMBER",
        value: s
      }), t.push({
        name: "dy",
        type: "NUMBER",
        value: o
      }), t.push({
        name: "rlineto",
        type: "OP",
        value: 5
      }), n = Math.round(l.x), a = Math.round(l.y);
    else if (l.type === "C") {
      var m = Math.round(l.x1 - n), d = Math.round(l.y1 - a), p = Math.round(l.x2 - l.x1), v = Math.round(l.y2 - l.y1);
      s = Math.round(l.x - l.x2), o = Math.round(l.y - l.y2), t.push({
        name: "dx1",
        type: "NUMBER",
        value: m
      }), t.push({
        name: "dy1",
        type: "NUMBER",
        value: d
      }), t.push({
        name: "dx2",
        type: "NUMBER",
        value: p
      }), t.push({
        name: "dy2",
        type: "NUMBER",
        value: v
      }), t.push({
        name: "dx",
        type: "NUMBER",
        value: s
      }), t.push({
        name: "dy",
        type: "NUMBER",
        value: o
      }), t.push({
        name: "rrcurveto",
        type: "OP",
        value: 8
      }), n = Math.round(l.x), a = Math.round(l.y);
    }
  }
  return t.push({
    name: "endchar",
    type: "OP",
    value: 14
  }), t;
}
function Tv(e) {
  for (var t = new ge.Record("CharStrings INDEX", [{
    name: "charStrings",
    type: "INDEX",
    value: []
  }]), r = 0; r < e.length; r += 1) {
    var n = e.get(r), a = Ev(n);
    t.charStrings.push({
      name: n.name,
      type: "CHARSTRING",
      value: a
    });
  }
  return t;
}
function _v(e, t) {
  var r = new ge.Record("Private DICT", [{
    name: "dict",
    type: "DICT",
    value: {}
  }]);
  return r.dict = Sl(wl, e, t), r;
}
function kv(e, t) {
  for (var r = new ge.Table("CFF ", [
    {
      name: "header",
      type: "RECORD"
    },
    {
      name: "nameIndex",
      type: "RECORD"
    },
    {
      name: "topDictIndex",
      type: "RECORD"
    },
    {
      name: "stringIndex",
      type: "RECORD"
    },
    {
      name: "globalSubrIndex",
      type: "RECORD"
    },
    {
      name: "charsets",
      type: "RECORD"
    },
    {
      name: "charStringsIndex",
      type: "RECORD"
    },
    {
      name: "privateDict",
      type: "RECORD"
    }
  ]), n = 1 / t.unitsPerEm, a = {
    version: t.version,
    fullName: t.fullName,
    familyName: t.familyName,
    weight: t.weightName,
    fontBBox: t.fontBBox || [
      0,
      0,
      0,
      0
    ],
    fontMatrix: [
      n,
      0,
      0,
      n,
      0,
      0
    ],
    charset: 999,
    encoding: 0,
    charStrings: 999,
    private: [0, 999]
  }, i = {}, s = [], o, l = 1; l < e.length; l += 1)
    o = e.get(l), s.push(o.name);
  var u = [];
  r.header = yv(), r.nameIndex = wv([t.postScriptName]);
  var h = ts(a, u);
  return r.topDictIndex = rs(h), r.globalSubrIndex = xv(), r.charsets = Sv(s, u), r.charStringsIndex = Tv(e), r.privateDict = _v(i, u), r.stringIndex = bv(u), a.charset = r.header.sizeOf() + r.nameIndex.sizeOf() + r.topDictIndex.sizeOf() + r.stringIndex.sizeOf() + r.globalSubrIndex.sizeOf(), a.encoding = 0, a.charStrings = a.charset + r.charsets.sizeOf(), a.private[1] = a.charStrings + r.charStringsIndex.sizeOf(), h = ts(a, u), r.topDictIndex = rs(h), r;
}
var El = {
  parse: gv,
  make: kv
};
function Av(e, t) {
  var r = {}, n = new we.Parser(e, t);
  return r.version = n.parseVersion(), r.fontRevision = Math.round(n.parseFixed() * 1e3) / 1e3, r.checkSumAdjustment = n.parseULong(), r.magicNumber = n.parseULong(), Ee.argument(r.magicNumber === 1594834165, "Font header has wrong magic number."), r.flags = n.parseUShort(), r.unitsPerEm = n.parseUShort(), r.created = n.parseLongDateTime(), r.modified = n.parseLongDateTime(), r.xMin = n.parseShort(), r.yMin = n.parseShort(), r.xMax = n.parseShort(), r.yMax = n.parseShort(), r.macStyle = n.parseUShort(), r.lowestRecPPEM = n.parseUShort(), r.fontDirectionHint = n.parseShort(), r.indexToLocFormat = n.parseShort(), r.glyphDataFormat = n.parseShort(), r;
}
function Rv(e) {
  var t = Math.round((/* @__PURE__ */ new Date()).getTime() / 1e3) + 2082844800, r = t;
  return e.createdTimestamp && (r = e.createdTimestamp + 2082844800), new ge.Table("head", [
    {
      name: "version",
      type: "FIXED",
      value: 65536
    },
    {
      name: "fontRevision",
      type: "FIXED",
      value: 65536
    },
    {
      name: "checkSumAdjustment",
      type: "ULONG",
      value: 0
    },
    {
      name: "magicNumber",
      type: "ULONG",
      value: 1594834165
    },
    {
      name: "flags",
      type: "USHORT",
      value: 0
    },
    {
      name: "unitsPerEm",
      type: "USHORT",
      value: 1e3
    },
    {
      name: "created",
      type: "LONGDATETIME",
      value: r
    },
    {
      name: "modified",
      type: "LONGDATETIME",
      value: t
    },
    {
      name: "xMin",
      type: "SHORT",
      value: 0
    },
    {
      name: "yMin",
      type: "SHORT",
      value: 0
    },
    {
      name: "xMax",
      type: "SHORT",
      value: 0
    },
    {
      name: "yMax",
      type: "SHORT",
      value: 0
    },
    {
      name: "macStyle",
      type: "USHORT",
      value: 0
    },
    {
      name: "lowestRecPPEM",
      type: "USHORT",
      value: 0
    },
    {
      name: "fontDirectionHint",
      type: "SHORT",
      value: 2
    },
    {
      name: "indexToLocFormat",
      type: "SHORT",
      value: 0
    },
    {
      name: "glyphDataFormat",
      type: "SHORT",
      value: 0
    }
  ], e);
}
var Tl = {
  parse: Av,
  make: Rv
};
function Cv(e, t) {
  var r = {}, n = new we.Parser(e, t);
  return r.version = n.parseVersion(), r.ascender = n.parseShort(), r.descender = n.parseShort(), r.lineGap = n.parseShort(), r.advanceWidthMax = n.parseUShort(), r.minLeftSideBearing = n.parseShort(), r.minRightSideBearing = n.parseShort(), r.xMaxExtent = n.parseShort(), r.caretSlopeRise = n.parseShort(), r.caretSlopeRun = n.parseShort(), r.caretOffset = n.parseShort(), n.relativeOffset += 8, r.metricDataFormat = n.parseShort(), r.numberOfHMetrics = n.parseUShort(), r;
}
function Ov(e) {
  return new ge.Table("hhea", [
    {
      name: "version",
      type: "FIXED",
      value: 65536
    },
    {
      name: "ascender",
      type: "FWORD",
      value: 0
    },
    {
      name: "descender",
      type: "FWORD",
      value: 0
    },
    {
      name: "lineGap",
      type: "FWORD",
      value: 0
    },
    {
      name: "advanceWidthMax",
      type: "UFWORD",
      value: 0
    },
    {
      name: "minLeftSideBearing",
      type: "FWORD",
      value: 0
    },
    {
      name: "minRightSideBearing",
      type: "FWORD",
      value: 0
    },
    {
      name: "xMaxExtent",
      type: "FWORD",
      value: 0
    },
    {
      name: "caretSlopeRise",
      type: "SHORT",
      value: 1
    },
    {
      name: "caretSlopeRun",
      type: "SHORT",
      value: 0
    },
    {
      name: "caretOffset",
      type: "SHORT",
      value: 0
    },
    {
      name: "reserved1",
      type: "SHORT",
      value: 0
    },
    {
      name: "reserved2",
      type: "SHORT",
      value: 0
    },
    {
      name: "reserved3",
      type: "SHORT",
      value: 0
    },
    {
      name: "reserved4",
      type: "SHORT",
      value: 0
    },
    {
      name: "metricDataFormat",
      type: "SHORT",
      value: 0
    },
    {
      name: "numberOfHMetrics",
      type: "USHORT",
      value: 0
    }
  ], e);
}
var _l = {
  parse: Cv,
  make: Ov
};
function Iv(e, t, r, n, a) {
  for (var i, s, o = new we.Parser(e, t), l = 0; l < n; l += 1) {
    l < r && (i = o.parseUShort(), s = o.parseShort());
    var u = a.get(l);
    u.advanceWidth = i, u.leftSideBearing = s;
  }
}
function Nv(e, t, r, n, a) {
  e._hmtxTableData = {};
  for (var i, s, o = new we.Parser(t, r), l = 0; l < a; l += 1)
    l < n && (i = o.parseUShort(), s = o.parseShort()), e._hmtxTableData[l] = {
      advanceWidth: i,
      leftSideBearing: s
    };
}
function Lv(e, t, r, n, a, i, s) {
  s.lowMemory ? Nv(e, t, r, n, a) : Iv(t, r, n, a, i);
}
function Dv(e) {
  for (var t = new ge.Table("hmtx", []), r = 0; r < e.length; r += 1) {
    var n = e.get(r), a = n.advanceWidth || 0, i = n.leftSideBearing || 0;
    t.fields.push({
      name: "advanceWidth_" + r,
      type: "USHORT",
      value: a
    }), t.fields.push({
      name: "leftSideBearing_" + r,
      type: "SHORT",
      value: i
    });
  }
  return t;
}
var kl = {
  parse: Lv,
  make: Dv
};
function Fv(e) {
  for (var t = new ge.Table("ltag", [
    {
      name: "version",
      type: "ULONG",
      value: 1
    },
    {
      name: "flags",
      type: "ULONG",
      value: 0
    },
    {
      name: "numTags",
      type: "ULONG",
      value: e.length
    }
  ]), r = "", n = 12 + e.length * 4, a = 0; a < e.length; ++a) {
    var i = r.indexOf(e[a]);
    i < 0 && (i = r.length, r += e[a]), t.fields.push({
      name: "offset " + a,
      type: "USHORT",
      value: n + i
    }), t.fields.push({
      name: "length " + a,
      type: "USHORT",
      value: e[a].length
    });
  }
  return t.fields.push({
    name: "stringPool",
    type: "CHARARRAY",
    value: r
  }), t;
}
function Pv(e, t) {
  var r = new we.Parser(e, t), n = r.parseULong();
  Ee.argument(n === 1, "Unsupported ltag table version."), r.skip("uLong", 1);
  for (var a = r.parseULong(), i = [], s = 0; s < a; s++) {
    for (var o = "", l = t + r.parseUShort(), u = r.parseUShort(), h = l; h < l + u; ++h) o += String.fromCharCode(e.getInt8(h));
    i.push(o);
  }
  return i;
}
var Al = {
  make: Fv,
  parse: Pv
};
function Uv(e, t) {
  var r = {}, n = new we.Parser(e, t);
  return r.version = n.parseVersion(), r.numGlyphs = n.parseUShort(), r.version === 1 && (r.maxPoints = n.parseUShort(), r.maxContours = n.parseUShort(), r.maxCompositePoints = n.parseUShort(), r.maxCompositeContours = n.parseUShort(), r.maxZones = n.parseUShort(), r.maxTwilightPoints = n.parseUShort(), r.maxStorage = n.parseUShort(), r.maxFunctionDefs = n.parseUShort(), r.maxInstructionDefs = n.parseUShort(), r.maxStackElements = n.parseUShort(), r.maxSizeOfInstructions = n.parseUShort(), r.maxComponentElements = n.parseUShort(), r.maxComponentDepth = n.parseUShort()), r;
}
function Bv(e) {
  return new ge.Table("maxp", [{
    name: "version",
    type: "FIXED",
    value: 20480
  }, {
    name: "numGlyphs",
    type: "USHORT",
    value: e
  }]);
}
var Rl = {
  parse: Uv,
  make: Bv
}, Cl = [
  "copyright",
  "fontFamily",
  "fontSubfamily",
  "uniqueID",
  "fullName",
  "version",
  "postScriptName",
  "trademark",
  "manufacturer",
  "designer",
  "description",
  "manufacturerURL",
  "designerURL",
  "license",
  "licenseURL",
  "reserved",
  "preferredFamily",
  "preferredSubfamily",
  "compatibleFullName",
  "sampleText",
  "postScriptFindFontName",
  "wwsFamily",
  "wwsSubfamily"
], Ol = {
  0: "en",
  1: "fr",
  2: "de",
  3: "it",
  4: "nl",
  5: "sv",
  6: "es",
  7: "da",
  8: "pt",
  9: "no",
  10: "he",
  11: "ja",
  12: "ar",
  13: "fi",
  14: "el",
  15: "is",
  16: "mt",
  17: "tr",
  18: "hr",
  19: "zh-Hant",
  20: "ur",
  21: "hi",
  22: "th",
  23: "ko",
  24: "lt",
  25: "pl",
  26: "hu",
  27: "es",
  28: "lv",
  29: "se",
  30: "fo",
  31: "fa",
  32: "ru",
  33: "zh",
  34: "nl-BE",
  35: "ga",
  36: "sq",
  37: "ro",
  38: "cz",
  39: "sk",
  40: "si",
  41: "yi",
  42: "sr",
  43: "mk",
  44: "bg",
  45: "uk",
  46: "be",
  47: "uz",
  48: "kk",
  49: "az-Cyrl",
  50: "az-Arab",
  51: "hy",
  52: "ka",
  53: "mo",
  54: "ky",
  55: "tg",
  56: "tk",
  57: "mn-CN",
  58: "mn",
  59: "ps",
  60: "ks",
  61: "ku",
  62: "sd",
  63: "bo",
  64: "ne",
  65: "sa",
  66: "mr",
  67: "bn",
  68: "as",
  69: "gu",
  70: "pa",
  71: "or",
  72: "ml",
  73: "kn",
  74: "ta",
  75: "te",
  76: "si",
  77: "my",
  78: "km",
  79: "lo",
  80: "vi",
  81: "id",
  82: "tl",
  83: "ms",
  84: "ms-Arab",
  85: "am",
  86: "ti",
  87: "om",
  88: "so",
  89: "sw",
  90: "rw",
  91: "rn",
  92: "ny",
  93: "mg",
  94: "eo",
  128: "cy",
  129: "eu",
  130: "ca",
  131: "la",
  132: "qu",
  133: "gn",
  134: "ay",
  135: "tt",
  136: "ug",
  137: "dz",
  138: "jv",
  139: "su",
  140: "gl",
  141: "af",
  142: "br",
  143: "iu",
  144: "gd",
  145: "gv",
  146: "ga",
  147: "to",
  148: "el-polyton",
  149: "kl",
  150: "az",
  151: "nn"
}, Mv = {
  0: 0,
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
  7: 0,
  8: 0,
  9: 0,
  10: 5,
  11: 1,
  12: 4,
  13: 0,
  14: 6,
  15: 0,
  16: 0,
  17: 0,
  18: 0,
  19: 2,
  20: 4,
  21: 9,
  22: 21,
  23: 3,
  24: 29,
  25: 29,
  26: 29,
  27: 29,
  28: 29,
  29: 0,
  30: 0,
  31: 4,
  32: 7,
  33: 25,
  34: 0,
  35: 0,
  36: 0,
  37: 0,
  38: 29,
  39: 29,
  40: 0,
  41: 5,
  42: 7,
  43: 7,
  44: 7,
  45: 7,
  46: 7,
  47: 7,
  48: 7,
  49: 7,
  50: 4,
  51: 24,
  52: 23,
  53: 7,
  54: 7,
  55: 7,
  56: 7,
  57: 27,
  58: 7,
  59: 4,
  60: 4,
  61: 4,
  62: 4,
  63: 26,
  64: 9,
  65: 9,
  66: 9,
  67: 13,
  68: 13,
  69: 11,
  70: 10,
  71: 12,
  72: 17,
  73: 16,
  74: 14,
  75: 15,
  76: 18,
  77: 19,
  78: 20,
  79: 22,
  80: 30,
  81: 0,
  82: 0,
  83: 0,
  84: 4,
  85: 28,
  86: 28,
  87: 28,
  88: 0,
  89: 0,
  90: 0,
  91: 0,
  92: 0,
  93: 0,
  94: 0,
  128: 0,
  129: 0,
  130: 0,
  131: 0,
  132: 0,
  133: 0,
  134: 0,
  135: 7,
  136: 4,
  137: 26,
  138: 0,
  139: 0,
  140: 0,
  141: 0,
  142: 0,
  143: 28,
  144: 0,
  145: 0,
  146: 0,
  147: 0,
  148: 6,
  149: 0,
  150: 0,
  151: 0
}, Il = {
  1078: "af",
  1052: "sq",
  1156: "gsw",
  1118: "am",
  5121: "ar-DZ",
  15361: "ar-BH",
  3073: "ar",
  2049: "ar-IQ",
  11265: "ar-JO",
  13313: "ar-KW",
  12289: "ar-LB",
  4097: "ar-LY",
  6145: "ary",
  8193: "ar-OM",
  16385: "ar-QA",
  1025: "ar-SA",
  10241: "ar-SY",
  7169: "aeb",
  14337: "ar-AE",
  9217: "ar-YE",
  1067: "hy",
  1101: "as",
  2092: "az-Cyrl",
  1068: "az",
  1133: "ba",
  1069: "eu",
  1059: "be",
  2117: "bn",
  1093: "bn-IN",
  8218: "bs-Cyrl",
  5146: "bs",
  1150: "br",
  1026: "bg",
  1027: "ca",
  3076: "zh-HK",
  5124: "zh-MO",
  2052: "zh",
  4100: "zh-SG",
  1028: "zh-TW",
  1155: "co",
  1050: "hr",
  4122: "hr-BA",
  1029: "cs",
  1030: "da",
  1164: "prs",
  1125: "dv",
  2067: "nl-BE",
  1043: "nl",
  3081: "en-AU",
  10249: "en-BZ",
  4105: "en-CA",
  9225: "en-029",
  16393: "en-IN",
  6153: "en-IE",
  8201: "en-JM",
  17417: "en-MY",
  5129: "en-NZ",
  13321: "en-PH",
  18441: "en-SG",
  7177: "en-ZA",
  11273: "en-TT",
  2057: "en-GB",
  1033: "en",
  12297: "en-ZW",
  1061: "et",
  1080: "fo",
  1124: "fil",
  1035: "fi",
  2060: "fr-BE",
  3084: "fr-CA",
  1036: "fr",
  5132: "fr-LU",
  6156: "fr-MC",
  4108: "fr-CH",
  1122: "fy",
  1110: "gl",
  1079: "ka",
  3079: "de-AT",
  1031: "de",
  5127: "de-LI",
  4103: "de-LU",
  2055: "de-CH",
  1032: "el",
  1135: "kl",
  1095: "gu",
  1128: "ha",
  1037: "he",
  1081: "hi",
  1038: "hu",
  1039: "is",
  1136: "ig",
  1057: "id",
  1117: "iu",
  2141: "iu-Latn",
  2108: "ga",
  1076: "xh",
  1077: "zu",
  1040: "it",
  2064: "it-CH",
  1041: "ja",
  1099: "kn",
  1087: "kk",
  1107: "km",
  1158: "quc",
  1159: "rw",
  1089: "sw",
  1111: "kok",
  1042: "ko",
  1088: "ky",
  1108: "lo",
  1062: "lv",
  1063: "lt",
  2094: "dsb",
  1134: "lb",
  1071: "mk",
  2110: "ms-BN",
  1086: "ms",
  1100: "ml",
  1082: "mt",
  1153: "mi",
  1146: "arn",
  1102: "mr",
  1148: "moh",
  1104: "mn",
  2128: "mn-CN",
  1121: "ne",
  1044: "nb",
  2068: "nn",
  1154: "oc",
  1096: "or",
  1123: "ps",
  1045: "pl",
  1046: "pt",
  2070: "pt-PT",
  1094: "pa",
  1131: "qu-BO",
  2155: "qu-EC",
  3179: "qu",
  1048: "ro",
  1047: "rm",
  1049: "ru",
  9275: "smn",
  4155: "smj-NO",
  5179: "smj",
  3131: "se-FI",
  1083: "se",
  2107: "se-SE",
  8251: "sms",
  6203: "sma-NO",
  7227: "sms",
  1103: "sa",
  7194: "sr-Cyrl-BA",
  3098: "sr",
  6170: "sr-Latn-BA",
  2074: "sr-Latn",
  1132: "nso",
  1074: "tn",
  1115: "si",
  1051: "sk",
  1060: "sl",
  11274: "es-AR",
  16394: "es-BO",
  13322: "es-CL",
  9226: "es-CO",
  5130: "es-CR",
  7178: "es-DO",
  12298: "es-EC",
  17418: "es-SV",
  4106: "es-GT",
  18442: "es-HN",
  2058: "es-MX",
  19466: "es-NI",
  6154: "es-PA",
  15370: "es-PY",
  10250: "es-PE",
  20490: "es-PR",
  3082: "es",
  1034: "es",
  21514: "es-US",
  14346: "es-UY",
  8202: "es-VE",
  2077: "sv-FI",
  1053: "sv",
  1114: "syr",
  1064: "tg",
  2143: "tzm",
  1097: "ta",
  1092: "tt",
  1098: "te",
  1054: "th",
  1105: "bo",
  1055: "tr",
  1090: "tk",
  1152: "ug",
  1058: "uk",
  1070: "hsb",
  1056: "ur",
  2115: "uz-Cyrl",
  1091: "uz",
  1066: "vi",
  1106: "cy",
  1160: "wo",
  1157: "sah",
  1144: "ii",
  1130: "yo"
};
function Gv(e, t, r) {
  switch (e) {
    case 0:
      if (t === 65535) return "und";
      if (r) return r[t];
      break;
    case 1:
      return Ol[t];
    case 3:
      return Il[t];
  }
}
var Ra = "utf-16", Hv = {
  0: "macintosh",
  1: "x-mac-japanese",
  2: "x-mac-chinesetrad",
  3: "x-mac-korean",
  6: "x-mac-greek",
  7: "x-mac-cyrillic",
  9: "x-mac-devanagai",
  10: "x-mac-gurmukhi",
  11: "x-mac-gujarati",
  12: "x-mac-oriya",
  13: "x-mac-bengali",
  14: "x-mac-tamil",
  15: "x-mac-telugu",
  16: "x-mac-kannada",
  17: "x-mac-malayalam",
  18: "x-mac-sinhalese",
  19: "x-mac-burmese",
  20: "x-mac-khmer",
  21: "x-mac-thai",
  22: "x-mac-lao",
  23: "x-mac-georgian",
  24: "x-mac-armenian",
  25: "x-mac-chinesesimp",
  26: "x-mac-tibetan",
  27: "x-mac-mongolian",
  28: "x-mac-ethiopic",
  29: "x-mac-ce",
  30: "x-mac-vietnamese",
  31: "x-mac-extarabic"
}, Wv = {
  15: "x-mac-icelandic",
  17: "x-mac-turkish",
  18: "x-mac-croatian",
  24: "x-mac-ce",
  25: "x-mac-ce",
  26: "x-mac-ce",
  27: "x-mac-ce",
  28: "x-mac-ce",
  30: "x-mac-icelandic",
  37: "x-mac-romanian",
  38: "x-mac-ce",
  39: "x-mac-ce",
  40: "x-mac-ce",
  143: "x-mac-inuit",
  146: "x-mac-gaelic"
};
function Nl(e, t, r) {
  switch (e) {
    case 0:
      return Ra;
    case 1:
      return Wv[r] || Hv[t];
    case 3:
      if (t === 1 || t === 10) return Ra;
      break;
  }
}
function zv(e, t, r) {
  for (var n = {}, a = new we.Parser(e, t), i = a.parseUShort(), s = a.parseUShort(), o = a.offset + a.parseUShort(), l = 0; l < s; l++) {
    var u = a.parseUShort(), h = a.parseUShort(), m = a.parseUShort(), d = a.parseUShort(), p = Cl[d] || d, v = a.parseUShort(), y = a.parseUShort(), w = Gv(u, m, r), S = Nl(u, h, m);
    if (S !== void 0 && w !== void 0) {
      var T = void 0;
      if (S === Ra ? T = fr.UTF16(e, o + y, v) : T = fr.MACSTRING(e, o + y, v, S), T) {
        var C = n[p];
        C === void 0 && (C = n[p] = {}), C[w] = T;
      }
    }
  }
  return i === 1 && a.parseUShort(), n;
}
function oa(e) {
  var t = {};
  for (var r in e) t[e[r]] = parseInt(r);
  return t;
}
function ns(e, t, r, n, a, i) {
  return new ge.Record("NameRecord", [
    {
      name: "platformID",
      type: "USHORT",
      value: e
    },
    {
      name: "encodingID",
      type: "USHORT",
      value: t
    },
    {
      name: "languageID",
      type: "USHORT",
      value: r
    },
    {
      name: "nameID",
      type: "USHORT",
      value: n
    },
    {
      name: "length",
      type: "USHORT",
      value: a
    },
    {
      name: "offset",
      type: "USHORT",
      value: i
    }
  ]);
}
function jv(e, t) {
  var r = e.length, n = t.length - r + 1;
  e: for (var a = 0; a < n; a++) for (; a < n; a++) {
    for (var i = 0; i < r; i++) if (t[a + i] !== e[i]) continue e;
    return a;
  }
  return -1;
}
function as(e, t) {
  var r = jv(e, t);
  if (r < 0) {
    r = t.length;
    for (var n = 0, a = e.length; n < a; ++n) t.push(e[n]);
  }
  return r;
}
function Vv(e, t) {
  var r, n = [], a = {}, i = oa(Cl);
  for (var s in e) {
    var o = i[s];
    if (o === void 0 && (o = s), r = parseInt(o), isNaN(r)) throw new Error('Name table entry "' + s + '" does not exist, see nameTableNames for complete list.');
    a[r] = e[s], n.push(r);
  }
  for (var l = oa(Ol), u = oa(Il), h = [], m = [], d = 0; d < n.length; d++) {
    r = n[d];
    var p = a[r];
    for (var v in p) {
      var y = p[v], w = 1, S = l[v], T = Mv[S], C = Nl(w, T, S), I = me.MACSTRING(y, C);
      I === void 0 && (w = 0, S = t.indexOf(v), S < 0 && (S = t.length, t.push(v)), T = 4, I = me.UTF16(y));
      var b = as(I, m);
      h.push(ns(w, T, S, r, I.length, b));
      var g = u[v];
      if (g !== void 0) {
        var R = me.UTF16(y), D = as(R, m);
        h.push(ns(3, 1, g, r, R.length, D));
      }
    }
  }
  h.sort(function(Q, L) {
    return Q.platformID - L.platformID || Q.encodingID - L.encodingID || Q.languageID - L.languageID || Q.nameID - L.nameID;
  });
  for (var k = new ge.Table("name", [
    {
      name: "format",
      type: "USHORT",
      value: 0
    },
    {
      name: "count",
      type: "USHORT",
      value: h.length
    },
    {
      name: "stringOffset",
      type: "USHORT",
      value: 6 + h.length * 12
    }
  ]), j = 0; j < h.length; j++) k.fields.push({
    name: "record_" + j,
    type: "RECORD",
    value: h[j]
  });
  return k.fields.push({
    name: "strings",
    type: "LITERAL",
    value: m
  }), k;
}
var Ll = {
  parse: zv,
  make: Vv
}, Ca = [
  {
    begin: 0,
    end: 127
  },
  {
    begin: 128,
    end: 255
  },
  {
    begin: 256,
    end: 383
  },
  {
    begin: 384,
    end: 591
  },
  {
    begin: 592,
    end: 687
  },
  {
    begin: 688,
    end: 767
  },
  {
    begin: 768,
    end: 879
  },
  {
    begin: 880,
    end: 1023
  },
  {
    begin: 11392,
    end: 11519
  },
  {
    begin: 1024,
    end: 1279
  },
  {
    begin: 1328,
    end: 1423
  },
  {
    begin: 1424,
    end: 1535
  },
  {
    begin: 42240,
    end: 42559
  },
  {
    begin: 1536,
    end: 1791
  },
  {
    begin: 1984,
    end: 2047
  },
  {
    begin: 2304,
    end: 2431
  },
  {
    begin: 2432,
    end: 2559
  },
  {
    begin: 2560,
    end: 2687
  },
  {
    begin: 2688,
    end: 2815
  },
  {
    begin: 2816,
    end: 2943
  },
  {
    begin: 2944,
    end: 3071
  },
  {
    begin: 3072,
    end: 3199
  },
  {
    begin: 3200,
    end: 3327
  },
  {
    begin: 3328,
    end: 3455
  },
  {
    begin: 3584,
    end: 3711
  },
  {
    begin: 3712,
    end: 3839
  },
  {
    begin: 4256,
    end: 4351
  },
  {
    begin: 6912,
    end: 7039
  },
  {
    begin: 4352,
    end: 4607
  },
  {
    begin: 7680,
    end: 7935
  },
  {
    begin: 7936,
    end: 8191
  },
  {
    begin: 8192,
    end: 8303
  },
  {
    begin: 8304,
    end: 8351
  },
  {
    begin: 8352,
    end: 8399
  },
  {
    begin: 8400,
    end: 8447
  },
  {
    begin: 8448,
    end: 8527
  },
  {
    begin: 8528,
    end: 8591
  },
  {
    begin: 8592,
    end: 8703
  },
  {
    begin: 8704,
    end: 8959
  },
  {
    begin: 8960,
    end: 9215
  },
  {
    begin: 9216,
    end: 9279
  },
  {
    begin: 9280,
    end: 9311
  },
  {
    begin: 9312,
    end: 9471
  },
  {
    begin: 9472,
    end: 9599
  },
  {
    begin: 9600,
    end: 9631
  },
  {
    begin: 9632,
    end: 9727
  },
  {
    begin: 9728,
    end: 9983
  },
  {
    begin: 9984,
    end: 10175
  },
  {
    begin: 12288,
    end: 12351
  },
  {
    begin: 12352,
    end: 12447
  },
  {
    begin: 12448,
    end: 12543
  },
  {
    begin: 12544,
    end: 12591
  },
  {
    begin: 12592,
    end: 12687
  },
  {
    begin: 43072,
    end: 43135
  },
  {
    begin: 12800,
    end: 13055
  },
  {
    begin: 13056,
    end: 13311
  },
  {
    begin: 44032,
    end: 55215
  },
  {
    begin: 55296,
    end: 57343
  },
  {
    begin: 67840,
    end: 67871
  },
  {
    begin: 19968,
    end: 40959
  },
  {
    begin: 57344,
    end: 63743
  },
  {
    begin: 12736,
    end: 12783
  },
  {
    begin: 64256,
    end: 64335
  },
  {
    begin: 64336,
    end: 65023
  },
  {
    begin: 65056,
    end: 65071
  },
  {
    begin: 65040,
    end: 65055
  },
  {
    begin: 65104,
    end: 65135
  },
  {
    begin: 65136,
    end: 65279
  },
  {
    begin: 65280,
    end: 65519
  },
  {
    begin: 65520,
    end: 65535
  },
  {
    begin: 3840,
    end: 4095
  },
  {
    begin: 1792,
    end: 1871
  },
  {
    begin: 1920,
    end: 1983
  },
  {
    begin: 3456,
    end: 3583
  },
  {
    begin: 4096,
    end: 4255
  },
  {
    begin: 4608,
    end: 4991
  },
  {
    begin: 5024,
    end: 5119
  },
  {
    begin: 5120,
    end: 5759
  },
  {
    begin: 5760,
    end: 5791
  },
  {
    begin: 5792,
    end: 5887
  },
  {
    begin: 6016,
    end: 6143
  },
  {
    begin: 6144,
    end: 6319
  },
  {
    begin: 10240,
    end: 10495
  },
  {
    begin: 40960,
    end: 42127
  },
  {
    begin: 5888,
    end: 5919
  },
  {
    begin: 66304,
    end: 66351
  },
  {
    begin: 66352,
    end: 66383
  },
  {
    begin: 66560,
    end: 66639
  },
  {
    begin: 118784,
    end: 119039
  },
  {
    begin: 119808,
    end: 120831
  },
  {
    begin: 1044480,
    end: 1048573
  },
  {
    begin: 65024,
    end: 65039
  },
  {
    begin: 917504,
    end: 917631
  },
  {
    begin: 6400,
    end: 6479
  },
  {
    begin: 6480,
    end: 6527
  },
  {
    begin: 6528,
    end: 6623
  },
  {
    begin: 6656,
    end: 6687
  },
  {
    begin: 11264,
    end: 11359
  },
  {
    begin: 11568,
    end: 11647
  },
  {
    begin: 19904,
    end: 19967
  },
  {
    begin: 43008,
    end: 43055
  },
  {
    begin: 65536,
    end: 65663
  },
  {
    begin: 65856,
    end: 65935
  },
  {
    begin: 66432,
    end: 66463
  },
  {
    begin: 66464,
    end: 66527
  },
  {
    begin: 66640,
    end: 66687
  },
  {
    begin: 66688,
    end: 66735
  },
  {
    begin: 67584,
    end: 67647
  },
  {
    begin: 68096,
    end: 68191
  },
  {
    begin: 119552,
    end: 119647
  },
  {
    begin: 73728,
    end: 74751
  },
  {
    begin: 119648,
    end: 119679
  },
  {
    begin: 7040,
    end: 7103
  },
  {
    begin: 7168,
    end: 7247
  },
  {
    begin: 7248,
    end: 7295
  },
  {
    begin: 43136,
    end: 43231
  },
  {
    begin: 43264,
    end: 43311
  },
  {
    begin: 43312,
    end: 43359
  },
  {
    begin: 43520,
    end: 43615
  },
  {
    begin: 65936,
    end: 65999
  },
  {
    begin: 66e3,
    end: 66047
  },
  {
    begin: 66208,
    end: 66271
  },
  {
    begin: 127024,
    end: 127135
  }
];
function qv(e) {
  for (var t = 0; t < Ca.length; t += 1) {
    var r = Ca[t];
    if (e >= r.begin && e < r.end) return t;
  }
  return -1;
}
function Kv(e, t) {
  var r = {}, n = new we.Parser(e, t);
  r.version = n.parseUShort(), r.xAvgCharWidth = n.parseShort(), r.usWeightClass = n.parseUShort(), r.usWidthClass = n.parseUShort(), r.fsType = n.parseUShort(), r.ySubscriptXSize = n.parseShort(), r.ySubscriptYSize = n.parseShort(), r.ySubscriptXOffset = n.parseShort(), r.ySubscriptYOffset = n.parseShort(), r.ySuperscriptXSize = n.parseShort(), r.ySuperscriptYSize = n.parseShort(), r.ySuperscriptXOffset = n.parseShort(), r.ySuperscriptYOffset = n.parseShort(), r.yStrikeoutSize = n.parseShort(), r.yStrikeoutPosition = n.parseShort(), r.sFamilyClass = n.parseShort(), r.panose = [];
  for (var a = 0; a < 10; a++) r.panose[a] = n.parseByte();
  return r.ulUnicodeRange1 = n.parseULong(), r.ulUnicodeRange2 = n.parseULong(), r.ulUnicodeRange3 = n.parseULong(), r.ulUnicodeRange4 = n.parseULong(), r.achVendID = String.fromCharCode(n.parseByte(), n.parseByte(), n.parseByte(), n.parseByte()), r.fsSelection = n.parseUShort(), r.usFirstCharIndex = n.parseUShort(), r.usLastCharIndex = n.parseUShort(), r.sTypoAscender = n.parseShort(), r.sTypoDescender = n.parseShort(), r.sTypoLineGap = n.parseShort(), r.usWinAscent = n.parseUShort(), r.usWinDescent = n.parseUShort(), r.version >= 1 && (r.ulCodePageRange1 = n.parseULong(), r.ulCodePageRange2 = n.parseULong()), r.version >= 2 && (r.sxHeight = n.parseShort(), r.sCapHeight = n.parseShort(), r.usDefaultChar = n.parseUShort(), r.usBreakChar = n.parseUShort(), r.usMaxContent = n.parseUShort()), r;
}
function $v(e) {
  return new ge.Table("OS/2", [
    {
      name: "version",
      type: "USHORT",
      value: 3
    },
    {
      name: "xAvgCharWidth",
      type: "SHORT",
      value: 0
    },
    {
      name: "usWeightClass",
      type: "USHORT",
      value: 0
    },
    {
      name: "usWidthClass",
      type: "USHORT",
      value: 0
    },
    {
      name: "fsType",
      type: "USHORT",
      value: 0
    },
    {
      name: "ySubscriptXSize",
      type: "SHORT",
      value: 650
    },
    {
      name: "ySubscriptYSize",
      type: "SHORT",
      value: 699
    },
    {
      name: "ySubscriptXOffset",
      type: "SHORT",
      value: 0
    },
    {
      name: "ySubscriptYOffset",
      type: "SHORT",
      value: 140
    },
    {
      name: "ySuperscriptXSize",
      type: "SHORT",
      value: 650
    },
    {
      name: "ySuperscriptYSize",
      type: "SHORT",
      value: 699
    },
    {
      name: "ySuperscriptXOffset",
      type: "SHORT",
      value: 0
    },
    {
      name: "ySuperscriptYOffset",
      type: "SHORT",
      value: 479
    },
    {
      name: "yStrikeoutSize",
      type: "SHORT",
      value: 49
    },
    {
      name: "yStrikeoutPosition",
      type: "SHORT",
      value: 258
    },
    {
      name: "sFamilyClass",
      type: "SHORT",
      value: 0
    },
    {
      name: "bFamilyType",
      type: "BYTE",
      value: 0
    },
    {
      name: "bSerifStyle",
      type: "BYTE",
      value: 0
    },
    {
      name: "bWeight",
      type: "BYTE",
      value: 0
    },
    {
      name: "bProportion",
      type: "BYTE",
      value: 0
    },
    {
      name: "bContrast",
      type: "BYTE",
      value: 0
    },
    {
      name: "bStrokeVariation",
      type: "BYTE",
      value: 0
    },
    {
      name: "bArmStyle",
      type: "BYTE",
      value: 0
    },
    {
      name: "bLetterform",
      type: "BYTE",
      value: 0
    },
    {
      name: "bMidline",
      type: "BYTE",
      value: 0
    },
    {
      name: "bXHeight",
      type: "BYTE",
      value: 0
    },
    {
      name: "ulUnicodeRange1",
      type: "ULONG",
      value: 0
    },
    {
      name: "ulUnicodeRange2",
      type: "ULONG",
      value: 0
    },
    {
      name: "ulUnicodeRange3",
      type: "ULONG",
      value: 0
    },
    {
      name: "ulUnicodeRange4",
      type: "ULONG",
      value: 0
    },
    {
      name: "achVendID",
      type: "CHARARRAY",
      value: "XXXX"
    },
    {
      name: "fsSelection",
      type: "USHORT",
      value: 0
    },
    {
      name: "usFirstCharIndex",
      type: "USHORT",
      value: 0
    },
    {
      name: "usLastCharIndex",
      type: "USHORT",
      value: 0
    },
    {
      name: "sTypoAscender",
      type: "SHORT",
      value: 0
    },
    {
      name: "sTypoDescender",
      type: "SHORT",
      value: 0
    },
    {
      name: "sTypoLineGap",
      type: "SHORT",
      value: 0
    },
    {
      name: "usWinAscent",
      type: "USHORT",
      value: 0
    },
    {
      name: "usWinDescent",
      type: "USHORT",
      value: 0
    },
    {
      name: "ulCodePageRange1",
      type: "ULONG",
      value: 0
    },
    {
      name: "ulCodePageRange2",
      type: "ULONG",
      value: 0
    },
    {
      name: "sxHeight",
      type: "SHORT",
      value: 0
    },
    {
      name: "sCapHeight",
      type: "SHORT",
      value: 0
    },
    {
      name: "usDefaultChar",
      type: "USHORT",
      value: 0
    },
    {
      name: "usBreakChar",
      type: "USHORT",
      value: 0
    },
    {
      name: "usMaxContext",
      type: "USHORT",
      value: 0
    }
  ], e);
}
var Oa = {
  parse: Kv,
  make: $v,
  unicodeRanges: Ca,
  getUnicodeRange: qv
};
function Xv(e, t) {
  var r = {}, n = new we.Parser(e, t);
  switch (r.version = n.parseVersion(), r.italicAngle = n.parseFixed(), r.underlinePosition = n.parseShort(), r.underlineThickness = n.parseShort(), r.isFixedPitch = n.parseULong(), r.minMemType42 = n.parseULong(), r.maxMemType42 = n.parseULong(), r.minMemType1 = n.parseULong(), r.maxMemType1 = n.parseULong(), r.version) {
    case 1:
      r.names = Gt.slice();
      break;
    case 2:
      r.numberOfGlyphs = n.parseUShort(), r.glyphNameIndex = new Array(r.numberOfGlyphs);
      for (var a = 0; a < r.numberOfGlyphs; a++) r.glyphNameIndex[a] = n.parseUShort();
      r.names = [];
      for (var i = 0; i < r.numberOfGlyphs; i++) if (r.glyphNameIndex[i] >= Gt.length) {
        var s = n.parseChar();
        r.names.push(n.parseString(s));
      }
      break;
    case 2.5:
      r.numberOfGlyphs = n.parseUShort(), r.offset = new Array(r.numberOfGlyphs);
      for (var o = 0; o < r.numberOfGlyphs; o++) r.offset[o] = n.parseChar();
      break;
  }
  return r;
}
function Yv() {
  return new ge.Table("post", [
    {
      name: "version",
      type: "FIXED",
      value: 196608
    },
    {
      name: "italicAngle",
      type: "FIXED",
      value: 0
    },
    {
      name: "underlinePosition",
      type: "FWORD",
      value: 0
    },
    {
      name: "underlineThickness",
      type: "FWORD",
      value: 0
    },
    {
      name: "isFixedPitch",
      type: "ULONG",
      value: 0
    },
    {
      name: "minMemType42",
      type: "ULONG",
      value: 0
    },
    {
      name: "maxMemType42",
      type: "ULONG",
      value: 0
    },
    {
      name: "minMemType1",
      type: "ULONG",
      value: 0
    },
    {
      name: "maxMemType1",
      type: "ULONG",
      value: 0
    }
  ]);
}
var Dl = {
  parse: Xv,
  make: Yv
}, Ze = new Array(9);
Ze[1] = function() {
  var t = this.offset + this.relativeOffset, r = this.parseUShort();
  if (r === 1) return {
    substFormat: 1,
    coverage: this.parsePointer(te.coverage),
    deltaGlyphId: this.parseUShort()
  };
  if (r === 2) return {
    substFormat: 2,
    coverage: this.parsePointer(te.coverage),
    substitute: this.parseOffset16List()
  };
  Ee.assert(!1, "0x" + t.toString(16) + ": lookup type 1 format must be 1 or 2.");
};
Ze[2] = function() {
  var t = this.parseUShort();
  return Ee.argument(t === 1, "GSUB Multiple Substitution Subtable identifier-format must be 1"), {
    substFormat: t,
    coverage: this.parsePointer(te.coverage),
    sequences: this.parseListOfLists()
  };
};
Ze[3] = function() {
  var t = this.parseUShort();
  return Ee.argument(t === 1, "GSUB Alternate Substitution Subtable identifier-format must be 1"), {
    substFormat: t,
    coverage: this.parsePointer(te.coverage),
    alternateSets: this.parseListOfLists()
  };
};
Ze[4] = function() {
  var t = this.parseUShort();
  return Ee.argument(t === 1, "GSUB ligature table identifier-format must be 1"), {
    substFormat: t,
    coverage: this.parsePointer(te.coverage),
    ligatureSets: this.parseListOfLists(function() {
      return {
        ligGlyph: this.parseUShort(),
        components: this.parseUShortList(this.parseUShort() - 1)
      };
    })
  };
};
var ir = {
  sequenceIndex: te.uShort,
  lookupListIndex: te.uShort
};
Ze[5] = function() {
  var t = this.offset + this.relativeOffset, r = this.parseUShort();
  if (r === 1) return {
    substFormat: r,
    coverage: this.parsePointer(te.coverage),
    ruleSets: this.parseListOfLists(function() {
      var i = this.parseUShort(), s = this.parseUShort();
      return {
        input: this.parseUShortList(i - 1),
        lookupRecords: this.parseRecordList(s, ir)
      };
    })
  };
  if (r === 2) return {
    substFormat: r,
    coverage: this.parsePointer(te.coverage),
    classDef: this.parsePointer(te.classDef),
    classSets: this.parseListOfLists(function() {
      var i = this.parseUShort(), s = this.parseUShort();
      return {
        classes: this.parseUShortList(i - 1),
        lookupRecords: this.parseRecordList(s, ir)
      };
    })
  };
  if (r === 3) {
    var n = this.parseUShort(), a = this.parseUShort();
    return {
      substFormat: r,
      coverages: this.parseList(n, te.pointer(te.coverage)),
      lookupRecords: this.parseRecordList(a, ir)
    };
  }
  Ee.assert(!1, "0x" + t.toString(16) + ": lookup type 5 format must be 1, 2 or 3.");
};
Ze[6] = function() {
  var t = this.offset + this.relativeOffset, r = this.parseUShort();
  if (r === 1) return {
    substFormat: 1,
    coverage: this.parsePointer(te.coverage),
    chainRuleSets: this.parseListOfLists(function() {
      return {
        backtrack: this.parseUShortList(),
        input: this.parseUShortList(this.parseShort() - 1),
        lookahead: this.parseUShortList(),
        lookupRecords: this.parseRecordList(ir)
      };
    })
  };
  if (r === 2) return {
    substFormat: 2,
    coverage: this.parsePointer(te.coverage),
    backtrackClassDef: this.parsePointer(te.classDef),
    inputClassDef: this.parsePointer(te.classDef),
    lookaheadClassDef: this.parsePointer(te.classDef),
    chainClassSet: this.parseListOfLists(function() {
      return {
        backtrack: this.parseUShortList(),
        input: this.parseUShortList(this.parseShort() - 1),
        lookahead: this.parseUShortList(),
        lookupRecords: this.parseRecordList(ir)
      };
    })
  };
  if (r === 3) return {
    substFormat: 3,
    backtrackCoverage: this.parseList(te.pointer(te.coverage)),
    inputCoverage: this.parseList(te.pointer(te.coverage)),
    lookaheadCoverage: this.parseList(te.pointer(te.coverage)),
    lookupRecords: this.parseRecordList(ir)
  };
  Ee.assert(!1, "0x" + t.toString(16) + ": lookup type 6 format must be 1, 2 or 3.");
};
Ze[7] = function() {
  var t = this.parseUShort();
  Ee.argument(t === 1, "GSUB Extension Substitution subtable identifier-format must be 1");
  var r = this.parseUShort(), n = new te(this.data, this.offset + this.parseULong());
  return {
    substFormat: 1,
    lookupType: r,
    extension: Ze[r].call(n)
  };
};
Ze[8] = function() {
  var t = this.parseUShort();
  return Ee.argument(t === 1, "GSUB Reverse Chaining Contextual Single Substitution Subtable identifier-format must be 1"), {
    substFormat: t,
    coverage: this.parsePointer(te.coverage),
    backtrackCoverage: this.parseList(te.pointer(te.coverage)),
    lookaheadCoverage: this.parseList(te.pointer(te.coverage)),
    substitutes: this.parseUShortList()
  };
};
function Zv(e, t) {
  t = t || 0;
  var r = new te(e, t), n = r.parseVersion(1);
  return Ee.argument(n === 1 || n === 1.1, "Unsupported GSUB table version."), n === 1 ? {
    version: n,
    scripts: r.parseScriptList(),
    features: r.parseFeatureList(),
    lookups: r.parseLookupList(Ze)
  } : {
    version: n,
    scripts: r.parseScriptList(),
    features: r.parseFeatureList(),
    lookups: r.parseLookupList(Ze),
    variations: r.parseFeatureVariationsList()
  };
}
var yr = new Array(9);
yr[1] = function(t) {
  return t.substFormat === 1 ? new ge.Table("substitutionTable", [
    {
      name: "substFormat",
      type: "USHORT",
      value: 1
    },
    {
      name: "coverage",
      type: "TABLE",
      value: new ge.Coverage(t.coverage)
    },
    {
      name: "deltaGlyphID",
      type: "USHORT",
      value: t.deltaGlyphId
    }
  ]) : new ge.Table("substitutionTable", [{
    name: "substFormat",
    type: "USHORT",
    value: 2
  }, {
    name: "coverage",
    type: "TABLE",
    value: new ge.Coverage(t.coverage)
  }].concat(ge.ushortList("substitute", t.substitute)));
};
yr[2] = function(t) {
  return Ee.assert(t.substFormat === 1, "Lookup type 2 substFormat must be 1."), new ge.Table("substitutionTable", [{
    name: "substFormat",
    type: "USHORT",
    value: 1
  }, {
    name: "coverage",
    type: "TABLE",
    value: new ge.Coverage(t.coverage)
  }].concat(ge.tableList("seqSet", t.sequences, function(r) {
    return new ge.Table("sequenceSetTable", ge.ushortList("sequence", r));
  })));
};
yr[3] = function(t) {
  return Ee.assert(t.substFormat === 1, "Lookup type 3 substFormat must be 1."), new ge.Table("substitutionTable", [{
    name: "substFormat",
    type: "USHORT",
    value: 1
  }, {
    name: "coverage",
    type: "TABLE",
    value: new ge.Coverage(t.coverage)
  }].concat(ge.tableList("altSet", t.alternateSets, function(r) {
    return new ge.Table("alternateSetTable", ge.ushortList("alternate", r));
  })));
};
yr[4] = function(t) {
  return Ee.assert(t.substFormat === 1, "Lookup type 4 substFormat must be 1."), new ge.Table("substitutionTable", [{
    name: "substFormat",
    type: "USHORT",
    value: 1
  }, {
    name: "coverage",
    type: "TABLE",
    value: new ge.Coverage(t.coverage)
  }].concat(ge.tableList("ligSet", t.ligatureSets, function(r) {
    return new ge.Table("ligatureSetTable", ge.tableList("ligature", r, function(n) {
      return new ge.Table("ligatureTable", [{
        name: "ligGlyph",
        type: "USHORT",
        value: n.ligGlyph
      }].concat(ge.ushortList("component", n.components, n.components.length + 1)));
    }));
  })));
};
yr[6] = function(t) {
  if (t.substFormat === 1) return new ge.Table("chainContextTable", [{
    name: "substFormat",
    type: "USHORT",
    value: t.substFormat
  }, {
    name: "coverage",
    type: "TABLE",
    value: new ge.Coverage(t.coverage)
  }].concat(ge.tableList("chainRuleSet", t.chainRuleSets, function(n) {
    return new ge.Table("chainRuleSetTable", ge.tableList("chainRule", n, function(a) {
      var i = ge.ushortList("backtrackGlyph", a.backtrack, a.backtrack.length).concat(ge.ushortList("inputGlyph", a.input, a.input.length + 1)).concat(ge.ushortList("lookaheadGlyph", a.lookahead, a.lookahead.length)).concat(ge.ushortList("substitution", [], a.lookupRecords.length));
      return a.lookupRecords.forEach(function(s, o) {
        i = i.concat({
          name: "sequenceIndex" + o,
          type: "USHORT",
          value: s.sequenceIndex
        }).concat({
          name: "lookupListIndex" + o,
          type: "USHORT",
          value: s.lookupListIndex
        });
      }), new ge.Table("chainRuleTable", i);
    }));
  })));
  if (t.substFormat === 2) Ee.assert(!1, "lookup type 6 format 2 is not yet supported.");
  else if (t.substFormat === 3) {
    var r = [{
      name: "substFormat",
      type: "USHORT",
      value: t.substFormat
    }];
    return r.push({
      name: "backtrackGlyphCount",
      type: "USHORT",
      value: t.backtrackCoverage.length
    }), t.backtrackCoverage.forEach(function(n, a) {
      r.push({
        name: "backtrackCoverage" + a,
        type: "TABLE",
        value: new ge.Coverage(n)
      });
    }), r.push({
      name: "inputGlyphCount",
      type: "USHORT",
      value: t.inputCoverage.length
    }), t.inputCoverage.forEach(function(n, a) {
      r.push({
        name: "inputCoverage" + a,
        type: "TABLE",
        value: new ge.Coverage(n)
      });
    }), r.push({
      name: "lookaheadGlyphCount",
      type: "USHORT",
      value: t.lookaheadCoverage.length
    }), t.lookaheadCoverage.forEach(function(n, a) {
      r.push({
        name: "lookaheadCoverage" + a,
        type: "TABLE",
        value: new ge.Coverage(n)
      });
    }), r.push({
      name: "substitutionCount",
      type: "USHORT",
      value: t.lookupRecords.length
    }), t.lookupRecords.forEach(function(n, a) {
      r = r.concat({
        name: "sequenceIndex" + a,
        type: "USHORT",
        value: n.sequenceIndex
      }).concat({
        name: "lookupListIndex" + a,
        type: "USHORT",
        value: n.lookupListIndex
      });
    }), new ge.Table("chainContextTable", r);
  }
  Ee.assert(!1, "lookup type 6 format must be 1, 2 or 3.");
};
function Jv(e) {
  return new ge.Table("GSUB", [
    {
      name: "version",
      type: "ULONG",
      value: 65536
    },
    {
      name: "scripts",
      type: "TABLE",
      value: new ge.ScriptList(e.scripts)
    },
    {
      name: "features",
      type: "TABLE",
      value: new ge.FeatureList(e.features)
    },
    {
      name: "lookups",
      type: "TABLE",
      value: new ge.LookupList(e.lookups, yr)
    }
  ]);
}
var Fl = {
  parse: Zv,
  make: Jv
};
function Qv(e, t) {
  var r = new we.Parser(e, t), n = r.parseULong();
  Ee.argument(n === 1, "Unsupported META table version."), r.parseULong(), r.parseULong();
  for (var a = r.parseULong(), i = {}, s = 0; s < a; s++) {
    var o = r.parseTag(), l = r.parseULong(), u = r.parseULong();
    i[o] = fr.UTF8(e, t + l, u);
  }
  return i;
}
function eg(e) {
  var t = Object.keys(e).length, r = "", n = 16 + t * 12, a = new ge.Table("meta", [
    {
      name: "version",
      type: "ULONG",
      value: 1
    },
    {
      name: "flags",
      type: "ULONG",
      value: 0
    },
    {
      name: "offset",
      type: "ULONG",
      value: n
    },
    {
      name: "numTags",
      type: "ULONG",
      value: t
    }
  ]);
  for (var i in e) {
    var s = r.length;
    r += e[i], a.fields.push({
      name: "tag " + i,
      type: "TAG",
      value: i
    }), a.fields.push({
      name: "offset " + i,
      type: "ULONG",
      value: n + s
    }), a.fields.push({
      name: "length " + i,
      type: "ULONG",
      value: e[i].length
    });
  }
  return a.fields.push({
    name: "stringPool",
    type: "CHARARRAY",
    value: r
  }), a;
}
var Pl = {
  parse: Qv,
  make: eg
};
function is(e) {
  return Math.log(e) / Math.log(2) | 0;
}
function li(e) {
  for (; e.length % 4 !== 0; ) e.push(0);
  for (var t = 0, r = 0; r < e.length; r += 4) t += (e[r] << 24) + (e[r + 1] << 16) + (e[r + 2] << 8) + e[r + 3];
  return t %= Math.pow(2, 32), t;
}
function ss(e, t, r, n) {
  return new ge.Record("Table Record", [
    {
      name: "tag",
      type: "TAG",
      value: e !== void 0 ? e : ""
    },
    {
      name: "checkSum",
      type: "ULONG",
      value: t !== void 0 ? t : 0
    },
    {
      name: "offset",
      type: "ULONG",
      value: r !== void 0 ? r : 0
    },
    {
      name: "length",
      type: "ULONG",
      value: n !== void 0 ? n : 0
    }
  ]);
}
function Ul(e) {
  var t = new ge.Table("sfnt", [
    {
      name: "version",
      type: "TAG",
      value: "OTTO"
    },
    {
      name: "numTables",
      type: "USHORT",
      value: 0
    },
    {
      name: "searchRange",
      type: "USHORT",
      value: 0
    },
    {
      name: "entrySelector",
      type: "USHORT",
      value: 0
    },
    {
      name: "rangeShift",
      type: "USHORT",
      value: 0
    }
  ]);
  t.tables = e, t.numTables = e.length;
  var r = Math.pow(2, is(t.numTables));
  t.searchRange = 16 * r, t.entrySelector = is(r), t.rangeShift = t.numTables * 16 - t.searchRange;
  for (var n = [], a = [], i = t.sizeOf() + ss().sizeOf() * t.numTables; i % 4 !== 0; )
    i += 1, a.push({
      name: "padding",
      type: "BYTE",
      value: 0
    });
  for (var s = 0; s < e.length; s += 1) {
    var o = e[s];
    Ee.argument(o.tableName.length === 4, "Table name" + o.tableName + " is invalid.");
    var l = o.sizeOf(), u = ss(o.tableName, li(o.encode()), i, l);
    for (n.push({
      name: u.tag + " Table Record",
      type: "RECORD",
      value: u
    }), a.push({
      name: o.tableName + " table",
      type: "RECORD",
      value: o
    }), i += l, Ee.argument(!isNaN(i), "Something went wrong calculating the offset."); i % 4 !== 0; )
      i += 1, a.push({
        name: "padding",
        type: "BYTE",
        value: 0
      });
  }
  return n.sort(function(h, m) {
    return h.value.tag > m.value.tag ? 1 : -1;
  }), t.fields = t.fields.concat(n), t.fields = t.fields.concat(a), t;
}
function os(e, t, r) {
  for (var n = 0; n < t.length; n += 1) {
    var a = e.charToGlyphIndex(t[n]);
    if (a > 0) return e.glyphs.get(a).getMetrics();
  }
  return r;
}
function tg(e) {
  for (var t = 0, r = 0; r < e.length; r += 1) t += e[r];
  return t / e.length;
}
function rg(e) {
  for (var t = [], r = [], n = [], a = [], i = [], s = [], o = [], l, u = 0, h = 0, m = 0, d = 0, p = 0, v = 0; v < e.glyphs.length; v += 1) {
    var y = e.glyphs.get(v), w = y.unicode | 0;
    if (isNaN(y.advanceWidth)) throw new Error("Glyph " + y.name + " (" + v + "): advanceWidth is not a number.");
    (l > w || l === void 0) && w > 0 && (l = w), u < w && (u = w);
    var S = Oa.getUnicodeRange(w);
    if (S < 32) h |= 1 << S;
    else if (S < 64) m |= 1 << S - 32;
    else if (S < 96) d |= 1 << S - 64;
    else if (S < 123) p |= 1 << S - 96;
    else throw new Error("Unicode ranges bits > 123 are reserved for internal usage");
    if (y.name !== ".notdef") {
      var T = y.getMetrics();
      t.push(T.xMin), r.push(T.yMin), n.push(T.xMax), a.push(T.yMax), s.push(T.leftSideBearing), o.push(T.rightSideBearing), i.push(y.advanceWidth);
    }
  }
  var C = {
    xMin: Math.min.apply(null, t),
    yMin: Math.min.apply(null, r),
    xMax: Math.max.apply(null, n),
    yMax: Math.max.apply(null, a),
    advanceWidthMax: Math.max.apply(null, i),
    advanceWidthAvg: tg(i),
    minLeftSideBearing: Math.min.apply(null, s),
    maxLeftSideBearing: Math.max.apply(null, s),
    minRightSideBearing: Math.min.apply(null, o)
  };
  C.ascender = e.ascender, C.descender = e.descender;
  var I = Tl.make({
    flags: 3,
    unitsPerEm: e.unitsPerEm,
    xMin: C.xMin,
    yMin: C.yMin,
    xMax: C.xMax,
    yMax: C.yMax,
    lowestRecPPEM: 3,
    createdTimestamp: e.createdTimestamp
  }), b = _l.make({
    ascender: C.ascender,
    descender: C.descender,
    advanceWidthMax: C.advanceWidthMax,
    minLeftSideBearing: C.minLeftSideBearing,
    minRightSideBearing: C.minRightSideBearing,
    xMaxExtent: C.maxLeftSideBearing + (C.xMax - C.xMin),
    numberOfHMetrics: e.glyphs.length
  }), g = Rl.make(e.glyphs.length), R = Oa.make(Object.assign({
    xAvgCharWidth: Math.round(C.advanceWidthAvg),
    usFirstCharIndex: l,
    usLastCharIndex: u,
    ulUnicodeRange1: h,
    ulUnicodeRange2: m,
    ulUnicodeRange3: d,
    ulUnicodeRange4: p,
    sTypoAscender: C.ascender,
    sTypoDescender: C.descender,
    sTypoLineGap: 0,
    usWinAscent: C.yMax,
    usWinDescent: Math.abs(C.yMin),
    ulCodePageRange1: 1,
    sxHeight: os(e, "xyvw", { yMax: Math.round(C.ascender / 2) }).yMax,
    sCapHeight: os(e, "HIKLEFJMNTZBDPRAGOQSUVWXY", C).yMax,
    usDefaultChar: e.hasChar(" ") ? 32 : 0,
    usBreakChar: e.hasChar(" ") ? 32 : 0
  }, e.tables.os2)), D = kl.make(e.glyphs), k = fl.make(e.glyphs), j = e.getEnglishName("fontFamily"), Q = e.getEnglishName("fontSubfamily"), L = j + " " + Q, W = e.getEnglishName("postScriptName");
  W || (W = j.replace(/\s/g, "") + "-" + Q);
  var A = {};
  for (var z in e.names) A[z] = e.names[z];
  A.uniqueID || (A.uniqueID = { en: e.getEnglishName("manufacturer") + ":" + L }), A.postScriptName || (A.postScriptName = { en: W }), A.preferredFamily || (A.preferredFamily = e.names.fontFamily), A.preferredSubfamily || (A.preferredSubfamily = e.names.fontSubfamily);
  var Z = [], q = Ll.make(A, Z), ie = Z.length > 0 ? Al.make(Z) : void 0, X = Dl.make(), ee = El.make(e.glyphs, {
    version: e.getEnglishName("version"),
    fullName: L,
    familyName: j,
    weightName: Q,
    postScriptName: W,
    unitsPerEm: e.unitsPerEm,
    fontBBox: [
      0,
      C.yMin,
      C.ascender,
      C.advanceWidthMax
    ]
  }), V = e.metas && Object.keys(e.metas).length > 0 ? Pl.make(e.metas) : void 0, F = [
    I,
    b,
    g,
    R,
    q,
    k,
    X,
    ee,
    D
  ];
  ie && F.push(ie), e.tables.gsub && F.push(Fl.make(e.tables.gsub)), V && F.push(V);
  for (var Y = Ul(F), J = li(Y.encode()), re = Y.fields, ve = !1, O = 0; O < re.length; O += 1) if (re[O].name === "head table") {
    re[O].value.checkSumAdjustment = 2981146554 - J, ve = !0;
    break;
  }
  if (!ve) throw new Error("Could not find head table with checkSum to adjust.");
  return Y;
}
var ng = {
  make: Ul,
  fontToTable: rg,
  computeCheckSum: li
};
function la(e, t) {
  for (var r = 0, n = e.length - 1; r <= n; ) {
    var a = r + n >>> 1, i = e[a].tag;
    if (i === t) return a;
    i < t ? r = a + 1 : n = a - 1;
  }
  return -r - 1;
}
function ls(e, t) {
  for (var r = 0, n = e.length - 1; r <= n; ) {
    var a = r + n >>> 1, i = e[a];
    if (i === t) return a;
    i < t ? r = a + 1 : n = a - 1;
  }
  return -r - 1;
}
function us(e, t) {
  for (var r, n = 0, a = e.length - 1; n <= a; ) {
    var i = n + a >>> 1;
    r = e[i];
    var s = r.start;
    if (s === t) return r;
    s < t ? n = i + 1 : a = i - 1;
  }
  if (n > 0)
    return r = e[n - 1], t > r.end ? 0 : r;
}
function zr(e, t) {
  this.font = e, this.tableName = t;
}
zr.prototype = {
  searchTag: la,
  binSearch: ls,
  getTable: function(e) {
    var t = this.font.tables[this.tableName];
    return !t && e && (t = this.font.tables[this.tableName] = this.createDefaultTable()), t;
  },
  getScriptNames: function() {
    var e = this.getTable();
    return e ? e.scripts.map(function(t) {
      return t.tag;
    }) : [];
  },
  getDefaultScriptName: function() {
    var e = this.getTable();
    if (e) {
      for (var t = !1, r = 0; r < e.scripts.length; r++) {
        var n = e.scripts[r].tag;
        if (n === "DFLT") return n;
        n === "latn" && (t = !0);
      }
      if (t) return "latn";
    }
  },
  getScriptTable: function(e, t) {
    var r = this.getTable(t);
    if (r) {
      e = e || "DFLT";
      var n = r.scripts, a = la(r.scripts, e);
      if (a >= 0) return n[a].script;
      if (t) {
        var i = {
          tag: e,
          script: {
            defaultLangSys: {
              reserved: 0,
              reqFeatureIndex: 65535,
              featureIndexes: []
            },
            langSysRecords: []
          }
        };
        return n.splice(-1 - a, 0, i), i.script;
      }
    }
  },
  getLangSysTable: function(e, t, r) {
    var n = this.getScriptTable(e, r);
    if (n) {
      if (!t || t === "dflt" || t === "DFLT") return n.defaultLangSys;
      var a = la(n.langSysRecords, t);
      if (a >= 0) return n.langSysRecords[a].langSys;
      if (r) {
        var i = {
          tag: t,
          langSys: {
            reserved: 0,
            reqFeatureIndex: 65535,
            featureIndexes: []
          }
        };
        return n.langSysRecords.splice(-1 - a, 0, i), i.langSys;
      }
    }
  },
  getFeatureTable: function(e, t, r, n) {
    var a = this.getLangSysTable(e, t, n);
    if (a) {
      for (var i, s = a.featureIndexes, o = this.font.tables[this.tableName].features, l = 0; l < s.length; l++)
        if (i = o[s[l]], i.tag === r) return i.feature;
      if (n) {
        var u = o.length;
        return Ee.assert(u === 0 || r >= o[u - 1].tag, "Features must be added in alphabetical order."), i = {
          tag: r,
          feature: {
            params: 0,
            lookupListIndexes: []
          }
        }, o.push(i), s.push(u), i.feature;
      }
    }
  },
  getLookupTables: function(e, t, r, n, a) {
    var i = this.getFeatureTable(e, t, r, a), s = [];
    if (i) {
      for (var o, l = i.lookupListIndexes, u = this.font.tables[this.tableName].lookups, h = 0; h < l.length; h++)
        o = u[l[h]], o.lookupType === n && s.push(o);
      if (s.length === 0 && a) {
        o = {
          lookupType: n,
          lookupFlag: 0,
          subtables: [],
          markFilteringSet: void 0
        };
        var m = u.length;
        return u.push(o), l.push(m), [o];
      }
    }
    return s;
  },
  getGlyphClass: function(e, t) {
    switch (e.format) {
      case 1:
        return e.startGlyph <= t && t < e.startGlyph + e.classes.length ? e.classes[t - e.startGlyph] : 0;
      case 2:
        var r = us(e.ranges, t);
        return r ? r.classId : 0;
    }
  },
  getCoverageIndex: function(e, t) {
    switch (e.format) {
      case 1:
        var r = ls(e.glyphs, t);
        return r >= 0 ? r : -1;
      case 2:
        var n = us(e.ranges, t);
        return n ? n.index + t - n.start : -1;
    }
  },
  expandCoverage: function(e) {
    if (e.format === 1) return e.glyphs;
    for (var t = [], r = e.ranges, n = 0; n < r.length; n++)
      for (var a = r[n], i = a.start, s = a.end, o = i; o <= s; o++) t.push(o);
    return t;
  }
};
function jr(e) {
  zr.call(this, e, "gpos");
}
jr.prototype = zr.prototype;
jr.prototype.init = function() {
  var e = this.getDefaultScriptName();
  this.defaultKerningTables = this.getKerningTables(e);
};
jr.prototype.getKerningValue = function(e, t, r) {
  for (var n = 0; n < e.length; n++)
    for (var a = e[n].subtables, i = 0; i < a.length; i++) {
      var s = a[i], o = this.getCoverageIndex(s.coverage, t);
      if (!(o < 0))
        switch (s.posFormat) {
          case 1:
            for (var l = s.pairSets[o], u = 0; u < l.length; u++) {
              var h = l[u];
              if (h.secondGlyph === r) return h.value1 && h.value1.xAdvance || 0;
            }
            break;
          case 2:
            var m = this.getGlyphClass(s.classDef1, t), d = this.getGlyphClass(s.classDef2, r), p = s.classRecords[m][d];
            return p.value1 && p.value1.xAdvance || 0;
        }
    }
  return 0;
};
jr.prototype.getKerningTables = function(e, t) {
  if (this.font.tables.gpos) return this.getLookupTables(e, t, "kern", 2);
};
function qe(e) {
  zr.call(this, e, "gsub");
}
function ag(e, t) {
  var r = e.length;
  if (r !== t.length) return !1;
  for (var n = 0; n < r; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function ui(e, t, r) {
  for (var n = e.subtables, a = 0; a < n.length; a++) {
    var i = n[a];
    if (i.substFormat === t) return i;
  }
  if (r)
    return n.push(r), r;
}
qe.prototype = zr.prototype;
qe.prototype.createDefaultTable = function() {
  return {
    version: 1,
    scripts: [{
      tag: "DFLT",
      script: {
        defaultLangSys: {
          reserved: 0,
          reqFeatureIndex: 65535,
          featureIndexes: []
        },
        langSysRecords: []
      }
    }],
    features: [],
    lookups: []
  };
};
qe.prototype.getSingle = function(e, t, r) {
  for (var n = [], a = this.getLookupTables(t, r, e, 1), i = 0; i < a.length; i++)
    for (var s = a[i].subtables, o = 0; o < s.length; o++) {
      var l = s[o], u = this.expandCoverage(l.coverage), h = void 0;
      if (l.substFormat === 1) {
        var m = l.deltaGlyphId;
        for (h = 0; h < u.length; h++) {
          var d = u[h];
          n.push({
            sub: d,
            by: d + m
          });
        }
      } else {
        var p = l.substitute;
        for (h = 0; h < u.length; h++) n.push({
          sub: u[h],
          by: p[h]
        });
      }
    }
  return n;
};
qe.prototype.getMultiple = function(e, t, r) {
  for (var n = [], a = this.getLookupTables(t, r, e, 2), i = 0; i < a.length; i++)
    for (var s = a[i].subtables, o = 0; o < s.length; o++) {
      var l = s[o], u = this.expandCoverage(l.coverage), h = void 0;
      for (h = 0; h < u.length; h++) {
        var m = u[h], d = l.sequences[h];
        n.push({
          sub: m,
          by: d
        });
      }
    }
  return n;
};
qe.prototype.getAlternates = function(e, t, r) {
  for (var n = [], a = this.getLookupTables(t, r, e, 3), i = 0; i < a.length; i++)
    for (var s = a[i].subtables, o = 0; o < s.length; o++)
      for (var l = s[o], u = this.expandCoverage(l.coverage), h = l.alternateSets, m = 0; m < u.length; m++) n.push({
        sub: u[m],
        by: h[m]
      });
  return n;
};
qe.prototype.getLigatures = function(e, t, r) {
  for (var n = [], a = this.getLookupTables(t, r, e, 4), i = 0; i < a.length; i++)
    for (var s = a[i].subtables, o = 0; o < s.length; o++)
      for (var l = s[o], u = this.expandCoverage(l.coverage), h = l.ligatureSets, m = 0; m < u.length; m++)
        for (var d = u[m], p = h[m], v = 0; v < p.length; v++) {
          var y = p[v];
          n.push({
            sub: [d].concat(y.components),
            by: y.ligGlyph
          });
        }
  return n;
};
qe.prototype.addSingle = function(e, t, r, n) {
  var a = this.getLookupTables(r, n, e, 1, !0)[0], i = ui(a, 2, {
    substFormat: 2,
    coverage: {
      format: 1,
      glyphs: []
    },
    substitute: []
  });
  Ee.assert(i.coverage.format === 1, "Single: unable to modify coverage table format " + i.coverage.format);
  var s = t.sub, o = this.binSearch(i.coverage.glyphs, s);
  o < 0 && (o = -1 - o, i.coverage.glyphs.splice(o, 0, s), i.substitute.splice(o, 0, 0)), i.substitute[o] = t.by;
};
qe.prototype.addMultiple = function(e, t, r, n) {
  Ee.assert(t.by instanceof Array && t.by.length > 1, 'Multiple: "by" must be an array of two or more ids');
  var a = this.getLookupTables(r, n, e, 2, !0)[0], i = ui(a, 1, {
    substFormat: 1,
    coverage: {
      format: 1,
      glyphs: []
    },
    sequences: []
  });
  Ee.assert(i.coverage.format === 1, "Multiple: unable to modify coverage table format " + i.coverage.format);
  var s = t.sub, o = this.binSearch(i.coverage.glyphs, s);
  o < 0 && (o = -1 - o, i.coverage.glyphs.splice(o, 0, s), i.sequences.splice(o, 0, 0)), i.sequences[o] = t.by;
};
qe.prototype.addAlternate = function(e, t, r, n) {
  var a = this.getLookupTables(r, n, e, 3, !0)[0], i = ui(a, 1, {
    substFormat: 1,
    coverage: {
      format: 1,
      glyphs: []
    },
    alternateSets: []
  });
  Ee.assert(i.coverage.format === 1, "Alternate: unable to modify coverage table format " + i.coverage.format);
  var s = t.sub, o = this.binSearch(i.coverage.glyphs, s);
  o < 0 && (o = -1 - o, i.coverage.glyphs.splice(o, 0, s), i.alternateSets.splice(o, 0, 0)), i.alternateSets[o] = t.by;
};
qe.prototype.addLigature = function(e, t, r, n) {
  var a = this.getLookupTables(r, n, e, 4, !0)[0], i = a.subtables[0];
  i || (i = {
    substFormat: 1,
    coverage: {
      format: 1,
      glyphs: []
    },
    ligatureSets: []
  }, a.subtables[0] = i), Ee.assert(i.coverage.format === 1, "Ligature: unable to modify coverage table format " + i.coverage.format);
  var s = t.sub[0], o = t.sub.slice(1), l = {
    ligGlyph: t.by,
    components: o
  }, u = this.binSearch(i.coverage.glyphs, s);
  if (u >= 0) {
    for (var h = i.ligatureSets[u], m = 0; m < h.length; m++) if (ag(h[m].components, o)) return;
    h.push(l);
  } else
    u = -1 - u, i.coverage.glyphs.splice(u, 0, s), i.ligatureSets.splice(u, 0, [l]);
};
qe.prototype.getFeature = function(e, t, r) {
  if (/ss\d\d/.test(e)) return this.getSingle(e, t, r);
  switch (e) {
    case "aalt":
    case "salt":
      return this.getSingle(e, t, r).concat(this.getAlternates(e, t, r));
    case "dlig":
    case "liga":
    case "rlig":
      return this.getLigatures(e, t, r);
    case "ccmp":
      return this.getMultiple(e, t, r).concat(this.getLigatures(e, t, r));
    case "stch":
      return this.getMultiple(e, t, r);
  }
};
qe.prototype.add = function(e, t, r, n) {
  if (/ss\d\d/.test(e)) return this.addSingle(e, t, r, n);
  switch (e) {
    case "aalt":
    case "salt":
      return typeof t.by == "number" ? this.addSingle(e, t, r, n) : this.addAlternate(e, t, r, n);
    case "dlig":
    case "liga":
    case "rlig":
      return this.addLigature(e, t, r, n);
    case "ccmp":
      return t.by instanceof Array ? this.addMultiple(e, t, r, n) : this.addLigature(e, t, r, n);
  }
};
function ig() {
  return typeof window < "u";
}
function Bl(e) {
  for (var t = new ArrayBuffer(e.length), r = new Uint8Array(t), n = 0; n < e.length; ++n) r[n] = e[n];
  return t;
}
function sg(e) {
  for (var t = new Buffer(e.byteLength), r = new Uint8Array(e), n = 0; n < t.length; ++n) t[n] = r[n];
  return t;
}
function kr(e, t) {
  if (!e) throw t;
}
function cs(e, t, r, n, a) {
  var i;
  return (t & n) > 0 ? (i = e.parseByte(), (t & a) === 0 && (i = -i), i = r + i) : (t & a) > 0 ? i = r : i = r + e.parseShort(), i;
}
function Ml(e, t, r) {
  var n = new we.Parser(t, r);
  e.numberOfContours = n.parseShort(), e._xMin = n.parseShort(), e._yMin = n.parseShort(), e._xMax = n.parseShort(), e._yMax = n.parseShort();
  var a, i;
  if (e.numberOfContours > 0) {
    for (var s = e.endPointIndices = [], o = 0; o < e.numberOfContours; o += 1) s.push(n.parseUShort());
    e.instructionLength = n.parseUShort(), e.instructions = [];
    for (var l = 0; l < e.instructionLength; l += 1) e.instructions.push(n.parseByte());
    var u = s[s.length - 1] + 1;
    a = [];
    for (var h = 0; h < u; h += 1)
      if (i = n.parseByte(), a.push(i), (i & 8) > 0)
        for (var m = n.parseByte(), d = 0; d < m; d += 1)
          a.push(i), h += 1;
    if (Ee.argument(a.length === u, "Bad flags."), s.length > 0) {
      var p = [], v;
      if (u > 0) {
        for (var y = 0; y < u; y += 1)
          i = a[y], v = {}, v.onCurve = !!(i & 1), v.lastPointOfContour = s.indexOf(y) >= 0, p.push(v);
        for (var w = 0, S = 0; S < u; S += 1)
          i = a[S], v = p[S], v.x = cs(n, i, w, 2, 16), w = v.x;
        for (var T = 0, C = 0; C < u; C += 1)
          i = a[C], v = p[C], v.y = cs(n, i, T, 4, 32), T = v.y;
      }
      e.points = p;
    } else e.points = [];
  } else if (e.numberOfContours === 0) e.points = [];
  else {
    e.isComposite = !0, e.points = [], e.components = [];
    for (var I = !0; I; ) {
      a = n.parseUShort();
      var b = {
        glyphIndex: n.parseUShort(),
        xScale: 1,
        scale01: 0,
        scale10: 0,
        yScale: 1,
        dx: 0,
        dy: 0
      };
      (a & 1) > 0 ? (a & 2) > 0 ? (b.dx = n.parseShort(), b.dy = n.parseShort()) : b.matchedPoints = [n.parseUShort(), n.parseUShort()] : (a & 2) > 0 ? (b.dx = n.parseChar(), b.dy = n.parseChar()) : b.matchedPoints = [n.parseByte(), n.parseByte()], (a & 8) > 0 ? b.xScale = b.yScale = n.parseF2Dot14() : (a & 64) > 0 ? (b.xScale = n.parseF2Dot14(), b.yScale = n.parseF2Dot14()) : (a & 128) > 0 && (b.xScale = n.parseF2Dot14(), b.scale01 = n.parseF2Dot14(), b.scale10 = n.parseF2Dot14(), b.yScale = n.parseF2Dot14()), e.components.push(b), I = !!(a & 32);
    }
    if (a & 256) {
      e.instructionLength = n.parseUShort(), e.instructions = [];
      for (var g = 0; g < e.instructionLength; g += 1) e.instructions.push(n.parseByte());
    }
  }
}
function ua(e, t) {
  for (var r = [], n = 0; n < e.length; n += 1) {
    var a = e[n], i = {
      x: t.xScale * a.x + t.scale01 * a.y + t.dx,
      y: t.scale10 * a.x + t.yScale * a.y + t.dy,
      onCurve: a.onCurve,
      lastPointOfContour: a.lastPointOfContour
    };
    r.push(i);
  }
  return r;
}
function og(e) {
  for (var t = [], r = [], n = 0; n < e.length; n += 1) {
    var a = e[n];
    r.push(a), a.lastPointOfContour && (t.push(r), r = []);
  }
  return Ee.argument(r.length === 0, "There are still points left in the current contour."), t;
}
function Gl(e) {
  var t = new Fe();
  if (!e) return t;
  for (var r = og(e), n = 0; n < r.length; ++n) {
    var a = r[n], i = null, s = a[a.length - 1], o = a[0];
    if (s.onCurve) t.moveTo(s.x, s.y);
    else if (o.onCurve) t.moveTo(o.x, o.y);
    else {
      var l = {
        x: (s.x + o.x) * 0.5,
        y: (s.y + o.y) * 0.5
      };
      t.moveTo(l.x, l.y);
    }
    for (var u = 0; u < a.length; ++u)
      if (i = s, s = o, o = a[(u + 1) % a.length], s.onCurve) t.lineTo(s.x, s.y);
      else {
        var h = o;
        i.onCurve || ((s.x + i.x) * 0.5, (s.y + i.y) * 0.5), o.onCurve || (h = {
          x: (s.x + o.x) * 0.5,
          y: (s.y + o.y) * 0.5
        }), t.quadraticCurveTo(s.x, s.y, h.x, h.y);
      }
    t.closePath();
  }
  return t;
}
function Hl(e, t) {
  if (t.isComposite) for (var r = 0; r < t.components.length; r += 1) {
    var n = t.components[r], a = e.get(n.glyphIndex);
    if (a.getPath(), a.points) {
      var i = void 0;
      if (n.matchedPoints === void 0) i = ua(a.points, n);
      else {
        if (n.matchedPoints[0] > t.points.length - 1 || n.matchedPoints[1] > a.points.length - 1) throw Error("Matched points out of range in " + t.name);
        var s = t.points[n.matchedPoints[0]], o = a.points[n.matchedPoints[1]], l = {
          xScale: n.xScale,
          scale01: n.scale01,
          scale10: n.scale10,
          yScale: n.yScale,
          dx: 0,
          dy: 0
        };
        o = ua([o], l)[0], l.dx = s.x - o.x, l.dy = s.y - o.y, i = ua(a.points, l);
      }
      t.points = t.points.concat(i);
    }
  }
  return Gl(t.points);
}
function lg(e, t, r, n) {
  for (var a = new ht.GlyphSet(n), i = 0; i < r.length - 1; i += 1) {
    var s = r[i];
    s !== r[i + 1] ? a.push(i, ht.ttfGlyphLoader(n, i, Ml, e, t + s, Hl)) : a.push(i, ht.glyphLoader(n, i));
  }
  return a;
}
function ug(e, t, r, n) {
  var a = new ht.GlyphSet(n);
  return n._push = function(i) {
    var s = r[i];
    s !== r[i + 1] ? a.push(i, ht.ttfGlyphLoader(n, i, Ml, e, t + s, Hl)) : a.push(i, ht.glyphLoader(n, i));
  }, a;
}
function cg(e, t, r, n, a) {
  return a.lowMemory ? ug(e, t, r, n) : lg(e, t, r, n);
}
var Wl = {
  getPath: Gl,
  parse: cg
}, zl, $t, jl, Ia;
function Vl(e) {
  this.font = e, this.getCommands = function(t) {
    return Wl.getPath(t).commands;
  }, this._fpgmState = this._prepState = void 0, this._errorState = 0;
}
function hg(e) {
  return e;
}
function ql(e) {
  return Math.sign(e) * Math.round(Math.abs(e));
}
function fg(e) {
  return Math.sign(e) * Math.round(Math.abs(e * 2)) / 2;
}
function pg(e) {
  return Math.sign(e) * (Math.round(Math.abs(e) + 0.5) - 0.5);
}
function dg(e) {
  return Math.sign(e) * Math.ceil(Math.abs(e));
}
function mg(e) {
  return Math.sign(e) * Math.floor(Math.abs(e));
}
var Kl = function(e) {
  var t = this.srPeriod, r = this.srPhase, n = this.srThreshold, a = 1;
  return e < 0 && (e = -e, a = -1), e += n - r, e = Math.trunc(e / t) * t, e += r, e < 0 ? r * a : e * a;
}, ct = {
  x: 1,
  y: 0,
  axis: "x",
  distance: function(e, t, r, n) {
    return (r ? e.xo : e.x) - (n ? t.xo : t.x);
  },
  interpolate: function(e, t, r, n) {
    var a, i, s, o, l, u, h;
    if (!n || n === this) {
      if (a = e.xo - t.xo, i = e.xo - r.xo, l = t.x - t.xo, u = r.x - r.xo, s = Math.abs(a), o = Math.abs(i), h = s + o, h === 0) {
        e.x = e.xo + (l + u) / 2;
        return;
      }
      e.x = e.xo + (l * o + u * s) / h;
      return;
    }
    if (a = n.distance(e, t, !0, !0), i = n.distance(e, r, !0, !0), l = n.distance(t, t, !1, !0), u = n.distance(r, r, !1, !0), s = Math.abs(a), o = Math.abs(i), h = s + o, h === 0) {
      ct.setRelative(e, e, (l + u) / 2, n, !0);
      return;
    }
    ct.setRelative(e, e, (l * o + u * s) / h, n, !0);
  },
  normalSlope: Number.NEGATIVE_INFINITY,
  setRelative: function(e, t, r, n, a) {
    if (!n || n === this) {
      e.x = (a ? t.xo : t.x) + r;
      return;
    }
    var i = a ? t.xo : t.x, s = a ? t.yo : t.y, o = i + r * n.x, l = s + r * n.y;
    e.x = o + (e.y - l) / n.normalSlope;
  },
  slope: 0,
  touch: function(e) {
    e.xTouched = !0;
  },
  touched: function(e) {
    return e.xTouched;
  },
  untouch: function(e) {
    e.xTouched = !1;
  }
}, yt = {
  x: 0,
  y: 1,
  axis: "y",
  distance: function(e, t, r, n) {
    return (r ? e.yo : e.y) - (n ? t.yo : t.y);
  },
  interpolate: function(e, t, r, n) {
    var a, i, s, o, l, u, h;
    if (!n || n === this) {
      if (a = e.yo - t.yo, i = e.yo - r.yo, l = t.y - t.yo, u = r.y - r.yo, s = Math.abs(a), o = Math.abs(i), h = s + o, h === 0) {
        e.y = e.yo + (l + u) / 2;
        return;
      }
      e.y = e.yo + (l * o + u * s) / h;
      return;
    }
    if (a = n.distance(e, t, !0, !0), i = n.distance(e, r, !0, !0), l = n.distance(t, t, !1, !0), u = n.distance(r, r, !1, !0), s = Math.abs(a), o = Math.abs(i), h = s + o, h === 0) {
      yt.setRelative(e, e, (l + u) / 2, n, !0);
      return;
    }
    yt.setRelative(e, e, (l * o + u * s) / h, n, !0);
  },
  normalSlope: 0,
  setRelative: function(e, t, r, n, a) {
    if (!n || n === this) {
      e.y = (a ? t.yo : t.y) + r;
      return;
    }
    var i = a ? t.xo : t.x, s = a ? t.yo : t.y, o = i + r * n.x;
    e.y = s + r * n.y + n.normalSlope * (e.x - o);
  },
  slope: Number.POSITIVE_INFINITY,
  touch: function(e) {
    e.yTouched = !0;
  },
  touched: function(e) {
    return e.yTouched;
  },
  untouch: function(e) {
    e.yTouched = !1;
  }
};
Object.freeze(ct);
Object.freeze(yt);
function Vr(e, t) {
  this.x = e, this.y = t, this.axis = void 0, this.slope = t / e, this.normalSlope = -e / t, Object.freeze(this);
}
Vr.prototype.distance = function(e, t, r, n) {
  return this.x * ct.distance(e, t, r, n) + this.y * yt.distance(e, t, r, n);
};
Vr.prototype.interpolate = function(e, t, r, n) {
  var a, i, s, o, l, u, h;
  if (s = n.distance(e, t, !0, !0), o = n.distance(e, r, !0, !0), a = n.distance(t, t, !1, !0), i = n.distance(r, r, !1, !0), l = Math.abs(s), u = Math.abs(o), h = l + u, h === 0) {
    this.setRelative(e, e, (a + i) / 2, n, !0);
    return;
  }
  this.setRelative(e, e, (a * u + i * l) / h, n, !0);
};
Vr.prototype.setRelative = function(e, t, r, n, a) {
  n = n || this;
  var i = a ? t.xo : t.x, s = a ? t.yo : t.y, o = i + r * n.x, l = s + r * n.y, u = n.normalSlope, h = this.slope, m = e.x, d = e.y;
  e.x = (h * m - u * o + l - d) / (h - u), e.y = h * (e.x - m) + d;
};
Vr.prototype.touch = function(e) {
  e.xTouched = !0, e.yTouched = !0;
};
function qr(e, t) {
  var r = Math.sqrt(e * e + t * t);
  return e /= r, t /= r, e === 1 && t === 0 ? ct : e === 0 && t === 1 ? yt : new Vr(e, t);
}
function bt(e, t, r, n) {
  this.x = this.xo = Math.round(e * 64) / 64, this.y = this.yo = Math.round(t * 64) / 64, this.lastPointOfContour = r, this.onCurve = n, this.prevPointOnContour = void 0, this.nextPointOnContour = void 0, this.xTouched = !1, this.yTouched = !1, Object.preventExtensions(this);
}
bt.prototype.nextTouched = function(e) {
  for (var t = this.nextPointOnContour; !e.touched(t) && t !== this; ) t = t.nextPointOnContour;
  return t;
};
bt.prototype.prevTouched = function(e) {
  for (var t = this.prevPointOnContour; !e.touched(t) && t !== this; ) t = t.prevPointOnContour;
  return t;
};
var Fr = Object.freeze(new bt(0, 0)), vg = {
  cvCutIn: 17 / 16,
  deltaBase: 9,
  deltaShift: 0.125,
  loop: 1,
  minDis: 1,
  autoFlip: !0
};
function At(e, t) {
  switch (this.env = e, this.stack = [], this.prog = t, e) {
    case "glyf":
      this.zp0 = this.zp1 = this.zp2 = 1, this.rp0 = this.rp1 = this.rp2 = 0;
    case "prep":
      this.fv = this.pv = this.dpv = ct, this.round = ql;
  }
}
Vl.prototype.exec = function(e, t) {
  if (typeof t != "number") throw new Error("Point size is not a number!");
  if (!(this._errorState > 2)) {
    var r = this.font, n = this._prepState;
    if (!n || n.ppem !== t) {
      var a = this._fpgmState;
      if (!a) {
        At.prototype = vg, a = this._fpgmState = new At("fpgm", r.tables.fpgm), a.funcs = [], a.font = r, exports.DEBUG && (console.log("---EXEC FPGM---"), a.step = -1);
        try {
          $t(a);
        } catch (u) {
          console.log("Hinting error in FPGM:" + u), this._errorState = 3;
          return;
        }
      }
      At.prototype = a, n = this._prepState = new At("prep", r.tables.prep), n.ppem = t;
      var i = r.tables.cvt;
      if (i)
        for (var s = n.cvt = new Array(i.length), o = t / r.unitsPerEm, l = 0; l < i.length; l++) s[l] = i[l] * o;
      else n.cvt = [];
      exports.DEBUG && (console.log("---EXEC PREP---"), n.step = -1);
      try {
        $t(n);
      } catch (u) {
        this._errorState < 2 && console.log("Hinting error in PREP:" + u), this._errorState = 2;
      }
    }
    if (!(this._errorState > 1))
      try {
        return jl(e, n);
      } catch (u) {
        this._errorState < 1 && (console.log("Hinting error:" + u), console.log("Note: further hinting errors are silenced")), this._errorState = 1;
        return;
      }
  }
};
jl = function(e, t) {
  var r = t.ppem / t.font.unitsPerEm, n = r, a = e.components, i, s, o;
  if (At.prototype = t, !a)
    o = new At("glyf", e.instructions), exports.DEBUG && (console.log("---EXEC GLYPH---"), o.step = -1), Ia(e, o, r, n), s = o.gZone;
  else {
    var l = t.font;
    s = [], i = [];
    for (var u = 0; u < a.length; u++) {
      var h = a[u], m = l.glyphs.get(h.glyphIndex);
      o = new At("glyf", m.instructions), exports.DEBUG && (console.log("---EXEC COMP " + u + "---"), o.step = -1), Ia(m, o, r, n);
      for (var d = Math.round(h.dx * r), p = Math.round(h.dy * n), v = o.gZone, y = o.contours, w = 0; w < v.length; w++) {
        var S = v[w];
        S.xTouched = S.yTouched = !1, S.xo = S.x = S.x + d, S.yo = S.y = S.y + p;
      }
      var T = s.length;
      s.push.apply(s, v);
      for (var C = 0; C < y.length; C++) i.push(y[C] + T);
    }
    e.instructions && !o.inhibitGridFit && (o = new At("glyf", e.instructions), o.gZone = o.z0 = o.z1 = o.z2 = s, o.contours = i, s.push(new bt(0, 0), new bt(Math.round(e.advanceWidth * r), 0)), exports.DEBUG && (console.log("---EXEC COMPOSITE---"), o.step = -1), $t(o), s.length -= 2);
  }
  return s;
};
Ia = function(e, t, r, n) {
  for (var a = e.points || [], i = a.length, s = t.gZone = t.z0 = t.z1 = t.z2 = [], o = t.contours = [], l, u = 0; u < i; u++)
    l = a[u], s[u] = new bt(l.x * r, l.y * n, l.lastPointOfContour, l.onCurve);
  for (var h, m, d = 0; d < i; d++)
    l = s[d], h || (h = l, o.push(d)), l.lastPointOfContour ? (l.nextPointOnContour = h, h.prevPointOnContour = l, h = void 0) : (m = s[d + 1], l.nextPointOnContour = m, m.prevPointOnContour = l);
  if (!t.inhibitGridFit) {
    if (exports.DEBUG) {
      console.log("PROCESSING GLYPH", t.stack);
      for (var p = 0; p < i; p++) console.log(p, s[p].x, s[p].y);
    }
    if (s.push(new bt(0, 0), new bt(Math.round(e.advanceWidth * r), 0)), $t(t), s.length -= 2, exports.DEBUG) {
      console.log("FINISHED GLYPH", t.stack);
      for (var v = 0; v < i; v++) console.log(v, s[v].x, s[v].y);
    }
  }
};
$t = function(e) {
  var t = e.prog;
  if (t) {
    var r = t.length, n;
    for (e.ip = 0; e.ip < r; e.ip++) {
      if (exports.DEBUG && e.step++, n = zl[t[e.ip]], !n) throw new Error("unknown instruction: 0x" + Number(t[e.ip]).toString(16));
      n(e);
    }
  }
};
function Mn(e) {
  for (var t = e.tZone = new Array(e.gZone.length), r = 0; r < t.length; r++) t[r] = new bt(0, 0);
}
function $l(e, t) {
  var r = e.prog, n = e.ip, a = 1, i;
  do
    if (i = r[++n], i === 88) a++;
    else if (i === 89) a--;
    else if (i === 64) n += r[n + 1] + 1;
    else if (i === 65) n += 2 * r[n + 1] + 1;
    else if (i >= 176 && i <= 183) n += i - 176 + 1;
    else if (i >= 184 && i <= 191) n += (i - 184 + 1) * 2;
    else if (t && a === 1 && i === 27) break;
  while (a > 0);
  e.ip = n;
}
function hs(e, t) {
  exports.DEBUG && console.log(t.step, "SVTCA[" + e.axis + "]"), t.fv = t.pv = t.dpv = e;
}
function fs(e, t) {
  exports.DEBUG && console.log(t.step, "SPVTCA[" + e.axis + "]"), t.pv = t.dpv = e;
}
function ps(e, t) {
  exports.DEBUG && console.log(t.step, "SFVTCA[" + e.axis + "]"), t.fv = e;
}
function ds(e, t) {
  var r = t.stack, n = r.pop(), a = r.pop(), i = t.z2[n], s = t.z1[a];
  exports.DEBUG && console.log("SPVTL[" + e + "]", n, a);
  var o, l;
  e ? (o = i.y - s.y, l = s.x - i.x) : (o = s.x - i.x, l = s.y - i.y), t.pv = t.dpv = qr(o, l);
}
function ms(e, t) {
  var r = t.stack, n = r.pop(), a = r.pop(), i = t.z2[n], s = t.z1[a];
  exports.DEBUG && console.log("SFVTL[" + e + "]", n, a);
  var o, l;
  e ? (o = i.y - s.y, l = s.x - i.x) : (o = s.x - i.x, l = s.y - i.y), t.fv = qr(o, l);
}
function gg(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "SPVFS[]", r, n), e.pv = e.dpv = qr(n, r);
}
function yg(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "SPVFS[]", r, n), e.fv = qr(n, r);
}
function wg(e) {
  var t = e.stack, r = e.pv;
  exports.DEBUG && console.log(e.step, "GPV[]"), t.push(r.x * 16384), t.push(r.y * 16384);
}
function bg(e) {
  var t = e.stack, r = e.fv;
  exports.DEBUG && console.log(e.step, "GFV[]"), t.push(r.x * 16384), t.push(r.y * 16384);
}
function xg(e) {
  e.fv = e.pv, exports.DEBUG && console.log(e.step, "SFVTPV[]");
}
function Sg(e) {
  var t = e.stack, r = t.pop(), n = t.pop(), a = t.pop(), i = t.pop(), s = t.pop(), o = e.z0, l = e.z1, u = o[r], h = o[n], m = l[a], d = l[i], p = e.z2[s];
  exports.DEBUG && console.log("ISECT[], ", r, n, a, i, s);
  var v = u.x, y = u.y, w = h.x, S = h.y, T = m.x, C = m.y, I = d.x, b = d.y, g = (v - w) * (C - b) - (y - S) * (T - I), R = v * S - y * w, D = T * b - C * I;
  p.x = (R * (T - I) - D * (v - w)) / g, p.y = (R * (C - b) - D * (y - S)) / g;
}
function Eg(e) {
  e.rp0 = e.stack.pop(), exports.DEBUG && console.log(e.step, "SRP0[]", e.rp0);
}
function Tg(e) {
  e.rp1 = e.stack.pop(), exports.DEBUG && console.log(e.step, "SRP1[]", e.rp1);
}
function _g(e) {
  e.rp2 = e.stack.pop(), exports.DEBUG && console.log(e.step, "SRP2[]", e.rp2);
}
function kg(e) {
  var t = e.stack.pop();
  switch (exports.DEBUG && console.log(e.step, "SZP0[]", t), e.zp0 = t, t) {
    case 0:
      e.tZone || Mn(e), e.z0 = e.tZone;
      break;
    case 1:
      e.z0 = e.gZone;
      break;
    default:
      throw new Error("Invalid zone pointer");
  }
}
function Ag(e) {
  var t = e.stack.pop();
  switch (exports.DEBUG && console.log(e.step, "SZP1[]", t), e.zp1 = t, t) {
    case 0:
      e.tZone || Mn(e), e.z1 = e.tZone;
      break;
    case 1:
      e.z1 = e.gZone;
      break;
    default:
      throw new Error("Invalid zone pointer");
  }
}
function Rg(e) {
  var t = e.stack.pop();
  switch (exports.DEBUG && console.log(e.step, "SZP2[]", t), e.zp2 = t, t) {
    case 0:
      e.tZone || Mn(e), e.z2 = e.tZone;
      break;
    case 1:
      e.z2 = e.gZone;
      break;
    default:
      throw new Error("Invalid zone pointer");
  }
}
function Cg(e) {
  var t = e.stack.pop();
  switch (exports.DEBUG && console.log(e.step, "SZPS[]", t), e.zp0 = e.zp1 = e.zp2 = t, t) {
    case 0:
      e.tZone || Mn(e), e.z0 = e.z1 = e.z2 = e.tZone;
      break;
    case 1:
      e.z0 = e.z1 = e.z2 = e.gZone;
      break;
    default:
      throw new Error("Invalid zone pointer");
  }
}
function Og(e) {
  e.loop = e.stack.pop(), exports.DEBUG && console.log(e.step, "SLOOP[]", e.loop);
}
function Ig(e) {
  exports.DEBUG && console.log(e.step, "RTG[]"), e.round = ql;
}
function Ng(e) {
  exports.DEBUG && console.log(e.step, "RTHG[]"), e.round = pg;
}
function Lg(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SMD[]", t), e.minDis = t / 64;
}
function Dg(e) {
  exports.DEBUG && console.log(e.step, "ELSE[]"), $l(e, !1);
}
function Fg(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "JMPR[]", t), e.ip += t - 1;
}
function Pg(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SCVTCI[]", t), e.cvCutIn = t / 64;
}
function Ug(e) {
  var t = e.stack;
  exports.DEBUG && console.log(e.step, "DUP[]"), t.push(t[t.length - 1]);
}
function ca(e) {
  exports.DEBUG && console.log(e.step, "POP[]"), e.stack.pop();
}
function Bg(e) {
  exports.DEBUG && console.log(e.step, "CLEAR[]"), e.stack.length = 0;
}
function Mg(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "SWAP[]"), t.push(r), t.push(n);
}
function Gg(e) {
  var t = e.stack;
  exports.DEBUG && console.log(e.step, "DEPTH[]"), t.push(t.length);
}
function Hg(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "LOOPCALL[]", r, n);
  var a = e.ip, i = e.prog;
  e.prog = e.funcs[r];
  for (var s = 0; s < n; s++)
    $t(e), exports.DEBUG && console.log(++e.step, s + 1 < n ? "next loopcall" : "done loopcall", s);
  e.ip = a, e.prog = i;
}
function Wg(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "CALL[]", t);
  var r = e.ip, n = e.prog;
  e.prog = e.funcs[t], $t(e), e.ip = r, e.prog = n, exports.DEBUG && console.log(++e.step, "returning from", t);
}
function zg(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "CINDEX[]", r), t.push(t[t.length - r]);
}
function jg(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "MINDEX[]", r), t.push(t.splice(t.length - r, 1)[0]);
}
function Vg(e) {
  if (e.env !== "fpgm") throw new Error("FDEF not allowed here");
  var t = e.stack, r = e.prog, n = e.ip, a = t.pop(), i = n;
  for (exports.DEBUG && console.log(e.step, "FDEF[]", a); r[++n] !== 45; ) ;
  e.ip = n, e.funcs[a] = r.slice(i + 1, n);
}
function vs(e, t) {
  var r = t.stack.pop(), n = t.z0[r], a = t.fv, i = t.pv;
  exports.DEBUG && console.log(t.step, "MDAP[" + e + "]", r);
  var s = i.distance(n, Fr);
  e && (s = t.round(s)), a.setRelative(n, Fr, s, i), a.touch(n), t.rp0 = t.rp1 = r;
}
function gs(e, t) {
  var r = t.z2, n = r.length - 2, a, i, s;
  exports.DEBUG && console.log(t.step, "IUP[" + e.axis + "]");
  for (var o = 0; o < n; o++)
    a = r[o], !e.touched(a) && (i = a.prevTouched(e), i !== a && (s = a.nextTouched(e), i === s && e.setRelative(a, a, e.distance(i, i, !1, !0), e, !0), e.interpolate(a, i, s, e)));
}
function ys(e, t) {
  for (var r = t.stack, n = e ? t.rp1 : t.rp2, a = (e ? t.z0 : t.z1)[n], i = t.fv, s = t.pv, o = t.loop, l = t.z2; o--; ) {
    var u = r.pop(), h = l[u], m = s.distance(a, a, !1, !0);
    i.setRelative(h, h, m, s), i.touch(h), exports.DEBUG && console.log(t.step, (t.loop > 1 ? "loop " + (t.loop - o) + ": " : "") + "SHP[" + (e ? "rp1" : "rp2") + "]", u);
  }
  t.loop = 1;
}
function ws(e, t) {
  var r = t.stack, n = e ? t.rp1 : t.rp2, a = (e ? t.z0 : t.z1)[n], i = t.fv, s = t.pv, o = r.pop(), l = t.z2[t.contours[o]], u = l;
  exports.DEBUG && console.log(t.step, "SHC[" + e + "]", o);
  var h = s.distance(a, a, !1, !0);
  do
    u !== a && i.setRelative(u, u, h, s), u = u.nextPointOnContour;
  while (u !== l);
}
function bs(e, t) {
  var r = t.stack, n = e ? t.rp1 : t.rp2, a = (e ? t.z0 : t.z1)[n], i = t.fv, s = t.pv, o = r.pop();
  exports.DEBUG && console.log(t.step, "SHZ[" + e + "]", o);
  var l;
  switch (o) {
    case 0:
      l = t.tZone;
      break;
    case 1:
      l = t.gZone;
      break;
    default:
      throw new Error("Invalid zone");
  }
  for (var u, h = s.distance(a, a, !1, !0), m = l.length - 2, d = 0; d < m; d++)
    u = l[d], i.setRelative(u, u, h, s);
}
function qg(e) {
  for (var t = e.stack, r = e.loop, n = e.fv, a = t.pop() / 64, i = e.z2; r--; ) {
    var s = t.pop(), o = i[s];
    exports.DEBUG && console.log(e.step, (e.loop > 1 ? "loop " + (e.loop - r) + ": " : "") + "SHPIX[]", s, a), n.setRelative(o, o, a), n.touch(o);
  }
  e.loop = 1;
}
function Kg(e) {
  for (var t = e.stack, r = e.rp1, n = e.rp2, a = e.loop, i = e.z0[r], s = e.z1[n], o = e.fv, l = e.dpv, u = e.z2; a--; ) {
    var h = t.pop(), m = u[h];
    exports.DEBUG && console.log(e.step, (e.loop > 1 ? "loop " + (e.loop - a) + ": " : "") + "IP[]", h, r, "<->", n), o.interpolate(m, i, s, l), o.touch(m);
  }
  e.loop = 1;
}
function xs(e, t) {
  var r = t.stack, n = r.pop() / 64, a = r.pop(), i = t.z1[a], s = t.z0[t.rp0], o = t.fv, l = t.pv;
  o.setRelative(i, s, n, l), o.touch(i), exports.DEBUG && console.log(t.step, "MSIRP[" + e + "]", n, a), t.rp1 = t.rp0, t.rp2 = a, e && (t.rp0 = a);
}
function $g(e) {
  for (var t = e.stack, r = e.rp0, n = e.z0[r], a = e.loop, i = e.fv, s = e.pv, o = e.z1; a--; ) {
    var l = t.pop(), u = o[l];
    exports.DEBUG && console.log(e.step, (e.loop > 1 ? "loop " + (e.loop - a) + ": " : "") + "ALIGNRP[]", l), i.setRelative(u, n, 0, s), i.touch(u);
  }
  e.loop = 1;
}
function Xg(e) {
  exports.DEBUG && console.log(e.step, "RTDG[]"), e.round = fg;
}
function Ss(e, t) {
  var r = t.stack, n = r.pop(), a = r.pop(), i = t.z0[a], s = t.fv, o = t.pv, l = t.cvt[n];
  exports.DEBUG && console.log(t.step, "MIAP[" + e + "]", n, "(", l, ")", a);
  var u = o.distance(i, Fr);
  e && (Math.abs(u - l) < t.cvCutIn && (u = l), u = t.round(u)), s.setRelative(i, Fr, u, o), t.zp0 === 0 && (i.xo = i.x, i.yo = i.y), s.touch(i), t.rp0 = t.rp1 = a;
}
function Yg(e) {
  var t = e.prog, r = e.ip, n = e.stack, a = t[++r];
  exports.DEBUG && console.log(e.step, "NPUSHB[]", a);
  for (var i = 0; i < a; i++) n.push(t[++r]);
  e.ip = r;
}
function Zg(e) {
  var t = e.ip, r = e.prog, n = e.stack, a = r[++t];
  exports.DEBUG && console.log(e.step, "NPUSHW[]", a);
  for (var i = 0; i < a; i++) {
    var s = r[++t] << 8 | r[++t];
    s & 32768 && (s = -((s ^ 65535) + 1)), n.push(s);
  }
  e.ip = t;
}
function Jg(e) {
  var t = e.stack, r = e.store;
  r || (r = e.store = []);
  var n = t.pop(), a = t.pop();
  exports.DEBUG && console.log(e.step, "WS", n, a), r[a] = n;
}
function Qg(e) {
  var t = e.stack, r = e.store, n = t.pop();
  exports.DEBUG && console.log(e.step, "RS", n);
  var a = r && r[n] || 0;
  t.push(a);
}
function e0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "WCVTP", r, n), e.cvt[n] = r / 64;
}
function t0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "RCVT", r), t.push(e.cvt[r] * 64);
}
function Es(e, t) {
  var r = t.stack, n = r.pop(), a = t.z2[n];
  exports.DEBUG && console.log(t.step, "GC[" + e + "]", n), r.push(t.dpv.distance(a, Fr, e, !1) * 64);
}
function Ts(e, t) {
  var r = t.stack, n = r.pop(), a = r.pop(), i = t.z1[n], s = t.z0[a], o = t.dpv.distance(s, i, e, e);
  exports.DEBUG && console.log(t.step, "MD[" + e + "]", n, a, "->", o), t.stack.push(Math.round(o * 64));
}
function r0(e) {
  exports.DEBUG && console.log(e.step, "MPPEM[]"), e.stack.push(e.ppem);
}
function n0(e) {
  exports.DEBUG && console.log(e.step, "FLIPON[]"), e.autoFlip = !0;
}
function a0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "LT[]", r, n), t.push(n < r ? 1 : 0);
}
function i0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "LTEQ[]", r, n), t.push(n <= r ? 1 : 0);
}
function s0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "GT[]", r, n), t.push(n > r ? 1 : 0);
}
function o0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "GTEQ[]", r, n), t.push(n >= r ? 1 : 0);
}
function l0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "EQ[]", r, n), t.push(r === n ? 1 : 0);
}
function u0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "NEQ[]", r, n), t.push(r !== n ? 1 : 0);
}
function c0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "ODD[]", r), t.push(Math.trunc(r) % 2 ? 1 : 0);
}
function h0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "EVEN[]", r), t.push(Math.trunc(r) % 2 ? 0 : 1);
}
function f0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "IF[]", t), t || ($l(e, !0), exports.DEBUG && console.log(e.step, "EIF[]"));
}
function p0(e) {
  exports.DEBUG && console.log(e.step, "EIF[]");
}
function d0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "AND[]", r, n), t.push(r && n ? 1 : 0);
}
function m0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "OR[]", r, n), t.push(r || n ? 1 : 0);
}
function v0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "NOT[]", r), t.push(r ? 0 : 1);
}
function ha(e, t) {
  var r = t.stack, n = r.pop(), a = t.fv, i = t.pv, s = t.ppem, o = t.deltaBase + (e - 1) * 16, l = t.deltaShift, u = t.z0;
  exports.DEBUG && console.log(t.step, "DELTAP[" + e + "]", n, r);
  for (var h = 0; h < n; h++) {
    var m = r.pop(), d = r.pop();
    if (o + ((d & 240) >> 4) === s) {
      var p = (d & 15) - 8;
      p >= 0 && p++, exports.DEBUG && console.log(t.step, "DELTAPFIX", m, "by", p * l);
      var v = u[m];
      a.setRelative(v, v, p * l, i);
    }
  }
}
function g0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SDB[]", t), e.deltaBase = t;
}
function y0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SDS[]", t), e.deltaShift = Math.pow(0.5, t);
}
function w0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "ADD[]", r, n), t.push(n + r);
}
function b0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "SUB[]", r, n), t.push(n - r);
}
function x0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "DIV[]", r, n), t.push(n * 64 / r);
}
function S0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "MUL[]", r, n), t.push(n * r / 64);
}
function E0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "ABS[]", r), t.push(Math.abs(r));
}
function T0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "NEG[]", r), t.push(-r);
}
function _0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "FLOOR[]", r), t.push(Math.floor(r / 64) * 64);
}
function k0(e) {
  var t = e.stack, r = t.pop();
  exports.DEBUG && console.log(e.step, "CEILING[]", r), t.push(Math.ceil(r / 64) * 64);
}
function ln(e, t) {
  var r = t.stack, n = r.pop();
  exports.DEBUG && console.log(t.step, "ROUND[]"), r.push(t.round(n / 64) * 64);
}
function A0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "WCVTF[]", r, n), e.cvt[n] = r * e.ppem / e.font.unitsPerEm;
}
function fa(e, t) {
  var r = t.stack, n = r.pop(), a = t.ppem, i = t.deltaBase + (e - 1) * 16, s = t.deltaShift;
  exports.DEBUG && console.log(t.step, "DELTAC[" + e + "]", n, r);
  for (var o = 0; o < n; o++) {
    var l = r.pop(), u = r.pop();
    if (i + ((u & 240) >> 4) === a) {
      var h = (u & 15) - 8;
      h >= 0 && h++;
      var m = h * s;
      exports.DEBUG && console.log(t.step, "DELTACFIX", l, "by", m), t.cvt[l] += m;
    }
  }
}
function R0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SROUND[]", t), e.round = Kl;
  var r;
  switch (t & 192) {
    case 0:
      r = 0.5;
      break;
    case 64:
      r = 1;
      break;
    case 128:
      r = 2;
      break;
    default:
      throw new Error("invalid SROUND value");
  }
  switch (e.srPeriod = r, t & 48) {
    case 0:
      e.srPhase = 0;
      break;
    case 16:
      e.srPhase = 0.25 * r;
      break;
    case 32:
      e.srPhase = 0.5 * r;
      break;
    case 48:
      e.srPhase = 0.75 * r;
      break;
    default:
      throw new Error("invalid SROUND value");
  }
  t &= 15, t === 0 ? e.srThreshold = 0 : e.srThreshold = (t / 8 - 0.5) * r;
}
function C0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "S45ROUND[]", t), e.round = Kl;
  var r;
  switch (t & 192) {
    case 0:
      r = Math.sqrt(2) / 2;
      break;
    case 64:
      r = Math.sqrt(2);
      break;
    case 128:
      r = 2 * Math.sqrt(2);
      break;
    default:
      throw new Error("invalid S45ROUND value");
  }
  switch (e.srPeriod = r, t & 48) {
    case 0:
      e.srPhase = 0;
      break;
    case 16:
      e.srPhase = 0.25 * r;
      break;
    case 32:
      e.srPhase = 0.5 * r;
      break;
    case 48:
      e.srPhase = 0.75 * r;
      break;
    default:
      throw new Error("invalid S45ROUND value");
  }
  t &= 15, t === 0 ? e.srThreshold = 0 : e.srThreshold = (t / 8 - 0.5) * r;
}
function O0(e) {
  exports.DEBUG && console.log(e.step, "ROFF[]"), e.round = hg;
}
function I0(e) {
  exports.DEBUG && console.log(e.step, "RUTG[]"), e.round = dg;
}
function N0(e) {
  exports.DEBUG && console.log(e.step, "RDTG[]"), e.round = mg;
}
function L0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SCANCTRL[]", t);
}
function _s(e, t) {
  var r = t.stack, n = r.pop(), a = r.pop(), i = t.z2[n], s = t.z1[a];
  exports.DEBUG && console.log(t.step, "SDPVTL[" + e + "]", n, a);
  var o, l;
  e ? (o = i.y - s.y, l = s.x - i.x) : (o = s.x - i.x, l = s.y - i.y), t.dpv = qr(o, l);
}
function D0(e) {
  var t = e.stack, r = t.pop(), n = 0;
  exports.DEBUG && console.log(e.step, "GETINFO[]", r), r & 1 && (n = 35), r & 32 && (n |= 4096), t.push(n);
}
function F0(e) {
  var t = e.stack, r = t.pop(), n = t.pop(), a = t.pop();
  exports.DEBUG && console.log(e.step, "ROLL[]"), t.push(n), t.push(r), t.push(a);
}
function P0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "MAX[]", r, n), t.push(Math.max(n, r));
}
function U0(e) {
  var t = e.stack, r = t.pop(), n = t.pop();
  exports.DEBUG && console.log(e.step, "MIN[]", r, n), t.push(Math.min(n, r));
}
function B0(e) {
  var t = e.stack.pop();
  exports.DEBUG && console.log(e.step, "SCANTYPE[]", t);
}
function M0(e) {
  var t = e.stack.pop(), r = e.stack.pop();
  switch (exports.DEBUG && console.log(e.step, "INSTCTRL[]", t, r), t) {
    case 1:
      e.inhibitGridFit = !!r;
      return;
    case 2:
      e.ignoreCvt = !!r;
      return;
    default:
      throw new Error("invalid INSTCTRL[] selector");
  }
}
function Tt(e, t) {
  var r = t.stack, n = t.prog, a = t.ip;
  exports.DEBUG && console.log(t.step, "PUSHB[" + e + "]");
  for (var i = 0; i < e; i++) r.push(n[++a]);
  t.ip = a;
}
function _t(e, t) {
  var r = t.ip, n = t.prog, a = t.stack;
  exports.DEBUG && console.log(t.ip, "PUSHW[" + e + "]");
  for (var i = 0; i < e; i++) {
    var s = n[++r] << 8 | n[++r];
    s & 32768 && (s = -((s ^ 65535) + 1)), a.push(s);
  }
  t.ip = r;
}
function ye(e, t, r, n, a, i) {
  var s = i.stack, o = e && s.pop(), l = s.pop(), u = i.rp0, h = i.z0[u], m = i.z1[l], d = i.minDis, p = i.fv, v = i.dpv, y, w, S, T;
  w = y = v.distance(m, h, !0, !0), S = w >= 0 ? 1 : -1, w = Math.abs(w), e && (T = i.cvt[o], n && Math.abs(w - T) < i.cvCutIn && (w = T)), r && w < d && (w = d), n && (w = i.round(w)), p.setRelative(m, h, S * w, v), p.touch(m), exports.DEBUG && console.log(i.step, (e ? "MIRP[" : "MDRP[") + (t ? "M" : "m") + (r ? ">" : "_") + (n ? "R" : "_") + (a === 0 ? "Gr" : a === 1 ? "Bl" : a === 2 ? "Wh" : "") + "]", e ? o + "(" + i.cvt[o] + "," + T + ")" : "", l, "(d =", y, "->", S * w, ")"), i.rp1 = i.rp0, i.rp2 = l, t && (i.rp0 = l);
}
zl = [
  hs.bind(void 0, yt),
  hs.bind(void 0, ct),
  fs.bind(void 0, yt),
  fs.bind(void 0, ct),
  ps.bind(void 0, yt),
  ps.bind(void 0, ct),
  ds.bind(void 0, 0),
  ds.bind(void 0, 1),
  ms.bind(void 0, 0),
  ms.bind(void 0, 1),
  gg,
  yg,
  wg,
  bg,
  xg,
  Sg,
  Eg,
  Tg,
  _g,
  kg,
  Ag,
  Rg,
  Cg,
  Og,
  Ig,
  Ng,
  Lg,
  Dg,
  Fg,
  Pg,
  void 0,
  void 0,
  Ug,
  ca,
  Bg,
  Mg,
  Gg,
  zg,
  jg,
  void 0,
  void 0,
  void 0,
  Hg,
  Wg,
  Vg,
  void 0,
  vs.bind(void 0, 0),
  vs.bind(void 0, 1),
  gs.bind(void 0, yt),
  gs.bind(void 0, ct),
  ys.bind(void 0, 0),
  ys.bind(void 0, 1),
  ws.bind(void 0, 0),
  ws.bind(void 0, 1),
  bs.bind(void 0, 0),
  bs.bind(void 0, 1),
  qg,
  Kg,
  xs.bind(void 0, 0),
  xs.bind(void 0, 1),
  $g,
  Xg,
  Ss.bind(void 0, 0),
  Ss.bind(void 0, 1),
  Yg,
  Zg,
  Jg,
  Qg,
  e0,
  t0,
  Es.bind(void 0, 0),
  Es.bind(void 0, 1),
  void 0,
  Ts.bind(void 0, 0),
  Ts.bind(void 0, 1),
  r0,
  void 0,
  n0,
  void 0,
  void 0,
  a0,
  i0,
  s0,
  o0,
  l0,
  u0,
  c0,
  h0,
  f0,
  p0,
  d0,
  m0,
  v0,
  ha.bind(void 0, 1),
  g0,
  y0,
  w0,
  b0,
  x0,
  S0,
  E0,
  T0,
  _0,
  k0,
  ln.bind(void 0, 0),
  ln.bind(void 0, 1),
  ln.bind(void 0, 2),
  ln.bind(void 0, 3),
  void 0,
  void 0,
  void 0,
  void 0,
  A0,
  ha.bind(void 0, 2),
  ha.bind(void 0, 3),
  fa.bind(void 0, 1),
  fa.bind(void 0, 2),
  fa.bind(void 0, 3),
  R0,
  C0,
  void 0,
  void 0,
  O0,
  void 0,
  I0,
  N0,
  ca,
  ca,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  L0,
  _s.bind(void 0, 0),
  _s.bind(void 0, 1),
  D0,
  void 0,
  F0,
  P0,
  U0,
  B0,
  M0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  void 0,
  Tt.bind(void 0, 1),
  Tt.bind(void 0, 2),
  Tt.bind(void 0, 3),
  Tt.bind(void 0, 4),
  Tt.bind(void 0, 5),
  Tt.bind(void 0, 6),
  Tt.bind(void 0, 7),
  Tt.bind(void 0, 8),
  _t.bind(void 0, 1),
  _t.bind(void 0, 2),
  _t.bind(void 0, 3),
  _t.bind(void 0, 4),
  _t.bind(void 0, 5),
  _t.bind(void 0, 6),
  _t.bind(void 0, 7),
  _t.bind(void 0, 8),
  ye.bind(void 0, 0, 0, 0, 0, 0),
  ye.bind(void 0, 0, 0, 0, 0, 1),
  ye.bind(void 0, 0, 0, 0, 0, 2),
  ye.bind(void 0, 0, 0, 0, 0, 3),
  ye.bind(void 0, 0, 0, 0, 1, 0),
  ye.bind(void 0, 0, 0, 0, 1, 1),
  ye.bind(void 0, 0, 0, 0, 1, 2),
  ye.bind(void 0, 0, 0, 0, 1, 3),
  ye.bind(void 0, 0, 0, 1, 0, 0),
  ye.bind(void 0, 0, 0, 1, 0, 1),
  ye.bind(void 0, 0, 0, 1, 0, 2),
  ye.bind(void 0, 0, 0, 1, 0, 3),
  ye.bind(void 0, 0, 0, 1, 1, 0),
  ye.bind(void 0, 0, 0, 1, 1, 1),
  ye.bind(void 0, 0, 0, 1, 1, 2),
  ye.bind(void 0, 0, 0, 1, 1, 3),
  ye.bind(void 0, 0, 1, 0, 0, 0),
  ye.bind(void 0, 0, 1, 0, 0, 1),
  ye.bind(void 0, 0, 1, 0, 0, 2),
  ye.bind(void 0, 0, 1, 0, 0, 3),
  ye.bind(void 0, 0, 1, 0, 1, 0),
  ye.bind(void 0, 0, 1, 0, 1, 1),
  ye.bind(void 0, 0, 1, 0, 1, 2),
  ye.bind(void 0, 0, 1, 0, 1, 3),
  ye.bind(void 0, 0, 1, 1, 0, 0),
  ye.bind(void 0, 0, 1, 1, 0, 1),
  ye.bind(void 0, 0, 1, 1, 0, 2),
  ye.bind(void 0, 0, 1, 1, 0, 3),
  ye.bind(void 0, 0, 1, 1, 1, 0),
  ye.bind(void 0, 0, 1, 1, 1, 1),
  ye.bind(void 0, 0, 1, 1, 1, 2),
  ye.bind(void 0, 0, 1, 1, 1, 3),
  ye.bind(void 0, 1, 0, 0, 0, 0),
  ye.bind(void 0, 1, 0, 0, 0, 1),
  ye.bind(void 0, 1, 0, 0, 0, 2),
  ye.bind(void 0, 1, 0, 0, 0, 3),
  ye.bind(void 0, 1, 0, 0, 1, 0),
  ye.bind(void 0, 1, 0, 0, 1, 1),
  ye.bind(void 0, 1, 0, 0, 1, 2),
  ye.bind(void 0, 1, 0, 0, 1, 3),
  ye.bind(void 0, 1, 0, 1, 0, 0),
  ye.bind(void 0, 1, 0, 1, 0, 1),
  ye.bind(void 0, 1, 0, 1, 0, 2),
  ye.bind(void 0, 1, 0, 1, 0, 3),
  ye.bind(void 0, 1, 0, 1, 1, 0),
  ye.bind(void 0, 1, 0, 1, 1, 1),
  ye.bind(void 0, 1, 0, 1, 1, 2),
  ye.bind(void 0, 1, 0, 1, 1, 3),
  ye.bind(void 0, 1, 1, 0, 0, 0),
  ye.bind(void 0, 1, 1, 0, 0, 1),
  ye.bind(void 0, 1, 1, 0, 0, 2),
  ye.bind(void 0, 1, 1, 0, 0, 3),
  ye.bind(void 0, 1, 1, 0, 1, 0),
  ye.bind(void 0, 1, 1, 0, 1, 1),
  ye.bind(void 0, 1, 1, 0, 1, 2),
  ye.bind(void 0, 1, 1, 0, 1, 3),
  ye.bind(void 0, 1, 1, 1, 0, 0),
  ye.bind(void 0, 1, 1, 1, 0, 1),
  ye.bind(void 0, 1, 1, 1, 0, 2),
  ye.bind(void 0, 1, 1, 1, 0, 3),
  ye.bind(void 0, 1, 1, 1, 1, 0),
  ye.bind(void 0, 1, 1, 1, 1, 1),
  ye.bind(void 0, 1, 1, 1, 1, 2),
  ye.bind(void 0, 1, 1, 1, 1, 3)
];
function wr(e) {
  this.char = e, this.state = {}, this.activeState = null;
}
function ci(e, t, r) {
  this.contextName = r, this.startIndex = e, this.endOffset = t;
}
function G0(e, t, r) {
  this.contextName = e, this.openRange = null, this.ranges = [], this.checkStart = t, this.checkEnd = r;
}
function Je(e, t) {
  this.context = e, this.index = t, this.length = e.length, this.current = e[t], this.backtrack = e.slice(0, t), this.lookahead = e.slice(t + 1);
}
function Gn(e) {
  this.eventId = e, this.subscribers = [];
}
function H0(e) {
  var t = this, r = [
    "start",
    "end",
    "next",
    "newToken",
    "contextStart",
    "contextEnd",
    "insertToken",
    "removeToken",
    "removeRange",
    "replaceToken",
    "replaceRange",
    "composeRUD",
    "updateContextsRanges"
  ];
  r.forEach(function(n) {
    Object.defineProperty(t.events, n, { value: new Gn(n) });
  }), e && r.forEach(function(n) {
    var a = e[n];
    typeof a == "function" && t.events[n].subscribe(a);
  }), [
    "insertToken",
    "removeToken",
    "removeRange",
    "replaceToken",
    "replaceRange",
    "composeRUD"
  ].forEach(function(n) {
    t.events[n].subscribe(t.updateContextsRanges);
  });
}
function Ne(e) {
  this.tokens = [], this.registeredContexts = {}, this.contextCheckers = [], this.events = {}, this.registeredModifiers = [], H0.call(this, e);
}
wr.prototype.setState = function(e, t) {
  return this.state[e] = t, this.activeState = {
    key: e,
    value: this.state[e]
  }, this.activeState;
};
wr.prototype.getState = function(e) {
  return this.state[e] || null;
};
Ne.prototype.inboundIndex = function(e) {
  return e >= 0 && e < this.tokens.length;
};
Ne.prototype.composeRUD = function(e) {
  var t = this, r = !0, n = e.map(function(i) {
    return t[i[0]].apply(t, i.slice(1).concat(r));
  }), a = function(i) {
    return typeof i == "object" && i.hasOwnProperty("FAIL");
  };
  if (n.every(a)) return {
    FAIL: "composeRUD: one or more operations hasn't completed successfully",
    report: n.filter(a)
  };
  this.dispatch("composeRUD", [n.filter(function(i) {
    return !a(i);
  })]);
};
Ne.prototype.replaceRange = function(e, t, r, n) {
  t = t !== null ? t : this.tokens.length;
  var a = r.every(function(s) {
    return s instanceof wr;
  });
  if (!isNaN(e) && this.inboundIndex(e) && a) {
    var i = this.tokens.splice.apply(this.tokens, [e, t].concat(r));
    return n || this.dispatch("replaceToken", [
      e,
      t,
      r
    ]), [i, r];
  } else return { FAIL: "replaceRange: invalid tokens or startIndex." };
};
Ne.prototype.replaceToken = function(e, t, r) {
  if (!isNaN(e) && this.inboundIndex(e) && t instanceof wr) {
    var n = this.tokens.splice(e, 1, t);
    return r || this.dispatch("replaceToken", [e, t]), [n[0], t];
  } else return { FAIL: "replaceToken: invalid token or index." };
};
Ne.prototype.removeRange = function(e, t, r) {
  t = isNaN(t) ? this.tokens.length : t;
  var n = this.tokens.splice(e, t);
  return r || this.dispatch("removeRange", [
    n,
    e,
    t
  ]), n;
};
Ne.prototype.removeToken = function(e, t) {
  if (!isNaN(e) && this.inboundIndex(e)) {
    var r = this.tokens.splice(e, 1);
    return t || this.dispatch("removeToken", [r, e]), r;
  } else return { FAIL: "removeToken: invalid token index." };
};
Ne.prototype.insertToken = function(e, t, r) {
  return e.every(function(n) {
    return n instanceof wr;
  }) ? (this.tokens.splice.apply(this.tokens, [t, 0].concat(e)), r || this.dispatch("insertToken", [e, t]), e) : { FAIL: "insertToken: invalid token(s)." };
};
Ne.prototype.registerModifier = function(e, t, r) {
  this.events.newToken.subscribe(function(n, a) {
    var i = [n, a], s = t === null || t.apply(this, i) === !0, o = [n, a];
    if (s) {
      var l = r.apply(this, o);
      n.setState(e, l);
    }
  }), this.registeredModifiers.push(e);
};
Gn.prototype.subscribe = function(e) {
  return typeof e == "function" ? this.subscribers.push(e) - 1 : { FAIL: "invalid '" + this.eventId + "' event handler" };
};
Gn.prototype.unsubscribe = function(e) {
  this.subscribers.splice(e, 1);
};
Je.prototype.setCurrentIndex = function(e) {
  this.index = e, this.current = this.context[e], this.backtrack = this.context.slice(0, e), this.lookahead = this.context.slice(e + 1);
};
Je.prototype.get = function(e) {
  switch (!0) {
    case e === 0:
      return this.current;
    case (e < 0 && Math.abs(e) <= this.backtrack.length):
      return this.backtrack.slice(e)[0];
    case (e > 0 && e <= this.lookahead.length):
      return this.lookahead[e - 1];
    default:
      return null;
  }
};
Ne.prototype.rangeToText = function(e) {
  if (e instanceof ci) return this.getRangeTokens(e).map(function(t) {
    return t.char;
  }).join("");
};
Ne.prototype.getText = function() {
  return this.tokens.map(function(e) {
    return e.char;
  }).join("");
};
Ne.prototype.getContext = function(e) {
  var t = this.registeredContexts[e];
  return t || null;
};
Ne.prototype.on = function(e, t) {
  var r = this.events[e];
  return r ? r.subscribe(t) : null;
};
Ne.prototype.dispatch = function(e, t) {
  var r = this, n = this.events[e];
  n instanceof Gn && n.subscribers.forEach(function(a) {
    a.apply(r, t || []);
  });
};
Ne.prototype.registerContextChecker = function(e, t, r) {
  if (this.getContext(e)) return { FAIL: "context name '" + e + "' is already registered." };
  if (typeof t != "function") return { FAIL: "missing context start check." };
  if (typeof r != "function") return { FAIL: "missing context end check." };
  var n = new G0(e, t, r);
  return this.registeredContexts[e] = n, this.contextCheckers.push(n), n;
};
Ne.prototype.getRangeTokens = function(e) {
  var t = e.startIndex + e.endOffset;
  return [].concat(this.tokens.slice(e.startIndex, t));
};
Ne.prototype.getContextRanges = function(e) {
  var t = this.getContext(e);
  return t ? t.ranges : { FAIL: "context checker '" + e + "' is not registered." };
};
Ne.prototype.resetContextsRanges = function() {
  var e = this.registeredContexts;
  for (var t in e) if (e.hasOwnProperty(t)) {
    var r = e[t];
    r.ranges = [];
  }
};
Ne.prototype.updateContextsRanges = function() {
  this.resetContextsRanges();
  for (var e = this.tokens.map(function(n) {
    return n.char;
  }), t = 0; t < e.length; t++) {
    var r = new Je(e, t);
    this.runContextCheck(r);
  }
  this.dispatch("updateContextsRanges", [this.registeredContexts]);
};
Ne.prototype.setEndOffset = function(e, t) {
  var r = this.getContext(t).openRange.startIndex, n = new ci(r, e, t), a = this.getContext(t).ranges;
  return n.rangeId = t + "." + a.length, a.push(n), this.getContext(t).openRange = null, n;
};
Ne.prototype.runContextCheck = function(e) {
  var t = this, r = e.index;
  this.contextCheckers.forEach(function(n) {
    var a = n.contextName, i = t.getContext(a).openRange;
    if (!i && n.checkStart(e) && (i = new ci(r, null, a), t.getContext(a).openRange = i, t.dispatch("contextStart", [a, r])), i && n.checkEnd(e)) {
      var s = r - i.startIndex + 1, o = t.setEndOffset(s, a);
      t.dispatch("contextEnd", [a, o]);
    }
  });
};
Ne.prototype.tokenize = function(e) {
  this.tokens = [], this.resetContextsRanges();
  var t = Array.from(e);
  this.dispatch("start");
  for (var r = 0; r < t.length; r++) {
    var n = t[r], a = new Je(t, r);
    this.dispatch("next", [a]), this.runContextCheck(a);
    var i = new wr(n);
    this.tokens.push(i), this.dispatch("newToken", [i, a]);
  }
  return this.dispatch("end", [this.tokens]), this.tokens;
};
function Rt(e) {
  return /[\u0600-\u065F\u066A-\u06D2\u06FA-\u06FF]/.test(e);
}
function Xl(e) {
  return /[\u0630\u0690\u0621\u0631\u0661\u0671\u0622\u0632\u0672\u0692\u06C2\u0623\u0673\u0693\u06C3\u0624\u0694\u06C4\u0625\u0675\u0695\u06C5\u06E5\u0676\u0696\u06C6\u0627\u0677\u0697\u06C7\u0648\u0688\u0698\u06C8\u0689\u0699\u06C9\u068A\u06CA\u066B\u068B\u06CB\u068C\u068D\u06CD\u06FD\u068E\u06EE\u06FE\u062F\u068F\u06CF\u06EF]/.test(e);
}
function Ct(e) {
  return /[\u0600-\u0605\u060C-\u060E\u0610-\u061B\u061E\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED]/.test(e);
}
function dn(e) {
  return /[A-z]/.test(e);
}
function W0(e) {
  return /\s/.test(e);
}
function Ke(e) {
  this.font = e, this.features = {};
}
function Ht(e) {
  this.id = e.id, this.tag = e.tag, this.substitution = e.substitution;
}
function Kr(e, t) {
  if (!e) return -1;
  switch (t.format) {
    case 1:
      return t.glyphs.indexOf(e);
    case 2:
      for (var r = t.ranges, n = 0; n < r.length; n++) {
        var a = r[n];
        if (e >= a.start && e <= a.end) {
          var i = e - a.start;
          return a.index + i;
        }
      }
      break;
    default:
      return -1;
  }
  return -1;
}
function z0(e, t) {
  return Kr(e, t.coverage) === -1 ? null : e + t.deltaGlyphId;
}
function j0(e, t) {
  var r = Kr(e, t.coverage);
  return r === -1 ? null : t.substitute[r];
}
function pa(e, t) {
  for (var r = [], n = 0; n < e.length; n++) {
    var a = e[n], i = t.current;
    i = Array.isArray(i) ? i[0] : i;
    var s = Kr(i, a);
    s !== -1 && r.push(s);
  }
  return r.length !== e.length ? -1 : r;
}
function V0(e, t) {
  var r = t.inputCoverage.length + t.lookaheadCoverage.length + t.backtrackCoverage.length;
  if (e.context.length < r) return [];
  var n = pa(t.inputCoverage, e);
  if (n === -1) return [];
  var a = t.inputCoverage.length - 1;
  if (e.lookahead.length < t.lookaheadCoverage.length) return [];
  for (var i = e.lookahead.slice(a); i.length && Ct(i[0].char); ) i.shift();
  var s = new Je(i, 0), o = pa(t.lookaheadCoverage, s), l = [].concat(e.backtrack);
  for (l.reverse(); l.length && Ct(l[0].char); ) l.shift();
  if (l.length < t.backtrackCoverage.length) return [];
  var u = new Je(l, 0), h = pa(t.backtrackCoverage, u), m = n.length === t.inputCoverage.length && o.length === t.lookaheadCoverage.length && h.length === t.backtrackCoverage.length, d = [];
  if (m) for (var p = 0; p < t.lookupRecords.length; p++)
    for (var v = t.lookupRecords[p].lookupListIndex, y = this.getLookupByIndex(v), w = 0; w < y.subtables.length; w++) {
      var S = y.subtables[w], T = this.getLookupMethod(y, S);
      if (this.getSubstitutionType(y, S) === "12") for (var C = 0; C < n.length; C++) {
        var I = T(e.get(C));
        I && d.push(I);
      }
    }
  return d;
}
function q0(e, t) {
  var r = e.current, n = Kr(r, t.coverage);
  if (n === -1) return null;
  for (var a, i = t.ligatureSets[n], s = 0; s < i.length; s++) {
    a = i[s];
    for (var o = 0; o < a.components.length && e.lookahead[o] === a.components[o]; o++)
      if (o === a.components.length - 1) return a;
  }
  return null;
}
function K0(e, t) {
  var r = Kr(e, t.coverage);
  return r === -1 ? null : t.sequences[r];
}
Ke.prototype.getDefaultScriptFeaturesIndexes = function() {
  for (var e = this.font.tables.gsub.scripts, t = 0; t < e.length; t++) {
    var r = e[t];
    if (r.tag === "DFLT") return r.script.defaultLangSys.featureIndexes;
  }
  return [];
};
Ke.prototype.getScriptFeaturesIndexes = function(e) {
  if (!this.font.tables.gsub) return [];
  if (!e) return this.getDefaultScriptFeaturesIndexes();
  for (var t = this.font.tables.gsub.scripts, r = 0; r < t.length; r++) {
    var n = t[r];
    if (n.tag === e && n.script.defaultLangSys) return n.script.defaultLangSys.featureIndexes;
    var a = n.langSysRecords;
    if (a) for (var i = 0; i < a.length; i++) {
      var s = a[i];
      if (s.tag === e) return s.langSys.featureIndexes;
    }
  }
  return this.getDefaultScriptFeaturesIndexes();
};
Ke.prototype.mapTagsToFeatures = function(e, t) {
  for (var r = {}, n = 0; n < e.length; n++) {
    var a = e[n].tag;
    r[a] = e[n].feature;
  }
  this.features[t].tags = r;
};
Ke.prototype.getScriptFeatures = function(e) {
  var t = this.features[e];
  if (this.features.hasOwnProperty(e)) return t;
  var r = this.getScriptFeaturesIndexes(e);
  if (!r) return null;
  var n = this.font.tables.gsub;
  return t = r.map(function(a) {
    return n.features[a];
  }), this.features[e] = t, this.mapTagsToFeatures(t, e), t;
};
Ke.prototype.getSubstitutionType = function(e, t) {
  return e.lookupType.toString() + t.substFormat.toString();
};
Ke.prototype.getLookupMethod = function(e, t) {
  var r = this;
  switch (this.getSubstitutionType(e, t)) {
    case "11":
      return function(n) {
        return z0.apply(r, [n, t]);
      };
    case "12":
      return function(n) {
        return j0.apply(r, [n, t]);
      };
    case "63":
      return function(n) {
        return V0.apply(r, [n, t]);
      };
    case "41":
      return function(n) {
        return q0.apply(r, [n, t]);
      };
    case "21":
      return function(n) {
        return K0.apply(r, [n, t]);
      };
    default:
      throw new Error("lookupType: " + e.lookupType + " - substFormat: " + t.substFormat + " is not yet supported");
  }
};
Ke.prototype.lookupFeature = function(e) {
  var t = e.contextParams, r = t.index, n = this.getFeature({
    tag: e.tag,
    script: e.script
  });
  if (!n) return /* @__PURE__ */ new Error("font '" + this.font.names.fullName.en + "' doesn't support feature '" + e.tag + "' for script '" + e.script + "'.");
  for (var a = this.getFeatureLookups(n), i = [].concat(t.context), s = 0; s < a.length; s++)
    for (var o = a[s], l = this.getLookupSubtables(o), u = 0; u < l.length; u++) {
      var h = l[u], m = this.getSubstitutionType(o, h), d = this.getLookupMethod(o, h), p = void 0;
      switch (m) {
        case "11":
          p = d(t.current), p && i.splice(r, 1, new Ht({
            id: 11,
            tag: e.tag,
            substitution: p
          }));
          break;
        case "12":
          p = d(t.current), p && i.splice(r, 1, new Ht({
            id: 12,
            tag: e.tag,
            substitution: p
          }));
          break;
        case "63":
          p = d(t), Array.isArray(p) && p.length && i.splice(r, 1, new Ht({
            id: 63,
            tag: e.tag,
            substitution: p
          }));
          break;
        case "41":
          p = d(t), p && i.splice(r, 1, new Ht({
            id: 41,
            tag: e.tag,
            substitution: p
          }));
          break;
        case "21":
          p = d(t.current), p && i.splice(r, 1, new Ht({
            id: 21,
            tag: e.tag,
            substitution: p
          }));
          break;
      }
      t = new Je(i, r), !(Array.isArray(p) && !p.length) && (p = null);
    }
  return i.length ? i : null;
};
Ke.prototype.supports = function(e) {
  if (!e.script) return !1;
  this.getScriptFeatures(e.script);
  var t = this.features.hasOwnProperty(e.script);
  if (!e.tag) return t;
  var r = this.features[e.script].some(function(n) {
    return n.tag === e.tag;
  });
  return t && r;
};
Ke.prototype.getLookupSubtables = function(e) {
  return e.subtables || null;
};
Ke.prototype.getLookupByIndex = function(e) {
  return this.font.tables.gsub.lookups[e] || null;
};
Ke.prototype.getFeatureLookups = function(e) {
  return e.lookupListIndexes.map(this.getLookupByIndex.bind(this));
};
Ke.prototype.getFeature = function(t) {
  if (!this.font) return { FAIL: "No font was found" };
  this.features.hasOwnProperty(t.script) || this.getScriptFeatures(t.script);
  var r = this.features[t.script];
  return r ? r.tags[t.tag] ? this.features[t.script].tags[t.tag] : null : { FAIL: "No feature for script " + t.script };
};
function $0(e) {
  var t = e.current, r = e.get(-1);
  return r === null && Rt(t) || !Rt(r) && Rt(t);
}
function X0(e) {
  var t = e.get(1);
  return t === null || !Rt(t);
}
var Y0 = {
  startCheck: $0,
  endCheck: X0
};
function Z0(e) {
  var t = e.current, r = e.get(-1);
  return (Rt(t) || Ct(t)) && !Rt(r);
}
function J0(e) {
  var t = e.get(1);
  switch (!0) {
    case t === null:
      return !0;
    case (!Rt(t) && !Ct(t)):
      var r = W0(t);
      if (!r) return !0;
      if (r) {
        var n = !1;
        if (n = e.lookahead.some(function(a) {
          return Rt(a) || Ct(a);
        }), !n) return !0;
      }
      break;
    default:
      return !1;
  }
}
var Q0 = {
  startCheck: Z0,
  endCheck: J0
};
function ey(e, t, r) {
  t[r].setState(e.tag, e.substitution);
}
function ty(e, t, r) {
  t[r].setState(e.tag, e.substitution);
}
function ry(e, t, r) {
  e.substitution.forEach(function(n, a) {
    t[r + a].setState(e.tag, n);
  });
}
function ny(e, t, r) {
  var n = t[r];
  n.setState(e.tag, e.substitution.ligGlyph);
  for (var a = e.substitution.components.length, i = 0; i < a; i++)
    n = t[r + i + 1], n.setState("deleted", !0);
}
var ks = {
  11: ey,
  12: ty,
  63: ry,
  41: ny
};
function hi(e, t, r) {
  e instanceof Ht && ks[e.id] && ks[e.id](e, t, r);
}
function ay(e) {
  for (var t = [].concat(e.backtrack), r = t.length - 1; r >= 0; r--) {
    var n = t[r], a = Xl(n), i = Ct(n);
    if (!a && !i) return !0;
    if (a) return !1;
  }
  return !1;
}
function iy(e) {
  if (Xl(e.current)) return !1;
  for (var t = 0; t < e.lookahead.length; t++) {
    var r = e.lookahead[t];
    if (!Ct(r)) return !0;
  }
  return !1;
}
function sy(e) {
  var t = this, r = "arab", n = this.featuresTags[r], a = this.tokenizer.getRangeTokens(e);
  if (a.length !== 1) {
    var i = new Je(a.map(function(o) {
      return o.getState("glyphIndex");
    }), 0), s = new Je(a.map(function(o) {
      return o.char;
    }), 0);
    a.forEach(function(o, l) {
      if (!Ct(o.char)) {
        i.setCurrentIndex(l), s.setCurrentIndex(l);
        var u = 0;
        ay(s) && (u |= 1), iy(s) && (u |= 2);
        var h;
        switch (u) {
          case 1:
            h = "fina";
            break;
          case 2:
            h = "init";
            break;
          case 3:
            h = "medi";
            break;
        }
        if (n.indexOf(h) !== -1) {
          var m = t.query.lookupFeature({
            tag: h,
            script: r,
            contextParams: i
          });
          if (m instanceof Error) return console.info(m.message);
          m.forEach(function(d, p) {
            d instanceof Ht && (hi(d, a, p), i.context[p] = d.substitution);
          });
        }
      }
    });
  }
}
function As(e, t) {
  return new Je(e.map(function(r) {
    return r.activeState.value;
  }), t || 0);
}
function oy(e) {
  var t = this, r = "arab", n = this.tokenizer.getRangeTokens(e), a = As(n);
  a.context.forEach(function(i, s) {
    a.setCurrentIndex(s);
    var o = t.query.lookupFeature({
      tag: "rlig",
      script: r,
      contextParams: a
    });
    o.length && (o.forEach(function(l) {
      return hi(l, n, s);
    }), a = As(n));
  });
}
function ly(e) {
  var t = e.current, r = e.get(-1);
  return r === null && dn(t) || !dn(r) && dn(t);
}
function uy(e) {
  var t = e.get(1);
  return t === null || !dn(t);
}
var cy = {
  startCheck: ly,
  endCheck: uy
};
function Rs(e, t) {
  return new Je(e.map(function(r) {
    return r.activeState.value;
  }), t || 0);
}
function hy(e) {
  var t = this, r = "latn", n = this.tokenizer.getRangeTokens(e), a = Rs(n);
  a.context.forEach(function(i, s) {
    a.setCurrentIndex(s);
    var o = t.query.lookupFeature({
      tag: "liga",
      script: r,
      contextParams: a
    });
    o.length && (o.forEach(function(l) {
      return hi(l, n, s);
    }), a = Rs(n));
  });
}
function tt(e) {
  this.baseDir = e || "ltr", this.tokenizer = new Ne(), this.featuresTags = {};
}
tt.prototype.setText = function(e) {
  this.text = e;
};
tt.prototype.contextChecks = {
  latinWordCheck: cy,
  arabicWordCheck: Y0,
  arabicSentenceCheck: Q0
};
function da(e) {
  var t = this.contextChecks[e + "Check"];
  return this.tokenizer.registerContextChecker(e, t.startCheck, t.endCheck);
}
function fy() {
  return da.call(this, "latinWord"), da.call(this, "arabicWord"), da.call(this, "arabicSentence"), this.tokenizer.tokenize(this.text);
}
function py() {
  var e = this;
  this.tokenizer.getContextRanges("arabicSentence").forEach(function(t) {
    var r = e.tokenizer.getRangeTokens(t);
    e.tokenizer.replaceRange(t.startIndex, t.endOffset, r.reverse());
  });
}
tt.prototype.registerFeatures = function(e, t) {
  var r = this, n = t.filter(function(a) {
    return r.query.supports({
      script: e,
      tag: a
    });
  });
  this.featuresTags.hasOwnProperty(e) ? this.featuresTags[e] = this.featuresTags[e].concat(n) : this.featuresTags[e] = n;
};
tt.prototype.applyFeatures = function(e, t) {
  if (!e) throw new Error("No valid font was provided to apply features");
  this.query || (this.query = new Ke(e));
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    this.query.supports({ script: n.script }) && this.registerFeatures(n.script, n.tags);
  }
};
tt.prototype.registerModifier = function(e, t, r) {
  this.tokenizer.registerModifier(e, t, r);
};
function fi() {
  if (this.tokenizer.registeredModifiers.indexOf("glyphIndex") === -1) throw new Error("glyphIndex modifier is required to apply arabic presentation features.");
}
function dy() {
  var e = this;
  this.featuresTags.hasOwnProperty("arab") && (fi.call(this), this.tokenizer.getContextRanges("arabicWord").forEach(function(t) {
    sy.call(e, t);
  }));
}
function my() {
  var e = this, t = "arab";
  this.featuresTags.hasOwnProperty(t) && this.featuresTags[t].indexOf("rlig") !== -1 && (fi.call(this), this.tokenizer.getContextRanges("arabicWord").forEach(function(r) {
    oy.call(e, r);
  }));
}
function vy() {
  var e = this, t = "latn";
  this.featuresTags.hasOwnProperty(t) && this.featuresTags[t].indexOf("liga") !== -1 && (fi.call(this), this.tokenizer.getContextRanges("latinWord").forEach(function(r) {
    hy.call(e, r);
  }));
}
tt.prototype.checkContextReady = function(e) {
  return !!this.tokenizer.getContext(e);
};
tt.prototype.applyFeaturesToContexts = function() {
  this.checkContextReady("arabicWord") && (dy.call(this), my.call(this)), this.checkContextReady("latinWord") && vy.call(this), this.checkContextReady("arabicSentence") && py.call(this);
};
tt.prototype.processText = function(e) {
  (!this.text || this.text !== e) && (this.setText(e), fy.call(this), this.applyFeaturesToContexts());
};
tt.prototype.getBidiText = function(e) {
  return this.processText(e), this.tokenizer.getText();
};
tt.prototype.getTextGlyphs = function(e) {
  this.processText(e);
  for (var t = [], r = 0; r < this.tokenizer.tokens.length; r++) {
    var n = this.tokenizer.tokens[r];
    if (!n.state.deleted) {
      var a = n.activeState.value;
      t.push(Array.isArray(a) ? a[0] : a);
    }
  }
  return t;
};
function Re(e) {
  e = e || {}, e.tables = e.tables || {}, e.empty || (kr(e.familyName, "When creating a new Font object, familyName is required."), kr(e.styleName, "When creating a new Font object, styleName is required."), kr(e.unitsPerEm, "When creating a new Font object, unitsPerEm is required."), kr(e.ascender, "When creating a new Font object, ascender is required."), kr(e.descender <= 0, "When creating a new Font object, negative descender value is required."), this.names = {
    fontFamily: { en: e.familyName || " " },
    fontSubfamily: { en: e.styleName || " " },
    fullName: { en: e.fullName || e.familyName + " " + e.styleName },
    postScriptName: { en: e.postScriptName || (e.familyName + e.styleName).replace(/\s/g, "") },
    designer: { en: e.designer || " " },
    designerURL: { en: e.designerURL || " " },
    manufacturer: { en: e.manufacturer || " " },
    manufacturerURL: { en: e.manufacturerURL || " " },
    license: { en: e.license || " " },
    licenseURL: { en: e.licenseURL || " " },
    version: { en: e.version || "Version 0.1" },
    description: { en: e.description || " " },
    copyright: { en: e.copyright || " " },
    trademark: { en: e.trademark || " " }
  }, this.unitsPerEm = e.unitsPerEm || 1e3, this.ascender = e.ascender, this.descender = e.descender, this.createdTimestamp = e.createdTimestamp, this.tables = Object.assign(e.tables, { os2: Object.assign({
    usWeightClass: e.weightClass || this.usWeightClasses.MEDIUM,
    usWidthClass: e.widthClass || this.usWidthClasses.MEDIUM,
    fsSelection: e.fsSelection || this.fsSelectionValues.REGULAR
  }, e.tables.os2) })), this.supported = !0, this.glyphs = new ht.GlyphSet(this, e.glyphs || []), this.encoding = new pl(this), this.position = new jr(this), this.substitution = new qe(this), this.tables = this.tables || {}, this._push = null, this._hmtxTableData = {}, Object.defineProperty(this, "hinting", { get: function() {
    if (this._hinting) return this._hinting;
    if (this.outlinesFormat === "truetype") return this._hinting = new Vl(this);
  } });
}
Re.prototype.hasChar = function(e) {
  return this.encoding.charToGlyphIndex(e) !== null;
};
Re.prototype.charToGlyphIndex = function(e) {
  return this.encoding.charToGlyphIndex(e);
};
Re.prototype.charToGlyph = function(e) {
  var t = this.charToGlyphIndex(e), r = this.glyphs.get(t);
  return r || (r = this.glyphs.get(0)), r;
};
Re.prototype.updateFeatures = function(e) {
  return this.defaultRenderOptions.features.map(function(t) {
    return t.script === "latn" ? {
      script: "latn",
      tags: t.tags.filter(function(r) {
        return e[r];
      })
    } : t;
  });
};
Re.prototype.stringToGlyphs = function(e, t) {
  var r = this, n = new tt(), a = function(m) {
    return r.charToGlyphIndex(m.char);
  };
  n.registerModifier("glyphIndex", null, a);
  var i = t ? this.updateFeatures(t.features) : this.defaultRenderOptions.features;
  n.applyFeatures(this, i);
  for (var s = n.getTextGlyphs(e), o = s.length, l = new Array(o), u = this.glyphs.get(0), h = 0; h < o; h += 1) l[h] = this.glyphs.get(s[h]) || u;
  return l;
};
Re.prototype.nameToGlyphIndex = function(e) {
  return this.glyphNames.nameToGlyphIndex(e);
};
Re.prototype.nameToGlyph = function(e) {
  var t = this.nameToGlyphIndex(e), r = this.glyphs.get(t);
  return r || (r = this.glyphs.get(0)), r;
};
Re.prototype.glyphIndexToName = function(e) {
  return this.glyphNames.glyphIndexToName ? this.glyphNames.glyphIndexToName(e) : "";
};
Re.prototype.getKerningValue = function(e, t) {
  e = e.index || e, t = t.index || t;
  var r = this.position.defaultKerningTables;
  return r ? this.position.getKerningValue(r, e, t) : this.kerningPairs[e + "," + t] || 0;
};
Re.prototype.defaultRenderOptions = {
  kerning: !0,
  features: [{
    script: "arab",
    tags: [
      "init",
      "medi",
      "fina",
      "rlig"
    ]
  }, {
    script: "latn",
    tags: ["liga", "rlig"]
  }]
};
Re.prototype.forEachGlyph = function(e, t, r, n, a, i) {
  t = t !== void 0 ? t : 0, r = r !== void 0 ? r : 0, n = n !== void 0 ? n : 72, a = Object.assign({}, this.defaultRenderOptions, a);
  var s = 1 / this.unitsPerEm * n, o = this.stringToGlyphs(e, a), l;
  if (a.kerning) {
    var u = a.script || this.position.getDefaultScriptName();
    l = this.position.getKerningTables(u, a.language);
  }
  for (var h = 0; h < o.length; h += 1) {
    var m = o[h];
    if (i.call(this, m, t, r, n, a), m.advanceWidth && (t += m.advanceWidth * s), a.kerning && h < o.length - 1) {
      var d = l ? this.position.getKerningValue(l, m.index, o[h + 1].index) : this.getKerningValue(m, o[h + 1]);
      t += d * s;
    }
    a.letterSpacing ? t += a.letterSpacing * n : a.tracking && (t += a.tracking / 1e3 * n);
  }
  return t;
};
Re.prototype.getPath = function(e, t, r, n, a) {
  var i = new Fe();
  return this.forEachGlyph(e, t, r, n, a, function(s, o, l, u) {
    var h = s.getPath(o, l, u, a, this);
    i.extend(h);
  }), i;
};
Re.prototype.getPaths = function(e, t, r, n, a) {
  var i = [];
  return this.forEachGlyph(e, t, r, n, a, function(s, o, l, u) {
    var h = s.getPath(o, l, u, a, this);
    i.push(h);
  }), i;
};
Re.prototype.getAdvanceWidth = function(e, t, r) {
  return this.forEachGlyph(e, 0, 0, t, r, function() {
  });
};
Re.prototype.draw = function(e, t, r, n, a, i) {
  this.getPath(t, r, n, a, i).draw(e);
};
Re.prototype.drawPoints = function(e, t, r, n, a, i) {
  this.forEachGlyph(t, r, n, a, i, function(s, o, l, u) {
    s.drawPoints(e, o, l, u);
  });
};
Re.prototype.drawMetrics = function(e, t, r, n, a, i) {
  this.forEachGlyph(t, r, n, a, i, function(s, o, l, u) {
    s.drawMetrics(e, o, l, u);
  });
};
Re.prototype.getEnglishName = function(e) {
  var t = this.names[e];
  if (t) return t.en;
};
Re.prototype.validate = function() {
  var e = this;
  function t(r) {
    var n = e.getEnglishName(r);
    n && n.trim().length;
  }
  t("fontFamily"), t("weightName"), t("manufacturer"), t("copyright"), t("version"), this.unitsPerEm;
};
Re.prototype.toTables = function() {
  return ng.fontToTable(this);
};
Re.prototype.toBuffer = function() {
  return console.warn("Font.toBuffer is deprecated. Use Font.toArrayBuffer instead."), this.toArrayBuffer();
};
Re.prototype.toArrayBuffer = function() {
  for (var e = this.toTables().encode(), t = new ArrayBuffer(e.length), r = new Uint8Array(t), n = 0; n < e.length; n++) r[n] = e[n];
  return t;
};
Re.prototype.download = function(e) {
  var t = this.getEnglishName("fontFamily"), r = this.getEnglishName("fontSubfamily");
  e = e || t.replace(/\s/g, "") + "-" + r + ".otf";
  var n = this.toArrayBuffer();
  if (ig())
    if (window.URL = window.URL || window.webkitURL, window.URL) {
      var a = new DataView(n), i = new Blob([a], { type: "font/opentype" }), s = document.createElement("a");
      s.href = window.URL.createObjectURL(i), s.download = e;
      var o = document.createEvent("MouseEvents");
      o.initEvent("click", !0, !1), s.dispatchEvent(o);
    } else console.warn("Font file could not be downloaded. Try using a different browser.");
  else {
    var l = ti(), u = sg(n);
    l.writeFileSync(e, u);
  }
};
Re.prototype.fsSelectionValues = {
  ITALIC: 1,
  UNDERSCORE: 2,
  NEGATIVE: 4,
  OUTLINED: 8,
  STRIKEOUT: 16,
  BOLD: 32,
  REGULAR: 64,
  USER_TYPO_METRICS: 128,
  WWS: 256,
  OBLIQUE: 512
};
Re.prototype.usWidthClasses = {
  ULTRA_CONDENSED: 1,
  EXTRA_CONDENSED: 2,
  CONDENSED: 3,
  SEMI_CONDENSED: 4,
  MEDIUM: 5,
  SEMI_EXPANDED: 6,
  EXPANDED: 7,
  EXTRA_EXPANDED: 8,
  ULTRA_EXPANDED: 9
};
Re.prototype.usWeightClasses = {
  THIN: 100,
  EXTRA_LIGHT: 200,
  LIGHT: 300,
  NORMAL: 400,
  MEDIUM: 500,
  SEMI_BOLD: 600,
  BOLD: 700,
  EXTRA_BOLD: 800,
  BLACK: 900
};
function Yl(e, t) {
  var r = JSON.stringify(e), n = 256;
  for (var a in t) {
    var i = parseInt(a);
    if (!(!i || i < 256)) {
      if (JSON.stringify(t[a]) === r) return i;
      n <= i && (n = i + 1);
    }
  }
  return t[n] = e, n;
}
function gy(e, t, r) {
  var n = Yl(t.name, r);
  return [
    {
      name: "tag_" + e,
      type: "TAG",
      value: t.tag
    },
    {
      name: "minValue_" + e,
      type: "FIXED",
      value: t.minValue << 16
    },
    {
      name: "defaultValue_" + e,
      type: "FIXED",
      value: t.defaultValue << 16
    },
    {
      name: "maxValue_" + e,
      type: "FIXED",
      value: t.maxValue << 16
    },
    {
      name: "flags_" + e,
      type: "USHORT",
      value: 0
    },
    {
      name: "nameID_" + e,
      type: "USHORT",
      value: n
    }
  ];
}
function yy(e, t, r) {
  var n = {}, a = new we.Parser(e, t);
  return n.tag = a.parseTag(), n.minValue = a.parseFixed(), n.defaultValue = a.parseFixed(), n.maxValue = a.parseFixed(), a.skip("uShort", 1), n.name = r[a.parseUShort()] || {}, n;
}
function wy(e, t, r, n) {
  for (var a = Yl(t.name, n), i = [{
    name: "nameID_" + e,
    type: "USHORT",
    value: a
  }, {
    name: "flags_" + e,
    type: "USHORT",
    value: 0
  }], s = 0; s < r.length; ++s) {
    var o = r[s].tag;
    i.push({
      name: "axis_" + e + " " + o,
      type: "FIXED",
      value: t.coordinates[o] << 16
    });
  }
  return i;
}
function by(e, t, r, n) {
  var a = {}, i = new we.Parser(e, t);
  a.name = n[i.parseUShort()] || {}, i.skip("uShort", 1), a.coordinates = {};
  for (var s = 0; s < r.length; ++s) a.coordinates[r[s].tag] = i.parseFixed();
  return a;
}
function xy(e, t) {
  var r = new ge.Table("fvar", [
    {
      name: "version",
      type: "ULONG",
      value: 65536
    },
    {
      name: "offsetToData",
      type: "USHORT",
      value: 0
    },
    {
      name: "countSizePairs",
      type: "USHORT",
      value: 2
    },
    {
      name: "axisCount",
      type: "USHORT",
      value: e.axes.length
    },
    {
      name: "axisSize",
      type: "USHORT",
      value: 20
    },
    {
      name: "instanceCount",
      type: "USHORT",
      value: e.instances.length
    },
    {
      name: "instanceSize",
      type: "USHORT",
      value: 4 + e.axes.length * 4
    }
  ]);
  r.offsetToData = r.sizeOf();
  for (var n = 0; n < e.axes.length; n++) r.fields = r.fields.concat(gy(n, e.axes[n], t));
  for (var a = 0; a < e.instances.length; a++) r.fields = r.fields.concat(wy(a, e.instances[a], e.axes, t));
  return r;
}
function Sy(e, t, r) {
  var n = new we.Parser(e, t), a = n.parseULong();
  Ee.argument(a === 65536, "Unsupported fvar table version.");
  var i = n.parseOffset16();
  n.skip("uShort", 1);
  for (var s = n.parseUShort(), o = n.parseUShort(), l = n.parseUShort(), u = n.parseUShort(), h = [], m = 0; m < s; m++) h.push(yy(e, t + i + m * o, r));
  for (var d = [], p = t + i + s * o, v = 0; v < l; v++) d.push(by(e, p + v * u, h, r));
  return {
    axes: h,
    instances: d
  };
}
var Ey = {
  make: xy,
  parse: Sy
}, Ty = function() {
  return {
    coverage: this.parsePointer(te.coverage),
    attachPoints: this.parseList(te.pointer(te.uShortList))
  };
}, _y = function() {
  var e = this.parseUShort();
  if (Ee.argument(e === 1 || e === 2 || e === 3, "Unsupported CaretValue table version."), e === 1) return { coordinate: this.parseShort() };
  if (e === 2) return { pointindex: this.parseShort() };
  if (e === 3) return { coordinate: this.parseShort() };
}, ky = function() {
  return this.parseList(te.pointer(_y));
}, Ay = function() {
  return {
    coverage: this.parsePointer(te.coverage),
    ligGlyphs: this.parseList(te.pointer(ky))
  };
}, Ry = function() {
  return this.parseUShort(), this.parseList(te.pointer(te.coverage));
};
function Cy(e, t) {
  t = t || 0;
  var r = new te(e, t), n = r.parseVersion(1);
  Ee.argument(n === 1 || n === 1.2 || n === 1.3, "Unsupported GDEF table version.");
  var a = {
    version: n,
    classDef: r.parsePointer(te.classDef),
    attachList: r.parsePointer(Ty),
    ligCaretList: r.parsePointer(Ay),
    markAttachClassDef: r.parsePointer(te.classDef)
  };
  return n >= 1.2 && (a.markGlyphSets = r.parsePointer(Ry)), a;
}
var Oy = { parse: Cy }, Qe = new Array(10);
Qe[1] = function() {
  var t = this.offset + this.relativeOffset, r = this.parseUShort();
  if (r === 1) return {
    posFormat: 1,
    coverage: this.parsePointer(te.coverage),
    value: this.parseValueRecord()
  };
  if (r === 2) return {
    posFormat: 2,
    coverage: this.parsePointer(te.coverage),
    values: this.parseValueRecordList()
  };
  Ee.assert(!1, "0x" + t.toString(16) + ": GPOS lookup type 1 format must be 1 or 2.");
};
Qe[2] = function() {
  var t = this.offset + this.relativeOffset, r = this.parseUShort();
  Ee.assert(r === 1 || r === 2, "0x" + t.toString(16) + ": GPOS lookup type 2 format must be 1 or 2.");
  var n = this.parsePointer(te.coverage), a = this.parseUShort(), i = this.parseUShort();
  if (r === 1) return {
    posFormat: r,
    coverage: n,
    valueFormat1: a,
    valueFormat2: i,
    pairSets: this.parseList(te.pointer(te.list(function() {
      return {
        secondGlyph: this.parseUShort(),
        value1: this.parseValueRecord(a),
        value2: this.parseValueRecord(i)
      };
    })))
  };
  if (r === 2) {
    var s = this.parsePointer(te.classDef), o = this.parsePointer(te.classDef), l = this.parseUShort(), u = this.parseUShort();
    return {
      posFormat: r,
      coverage: n,
      valueFormat1: a,
      valueFormat2: i,
      classDef1: s,
      classDef2: o,
      class1Count: l,
      class2Count: u,
      classRecords: this.parseList(l, te.list(u, function() {
        return {
          value1: this.parseValueRecord(a),
          value2: this.parseValueRecord(i)
        };
      }))
    };
  }
};
Qe[3] = function() {
  return { error: "GPOS Lookup 3 not supported" };
};
Qe[4] = function() {
  return { error: "GPOS Lookup 4 not supported" };
};
Qe[5] = function() {
  return { error: "GPOS Lookup 5 not supported" };
};
Qe[6] = function() {
  return { error: "GPOS Lookup 6 not supported" };
};
Qe[7] = function() {
  return { error: "GPOS Lookup 7 not supported" };
};
Qe[8] = function() {
  return { error: "GPOS Lookup 8 not supported" };
};
Qe[9] = function() {
  return { error: "GPOS Lookup 9 not supported" };
};
function Iy(e, t) {
  t = t || 0;
  var r = new te(e, t), n = r.parseVersion(1);
  return Ee.argument(n === 1 || n === 1.1, "Unsupported GPOS table version " + n), n === 1 ? {
    version: n,
    scripts: r.parseScriptList(),
    features: r.parseFeatureList(),
    lookups: r.parseLookupList(Qe)
  } : {
    version: n,
    scripts: r.parseScriptList(),
    features: r.parseFeatureList(),
    lookups: r.parseLookupList(Qe),
    variations: r.parseFeatureVariationsList()
  };
}
var Ny = new Array(10);
function Ly(e) {
  return new ge.Table("GPOS", [
    {
      name: "version",
      type: "ULONG",
      value: 65536
    },
    {
      name: "scripts",
      type: "TABLE",
      value: new ge.ScriptList(e.scripts)
    },
    {
      name: "features",
      type: "TABLE",
      value: new ge.FeatureList(e.features)
    },
    {
      name: "lookups",
      type: "TABLE",
      value: new ge.LookupList(e.lookups, Ny)
    }
  ]);
}
var Dy = {
  parse: Iy,
  make: Ly
};
function Fy(e) {
  var t = {};
  e.skip("uShort");
  var r = e.parseUShort();
  Ee.argument(r === 0, "Unsupported kern sub-table version."), e.skip("uShort", 2);
  var n = e.parseUShort();
  e.skip("uShort", 3);
  for (var a = 0; a < n; a += 1) {
    var i = e.parseUShort(), s = e.parseUShort(), o = e.parseShort();
    t[i + "," + s] = o;
  }
  return t;
}
function Py(e) {
  var t = {};
  e.skip("uShort"), e.parseULong() > 1 && console.warn("Only the first kern subtable is supported."), e.skip("uLong");
  var r = e.parseUShort() & 255;
  if (e.skip("uShort"), r === 0) {
    var n = e.parseUShort();
    e.skip("uShort", 3);
    for (var a = 0; a < n; a += 1) {
      var i = e.parseUShort(), s = e.parseUShort(), o = e.parseShort();
      t[i + "," + s] = o;
    }
  }
  return t;
}
function Uy(e, t) {
  var r = new we.Parser(e, t), n = r.parseUShort();
  if (n === 0) return Fy(r);
  if (n === 1) return Py(r);
  throw new Error("Unsupported kern table version (" + n + ").");
}
var By = { parse: Uy };
function My(e, t, r, n) {
  for (var a = new we.Parser(e, t), i = n ? a.parseUShort : a.parseULong, s = [], o = 0; o < r + 1; o += 1) {
    var l = i.call(a);
    n && (l *= 2), s.push(l);
  }
  return s;
}
var Gy = { parse: My };
function Hy(e, t) {
  ti().readFile(e, function(r, n) {
    if (r) return t(r.message);
    t(null, Bl(n));
  });
}
function Wy(e, t) {
  var r = new XMLHttpRequest();
  r.open("get", e, !0), r.responseType = "arraybuffer", r.onload = function() {
    return r.response ? t(null, r.response) : t("Font could not be loaded: " + r.statusText);
  }, r.onerror = function() {
    t("Font could not be loaded");
  }, r.send();
}
function Cs(e, t) {
  for (var r = [], n = 12, a = 0; a < t; a += 1) {
    var i = we.getTag(e, n), s = we.getULong(e, n + 4), o = we.getULong(e, n + 8), l = we.getULong(e, n + 12);
    r.push({
      tag: i,
      checksum: s,
      offset: o,
      length: l,
      compression: !1
    }), n += 16;
  }
  return r;
}
function zy(e, t) {
  for (var r = [], n = 44, a = 0; a < t; a += 1) {
    var i = we.getTag(e, n), s = we.getULong(e, n + 4), o = we.getULong(e, n + 8), l = we.getULong(e, n + 12), u = void 0;
    o < l ? u = "WOFF" : u = !1, r.push({
      tag: i,
      offset: s,
      compression: u,
      compressedLength: o,
      length: l
    }), n += 20;
  }
  return r;
}
function De(e, t) {
  if (t.compression === "WOFF") {
    var r = new Uint8Array(e.buffer, t.offset + 2, t.compressedLength - 2), n = new Uint8Array(t.length);
    if (Dm(r, n), n.byteLength !== t.length) throw new Error("Decompression error: " + t.tag + " decompressed length doesn't match recorded length");
    return {
      data: new DataView(n.buffer, 0),
      offset: 0
    };
  } else return {
    data: e,
    offset: t.offset
  };
}
function pi(e, t) {
  t = t ?? {};
  var r, n, a = new Re({ empty: !0 }), i = new DataView(e, 0), s, o = [], l = we.getTag(i, 0);
  if (l === "\0\0\0" || l === "true" || l === "typ1")
    a.outlinesFormat = "truetype", s = we.getUShort(i, 4), o = Cs(i, s);
  else if (l === "OTTO")
    a.outlinesFormat = "cff", s = we.getUShort(i, 4), o = Cs(i, s);
  else if (l === "wOFF") {
    var u = we.getTag(i, 4);
    if (u === "\0\0\0") a.outlinesFormat = "truetype";
    else if (u === "OTTO") a.outlinesFormat = "cff";
    else throw new Error("Unsupported OpenType flavor " + l);
    s = we.getUShort(i, 12), o = zy(i, s);
  } else throw new Error("Unsupported OpenType signature " + l);
  for (var h, m, d, p, v, y, w, S, T, C, I, b, g = 0; g < s; g += 1) {
    var R = o[g], D = void 0;
    switch (R.tag) {
      case "cmap":
        D = De(i, R), a.tables.cmap = fl.parse(D.data, D.offset), a.encoding = new dl(a.tables.cmap);
        break;
      case "cvt ":
        D = De(i, R), b = new we.Parser(D.data, D.offset), a.tables.cvt = b.parseShortList(R.length / 2);
        break;
      case "fvar":
        m = R;
        break;
      case "fpgm":
        D = De(i, R), b = new we.Parser(D.data, D.offset), a.tables.fpgm = b.parseByteList(R.length);
        break;
      case "head":
        D = De(i, R), a.tables.head = Tl.parse(D.data, D.offset), a.unitsPerEm = a.tables.head.unitsPerEm, r = a.tables.head.indexToLocFormat;
        break;
      case "hhea":
        D = De(i, R), a.tables.hhea = _l.parse(D.data, D.offset), a.ascender = a.tables.hhea.ascender, a.descender = a.tables.hhea.descender, a.numberOfHMetrics = a.tables.hhea.numberOfHMetrics;
        break;
      case "hmtx":
        w = R;
        break;
      case "ltag":
        D = De(i, R), n = Al.parse(D.data, D.offset);
        break;
      case "maxp":
        D = De(i, R), a.tables.maxp = Rl.parse(D.data, D.offset), a.numGlyphs = a.tables.maxp.numGlyphs;
        break;
      case "name":
        C = R;
        break;
      case "OS/2":
        D = De(i, R), a.tables.os2 = Oa.parse(D.data, D.offset);
        break;
      case "post":
        D = De(i, R), a.tables.post = Dl.parse(D.data, D.offset), a.glyphNames = new si(a.tables.post);
        break;
      case "prep":
        D = De(i, R), b = new we.Parser(D.data, D.offset), a.tables.prep = b.parseByteList(R.length);
        break;
      case "glyf":
        d = R;
        break;
      case "loca":
        T = R;
        break;
      case "CFF ":
        h = R;
        break;
      case "kern":
        S = R;
        break;
      case "GDEF":
        p = R;
        break;
      case "GPOS":
        v = R;
        break;
      case "GSUB":
        y = R;
        break;
      case "meta":
        I = R;
        break;
    }
  }
  var k = De(i, C);
  if (a.tables.name = Ll.parse(k.data, k.offset, n), a.names = a.tables.name, d && T) {
    var j = r === 0, Q = De(i, T), L = Gy.parse(Q.data, Q.offset, a.numGlyphs, j), W = De(i, d);
    a.glyphs = Wl.parse(W.data, W.offset, L, a, t);
  } else if (h) {
    var A = De(i, h);
    El.parse(A.data, A.offset, a, t);
  } else throw new Error("Font doesn't contain TrueType or CFF outlines.");
  var z = De(i, w);
  if (kl.parse(a, z.data, z.offset, a.numberOfHMetrics, a.numGlyphs, a.glyphs, t), tv(a, t), S) {
    var Z = De(i, S);
    a.kerningPairs = By.parse(Z.data, Z.offset);
  } else a.kerningPairs = {};
  if (p) {
    var q = De(i, p);
    a.tables.gdef = Oy.parse(q.data, q.offset);
  }
  if (v) {
    var ie = De(i, v);
    a.tables.gpos = Dy.parse(ie.data, ie.offset), a.position.init();
  }
  if (y) {
    var X = De(i, y);
    a.tables.gsub = Fl.parse(X.data, X.offset);
  }
  if (m) {
    var ee = De(i, m);
    a.tables.fvar = Ey.parse(ee.data, ee.offset, a.names);
  }
  if (I) {
    var V = De(i, I);
    a.tables.meta = Pl.parse(V.data, V.offset), a.metas = a.tables.meta;
  }
  return a;
}
function jy(e, t, r) {
  r = r ?? {};
  var n = typeof window > "u" && !r.isUrl ? Hy : Wy;
  return new Promise(function(a, i) {
    n(e, function(s, o) {
      if (s) {
        if (t) return t(s);
        i(s);
      }
      var l;
      try {
        l = pi(o, r);
      } catch (u) {
        if (t) return t(u, null);
        i(u);
      }
      if (t) return t(null, l);
      a(l);
    });
  });
}
function Vy(e, t) {
  return pi(Bl(ti().readFileSync(e)), t);
}
var qy = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  Font: Re,
  Glyph: Ve,
  Path: Fe,
  BoundingBox: St,
  _parse: we,
  parse: pi,
  load: jy,
  loadSync: Vy
}), un = "http://www.w3.org/2000/svg", Ky = /* @__PURE__ */ new Set([
  "line",
  "circle",
  "ellipse",
  "polygon",
  "polyline",
  "rect",
  "path"
]), $y = ".node-dot, .network-auxiliary-dot", Xy = /[\u266D-\u266F]/u, ma = null;
function Yy(e, t) {
  for (const r of document.styleSheets) {
    let n;
    try {
      n = r.cssRules;
    } catch {
      continue;
    }
    for (const a of n ?? []) {
      if (a.type !== CSSRule.FONT_FACE_RULE || a.style.getPropertyValue("font-family").replace(/["']/g, "").trim() !== e) continue;
      const i = a.style.getPropertyValue("src").match(/url\(["']?([^"')]+)["']?\)/)?.[1];
      if (i) return new URL(i, r.href ?? document.baseURI).href;
    }
  }
  return new URL(t, document.baseURI).href;
}
async function Os(e, t) {
  const r = await fetch(Yy(e, t));
  if (!r.ok) throw new Error(`Police ${e} indisponible (${r.status}).`);
  return qy.parse(await r.arrayBuffer());
}
function Zy() {
  return ma ??= Promise.all([Os("HEJI2Text", "/assets/HEJI2Text.otf"), Os("Inter Light", "/assets/Inter-Light.ttf")]).then(([e, t]) => ({
    heji: e,
    inter: t
  })).catch((e) => {
    throw ma = null, e;
  }), ma;
}
var Ae = (e) => (Math.round(e * 100) / 100).toString();
function pr(e) {
  const t = String(e ?? "").match(/rgba?\(([^)]+)\)/);
  if (!t) return null;
  const r = t[1].split(/[\s,/]+/).filter(Boolean).map(Number), [n, a, i] = r, s = r.length > 3 ? r[3] : 1;
  return ![
    n,
    a,
    i,
    s
  ].every(Number.isFinite) || s <= 0 ? null : {
    hex: `#${[
      n,
      a,
      i
    ].map((o) => Math.round(o).toString(16).padStart(2, "0")).join("")}`,
    alpha: s
  };
}
function Is(e, t) {
  for (let r = e; r && r !== t.parentNode; r = r.parentElement) {
    if (r.hidden) return !1;
    const n = getComputedStyle(r);
    if (n.display === "none" || n.visibility === "hidden" || n.visibility === "collapse" || r.classList?.contains("visually-hidden")) return !1;
  }
  return !0;
}
function Jy(e, t) {
  let r = 1;
  for (let n = e; n && n !== t.parentNode; n = n.parentElement) {
    const a = Number(getComputedStyle(n).opacity);
    Number.isFinite(a) && (r *= a);
  }
  return r;
}
function Qy(e, t, { fill: r = !0, scale: n = 1 } = {}) {
  const a = [], i = r ? pr(e.fill) : null;
  if (i) {
    a.push(`fill="${i.hex}"`);
    const l = i.alpha * Number(e.fillOpacity || 1);
    l < 1 && a.push(`fill-opacity="${Ae(l)}"`);
  } else a.push('fill="none"');
  const s = pr(e.stroke), o = parseFloat(e.strokeWidth) || 0;
  if (s && o > 0) {
    const l = o * n;
    a.push(`stroke="${s.hex}"`, `stroke-width="${Ae(l)}"`);
    const u = s.alpha * Number(e.strokeOpacity || 1);
    if (u < 1 && a.push(`stroke-opacity="${Ae(u)}"`), e.strokeLinecap && e.strokeLinecap !== "butt" && a.push(`stroke-linecap="${e.strokeLinecap}"`), e.strokeLinejoin && e.strokeLinejoin !== "miter" && a.push(`stroke-linejoin="${e.strokeLinejoin}"`), e.strokeDasharray && e.strokeDasharray !== "none") {
      const h = e.strokeDasharray.split(/[\s,]+/).map(parseFloat).filter(Number.isFinite).map((m) => Ae(m * n));
      h.length && a.push(`stroke-dasharray="${h.join(" ")}"`);
    }
  }
  return t < 0.999 && a.push(`opacity="${Ae(t)}"`), {
    attributes: a.join(" "),
    visible: !!(i || s && o > 0)
  };
}
function e1(e, t, r, n) {
  const a = e.getScreenCTM();
  if (!a) return "";
  const i = getComputedStyle(e), s = Math.hypot(a.a, a.b), o = e.ownerSVGElement, l = o?.clientWidth || o?.width?.baseVal?.value || 0, u = o && l ? o.getBoundingClientRect().width / l : 1, h = i.vectorEffect === "non-scaling-stroke", m = (y, w) => {
    const S = new DOMPoint(y, w).matrixTransform(a), T = {
      x: S.x - t.x,
      y: S.y - t.y
    };
    return n(T.x, T.y), T;
  }, d = (y) => Number(e.getAttribute(y)) || 0, p = e.tagName.toLowerCase(), v = Qy(i, r, {
    fill: p !== "line" && p !== "polyline",
    scale: h ? Number.isFinite(u) && u > 0 ? u : 1 : s
  });
  if (!v.visible) return "";
  if (p === "line") {
    const y = m(d("x1"), d("y1")), w = m(d("x2"), d("y2"));
    return `<line x1="${Ae(y.x)}" y1="${Ae(y.y)}" x2="${Ae(w.x)}" y2="${Ae(w.y)}" ${v.attributes}/>`;
  }
  if (p === "circle" || p === "ellipse") {
    const y = m(d("cx"), d("cy")), w = d(p === "circle" ? "r" : "rx") * s, S = d(p === "circle" ? "r" : "ry") * s;
    return n(y.x - w, y.y - S), n(y.x + w, y.y + S), `<ellipse cx="${Ae(y.x)}" cy="${Ae(y.y)}" rx="${Ae(w)}" ry="${Ae(S)}" ${v.attributes}/>`;
  }
  if (p === "polygon" || p === "polyline") return `<${p} points="${[...e.points].map((y) => m(y.x, y.y)).map((y) => `${Ae(y.x)},${Ae(y.y)}`).join(" ")}" ${v.attributes}/>`;
  if (p === "rect") {
    const y = d("x"), w = d("y");
    return `<polygon points="${[
      m(y, w),
      m(y + d("width"), w),
      m(y + d("width"), w + d("height")),
      m(y, w + d("height"))
    ].map((S) => `${Ae(S.x)},${Ae(S.y)}`).join(" ")}" ${v.attributes}/>`;
  }
  return p === "path" ? `<path d="${e.getAttribute("d") ?? ""}" transform="matrix(${[
    a.a,
    a.b,
    a.c,
    a.d,
    a.e - t.x,
    a.f - t.y
  ].map(Ae).join(" ")})" ${v.attributes}/>` : "";
}
function t1(e, t, r, n) {
  const a = e.getBoundingClientRect();
  if (!a.width || !a.height) return "";
  const i = getComputedStyle(e), s = pr(i.backgroundColor), o = pr(i.borderTopColor), l = e.offsetWidth ? a.width / e.offsetWidth : 1, u = (parseFloat(i.borderTopWidth) || 0) * l;
  if (!s && !(o && u > 0)) return "";
  const h = a.left + a.width / 2 - t.x, m = a.top + a.height / 2 - t.y;
  n(h - a.width / 2, m - a.height / 2), n(h + a.width / 2, m + a.height / 2);
  const d = [];
  d.push(s ? `fill="${s.hex}"${s.alpha < 1 ? ` fill-opacity="${Ae(s.alpha)}"` : ""}` : 'fill="none"'), o && u > 0 && d.push(`stroke="${o.hex}" stroke-width="${Ae(u)}"${o.alpha < 1 ? ` stroke-opacity="${Ae(o.alpha)}"` : ""}`), r < 0.999 && d.push(`opacity="${Ae(r)}"`);
  const p = Math.max(0, Math.min(a.width, a.height) / 2 - u / 2);
  return `<circle cx="${Ae(h)}" cy="${Ae(m)}" r="${Ae(p)}" ${d.join(" ")}/>`;
}
function r1(e) {
  const t = e.map((n) => {
    const a = document.createElement("span");
    return a.style.cssText = "display:inline-block;width:0;height:0;padding:0;margin:0;border:0;vertical-align:baseline;", n.parentNode.insertBefore(a, n.nextSibling), a;
  }), r = t.map((n) => n.getBoundingClientRect().bottom);
  return t.forEach((n) => n.remove()), r;
}
function n1(e, t, r) {
  const n = /HEJI/i.test(t) ? [r.heji, r.inter] : [r.inter, r.heji];
  return Xy.test(e) ? null : n.find((a) => a.charToGlyph(e)?.index > 0) ?? null;
}
function a1(e, t, r, n, a, i) {
  const s = e.data;
  if (!s.trim()) return "";
  const o = e.parentElement, l = getComputedStyle(o), u = pr(l.color);
  if (!u) return "";
  const h = o.getBoundingClientRect(), m = o.offsetWidth ? h.width / o.offsetWidth : o.getBoundingClientRect().height / (o.offsetHeight || h.height || 1), d = (parseFloat(l.fontSize) || 16) * (Number.isFinite(m) && m > 0 ? m : 1), p = t - r.y, v = pr(l.webkitTextStrokeColor), y = (parseFloat(l.webkitTextStrokeWidth) || 0) * (m || 1), w = u.alpha * n, S = document.createRange(), T = [], C = [], I = [];
  let b = 0;
  for (const R of s) {
    const D = R.length;
    if (R.trim()) {
      S.setStart(e, b), S.setEnd(e, b + D);
      const k = [...S.getClientRects()].find((L) => L.width || L.height) ?? S.getBoundingClientRect(), j = k.left - r.x;
      i(k.left - r.x, k.top - r.y), i(k.right - r.x, k.bottom - r.y);
      const Q = n1(R, l.fontFamily, a);
      if (Q) {
        const L = Q.getPath(R, j, p, d).toPathData(2);
        L && (T.push(L), v && y > 0 && C.push(L));
      } else I.push(`<text x="${Ae(j)}" y="${Ae(p)}" font-family="Arial Unicode MS, Segoe UI Symbol, sans-serif" font-size="${Ae(d)}" fill="${u.hex}"${w < 1 ? ` fill-opacity="${Ae(w)}"` : ""}>${R}</text>`);
    }
    b += D;
  }
  const g = [];
  return C.length && g.push(`<path d="${C.join("")}" fill="none" stroke="${v.hex}" stroke-width="${Ae(y)}" stroke-linejoin="round"${n < 0.999 ? ` opacity="${Ae(n)}"` : ""}/>`), T.length && g.push(`<path d="${T.join("")}" fill="${u.hex}"${w < 1 ? ` fill-opacity="${Ae(w)}"` : ""}/>`), g.join("") + I.join("");
}
async function i1(e, { padding: t = 12, background: r = null, title: n = "" } = {}) {
  if (!(e instanceof Element)) throw new Error("Graphique introuvable.");
  await document.fonts?.ready;
  const a = await Zy(), i = e.getBoundingClientRect(), s = {
    x: i.left,
    y: i.top
  }, o = {
    left: 1 / 0,
    top: 1 / 0,
    right: -1 / 0,
    bottom: -1 / 0
  }, l = (g, R) => {
    !Number.isFinite(g) || !Number.isFinite(R) || (o.left = Math.min(o.left, g), o.top = Math.min(o.top, R), o.right = Math.max(o.right, g), o.bottom = Math.max(o.bottom, R));
  }, u = [], h = [], m = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), d = /* @__PURE__ */ new Map(), p = (g) => (d.has(g) || d.set(g, Jy(g, e)), d.get(g)), v = [];
  for (let g = m.currentNode; g; g = m.nextNode()) {
    if (g.nodeType === Node.TEXT_NODE) {
      if (!g.parentElement || g.parentElement.namespaceURI === un) continue;
      g.data.trim() && v.push(g);
      continue;
    }
    const R = g, D = R.namespaceURI === un && Ky.has(R.tagName.toLowerCase()), k = R.namespaceURI !== un && R.matches($y);
    if (!D && !k || !Is(R, e)) continue;
    const j = p(R);
    if (j <= 1e-3) continue;
    const Q = D ? e1(R, s, j, l) : t1(R, s, j, l);
    Q && u.push(Q);
  }
  const y = v.filter((g) => g.parentElement && Is(g.parentElement, e) && p(g.parentElement) > 1e-3), w = r1(y);
  if (y.forEach((g, R) => {
    const D = a1(g, w[R], s, p(g.parentElement), a, l);
    D && h.push(D);
  }), !Number.isFinite(o.left)) throw new Error("Le graphique est vide.");
  const S = Math.floor(o.left - t), T = Math.floor(o.top - t), C = Math.ceil(o.right + t) - S, I = Math.ceil(o.bottom + t) - T, b = r ? `<rect x="${S}" y="${T}" width="${C}" height="${I}" fill="${r}"/>` : "";
  return {
    svg: `<svg xmlns="${un}" width="${C}" height="${I}" viewBox="${S} ${T} ${C} ${I}">${n ? `<title>${n.replace(/[<&>]/g, (g) => ({
      "<": "&lt;",
      "&": "&amp;",
      ">": "&gt;"
    })[g])}</title>` : ""}${b}${u.join("")}${h.join("")}</svg>`,
    width: C,
    height: I
  };
}
async function s1(e, t, r, n = 2) {
  const a = URL.createObjectURL(new Blob([e], { type: "image/svg+xml" }));
  try {
    const i = new Image();
    i.decoding = "sync", await new Promise((u, h) => {
      i.onload = u, i.onerror = () => h(/* @__PURE__ */ new Error("Image du graphique illisible.")), i.src = a;
    });
    const s = document.createElement("canvas");
    s.width = Math.max(1, Math.round(t * n)), s.height = Math.max(1, Math.round(r * n));
    const o = s.getContext("2d", { alpha: !1 });
    o.fillStyle = "#ffffff", o.fillRect(0, 0, s.width, s.height), o.drawImage(i, 0, 0, s.width, s.height);
    const l = await new Promise((u) => s.toBlob(u, "image/png"));
    return new Uint8Array(await l.arrayBuffer());
  } finally {
    URL.revokeObjectURL(a);
  }
}
var Mt = Object.freeze({
  red: "C42C2C",
  blue: "5060F8",
  orange: "DC8938",
  magenta: "992899",
  green: "2F9C2F",
  olive: "A7A728",
  teal: "288383"
}), at = (e, t) => `<a:${e}><a:srgbClr val="${t}"/></a:${e}>`, o1 = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Traité">
  <a:themeElements>
    <a:clrScheme name="Traité">
      <a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>
      <a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>
      ${at("dk2", Mt.red)}
      ${at("lt2", "E7E6E6")}
      ${at("accent1", Mt.blue)}
      ${at("accent2", Mt.orange)}
      ${at("accent3", Mt.magenta)}
      ${at("accent4", Mt.green)}
      ${at("accent5", Mt.olive)}
      ${at("accent6", Mt.teal)}
      ${at("hlink", "0563C1")}
      ${at("folHlink", "954F72")}
    </a:clrScheme>
    <a:fontScheme name="Traité">
      <a:majorFont><a:latin typeface="Calibri Light"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="Traité">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="6350"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
        <a:ln w="12700"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
        <a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:prstDash val="solid"/></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>`;
function l1(e) {
  e.Document.Relationships.addRelationship("TraiteTheme", "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
  const t = new oe("Override");
  return t.addChildElement(new xe({
    PartName: "/word/theme/theme1.xml",
    ContentType: "application/vnd.openxmlformats-officedocument.theme+xml"
  })), e.ContentTypes.addChildElement(t), [{
    path: "word/theme/theme1.xml",
    data: o1
  }];
}
var di = "HEJI2Text", lt = "Roboto Slab", Pr = "Roboto Slab Light", xt = "Inter Light", Ns = "Calibri Light", u1 = "Arial Unicode MS", c1 = {
  5: "C42C2C",
  7: "5060F8",
  11: "DC8938",
  13: "992899"
}, Zl = 12240, Jl = 15840, Na = 1134, La = 1440, Ql = Zl - Na * 2, Hn = Jl - La * 2, eu = Math.round(Ql * 96 / 1440), mn = Math.round(Hn * 96 / 1440), tu = Math.round(15.5 / 2.54 * 96), h1 = 8842, Wn = Ql - 120, f1 = Wn / h1, p1 = Wn / 812, d1 = [
  3,
  5,
  6,
  8,
  9,
  11,
  12,
  13,
  15,
  16,
  18,
  19
], sr, m1 = [
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "p",
  ".summary-empty",
  ".summary-network-figure",
  ".summary-analysis-wrap",
  ".summary-synthesis-wrap"
].join(", "), Wt = 28, ke = {
  style: vr.SINGLE,
  size: 4,
  color: "000000"
}, v1 = {
  style: vr.DASHED,
  size: 6,
  color: "000000"
}, wt = {
  style: vr.NONE,
  size: 0,
  color: "auto"
}, Da = {
  top: ke,
  bottom: ke,
  left: ke,
  right: ke,
  insideHorizontal: ke,
  insideVertical: ke
};
function g1() {
  return new Promise((e) => requestAnimationFrame(() => requestAnimationFrame(e)));
}
function Ur(e) {
  return String(e ?? "").replace(/\s+/g, " ");
}
function kn(e) {
  return Ur(e).trim().replaceAll("♭", "b").replaceAll("♯", "#");
}
function mi(e) {
  return sr ||= document.createElement("canvas").getContext("2d"), sr.font = `300 10pt "${xt}"`, sr.measureText(kn(e)).width * 15;
}
function ru(e, t) {
  const r = e.reduce((i, s) => i + s, 0) || 1;
  let n = 0, a = 0;
  return e.map((i, s) => {
    n += i;
    const o = s === e.length - 1 ? t : Math.round(n * t / r), l = o - a;
    return a = o, l;
  });
}
function y1(e) {
  const t = String(e ?? "").trim();
  if (/^#[0-9a-f]{6}$/i.test(t)) return t.slice(1).toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(t)) return t.slice(1).split("").map((n) => n.repeat(2)).join("").toUpperCase();
  const r = t.match(/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/i);
  if (r)
    return r.slice(1, 4).map((n) => Number(n).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function w1(e, t = {}) {
  const r = { ...t }, n = y1(e.style?.color);
  return n && (r.color = n), e.matches("strong, b") && (r.bold = !0), e.classList.contains("is-characteristic") && (r.bold = !0), e.matches("em, i, .summary-empty") && (r.italics = !0), e.matches("sup") && (r.superScript = !0), e.matches("sub") && (r.subScript = !0), e.classList.contains("degree-accidental") ? (r.font = u1, r.size = 20, r.noProof = !0) : e.classList.contains("degree-text") && (r.font = xt, r.size = 20, r.noProof = !0), e.classList.contains("mode-chord-suffix") && (r.superScript = !0, r.font = xt, r.size = 20, r.noProof = !0), e.classList.contains("heji-accidental") ? (r.style = "SummaryHejiAccidental", r.font = di, r.size = 28, r.bold = !1, r.noProof = !0) : e.classList.contains("heji-note") ? (r.size = 28, r.bold = !1, r.noProof = !0) : e.classList.contains("cents-label") && (r.size = 28, r.noProof = !0, r.subScript = !0), e.classList.contains("discordant-proportion") && (r.color = "FF0000"), r;
}
function vi(e, t = {}) {
  if (e.nodeType === Node.TEXT_NODE) {
    const n = e.parentElement?.closest?.(".mode-chord-name") ? kn(e.textContent) : Ur(e.textContent);
    return n ? [new Ye({
      ...t,
      text: n
    })] : [];
  }
  if (!(e instanceof Element) || e.hidden || e.classList.contains("visually-hidden")) return [];
  if (e.tagName === "BR") return [new Ye({
    break: 1,
    text: ""
  })];
  const r = w1(e, t);
  if (e.classList.contains("mode-chord-suffix")) return [new Ye({
    ...r,
    text: kn(e.textContent)
  })];
  if (e.classList.contains("heji-accidental")) {
    const n = Ur(e.textContent);
    return n ? [new Ye({
      ...r,
      text: n
    })] : [];
  }
  return [...e.childNodes].flatMap((n, a) => [...a > 0 && n instanceof Element && n.classList.contains("mode-chord-name-line") ? [new Ye({
    break: 1,
    text: ""
  })] : [], ...vi(n, r)]);
}
function b1(e, t) {
  const r = Ur(e).trim().replace(/#(?=\d)/g, "♯").replace(/b(?=\d)/g, "♭").replace(/^m\(maj(7|9)\)$/, "mmaj$1"), n = r.match(/^(add)([♭♯]\d+)$/) || r.match(/^((?:sm|m))(add[♭♯]?\d+)$/) || r.match(/^((?:sm|m))(6)$/) || r.match(/^((?:sm|m))(maj\d+)$/) || r.match(/^((?:sm|m|maj\d+|m\d+|sm\d+|7|9|Fr|Gr|Fr\/Ger))([♭♯]\d+|\+6|no\d+)$/), a = (o, l = !1) => new Ye({
    ...t,
    font: xt,
    ...l ? {
      size: 20,
      superScript: !0
    } : {},
    noProof: !0,
    text: kn(o)
  });
  if (!n) return [a(r)];
  const [, i, s] = n;
  return [a(i), a(s, !0)];
}
function nu(e, t = {}) {
  const r = vi(e, t.run ?? {});
  return new $e({
    children: r.length ? r : [new Ye("")],
    alignment: t.alignment ?? Be.LEFT,
    keepNext: t.keepNext ?? !1,
    keepLines: !0,
    style: t.style,
    spacing: t.spacing === null ? void 0 : t.spacing ?? {
      after: 80,
      line: 260,
      lineRule: "auto"
    }
  });
}
function x1(e, { explicitPageBreakBefore: t = !1 } = {}) {
  const r = Number(e.tagName.slice(1)), n = [
    Zt.TITLE,
    Zt.HEADING_1,
    Zt.HEADING_2,
    Zt.HEADING_3,
    Zt.HEADING_4,
    Zt.HEADING_5
  ][Math.max(0, Math.min(5, r - 1))], a = [
    36,
    32,
    28,
    24,
    20,
    20
  ], i = [
    Pr,
    Pr,
    lt,
    lt,
    lt,
    lt
  ], s = [
    {
      before: 0,
      after: 160
    },
    {
      before: 240,
      after: 140
    },
    {
      before: 200,
      after: 120
    },
    {
      before: 60,
      after: 60
    },
    {
      before: 160,
      after: 60
    },
    {
      before: 160,
      after: 60
    }
  ], o = Math.max(0, Math.min(5, r - 1)), l = {
    bold: !1,
    color: "000000",
    font: i[o],
    italics: !1,
    noProof: !0,
    size: a[o]
  }, u = r === 1 ? Ur(e.textContent).split(/(\d+)/).filter(Boolean).map((h) => new Ye({
    ...l,
    color: c1[h] ?? l.color,
    text: h
  })) : vi(e, l);
  return new $e({
    heading: n,
    children: t ? [new _f(), ...u] : u,
    keepNext: !0,
    keepLines: !0,
    spacing: s[o]
  });
}
function zn(e, { alignment: t = Be.CENTER, columnSpan: r = 1, borderless: n = !1, borders: a, margins: i, run: s, keepNext: o = !1 } = {}) {
  const l = {
    font: xt,
    size: 20,
    noProof: !0,
    ...s
  };
  return new Ya({
    children: [e.matches("th:first-child") && e.closest(".summary-chord-matrix") ? new $e({
      children: b1(e.textContent, l),
      alignment: t,
      keepNext: o,
      keepLines: !0,
      style: "SummaryTableCell",
      spacing: {
        before: 0,
        after: 0,
        line: 240,
        lineRule: "auto"
      }
    }) : nu(e, {
      alignment: t,
      keepNext: o,
      style: "SummaryTableCell",
      run: l,
      spacing: {
        before: 0,
        after: 0,
        line: 240,
        lineRule: "auto"
      }
    })],
    columnSpan: r,
    verticalAlign: Fo.CENTER,
    borders: n ? {
      top: wt,
      bottom: wt,
      left: wt,
      right: wt
    } : a,
    margins: i
  });
}
var au = 800, iu = 550, An = 242, vn = 56, su = 1.06;
function ou(e, t = su) {
  return Math.round(t * e.reduce((r, n) => {
    const a = (i) => {
      const s = i.querySelectorAll(":scope > .heji-pitch, :scope > .heji-with-cents").length;
      return s ? s * iu : Math.max(1, i.querySelectorAll(":scope > br").length + 1) * An;
    };
    return r + vn + Math.max(An, ...[...n.cells].map(a));
  }, 0));
}
function S1(e, t = 0) {
  const r = [...e.querySelectorAll(":scope > colgroup > col")], n = e.classList.contains("summary-chord-matrix") ? 84 : e.classList.contains("summary-tetrachord-synthesis") ? 124 : 56, a = r.length ? r.map((m, d) => d === 0 ? n : 56) : Array.from({ length: Math.max(1, e.rows[0]?.cells.length ?? 1) }, () => 1), i = a.reduce((m, d) => m + d, 0), s = Math.min(Wn, Math.round(i * p1)), o = ru(a, s), l = e.classList.contains("summary-fixed-degree-table"), u = [...e.rows], h = ou(u) + t <= Hn - au;
  return new jo({
    rows: u.map((m, d) => new Za({
      children: [...m.cells].map((p, v, y) => {
        const w = l ? {
          top: ke,
          bottom: ke,
          left: v === 0 || p.classList.contains("is-family-start") ? ke : wt,
          right: v === y.length - 1 || p.classList.contains("is-family-end") ? ke : wt,
          ...v === 0 ? { start: ke } : {},
          ...v === y.length - 1 ? { end: ke } : {}
        } : {
          ...v === 0 ? {
            left: ke,
            start: ke
          } : {},
          ...v === y.length - 1 ? {
            right: ke,
            end: ke
          } : {}
        };
        return zn(p, {
          alignment: Be.CENTER,
          columnSpan: Math.max(1, Number(p.colSpan) || 1),
          borders: w,
          keepNext: h ? d < u.length - 1 : d === 0 || m.parentElement?.tagName === "THEAD"
        });
      }),
      cantSplit: !0,
      tableHeader: m.parentElement?.tagName === "THEAD"
    })),
    width: {
      size: s,
      type: Kt.DXA
    },
    columnWidths: o,
    layout: Ho.FIXED,
    margins: {
      top: 40,
      right: 40,
      bottom: 40,
      left: 40
    },
    borders: l ? {
      ...Da,
      insideVertical: wt
    } : Da,
    alignment: Be.LEFT,
    indent: {
      size: 0,
      type: Kt.DXA
    }
  });
}
function Fa(e) {
  const t = (e.style.gridColumn || `${e.style.gridColumnStart} / ${e.style.gridColumnEnd}`).match(/(\d+)\s*\/\s*(\d+)/);
  if (!t) return null;
  const r = Number(t[1]), n = Number(t[2]);
  return Number.isInteger(r) && Number.isInteger(n) && n > r ? {
    start: r,
    end: n
  } : null;
}
function Rn(e = 1, t = !1, r = !1, n) {
  return zn(document.createElement("span"), {
    columnSpan: e,
    borderless: t,
    borders: n,
    keepNext: r,
    margins: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
function Ls(e, t, r) {
  const n = r.reduce((i, s) => i + s, 0) || 1, a = [];
  return r.slice(0, -1).reduce((i, s, o) => {
    const l = i + s;
    return a.push({
      column: o + 1,
      percentage: l * 100 / n
    }), l;
  }, 0), new Set([...e.querySelectorAll(t)].map((i) => {
    const s = Number.parseFloat(i.style.left);
    return !Number.isFinite(s) || !a.length ? null : a.reduce((o, l) => Math.abs(l.percentage - s) < Math.abs(o.percentage - s) ? l : o).column;
  }).filter(Number.isInteger));
}
function Ds(e, { top: t = !1, bottom: r = !1, left: n = !1, right: a = !1 } = {}, i, s) {
  const o = {};
  return t && (o.top = ke), r && (o.bottom = ke), n && (o.left = ke, o.start = ke), a ? (o.right = ke, o.end = ke) : s.has(e) ? o.right = v1 : i.has(e) && (o.right = ke), Object.keys(o).length ? o : void 0;
}
function E1(e, t, { columnLines: r, blankBoundaries: n = /* @__PURE__ */ new Set(), keepNext: a = !1, tableHeader: i = !1, top: s = !1, bottom: o = !1, solidBoundaries: l = /* @__PURE__ */ new Set(), dashedBoundaries: u = /* @__PURE__ */ new Set() } = {}) {
  const h = [...e.children].filter((y) => !y.matches(".visually-hidden, .mode-family-boundary, .mode-tetrachord-start")).map((y) => {
    const w = Fa(y);
    return {
      element: y,
      range: w && r ? {
        start: r[w.start],
        end: r[w.end]
      } : w
    };
  }).filter(({ range: y }) => y).sort((y, w) => y.range.start - w.range.start), m = [], d = [.../* @__PURE__ */ new Set([
    ...n,
    ...l,
    ...u
  ])].filter((y) => y > 0 && y < t).sort((y, w) => y - w), p = (y, w) => {
    if (w < y) return;
    let S = y;
    for (const T of [...d.filter((C) => C >= y && C < w), w])
      m.push(Rn(T - S + 1, !1, a, Ds(T, {
        top: s,
        bottom: o,
        left: S === 1,
        right: T === t
      }, l, u))), S = T + 1;
  };
  let v = 1;
  return h.forEach(({ element: y, range: w }) => {
    if (w.start < v) return;
    w.start > v && p(v, w.start - 1);
    const S = Math.min(t + 1, w.end) - w.start;
    m.push(zn(y, {
      borders: Ds(w.start + S - 1, {
        top: s,
        bottom: o,
        left: w.start === 1,
        right: w.start + S - 1 === t
      }, l, u),
      columnSpan: S,
      keepNext: a
    })), v = w.start + S;
  }), v <= t && p(v, t), new Za({
    children: m.length ? m : [Rn(t, !1, a, {
      ...s ? { top: ke } : {},
      ...o ? { bottom: ke } : {},
      left: ke,
      start: ke,
      right: ke,
      end: ke
    })],
    cantSplit: !0,
    tableHeader: i
  });
}
function T1(e, t) {
  const r = Number.parseFloat(e.style.left);
  return Number.isFinite(r) ? Math.max(0, Math.min(t, Math.round(r * t / 100))) : 0;
}
function _1(e) {
  sr ||= document.createElement("canvas").getContext("2d");
  const t = (i, s) => (sr.font = i, sr.measureText(s).width * 15), r = [...e.querySelectorAll(".heji-accidental")].map((i) => i.textContent).join(""), n = [...e.querySelectorAll(".heji-note")].map((i) => i.textContent).join(""), a = [...e.querySelectorAll(".cents-label")].map((i) => i.textContent).join("");
  return !r && !n ? mi(e.textContent) : t('14pt "HEJI2Text"', r) + t(`300 14pt "${xt}"`, n) + t(`300 9.3pt "${xt}"`, a);
}
function k1(e, t, r) {
  const n = t.filter(({ range: s }) => s && s.end <= e.length + 1), a = new Set(n.flatMap(({ range: s }) => Array.from({ length: s.end - s.start }, (o, l) => s.start + l - 1))), i = [...e];
  return n.forEach(({ range: s, contentDxa: o }) => {
    const l = Math.ceil(o * 1.13 + 2 * r), u = i.slice(s.start - 1, s.end - 1).reduce((m, d) => m + d, 0);
    let h = Math.max(0, l - u);
    [{
      donor: s.end - 1,
      receiver: s.end - 2
    }, {
      donor: s.start - 2,
      receiver: s.start - 1
    }].filter(({ donor: m }) => m >= 0 && m < i.length && !a.has(m)).sort((m, d) => i[d.donor] - i[m.donor]).forEach(({ donor: m, receiver: d }) => {
      if (!h) return;
      const p = Math.min(h, Math.max(0, i[m] - 120));
      i[m] -= p, i[d] += p, h -= p;
    });
  }), i;
}
function A1(e, t) {
  const r = e ? [...e.querySelectorAll(":scope > .mode-chord-name")].map((a) => {
    const i = [...a.querySelectorAll(":scope > .mode-chord-name-line")];
    return {
      range: Fa(a),
      contentDxa: Math.max(...(i.length ? i : [a]).map((s) => mi(s.textContent)))
    };
  }) : [], n = t.flatMap((a) => [...a.querySelectorAll(":scope > .mode-heji-cell")]).map((a) => ({
    range: Fa(a),
    contentDxa: _1(a)
  }));
  return [...r, ...n];
}
function R1(e, t, r) {
  const n = t.findIndex((s) => s > e), a = n < 0 ? t.length - 2 : Math.max(0, n - 1), i = t[a + 1] - t[a] || 1;
  return Math.round(r[a] + (e - t[a]) * (r[a + 1] - r[a]) / i);
}
function C1(e, t, r, n, a) {
  const i = ru(e, r), s = k1(i, n, a), o = [0];
  i.forEach((v) => o.push(o.at(-1) + v));
  const l = [0];
  s.forEach((v) => l.push(l.at(-1) + v));
  const u = /* @__PURE__ */ new Map();
  t.forEach((v) => {
    const y = [...v.querySelectorAll(":scope > .proportion-label")].map((w) => ({
      label: w,
      center: Math.max(1, Math.min(r - 1, R1(T1(w, r), o, l))),
      requiredHalfWidth: Math.ceil(mi(w.textContent) * 1.22 / 2) + 12
    })).sort((w, S) => w.center - S.center);
    y.forEach(({ label: w, center: S, requiredHalfWidth: T }, C) => {
      const I = C ? S - y[C - 1].center : 1 / 0, b = C < y.length - 1 ? y[C + 1].center - S : 1 / 0, g = C ? I - y[C - 1].requiredHalfWidth - 12 : 1 / 0, R = C < y.length - 1 ? b - y[C + 1].requiredHalfWidth - 12 : 1 / 0, D = Math.min(520, I * 0.44, b * 0.44), k = Math.max(1, Math.floor(Math.min(Math.max(D, T), g, R, S, r - S)));
      u.set(w, {
        left: S - k,
        right: S + k
      });
    });
  });
  const h = [...l], m = new Map(l.map((v) => [v, v]));
  [...u.values()].flatMap(({ left: v, right: y }) => [v, y]).sort((v, y) => v - y).forEach((v) => {
    if (m.has(v)) return;
    const y = h.reduce((S, T) => Math.abs(T - v) < Math.abs(S - v) ? T : S), w = Math.abs(y - v) <= 45 ? y : v;
    m.set(v, w), w === v && h.push(v);
  });
  const d = [...new Set(h)].sort((v, y) => v - y), p = new Map(d.map((v, y) => [v, y + 1]));
  return {
    columnCount: d.length - 1,
    columnWidths: d.slice(1).map((v, y) => v - d[y]),
    columnLines: [null, ...l.map((v) => p.get(v))],
    labelRanges: new Map([...u].map(([v, { left: y, right: w }]) => [v, {
      start: p.get(m.get(y)),
      end: p.get(m.get(w))
    }]))
  };
}
function O1(e, t, { keepNext: r = !1, top: n = !1, bottom: a = !1 } = {}) {
  const i = [...e.querySelectorAll(":scope > .proportion-label")].map((h) => ({
    label: h,
    range: t.labelRanges.get(h)
  })).filter(({ range: h }) => h).sort((h, m) => h.range.start - m.range.start), s = [], o = (h, m) => ({
    ...n ? { top: ke } : {},
    ...a ? { bottom: ke } : {},
    ...h === 1 ? {
      left: ke,
      start: ke
    } : {},
    ...m === t.columnCount ? {
      right: ke,
      end: ke
    } : {}
  }), l = (h, m) => {
    m < h || s.push(Rn(m - h + 1, !1, r, o(h, m)));
  };
  let u = 1;
  return i.forEach(({ label: h, range: m }) => {
    m.start < u || (l(u, m.start - 1), s.push(zn(h, {
      alignment: Be.CENTER,
      borders: o(m.start, m.end - 1),
      columnSpan: m.end - m.start,
      keepNext: r,
      margins: {
        top: Wt,
        right: 0,
        bottom: Wt,
        left: 0
      }
    })), u = m.end);
  }), l(u, t.columnCount), new Za({
    children: s.length ? s : [Rn(t.columnCount, !1, r, o(1, t.columnCount))],
    cantSplit: !0
  });
}
function lu(e, t = su) {
  return Math.round(t * e.reduce((r, { role: n, row: a }) => {
    if (n === "chord-name") {
      const i = [...a.querySelectorAll(":scope > .mode-chord-name")], s = Math.max(1, ...i.map((o) => o.querySelectorAll(":scope > .mode-chord-name-line").length));
      return r + vn + An * s;
    }
    return n === "heji" ? r + vn + iu : r + vn + An;
  }, 0));
}
function uu(e, t) {
  const r = [];
  [
    [".mode-chord-function-row", "function"],
    [".mode-chord-name-row", "chord-name"],
    [".mode-degree-row", "degree"]
  ].forEach(([i, s]) => {
    if (s === "function" && t.roman === !1 || s === "chord-name" && !t.chords || s === "degree" && t.degrees === !1) return;
    const o = e.querySelector(`:scope > ${i}`);
    o && r.push({
      role: s,
      row: o
    });
  });
  const n = e.querySelector(":scope > .mode-pitch-body"), a = n?.querySelector(":scope > .mode-ratio-row");
  return t.ratios && a && r.push({
    role: "ratio",
    row: a
  }), n?.querySelectorAll(":scope > .summary-heji-rows > .summary-heji-row").forEach((i) => {
    r.push({
      role: "heji",
      row: i
    });
  }), t.intervals && e.querySelectorAll(":scope > .mode-proportions > .proportion-row:not(.is-empty)").forEach((i) => {
    t.thirds === !1 && i.dataset.distance === "2" || r.push({
      role: "proportion",
      row: i
    });
  }), r;
}
function I1(e, t, r = 0) {
  const n = e.style.getPropertyValue("--mode-table-grid").trim().split(/\s+/).map((g) => Number.parseFloat(g)).filter((g) => Number.isFinite(g) && g > 0), a = n.reduce((g, R) => g + R, 0) || 1, i = Math.min(Wn, Math.max(1, Math.round(a * f1))), s = Ls(e, ".mode-family-boundary", n), o = t.tetrachords ? Ls(e, ".mode-tetrachord-start", n) : /* @__PURE__ */ new Set(), l = uu(e, t), u = C1(n.length ? n : [1], l.filter(({ role: g }) => g === "proportion").map(({ row: g }) => g), i, A1(l.find(({ role: g }) => g === "chord-name")?.row, l.filter(({ role: g }) => g === "heji").map(({ row: g }) => g)), Wt), { columnCount: h, columnWidths: m, columnLines: d } = u, p = new Set(d1.map((g) => d[g] - 1).filter((g) => Number.isInteger(g) && g > 0 && g < h)), v = (g) => new Set([...g].map((R) => d[R + 1] - 1)), y = v(s), w = v(o), S = y, T = lu(l) + r <= Hn - au, C = /* @__PURE__ */ new Set([
    "function",
    "chord-name",
    "degree",
    "ratio"
  ]), I = l.findIndex(({ role: g }) => g === "proportion"), b = l.findLastIndex(({ role: g }) => g === "heji");
  return new jo({
    rows: l.map(({ role: g, row: R }, D) => {
      const k = !T && C.has(g), j = T ? D < l.length - 1 : k || g === "heji" && D === b && I >= 0 || g === "proportion" && D < l.length - 1;
      return g === "proportion" ? O1(R, u, {
        keepNext: j,
        top: D === I,
        bottom: D === l.length - 1
      }) : E1(R, h, {
        columnLines: d,
        blankBoundaries: p,
        top: D === 0,
        bottom: g === "chord-name" || g === "degree" || D === l.length - 1,
        dashedBoundaries: g === "ratio" || g === "heji" ? w : /* @__PURE__ */ new Set(),
        keepNext: j,
        solidBoundaries: g === "degree" ? S : g === "function" || g === "chord-name" ? y : /* @__PURE__ */ new Set(),
        tableHeader: k
      });
    }),
    width: {
      size: i,
      type: Kt.DXA
    },
    columnWidths: m,
    layout: Ho.FIXED,
    margins: {
      top: Wt,
      right: Wt,
      bottom: Wt,
      left: Wt
    },
    borders: {
      ...Da,
      insideHorizontal: wt,
      insideVertical: wt
    },
    alignment: Be.LEFT,
    indent: {
      size: 0,
      type: Kt.DXA
    }
  });
}
function N1(e, t) {
  for (const r of document.styleSheets) {
    let n;
    try {
      n = r.cssRules;
    } catch {
      continue;
    }
    for (const a of n ?? []) {
      if (a.type !== CSSRule.FONT_FACE_RULE || a.style.getPropertyValue("font-family").replace(/["']/g, "").trim() !== e) continue;
      const i = a.style.getPropertyValue("src").match(/url\(["']?([^"')]+)["']?\)/)?.[1];
      if (i) return i;
    }
  }
  return new URL(t, document.baseURI).href;
}
async function cn(e, t) {
  const r = await fetch(N1(e, t));
  if (!r.ok) throw new Error(`Police ${e} indisponible (${r.status}).`);
  return {
    name: e,
    data: new Uint8Array(await r.arrayBuffer())
  };
}
async function L1() {
  return Promise.all([
    cn(di, "/assets/HEJI2Text.otf"),
    cn(xt, "/assets/Inter-Light.ttf"),
    cn(lt, "/assets/RobotoSlab-Regular.ttf"),
    cn(Pr, "/assets/RobotoSlab-Light.ttf")
  ]);
}
async function D1(e) {
  const { svg: t, width: r, height: n } = await i1(e, { padding: 12 });
  let a = Math.min(eu, tu), i = Math.max(1, Math.round(a * n / r));
  i > mn && (a = Math.max(1, Math.round(a * mn / i)), i = mn);
  const s = await s1(t, r, n, 2);
  return {
    svg: new TextEncoder().encode(t),
    png: s,
    width: a,
    height: i
  };
}
function cu(e) {
  const t = [], r = (n) => {
    [...n.children].forEach((a) => {
      if (!(a.hidden || a.closest("[hidden]"))) {
        if (a.matches(m1)) {
          t.push(a);
          return;
        }
        r(a);
      }
    });
  };
  return r(e), t;
}
function Fs(e, t, r, n) {
  e?.({
    completed: t,
    total: r,
    label: n
  });
}
function va() {
  return new $e({
    children: [new Ye("")],
    keepNext: !1,
    keepLines: !0,
    spacing: {
      before: 0,
      after: 0,
      line: 240,
      lineRule: "auto"
    }
  });
}
function hu(e, t) {
  if (/^H[1-6]$/.test(e[t - 1]?.tagName ?? "")) return !1;
  for (let r = t; r < e.length && /^H[1-6]$/.test(e[r].tagName); r += 1) if (e[r].tagName === "H2" || e[r].tagName === "H3") return !0;
  return !1;
}
function Ps(e, t) {
  let r = 0;
  for (let n = t - 1; n >= 0 && /^H[1-6]$/.test(e[n].tagName); n -= 1) r += 800;
  return r;
}
function B1(e) {
  if (!(e instanceof Element)) return 0;
  const t = cu(e);
  if (!t.length) return 0;
  const r = {
    chords: e.dataset.showChords !== "false",
    ratios: e.dataset.showRatios !== "false",
    tetrachords: e.dataset.showTetrachords !== "false",
    intervals: e.dataset.showIntervals !== "false",
    roman: e.dataset.showRoman !== "false",
    degrees: e.dataset.showDegrees !== "false",
    thirds: e.dataset.showThirds !== "false"
  }, n = Hn, a = [
    36,
    32,
    28,
    24,
    20,
    20
  ], i = [
    [0, 160],
    [240, 140],
    [200, 120],
    [60, 60],
    [160, 60],
    [160, 60]
  ];
  let s = 1, o = 0, l = 0;
  const u = () => {
    s += 1, o = 0;
  }, h = (m, d) => {
    const p = l + m;
    if (l = 0, o + p <= n) {
      o += p;
      return;
    }
    if (d && p <= n) {
      u(), o = p;
      return;
    }
    let v = o + p;
    for (; v > n; )
      v -= n, s += 1;
    o = v;
  };
  return t.forEach((m, d) => {
    if (/^H[1-6]$/.test(m.tagName)) {
      const p = Math.max(0, Math.min(5, Number(m.tagName.slice(1)) - 1));
      hu(t, d) && (o || l) && d > 0 && (l && h(0, !0), u()), l += a[p] * 10 * 1.3 + i[p][0] + i[p][1];
      return;
    }
    if (m.classList.contains("summary-network-figure")) {
      const p = m.querySelector("svg")?.getBoundingClientRect() ?? m.getBoundingClientRect(), v = Math.min(eu, tu);
      h(Math.min(mn, p.width > 0 ? v * p.height / p.width : v) * 15, !0);
      return;
    }
    if (m.classList.contains("summary-analysis-wrap")) {
      const p = m.querySelector(".summary-pattern-model");
      p && h(lu(uu(p, r), 1) + 240, !0);
      return;
    }
    if (m.classList.contains("summary-synthesis-wrap")) {
      const p = m.querySelector("table");
      p && h(ou([...p.rows], 1) + 240, !0);
      return;
    }
    h(Math.max(1, Math.ceil((m.textContent ?? "").length / 95)) * 12 * 20 * 1.15, !1);
  }), l && h(0, !0), s;
}
async function M1(e, { title: t = "Sommaire", onProgress: r, figureSources: n = null } = {}) {
  if (!(e instanceof Element)) throw new Error("Le Sommaire n’est pas disponible.");
  const a = cu(e);
  if (!a.length) throw new Error("Le Sommaire filtré est vide.");
  const i = {
    chords: e.dataset.showChords !== "false",
    ratios: e.dataset.showRatios !== "false",
    tetrachords: e.dataset.showTetrachords !== "false",
    intervals: e.dataset.showIntervals !== "false",
    roman: e.dataset.showRoman !== "false",
    degrees: e.dataset.showDegrees !== "false",
    thirds: e.dataset.showThirds !== "false"
  }, s = [], o = L1(), l = a.filter((p) => p.classList.contains("summary-network-figure")), u = n ?? l, h = /* @__PURE__ */ new Map();
  for (let p = 0; p < l.length; p += 1) h.set(l[p], await D1(u[p] ?? l[p]));
  for (let p = 0; p < a.length; p += 1) {
    const v = a[p];
    let y = "contenu";
    if (/^H[1-6]$/.test(v.tagName)) {
      const w = hu(a, p);
      s.push(x1(v, { explicitPageBreakBefore: w && s.length > 0 })), y = "titres";
    } else if (v.classList.contains("summary-network-figure")) {
      const w = h.get(v);
      if (!w) throw new Error("Le graphique du réseau n’a pas pu être préparé.");
      s.push(new $e({
        children: [new hf({
          type: "svg",
          data: w.svg,
          fallback: {
            type: "png",
            data: w.png
          },
          transformation: {
            width: w.width,
            height: w.height
          },
          altText: {
            title: v.querySelector("figcaption")?.textContent?.trim() || t,
            description: v.querySelector("svg")?.getAttribute("aria-label") || t,
            name: `Graphique ${p + 1}`
          }
        })],
        alignment: Be.CENTER,
        keepLines: !0,
        spacing: {
          before: 0,
          after: 0
        }
      })), a[p + 1]?.classList.contains("summary-network-figure") && s.push(va()), y = "graphiques";
    } else if (v.classList.contains("summary-analysis-wrap")) {
      const w = v.querySelector(".summary-pattern-model");
      w && (s.push(I1(w, i, Ps(a, p))), p < a.length - 1 && s.push(va())), y = "tableaux détaillés";
    } else if (v.classList.contains("summary-synthesis-wrap")) {
      const w = v.querySelector("table");
      w && (s.push(S1(w, Ps(a, p))), p < a.length - 1 && s.push(va())), y = "tableaux de synthèse";
    } else {
      const w = a[p + 1];
      s.push(nu(v, {
        keepNext: !!w?.matches(".summary-analysis-wrap, .summary-synthesis-wrap"),
        run: {
          color: "000000",
          font: Ns,
          size: 24
        },
        spacing: {
          before: 0,
          after: 0,
          line: 276,
          lineRule: "auto"
        }
      }));
    }
    Fs(r, p + 1, a.length, y), (p + 1) % 20 === 0 && await g1();
  }
  const m = new Qd({
    creator: "Harmonie naturelle",
    title: t,
    description: "Sommaire du réseau harmonique sélectionné",
    fonts: await o,
    styles: {
      default: {
        document: {
          run: {
            color: "000000",
            font: Ns,
            size: 24
          },
          paragraph: { spacing: {
            before: 0,
            after: 0,
            line: 276,
            lineRule: "auto"
          } }
        },
        title: {
          run: {
            color: "000000",
            font: Pr,
            size: 36,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 0,
              after: 160
            }
          }
        },
        heading1: {
          run: {
            color: "000000",
            font: Pr,
            size: 32,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 240,
              after: 140
            }
          }
        },
        heading2: {
          run: {
            color: "000000",
            font: lt,
            size: 28,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 200,
              after: 120
            }
          }
        },
        heading3: {
          run: {
            color: "000000",
            font: lt,
            size: 24,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 60,
              after: 60
            }
          }
        },
        heading4: {
          run: {
            color: "000000",
            font: lt,
            size: 20,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 160,
              after: 60
            }
          }
        },
        heading5: {
          run: {
            color: "000000",
            font: lt,
            size: 20,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 160,
              after: 60
            }
          }
        },
        heading6: {
          run: {
            color: "000000",
            font: lt,
            size: 20,
            bold: !1,
            italics: !1
          },
          paragraph: {
            keepNext: !0,
            keepLines: !0,
            spacing: {
              before: 160,
              after: 60
            }
          }
        }
      },
      paragraphStyles: [{
        id: "SummaryTableCell",
        name: "Cellule de tableau du sommaire",
        basedOn: "Normal",
        next: "SummaryTableCell",
        run: {
          color: "000000",
          font: xt,
          size: 20
        },
        paragraph: {
          keepLines: !0,
          spacing: {
            before: 0,
            after: 0,
            line: 240,
            lineRule: "auto"
          }
        }
      }],
      characterStyles: [{
        id: "SummaryHejiAccidental",
        name: "Accidentelle HEJI du sommaire",
        run: { font: di }
      }]
    },
    sections: [{
      properties: { page: {
        size: {
          width: Zl,
          height: Jl,
          orientation: wn.PORTRAIT
        },
        margin: {
          top: La,
          right: Na,
          bottom: La,
          left: Na
        }
      } },
      children: s
    }]
  });
  Fs(r, a.length, a.length, "création du fichier");
  const d = l1(m);
  return fn.compiler?.compile ? fn.compiler.compile(m, void 0, d).generateAsync({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    compression: "DEFLATE",
    compressionOptions: { level: 1 }
  }) : fn.toBlob(m, !1, d);
}
export {
  M1 as createSummaryDocx,
  B1 as estimateSummaryWordPages,
  i1 as graphToVectorSvg,
  s1 as vectorSvgToPng
};
