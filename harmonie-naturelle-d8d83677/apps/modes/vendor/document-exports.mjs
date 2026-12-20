var kp = Object.create, ul = Object.defineProperty, Kp = Object.getOwnPropertyDescriptor, Mp = Object.getOwnPropertyNames, Pp = Object.getPrototypeOf, Gp = Object.prototype.hasOwnProperty, Vp = (A, n) => () => (n || (A((n = { exports: {} }).exports, n), A = null), n.exports), Wp = (A, n, r, u) => {
  if (n && typeof n == "object" || typeof n == "function")
    for (var h = Mp(n), f = 0, a = h.length, o; f < a; f++)
      o = h[f], !Gp.call(A, o) && o !== r && ul(A, o, {
        get: ((d) => n[d]).bind(null, o),
        enumerable: !(u = Kp(n, o)) || u.enumerable
      });
  return A;
}, Xp = (A, n, r) => (r = A != null ? kp(Pp(A)) : {}, Wp(n || !A || !A.__esModule ? ul(r, "default", {
  value: A,
  enumerable: !0
}) : r, A)), rr = /* @__PURE__ */ ((A) => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(A, { get: (n, r) => (typeof require < "u" ? require : n)[r] }) : A)(function(A) {
  if (typeof require < "u") return require.apply(this, arguments);
  throw Error('Calling `require` for "' + A + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
}), jp = Object.create, cl = Object.defineProperty, zp = Object.getOwnPropertyDescriptor, Jp = Object.getOwnPropertyNames, Yp = Object.getPrototypeOf, qp = Object.prototype.hasOwnProperty, hl = (A, n) => () => (A && (n = A(A = 0)), n), FA = (A, n) => () => (n || (A((n = { exports: {} }).exports, n), A = null), n.exports), Zp = (A, n, r, u) => {
  if (n && typeof n == "object" || typeof n == "function") for (var h = Jp(n), f = 0, a = h.length, o; f < a; f++)
    o = h[f], !qp.call(A, o) && o !== r && cl(A, o, {
      get: ((d) => n[d]).bind(null, o),
      enumerable: !(u = zp(n, o)) || u.enumerable
    });
  return A;
}, Cs = (A, n, r) => (r = A != null ? jp(Yp(A)) : {}, Zp(n || !A || !A.__esModule ? cl(r, "default", {
  value: A,
  enumerable: !0
}) : r, A)), Rn = /* @__PURE__ */ ((A) => typeof rr < "u" ? rr : typeof Proxy < "u" ? new Proxy(A, { get: (n, r) => (typeof rr < "u" ? rr : n)[r] }) : A)(function(A) {
  if (typeof rr < "u") return rr.apply(this, arguments);
  throw Error('Calling `require` for "' + A + "\" in an environment that doesn't expose the `require` function. See https://rolldown.rs/in-depth/bundling-cjs#require-external-modules for more details.");
});
function Wr(A) {
  "@babel/helpers - typeof";
  return Wr = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(n) {
    return typeof n;
  } : function(n) {
    return n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : typeof n;
  }, Wr(A);
}
function $p(A, n) {
  if (Wr(A) != "object" || !A) return A;
  var r = A[Symbol.toPrimitive];
  if (r !== void 0) {
    var u = r.call(A, n || "default");
    if (Wr(u) != "object") return u;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(A);
}
function Ag(A) {
  var n = $p(A, "string");
  return Wr(n) == "symbol" ? n : n + "";
}
function hA(A, n, r) {
  return (n = Ag(n)) in A ? Object.defineProperty(A, n, {
    value: r,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : A[n] = r, A;
}
var zn = class {
  constructor(A) {
    hA(this, "rootKey", void 0), this.rootKey = A;
  }
}, eg = Object.seal({}), mA = class extends zn {
  constructor(A) {
    super(A), hA(this, "root", void 0), this.root = new Array();
  }
  prepForXml(A) {
    var n;
    A.stack.push(this);
    const r = this.root.map((u) => u instanceof zn ? u.prepForXml(A) : u).filter((u) => u !== void 0);
    return A.stack.pop(), { [this.rootKey]: r.length ? r.length === 1 && (!((n = r[0]) === null || n === void 0) && n._attr) ? r[0] : r : eg };
  }
  addChildElement(A) {
    return this.root.push(A), this;
  }
}, vt = class extends mA {
  constructor(A, n) {
    super(A), hA(this, "includeIfEmpty", void 0), this.includeIfEmpty = n;
  }
  prepForXml(A) {
    const n = super.prepForXml(A);
    if (this.includeIfEmpty || n && (typeof n[this.rootKey] != "object" || Object.keys(n[this.rootKey]).length)) return n;
  }
};
function Ho(A, n) {
  var r = Object.keys(A);
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(A);
    n && (u = u.filter(function(h) {
      return Object.getOwnPropertyDescriptor(A, h).enumerable;
    })), r.push.apply(r, u);
  }
  return r;
}
function UA(A) {
  for (var n = 1; n < arguments.length; n++) {
    var r = arguments[n] != null ? arguments[n] : {};
    n % 2 ? Ho(Object(r), !0).forEach(function(u) {
      hA(A, u, r[u]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(A, Object.getOwnPropertyDescriptors(r)) : Ho(Object(r)).forEach(function(u) {
      Object.defineProperty(A, u, Object.getOwnPropertyDescriptor(r, u));
    });
  }
  return A;
}
var NA = class extends zn {
  constructor(A) {
    super("_attr"), hA(this, "root", void 0), hA(this, "xmlKeys", void 0), this.root = A;
  }
  prepForXml(A) {
    const n = {};
    return Object.entries(this.root).forEach(([r, u]) => {
      if (u !== void 0) {
        const h = this.xmlKeys && this.xmlKeys[r] || r;
        n[h] = u;
      }
    }), { _attr: n };
  }
}, fl = class extends zn {
  constructor(A) {
    super("_attr"), hA(this, "root", void 0), this.root = A;
  }
  prepForXml(A) {
    return { _attr: Object.values(this.root).filter(({ value: n }) => n !== void 0).reduce((n, { key: r, value: u }) => UA(UA({}, n), {}, { [r]: u }), {}) };
  }
}, ge = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, Fs = /* @__PURE__ */ FA(((A, n) => {
  var r = typeof Reflect == "object" ? Reflect : null, u = r && typeof r.apply == "function" ? r.apply : function(R, V, T) {
    return Function.prototype.apply.call(R, V, T);
  }, h;
  r && typeof r.ownKeys == "function" ? h = r.ownKeys : Object.getOwnPropertySymbols ? h = function(R) {
    return Object.getOwnPropertyNames(R).concat(Object.getOwnPropertySymbols(R));
  } : h = function(R) {
    return Object.getOwnPropertyNames(R);
  };
  function f(g) {
    console && console.warn && console.warn(g);
  }
  var a = Number.isNaN || function(R) {
    return R !== R;
  };
  function o() {
    o.init.call(this);
  }
  n.exports = o, n.exports.once = N, o.EventEmitter = o, o.prototype._events = void 0, o.prototype._eventsCount = 0, o.prototype._maxListeners = void 0;
  var d = 10;
  function U(g) {
    if (typeof g != "function") throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof g);
  }
  Object.defineProperty(o, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return d;
    },
    set: function(g) {
      if (typeof g != "number" || g < 0 || a(g)) throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + g + ".");
      d = g;
    }
  }), o.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, o.prototype.setMaxListeners = function(R) {
    if (typeof R != "number" || R < 0 || a(R)) throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + R + ".");
    return this._maxListeners = R, this;
  };
  function Q(g) {
    return g._maxListeners === void 0 ? o.defaultMaxListeners : g._maxListeners;
  }
  o.prototype.getMaxListeners = function() {
    return Q(this);
  }, o.prototype.emit = function(R) {
    for (var V = [], T = 1; T < arguments.length; T++) V.push(arguments[T]);
    var $ = R === "error", uA = this._events;
    if (uA !== void 0) $ = $ && uA.error === void 0;
    else if (!$) return !1;
    if ($) {
      var k;
      if (V.length > 0 && (k = V[0]), k instanceof Error) throw k;
      var q = /* @__PURE__ */ new Error("Unhandled error." + (k ? " (" + k.message + ")" : ""));
      throw q.context = k, q;
    }
    var L = uA[R];
    if (L === void 0) return !1;
    if (typeof L == "function") u(L, this, V);
    else
      for (var Z = L.length, lA = I(L, Z), T = 0; T < Z; ++T) u(lA[T], this, V);
    return !0;
  };
  function B(g, R, V, T) {
    var $, uA, k;
    if (U(V), uA = g._events, uA === void 0 ? (uA = g._events = /* @__PURE__ */ Object.create(null), g._eventsCount = 0) : (uA.newListener !== void 0 && (g.emit("newListener", R, V.listener ? V.listener : V), uA = g._events), k = uA[R]), k === void 0)
      k = uA[R] = V, ++g._eventsCount;
    else if (typeof k == "function" ? k = uA[R] = T ? [V, k] : [k, V] : T ? k.unshift(V) : k.push(V), $ = Q(g), $ > 0 && k.length > $ && !k.warned) {
      k.warned = !0;
      var q = /* @__PURE__ */ new Error("Possible EventEmitter memory leak detected. " + k.length + " " + String(R) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      q.name = "MaxListenersExceededWarning", q.emitter = g, q.type = R, q.count = k.length, f(q);
    }
    return g;
  }
  o.prototype.addListener = function(R, V) {
    return B(this, R, V, !1);
  }, o.prototype.on = o.prototype.addListener, o.prototype.prependListener = function(R, V) {
    return B(this, R, V, !0);
  };
  function b() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function m(g, R, V) {
    var T = {
      fired: !1,
      wrapFn: void 0,
      target: g,
      type: R,
      listener: V
    }, $ = b.bind(T);
    return $.listener = V, T.wrapFn = $, $;
  }
  o.prototype.once = function(R, V) {
    return U(V), this.on(R, m(this, R, V)), this;
  }, o.prototype.prependOnceListener = function(R, V) {
    return U(V), this.prependListener(R, m(this, R, V)), this;
  }, o.prototype.removeListener = function(R, V) {
    var T, $, uA, k, q;
    if (U(V), $ = this._events, $ === void 0) return this;
    if (T = $[R], T === void 0) return this;
    if (T === V || T.listener === V) --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete $[R], $.removeListener && this.emit("removeListener", R, T.listener || V));
    else if (typeof T != "function") {
      for (uA = -1, k = T.length - 1; k >= 0; k--) if (T[k] === V || T[k].listener === V) {
        q = T[k].listener, uA = k;
        break;
      }
      if (uA < 0) return this;
      uA === 0 ? T.shift() : x(T, uA), T.length === 1 && ($[R] = T[0]), $.removeListener !== void 0 && this.emit("removeListener", R, q || V);
    }
    return this;
  }, o.prototype.off = o.prototype.removeListener, o.prototype.removeAllListeners = function(R) {
    var V, T = this._events, $;
    if (T === void 0) return this;
    if (T.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : T[R] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete T[R]), this;
    if (arguments.length === 0) {
      var uA = Object.keys(T), k;
      for ($ = 0; $ < uA.length; ++$)
        k = uA[$], k !== "removeListener" && this.removeAllListeners(k);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (V = T[R], typeof V == "function") this.removeListener(R, V);
    else if (V !== void 0) for ($ = V.length - 1; $ >= 0; $--) this.removeListener(R, V[$]);
    return this;
  };
  function w(g, R, V) {
    var T = g._events;
    if (T === void 0) return [];
    var $ = T[R];
    return $ === void 0 ? [] : typeof $ == "function" ? V ? [$.listener || $] : [$] : V ? _($) : I($, $.length);
  }
  o.prototype.listeners = function(R) {
    return w(this, R, !0);
  }, o.prototype.rawListeners = function(R) {
    return w(this, R, !1);
  }, o.listenerCount = function(g, R) {
    return typeof g.listenerCount == "function" ? g.listenerCount(R) : y.call(g, R);
  }, o.prototype.listenerCount = y;
  function y(g) {
    var R = this._events;
    if (R !== void 0) {
      var V = R[g];
      if (typeof V == "function") return 1;
      if (V !== void 0) return V.length;
    }
    return 0;
  }
  o.prototype.eventNames = function() {
    return this._eventsCount > 0 ? h(this._events) : [];
  };
  function I(g, R) {
    for (var V = new Array(R), T = 0; T < R; ++T) V[T] = g[T];
    return V;
  }
  function x(g, R) {
    for (; R + 1 < g.length; R++) g[R] = g[R + 1];
    g.pop();
  }
  function _(g) {
    for (var R = new Array(g.length), V = 0; V < R.length; ++V) R[V] = g[V].listener || g[V];
    return R;
  }
  function N(g, R) {
    return new Promise(function(V, T) {
      function $(k) {
        g.removeListener(R, uA), T(k);
      }
      function uA() {
        typeof g.removeListener == "function" && g.removeListener("error", $), V([].slice.call(arguments));
      }
      F(g, R, uA, { once: !0 }), R !== "error" && O(g, $, { once: !0 });
    });
  }
  function O(g, R, V) {
    typeof g.on == "function" && F(g, "error", R, V);
  }
  function F(g, R, V, T) {
    if (typeof g.on == "function") T.once ? g.once(R, V) : g.on(R, V);
    else if (typeof g.addEventListener == "function") g.addEventListener(R, function $(uA) {
      T.once && g.removeEventListener(R, $), V(uA);
    });
    else throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof g);
  }
})), yt = /* @__PURE__ */ FA(((A, n) => {
  typeof Object.create == "function" ? n.exports = function(u, h) {
    h && (u.super_ = h, u.prototype = Object.create(h.prototype, { constructor: {
      value: u,
      enumerable: !1,
      writable: !0,
      configurable: !0
    } }));
  } : n.exports = function(u, h) {
    if (h) {
      u.super_ = h;
      var f = function() {
      };
      f.prototype = h.prototype, u.prototype = new f(), u.prototype.constructor = u;
    }
  };
})), me, wr = hl((() => {
  me = globalThis || self;
}));
function tg(A) {
  return A && A.__esModule && Object.prototype.hasOwnProperty.call(A, "default") ? A.default : A;
}
function cs() {
  throw new Error("setTimeout has not been defined");
}
function hs() {
  throw new Error("clearTimeout has not been defined");
}
function dl(A) {
  if (Ve === setTimeout) return setTimeout(A, 0);
  if ((Ve === cs || !Ve) && setTimeout)
    return Ve = setTimeout, setTimeout(A, 0);
  try {
    return Ve(A, 0);
  } catch {
    try {
      return Ve.call(null, A, 0);
    } catch {
      return Ve.call(this, A, 0);
    }
  }
}
function rg(A) {
  if (We === clearTimeout) return clearTimeout(A);
  if ((We === hs || !We) && clearTimeout)
    return We = clearTimeout, clearTimeout(A);
  try {
    return We(A);
  } catch {
    try {
      return We.call(null, A);
    } catch {
      return We.call(this, A);
    }
  }
}
function ng() {
  !Kt || !kt || (Kt = !1, kt.length ? je = kt.concat(je) : Gr = -1, je.length && pl());
}
function pl() {
  if (!Kt) {
    var A = dl(ng);
    Kt = !0;
    for (var n = je.length; n; ) {
      for (kt = je, je = []; ++Gr < n; ) kt && kt[Gr].run();
      Gr = -1, n = je.length;
    }
    kt = null, Kt = !1, rg(A);
  }
}
function Lo(A, n) {
  this.fun = A, this.array = n;
}
function et() {
}
var Ji, ne, Ve, We, je, Kt, kt, Gr, Do, MA, Ct = hl((() => {
  Ji = { exports: {} }, ne = Ji.exports = {}, (function() {
    try {
      typeof setTimeout == "function" ? Ve = setTimeout : Ve = cs;
    } catch {
      Ve = cs;
    }
    try {
      typeof clearTimeout == "function" ? We = clearTimeout : We = hs;
    } catch {
      We = hs;
    }
  })(), je = [], Kt = !1, Gr = -1, ne.nextTick = function(A) {
    var n = new Array(arguments.length - 1);
    if (arguments.length > 1) for (var r = 1; r < arguments.length; r++) n[r - 1] = arguments[r];
    je.push(new Lo(A, n)), je.length === 1 && !Kt && dl(pl);
  }, Lo.prototype.run = function() {
    this.fun.apply(null, this.array);
  }, ne.title = "browser", ne.browser = !0, ne.env = {}, ne.argv = [], ne.version = "", ne.versions = {}, ne.on = et, ne.addListener = et, ne.once = et, ne.off = et, ne.removeListener = et, ne.removeAllListeners = et, ne.emit = et, ne.prependListener = et, ne.prependOnceListener = et, ne.listeners = function(A) {
    return [];
  }, ne.binding = function(A) {
    throw new Error("process.binding is not supported");
  }, ne.cwd = function() {
    return "/";
  }, ne.chdir = function(A) {
    throw new Error("process.chdir is not supported");
  }, ne.umask = function() {
    return 0;
  }, Do = Ji.exports, MA = /* @__PURE__ */ tg(Do);
})), gl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Fs().EventEmitter;
})), ig = /* @__PURE__ */ FA(((A) => {
  A.byteLength = d, A.toByteArray = Q, A.fromByteArray = m;
  for (var n = [], r = [], u = typeof Uint8Array < "u" ? Uint8Array : Array, h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", f = 0, a = h.length; f < a; ++f)
    n[f] = h[f], r[h.charCodeAt(f)] = f;
  r[45] = 62, r[95] = 63;
  function o(w) {
    var y = w.length;
    if (y % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
    var I = w.indexOf("=");
    I === -1 && (I = y);
    var x = I === y ? 0 : 4 - I % 4;
    return [I, x];
  }
  function d(w) {
    var y = o(w), I = y[0], x = y[1];
    return (I + x) * 3 / 4 - x;
  }
  function U(w, y, I) {
    return (y + I) * 3 / 4 - I;
  }
  function Q(w) {
    var y, I = o(w), x = I[0], _ = I[1], N = new u(U(w, x, _)), O = 0, F = _ > 0 ? x - 4 : x, g;
    for (g = 0; g < F; g += 4)
      y = r[w.charCodeAt(g)] << 18 | r[w.charCodeAt(g + 1)] << 12 | r[w.charCodeAt(g + 2)] << 6 | r[w.charCodeAt(g + 3)], N[O++] = y >> 16 & 255, N[O++] = y >> 8 & 255, N[O++] = y & 255;
    return _ === 2 && (y = r[w.charCodeAt(g)] << 2 | r[w.charCodeAt(g + 1)] >> 4, N[O++] = y & 255), _ === 1 && (y = r[w.charCodeAt(g)] << 10 | r[w.charCodeAt(g + 1)] << 4 | r[w.charCodeAt(g + 2)] >> 2, N[O++] = y >> 8 & 255, N[O++] = y & 255), N;
  }
  function B(w) {
    return n[w >> 18 & 63] + n[w >> 12 & 63] + n[w >> 6 & 63] + n[w & 63];
  }
  function b(w, y, I) {
    for (var x, _ = [], N = y; N < I; N += 3)
      x = (w[N] << 16 & 16711680) + (w[N + 1] << 8 & 65280) + (w[N + 2] & 255), _.push(B(x));
    return _.join("");
  }
  function m(w) {
    for (var y, I = w.length, x = I % 3, _ = [], N = 16383, O = 0, F = I - x; O < F; O += N) _.push(b(w, O, O + N > F ? F : O + N));
    return x === 1 ? (y = w[I - 1], _.push(n[y >> 2] + n[y << 4 & 63] + "==")) : x === 2 && (y = (w[I - 2] << 8) + w[I - 1], _.push(n[y >> 10] + n[y >> 4 & 63] + n[y << 2 & 63] + "=")), _.join("");
  }
})), sg = /* @__PURE__ */ FA(((A) => {
  A.read = function(n, r, u, h, f) {
    var a, o, d = f * 8 - h - 1, U = (1 << d) - 1, Q = U >> 1, B = -7, b = u ? f - 1 : 0, m = u ? -1 : 1, w = n[r + b];
    for (b += m, a = w & (1 << -B) - 1, w >>= -B, B += d; B > 0; a = a * 256 + n[r + b], b += m, B -= 8) ;
    for (o = a & (1 << -B) - 1, a >>= -B, B += h; B > 0; o = o * 256 + n[r + b], b += m, B -= 8) ;
    if (a === 0) a = 1 - Q;
    else {
      if (a === U) return o ? NaN : (w ? -1 : 1) * (1 / 0);
      o = o + Math.pow(2, h), a = a - Q;
    }
    return (w ? -1 : 1) * o * Math.pow(2, a - h);
  }, A.write = function(n, r, u, h, f, a) {
    var o, d, U, Q = a * 8 - f - 1, B = (1 << Q) - 1, b = B >> 1, m = f === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, w = h ? 0 : a - 1, y = h ? 1 : -1, I = r < 0 || r === 0 && 1 / r < 0 ? 1 : 0;
    for (r = Math.abs(r), isNaN(r) || r === 1 / 0 ? (d = isNaN(r) ? 1 : 0, o = B) : (o = Math.floor(Math.log(r) / Math.LN2), r * (U = Math.pow(2, -o)) < 1 && (o--, U *= 2), o + b >= 1 ? r += m / U : r += m * Math.pow(2, 1 - b), r * U >= 2 && (o++, U /= 2), o + b >= B ? (d = 0, o = B) : o + b >= 1 ? (d = (r * U - 1) * Math.pow(2, f), o = o + b) : (d = r * Math.pow(2, b - 1) * Math.pow(2, f), o = 0)); f >= 8; n[u + w] = d & 255, w += y, d /= 256, f -= 8) ;
    for (o = o << f | d, Q += f; Q > 0; n[u + w] = o & 255, w += y, o /= 256, Q -= 8) ;
    n[u + w - y] |= I * 128;
  };
})), Ai = /* @__PURE__ */ FA(((A) => {
  var n = ig(), r = sg(), u = typeof Symbol == "function" && typeof Symbol.for == "function" ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
  A.Buffer = o, A.SlowBuffer = _, A.INSPECT_MAX_BYTES = 50;
  var h = 2147483647;
  A.kMaxLength = h, o.TYPED_ARRAY_SUPPORT = f(), !o.TYPED_ARRAY_SUPPORT && typeof console < "u" && typeof console.error == "function" && console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
  function f() {
    try {
      var D = new Uint8Array(1), l = { foo: function() {
        return 42;
      } };
      return Object.setPrototypeOf(l, Uint8Array.prototype), Object.setPrototypeOf(D, l), D.foo() === 42;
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
  function a(D) {
    if (D > h) throw new RangeError('The value "' + D + '" is invalid for option "size"');
    var l = new Uint8Array(D);
    return Object.setPrototypeOf(l, o.prototype), l;
  }
  function o(D, l, c) {
    if (typeof D == "number") {
      if (typeof l == "string") throw new TypeError('The "string" argument must be of type string. Received type number');
      return B(D);
    }
    return d(D, l, c);
  }
  o.poolSize = 8192;
  function d(D, l, c) {
    if (typeof D == "string") return b(D, l);
    if (ArrayBuffer.isView(D)) return w(D);
    if (D == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof D);
    if (G(D, ArrayBuffer) || D && G(D.buffer, ArrayBuffer) || typeof SharedArrayBuffer < "u" && (G(D, SharedArrayBuffer) || D && G(D.buffer, SharedArrayBuffer))) return y(D, l, c);
    if (typeof D == "number") throw new TypeError('The "value" argument must not be of type number. Received type number');
    var E = D.valueOf && D.valueOf();
    if (E != null && E !== D) return o.from(E, l, c);
    var j = I(D);
    if (j) return j;
    if (typeof Symbol < "u" && Symbol.toPrimitive != null && typeof D[Symbol.toPrimitive] == "function") return o.from(D[Symbol.toPrimitive]("string"), l, c);
    throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof D);
  }
  o.from = function(D, l, c) {
    return d(D, l, c);
  }, Object.setPrototypeOf(o.prototype, Uint8Array.prototype), Object.setPrototypeOf(o, Uint8Array);
  function U(D) {
    if (typeof D != "number") throw new TypeError('"size" argument must be of type number');
    if (D < 0) throw new RangeError('The value "' + D + '" is invalid for option "size"');
  }
  function Q(D, l, c) {
    return U(D), D <= 0 ? a(D) : l !== void 0 ? typeof c == "string" ? a(D).fill(l, c) : a(D).fill(l) : a(D);
  }
  o.alloc = function(D, l, c) {
    return Q(D, l, c);
  };
  function B(D) {
    return U(D), a(D < 0 ? 0 : x(D) | 0);
  }
  o.allocUnsafe = function(D) {
    return B(D);
  }, o.allocUnsafeSlow = function(D) {
    return B(D);
  };
  function b(D, l) {
    if ((typeof l != "string" || l === "") && (l = "utf8"), !o.isEncoding(l)) throw new TypeError("Unknown encoding: " + l);
    var c = N(D, l) | 0, E = a(c), j = E.write(D, l);
    return j !== c && (E = E.slice(0, j)), E;
  }
  function m(D) {
    for (var l = D.length < 0 ? 0 : x(D.length) | 0, c = a(l), E = 0; E < l; E += 1) c[E] = D[E] & 255;
    return c;
  }
  function w(D) {
    if (G(D, Uint8Array)) {
      var l = new Uint8Array(D);
      return y(l.buffer, l.byteOffset, l.byteLength);
    }
    return m(D);
  }
  function y(D, l, c) {
    if (l < 0 || D.byteLength < l) throw new RangeError('"offset" is outside of buffer bounds');
    if (D.byteLength < l + (c || 0)) throw new RangeError('"length" is outside of buffer bounds');
    var E;
    return l === void 0 && c === void 0 ? E = new Uint8Array(D) : c === void 0 ? E = new Uint8Array(D, l) : E = new Uint8Array(D, l, c), Object.setPrototypeOf(E, o.prototype), E;
  }
  function I(D) {
    if (o.isBuffer(D)) {
      var l = x(D.length) | 0, c = a(l);
      return c.length === 0 || D.copy(c, 0, 0, l), c;
    }
    if (D.length !== void 0)
      return typeof D.length != "number" || v(D.length) ? a(0) : m(D);
    if (D.type === "Buffer" && Array.isArray(D.data)) return m(D.data);
  }
  function x(D) {
    if (D >= h) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + h.toString(16) + " bytes");
    return D | 0;
  }
  function _(D) {
    return +D != D && (D = 0), o.alloc(+D);
  }
  o.isBuffer = function(l) {
    return l != null && l._isBuffer === !0 && l !== o.prototype;
  }, o.compare = function(l, c) {
    if (G(l, Uint8Array) && (l = o.from(l, l.offset, l.byteLength)), G(c, Uint8Array) && (c = o.from(c, c.offset, c.byteLength)), !o.isBuffer(l) || !o.isBuffer(c)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
    if (l === c) return 0;
    for (var E = l.length, j = c.length, AA = 0, Y = Math.min(E, j); AA < Y; ++AA) if (l[AA] !== c[AA]) {
      E = l[AA], j = c[AA];
      break;
    }
    return E < j ? -1 : j < E ? 1 : 0;
  }, o.isEncoding = function(l) {
    switch (String(l).toLowerCase()) {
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
  }, o.concat = function(l, c) {
    if (!Array.isArray(l)) throw new TypeError('"list" argument must be an Array of Buffers');
    if (l.length === 0) return o.alloc(0);
    var E;
    if (c === void 0)
      for (c = 0, E = 0; E < l.length; ++E) c += l[E].length;
    var j = o.allocUnsafe(c), AA = 0;
    for (E = 0; E < l.length; ++E) {
      var Y = l[E];
      if (G(Y, Uint8Array)) AA + Y.length > j.length ? o.from(Y).copy(j, AA) : Uint8Array.prototype.set.call(j, Y, AA);
      else if (o.isBuffer(Y)) Y.copy(j, AA);
      else throw new TypeError('"list" argument must be an Array of Buffers');
      AA += Y.length;
    }
    return j;
  };
  function N(D, l) {
    if (o.isBuffer(D)) return D.length;
    if (ArrayBuffer.isView(D) || G(D, ArrayBuffer)) return D.byteLength;
    if (typeof D != "string") throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof D);
    var c = D.length, E = arguments.length > 2 && arguments[2] === !0;
    if (!E && c === 0) return 0;
    for (var j = !1; ; ) switch (l) {
      case "ascii":
      case "latin1":
      case "binary":
        return c;
      case "utf8":
      case "utf-8":
        return C(D).length;
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return c * 2;
      case "hex":
        return c >>> 1;
      case "base64":
        return pA(D).length;
      default:
        if (j) return E ? -1 : C(D).length;
        l = ("" + l).toLowerCase(), j = !0;
    }
  }
  o.byteLength = N;
  function O(D, l, c) {
    var E = !1;
    if ((l === void 0 || l < 0) && (l = 0), l > this.length || ((c === void 0 || c > this.length) && (c = this.length), c <= 0) || (c >>>= 0, l >>>= 0, c <= l)) return "";
    for (D || (D = "utf8"); ; ) switch (D) {
      case "hex":
        return sA(this, l, c);
      case "utf8":
      case "utf-8":
        return L(this, l, c);
      case "ascii":
        return rA(this, l, c);
      case "latin1":
      case "binary":
        return vA(this, l, c);
      case "base64":
        return q(this, l, c);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return dA(this, l, c);
      default:
        if (E) throw new TypeError("Unknown encoding: " + D);
        D = (D + "").toLowerCase(), E = !0;
    }
  }
  o.prototype._isBuffer = !0;
  function F(D, l, c) {
    var E = D[l];
    D[l] = D[c], D[c] = E;
  }
  o.prototype.swap16 = function() {
    var l = this.length;
    if (l % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
    for (var c = 0; c < l; c += 2) F(this, c, c + 1);
    return this;
  }, o.prototype.swap32 = function() {
    var l = this.length;
    if (l % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
    for (var c = 0; c < l; c += 4)
      F(this, c, c + 3), F(this, c + 1, c + 2);
    return this;
  }, o.prototype.swap64 = function() {
    var l = this.length;
    if (l % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
    for (var c = 0; c < l; c += 8)
      F(this, c, c + 7), F(this, c + 1, c + 6), F(this, c + 2, c + 5), F(this, c + 3, c + 4);
    return this;
  }, o.prototype.toString = function() {
    var l = this.length;
    return l === 0 ? "" : arguments.length === 0 ? L(this, 0, l) : O.apply(this, arguments);
  }, o.prototype.toLocaleString = o.prototype.toString, o.prototype.equals = function(l) {
    if (!o.isBuffer(l)) throw new TypeError("Argument must be a Buffer");
    return this === l ? !0 : o.compare(this, l) === 0;
  }, o.prototype.inspect = function() {
    var l = "", c = A.INSPECT_MAX_BYTES;
    return l = this.toString("hex", 0, c).replace(/(.{2})/g, "$1 ").trim(), this.length > c && (l += " ... "), "<Buffer " + l + ">";
  }, u && (o.prototype[u] = o.prototype.inspect), o.prototype.compare = function(l, c, E, j, AA) {
    if (G(l, Uint8Array) && (l = o.from(l, l.offset, l.byteLength)), !o.isBuffer(l)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof l);
    if (c === void 0 && (c = 0), E === void 0 && (E = l ? l.length : 0), j === void 0 && (j = 0), AA === void 0 && (AA = this.length), c < 0 || E > l.length || j < 0 || AA > this.length) throw new RangeError("out of range index");
    if (j >= AA && c >= E) return 0;
    if (j >= AA) return -1;
    if (c >= E) return 1;
    if (c >>>= 0, E >>>= 0, j >>>= 0, AA >>>= 0, this === l) return 0;
    for (var Y = AA - j, gA = E - c, yA = Math.min(Y, gA), BA = this.slice(j, AA), QA = l.slice(c, E), xA = 0; xA < yA; ++xA) if (BA[xA] !== QA[xA]) {
      Y = BA[xA], gA = QA[xA];
      break;
    }
    return Y < gA ? -1 : gA < Y ? 1 : 0;
  };
  function g(D, l, c, E, j) {
    if (D.length === 0) return -1;
    if (typeof c == "string" ? (E = c, c = 0) : c > 2147483647 ? c = 2147483647 : c < -2147483648 && (c = -2147483648), c = +c, v(c) && (c = j ? 0 : D.length - 1), c < 0 && (c = D.length + c), c >= D.length) {
      if (j) return -1;
      c = D.length - 1;
    } else if (c < 0) if (j) c = 0;
    else return -1;
    if (typeof l == "string" && (l = o.from(l, E)), o.isBuffer(l))
      return l.length === 0 ? -1 : R(D, l, c, E, j);
    if (typeof l == "number")
      return l = l & 255, typeof Uint8Array.prototype.indexOf == "function" ? j ? Uint8Array.prototype.indexOf.call(D, l, c) : Uint8Array.prototype.lastIndexOf.call(D, l, c) : R(D, [l], c, E, j);
    throw new TypeError("val must be string, number or Buffer");
  }
  function R(D, l, c, E, j) {
    var AA = 1, Y = D.length, gA = l.length;
    if (E !== void 0 && (E = String(E).toLowerCase(), E === "ucs2" || E === "ucs-2" || E === "utf16le" || E === "utf-16le")) {
      if (D.length < 2 || l.length < 2) return -1;
      AA = 2, Y /= 2, gA /= 2, c /= 2;
    }
    function yA(Ae, Be) {
      return AA === 1 ? Ae[Be] : Ae.readUInt16BE(Be * AA);
    }
    var BA;
    if (j) {
      var QA = -1;
      for (BA = c; BA < Y; BA++) if (yA(D, BA) === yA(l, QA === -1 ? 0 : BA - QA)) {
        if (QA === -1 && (QA = BA), BA - QA + 1 === gA) return QA * AA;
      } else
        QA !== -1 && (BA -= BA - QA), QA = -1;
    } else
      for (c + gA > Y && (c = Y - gA), BA = c; BA >= 0; BA--) {
        for (var xA = !0, RA = 0; RA < gA; RA++) if (yA(D, BA + RA) !== yA(l, RA)) {
          xA = !1;
          break;
        }
        if (xA) return BA;
      }
    return -1;
  }
  o.prototype.includes = function(l, c, E) {
    return this.indexOf(l, c, E) !== -1;
  }, o.prototype.indexOf = function(l, c, E) {
    return g(this, l, c, E, !0);
  }, o.prototype.lastIndexOf = function(l, c, E) {
    return g(this, l, c, E, !1);
  };
  function V(D, l, c, E) {
    c = Number(c) || 0;
    var j = D.length - c;
    E ? (E = Number(E), E > j && (E = j)) : E = j;
    var AA = l.length;
    E > AA / 2 && (E = AA / 2);
    for (var Y = 0; Y < E; ++Y) {
      var gA = parseInt(l.substr(Y * 2, 2), 16);
      if (v(gA)) return Y;
      D[c + Y] = gA;
    }
    return Y;
  }
  function T(D, l, c, E) {
    return M(C(l, D.length - c), D, c, E);
  }
  function $(D, l, c, E) {
    return M(J(l), D, c, E);
  }
  function uA(D, l, c, E) {
    return M(pA(l), D, c, E);
  }
  function k(D, l, c, E) {
    return M(z(l, D.length - c), D, c, E);
  }
  o.prototype.write = function(l, c, E, j) {
    if (c === void 0)
      j = "utf8", E = this.length, c = 0;
    else if (E === void 0 && typeof c == "string")
      j = c, E = this.length, c = 0;
    else if (isFinite(c))
      c = c >>> 0, isFinite(E) ? (E = E >>> 0, j === void 0 && (j = "utf8")) : (j = E, E = void 0);
    else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
    var AA = this.length - c;
    if ((E === void 0 || E > AA) && (E = AA), l.length > 0 && (E < 0 || c < 0) || c > this.length) throw new RangeError("Attempt to write outside buffer bounds");
    j || (j = "utf8");
    for (var Y = !1; ; ) switch (j) {
      case "hex":
        return V(this, l, c, E);
      case "utf8":
      case "utf-8":
        return T(this, l, c, E);
      case "ascii":
      case "latin1":
      case "binary":
        return $(this, l, c, E);
      case "base64":
        return uA(this, l, c, E);
      case "ucs2":
      case "ucs-2":
      case "utf16le":
      case "utf-16le":
        return k(this, l, c, E);
      default:
        if (Y) throw new TypeError("Unknown encoding: " + j);
        j = ("" + j).toLowerCase(), Y = !0;
    }
  }, o.prototype.toJSON = function() {
    return {
      type: "Buffer",
      data: Array.prototype.slice.call(this._arr || this, 0)
    };
  };
  function q(D, l, c) {
    return l === 0 && c === D.length ? n.fromByteArray(D) : n.fromByteArray(D.slice(l, c));
  }
  function L(D, l, c) {
    c = Math.min(D.length, c);
    for (var E = [], j = l; j < c; ) {
      var AA = D[j], Y = null, gA = AA > 239 ? 4 : AA > 223 ? 3 : AA > 191 ? 2 : 1;
      if (j + gA <= c) {
        var yA, BA, QA, xA;
        switch (gA) {
          case 1:
            AA < 128 && (Y = AA);
            break;
          case 2:
            yA = D[j + 1], (yA & 192) === 128 && (xA = (AA & 31) << 6 | yA & 63, xA > 127 && (Y = xA));
            break;
          case 3:
            yA = D[j + 1], BA = D[j + 2], (yA & 192) === 128 && (BA & 192) === 128 && (xA = (AA & 15) << 12 | (yA & 63) << 6 | BA & 63, xA > 2047 && (xA < 55296 || xA > 57343) && (Y = xA));
            break;
          case 4:
            yA = D[j + 1], BA = D[j + 2], QA = D[j + 3], (yA & 192) === 128 && (BA & 192) === 128 && (QA & 192) === 128 && (xA = (AA & 15) << 18 | (yA & 63) << 12 | (BA & 63) << 6 | QA & 63, xA > 65535 && xA < 1114112 && (Y = xA));
        }
      }
      Y === null ? (Y = 65533, gA = 1) : Y > 65535 && (Y -= 65536, E.push(Y >>> 10 & 1023 | 55296), Y = 56320 | Y & 1023), E.push(Y), j += gA;
    }
    return lA(E);
  }
  var Z = 4096;
  function lA(D) {
    var l = D.length;
    if (l <= Z) return String.fromCharCode.apply(String, D);
    for (var c = "", E = 0; E < l; ) c += String.fromCharCode.apply(String, D.slice(E, E += Z));
    return c;
  }
  function rA(D, l, c) {
    var E = "";
    c = Math.min(D.length, c);
    for (var j = l; j < c; ++j) E += String.fromCharCode(D[j] & 127);
    return E;
  }
  function vA(D, l, c) {
    var E = "";
    c = Math.min(D.length, c);
    for (var j = l; j < c; ++j) E += String.fromCharCode(D[j]);
    return E;
  }
  function sA(D, l, c) {
    var E = D.length;
    (!l || l < 0) && (l = 0), (!c || c < 0 || c > E) && (c = E);
    for (var j = "", AA = l; AA < c; ++AA) j += eA[D[AA]];
    return j;
  }
  function dA(D, l, c) {
    for (var E = D.slice(l, c), j = "", AA = 0; AA < E.length - 1; AA += 2) j += String.fromCharCode(E[AA] + E[AA + 1] * 256);
    return j;
  }
  o.prototype.slice = function(l, c) {
    var E = this.length;
    l = ~~l, c = c === void 0 ? E : ~~c, l < 0 ? (l += E, l < 0 && (l = 0)) : l > E && (l = E), c < 0 ? (c += E, c < 0 && (c = 0)) : c > E && (c = E), c < l && (c = l);
    var j = this.subarray(l, c);
    return Object.setPrototypeOf(j, o.prototype), j;
  };
  function tA(D, l, c) {
    if (D % 1 !== 0 || D < 0) throw new RangeError("offset is not uint");
    if (D + l > c) throw new RangeError("Trying to access beyond buffer length");
  }
  o.prototype.readUintLE = o.prototype.readUIntLE = function(l, c, E) {
    l = l >>> 0, c = c >>> 0, E || tA(l, c, this.length);
    for (var j = this[l], AA = 1, Y = 0; ++Y < c && (AA *= 256); ) j += this[l + Y] * AA;
    return j;
  }, o.prototype.readUintBE = o.prototype.readUIntBE = function(l, c, E) {
    l = l >>> 0, c = c >>> 0, E || tA(l, c, this.length);
    for (var j = this[l + --c], AA = 1; c > 0 && (AA *= 256); ) j += this[l + --c] * AA;
    return j;
  }, o.prototype.readUint8 = o.prototype.readUInt8 = function(l, c) {
    return l = l >>> 0, c || tA(l, 1, this.length), this[l];
  }, o.prototype.readUint16LE = o.prototype.readUInt16LE = function(l, c) {
    return l = l >>> 0, c || tA(l, 2, this.length), this[l] | this[l + 1] << 8;
  }, o.prototype.readUint16BE = o.prototype.readUInt16BE = function(l, c) {
    return l = l >>> 0, c || tA(l, 2, this.length), this[l] << 8 | this[l + 1];
  }, o.prototype.readUint32LE = o.prototype.readUInt32LE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), (this[l] | this[l + 1] << 8 | this[l + 2] << 16) + this[l + 3] * 16777216;
  }, o.prototype.readUint32BE = o.prototype.readUInt32BE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), this[l] * 16777216 + (this[l + 1] << 16 | this[l + 2] << 8 | this[l + 3]);
  }, o.prototype.readIntLE = function(l, c, E) {
    l = l >>> 0, c = c >>> 0, E || tA(l, c, this.length);
    for (var j = this[l], AA = 1, Y = 0; ++Y < c && (AA *= 256); ) j += this[l + Y] * AA;
    return AA *= 128, j >= AA && (j -= Math.pow(2, 8 * c)), j;
  }, o.prototype.readIntBE = function(l, c, E) {
    l = l >>> 0, c = c >>> 0, E || tA(l, c, this.length);
    for (var j = c, AA = 1, Y = this[l + --j]; j > 0 && (AA *= 256); ) Y += this[l + --j] * AA;
    return AA *= 128, Y >= AA && (Y -= Math.pow(2, 8 * c)), Y;
  }, o.prototype.readInt8 = function(l, c) {
    return l = l >>> 0, c || tA(l, 1, this.length), this[l] & 128 ? (255 - this[l] + 1) * -1 : this[l];
  }, o.prototype.readInt16LE = function(l, c) {
    l = l >>> 0, c || tA(l, 2, this.length);
    var E = this[l] | this[l + 1] << 8;
    return E & 32768 ? E | 4294901760 : E;
  }, o.prototype.readInt16BE = function(l, c) {
    l = l >>> 0, c || tA(l, 2, this.length);
    var E = this[l + 1] | this[l] << 8;
    return E & 32768 ? E | 4294901760 : E;
  }, o.prototype.readInt32LE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), this[l] | this[l + 1] << 8 | this[l + 2] << 16 | this[l + 3] << 24;
  }, o.prototype.readInt32BE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), this[l] << 24 | this[l + 1] << 16 | this[l + 2] << 8 | this[l + 3];
  }, o.prototype.readFloatLE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), r.read(this, l, !0, 23, 4);
  }, o.prototype.readFloatBE = function(l, c) {
    return l = l >>> 0, c || tA(l, 4, this.length), r.read(this, l, !1, 23, 4);
  }, o.prototype.readDoubleLE = function(l, c) {
    return l = l >>> 0, c || tA(l, 8, this.length), r.read(this, l, !0, 52, 8);
  }, o.prototype.readDoubleBE = function(l, c) {
    return l = l >>> 0, c || tA(l, 8, this.length), r.read(this, l, !1, 52, 8);
  };
  function P(D, l, c, E, j, AA) {
    if (!o.isBuffer(D)) throw new TypeError('"buffer" argument must be a Buffer instance');
    if (l > j || l < AA) throw new RangeError('"value" argument is out of bounds');
    if (c + E > D.length) throw new RangeError("Index out of range");
  }
  o.prototype.writeUintLE = o.prototype.writeUIntLE = function(l, c, E, j) {
    if (l = +l, c = c >>> 0, E = E >>> 0, !j) {
      var AA = Math.pow(2, 8 * E) - 1;
      P(this, l, c, E, AA, 0);
    }
    var Y = 1, gA = 0;
    for (this[c] = l & 255; ++gA < E && (Y *= 256); ) this[c + gA] = l / Y & 255;
    return c + E;
  }, o.prototype.writeUintBE = o.prototype.writeUIntBE = function(l, c, E, j) {
    if (l = +l, c = c >>> 0, E = E >>> 0, !j) {
      var AA = Math.pow(2, 8 * E) - 1;
      P(this, l, c, E, AA, 0);
    }
    var Y = E - 1, gA = 1;
    for (this[c + Y] = l & 255; --Y >= 0 && (gA *= 256); ) this[c + Y] = l / gA & 255;
    return c + E;
  }, o.prototype.writeUint8 = o.prototype.writeUInt8 = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 1, 255, 0), this[c] = l & 255, c + 1;
  }, o.prototype.writeUint16LE = o.prototype.writeUInt16LE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 2, 65535, 0), this[c] = l & 255, this[c + 1] = l >>> 8, c + 2;
  }, o.prototype.writeUint16BE = o.prototype.writeUInt16BE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 2, 65535, 0), this[c] = l >>> 8, this[c + 1] = l & 255, c + 2;
  }, o.prototype.writeUint32LE = o.prototype.writeUInt32LE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 4, 4294967295, 0), this[c + 3] = l >>> 24, this[c + 2] = l >>> 16, this[c + 1] = l >>> 8, this[c] = l & 255, c + 4;
  }, o.prototype.writeUint32BE = o.prototype.writeUInt32BE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 4, 4294967295, 0), this[c] = l >>> 24, this[c + 1] = l >>> 16, this[c + 2] = l >>> 8, this[c + 3] = l & 255, c + 4;
  }, o.prototype.writeIntLE = function(l, c, E, j) {
    if (l = +l, c = c >>> 0, !j) {
      var AA = Math.pow(2, 8 * E - 1);
      P(this, l, c, E, AA - 1, -AA);
    }
    var Y = 0, gA = 1, yA = 0;
    for (this[c] = l & 255; ++Y < E && (gA *= 256); )
      l < 0 && yA === 0 && this[c + Y - 1] !== 0 && (yA = 1), this[c + Y] = (l / gA >> 0) - yA & 255;
    return c + E;
  }, o.prototype.writeIntBE = function(l, c, E, j) {
    if (l = +l, c = c >>> 0, !j) {
      var AA = Math.pow(2, 8 * E - 1);
      P(this, l, c, E, AA - 1, -AA);
    }
    var Y = E - 1, gA = 1, yA = 0;
    for (this[c + Y] = l & 255; --Y >= 0 && (gA *= 256); )
      l < 0 && yA === 0 && this[c + Y + 1] !== 0 && (yA = 1), this[c + Y] = (l / gA >> 0) - yA & 255;
    return c + E;
  }, o.prototype.writeInt8 = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 1, 127, -128), l < 0 && (l = 255 + l + 1), this[c] = l & 255, c + 1;
  }, o.prototype.writeInt16LE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 2, 32767, -32768), this[c] = l & 255, this[c + 1] = l >>> 8, c + 2;
  }, o.prototype.writeInt16BE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 2, 32767, -32768), this[c] = l >>> 8, this[c + 1] = l & 255, c + 2;
  }, o.prototype.writeInt32LE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 4, 2147483647, -2147483648), this[c] = l & 255, this[c + 1] = l >>> 8, this[c + 2] = l >>> 16, this[c + 3] = l >>> 24, c + 4;
  }, o.prototype.writeInt32BE = function(l, c, E) {
    return l = +l, c = c >>> 0, E || P(this, l, c, 4, 2147483647, -2147483648), l < 0 && (l = 4294967295 + l + 1), this[c] = l >>> 24, this[c + 1] = l >>> 16, this[c + 2] = l >>> 8, this[c + 3] = l & 255, c + 4;
  };
  function iA(D, l, c, E, j, AA) {
    if (c + E > D.length) throw new RangeError("Index out of range");
    if (c < 0) throw new RangeError("Index out of range");
  }
  function aA(D, l, c, E, j) {
    return l = +l, c = c >>> 0, j || iA(D, l, c, 4, 34028234663852886e22, -34028234663852886e22), r.write(D, l, c, E, 23, 4), c + 4;
  }
  o.prototype.writeFloatLE = function(l, c, E) {
    return aA(this, l, c, !0, E);
  }, o.prototype.writeFloatBE = function(l, c, E) {
    return aA(this, l, c, !1, E);
  };
  function fA(D, l, c, E, j) {
    return l = +l, c = c >>> 0, j || iA(D, l, c, 8, 17976931348623157e292, -17976931348623157e292), r.write(D, l, c, E, 52, 8), c + 8;
  }
  o.prototype.writeDoubleLE = function(l, c, E) {
    return fA(this, l, c, !0, E);
  }, o.prototype.writeDoubleBE = function(l, c, E) {
    return fA(this, l, c, !1, E);
  }, o.prototype.copy = function(l, c, E, j) {
    if (!o.isBuffer(l)) throw new TypeError("argument should be a Buffer");
    if (E || (E = 0), !j && j !== 0 && (j = this.length), c >= l.length && (c = l.length), c || (c = 0), j > 0 && j < E && (j = E), j === E || l.length === 0 || this.length === 0) return 0;
    if (c < 0) throw new RangeError("targetStart out of bounds");
    if (E < 0 || E >= this.length) throw new RangeError("Index out of range");
    if (j < 0) throw new RangeError("sourceEnd out of bounds");
    j > this.length && (j = this.length), l.length - c < j - E && (j = l.length - c + E);
    var AA = j - E;
    return this === l && typeof Uint8Array.prototype.copyWithin == "function" ? this.copyWithin(c, E, j) : Uint8Array.prototype.set.call(l, this.subarray(E, j), c), AA;
  }, o.prototype.fill = function(l, c, E, j) {
    if (typeof l == "string") {
      if (typeof c == "string" ? (j = c, c = 0, E = this.length) : typeof E == "string" && (j = E, E = this.length), j !== void 0 && typeof j != "string") throw new TypeError("encoding must be a string");
      if (typeof j == "string" && !o.isEncoding(j)) throw new TypeError("Unknown encoding: " + j);
      if (l.length === 1) {
        var AA = l.charCodeAt(0);
        (j === "utf8" && AA < 128 || j === "latin1") && (l = AA);
      }
    } else typeof l == "number" ? l = l & 255 : typeof l == "boolean" && (l = Number(l));
    if (c < 0 || this.length < c || this.length < E) throw new RangeError("Out of range index");
    if (E <= c) return this;
    c = c >>> 0, E = E === void 0 ? this.length : E >>> 0, l || (l = 0);
    var Y;
    if (typeof l == "number") for (Y = c; Y < E; ++Y) this[Y] = l;
    else {
      var gA = o.isBuffer(l) ? l : o.from(l, j), yA = gA.length;
      if (yA === 0) throw new TypeError('The value "' + l + '" is invalid for argument "value"');
      for (Y = 0; Y < E - c; ++Y) this[Y + c] = gA[Y % yA];
    }
    return this;
  };
  var _A = /[^+/0-9A-Za-z-_]/g;
  function H(D) {
    if (D = D.split("=")[0], D = D.trim().replace(_A, ""), D.length < 2) return "";
    for (; D.length % 4 !== 0; ) D = D + "=";
    return D;
  }
  function C(D, l) {
    l = l || 1 / 0;
    for (var c, E = D.length, j = null, AA = [], Y = 0; Y < E; ++Y) {
      if (c = D.charCodeAt(Y), c > 55295 && c < 57344) {
        if (!j) {
          if (c > 56319) {
            (l -= 3) > -1 && AA.push(239, 191, 189);
            continue;
          } else if (Y + 1 === E) {
            (l -= 3) > -1 && AA.push(239, 191, 189);
            continue;
          }
          j = c;
          continue;
        }
        if (c < 56320) {
          (l -= 3) > -1 && AA.push(239, 191, 189), j = c;
          continue;
        }
        c = (j - 55296 << 10 | c - 56320) + 65536;
      } else j && (l -= 3) > -1 && AA.push(239, 191, 189);
      if (j = null, c < 128) {
        if ((l -= 1) < 0) break;
        AA.push(c);
      } else if (c < 2048) {
        if ((l -= 2) < 0) break;
        AA.push(c >> 6 | 192, c & 63 | 128);
      } else if (c < 65536) {
        if ((l -= 3) < 0) break;
        AA.push(c >> 12 | 224, c >> 6 & 63 | 128, c & 63 | 128);
      } else if (c < 1114112) {
        if ((l -= 4) < 0) break;
        AA.push(c >> 18 | 240, c >> 12 & 63 | 128, c >> 6 & 63 | 128, c & 63 | 128);
      } else throw new Error("Invalid code point");
    }
    return AA;
  }
  function J(D) {
    for (var l = [], c = 0; c < D.length; ++c) l.push(D.charCodeAt(c) & 255);
    return l;
  }
  function z(D, l) {
    for (var c, E, j, AA = [], Y = 0; Y < D.length && !((l -= 2) < 0); ++Y)
      c = D.charCodeAt(Y), E = c >> 8, j = c % 256, AA.push(j), AA.push(E);
    return AA;
  }
  function pA(D) {
    return n.toByteArray(H(D));
  }
  function M(D, l, c, E) {
    for (var j = 0; j < E && !(j + c >= l.length || j >= D.length); ++j)
      l[j + c] = D[j];
    return j;
  }
  function G(D, l) {
    return D instanceof l || D != null && D.constructor != null && D.constructor.name != null && D.constructor.name === l.name;
  }
  function v(D) {
    return D !== D;
  }
  var eA = (function() {
    for (var D = "0123456789abcdef", l = new Array(256), c = 0; c < 16; ++c)
      for (var E = c * 16, j = 0; j < 16; ++j) l[E + j] = D[c] + D[j];
    return l;
  })();
})), wl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = function() {
    if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
    if (typeof Symbol.iterator == "symbol") return !0;
    var u = {}, h = /* @__PURE__ */ Symbol("test"), f = Object(h);
    if (typeof h == "string" || Object.prototype.toString.call(h) !== "[object Symbol]" || Object.prototype.toString.call(f) !== "[object Symbol]") return !1;
    var a = 42;
    u[h] = a;
    for (var o in u) return !1;
    if (typeof Object.keys == "function" && Object.keys(u).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(u).length !== 0) return !1;
    var d = Object.getOwnPropertySymbols(u);
    if (d.length !== 1 || d[0] !== h || !Object.prototype.propertyIsEnumerable.call(u, h)) return !1;
    if (typeof Object.getOwnPropertyDescriptor == "function") {
      var U = Object.getOwnPropertyDescriptor(u, h);
      if (U.value !== a || U.enumerable !== !0) return !1;
    }
    return !0;
  };
})), Es = /* @__PURE__ */ FA(((A, n) => {
  var r = wl();
  n.exports = function() {
    return r() && !!Symbol.toStringTag;
  };
})), Bl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Object;
})), ag = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Error;
})), og = /* @__PURE__ */ FA(((A, n) => {
  n.exports = EvalError;
})), lg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = RangeError;
})), ug = /* @__PURE__ */ FA(((A, n) => {
  n.exports = ReferenceError;
})), ml = /* @__PURE__ */ FA(((A, n) => {
  n.exports = SyntaxError;
})), ei = /* @__PURE__ */ FA(((A, n) => {
  n.exports = TypeError;
})), cg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = URIError;
})), hg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.abs;
})), fg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.floor;
})), dg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.max;
})), pg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.min;
})), gg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.pow;
})), wg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Math.round;
})), Bg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Number.isNaN || function(u) {
    return u !== u;
  };
})), mg = /* @__PURE__ */ FA(((A, n) => {
  var r = Bg();
  n.exports = function(h) {
    return r(h) || h === 0 ? h : h < 0 ? -1 : 1;
  };
})), vg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Object.getOwnPropertyDescriptor;
})), zr = /* @__PURE__ */ FA(((A, n) => {
  var r = vg();
  if (r) try {
    r([], "length");
  } catch {
    r = null;
  }
  n.exports = r;
})), ti = /* @__PURE__ */ FA(((A, n) => {
  var r = Object.defineProperty || !1;
  if (r) try {
    r({}, "a", { value: 1 });
  } catch {
    r = !1;
  }
  n.exports = r;
})), yg = /* @__PURE__ */ FA(((A, n) => {
  var r = typeof Symbol < "u" && Symbol, u = wl();
  n.exports = function() {
    return typeof r != "function" || typeof Symbol != "function" || typeof r("foo") != "symbol" || typeof /* @__PURE__ */ Symbol("bar") != "symbol" ? !1 : u();
  };
})), vl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = typeof Reflect < "u" && Reflect.getPrototypeOf || null;
})), yl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Bl().getPrototypeOf || null;
})), Cg = /* @__PURE__ */ FA(((A, n) => {
  var r = "Function.prototype.bind called on incompatible ", u = Object.prototype.toString, h = Math.max, f = "[object Function]", a = function(Q, B) {
    for (var b = [], m = 0; m < Q.length; m += 1) b[m] = Q[m];
    for (var w = 0; w < B.length; w += 1) b[w + Q.length] = B[w];
    return b;
  }, o = function(Q, B) {
    for (var b = [], m = B || 0, w = 0; m < Q.length; m += 1, w += 1) b[w] = Q[m];
    return b;
  }, d = function(U, Q) {
    for (var B = "", b = 0; b < U.length; b += 1)
      B += U[b], b + 1 < U.length && (B += Q);
    return B;
  };
  n.exports = function(Q) {
    var B = this;
    if (typeof B != "function" || u.apply(B) !== f) throw new TypeError(r + B);
    for (var b = o(arguments, 1), m, w = function() {
      if (this instanceof m) {
        var N = B.apply(this, a(b, arguments));
        return Object(N) === N ? N : this;
      }
      return B.apply(Q, a(b, arguments));
    }, y = h(0, B.length - b.length), I = [], x = 0; x < y; x++) I[x] = "$" + x;
    if (m = Function("binder", "return function (" + d(I, ",") + "){ return binder.apply(this,arguments); }")(w), B.prototype) {
      var _ = function() {
      };
      _.prototype = B.prototype, m.prototype = new _(), _.prototype = null;
    }
    return m;
  };
})), Jr = /* @__PURE__ */ FA(((A, n) => {
  var r = Cg();
  n.exports = Function.prototype.bind || r;
})), Qs = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Function.prototype.call;
})), Us = /* @__PURE__ */ FA(((A, n) => {
  n.exports = Function.prototype.apply;
})), Fg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = typeof Reflect < "u" && Reflect && Reflect.apply;
})), Cl = /* @__PURE__ */ FA(((A, n) => {
  var r = Jr(), u = Us(), h = Qs();
  n.exports = Fg() || r.call(h, u);
})), bs = /* @__PURE__ */ FA(((A, n) => {
  var r = Jr(), u = ei(), h = Qs(), f = Cl();
  n.exports = function(o) {
    if (o.length < 1 || typeof o[0] != "function") throw new u("a function is required");
    return f(r, h, o);
  };
})), Eg = /* @__PURE__ */ FA(((A, n) => {
  var r = bs(), u = zr(), h;
  try {
    h = [].__proto__ === Array.prototype;
  } catch (d) {
    if (!d || typeof d != "object" || !("code" in d) || d.code !== "ERR_PROTO_ACCESS") throw d;
  }
  var f = !!h && u && u(Object.prototype, "__proto__"), a = Object, o = a.getPrototypeOf;
  n.exports = f && typeof f.get == "function" ? r([f.get]) : typeof o == "function" ? function(U) {
    return o(U == null ? U : a(U));
  } : !1;
})), Fl = /* @__PURE__ */ FA(((A, n) => {
  var r = vl(), u = yl(), h = Eg();
  n.exports = r ? function(a) {
    return r(a);
  } : u ? function(a) {
    if (!a || typeof a != "object" && typeof a != "function") throw new TypeError("getProto: not an object");
    return u(a);
  } : h ? function(a) {
    return h(a);
  } : null;
})), Qg = /* @__PURE__ */ FA(((A, n) => {
  var r = Function.prototype.call, u = Object.prototype.hasOwnProperty;
  n.exports = Jr().call(r, u);
})), El = /* @__PURE__ */ FA(((A, n) => {
  var r, u = Bl(), h = ag(), f = og(), a = lg(), o = ug(), d = ml(), U = ei(), Q = cg(), B = hg(), b = fg(), m = dg(), w = pg(), y = gg(), I = wg(), x = mg(), _ = Function, N = function(z) {
    try {
      return _('"use strict"; return (' + z + ").constructor;")();
    } catch {
    }
  }, O = zr(), F = ti(), g = function() {
    throw new U();
  }, R = O ? (function() {
    try {
      return arguments.callee, g;
    } catch {
      try {
        return O(arguments, "callee").get;
      } catch {
        return g;
      }
    }
  })() : g, V = yg()(), T = Fl(), $ = yl(), uA = vl(), k = Us(), q = Qs(), L = {}, Z = typeof Uint8Array > "u" || !T ? r : T(Uint8Array), lA = {
    __proto__: null,
    "%AggregateError%": typeof AggregateError > "u" ? r : AggregateError,
    "%Array%": Array,
    "%ArrayBuffer%": typeof ArrayBuffer > "u" ? r : ArrayBuffer,
    "%ArrayIteratorPrototype%": V && T ? T([][Symbol.iterator]()) : r,
    "%AsyncFromSyncIteratorPrototype%": r,
    "%AsyncFunction%": L,
    "%AsyncGenerator%": L,
    "%AsyncGeneratorFunction%": L,
    "%AsyncIteratorPrototype%": L,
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
    "%Error%": h,
    "%eval%": eval,
    "%EvalError%": f,
    "%Float16Array%": typeof Float16Array > "u" ? r : Float16Array,
    "%Float32Array%": typeof Float32Array > "u" ? r : Float32Array,
    "%Float64Array%": typeof Float64Array > "u" ? r : Float64Array,
    "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? r : FinalizationRegistry,
    "%Function%": _,
    "%GeneratorFunction%": L,
    "%Int8Array%": typeof Int8Array > "u" ? r : Int8Array,
    "%Int16Array%": typeof Int16Array > "u" ? r : Int16Array,
    "%Int32Array%": typeof Int32Array > "u" ? r : Int32Array,
    "%isFinite%": isFinite,
    "%isNaN%": isNaN,
    "%IteratorPrototype%": V && T ? T(T([][Symbol.iterator]())) : r,
    "%JSON%": typeof JSON == "object" ? JSON : r,
    "%Map%": typeof Map > "u" ? r : Map,
    "%MapIteratorPrototype%": typeof Map > "u" || !V || !T ? r : T((/* @__PURE__ */ new Map())[Symbol.iterator]()),
    "%Math%": Math,
    "%Number%": Number,
    "%Object%": u,
    "%Object.getOwnPropertyDescriptor%": O,
    "%parseFloat%": parseFloat,
    "%parseInt%": parseInt,
    "%Promise%": typeof Promise > "u" ? r : Promise,
    "%Proxy%": typeof Proxy > "u" ? r : Proxy,
    "%RangeError%": a,
    "%ReferenceError%": o,
    "%Reflect%": typeof Reflect > "u" ? r : Reflect,
    "%RegExp%": RegExp,
    "%Set%": typeof Set > "u" ? r : Set,
    "%SetIteratorPrototype%": typeof Set > "u" || !V || !T ? r : T((/* @__PURE__ */ new Set())[Symbol.iterator]()),
    "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? r : SharedArrayBuffer,
    "%String%": String,
    "%StringIteratorPrototype%": V && T ? T(""[Symbol.iterator]()) : r,
    "%Symbol%": V ? Symbol : r,
    "%SyntaxError%": d,
    "%ThrowTypeError%": R,
    "%TypedArray%": Z,
    "%TypeError%": U,
    "%Uint8Array%": typeof Uint8Array > "u" ? r : Uint8Array,
    "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? r : Uint8ClampedArray,
    "%Uint16Array%": typeof Uint16Array > "u" ? r : Uint16Array,
    "%Uint32Array%": typeof Uint32Array > "u" ? r : Uint32Array,
    "%URIError%": Q,
    "%WeakMap%": typeof WeakMap > "u" ? r : WeakMap,
    "%WeakRef%": typeof WeakRef > "u" ? r : WeakRef,
    "%WeakSet%": typeof WeakSet > "u" ? r : WeakSet,
    "%Function.prototype.call%": q,
    "%Function.prototype.apply%": k,
    "%Object.defineProperty%": F,
    "%Object.getPrototypeOf%": $,
    "%Math.abs%": B,
    "%Math.floor%": b,
    "%Math.max%": m,
    "%Math.min%": w,
    "%Math.pow%": y,
    "%Math.round%": I,
    "%Math.sign%": x,
    "%Reflect.getPrototypeOf%": uA
  };
  if (T) try {
    null.error;
  } catch (z) {
    lA["%Error.prototype%"] = T(T(z));
  }
  var rA = function z(pA) {
    var M;
    if (pA === "%AsyncFunction%") M = N("async function () {}");
    else if (pA === "%GeneratorFunction%") M = N("function* () {}");
    else if (pA === "%AsyncGeneratorFunction%") M = N("async function* () {}");
    else if (pA === "%AsyncGenerator%") {
      var G = z("%AsyncGeneratorFunction%");
      G && (M = G.prototype);
    } else if (pA === "%AsyncIteratorPrototype%") {
      var v = z("%AsyncGenerator%");
      v && T && (M = T(v.prototype));
    }
    return lA[pA] = M, M;
  }, vA = {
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
  }, sA = Jr(), dA = Qg(), tA = sA.call(q, Array.prototype.concat), P = sA.call(k, Array.prototype.splice), iA = sA.call(q, String.prototype.replace), aA = sA.call(q, String.prototype.slice), fA = sA.call(q, RegExp.prototype.exec), _A = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g, H = /\\(\\)?/g, C = function(pA) {
    var M = aA(pA, 0, 1), G = aA(pA, -1);
    if (M === "%" && G !== "%") throw new d("invalid intrinsic syntax, expected closing `%`");
    if (G === "%" && M !== "%") throw new d("invalid intrinsic syntax, expected opening `%`");
    var v = [];
    return iA(pA, _A, function(eA, D, l, c) {
      v[v.length] = l ? iA(c, H, "$1") : D || eA;
    }), v;
  }, J = function(pA, M) {
    var G = pA, v;
    if (dA(vA, G) && (v = vA[G], G = "%" + v[0] + "%"), dA(lA, G)) {
      var eA = lA[G];
      if (eA === L && (eA = rA(G)), typeof eA > "u" && !M) throw new U("intrinsic " + pA + " exists, but is not available. Please file an issue!");
      return {
        alias: v,
        name: G,
        value: eA
      };
    }
    throw new d("intrinsic " + pA + " does not exist!");
  };
  n.exports = function(pA, M) {
    if (typeof pA != "string" || pA.length === 0) throw new U("intrinsic name must be a non-empty string");
    if (arguments.length > 1 && typeof M != "boolean") throw new U('"allowMissing" argument must be a boolean');
    if (fA(/^%?[^%]*%?$/, pA) === null) throw new d("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
    var G = C(pA), v = G.length > 0 ? G[0] : "", eA = J("%" + v + "%", M), D = eA.name, l = eA.value, c = !1, E = eA.alias;
    E && (v = E[0], P(G, tA([0, 1], E)));
    for (var j = 1, AA = !0; j < G.length; j += 1) {
      var Y = G[j], gA = aA(Y, 0, 1), yA = aA(Y, -1);
      if ((gA === '"' || gA === "'" || gA === "`" || yA === '"' || yA === "'" || yA === "`") && gA !== yA) throw new d("property names with quotes must have matching quotes");
      if ((Y === "constructor" || !AA) && (c = !0), v += "." + Y, D = "%" + v + "%", dA(lA, D)) l = lA[D];
      else if (l != null) {
        if (!(Y in l)) {
          if (!M) throw new U("base intrinsic for " + pA + " exists, but the property is not available.");
          return;
        }
        if (O && j + 1 >= G.length) {
          var BA = O(l, Y);
          AA = !!BA, AA && "get" in BA && !("originalValue" in BA.get) ? l = BA.get : l = l[Y];
        } else
          AA = dA(l, Y), l = l[Y];
        AA && !c && (lA[D] = l);
      }
    }
    return l;
  };
})), Ql = /* @__PURE__ */ FA(((A, n) => {
  var r = El(), u = bs(), h = u([r("%String.prototype.indexOf%")]);
  n.exports = function(a, o) {
    var d = r(a, !!o);
    return typeof d == "function" && h(a, ".prototype.") > -1 ? u([d]) : d;
  };
})), Ug = /* @__PURE__ */ FA(((A, n) => {
  var r = Es()(), u = Ql()("Object.prototype.toString"), h = function(d) {
    return r && d && typeof d == "object" && Symbol.toStringTag in d ? !1 : u(d) === "[object Arguments]";
  }, f = function(d) {
    return h(d) ? !0 : d !== null && typeof d == "object" && "length" in d && typeof d.length == "number" && d.length >= 0 && u(d) !== "[object Array]" && "callee" in d && u(d.callee) === "[object Function]";
  }, a = (function() {
    return h(arguments);
  })();
  h.isLegacyArguments = f, n.exports = a ? h : f;
})), bg = /* @__PURE__ */ FA(((A, n) => {
  var r = Object.prototype.toString, u = Function.prototype.toString, h = /^\s*(?:function)?\*/, f = Es()(), a = Object.getPrototypeOf, o = function() {
    if (!f) return !1;
    try {
      return Function("return function*() {}")();
    } catch {
    }
  }, d;
  n.exports = function(Q) {
    if (typeof Q != "function") return !1;
    if (h.test(u.call(Q))) return !0;
    if (!f) return r.call(Q) === "[object GeneratorFunction]";
    if (!a) return !1;
    if (typeof d > "u") {
      var B = o();
      d = B ? a(B) : !1;
    }
    return a(Q) === d;
  };
})), Ig = /* @__PURE__ */ FA(((A, n) => {
  var r = Function.prototype.toString, u = typeof Reflect == "object" && Reflect !== null && Reflect.apply, h, f;
  if (typeof u == "function" && typeof Object.defineProperty == "function") try {
    h = Object.defineProperty({}, "length", { get: function() {
      throw f;
    } }), f = {}, u(function() {
      throw 42;
    }, null, h);
  } catch (O) {
    O !== f && (u = null);
  }
  else u = null;
  var a = /^\s*class\b/, o = function(F) {
    try {
      var g = r.call(F);
      return a.test(g);
    } catch {
      return !1;
    }
  }, d = function(F) {
    try {
      return o(F) ? !1 : (r.call(F), !0);
    } catch {
      return !1;
    }
  }, U = Object.prototype.toString, Q = "[object Object]", B = "[object Function]", b = "[object GeneratorFunction]", m = "[object HTMLAllCollection]", w = "[object HTML document.all class]", y = "[object HTMLCollection]", I = typeof Symbol == "function" && !!Symbol.toStringTag, x = !(0 in [,]), _ = function() {
    return !1;
  };
  if (typeof document == "object") {
    var N = document.all;
    U.call(N) === U.call(document.all) && (_ = function(F) {
      if ((x || !F) && (typeof F > "u" || typeof F == "object")) try {
        var g = U.call(F);
        return (g === m || g === w || g === y || g === Q) && F("") == null;
      } catch {
      }
      return !1;
    });
  }
  n.exports = u ? function(F) {
    if (_(F)) return !0;
    if (!F || typeof F != "function" && typeof F != "object") return !1;
    try {
      u(F, null, h);
    } catch (g) {
      if (g !== f) return !1;
    }
    return !o(F) && d(F);
  } : function(F) {
    if (_(F)) return !0;
    if (!F || typeof F != "function" && typeof F != "object") return !1;
    if (I) return d(F);
    if (o(F)) return !1;
    var g = U.call(F);
    return g !== B && g !== b && !/^\[object HTML/.test(g) ? !1 : d(F);
  };
})), _g = /* @__PURE__ */ FA(((A, n) => {
  var r = Ig(), u = Object.prototype.toString, h = Object.prototype.hasOwnProperty, f = function(Q, B, b) {
    for (var m = 0, w = Q.length; m < w; m++) h.call(Q, m) && (b == null ? B(Q[m], m, Q) : B.call(b, Q[m], m, Q));
  }, a = function(Q, B, b) {
    for (var m = 0, w = Q.length; m < w; m++) b == null ? B(Q.charAt(m), m, Q) : B.call(b, Q.charAt(m), m, Q);
  }, o = function(Q, B, b) {
    for (var m in Q) h.call(Q, m) && (b == null ? B(Q[m], m, Q) : B.call(b, Q[m], m, Q));
  };
  function d(U) {
    return u.call(U) === "[object Array]";
  }
  n.exports = function(Q, B, b) {
    if (!r(B)) throw new TypeError("iterator must be a function");
    var m;
    arguments.length >= 3 && (m = b), d(Q) ? f(Q, B, m) : typeof Q == "string" ? a(Q, B, m) : o(Q, B, m);
  };
})), xg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = [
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
})), Tg = /* @__PURE__ */ FA(((A, n) => {
  wr();
  var r = xg(), u = typeof globalThis > "u" ? me : globalThis;
  n.exports = function() {
    for (var f = [], a = 0; a < r.length; a++) typeof u[r[a]] == "function" && (f[f.length] = r[a]);
    return f;
  };
})), Sg = /* @__PURE__ */ FA(((A, n) => {
  var r = ti(), u = ml(), h = ei(), f = zr();
  n.exports = function(o, d, U) {
    if (!o || typeof o != "object" && typeof o != "function") throw new h("`obj` must be an object or a function`");
    if (typeof d != "string" && typeof d != "symbol") throw new h("`property` must be a string or a symbol`");
    if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new h("`nonEnumerable`, if provided, must be a boolean or null");
    if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new h("`nonWritable`, if provided, must be a boolean or null");
    if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new h("`nonConfigurable`, if provided, must be a boolean or null");
    if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new h("`loose`, if provided, must be a boolean");
    var Q = arguments.length > 3 ? arguments[3] : null, B = arguments.length > 4 ? arguments[4] : null, b = arguments.length > 5 ? arguments[5] : null, m = arguments.length > 6 ? arguments[6] : !1, w = !!f && f(o, d);
    if (r) r(o, d, {
      configurable: b === null && w ? w.configurable : !b,
      enumerable: Q === null && w ? w.enumerable : !Q,
      value: U,
      writable: B === null && w ? w.writable : !B
    });
    else if (m || !Q && !B && !b) o[d] = U;
    else throw new u("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
  };
})), Hg = /* @__PURE__ */ FA(((A, n) => {
  var r = ti(), u = function() {
    return !!r;
  };
  u.hasArrayLengthDefineBug = function() {
    if (!r) return null;
    try {
      return r([], "length", { value: 1 }).length !== 1;
    } catch {
      return !0;
    }
  }, n.exports = u;
})), Lg = /* @__PURE__ */ FA(((A, n) => {
  var r = El(), u = Sg(), h = Hg()(), f = zr(), a = ei(), o = r("%Math.floor%");
  n.exports = function(U, Q) {
    if (typeof U != "function") throw new a("`fn` is not a function");
    if (typeof Q != "number" || Q < 0 || Q > 4294967295 || o(Q) !== Q) throw new a("`length` must be a positive 32-bit integer");
    var B = arguments.length > 2 && !!arguments[2], b = !0, m = !0;
    if ("length" in U && f) {
      var w = f(U, "length");
      w && !w.configurable && (b = !1), w && !w.writable && (m = !1);
    }
    return (b || m || !B) && (h ? u(U, "length", Q, !0, !0) : u(U, "length", Q)), U;
  };
})), Dg = /* @__PURE__ */ FA(((A, n) => {
  var r = Jr(), u = Us(), h = Cl();
  n.exports = function() {
    return h(r, u, arguments);
  };
})), Rg = /* @__PURE__ */ FA(((A, n) => {
  var r = Lg(), u = ti(), h = bs(), f = Dg();
  n.exports = function(o) {
    var d = h(arguments), U = o.length - (arguments.length - 1);
    return r(d, 1 + (U > 0 ? U : 0), !0);
  }, u ? u(n.exports, "apply", { value: f }) : n.exports.apply = f;
})), Ul = /* @__PURE__ */ FA(((A, n) => {
  wr();
  var r = _g(), u = Tg(), h = Rg(), f = Ql(), a = zr(), o = Fl(), d = f("Object.prototype.toString"), U = Es()(), Q = typeof globalThis > "u" ? me : globalThis, B = u(), b = f("String.prototype.slice"), m = f("Array.prototype.indexOf", !0) || function(_, N) {
    for (var O = 0; O < _.length; O += 1) if (_[O] === N) return O;
    return -1;
  }, w = { __proto__: null };
  U && a && o ? r(B, function(x) {
    var _ = new Q[x]();
    if (Symbol.toStringTag in _ && o) {
      var N = o(_), O = a(N, Symbol.toStringTag);
      !O && N && (O = a(o(N), Symbol.toStringTag)), w["$" + x] = h(O.get);
    }
  }) : r(B, function(x) {
    var _ = new Q[x](), N = _.slice || _.set;
    N && (w["$" + x] = h(N));
  });
  var y = function(_) {
    var N = !1;
    return r(w, function(O, F) {
      if (!N) try {
        "$" + O(_) === F && (N = b(F, 1));
      } catch {
      }
    }), N;
  }, I = function(_) {
    var N = !1;
    return r(w, function(O, F) {
      if (!N) try {
        O(_), N = b(F, 1);
      } catch {
      }
    }), N;
  };
  n.exports = function(_) {
    if (!_ || typeof _ != "object") return !1;
    if (!U) {
      var N = b(d(_), 8, -1);
      return m(B, N) > -1 ? N : N !== "Object" ? !1 : I(_);
    }
    return a ? y(_) : null;
  };
})), Og = /* @__PURE__ */ FA(((A, n) => {
  var r = Ul();
  n.exports = function(h) {
    return !!r(h);
  };
})), Ng = /* @__PURE__ */ FA(((A) => {
  var n = Ug(), r = bg(), u = Ul(), h = Og();
  function f(E) {
    return E.call.bind(E);
  }
  var a = typeof BigInt < "u", o = typeof Symbol < "u", d = f(Object.prototype.toString), U = f(Number.prototype.valueOf), Q = f(String.prototype.valueOf), B = f(Boolean.prototype.valueOf);
  if (a) var b = f(BigInt.prototype.valueOf);
  if (o) var m = f(Symbol.prototype.valueOf);
  function w(E, j) {
    if (typeof E != "object") return !1;
    try {
      return j(E), !0;
    } catch {
      return !1;
    }
  }
  A.isArgumentsObject = n, A.isGeneratorFunction = r, A.isTypedArray = h;
  function y(E) {
    return typeof Promise < "u" && E instanceof Promise || E !== null && typeof E == "object" && typeof E.then == "function" && typeof E.catch == "function";
  }
  A.isPromise = y;
  function I(E) {
    return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(E) : h(E) || iA(E);
  }
  A.isArrayBufferView = I;
  function x(E) {
    return u(E) === "Uint8Array";
  }
  A.isUint8Array = x;
  function _(E) {
    return u(E) === "Uint8ClampedArray";
  }
  A.isUint8ClampedArray = _;
  function N(E) {
    return u(E) === "Uint16Array";
  }
  A.isUint16Array = N;
  function O(E) {
    return u(E) === "Uint32Array";
  }
  A.isUint32Array = O;
  function F(E) {
    return u(E) === "Int8Array";
  }
  A.isInt8Array = F;
  function g(E) {
    return u(E) === "Int16Array";
  }
  A.isInt16Array = g;
  function R(E) {
    return u(E) === "Int32Array";
  }
  A.isInt32Array = R;
  function V(E) {
    return u(E) === "Float32Array";
  }
  A.isFloat32Array = V;
  function T(E) {
    return u(E) === "Float64Array";
  }
  A.isFloat64Array = T;
  function $(E) {
    return u(E) === "BigInt64Array";
  }
  A.isBigInt64Array = $;
  function uA(E) {
    return u(E) === "BigUint64Array";
  }
  A.isBigUint64Array = uA;
  function k(E) {
    return d(E) === "[object Map]";
  }
  k.working = typeof Map < "u" && k(/* @__PURE__ */ new Map());
  function q(E) {
    return typeof Map > "u" ? !1 : k.working ? k(E) : E instanceof Map;
  }
  A.isMap = q;
  function L(E) {
    return d(E) === "[object Set]";
  }
  L.working = typeof Set < "u" && L(/* @__PURE__ */ new Set());
  function Z(E) {
    return typeof Set > "u" ? !1 : L.working ? L(E) : E instanceof Set;
  }
  A.isSet = Z;
  function lA(E) {
    return d(E) === "[object WeakMap]";
  }
  lA.working = typeof WeakMap < "u" && lA(/* @__PURE__ */ new WeakMap());
  function rA(E) {
    return typeof WeakMap > "u" ? !1 : lA.working ? lA(E) : E instanceof WeakMap;
  }
  A.isWeakMap = rA;
  function vA(E) {
    return d(E) === "[object WeakSet]";
  }
  vA.working = typeof WeakSet < "u" && vA(/* @__PURE__ */ new WeakSet());
  function sA(E) {
    return vA(E);
  }
  A.isWeakSet = sA;
  function dA(E) {
    return d(E) === "[object ArrayBuffer]";
  }
  dA.working = typeof ArrayBuffer < "u" && dA(/* @__PURE__ */ new ArrayBuffer());
  function tA(E) {
    return typeof ArrayBuffer > "u" ? !1 : dA.working ? dA(E) : E instanceof ArrayBuffer;
  }
  A.isArrayBuffer = tA;
  function P(E) {
    return d(E) === "[object DataView]";
  }
  P.working = typeof ArrayBuffer < "u" && typeof DataView < "u" && P(new DataView(/* @__PURE__ */ new ArrayBuffer(1), 0, 1));
  function iA(E) {
    return typeof DataView > "u" ? !1 : P.working ? P(E) : E instanceof DataView;
  }
  A.isDataView = iA;
  var aA = typeof SharedArrayBuffer < "u" ? SharedArrayBuffer : void 0;
  function fA(E) {
    return d(E) === "[object SharedArrayBuffer]";
  }
  function _A(E) {
    return typeof aA > "u" ? !1 : (typeof fA.working > "u" && (fA.working = fA(new aA())), fA.working ? fA(E) : E instanceof aA);
  }
  A.isSharedArrayBuffer = _A;
  function H(E) {
    return d(E) === "[object AsyncFunction]";
  }
  A.isAsyncFunction = H;
  function C(E) {
    return d(E) === "[object Map Iterator]";
  }
  A.isMapIterator = C;
  function J(E) {
    return d(E) === "[object Set Iterator]";
  }
  A.isSetIterator = J;
  function z(E) {
    return d(E) === "[object Generator]";
  }
  A.isGeneratorObject = z;
  function pA(E) {
    return d(E) === "[object WebAssembly.Module]";
  }
  A.isWebAssemblyCompiledModule = pA;
  function M(E) {
    return w(E, U);
  }
  A.isNumberObject = M;
  function G(E) {
    return w(E, Q);
  }
  A.isStringObject = G;
  function v(E) {
    return w(E, B);
  }
  A.isBooleanObject = v;
  function eA(E) {
    return a && w(E, b);
  }
  A.isBigIntObject = eA;
  function D(E) {
    return o && w(E, m);
  }
  A.isSymbolObject = D;
  function l(E) {
    return M(E) || G(E) || v(E) || eA(E) || D(E);
  }
  A.isBoxedPrimitive = l;
  function c(E) {
    return typeof Uint8Array < "u" && (tA(E) || _A(E));
  }
  A.isAnyArrayBuffer = c, [
    "isProxy",
    "isExternal",
    "isModuleNamespaceObject"
  ].forEach(function(E) {
    Object.defineProperty(A, E, {
      enumerable: !1,
      value: function() {
        throw new Error(E + " is not supported in userland");
      }
    });
  });
})), kg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = function(u) {
    return u && typeof u == "object" && typeof u.copy == "function" && typeof u.fill == "function" && typeof u.readUInt8 == "function";
  };
})), bl = /* @__PURE__ */ FA(((A) => {
  Ct();
  var n = Object.getOwnPropertyDescriptors || function(iA) {
    for (var aA = Object.keys(iA), fA = {}, _A = 0; _A < aA.length; _A++) fA[aA[_A]] = Object.getOwnPropertyDescriptor(iA, aA[_A]);
    return fA;
  }, r = /%[sdj%]/g;
  A.format = function(P) {
    if (!F(P)) {
      for (var iA = [], aA = 0; aA < arguments.length; aA++) iA.push(a(arguments[aA]));
      return iA.join(" ");
    }
    for (var aA = 1, fA = arguments, _A = fA.length, H = String(P).replace(r, function(J) {
      if (J === "%%") return "%";
      if (aA >= _A) return J;
      switch (J) {
        case "%s":
          return String(fA[aA++]);
        case "%d":
          return Number(fA[aA++]);
        case "%j":
          try {
            return JSON.stringify(fA[aA++]);
          } catch {
            return "[Circular]";
          }
        default:
          return J;
      }
    }), C = fA[aA]; aA < _A; C = fA[++aA]) _(C) || !T(C) ? H += " " + C : H += " " + a(C);
    return H;
  }, A.deprecate = function(P, iA) {
    if (typeof MA < "u" && MA.noDeprecation === !0) return P;
    if (typeof MA > "u") return function() {
      return A.deprecate(P, iA).apply(this, arguments);
    };
    var aA = !1;
    function fA() {
      if (!aA) {
        if (MA.throwDeprecation) throw new Error(iA);
        MA.traceDeprecation ? console.trace(iA) : console.error(iA), aA = !0;
      }
      return P.apply(this, arguments);
    }
    return fA;
  };
  var u = {}, h = /^$/;
  if (MA.env.NODE_DEBUG) {
    var f = MA.env.NODE_DEBUG;
    f = f.replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, ".*").replace(/,/g, "$|^").toUpperCase(), h = new RegExp("^" + f + "$", "i");
  }
  A.debuglog = function(P) {
    if (P = P.toUpperCase(), !u[P]) if (h.test(P)) {
      var iA = MA.pid;
      u[P] = function() {
        var aA = A.format.apply(A, arguments);
        console.error("%s %d: %s", P, iA, aA);
      };
    } else u[P] = function() {
    };
    return u[P];
  };
  function a(P, iA) {
    var aA = {
      seen: [],
      stylize: d
    };
    return arguments.length >= 3 && (aA.depth = arguments[2]), arguments.length >= 4 && (aA.colors = arguments[3]), x(iA) ? aA.showHidden = iA : iA && A._extend(aA, iA), R(aA.showHidden) && (aA.showHidden = !1), R(aA.depth) && (aA.depth = 2), R(aA.colors) && (aA.colors = !1), R(aA.customInspect) && (aA.customInspect = !0), aA.colors && (aA.stylize = o), Q(aA, P, aA.depth);
  }
  A.inspect = a, a.colors = {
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
  }, a.styles = {
    special: "cyan",
    number: "yellow",
    boolean: "yellow",
    undefined: "grey",
    null: "bold",
    string: "green",
    date: "magenta",
    regexp: "red"
  };
  function o(P, iA) {
    var aA = a.styles[iA];
    return aA ? "\x1B[" + a.colors[aA][0] + "m" + P + "\x1B[" + a.colors[aA][1] + "m" : P;
  }
  function d(P, iA) {
    return P;
  }
  function U(P) {
    var iA = {};
    return P.forEach(function(aA, fA) {
      iA[aA] = !0;
    }), iA;
  }
  function Q(P, iA, aA) {
    if (P.customInspect && iA && k(iA.inspect) && iA.inspect !== A.inspect && !(iA.constructor && iA.constructor.prototype === iA)) {
      var fA = iA.inspect(aA, P);
      return F(fA) || (fA = Q(P, fA, aA)), fA;
    }
    var _A = B(P, iA);
    if (_A) return _A;
    var H = Object.keys(iA), C = U(H);
    if (P.showHidden && (H = Object.getOwnPropertyNames(iA)), uA(iA) && (H.indexOf("message") >= 0 || H.indexOf("description") >= 0)) return b(iA);
    if (H.length === 0) {
      if (k(iA)) {
        var J = iA.name ? ": " + iA.name : "";
        return P.stylize("[Function" + J + "]", "special");
      }
      if (V(iA)) return P.stylize(RegExp.prototype.toString.call(iA), "regexp");
      if ($(iA)) return P.stylize(Date.prototype.toString.call(iA), "date");
      if (uA(iA)) return b(iA);
    }
    var z = "", pA = !1, M = ["{", "}"];
    if (I(iA) && (pA = !0, M = ["[", "]"]), k(iA) && (z = " [Function" + (iA.name ? ": " + iA.name : "") + "]"), V(iA) && (z = " " + RegExp.prototype.toString.call(iA)), $(iA) && (z = " " + Date.prototype.toUTCString.call(iA)), uA(iA) && (z = " " + b(iA)), H.length === 0 && (!pA || iA.length == 0)) return M[0] + z + M[1];
    if (aA < 0) return V(iA) ? P.stylize(RegExp.prototype.toString.call(iA), "regexp") : P.stylize("[Object]", "special");
    P.seen.push(iA);
    var G;
    return pA ? G = m(P, iA, aA, C, H) : G = H.map(function(v) {
      return w(P, iA, aA, C, v, pA);
    }), P.seen.pop(), y(G, z, M);
  }
  function B(P, iA) {
    if (R(iA)) return P.stylize("undefined", "undefined");
    if (F(iA)) {
      var aA = "'" + JSON.stringify(iA).replace(/^"|"$/g, "").replace(/'/g, "\\'").replace(/\\"/g, '"') + "'";
      return P.stylize(aA, "string");
    }
    if (O(iA)) return P.stylize("" + iA, "number");
    if (x(iA)) return P.stylize("" + iA, "boolean");
    if (_(iA)) return P.stylize("null", "null");
  }
  function b(P) {
    return "[" + Error.prototype.toString.call(P) + "]";
  }
  function m(P, iA, aA, fA, _A) {
    for (var H = [], C = 0, J = iA.length; C < J; ++C) vA(iA, String(C)) ? H.push(w(P, iA, aA, fA, String(C), !0)) : H.push("");
    return _A.forEach(function(z) {
      z.match(/^\d+$/) || H.push(w(P, iA, aA, fA, z, !0));
    }), H;
  }
  function w(P, iA, aA, fA, _A, H) {
    var C, J, z = Object.getOwnPropertyDescriptor(iA, _A) || { value: iA[_A] };
    if (z.get ? z.set ? J = P.stylize("[Getter/Setter]", "special") : J = P.stylize("[Getter]", "special") : z.set && (J = P.stylize("[Setter]", "special")), vA(fA, _A) || (C = "[" + _A + "]"), J || (P.seen.indexOf(z.value) < 0 ? (_(aA) ? J = Q(P, z.value, null) : J = Q(P, z.value, aA - 1), J.indexOf(`
`) > -1 && (H ? J = J.split(`
`).map(function(pA) {
      return "  " + pA;
    }).join(`
`).slice(2) : J = `
` + J.split(`
`).map(function(pA) {
      return "   " + pA;
    }).join(`
`))) : J = P.stylize("[Circular]", "special")), R(C)) {
      if (H && _A.match(/^\d+$/)) return J;
      C = JSON.stringify("" + _A), C.match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/) ? (C = C.slice(1, -1), C = P.stylize(C, "name")) : (C = C.replace(/'/g, "\\'").replace(/\\"/g, '"').replace(/(^"|"$)/g, "'"), C = P.stylize(C, "string"));
    }
    return C + ": " + J;
  }
  function y(P, iA, aA) {
    var fA = 0;
    return P.reduce(function(_A, H) {
      return fA++, H.indexOf(`
`) >= 0 && fA++, _A + H.replace(/\u001b\[\d\d?m/g, "").length + 1;
    }, 0) > 60 ? aA[0] + (iA === "" ? "" : iA + `
 `) + " " + P.join(`,
  `) + " " + aA[1] : aA[0] + iA + " " + P.join(", ") + " " + aA[1];
  }
  A.types = Ng();
  function I(P) {
    return Array.isArray(P);
  }
  A.isArray = I;
  function x(P) {
    return typeof P == "boolean";
  }
  A.isBoolean = x;
  function _(P) {
    return P === null;
  }
  A.isNull = _;
  function N(P) {
    return P == null;
  }
  A.isNullOrUndefined = N;
  function O(P) {
    return typeof P == "number";
  }
  A.isNumber = O;
  function F(P) {
    return typeof P == "string";
  }
  A.isString = F;
  function g(P) {
    return typeof P == "symbol";
  }
  A.isSymbol = g;
  function R(P) {
    return P === void 0;
  }
  A.isUndefined = R;
  function V(P) {
    return T(P) && L(P) === "[object RegExp]";
  }
  A.isRegExp = V, A.types.isRegExp = V;
  function T(P) {
    return typeof P == "object" && P !== null;
  }
  A.isObject = T;
  function $(P) {
    return T(P) && L(P) === "[object Date]";
  }
  A.isDate = $, A.types.isDate = $;
  function uA(P) {
    return T(P) && (L(P) === "[object Error]" || P instanceof Error);
  }
  A.isError = uA, A.types.isNativeError = uA;
  function k(P) {
    return typeof P == "function";
  }
  A.isFunction = k;
  function q(P) {
    return P === null || typeof P == "boolean" || typeof P == "number" || typeof P == "string" || typeof P == "symbol" || typeof P > "u";
  }
  A.isPrimitive = q, A.isBuffer = kg();
  function L(P) {
    return Object.prototype.toString.call(P);
  }
  function Z(P) {
    return P < 10 ? "0" + P.toString(10) : P.toString(10);
  }
  var lA = [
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
  function rA() {
    var P = /* @__PURE__ */ new Date(), iA = [
      Z(P.getHours()),
      Z(P.getMinutes()),
      Z(P.getSeconds())
    ].join(":");
    return [
      P.getDate(),
      lA[P.getMonth()],
      iA
    ].join(" ");
  }
  A.log = function() {
    console.log("%s - %s", rA(), A.format.apply(A, arguments));
  }, A.inherits = yt(), A._extend = function(P, iA) {
    if (!iA || !T(iA)) return P;
    for (var aA = Object.keys(iA), fA = aA.length; fA--; ) P[aA[fA]] = iA[aA[fA]];
    return P;
  };
  function vA(P, iA) {
    return Object.prototype.hasOwnProperty.call(P, iA);
  }
  var sA = typeof Symbol < "u" ? /* @__PURE__ */ Symbol("util.promisify.custom") : void 0;
  A.promisify = function(iA) {
    if (typeof iA != "function") throw new TypeError('The "original" argument must be of type Function');
    if (sA && iA[sA]) {
      var aA = iA[sA];
      if (typeof aA != "function") throw new TypeError('The "util.promisify.custom" argument must be of type Function');
      return Object.defineProperty(aA, sA, {
        value: aA,
        enumerable: !1,
        writable: !1,
        configurable: !0
      }), aA;
    }
    function aA() {
      for (var fA, _A, H = new Promise(function(z, pA) {
        fA = z, _A = pA;
      }), C = [], J = 0; J < arguments.length; J++) C.push(arguments[J]);
      C.push(function(z, pA) {
        z ? _A(z) : fA(pA);
      });
      try {
        iA.apply(this, C);
      } catch (z) {
        _A(z);
      }
      return H;
    }
    return Object.setPrototypeOf(aA, Object.getPrototypeOf(iA)), sA && Object.defineProperty(aA, sA, {
      value: aA,
      enumerable: !1,
      writable: !1,
      configurable: !0
    }), Object.defineProperties(aA, n(iA));
  }, A.promisify.custom = sA;
  function dA(P, iA) {
    if (!P) {
      var aA = /* @__PURE__ */ new Error("Promise was rejected with a falsy value");
      aA.reason = P, P = aA;
    }
    return iA(P);
  }
  function tA(P) {
    if (typeof P != "function") throw new TypeError('The "original" argument must be of type Function');
    function iA() {
      for (var aA = [], fA = 0; fA < arguments.length; fA++) aA.push(arguments[fA]);
      var _A = aA.pop();
      if (typeof _A != "function") throw new TypeError("The last argument must be of type Function");
      var H = this, C = function() {
        return _A.apply(H, arguments);
      };
      P.apply(this, aA).then(function(J) {
        MA.nextTick(C.bind(null, null, J));
      }, function(J) {
        MA.nextTick(dA.bind(null, J, C));
      });
    }
    return Object.setPrototypeOf(iA, Object.getPrototypeOf(P)), Object.defineProperties(iA, n(P)), iA;
  }
  A.callbackify = tA;
})), Kg = /* @__PURE__ */ FA(((A, n) => {
  function r(w, y) {
    var I = Object.keys(w);
    if (Object.getOwnPropertySymbols) {
      var x = Object.getOwnPropertySymbols(w);
      y && (x = x.filter(function(_) {
        return Object.getOwnPropertyDescriptor(w, _).enumerable;
      })), I.push.apply(I, x);
    }
    return I;
  }
  function u(w) {
    for (var y = 1; y < arguments.length; y++) {
      var I = arguments[y] != null ? arguments[y] : {};
      y % 2 ? r(Object(I), !0).forEach(function(x) {
        h(w, x, I[x]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(w, Object.getOwnPropertyDescriptors(I)) : r(Object(I)).forEach(function(x) {
        Object.defineProperty(w, x, Object.getOwnPropertyDescriptor(I, x));
      });
    }
    return w;
  }
  function h(w, y, I) {
    return y = d(y), y in w ? Object.defineProperty(w, y, {
      value: I,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : w[y] = I, w;
  }
  function f(w, y) {
    if (!(w instanceof y)) throw new TypeError("Cannot call a class as a function");
  }
  function a(w, y) {
    for (var I = 0; I < y.length; I++) {
      var x = y[I];
      x.enumerable = x.enumerable || !1, x.configurable = !0, "value" in x && (x.writable = !0), Object.defineProperty(w, d(x.key), x);
    }
  }
  function o(w, y, I) {
    return y && a(w.prototype, y), I && a(w, I), Object.defineProperty(w, "prototype", { writable: !1 }), w;
  }
  function d(w) {
    var y = U(w, "string");
    return typeof y == "symbol" ? y : String(y);
  }
  function U(w, y) {
    if (typeof w != "object" || w === null) return w;
    var I = w[Symbol.toPrimitive];
    if (I !== void 0) {
      var x = I.call(w, y || "default");
      if (typeof x != "object") return x;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (y === "string" ? String : Number)(w);
  }
  var Q = Ai().Buffer, B = bl().inspect, b = B && B.custom || "inspect";
  function m(w, y, I) {
    Q.prototype.copy.call(w, y, I);
  }
  n.exports = /* @__PURE__ */ (function() {
    function w() {
      f(this, w), this.head = null, this.tail = null, this.length = 0;
    }
    return o(w, [
      {
        key: "push",
        value: function(I) {
          var x = {
            data: I,
            next: null
          };
          this.length > 0 ? this.tail.next = x : this.head = x, this.tail = x, ++this.length;
        }
      },
      {
        key: "unshift",
        value: function(I) {
          var x = {
            data: I,
            next: this.head
          };
          this.length === 0 && (this.tail = x), this.head = x, ++this.length;
        }
      },
      {
        key: "shift",
        value: function() {
          if (this.length !== 0) {
            var I = this.head.data;
            return this.length === 1 ? this.head = this.tail = null : this.head = this.head.next, --this.length, I;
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
        value: function(I) {
          if (this.length === 0) return "";
          for (var x = this.head, _ = "" + x.data; x = x.next; ) _ += I + x.data;
          return _;
        }
      },
      {
        key: "concat",
        value: function(I) {
          if (this.length === 0) return Q.alloc(0);
          for (var x = Q.allocUnsafe(I >>> 0), _ = this.head, N = 0; _; )
            m(_.data, x, N), N += _.data.length, _ = _.next;
          return x;
        }
      },
      {
        key: "consume",
        value: function(I, x) {
          var _;
          return I < this.head.data.length ? (_ = this.head.data.slice(0, I), this.head.data = this.head.data.slice(I)) : I === this.head.data.length ? _ = this.shift() : _ = x ? this._getString(I) : this._getBuffer(I), _;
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
        value: function(I) {
          var x = this.head, _ = 1, N = x.data;
          for (I -= N.length; x = x.next; ) {
            var O = x.data, F = I > O.length ? O.length : I;
            if (F === O.length ? N += O : N += O.slice(0, I), I -= F, I === 0) {
              F === O.length ? (++_, x.next ? this.head = x.next : this.head = this.tail = null) : (this.head = x, x.data = O.slice(F));
              break;
            }
            ++_;
          }
          return this.length -= _, N;
        }
      },
      {
        key: "_getBuffer",
        value: function(I) {
          var x = Q.allocUnsafe(I), _ = this.head, N = 1;
          for (_.data.copy(x), I -= _.data.length; _ = _.next; ) {
            var O = _.data, F = I > O.length ? O.length : I;
            if (O.copy(x, x.length - I, 0, F), I -= F, I === 0) {
              F === O.length ? (++N, _.next ? this.head = _.next : this.head = this.tail = null) : (this.head = _, _.data = O.slice(F));
              break;
            }
            ++N;
          }
          return this.length -= N, x;
        }
      },
      {
        key: b,
        value: function(I, x) {
          return B(this, u(u({}, x), {}, {
            depth: 0,
            customInspect: !1
          }));
        }
      }
    ]), w;
  })();
})), Il = /* @__PURE__ */ FA(((A, n) => {
  Ct();
  function r(d, U) {
    var Q = this, B = this._readableState && this._readableState.destroyed, b = this._writableState && this._writableState.destroyed;
    return B || b ? (U ? U(d) : d && (this._writableState ? this._writableState.errorEmitted || (this._writableState.errorEmitted = !0, MA.nextTick(a, this, d)) : MA.nextTick(a, this, d)), this) : (this._readableState && (this._readableState.destroyed = !0), this._writableState && (this._writableState.destroyed = !0), this._destroy(d || null, function(m) {
      !U && m ? Q._writableState ? Q._writableState.errorEmitted ? MA.nextTick(h, Q) : (Q._writableState.errorEmitted = !0, MA.nextTick(u, Q, m)) : MA.nextTick(u, Q, m) : U ? (MA.nextTick(h, Q), U(m)) : MA.nextTick(h, Q);
    }), this);
  }
  function u(d, U) {
    a(d, U), h(d);
  }
  function h(d) {
    d._writableState && !d._writableState.emitClose || d._readableState && !d._readableState.emitClose || d.emit("close");
  }
  function f() {
    this._readableState && (this._readableState.destroyed = !1, this._readableState.reading = !1, this._readableState.ended = !1, this._readableState.endEmitted = !1), this._writableState && (this._writableState.destroyed = !1, this._writableState.ended = !1, this._writableState.ending = !1, this._writableState.finalCalled = !1, this._writableState.prefinished = !1, this._writableState.finished = !1, this._writableState.errorEmitted = !1);
  }
  function a(d, U) {
    d.emit("error", U);
  }
  function o(d, U) {
    var Q = d._readableState, B = d._writableState;
    Q && Q.autoDestroy || B && B.autoDestroy ? d.destroy(U) : d.emit("error", U);
  }
  n.exports = {
    destroy: r,
    undestroy: f,
    errorOrDestroy: o
  };
})), Br = /* @__PURE__ */ FA(((A, n) => {
  function r(U, Q) {
    U.prototype = Object.create(Q.prototype), U.prototype.constructor = U, U.__proto__ = Q;
  }
  var u = {};
  function h(U, Q, B) {
    B || (B = Error);
    function b(w, y, I) {
      return typeof Q == "string" ? Q : Q(w, y, I);
    }
    var m = /* @__PURE__ */ (function(w) {
      r(y, w);
      function y(I, x, _) {
        return w.call(this, b(I, x, _)) || this;
      }
      return y;
    })(B);
    m.prototype.name = B.name, m.prototype.code = U, u[U] = m;
  }
  function f(U, Q) {
    if (Array.isArray(U)) {
      var B = U.length;
      return U = U.map(function(b) {
        return String(b);
      }), B > 2 ? "one of ".concat(Q, " ").concat(U.slice(0, B - 1).join(", "), ", or ") + U[B - 1] : B === 2 ? "one of ".concat(Q, " ").concat(U[0], " or ").concat(U[1]) : "of ".concat(Q, " ").concat(U[0]);
    } else return "of ".concat(Q, " ").concat(String(U));
  }
  function a(U, Q, B) {
    return U.substr(!B || B < 0 ? 0 : +B, Q.length) === Q;
  }
  function o(U, Q, B) {
    return (B === void 0 || B > U.length) && (B = U.length), U.substring(B - Q.length, B) === Q;
  }
  function d(U, Q, B) {
    return typeof B != "number" && (B = 0), B + Q.length > U.length ? !1 : U.indexOf(Q, B) !== -1;
  }
  h("ERR_INVALID_OPT_VALUE", function(U, Q) {
    return 'The value "' + Q + '" is invalid for option "' + U + '"';
  }, TypeError), h("ERR_INVALID_ARG_TYPE", function(U, Q, B) {
    var b;
    typeof Q == "string" && a(Q, "not ") ? (b = "must not be", Q = Q.replace(/^not /, "")) : b = "must be";
    var m;
    if (o(U, " argument")) m = "The ".concat(U, " ").concat(b, " ").concat(f(Q, "type"));
    else {
      var w = d(U, ".") ? "property" : "argument";
      m = 'The "'.concat(U, '" ').concat(w, " ").concat(b, " ").concat(f(Q, "type"));
    }
    return m += ". Received type ".concat(typeof B), m;
  }, TypeError), h("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF"), h("ERR_METHOD_NOT_IMPLEMENTED", function(U) {
    return "The " + U + " method is not implemented";
  }), h("ERR_STREAM_PREMATURE_CLOSE", "Premature close"), h("ERR_STREAM_DESTROYED", function(U) {
    return "Cannot call " + U + " after a stream was destroyed";
  }), h("ERR_MULTIPLE_CALLBACK", "Callback called multiple times"), h("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable"), h("ERR_STREAM_WRITE_AFTER_END", "write after end"), h("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError), h("ERR_UNKNOWN_ENCODING", function(U) {
    return "Unknown encoding: " + U;
  }, TypeError), h("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event"), n.exports.codes = u;
})), _l = /* @__PURE__ */ FA(((A, n) => {
  var r = Br().codes.ERR_INVALID_OPT_VALUE;
  function u(f, a, o) {
    return f.highWaterMark != null ? f.highWaterMark : a ? f[o] : null;
  }
  function h(f, a, o, d) {
    var U = u(a, d, o);
    if (U != null) {
      if (!(isFinite(U) && Math.floor(U) === U) || U < 0) throw new r(d ? o : "highWaterMark", U);
      return Math.floor(U);
    }
    return f.objectMode ? 16 : 16 * 1024;
  }
  n.exports = { getHighWaterMark: h };
})), Mg = /* @__PURE__ */ FA(((A, n) => {
  wr(), n.exports = r;
  function r(h, f) {
    if (u("noDeprecation")) return h;
    var a = !1;
    function o() {
      if (!a) {
        if (u("throwDeprecation")) throw new Error(f);
        u("traceDeprecation") ? console.trace(f) : console.warn(f), a = !0;
      }
      return h.apply(this, arguments);
    }
    return o;
  }
  function u(h) {
    try {
      if (!me.localStorage) return !1;
    } catch {
      return !1;
    }
    var f = me.localStorage[h];
    return f == null ? !1 : String(f).toLowerCase() === "true";
  }
})), xl = /* @__PURE__ */ FA(((A, n) => {
  wr(), Ct(), n.exports = T;
  function r(H) {
    var C = this;
    this.next = null, this.entry = null, this.finish = function() {
      _A(C, H);
    };
  }
  var u;
  T.WritableState = R;
  var h = { deprecate: Mg() }, f = gl(), a = Ai().Buffer, o = (typeof me < "u" ? me : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function d(H) {
    return a.from(H);
  }
  function U(H) {
    return a.isBuffer(H) || H instanceof o;
  }
  var Q = Il(), B = _l().getHighWaterMark, b = Br().codes, m = b.ERR_INVALID_ARG_TYPE, w = b.ERR_METHOD_NOT_IMPLEMENTED, y = b.ERR_MULTIPLE_CALLBACK, I = b.ERR_STREAM_CANNOT_PIPE, x = b.ERR_STREAM_DESTROYED, _ = b.ERR_STREAM_NULL_VALUES, N = b.ERR_STREAM_WRITE_AFTER_END, O = b.ERR_UNKNOWN_ENCODING, F = Q.errorOrDestroy;
  yt()(T, f);
  function g() {
  }
  function R(H, C, J) {
    u = u || hr(), H = H || {}, typeof J != "boolean" && (J = C instanceof u), this.objectMode = !!H.objectMode, J && (this.objectMode = this.objectMode || !!H.writableObjectMode), this.highWaterMark = B(this, H, "writableHighWaterMark", J), this.finalCalled = !1, this.needDrain = !1, this.ending = !1, this.ended = !1, this.finished = !1, this.destroyed = !1;
    var z = H.decodeStrings === !1;
    this.decodeStrings = !z, this.defaultEncoding = H.defaultEncoding || "utf8", this.length = 0, this.writing = !1, this.corked = 0, this.sync = !0, this.bufferProcessing = !1, this.onwrite = function(pA) {
      rA(C, pA);
    }, this.writecb = null, this.writelen = 0, this.bufferedRequest = null, this.lastBufferedRequest = null, this.pendingcb = 0, this.prefinished = !1, this.errorEmitted = !1, this.emitClose = H.emitClose !== !1, this.autoDestroy = !!H.autoDestroy, this.bufferedRequestCount = 0, this.corkedRequestsFree = new r(this);
  }
  R.prototype.getBuffer = function() {
    for (var C = this.bufferedRequest, J = []; C; )
      J.push(C), C = C.next;
    return J;
  }, (function() {
    try {
      Object.defineProperty(R.prototype, "buffer", { get: h.deprecate(function() {
        return this.getBuffer();
      }, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003") });
    } catch {
    }
  })();
  var V;
  typeof Symbol == "function" && Symbol.hasInstance && typeof Function.prototype[Symbol.hasInstance] == "function" ? (V = Function.prototype[Symbol.hasInstance], Object.defineProperty(T, Symbol.hasInstance, { value: function(C) {
    return V.call(this, C) ? !0 : this !== T ? !1 : C && C._writableState instanceof R;
  } })) : V = function(C) {
    return C instanceof this;
  };
  function T(H) {
    u = u || hr();
    var C = this instanceof u;
    if (!C && !V.call(T, this)) return new T(H);
    this._writableState = new R(H, this, C), this.writable = !0, H && (typeof H.write == "function" && (this._write = H.write), typeof H.writev == "function" && (this._writev = H.writev), typeof H.destroy == "function" && (this._destroy = H.destroy), typeof H.final == "function" && (this._final = H.final)), f.call(this);
  }
  T.prototype.pipe = function() {
    F(this, new I());
  };
  function $(H, C) {
    var J = new N();
    F(H, J), MA.nextTick(C, J);
  }
  function uA(H, C, J, z) {
    var pA;
    return J === null ? pA = new _() : typeof J != "string" && !C.objectMode && (pA = new m("chunk", ["string", "Buffer"], J)), pA ? (F(H, pA), MA.nextTick(z, pA), !1) : !0;
  }
  T.prototype.write = function(H, C, J) {
    var z = this._writableState, pA = !1, M = !z.objectMode && U(H);
    return M && !a.isBuffer(H) && (H = d(H)), typeof C == "function" && (J = C, C = null), M ? C = "buffer" : C || (C = z.defaultEncoding), typeof J != "function" && (J = g), z.ending ? $(this, J) : (M || uA(this, z, H, J)) && (z.pendingcb++, pA = q(this, z, M, H, C, J)), pA;
  }, T.prototype.cork = function() {
    this._writableState.corked++;
  }, T.prototype.uncork = function() {
    var H = this._writableState;
    H.corked && (H.corked--, !H.writing && !H.corked && !H.bufferProcessing && H.bufferedRequest && dA(this, H));
  }, T.prototype.setDefaultEncoding = function(C) {
    if (typeof C == "string" && (C = C.toLowerCase()), !([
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
    ].indexOf((C + "").toLowerCase()) > -1)) throw new O(C);
    return this._writableState.defaultEncoding = C, this;
  }, Object.defineProperty(T.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  });
  function k(H, C, J) {
    return !H.objectMode && H.decodeStrings !== !1 && typeof C == "string" && (C = a.from(C, J)), C;
  }
  Object.defineProperty(T.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  });
  function q(H, C, J, z, pA, M) {
    if (!J) {
      var G = k(C, z, pA);
      z !== G && (J = !0, pA = "buffer", z = G);
    }
    var v = C.objectMode ? 1 : z.length;
    C.length += v;
    var eA = C.length < C.highWaterMark;
    if (eA || (C.needDrain = !0), C.writing || C.corked) {
      var D = C.lastBufferedRequest;
      C.lastBufferedRequest = {
        chunk: z,
        encoding: pA,
        isBuf: J,
        callback: M,
        next: null
      }, D ? D.next = C.lastBufferedRequest : C.bufferedRequest = C.lastBufferedRequest, C.bufferedRequestCount += 1;
    } else L(H, C, !1, v, z, pA, M);
    return eA;
  }
  function L(H, C, J, z, pA, M, G) {
    C.writelen = z, C.writecb = G, C.writing = !0, C.sync = !0, C.destroyed ? C.onwrite(new x("write")) : J ? H._writev(pA, C.onwrite) : H._write(pA, M, C.onwrite), C.sync = !1;
  }
  function Z(H, C, J, z, pA) {
    --C.pendingcb, J ? (MA.nextTick(pA, z), MA.nextTick(aA, H, C), H._writableState.errorEmitted = !0, F(H, z)) : (pA(z), H._writableState.errorEmitted = !0, F(H, z), aA(H, C));
  }
  function lA(H) {
    H.writing = !1, H.writecb = null, H.length -= H.writelen, H.writelen = 0;
  }
  function rA(H, C) {
    var J = H._writableState, z = J.sync, pA = J.writecb;
    if (typeof pA != "function") throw new y();
    if (lA(J), C) Z(H, J, z, C, pA);
    else {
      var M = tA(J) || H.destroyed;
      !M && !J.corked && !J.bufferProcessing && J.bufferedRequest && dA(H, J), z ? MA.nextTick(vA, H, J, M, pA) : vA(H, J, M, pA);
    }
  }
  function vA(H, C, J, z) {
    J || sA(H, C), C.pendingcb--, z(), aA(H, C);
  }
  function sA(H, C) {
    C.length === 0 && C.needDrain && (C.needDrain = !1, H.emit("drain"));
  }
  function dA(H, C) {
    C.bufferProcessing = !0;
    var J = C.bufferedRequest;
    if (H._writev && J && J.next) {
      var z = C.bufferedRequestCount, pA = new Array(z), M = C.corkedRequestsFree;
      M.entry = J;
      for (var G = 0, v = !0; J; )
        pA[G] = J, J.isBuf || (v = !1), J = J.next, G += 1;
      pA.allBuffers = v, L(H, C, !0, C.length, pA, "", M.finish), C.pendingcb++, C.lastBufferedRequest = null, M.next ? (C.corkedRequestsFree = M.next, M.next = null) : C.corkedRequestsFree = new r(C), C.bufferedRequestCount = 0;
    } else {
      for (; J; ) {
        var eA = J.chunk, D = J.encoding, l = J.callback;
        if (L(H, C, !1, C.objectMode ? 1 : eA.length, eA, D, l), J = J.next, C.bufferedRequestCount--, C.writing) break;
      }
      J === null && (C.lastBufferedRequest = null);
    }
    C.bufferedRequest = J, C.bufferProcessing = !1;
  }
  T.prototype._write = function(H, C, J) {
    J(new w("_write()"));
  }, T.prototype._writev = null, T.prototype.end = function(H, C, J) {
    var z = this._writableState;
    return typeof H == "function" ? (J = H, H = null, C = null) : typeof C == "function" && (J = C, C = null), H != null && this.write(H, C), z.corked && (z.corked = 1, this.uncork()), z.ending || fA(this, z, J), this;
  }, Object.defineProperty(T.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function tA(H) {
    return H.ending && H.length === 0 && H.bufferedRequest === null && !H.finished && !H.writing;
  }
  function P(H, C) {
    H._final(function(J) {
      C.pendingcb--, J && F(H, J), C.prefinished = !0, H.emit("prefinish"), aA(H, C);
    });
  }
  function iA(H, C) {
    !C.prefinished && !C.finalCalled && (typeof H._final == "function" && !C.destroyed ? (C.pendingcb++, C.finalCalled = !0, MA.nextTick(P, H, C)) : (C.prefinished = !0, H.emit("prefinish")));
  }
  function aA(H, C) {
    var J = tA(C);
    if (J && (iA(H, C), C.pendingcb === 0 && (C.finished = !0, H.emit("finish"), C.autoDestroy))) {
      var z = H._readableState;
      (!z || z.autoDestroy && z.endEmitted) && H.destroy();
    }
    return J;
  }
  function fA(H, C, J) {
    C.ending = !0, aA(H, C), J && (C.finished ? MA.nextTick(J) : H.once("finish", J)), C.ended = !0, H.writable = !1;
  }
  function _A(H, C, J) {
    var z = H.entry;
    for (H.entry = null; z; ) {
      var pA = z.callback;
      C.pendingcb--, pA(J), z = z.next;
    }
    C.corkedRequestsFree.next = H;
  }
  Object.defineProperty(T.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._writableState === void 0 ? !1 : this._writableState.destroyed;
    },
    set: function(C) {
      this._writableState && (this._writableState.destroyed = C);
    }
  }), T.prototype.destroy = Q.destroy, T.prototype._undestroy = Q.undestroy, T.prototype._destroy = function(H, C) {
    C(H);
  };
})), hr = /* @__PURE__ */ FA(((A, n) => {
  Ct();
  var r = Object.keys || function(B) {
    var b = [];
    for (var m in B) b.push(m);
    return b;
  };
  n.exports = d;
  var u = Tl(), h = xl();
  yt()(d, u);
  for (var f = r(h.prototype), a = 0; a < f.length; a++) {
    var o = f[a];
    d.prototype[o] || (d.prototype[o] = h.prototype[o]);
  }
  function d(B) {
    if (!(this instanceof d)) return new d(B);
    u.call(this, B), h.call(this, B), this.allowHalfOpen = !0, B && (B.readable === !1 && (this.readable = !1), B.writable === !1 && (this.writable = !1), B.allowHalfOpen === !1 && (this.allowHalfOpen = !1, this.once("end", U)));
  }
  Object.defineProperty(d.prototype, "writableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._writableState.highWaterMark;
    }
  }), Object.defineProperty(d.prototype, "writableBuffer", {
    enumerable: !1,
    get: function() {
      return this._writableState && this._writableState.getBuffer();
    }
  }), Object.defineProperty(d.prototype, "writableLength", {
    enumerable: !1,
    get: function() {
      return this._writableState.length;
    }
  });
  function U() {
    this._writableState.ended || MA.nextTick(Q, this);
  }
  function Q(B) {
    B.end();
  }
  Object.defineProperty(d.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 || this._writableState === void 0 ? !1 : this._readableState.destroyed && this._writableState.destroyed;
    },
    set: function(b) {
      this._readableState === void 0 || this._writableState === void 0 || (this._readableState.destroyed = b, this._writableState.destroyed = b);
    }
  });
})), Pg = /* @__PURE__ */ FA(((A, n) => {
  var r = Ai(), u = r.Buffer;
  function h(a, o) {
    for (var d in a) o[d] = a[d];
  }
  u.from && u.alloc && u.allocUnsafe && u.allocUnsafeSlow ? n.exports = r : (h(r, A), A.Buffer = f);
  function f(a, o, d) {
    return u(a, o, d);
  }
  h(u, f), f.from = function(a, o, d) {
    if (typeof a == "number") throw new TypeError("Argument must not be a number");
    return u(a, o, d);
  }, f.alloc = function(a, o, d) {
    if (typeof a != "number") throw new TypeError("Argument must be a number");
    var U = u(a);
    return o !== void 0 ? typeof d == "string" ? U.fill(o, d) : U.fill(o) : U.fill(0), U;
  }, f.allocUnsafe = function(a) {
    if (typeof a != "number") throw new TypeError("Argument must be a number");
    return u(a);
  }, f.allocUnsafeSlow = function(a) {
    if (typeof a != "number") throw new TypeError("Argument must be a number");
    return r.SlowBuffer(a);
  };
})), fs = /* @__PURE__ */ FA(((A) => {
  var n = Pg().Buffer, r = n.isEncoding || function(_) {
    switch (_ = "" + _, _ && _.toLowerCase()) {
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
  function u(_) {
    if (!_) return "utf8";
    for (var N; ; ) switch (_) {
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
        return _;
      default:
        if (N) return;
        _ = ("" + _).toLowerCase(), N = !0;
    }
  }
  function h(_) {
    var N = u(_);
    if (typeof N != "string" && (n.isEncoding === r || !r(_))) throw new Error("Unknown encoding: " + _);
    return N || _;
  }
  A.StringDecoder = f;
  function f(_) {
    this.encoding = h(_);
    var N;
    switch (this.encoding) {
      case "utf16le":
        this.text = b, this.end = m, N = 4;
        break;
      case "utf8":
        this.fillLast = U, N = 4;
        break;
      case "base64":
        this.text = w, this.end = y, N = 3;
        break;
      default:
        this.write = I, this.end = x;
        return;
    }
    this.lastNeed = 0, this.lastTotal = 0, this.lastChar = n.allocUnsafe(N);
  }
  f.prototype.write = function(_) {
    if (_.length === 0) return "";
    var N, O;
    if (this.lastNeed) {
      if (N = this.fillLast(_), N === void 0) return "";
      O = this.lastNeed, this.lastNeed = 0;
    } else O = 0;
    return O < _.length ? N ? N + this.text(_, O) : this.text(_, O) : N || "";
  }, f.prototype.end = B, f.prototype.text = Q, f.prototype.fillLast = function(_) {
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, this.lastTotal - this.lastNeed, 0, _.length), this.lastNeed -= _.length;
  };
  function a(_) {
    return _ <= 127 ? 0 : _ >> 5 === 6 ? 2 : _ >> 4 === 14 ? 3 : _ >> 3 === 30 ? 4 : _ >> 6 === 2 ? -1 : -2;
  }
  function o(_, N, O) {
    var F = N.length - 1;
    if (F < O) return 0;
    var g = a(N[F]);
    return g >= 0 ? (g > 0 && (_.lastNeed = g - 1), g) : --F < O || g === -2 ? 0 : (g = a(N[F]), g >= 0 ? (g > 0 && (_.lastNeed = g - 2), g) : --F < O || g === -2 ? 0 : (g = a(N[F]), g >= 0 ? (g > 0 && (g === 2 ? g = 0 : _.lastNeed = g - 3), g) : 0));
  }
  function d(_, N, O) {
    if ((N[0] & 192) !== 128)
      return _.lastNeed = 0, "\uFFFD";
    if (_.lastNeed > 1 && N.length > 1) {
      if ((N[1] & 192) !== 128)
        return _.lastNeed = 1, "\uFFFD";
      if (_.lastNeed > 2 && N.length > 2 && (N[2] & 192) !== 128)
        return _.lastNeed = 2, "\uFFFD";
    }
  }
  function U(_) {
    var N = this.lastTotal - this.lastNeed, O = d(this, _, N);
    if (O !== void 0) return O;
    if (this.lastNeed <= _.length)
      return _.copy(this.lastChar, N, 0, this.lastNeed), this.lastChar.toString(this.encoding, 0, this.lastTotal);
    _.copy(this.lastChar, N, 0, _.length), this.lastNeed -= _.length;
  }
  function Q(_, N) {
    var O = o(this, _, N);
    if (!this.lastNeed) return _.toString("utf8", N);
    this.lastTotal = O;
    var F = _.length - (O - this.lastNeed);
    return _.copy(this.lastChar, 0, F), _.toString("utf8", N, F);
  }
  function B(_) {
    var N = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? N + "\uFFFD" : N;
  }
  function b(_, N) {
    if ((_.length - N) % 2 === 0) {
      var O = _.toString("utf16le", N);
      if (O) {
        var F = O.charCodeAt(O.length - 1);
        if (F >= 55296 && F <= 56319)
          return this.lastNeed = 2, this.lastTotal = 4, this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1], O.slice(0, -1);
      }
      return O;
    }
    return this.lastNeed = 1, this.lastTotal = 2, this.lastChar[0] = _[_.length - 1], _.toString("utf16le", N, _.length - 1);
  }
  function m(_) {
    var N = _ && _.length ? this.write(_) : "";
    if (this.lastNeed) {
      var O = this.lastTotal - this.lastNeed;
      return N + this.lastChar.toString("utf16le", 0, O);
    }
    return N;
  }
  function w(_, N) {
    var O = (_.length - N) % 3;
    return O === 0 ? _.toString("base64", N) : (this.lastNeed = 3 - O, this.lastTotal = 3, O === 1 ? this.lastChar[0] = _[_.length - 1] : (this.lastChar[0] = _[_.length - 2], this.lastChar[1] = _[_.length - 1]), _.toString("base64", N, _.length - O));
  }
  function y(_) {
    var N = _ && _.length ? this.write(_) : "";
    return this.lastNeed ? N + this.lastChar.toString("base64", 0, 3 - this.lastNeed) : N;
  }
  function I(_) {
    return _.toString(this.encoding);
  }
  function x(_) {
    return _ && _.length ? this.write(_) : "";
  }
})), Is = /* @__PURE__ */ FA(((A, n) => {
  var r = Br().codes.ERR_STREAM_PREMATURE_CLOSE;
  function u(o) {
    var d = !1;
    return function() {
      if (!d) {
        d = !0;
        for (var U = arguments.length, Q = new Array(U), B = 0; B < U; B++) Q[B] = arguments[B];
        o.apply(this, Q);
      }
    };
  }
  function h() {
  }
  function f(o) {
    return o.setHeader && typeof o.abort == "function";
  }
  function a(o, d, U) {
    if (typeof d == "function") return a(o, null, d);
    d || (d = {}), U = u(U || h);
    var Q = d.readable || d.readable !== !1 && o.readable, B = d.writable || d.writable !== !1 && o.writable, b = function() {
      o.writable || w();
    }, m = o._writableState && o._writableState.finished, w = function() {
      B = !1, m = !0, Q || U.call(o);
    }, y = o._readableState && o._readableState.endEmitted, I = function() {
      Q = !1, y = !0, B || U.call(o);
    }, x = function(F) {
      U.call(o, F);
    }, _ = function() {
      var F;
      if (Q && !y)
        return (!o._readableState || !o._readableState.ended) && (F = new r()), U.call(o, F);
      if (B && !m)
        return (!o._writableState || !o._writableState.ended) && (F = new r()), U.call(o, F);
    }, N = function() {
      o.req.on("finish", w);
    };
    return f(o) ? (o.on("complete", w), o.on("abort", _), o.req ? N() : o.on("request", N)) : B && !o._writableState && (o.on("end", b), o.on("close", b)), o.on("end", I), o.on("finish", w), d.error !== !1 && o.on("error", x), o.on("close", _), function() {
      o.removeListener("complete", w), o.removeListener("abort", _), o.removeListener("request", N), o.req && o.req.removeListener("finish", w), o.removeListener("end", b), o.removeListener("close", b), o.removeListener("finish", w), o.removeListener("end", I), o.removeListener("error", x), o.removeListener("close", _);
    };
  }
  n.exports = a;
})), Gg = /* @__PURE__ */ FA(((A, n) => {
  Ct();
  var r;
  function u(O, F, g) {
    return F = h(F), F in O ? Object.defineProperty(O, F, {
      value: g,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }) : O[F] = g, O;
  }
  function h(O) {
    var F = f(O, "string");
    return typeof F == "symbol" ? F : String(F);
  }
  function f(O, F) {
    if (typeof O != "object" || O === null) return O;
    var g = O[Symbol.toPrimitive];
    if (g !== void 0) {
      var R = g.call(O, F || "default");
      if (typeof R != "object") return R;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (F === "string" ? String : Number)(O);
  }
  var a = Is(), o = /* @__PURE__ */ Symbol("lastResolve"), d = /* @__PURE__ */ Symbol("lastReject"), U = /* @__PURE__ */ Symbol("error"), Q = /* @__PURE__ */ Symbol("ended"), B = /* @__PURE__ */ Symbol("lastPromise"), b = /* @__PURE__ */ Symbol("handlePromise"), m = /* @__PURE__ */ Symbol("stream");
  function w(O, F) {
    return {
      value: O,
      done: F
    };
  }
  function y(O) {
    var F = O[o];
    if (F !== null) {
      var g = O[m].read();
      g !== null && (O[B] = null, O[o] = null, O[d] = null, F(w(g, !1)));
    }
  }
  function I(O) {
    MA.nextTick(y, O);
  }
  function x(O, F) {
    return function(g, R) {
      O.then(function() {
        if (F[Q]) {
          g(w(void 0, !0));
          return;
        }
        F[b](g, R);
      }, R);
    };
  }
  var _ = Object.getPrototypeOf(function() {
  }), N = Object.setPrototypeOf((r = {
    get stream() {
      return this[m];
    },
    next: function() {
      var F = this, g = this[U];
      if (g !== null) return Promise.reject(g);
      if (this[Q]) return Promise.resolve(w(void 0, !0));
      if (this[m].destroyed) return new Promise(function($, uA) {
        MA.nextTick(function() {
          F[U] ? uA(F[U]) : $(w(void 0, !0));
        });
      });
      var R = this[B], V;
      if (R) V = new Promise(x(R, this));
      else {
        var T = this[m].read();
        if (T !== null) return Promise.resolve(w(T, !1));
        V = new Promise(this[b]);
      }
      return this[B] = V, V;
    }
  }, u(r, Symbol.asyncIterator, function() {
    return this;
  }), u(r, "return", function() {
    var F = this;
    return new Promise(function(g, R) {
      F[m].destroy(null, function(V) {
        if (V) {
          R(V);
          return;
        }
        g(w(void 0, !0));
      });
    });
  }), r), _);
  n.exports = function(F) {
    var g, R = Object.create(N, (g = {}, u(g, m, {
      value: F,
      writable: !0
    }), u(g, o, {
      value: null,
      writable: !0
    }), u(g, d, {
      value: null,
      writable: !0
    }), u(g, U, {
      value: null,
      writable: !0
    }), u(g, Q, {
      value: F._readableState.endEmitted,
      writable: !0
    }), u(g, b, {
      value: function(T, $) {
        var uA = R[m].read();
        uA ? (R[B] = null, R[o] = null, R[d] = null, T(w(uA, !1))) : (R[o] = T, R[d] = $);
      },
      writable: !0
    }), g));
    return R[B] = null, a(F, function(V) {
      if (V && V.code !== "ERR_STREAM_PREMATURE_CLOSE") {
        var T = R[d];
        T !== null && (R[B] = null, R[o] = null, R[d] = null, T(V)), R[U] = V;
        return;
      }
      var $ = R[o];
      $ !== null && (R[B] = null, R[o] = null, R[d] = null, $(w(void 0, !0))), R[Q] = !0;
    }), F.on("readable", I.bind(null, R)), R;
  };
})), Vg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = function() {
    throw new Error("Readable.from is not available in the browser");
  };
})), Tl = /* @__PURE__ */ FA(((A, n) => {
  wr(), Ct(), n.exports = $;
  var r;
  $.ReadableState = T, Fs().EventEmitter;
  var u = function(G, v) {
    return G.listeners(v).length;
  }, h = gl(), f = Ai().Buffer, a = (typeof me < "u" ? me : typeof window < "u" ? window : typeof self < "u" ? self : {}).Uint8Array || function() {
  };
  function o(M) {
    return f.from(M);
  }
  function d(M) {
    return f.isBuffer(M) || M instanceof a;
  }
  var U = bl(), Q;
  U && U.debuglog ? Q = U.debuglog("stream") : Q = function() {
  };
  var B = Kg(), b = Il(), m = _l().getHighWaterMark, w = Br().codes, y = w.ERR_INVALID_ARG_TYPE, I = w.ERR_STREAM_PUSH_AFTER_EOF, x = w.ERR_METHOD_NOT_IMPLEMENTED, _ = w.ERR_STREAM_UNSHIFT_AFTER_END_EVENT, N, O, F;
  yt()($, h);
  var g = b.errorOrDestroy, R = [
    "error",
    "close",
    "destroy",
    "pause",
    "resume"
  ];
  function V(M, G, v) {
    if (typeof M.prependListener == "function") return M.prependListener(G, v);
    !M._events || !M._events[G] ? M.on(G, v) : Array.isArray(M._events[G]) ? M._events[G].unshift(v) : M._events[G] = [v, M._events[G]];
  }
  function T(M, G, v) {
    r = r || hr(), M = M || {}, typeof v != "boolean" && (v = G instanceof r), this.objectMode = !!M.objectMode, v && (this.objectMode = this.objectMode || !!M.readableObjectMode), this.highWaterMark = m(this, M, "readableHighWaterMark", v), this.buffer = new B(), this.length = 0, this.pipes = null, this.pipesCount = 0, this.flowing = null, this.ended = !1, this.endEmitted = !1, this.reading = !1, this.sync = !0, this.needReadable = !1, this.emittedReadable = !1, this.readableListening = !1, this.resumeScheduled = !1, this.paused = !0, this.emitClose = M.emitClose !== !1, this.autoDestroy = !!M.autoDestroy, this.destroyed = !1, this.defaultEncoding = M.defaultEncoding || "utf8", this.awaitDrain = 0, this.readingMore = !1, this.decoder = null, this.encoding = null, M.encoding && (N || (N = fs().StringDecoder), this.decoder = new N(M.encoding), this.encoding = M.encoding);
  }
  function $(M) {
    if (r = r || hr(), !(this instanceof $)) return new $(M);
    var G = this instanceof r;
    this._readableState = new T(M, this, G), this.readable = !0, M && (typeof M.read == "function" && (this._read = M.read), typeof M.destroy == "function" && (this._destroy = M.destroy)), h.call(this);
  }
  Object.defineProperty($.prototype, "destroyed", {
    enumerable: !1,
    get: function() {
      return this._readableState === void 0 ? !1 : this._readableState.destroyed;
    },
    set: function(G) {
      this._readableState && (this._readableState.destroyed = G);
    }
  }), $.prototype.destroy = b.destroy, $.prototype._undestroy = b.undestroy, $.prototype._destroy = function(M, G) {
    G(M);
  }, $.prototype.push = function(M, G) {
    var v = this._readableState, eA;
    return v.objectMode ? eA = !0 : typeof M == "string" && (G = G || v.defaultEncoding, G !== v.encoding && (M = f.from(M, G), G = ""), eA = !0), uA(this, M, G, !1, eA);
  }, $.prototype.unshift = function(M) {
    return uA(this, M, null, !0, !1);
  };
  function uA(M, G, v, eA, D) {
    Q("readableAddChunk", G);
    var l = M._readableState;
    if (G === null)
      l.reading = !1, rA(M, l);
    else {
      var c;
      if (D || (c = q(l, G)), c) g(M, c);
      else if (l.objectMode || G && G.length > 0)
        if (typeof G != "string" && !l.objectMode && Object.getPrototypeOf(G) !== f.prototype && (G = o(G)), eA) l.endEmitted ? g(M, new _()) : k(M, l, G, !0);
        else if (l.ended) g(M, new I());
        else {
          if (l.destroyed) return !1;
          l.reading = !1, l.decoder && !v ? (G = l.decoder.write(G), l.objectMode || G.length !== 0 ? k(M, l, G, !1) : dA(M, l)) : k(M, l, G, !1);
        }
      else eA || (l.reading = !1, dA(M, l));
    }
    return !l.ended && (l.length < l.highWaterMark || l.length === 0);
  }
  function k(M, G, v, eA) {
    G.flowing && G.length === 0 && !G.sync ? (G.awaitDrain = 0, M.emit("data", v)) : (G.length += G.objectMode ? 1 : v.length, eA ? G.buffer.unshift(v) : G.buffer.push(v), G.needReadable && vA(M)), dA(M, G);
  }
  function q(M, G) {
    var v;
    return !d(G) && typeof G != "string" && G !== void 0 && !M.objectMode && (v = new y("chunk", [
      "string",
      "Buffer",
      "Uint8Array"
    ], G)), v;
  }
  $.prototype.isPaused = function() {
    return this._readableState.flowing === !1;
  }, $.prototype.setEncoding = function(M) {
    N || (N = fs().StringDecoder);
    var G = new N(M);
    this._readableState.decoder = G, this._readableState.encoding = this._readableState.decoder.encoding;
    for (var v = this._readableState.buffer.head, eA = ""; v !== null; )
      eA += G.write(v.data), v = v.next;
    return this._readableState.buffer.clear(), eA !== "" && this._readableState.buffer.push(eA), this._readableState.length = eA.length, this;
  };
  var L = 1073741824;
  function Z(M) {
    return M >= L ? M = L : (M--, M |= M >>> 1, M |= M >>> 2, M |= M >>> 4, M |= M >>> 8, M |= M >>> 16, M++), M;
  }
  function lA(M, G) {
    return M <= 0 || G.length === 0 && G.ended ? 0 : G.objectMode ? 1 : M !== M ? G.flowing && G.length ? G.buffer.head.data.length : G.length : (M > G.highWaterMark && (G.highWaterMark = Z(M)), M <= G.length ? M : G.ended ? G.length : (G.needReadable = !0, 0));
  }
  $.prototype.read = function(M) {
    Q("read", M), M = parseInt(M, 10);
    var G = this._readableState, v = M;
    if (M !== 0 && (G.emittedReadable = !1), M === 0 && G.needReadable && ((G.highWaterMark !== 0 ? G.length >= G.highWaterMark : G.length > 0) || G.ended))
      return Q("read: emitReadable", G.length, G.ended), G.length === 0 && G.ended ? J(this) : vA(this), null;
    if (M = lA(M, G), M === 0 && G.ended)
      return G.length === 0 && J(this), null;
    var eA = G.needReadable;
    Q("need readable", eA), (G.length === 0 || G.length - M < G.highWaterMark) && (eA = !0, Q("length less than watermark", eA)), G.ended || G.reading ? (eA = !1, Q("reading or ended", eA)) : eA && (Q("do read"), G.reading = !0, G.sync = !0, G.length === 0 && (G.needReadable = !0), this._read(G.highWaterMark), G.sync = !1, G.reading || (M = lA(v, G)));
    var D;
    return M > 0 ? D = C(M, G) : D = null, D === null ? (G.needReadable = G.length <= G.highWaterMark, M = 0) : (G.length -= M, G.awaitDrain = 0), G.length === 0 && (G.ended || (G.needReadable = !0), v !== M && G.ended && J(this)), D !== null && this.emit("data", D), D;
  };
  function rA(M, G) {
    if (Q("onEofChunk"), !G.ended) {
      if (G.decoder) {
        var v = G.decoder.end();
        v && v.length && (G.buffer.push(v), G.length += G.objectMode ? 1 : v.length);
      }
      G.ended = !0, G.sync ? vA(M) : (G.needReadable = !1, G.emittedReadable || (G.emittedReadable = !0, sA(M)));
    }
  }
  function vA(M) {
    var G = M._readableState;
    Q("emitReadable", G.needReadable, G.emittedReadable), G.needReadable = !1, G.emittedReadable || (Q("emitReadable", G.flowing), G.emittedReadable = !0, MA.nextTick(sA, M));
  }
  function sA(M) {
    var G = M._readableState;
    Q("emitReadable_", G.destroyed, G.length, G.ended), !G.destroyed && (G.length || G.ended) && (M.emit("readable"), G.emittedReadable = !1), G.needReadable = !G.flowing && !G.ended && G.length <= G.highWaterMark, H(M);
  }
  function dA(M, G) {
    G.readingMore || (G.readingMore = !0, MA.nextTick(tA, M, G));
  }
  function tA(M, G) {
    for (; !G.reading && !G.ended && (G.length < G.highWaterMark || G.flowing && G.length === 0); ) {
      var v = G.length;
      if (Q("maybeReadMore read 0"), M.read(0), v === G.length) break;
    }
    G.readingMore = !1;
  }
  $.prototype._read = function(M) {
    g(this, new x("_read()"));
  }, $.prototype.pipe = function(M, G) {
    var v = this, eA = this._readableState;
    switch (eA.pipesCount) {
      case 0:
        eA.pipes = M;
        break;
      case 1:
        eA.pipes = [eA.pipes, M];
        break;
      default:
        eA.pipes.push(M);
        break;
    }
    eA.pipesCount += 1, Q("pipe count=%d opts=%j", eA.pipesCount, G);
    var D = (!G || G.end !== !1) && M !== MA.stdout && M !== MA.stderr ? c : QA;
    eA.endEmitted ? MA.nextTick(D) : v.once("end", D), M.on("unpipe", l);
    function l(xA, RA) {
      Q("onunpipe"), xA === v && RA && RA.hasUnpiped === !1 && (RA.hasUnpiped = !0, AA());
    }
    function c() {
      Q("onend"), M.end();
    }
    var E = P(v);
    M.on("drain", E);
    var j = !1;
    function AA() {
      Q("cleanup"), M.removeListener("close", yA), M.removeListener("finish", BA), M.removeListener("drain", E), M.removeListener("error", gA), M.removeListener("unpipe", l), v.removeListener("end", c), v.removeListener("end", QA), v.removeListener("data", Y), j = !0, eA.awaitDrain && (!M._writableState || M._writableState.needDrain) && E();
    }
    v.on("data", Y);
    function Y(xA) {
      Q("ondata");
      var RA = M.write(xA);
      Q("dest.write", RA), RA === !1 && ((eA.pipesCount === 1 && eA.pipes === M || eA.pipesCount > 1 && pA(eA.pipes, M) !== -1) && !j && (Q("false write response, pause", eA.awaitDrain), eA.awaitDrain++), v.pause());
    }
    function gA(xA) {
      Q("onerror", xA), QA(), M.removeListener("error", gA), u(M, "error") === 0 && g(M, xA);
    }
    V(M, "error", gA);
    function yA() {
      M.removeListener("finish", BA), QA();
    }
    M.once("close", yA);
    function BA() {
      Q("onfinish"), M.removeListener("close", yA), QA();
    }
    M.once("finish", BA);
    function QA() {
      Q("unpipe"), v.unpipe(M);
    }
    return M.emit("pipe", v), eA.flowing || (Q("pipe resume"), v.resume()), M;
  };
  function P(M) {
    return function() {
      var v = M._readableState;
      Q("pipeOnDrain", v.awaitDrain), v.awaitDrain && v.awaitDrain--, v.awaitDrain === 0 && u(M, "data") && (v.flowing = !0, H(M));
    };
  }
  $.prototype.unpipe = function(M) {
    var G = this._readableState, v = { hasUnpiped: !1 };
    if (G.pipesCount === 0) return this;
    if (G.pipesCount === 1)
      return M && M !== G.pipes ? this : (M || (M = G.pipes), G.pipes = null, G.pipesCount = 0, G.flowing = !1, M && M.emit("unpipe", this, v), this);
    if (!M) {
      var eA = G.pipes, D = G.pipesCount;
      G.pipes = null, G.pipesCount = 0, G.flowing = !1;
      for (var l = 0; l < D; l++) eA[l].emit("unpipe", this, { hasUnpiped: !1 });
      return this;
    }
    var c = pA(G.pipes, M);
    return c === -1 ? this : (G.pipes.splice(c, 1), G.pipesCount -= 1, G.pipesCount === 1 && (G.pipes = G.pipes[0]), M.emit("unpipe", this, v), this);
  }, $.prototype.on = function(M, G) {
    var v = h.prototype.on.call(this, M, G), eA = this._readableState;
    return M === "data" ? (eA.readableListening = this.listenerCount("readable") > 0, eA.flowing !== !1 && this.resume()) : M === "readable" && !eA.endEmitted && !eA.readableListening && (eA.readableListening = eA.needReadable = !0, eA.flowing = !1, eA.emittedReadable = !1, Q("on readable", eA.length, eA.reading), eA.length ? vA(this) : eA.reading || MA.nextTick(aA, this)), v;
  }, $.prototype.addListener = $.prototype.on, $.prototype.removeListener = function(M, G) {
    var v = h.prototype.removeListener.call(this, M, G);
    return M === "readable" && MA.nextTick(iA, this), v;
  }, $.prototype.removeAllListeners = function(M) {
    var G = h.prototype.removeAllListeners.apply(this, arguments);
    return (M === "readable" || M === void 0) && MA.nextTick(iA, this), G;
  };
  function iA(M) {
    var G = M._readableState;
    G.readableListening = M.listenerCount("readable") > 0, G.resumeScheduled && !G.paused ? G.flowing = !0 : M.listenerCount("data") > 0 && M.resume();
  }
  function aA(M) {
    Q("readable nexttick read 0"), M.read(0);
  }
  $.prototype.resume = function() {
    var M = this._readableState;
    return M.flowing || (Q("resume"), M.flowing = !M.readableListening, fA(this, M)), M.paused = !1, this;
  };
  function fA(M, G) {
    G.resumeScheduled || (G.resumeScheduled = !0, MA.nextTick(_A, M, G));
  }
  function _A(M, G) {
    Q("resume", G.reading), G.reading || M.read(0), G.resumeScheduled = !1, M.emit("resume"), H(M), G.flowing && !G.reading && M.read(0);
  }
  $.prototype.pause = function() {
    return Q("call pause flowing=%j", this._readableState.flowing), this._readableState.flowing !== !1 && (Q("pause"), this._readableState.flowing = !1, this.emit("pause")), this._readableState.paused = !0, this;
  };
  function H(M) {
    var G = M._readableState;
    for (Q("flow", G.flowing); G.flowing && M.read() !== null; ) ;
  }
  $.prototype.wrap = function(M) {
    var G = this, v = this._readableState, eA = !1;
    M.on("end", function() {
      if (Q("wrapped end"), v.decoder && !v.ended) {
        var c = v.decoder.end();
        c && c.length && G.push(c);
      }
      G.push(null);
    }), M.on("data", function(c) {
      Q("wrapped data"), v.decoder && (c = v.decoder.write(c)), !(v.objectMode && c == null) && (!v.objectMode && (!c || !c.length) || G.push(c) || (eA = !0, M.pause()));
    });
    for (var D in M) this[D] === void 0 && typeof M[D] == "function" && (this[D] = /* @__PURE__ */ (function(E) {
      return function() {
        return M[E].apply(M, arguments);
      };
    })(D));
    for (var l = 0; l < R.length; l++) M.on(R[l], this.emit.bind(this, R[l]));
    return this._read = function(c) {
      Q("wrapped _read", c), eA && (eA = !1, M.resume());
    }, this;
  }, typeof Symbol == "function" && ($.prototype[Symbol.asyncIterator] = function() {
    return O === void 0 && (O = Gg()), O(this);
  }), Object.defineProperty($.prototype, "readableHighWaterMark", {
    enumerable: !1,
    get: function() {
      return this._readableState.highWaterMark;
    }
  }), Object.defineProperty($.prototype, "readableBuffer", {
    enumerable: !1,
    get: function() {
      return this._readableState && this._readableState.buffer;
    }
  }), Object.defineProperty($.prototype, "readableFlowing", {
    enumerable: !1,
    get: function() {
      return this._readableState.flowing;
    },
    set: function(G) {
      this._readableState && (this._readableState.flowing = G);
    }
  }), $._fromList = C, Object.defineProperty($.prototype, "readableLength", {
    enumerable: !1,
    get: function() {
      return this._readableState.length;
    }
  });
  function C(M, G) {
    if (G.length === 0) return null;
    var v;
    return G.objectMode ? v = G.buffer.shift() : !M || M >= G.length ? (G.decoder ? v = G.buffer.join("") : G.buffer.length === 1 ? v = G.buffer.first() : v = G.buffer.concat(G.length), G.buffer.clear()) : v = G.buffer.consume(M, G.decoder), v;
  }
  function J(M) {
    var G = M._readableState;
    Q("endReadable", G.endEmitted), G.endEmitted || (G.ended = !0, MA.nextTick(z, G, M));
  }
  function z(M, G) {
    if (Q("endReadableNT", M.endEmitted, M.length), !M.endEmitted && M.length === 0 && (M.endEmitted = !0, G.readable = !1, G.emit("end"), M.autoDestroy)) {
      var v = G._writableState;
      (!v || v.autoDestroy && v.finished) && G.destroy();
    }
  }
  typeof Symbol == "function" && ($.from = function(M, G) {
    return F === void 0 && (F = Vg()), F($, M, G);
  });
  function pA(M, G) {
    for (var v = 0, eA = M.length; v < eA; v++) if (M[v] === G) return v;
    return -1;
  }
})), Sl = /* @__PURE__ */ FA(((A, n) => {
  n.exports = U;
  var r = Br().codes, u = r.ERR_METHOD_NOT_IMPLEMENTED, h = r.ERR_MULTIPLE_CALLBACK, f = r.ERR_TRANSFORM_ALREADY_TRANSFORMING, a = r.ERR_TRANSFORM_WITH_LENGTH_0, o = hr();
  yt()(U, o);
  function d(b, m) {
    var w = this._transformState;
    w.transforming = !1;
    var y = w.writecb;
    if (y === null) return this.emit("error", new h());
    w.writechunk = null, w.writecb = null, m != null && this.push(m), y(b);
    var I = this._readableState;
    I.reading = !1, (I.needReadable || I.length < I.highWaterMark) && this._read(I.highWaterMark);
  }
  function U(b) {
    if (!(this instanceof U)) return new U(b);
    o.call(this, b), this._transformState = {
      afterTransform: d.bind(this),
      needTransform: !1,
      transforming: !1,
      writecb: null,
      writechunk: null,
      writeencoding: null
    }, this._readableState.needReadable = !0, this._readableState.sync = !1, b && (typeof b.transform == "function" && (this._transform = b.transform), typeof b.flush == "function" && (this._flush = b.flush)), this.on("prefinish", Q);
  }
  function Q() {
    var b = this;
    typeof this._flush == "function" && !this._readableState.destroyed ? this._flush(function(m, w) {
      B(b, m, w);
    }) : B(this, null, null);
  }
  U.prototype.push = function(b, m) {
    return this._transformState.needTransform = !1, o.prototype.push.call(this, b, m);
  }, U.prototype._transform = function(b, m, w) {
    w(new u("_transform()"));
  }, U.prototype._write = function(b, m, w) {
    var y = this._transformState;
    if (y.writecb = w, y.writechunk = b, y.writeencoding = m, !y.transforming) {
      var I = this._readableState;
      (y.needTransform || I.needReadable || I.length < I.highWaterMark) && this._read(I.highWaterMark);
    }
  }, U.prototype._read = function(b) {
    var m = this._transformState;
    m.writechunk !== null && !m.transforming ? (m.transforming = !0, this._transform(m.writechunk, m.writeencoding, m.afterTransform)) : m.needTransform = !0;
  }, U.prototype._destroy = function(b, m) {
    o.prototype._destroy.call(this, b, function(w) {
      m(w);
    });
  };
  function B(b, m, w) {
    if (m) return b.emit("error", m);
    if (w != null && b.push(w), b._writableState.length) throw new a();
    if (b._transformState.transforming) throw new f();
    return b.push(null);
  }
})), Wg = /* @__PURE__ */ FA(((A, n) => {
  n.exports = u;
  var r = Sl();
  yt()(u, r);
  function u(h) {
    if (!(this instanceof u)) return new u(h);
    r.call(this, h);
  }
  u.prototype._transform = function(h, f, a) {
    a(null, h);
  };
})), Xg = /* @__PURE__ */ FA(((A, n) => {
  var r;
  function u(w) {
    var y = !1;
    return function() {
      y || (y = !0, w.apply(void 0, arguments));
    };
  }
  var h = Br().codes, f = h.ERR_MISSING_ARGS, a = h.ERR_STREAM_DESTROYED;
  function o(w) {
    if (w) throw w;
  }
  function d(w) {
    return w.setHeader && typeof w.abort == "function";
  }
  function U(w, y, I, x) {
    x = u(x);
    var _ = !1;
    w.on("close", function() {
      _ = !0;
    }), r === void 0 && (r = Is()), r(w, {
      readable: y,
      writable: I
    }, function(O) {
      if (O) return x(O);
      _ = !0, x();
    });
    var N = !1;
    return function(O) {
      if (!_ && !N) {
        if (N = !0, d(w)) return w.abort();
        if (typeof w.destroy == "function") return w.destroy();
        x(O || new a("pipe"));
      }
    };
  }
  function Q(w) {
    w();
  }
  function B(w, y) {
    return w.pipe(y);
  }
  function b(w) {
    return !w.length || typeof w[w.length - 1] != "function" ? o : w.pop();
  }
  function m() {
    for (var w = arguments.length, y = new Array(w), I = 0; I < w; I++) y[I] = arguments[I];
    var x = b(y);
    if (Array.isArray(y[0]) && (y = y[0]), y.length < 2) throw new f("streams");
    var _, N = y.map(function(O, F) {
      var g = F < y.length - 1;
      return U(O, g, F > 0, function(R) {
        _ || (_ = R), R && N.forEach(Q), !g && (N.forEach(Q), x(_));
      });
    });
    return y.reduce(B);
  }
  n.exports = m;
})), _s = /* @__PURE__ */ FA(((A, n) => {
  n.exports = u;
  var r = Fs().EventEmitter;
  yt()(u, r), u.Readable = Tl(), u.Writable = xl(), u.Duplex = hr(), u.Transform = Sl(), u.PassThrough = Wg(), u.finished = Is(), u.pipeline = Xg(), u.Stream = u;
  function u() {
    r.call(this);
  }
  u.prototype.pipe = function(h, f) {
    var a = this;
    function o(w) {
      h.writable && h.write(w) === !1 && a.pause && a.pause();
    }
    a.on("data", o);
    function d() {
      a.readable && a.resume && a.resume();
    }
    h.on("drain", d), !h._isStdio && (!f || f.end !== !1) && (a.on("end", Q), a.on("close", B));
    var U = !1;
    function Q() {
      U || (U = !0, h.end());
    }
    function B() {
      U || (U = !0, typeof h.destroy == "function" && h.destroy());
    }
    function b(w) {
      if (m(), r.listenerCount(this, "error") === 0) throw w;
    }
    a.on("error", b), h.on("error", b);
    function m() {
      a.removeListener("data", o), h.removeListener("drain", d), a.removeListener("end", Q), a.removeListener("close", B), a.removeListener("error", b), h.removeListener("error", b), a.removeListener("end", m), a.removeListener("close", m), h.removeListener("close", m);
    }
    return a.on("end", m), a.on("close", m), h.on("close", m), h.emit("pipe", a), h;
  };
})), jg = /* @__PURE__ */ FA(((A) => {
  (function(n) {
    n.parser = function(H, C) {
      return new u(H, C);
    }, n.SAXParser = u, n.SAXStream = Q, n.createStream = U, n.MAX_BUFFER_LENGTH = 64 * 1024;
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
    n.EVENTS = [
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
    function u(H, C) {
      if (!(this instanceof u)) return new u(H, C);
      var J = this;
      f(J), J.q = J.c = "", J.bufferCheckPosition = n.MAX_BUFFER_LENGTH, J.opt = C || {}, J.opt.lowercase = J.opt.lowercase || J.opt.lowercasetags, J.looseCase = J.opt.lowercase ? "toLowerCase" : "toUpperCase", J.tags = [], J.closed = J.closedRoot = J.sawRoot = !1, J.tag = J.error = null, J.strict = !!H, J.noscript = !!(H || J.opt.noscript), J.state = T.BEGIN, J.strictEntities = J.opt.strictEntities, J.ENTITIES = J.strictEntities ? Object.create(n.XML_ENTITIES) : Object.create(n.ENTITIES), J.attribList = [], J.opt.xmlns && (J.ns = Object.create(y)), J.trackPosition = J.opt.position !== !1, J.trackPosition && (J.position = J.line = J.column = 0), uA(J, "onready");
    }
    Object.create || (Object.create = function(H) {
      function C() {
      }
      return C.prototype = H, new C();
    }), Object.keys || (Object.keys = function(H) {
      var C = [];
      for (var J in H) H.hasOwnProperty(J) && C.push(J);
      return C;
    });
    function h(H) {
      for (var C = Math.max(n.MAX_BUFFER_LENGTH, 10), J = 0, z = 0, pA = r.length; z < pA; z++) {
        var M = H[r[z]].length;
        if (M > C) switch (r[z]) {
          case "textNode":
            q(H);
            break;
          case "cdata":
            k(H, "oncdata", H.cdata), H.cdata = "";
            break;
          case "script":
            k(H, "onscript", H.script), H.script = "";
            break;
          default:
            Z(H, "Max buffer length exceeded: " + r[z]);
        }
        J = Math.max(J, M);
      }
      H.bufferCheckPosition = n.MAX_BUFFER_LENGTH - J + H.position;
    }
    function f(H) {
      for (var C = 0, J = r.length; C < J; C++) H[r[C]] = "";
    }
    function a(H) {
      q(H), H.cdata !== "" && (k(H, "oncdata", H.cdata), H.cdata = ""), H.script !== "" && (k(H, "onscript", H.script), H.script = "");
    }
    u.prototype = {
      end: function() {
        lA(this);
      },
      write: _A,
      resume: function() {
        return this.error = null, this;
      },
      close: function() {
        return this.write(null);
      },
      flush: function() {
        a(this);
      }
    };
    var o;
    try {
      o = _s().Stream;
    } catch {
      o = function() {
      };
    }
    var d = n.EVENTS.filter(function(H) {
      return H !== "error" && H !== "end";
    });
    function U(H, C) {
      return new Q(H, C);
    }
    function Q(H, C) {
      if (!(this instanceof Q)) return new Q(H, C);
      o.apply(this), this._parser = new u(H, C), this.writable = !0, this.readable = !0;
      var J = this;
      this._parser.onend = function() {
        J.emit("end");
      }, this._parser.onerror = function(z) {
        J.emit("error", z), J._parser.error = null;
      }, this._decoder = null, d.forEach(function(z) {
        Object.defineProperty(J, "on" + z, {
          get: function() {
            return J._parser["on" + z];
          },
          set: function(pA) {
            if (!pA)
              return J.removeAllListeners(z), J._parser["on" + z] = pA, pA;
            J.on(z, pA);
          },
          enumerable: !0,
          configurable: !1
        });
      });
    }
    Q.prototype = Object.create(o.prototype, { constructor: { value: Q } }), Q.prototype.write = function(H) {
      if (typeof Buffer == "function" && typeof Buffer.isBuffer == "function" && Buffer.isBuffer(H)) {
        if (!this._decoder) {
          var C = fs().StringDecoder;
          this._decoder = new C("utf8");
        }
        H = this._decoder.write(H);
      }
      return this._parser.write(H.toString()), this.emit("data", H), !0;
    }, Q.prototype.end = function(H) {
      return H && H.length && this.write(H), this._parser.end(), !0;
    }, Q.prototype.on = function(H, C) {
      var J = this;
      return !J._parser["on" + H] && d.indexOf(H) !== -1 && (J._parser["on" + H] = function() {
        var z = arguments.length === 1 ? [arguments[0]] : Array.apply(null, arguments);
        z.splice(0, 0, H), J.emit.apply(J, z);
      }), o.prototype.on.call(J, H, C);
    };
    var B = "[CDATA[", b = "DOCTYPE", m = "http://www.w3.org/XML/1998/namespace", w = "http://www.w3.org/2000/xmlns/", y = {
      xml: m,
      xmlns: w
    }, I = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, x = /[:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/, _ = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, N = /[#:_A-Za-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u00B7\u0300-\u036F\u203F-\u2040.\d-]/;
    function O(H) {
      return H === " " || H === `
` || H === "\r" || H === "	";
    }
    function F(H) {
      return H === '"' || H === "'";
    }
    function g(H) {
      return H === ">" || O(H);
    }
    function R(H, C) {
      return H.test(C);
    }
    function V(H, C) {
      return !R(H, C);
    }
    var T = 0;
    n.STATE = {
      BEGIN: T++,
      BEGIN_WHITESPACE: T++,
      TEXT: T++,
      TEXT_ENTITY: T++,
      OPEN_WAKA: T++,
      SGML_DECL: T++,
      SGML_DECL_QUOTED: T++,
      DOCTYPE: T++,
      DOCTYPE_QUOTED: T++,
      DOCTYPE_DTD: T++,
      DOCTYPE_DTD_QUOTED: T++,
      COMMENT_STARTING: T++,
      COMMENT: T++,
      COMMENT_ENDING: T++,
      COMMENT_ENDED: T++,
      CDATA: T++,
      CDATA_ENDING: T++,
      CDATA_ENDING_2: T++,
      PROC_INST: T++,
      PROC_INST_BODY: T++,
      PROC_INST_ENDING: T++,
      OPEN_TAG: T++,
      OPEN_TAG_SLASH: T++,
      ATTRIB: T++,
      ATTRIB_NAME: T++,
      ATTRIB_NAME_SAW_WHITE: T++,
      ATTRIB_VALUE: T++,
      ATTRIB_VALUE_QUOTED: T++,
      ATTRIB_VALUE_CLOSED: T++,
      ATTRIB_VALUE_UNQUOTED: T++,
      ATTRIB_VALUE_ENTITY_Q: T++,
      ATTRIB_VALUE_ENTITY_U: T++,
      CLOSE_TAG: T++,
      CLOSE_TAG_SAW_WHITE: T++,
      SCRIPT: T++,
      SCRIPT_ENDING: T++
    }, n.XML_ENTITIES = {
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    }, n.ENTITIES = {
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
    }, Object.keys(n.ENTITIES).forEach(function(H) {
      var C = n.ENTITIES[H], J = typeof C == "number" ? String.fromCharCode(C) : C;
      n.ENTITIES[H] = J;
    });
    for (var $ in n.STATE) n.STATE[n.STATE[$]] = $;
    T = n.STATE;
    function uA(H, C, J) {
      H[C] && H[C](J);
    }
    function k(H, C, J) {
      H.textNode && q(H), uA(H, C, J);
    }
    function q(H) {
      H.textNode = L(H.opt, H.textNode), H.textNode && uA(H, "ontext", H.textNode), H.textNode = "";
    }
    function L(H, C) {
      return H.trim && (C = C.trim()), H.normalize && (C = C.replace(/\s+/g, " ")), C;
    }
    function Z(H, C) {
      return q(H), H.trackPosition && (C += `
Line: ` + H.line + `
Column: ` + H.column + `
Char: ` + H.c), C = new Error(C), H.error = C, uA(H, "onerror", C), H;
    }
    function lA(H) {
      return H.sawRoot && !H.closedRoot && rA(H, "Unclosed root tag"), H.state !== T.BEGIN && H.state !== T.BEGIN_WHITESPACE && H.state !== T.TEXT && Z(H, "Unexpected end"), q(H), H.c = "", H.closed = !0, uA(H, "onend"), u.call(H, H.strict, H.opt), H;
    }
    function rA(H, C) {
      if (typeof H != "object" || !(H instanceof u)) throw new Error("bad call to strictFail");
      H.strict && Z(H, C);
    }
    function vA(H) {
      H.strict || (H.tagName = H.tagName[H.looseCase]());
      var C = H.tags[H.tags.length - 1] || H, J = H.tag = {
        name: H.tagName,
        attributes: {}
      };
      H.opt.xmlns && (J.ns = C.ns), H.attribList.length = 0, k(H, "onopentagstart", J);
    }
    function sA(H, C) {
      var J = H.indexOf(":") < 0 ? ["", H] : H.split(":"), z = J[0], pA = J[1];
      return C && H === "xmlns" && (z = "xmlns", pA = ""), {
        prefix: z,
        local: pA
      };
    }
    function dA(H) {
      if (H.strict || (H.attribName = H.attribName[H.looseCase]()), H.attribList.indexOf(H.attribName) !== -1 || H.tag.attributes.hasOwnProperty(H.attribName)) {
        H.attribName = H.attribValue = "";
        return;
      }
      if (H.opt.xmlns) {
        var C = sA(H.attribName, !0), J = C.prefix, z = C.local;
        if (J === "xmlns") if (z === "xml" && H.attribValue !== m) rA(H, "xml: prefix must be bound to " + m + `
Actual: ` + H.attribValue);
        else if (z === "xmlns" && H.attribValue !== w) rA(H, "xmlns: prefix must be bound to " + w + `
Actual: ` + H.attribValue);
        else {
          var pA = H.tag, M = H.tags[H.tags.length - 1] || H;
          pA.ns === M.ns && (pA.ns = Object.create(M.ns)), pA.ns[z] = H.attribValue;
        }
        H.attribList.push([H.attribName, H.attribValue]);
      } else
        H.tag.attributes[H.attribName] = H.attribValue, k(H, "onattribute", {
          name: H.attribName,
          value: H.attribValue
        });
      H.attribName = H.attribValue = "";
    }
    function tA(H, C) {
      if (H.opt.xmlns) {
        var J = H.tag, z = sA(H.tagName);
        J.prefix = z.prefix, J.local = z.local, J.uri = J.ns[z.prefix] || "", J.prefix && !J.uri && (rA(H, "Unbound namespace prefix: " + JSON.stringify(H.tagName)), J.uri = z.prefix);
        var pA = H.tags[H.tags.length - 1] || H;
        J.ns && pA.ns !== J.ns && Object.keys(J.ns).forEach(function(Y) {
          k(H, "onopennamespace", {
            prefix: Y,
            uri: J.ns[Y]
          });
        });
        for (var M = 0, G = H.attribList.length; M < G; M++) {
          var v = H.attribList[M], eA = v[0], D = v[1], l = sA(eA, !0), c = l.prefix, E = l.local, j = c === "" ? "" : J.ns[c] || "", AA = {
            name: eA,
            value: D,
            prefix: c,
            local: E,
            uri: j
          };
          c && c !== "xmlns" && !j && (rA(H, "Unbound namespace prefix: " + JSON.stringify(c)), AA.uri = c), H.tag.attributes[eA] = AA, k(H, "onattribute", AA);
        }
        H.attribList.length = 0;
      }
      H.tag.isSelfClosing = !!C, H.sawRoot = !0, H.tags.push(H.tag), k(H, "onopentag", H.tag), C || (!H.noscript && H.tagName.toLowerCase() === "script" ? H.state = T.SCRIPT : H.state = T.TEXT, H.tag = null, H.tagName = ""), H.attribName = H.attribValue = "", H.attribList.length = 0;
    }
    function P(H) {
      if (!H.tagName) {
        rA(H, "Weird empty close tag."), H.textNode += "</>", H.state = T.TEXT;
        return;
      }
      if (H.script) {
        if (H.tagName !== "script") {
          H.script += "</" + H.tagName + ">", H.tagName = "", H.state = T.SCRIPT;
          return;
        }
        k(H, "onscript", H.script), H.script = "";
      }
      var C = H.tags.length, J = H.tagName;
      H.strict || (J = J[H.looseCase]());
      for (var z = J; C-- && H.tags[C].name !== z; ) rA(H, "Unexpected close tag");
      if (C < 0) {
        rA(H, "Unmatched closing tag: " + H.tagName), H.textNode += "</" + H.tagName + ">", H.state = T.TEXT;
        return;
      }
      H.tagName = J;
      for (var pA = H.tags.length; pA-- > C; ) {
        var M = H.tag = H.tags.pop();
        H.tagName = H.tag.name, k(H, "onclosetag", H.tagName);
        var G = {};
        for (var v in M.ns) G[v] = M.ns[v];
        var eA = H.tags[H.tags.length - 1] || H;
        H.opt.xmlns && M.ns !== eA.ns && Object.keys(M.ns).forEach(function(D) {
          var l = M.ns[D];
          k(H, "onclosenamespace", {
            prefix: D,
            uri: l
          });
        });
      }
      C === 0 && (H.closedRoot = !0), H.tagName = H.attribValue = H.attribName = "", H.attribList.length = 0, H.state = T.TEXT;
    }
    function iA(H) {
      var C = H.entity, J = C.toLowerCase(), z, pA = "";
      return H.ENTITIES[C] ? H.ENTITIES[C] : H.ENTITIES[J] ? H.ENTITIES[J] : (C = J, C.charAt(0) === "#" && (C.charAt(1) === "x" ? (C = C.slice(2), z = parseInt(C, 16), pA = z.toString(16)) : (C = C.slice(1), z = parseInt(C, 10), pA = z.toString(10))), C = C.replace(/^0+/, ""), isNaN(z) || pA.toLowerCase() !== C ? (rA(H, "Invalid character entity"), "&" + H.entity + ";") : String.fromCodePoint(z));
    }
    function aA(H, C) {
      C === "<" ? (H.state = T.OPEN_WAKA, H.startTagPosition = H.position) : O(C) || (rA(H, "Non-whitespace before first tag."), H.textNode = C, H.state = T.TEXT);
    }
    function fA(H, C) {
      var J = "";
      return C < H.length && (J = H.charAt(C)), J;
    }
    function _A(H) {
      var C = this;
      if (this.error) throw this.error;
      if (C.closed) return Z(C, "Cannot write after close. Assign an onready handler.");
      if (H === null) return lA(C);
      typeof H == "object" && (H = H.toString());
      for (var J = 0, z = ""; z = fA(H, J++), C.c = z, !!z; )
        switch (C.trackPosition && (C.position++, z === `
` ? (C.line++, C.column = 0) : C.column++), C.state) {
          case T.BEGIN:
            if (C.state = T.BEGIN_WHITESPACE, z === "\uFEFF") continue;
            aA(C, z);
            continue;
          case T.BEGIN_WHITESPACE:
            aA(C, z);
            continue;
          case T.TEXT:
            if (C.sawRoot && !C.closedRoot) {
              for (var pA = J - 1; z && z !== "<" && z !== "&"; )
                z = fA(H, J++), z && C.trackPosition && (C.position++, z === `
` ? (C.line++, C.column = 0) : C.column++);
              C.textNode += H.substring(pA, J - 1);
            }
            z === "<" && !(C.sawRoot && C.closedRoot && !C.strict) ? (C.state = T.OPEN_WAKA, C.startTagPosition = C.position) : (!O(z) && (!C.sawRoot || C.closedRoot) && rA(C, "Text data outside of root node."), z === "&" ? C.state = T.TEXT_ENTITY : C.textNode += z);
            continue;
          case T.SCRIPT:
            z === "<" ? C.state = T.SCRIPT_ENDING : C.script += z;
            continue;
          case T.SCRIPT_ENDING:
            z === "/" ? C.state = T.CLOSE_TAG : (C.script += "<" + z, C.state = T.SCRIPT);
            continue;
          case T.OPEN_WAKA:
            if (z === "!")
              C.state = T.SGML_DECL, C.sgmlDecl = "";
            else if (!O(z))
              if (R(I, z))
                C.state = T.OPEN_TAG, C.tagName = z;
              else if (z === "/")
                C.state = T.CLOSE_TAG, C.tagName = "";
              else if (z === "?")
                C.state = T.PROC_INST, C.procInstName = C.procInstBody = "";
              else {
                if (rA(C, "Unencoded <"), C.startTagPosition + 1 < C.position) {
                  var M = C.position - C.startTagPosition;
                  z = new Array(M).join(" ") + z;
                }
                C.textNode += "<" + z, C.state = T.TEXT;
              }
            continue;
          case T.SGML_DECL:
            (C.sgmlDecl + z).toUpperCase() === B ? (k(C, "onopencdata"), C.state = T.CDATA, C.sgmlDecl = "", C.cdata = "") : C.sgmlDecl + z === "--" ? (C.state = T.COMMENT, C.comment = "", C.sgmlDecl = "") : (C.sgmlDecl + z).toUpperCase() === b ? (C.state = T.DOCTYPE, (C.doctype || C.sawRoot) && rA(C, "Inappropriately located doctype declaration"), C.doctype = "", C.sgmlDecl = "") : z === ">" ? (k(C, "onsgmldeclaration", C.sgmlDecl), C.sgmlDecl = "", C.state = T.TEXT) : (F(z) && (C.state = T.SGML_DECL_QUOTED), C.sgmlDecl += z);
            continue;
          case T.SGML_DECL_QUOTED:
            z === C.q && (C.state = T.SGML_DECL, C.q = ""), C.sgmlDecl += z;
            continue;
          case T.DOCTYPE:
            z === ">" ? (C.state = T.TEXT, k(C, "ondoctype", C.doctype), C.doctype = !0) : (C.doctype += z, z === "[" ? C.state = T.DOCTYPE_DTD : F(z) && (C.state = T.DOCTYPE_QUOTED, C.q = z));
            continue;
          case T.DOCTYPE_QUOTED:
            C.doctype += z, z === C.q && (C.q = "", C.state = T.DOCTYPE);
            continue;
          case T.DOCTYPE_DTD:
            C.doctype += z, z === "]" ? C.state = T.DOCTYPE : F(z) && (C.state = T.DOCTYPE_DTD_QUOTED, C.q = z);
            continue;
          case T.DOCTYPE_DTD_QUOTED:
            C.doctype += z, z === C.q && (C.state = T.DOCTYPE_DTD, C.q = "");
            continue;
          case T.COMMENT:
            z === "-" ? C.state = T.COMMENT_ENDING : C.comment += z;
            continue;
          case T.COMMENT_ENDING:
            z === "-" ? (C.state = T.COMMENT_ENDED, C.comment = L(C.opt, C.comment), C.comment && k(C, "oncomment", C.comment), C.comment = "") : (C.comment += "-" + z, C.state = T.COMMENT);
            continue;
          case T.COMMENT_ENDED:
            z !== ">" ? (rA(C, "Malformed comment"), C.comment += "--" + z, C.state = T.COMMENT) : C.state = T.TEXT;
            continue;
          case T.CDATA:
            z === "]" ? C.state = T.CDATA_ENDING : C.cdata += z;
            continue;
          case T.CDATA_ENDING:
            z === "]" ? C.state = T.CDATA_ENDING_2 : (C.cdata += "]" + z, C.state = T.CDATA);
            continue;
          case T.CDATA_ENDING_2:
            z === ">" ? (C.cdata && k(C, "oncdata", C.cdata), k(C, "onclosecdata"), C.cdata = "", C.state = T.TEXT) : z === "]" ? C.cdata += "]" : (C.cdata += "]]" + z, C.state = T.CDATA);
            continue;
          case T.PROC_INST:
            z === "?" ? C.state = T.PROC_INST_ENDING : O(z) ? C.state = T.PROC_INST_BODY : C.procInstName += z;
            continue;
          case T.PROC_INST_BODY:
            if (!C.procInstBody && O(z)) continue;
            z === "?" ? C.state = T.PROC_INST_ENDING : C.procInstBody += z;
            continue;
          case T.PROC_INST_ENDING:
            z === ">" ? (k(C, "onprocessinginstruction", {
              name: C.procInstName,
              body: C.procInstBody
            }), C.procInstName = C.procInstBody = "", C.state = T.TEXT) : (C.procInstBody += "?" + z, C.state = T.PROC_INST_BODY);
            continue;
          case T.OPEN_TAG:
            R(x, z) ? C.tagName += z : (vA(C), z === ">" ? tA(C) : z === "/" ? C.state = T.OPEN_TAG_SLASH : (O(z) || rA(C, "Invalid character in tag name"), C.state = T.ATTRIB));
            continue;
          case T.OPEN_TAG_SLASH:
            z === ">" ? (tA(C, !0), P(C)) : (rA(C, "Forward-slash in opening tag not followed by >"), C.state = T.ATTRIB);
            continue;
          case T.ATTRIB:
            if (O(z)) continue;
            z === ">" ? tA(C) : z === "/" ? C.state = T.OPEN_TAG_SLASH : R(I, z) ? (C.attribName = z, C.attribValue = "", C.state = T.ATTRIB_NAME) : rA(C, "Invalid attribute name");
            continue;
          case T.ATTRIB_NAME:
            z === "=" ? C.state = T.ATTRIB_VALUE : z === ">" ? (rA(C, "Attribute without value"), C.attribValue = C.attribName, dA(C), tA(C)) : O(z) ? C.state = T.ATTRIB_NAME_SAW_WHITE : R(x, z) ? C.attribName += z : rA(C, "Invalid attribute name");
            continue;
          case T.ATTRIB_NAME_SAW_WHITE:
            if (z === "=") C.state = T.ATTRIB_VALUE;
            else {
              if (O(z)) continue;
              rA(C, "Attribute without value"), C.tag.attributes[C.attribName] = "", C.attribValue = "", k(C, "onattribute", {
                name: C.attribName,
                value: ""
              }), C.attribName = "", z === ">" ? tA(C) : R(I, z) ? (C.attribName = z, C.state = T.ATTRIB_NAME) : (rA(C, "Invalid attribute name"), C.state = T.ATTRIB);
            }
            continue;
          case T.ATTRIB_VALUE:
            if (O(z)) continue;
            F(z) ? (C.q = z, C.state = T.ATTRIB_VALUE_QUOTED) : (rA(C, "Unquoted attribute value"), C.state = T.ATTRIB_VALUE_UNQUOTED, C.attribValue = z);
            continue;
          case T.ATTRIB_VALUE_QUOTED:
            if (z !== C.q) {
              z === "&" ? C.state = T.ATTRIB_VALUE_ENTITY_Q : C.attribValue += z;
              continue;
            }
            dA(C), C.q = "", C.state = T.ATTRIB_VALUE_CLOSED;
            continue;
          case T.ATTRIB_VALUE_CLOSED:
            O(z) ? C.state = T.ATTRIB : z === ">" ? tA(C) : z === "/" ? C.state = T.OPEN_TAG_SLASH : R(I, z) ? (rA(C, "No whitespace between attributes"), C.attribName = z, C.attribValue = "", C.state = T.ATTRIB_NAME) : rA(C, "Invalid attribute name");
            continue;
          case T.ATTRIB_VALUE_UNQUOTED:
            if (!g(z)) {
              z === "&" ? C.state = T.ATTRIB_VALUE_ENTITY_U : C.attribValue += z;
              continue;
            }
            dA(C), z === ">" ? tA(C) : C.state = T.ATTRIB;
            continue;
          case T.CLOSE_TAG:
            if (C.tagName) z === ">" ? P(C) : R(x, z) ? C.tagName += z : C.script ? (C.script += "</" + C.tagName, C.tagName = "", C.state = T.SCRIPT) : (O(z) || rA(C, "Invalid tagname in closing tag"), C.state = T.CLOSE_TAG_SAW_WHITE);
            else {
              if (O(z)) continue;
              V(I, z) ? C.script ? (C.script += "</" + z, C.state = T.SCRIPT) : rA(C, "Invalid tagname in closing tag.") : C.tagName = z;
            }
            continue;
          case T.CLOSE_TAG_SAW_WHITE:
            if (O(z)) continue;
            z === ">" ? P(C) : rA(C, "Invalid characters in closing tag");
            continue;
          case T.TEXT_ENTITY:
          case T.ATTRIB_VALUE_ENTITY_Q:
          case T.ATTRIB_VALUE_ENTITY_U:
            var G, v;
            switch (C.state) {
              case T.TEXT_ENTITY:
                G = T.TEXT, v = "textNode";
                break;
              case T.ATTRIB_VALUE_ENTITY_Q:
                G = T.ATTRIB_VALUE_QUOTED, v = "attribValue";
                break;
              case T.ATTRIB_VALUE_ENTITY_U:
                G = T.ATTRIB_VALUE_UNQUOTED, v = "attribValue";
                break;
            }
            z === ";" ? (C[v] += iA(C), C.entity = "", C.state = G) : R(C.entity.length ? N : _, z) ? C.entity += z : (rA(C, "Invalid character in entity name"), C[v] += "&" + C.entity + z, C.entity = "", C.state = G);
            continue;
          default:
            throw new Error(C, "Unknown state: " + C.state);
        }
      return C.position >= C.bufferCheckPosition && h(C), C;
    }
    String.fromCodePoint || (function() {
      var H = String.fromCharCode, C = Math.floor, J = function() {
        var z = 16384, pA = [], M, G, v = -1, eA = arguments.length;
        if (!eA) return "";
        for (var D = ""; ++v < eA; ) {
          var l = Number(arguments[v]);
          if (!isFinite(l) || l < 0 || l > 1114111 || C(l) !== l) throw RangeError("Invalid code point: " + l);
          l <= 65535 ? pA.push(l) : (l -= 65536, M = (l >> 10) + 55296, G = l % 1024 + 56320, pA.push(M, G)), (v + 1 === eA || pA.length > z) && (D += H.apply(null, pA), pA.length = 0);
        }
        return D;
      };
      Object.defineProperty ? Object.defineProperty(String, "fromCodePoint", {
        value: J,
        configurable: !0,
        writable: !0
      }) : String.fromCodePoint = J;
    })();
  })(typeof A > "u" ? A.sax = {} : A);
})), xs = /* @__PURE__ */ FA(((A, n) => {
  n.exports = { isArray: function(r) {
    return Array.isArray ? Array.isArray(r) : Object.prototype.toString.call(r) === "[object Array]";
  } };
})), Ts = /* @__PURE__ */ FA(((A, n) => {
  var r = xs().isArray;
  n.exports = {
    copyOptions: function(u) {
      var h, f = {};
      for (h in u) u.hasOwnProperty(h) && (f[h] = u[h]);
      return f;
    },
    ensureFlagExists: function(u, h) {
      (!(u in h) || typeof h[u] != "boolean") && (h[u] = !1);
    },
    ensureSpacesExists: function(u) {
      (!("spaces" in u) || typeof u.spaces != "number" && typeof u.spaces != "string") && (u.spaces = 0);
    },
    ensureAlwaysArrayExists: function(u) {
      (!("alwaysArray" in u) || typeof u.alwaysArray != "boolean" && !r(u.alwaysArray)) && (u.alwaysArray = !1);
    },
    ensureKeyExists: function(u, h) {
      (!(u + "Key" in h) || typeof h[u + "Key"] != "string") && (h[u + "Key"] = h.compact ? "_" + u : u);
    },
    checkFnExists: function(u, h) {
      return u + "Fn" in h;
    }
  };
})), Hl = /* @__PURE__ */ FA(((A, n) => {
  var r = jg(), u = {
    on: function() {
    },
    parse: function() {
    }
  }, h = Ts(), f = xs().isArray, a, o = !0, d;
  function U(F) {
    return a = h.copyOptions(F), h.ensureFlagExists("ignoreDeclaration", a), h.ensureFlagExists("ignoreInstruction", a), h.ensureFlagExists("ignoreAttributes", a), h.ensureFlagExists("ignoreText", a), h.ensureFlagExists("ignoreComment", a), h.ensureFlagExists("ignoreCdata", a), h.ensureFlagExists("ignoreDoctype", a), h.ensureFlagExists("compact", a), h.ensureFlagExists("alwaysChildren", a), h.ensureFlagExists("addParent", a), h.ensureFlagExists("trim", a), h.ensureFlagExists("nativeType", a), h.ensureFlagExists("nativeTypeAttributes", a), h.ensureFlagExists("sanitize", a), h.ensureFlagExists("instructionHasAttributes", a), h.ensureFlagExists("captureSpacesBetweenElements", a), h.ensureAlwaysArrayExists(a), h.ensureKeyExists("declaration", a), h.ensureKeyExists("instruction", a), h.ensureKeyExists("attributes", a), h.ensureKeyExists("text", a), h.ensureKeyExists("comment", a), h.ensureKeyExists("cdata", a), h.ensureKeyExists("doctype", a), h.ensureKeyExists("type", a), h.ensureKeyExists("name", a), h.ensureKeyExists("elements", a), h.ensureKeyExists("parent", a), h.checkFnExists("doctype", a), h.checkFnExists("instruction", a), h.checkFnExists("cdata", a), h.checkFnExists("comment", a), h.checkFnExists("text", a), h.checkFnExists("instructionName", a), h.checkFnExists("elementName", a), h.checkFnExists("attributeName", a), h.checkFnExists("attributeValue", a), h.checkFnExists("attributes", a), a;
  }
  function Q(F) {
    var g = Number(F);
    if (!isNaN(g)) return g;
    var R = F.toLowerCase();
    return R === "true" ? !0 : R === "false" ? !1 : F;
  }
  function B(F, g) {
    var R;
    if (a.compact) {
      if (!d[a[F + "Key"]] && (f(a.alwaysArray) ? a.alwaysArray.indexOf(a[F + "Key"]) !== -1 : a.alwaysArray) && (d[a[F + "Key"]] = []), d[a[F + "Key"]] && !f(d[a[F + "Key"]]) && (d[a[F + "Key"]] = [d[a[F + "Key"]]]), F + "Fn" in a && typeof g == "string" && (g = a[F + "Fn"](g, d)), F === "instruction" && ("instructionFn" in a || "instructionNameFn" in a)) {
        for (R in g) if (g.hasOwnProperty(R)) if ("instructionFn" in a) g[R] = a.instructionFn(g[R], R, d);
        else {
          var V = g[R];
          delete g[R], g[a.instructionNameFn(R, V, d)] = V;
        }
      }
      f(d[a[F + "Key"]]) ? d[a[F + "Key"]].push(g) : d[a[F + "Key"]] = g;
    } else {
      d[a.elementsKey] || (d[a.elementsKey] = []);
      var T = {};
      if (T[a.typeKey] = F, F === "instruction") {
        for (R in g) if (g.hasOwnProperty(R)) break;
        T[a.nameKey] = "instructionNameFn" in a ? a.instructionNameFn(R, g, d) : R, a.instructionHasAttributes ? (T[a.attributesKey] = g[R][a.attributesKey], "instructionFn" in a && (T[a.attributesKey] = a.instructionFn(T[a.attributesKey], R, d))) : ("instructionFn" in a && (g[R] = a.instructionFn(g[R], R, d)), T[a.instructionKey] = g[R]);
      } else
        F + "Fn" in a && (g = a[F + "Fn"](g, d)), T[a[F + "Key"]] = g;
      a.addParent && (T[a.parentKey] = d), d[a.elementsKey].push(T);
    }
  }
  function b(F) {
    if ("attributesFn" in a && F && (F = a.attributesFn(F, d)), (a.trim || "attributeValueFn" in a || "attributeNameFn" in a || a.nativeTypeAttributes) && F) {
      var g;
      for (g in F) if (F.hasOwnProperty(g) && (a.trim && (F[g] = F[g].trim()), a.nativeTypeAttributes && (F[g] = Q(F[g])), "attributeValueFn" in a && (F[g] = a.attributeValueFn(F[g], g, d)), "attributeNameFn" in a)) {
        var R = F[g];
        delete F[g], F[a.attributeNameFn(g, F[g], d)] = R;
      }
    }
    return F;
  }
  function m(F) {
    var g = {};
    if (F.body && (F.name.toLowerCase() === "xml" || a.instructionHasAttributes)) {
      for (var R = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|(\w+))\s*/g, V; (V = R.exec(F.body)) !== null; ) g[V[1]] = V[2] || V[3] || V[4];
      g = b(g);
    }
    if (F.name.toLowerCase() === "xml") {
      if (a.ignoreDeclaration) return;
      d[a.declarationKey] = {}, Object.keys(g).length && (d[a.declarationKey][a.attributesKey] = g), a.addParent && (d[a.declarationKey][a.parentKey] = d);
    } else {
      if (a.ignoreInstruction) return;
      a.trim && (F.body = F.body.trim());
      var T = {};
      a.instructionHasAttributes && Object.keys(g).length ? (T[F.name] = {}, T[F.name][a.attributesKey] = g) : T[F.name] = F.body, B("instruction", T);
    }
  }
  function w(F, g) {
    var R;
    if (typeof F == "object" && (g = F.attributes, F = F.name), g = b(g), "elementNameFn" in a && (F = a.elementNameFn(F, d)), a.compact) {
      if (R = {}, !a.ignoreAttributes && g && Object.keys(g).length) {
        R[a.attributesKey] = {};
        var V;
        for (V in g) g.hasOwnProperty(V) && (R[a.attributesKey][V] = g[V]);
      }
      !(F in d) && (f(a.alwaysArray) ? a.alwaysArray.indexOf(F) !== -1 : a.alwaysArray) && (d[F] = []), d[F] && !f(d[F]) && (d[F] = [d[F]]), f(d[F]) ? d[F].push(R) : d[F] = R;
    } else
      d[a.elementsKey] || (d[a.elementsKey] = []), R = {}, R[a.typeKey] = "element", R[a.nameKey] = F, !a.ignoreAttributes && g && Object.keys(g).length && (R[a.attributesKey] = g), a.alwaysChildren && (R[a.elementsKey] = []), d[a.elementsKey].push(R);
    R[a.parentKey] = d, d = R;
  }
  function y(F) {
    a.ignoreText || !F.trim() && !a.captureSpacesBetweenElements || (a.trim && (F = F.trim()), a.nativeType && (F = Q(F)), a.sanitize && (F = F.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")), B("text", F));
  }
  function I(F) {
    a.ignoreComment || (a.trim && (F = F.trim()), B("comment", F));
  }
  function x(F) {
    var g = d[a.parentKey];
    a.addParent || delete d[a.parentKey], d = g;
  }
  function _(F) {
    a.ignoreCdata || (a.trim && (F = F.trim()), B("cdata", F));
  }
  function N(F) {
    a.ignoreDoctype || (F = F.replace(/^ /, ""), a.trim && (F = F.trim()), B("doctype", F));
  }
  function O(F) {
    F.note = F;
  }
  n.exports = function(F, g) {
    var R = o ? r.parser(!0, {}) : R = new u.Parser("UTF-8"), V = {};
    if (d = V, a = U(g), o ? (R.opt = { strictEntities: !0 }, R.onopentag = w, R.ontext = y, R.oncomment = I, R.onclosetag = x, R.onerror = O, R.oncdata = _, R.ondoctype = N, R.onprocessinginstruction = m) : (R.on("startElement", w), R.on("text", y), R.on("comment", I), R.on("endElement", x), R.on("error", O)), o) R.write(F).close();
    else if (!R.parse(F)) throw new Error("XML parsing error: " + R.getError());
    if (V[a.elementsKey]) {
      var T = V[a.elementsKey];
      delete V[a.elementsKey], V[a.elementsKey] = T, delete V.text;
    }
    return V;
  };
})), zg = /* @__PURE__ */ FA(((A, n) => {
  var r = Ts(), u = Hl();
  function h(f) {
    var a = r.copyOptions(f);
    return r.ensureSpacesExists(a), a;
  }
  n.exports = function(f, a) {
    var o = h(a), d = u(f, o), U, Q = "compact" in o && o.compact ? "_parent" : "parent";
    return "addParent" in o && o.addParent ? U = JSON.stringify(d, function(B, b) {
      return B === Q ? "_" : b;
    }, o.spaces) : U = JSON.stringify(d, null, o.spaces), U.replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  };
})), Ll = /* @__PURE__ */ FA(((A, n) => {
  var r = Ts(), u = xs().isArray, h, f;
  function a(F) {
    var g = r.copyOptions(F);
    return r.ensureFlagExists("ignoreDeclaration", g), r.ensureFlagExists("ignoreInstruction", g), r.ensureFlagExists("ignoreAttributes", g), r.ensureFlagExists("ignoreText", g), r.ensureFlagExists("ignoreComment", g), r.ensureFlagExists("ignoreCdata", g), r.ensureFlagExists("ignoreDoctype", g), r.ensureFlagExists("compact", g), r.ensureFlagExists("indentText", g), r.ensureFlagExists("indentCdata", g), r.ensureFlagExists("indentAttributes", g), r.ensureFlagExists("indentInstruction", g), r.ensureFlagExists("fullTagEmptyElement", g), r.ensureFlagExists("noQuotesForNativeAttributes", g), r.ensureSpacesExists(g), typeof g.spaces == "number" && (g.spaces = Array(g.spaces + 1).join(" ")), r.ensureKeyExists("declaration", g), r.ensureKeyExists("instruction", g), r.ensureKeyExists("attributes", g), r.ensureKeyExists("text", g), r.ensureKeyExists("comment", g), r.ensureKeyExists("cdata", g), r.ensureKeyExists("doctype", g), r.ensureKeyExists("type", g), r.ensureKeyExists("name", g), r.ensureKeyExists("elements", g), r.checkFnExists("doctype", g), r.checkFnExists("instruction", g), r.checkFnExists("cdata", g), r.checkFnExists("comment", g), r.checkFnExists("text", g), r.checkFnExists("instructionName", g), r.checkFnExists("elementName", g), r.checkFnExists("attributeName", g), r.checkFnExists("attributeValue", g), r.checkFnExists("attributes", g), r.checkFnExists("fullTagEmptyElement", g), g;
  }
  function o(F, g, R) {
    return (!R && F.spaces ? `
` : "") + Array(g + 1).join(F.spaces);
  }
  function d(F, g, R) {
    if (g.ignoreAttributes) return "";
    "attributesFn" in g && (F = g.attributesFn(F, f, h));
    var V, T, $, uA, k = [];
    for (V in F) F.hasOwnProperty(V) && F[V] !== null && F[V] !== void 0 && (uA = g.noQuotesForNativeAttributes && typeof F[V] != "string" ? "" : '"', T = "" + F[V], T = T.replace(/"/g, "&quot;"), $ = "attributeNameFn" in g ? g.attributeNameFn(V, T, f, h) : V, k.push(g.spaces && g.indentAttributes ? o(g, R + 1, !1) : " "), k.push($ + "=" + uA + ("attributeValueFn" in g ? g.attributeValueFn(T, V, f, h) : T) + uA));
    return F && Object.keys(F).length && g.spaces && g.indentAttributes && k.push(o(g, R, !1)), k.join("");
  }
  function U(F, g, R) {
    return h = F, f = "xml", g.ignoreDeclaration ? "" : "<?xml" + d(F[g.attributesKey], g, R) + "?>";
  }
  function Q(F, g, R) {
    if (g.ignoreInstruction) return "";
    var V;
    for (V in F) if (F.hasOwnProperty(V)) break;
    var T = "instructionNameFn" in g ? g.instructionNameFn(V, F[V], f, h) : V;
    if (typeof F[V] == "object")
      return h = F, f = T, "<?" + T + d(F[V][g.attributesKey], g, R) + "?>";
    var $ = F[V] ? F[V] : "";
    return "instructionFn" in g && ($ = g.instructionFn($, V, f, h)), "<?" + T + ($ ? " " + $ : "") + "?>";
  }
  function B(F, g) {
    return g.ignoreComment ? "" : "<!--" + ("commentFn" in g ? g.commentFn(F, f, h) : F) + "-->";
  }
  function b(F, g) {
    return g.ignoreCdata ? "" : "<![CDATA[" + ("cdataFn" in g ? g.cdataFn(F, f, h) : F.replace("]]>", "]]]]><![CDATA[>")) + "]]>";
  }
  function m(F, g) {
    return g.ignoreDoctype ? "" : "<!DOCTYPE " + ("doctypeFn" in g ? g.doctypeFn(F, f, h) : F) + ">";
  }
  function w(F, g) {
    return g.ignoreText ? "" : (F = "" + F, F = F.replace(/&amp;/g, "&"), F = F.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), "textFn" in g ? g.textFn(F, f, h) : F);
  }
  function y(F, g) {
    var R;
    if (F.elements && F.elements.length) for (R = 0; R < F.elements.length; ++R) switch (F.elements[R][g.typeKey]) {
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
  function I(F, g, R) {
    h = F, f = F.name;
    var V = [], T = "elementNameFn" in g ? g.elementNameFn(F.name, F) : F.name;
    V.push("<" + T), F[g.attributesKey] && V.push(d(F[g.attributesKey], g, R));
    var $ = F[g.elementsKey] && F[g.elementsKey].length || F[g.attributesKey] && F[g.attributesKey]["xml:space"] === "preserve";
    return $ || ("fullTagEmptyElementFn" in g ? $ = g.fullTagEmptyElementFn(F.name, F) : $ = g.fullTagEmptyElement), $ ? (V.push(">"), F[g.elementsKey] && F[g.elementsKey].length && (V.push(x(F[g.elementsKey], g, R + 1)), h = F, f = F.name), V.push(g.spaces && y(F, g) ? `
` + Array(R + 1).join(g.spaces) : ""), V.push("</" + T + ">")) : V.push("/>"), V.join("");
  }
  function x(F, g, R, V) {
    return F.reduce(function(T, $) {
      var uA = o(g, R, V && !T);
      switch ($.type) {
        case "element":
          return T + uA + I($, g, R);
        case "comment":
          return T + uA + B($[g.commentKey], g);
        case "doctype":
          return T + uA + m($[g.doctypeKey], g);
        case "cdata":
          return T + (g.indentCdata ? uA : "") + b($[g.cdataKey], g);
        case "text":
          return T + (g.indentText ? uA : "") + w($[g.textKey], g);
        case "instruction":
          var k = {};
          return k[$[g.nameKey]] = $[g.attributesKey] ? $ : $[g.instructionKey], T + (g.indentInstruction ? uA : "") + Q(k, g, R);
      }
    }, "");
  }
  function _(F, g, R) {
    var V;
    for (V in F) if (F.hasOwnProperty(V)) switch (V) {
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
  function N(F, g, R, V, T) {
    h = F, f = g;
    var $ = "elementNameFn" in R ? R.elementNameFn(g, F) : g;
    if (typeof F > "u" || F === null || F === "") return "fullTagEmptyElementFn" in R && R.fullTagEmptyElementFn(g, F) || R.fullTagEmptyElement ? "<" + $ + "></" + $ + ">" : "<" + $ + "/>";
    var uA = [];
    if (g) {
      if (uA.push("<" + $), typeof F != "object")
        return uA.push(">" + w(F, R) + "</" + $ + ">"), uA.join("");
      F[R.attributesKey] && uA.push(d(F[R.attributesKey], R, V));
      var k = _(F, R, !0) || F[R.attributesKey] && F[R.attributesKey]["xml:space"] === "preserve";
      if (k || ("fullTagEmptyElementFn" in R ? k = R.fullTagEmptyElementFn(g, F) : k = R.fullTagEmptyElement), k) uA.push(">");
      else
        return uA.push("/>"), uA.join("");
    }
    return uA.push(O(F, R, V + 1, !1)), h = F, f = g, g && uA.push((T ? o(R, V, !1) : "") + "</" + $ + ">"), uA.join("");
  }
  function O(F, g, R, V) {
    var T, $, uA, k = [];
    for ($ in F) if (F.hasOwnProperty($))
      for (uA = u(F[$]) ? F[$] : [F[$]], T = 0; T < uA.length; ++T) {
        switch ($) {
          case g.declarationKey:
            k.push(U(uA[T], g, R));
            break;
          case g.instructionKey:
            k.push((g.indentInstruction ? o(g, R, V) : "") + Q(uA[T], g, R));
            break;
          case g.attributesKey:
          case g.parentKey:
            break;
          case g.textKey:
            k.push((g.indentText ? o(g, R, V) : "") + w(uA[T], g));
            break;
          case g.cdataKey:
            k.push((g.indentCdata ? o(g, R, V) : "") + b(uA[T], g));
            break;
          case g.doctypeKey:
            k.push(o(g, R, V) + m(uA[T], g));
            break;
          case g.commentKey:
            k.push(o(g, R, V) + B(uA[T], g));
            break;
          default:
            k.push(o(g, R, V) + N(uA[T], $, g, R, _(uA[T], g)));
        }
        V = V && !k.length;
      }
    return k.join("");
  }
  n.exports = function(F, g) {
    g = a(g);
    var R = [];
    return h = F, f = "_root_", g.compact ? R.push(O(F, g, 0, !0)) : (F[g.declarationKey] && R.push(U(F[g.declarationKey], g, 0)), F[g.elementsKey] && F[g.elementsKey].length && R.push(x(F[g.elementsKey], g, 0, !R.length))), R.join("");
  };
})), Jg = /* @__PURE__ */ FA(((A, n) => {
  var r = Ll();
  n.exports = function(u, h) {
    u instanceof Buffer && (u = u.toString());
    var f = null;
    if (typeof u == "string") try {
      f = JSON.parse(u);
    } catch {
      throw new Error("The JSON structure is invalid");
    }
    else f = u;
    return r(f, h);
  };
})), ri = (/* @__PURE__ */ FA(((A, n) => {
  n.exports = {
    xml2js: Hl(),
    xml2json: zg(),
    js2xml: Ll(),
    json2xml: Jg()
  };
})))(), Ss = (A) => {
  switch (A.type) {
    case void 0:
    case "element":
      const n = new qg(A.name, A.attributes), r = A.elements || [];
      for (const u of r) {
        const h = Ss(u);
        h !== void 0 && n.push(h);
      }
      return n;
    case "text":
      return A.text;
    default:
      return;
  }
}, Yg = class extends NA {
}, qg = class extends mA {
  static fromXmlString(A) {
    return Ss((0, ri.xml2js)(A, { compact: !1 }));
  }
  constructor(A, n) {
    super(A), n && this.root.push(new Yg(n));
  }
  push(A) {
    this.root.push(A);
  }
}, Zg = class extends mA {
  constructor(A) {
    super(""), hA(this, "_attr", void 0), this._attr = A;
  }
  prepForXml(A) {
    return { _attr: this._attr };
  }
}, Dl = class extends mA {
  constructor(A, n) {
    super(A), n && (this.root = n.root);
  }
}, pe = (A) => {
  if (isNaN(A)) throw new Error(`Invalid value '${A}' specified. Must be an integer.`);
  return Math.floor(A);
}, ni = (A) => {
  const n = pe(A);
  if (n < 0) throw new Error(`Invalid value '${A}' specified. Must be a positive integer.`);
  return n;
}, Rl = (A, n) => {
  const r = n * 2;
  if (A.length !== r || isNaN(+`0x${A}`)) throw new Error(`Invalid hex value '${A}'. Expected ${r} digit hex value`);
  return A;
}, Ro = (A) => Rl(A, 1), Hs = (A) => {
  const n = A.slice(-2), r = A.substring(0, A.length - 2);
  return `${Number(r)}${n}`;
}, Ol = (A) => {
  const n = Hs(A);
  if (parseFloat(n) < 0) throw new Error(`Invalid value '${n}' specified. Expected a positive number.`);
  return n;
}, fr = (A) => A === "auto" ? A : Rl(A.charAt(0) === "#" ? A.substring(1) : A, 3), nt = (A) => typeof A == "string" ? Hs(A) : pe(A), $g = (A) => typeof A == "string" ? Ol(A) : ni(A), de = (A) => typeof A == "string" ? Ol(A) : ni(A), Aw = (A) => {
  const n = A.substring(0, A.length - 1);
  return `${Number(n)}%`;
}, Nl = (A) => typeof A == "number" ? pe(A) : A.slice(-1) === "%" ? Aw(A) : Hs(A), ew = ni, tw = ni, rw = (A) => A.toISOString(), CA = class extends mA {
  constructor(A, n = !0) {
    super(A), n !== !0 && this.root.push(new ge({ val: n }));
  }
}, Yi = class extends mA {
  constructor(A, n) {
    super(A), this.root.push(new ge({ val: $g(n) }));
  }
}, nw = class extends mA {
}, Mt = class extends mA {
  constructor(A, n) {
    super(A), this.root.push(new ge({ val: n }));
  }
}, Nr = (A, n) => new bA({
  name: A,
  attributes: { value: {
    key: "w:val",
    value: n
  } }
}), Vr = class extends mA {
  constructor(A, n) {
    super(A), this.root.push(new ge({ val: n }));
  }
}, Dt = class extends mA {
  constructor(A, n) {
    super(A), this.root.push(n);
  }
}, bA = class extends mA {
  constructor({ name: A, attributes: n, children: r }) {
    super(A), n && this.root.push(new fl(n)), r && this.root.push(...r);
  }
}, fe = {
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
}, kl = (A) => new bA({
  name: "w:jc",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), re = (A, { color: n, size: r, space: u, style: h }) => new bA({
  name: A,
  attributes: {
    style: {
      key: "w:val",
      value: h
    },
    color: {
      key: "w:color",
      value: n === void 0 ? void 0 : fr(n)
    },
    size: {
      key: "w:sz",
      value: r === void 0 ? void 0 : ew(r)
    },
    space: {
      key: "w:space",
      value: u === void 0 ? void 0 : tw(u)
    }
  }
}), mr = {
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
}, iw = class extends vt {
  constructor(A) {
    super("w:pBdr"), A.top && this.root.push(re("w:top", A.top)), A.bottom && this.root.push(re("w:bottom", A.bottom)), A.left && this.root.push(re("w:left", A.left)), A.right && this.root.push(re("w:right", A.right)), A.between && this.root.push(re("w:between", A.between));
  }
}, sw = class extends mA {
  constructor() {
    super("w:pBdr");
    const A = re("w:bottom", {
      color: "auto",
      space: 1,
      style: mr.SINGLE,
      size: 6
    });
    this.root.push(A);
  }
}, aw = ({ start: A, end: n, left: r, right: u, hanging: h, firstLine: f, firstLineChars: a }) => new bA({
  name: "w:ind",
  attributes: {
    start: {
      key: "w:start",
      value: A === void 0 ? void 0 : nt(A)
    },
    end: {
      key: "w:end",
      value: n === void 0 ? void 0 : nt(n)
    },
    left: {
      key: "w:left",
      value: r === void 0 ? void 0 : nt(r)
    },
    right: {
      key: "w:right",
      value: u === void 0 ? void 0 : nt(u)
    },
    hanging: {
      key: "w:hanging",
      value: h === void 0 ? void 0 : de(h)
    },
    firstLine: {
      key: "w:firstLine",
      value: f === void 0 ? void 0 : de(f)
    },
    firstLineChars: {
      key: "w:firstLineChars",
      value: a === void 0 ? void 0 : pe(a)
    }
  }
}), ow = () => new bA({ name: "w:br" }), Ls = {
  BEGIN: "begin",
  END: "end",
  SEPARATE: "separate"
}, Ds = (A, n) => new bA({
  name: "w:fldChar",
  attributes: {
    type: {
      key: "w:fldCharType",
      value: A
    },
    dirty: {
      key: "w:dirty",
      value: n
    }
  }
}), On = (A) => Ds(Ls.BEGIN, A), Nn = (A) => Ds(Ls.SEPARATE, A), kn = (A) => Ds(Ls.END, A), dr = {
  DEFAULT: "default",
  PRESERVE: "preserve"
}, pr = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { space: "xml:space" });
  }
}, lw = class extends mA {
  constructor() {
    super("w:instrText"), this.root.push(new pr({ space: dr.PRESERVE })), this.root.push("PAGE");
  }
}, uw = class extends mA {
  constructor() {
    super("w:instrText"), this.root.push(new pr({ space: dr.PRESERVE })), this.root.push("NUMPAGES");
  }
}, cw = class extends mA {
  constructor() {
    super("w:instrText"), this.root.push(new pr({ space: dr.PRESERVE })), this.root.push("SECTIONPAGES");
  }
}, hw = class extends mA {
  constructor() {
    super("w:instrText"), this.root.push(new pr({ space: dr.PRESERVE })), this.root.push("SECTION");
  }
}, ii = ({ fill: A, color: n, type: r }) => new bA({
  name: "w:shd",
  attributes: {
    fill: {
      key: "w:fill",
      value: A === void 0 ? void 0 : fr(A)
    },
    color: {
      key: "w:color",
      value: n === void 0 ? void 0 : fr(n)
    },
    type: {
      key: "w:val",
      value: r
    }
  }
}), Qe = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date"
    });
  }
}, fw = class extends mA {
  constructor(A) {
    super("w:del"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, dw = class extends mA {
  constructor(A) {
    super("w:ins"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, pw = { DOT: "dot" }, gw = (A = pw.DOT) => new bA({
  name: "w:em",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), ww = class extends mA {
  constructor(A) {
    super("w:spacing"), this.root.push(new ge({ val: nt(A) }));
  }
}, Bw = class extends mA {
  constructor(A) {
    super("w:color"), this.root.push(new ge({ val: fr(A) }));
  }
}, mw = class extends mA {
  constructor(A) {
    super("w:highlight"), this.root.push(new ge({ val: A }));
  }
}, vw = class extends mA {
  constructor(A) {
    super("w:highlightCs"), this.root.push(new ge({ val: A }));
  }
}, yw = (A) => new bA({
  name: "w:lang",
  attributes: {
    value: {
      key: "w:val",
      value: A.value
    },
    eastAsia: {
      key: "w:eastAsia",
      value: A.eastAsia
    },
    bidirectional: {
      key: "w:bidi",
      value: A.bidirectional
    }
  }
}), qi = (A, n) => {
  if (typeof A == "string") {
    const u = A;
    return new bA({
      name: "w:rFonts",
      attributes: {
        ascii: {
          key: "w:ascii",
          value: u
        },
        cs: {
          key: "w:cs",
          value: u
        },
        eastAsia: {
          key: "w:eastAsia",
          value: u
        },
        hAnsi: {
          key: "w:hAnsi",
          value: u
        },
        hint: {
          key: "w:hint",
          value: n
        }
      }
    });
  }
  const r = A;
  return new bA({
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
}, Kl = (A) => new bA({
  name: "w:vertAlign",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), Cw = () => Kl("superscript"), Fw = () => Kl("subscript"), Ml = {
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
}, Ew = (A = Ml.SINGLE, n) => new bA({
  name: "w:u",
  attributes: {
    val: {
      key: "w:val",
      value: A
    },
    color: {
      key: "w:color",
      value: n === void 0 ? void 0 : fr(n)
    }
  }
}), Ft = class extends vt {
  constructor(A) {
    if (super("w:rPr"), !A) return;
    if (A.style && this.push(new Mt("w:rStyle", A.style)), A.font && (typeof A.font == "string" ? this.push(qi(A.font)) : "name" in A.font ? this.push(qi(A.font.name, A.font.hint)) : this.push(qi(A.font))), A.bold !== void 0 && this.push(new CA("w:b", A.bold)), A.boldComplexScript === void 0 && A.bold !== void 0 || A.boldComplexScript) {
      var n;
      this.push(new CA("w:bCs", (n = A.boldComplexScript) !== null && n !== void 0 ? n : A.bold));
    }
    if (A.italics !== void 0 && this.push(new CA("w:i", A.italics)), A.italicsComplexScript === void 0 && A.italics !== void 0 || A.italicsComplexScript) {
      var r;
      this.push(new CA("w:iCs", (r = A.italicsComplexScript) !== null && r !== void 0 ? r : A.italics));
    }
    A.smallCaps !== void 0 ? this.push(new CA("w:smallCaps", A.smallCaps)) : A.allCaps !== void 0 && this.push(new CA("w:caps", A.allCaps)), A.strike !== void 0 && this.push(new CA("w:strike", A.strike)), A.doubleStrike !== void 0 && this.push(new CA("w:dstrike", A.doubleStrike)), A.emboss !== void 0 && this.push(new CA("w:emboss", A.emboss)), A.imprint !== void 0 && this.push(new CA("w:imprint", A.imprint)), A.noProof !== void 0 && this.push(new CA("w:noProof", A.noProof)), A.snapToGrid !== void 0 && this.push(new CA("w:snapToGrid", A.snapToGrid)), A.vanish && this.push(new CA("w:vanish", A.vanish)), A.color && this.push(new Bw(A.color)), A.characterSpacing && this.push(new ww(A.characterSpacing)), A.scale !== void 0 && this.push(new Vr("w:w", A.scale)), A.kern && this.push(new Yi("w:kern", A.kern)), A.position && this.push(new Mt("w:position", A.position)), A.size !== void 0 && this.push(new Yi("w:sz", A.size));
    const u = A.sizeComplexScript === void 0 || A.sizeComplexScript === !0 ? A.size : A.sizeComplexScript;
    u && this.push(new Yi("w:szCs", u)), A.highlight && this.push(new mw(A.highlight));
    const h = A.highlightComplexScript === void 0 || A.highlightComplexScript === !0 ? A.highlight : A.highlightComplexScript;
    h && this.push(new vw(h)), A.underline && this.push(Ew(A.underline.type, A.underline.color)), A.effect && this.push(new Mt("w:effect", A.effect)), A.border && this.push(re("w:bdr", A.border)), A.shading && this.push(ii(A.shading)), A.subScript && this.push(Fw()), A.superScript && this.push(Cw()), A.rightToLeft !== void 0 && this.push(new CA("w:rtl", A.rightToLeft)), A.emphasisMark && this.push(gw(A.emphasisMark.type)), A.language && this.push(yw(A.language)), A.specVanish && this.push(new CA("w:specVanish", A.vanish)), A.math && this.push(new CA("w:oMath", A.math)), A.revision && this.push(new Uw(A.revision));
  }
  push(A) {
    this.root.push(A);
  }
}, Qw = class extends Ft {
  constructor(A) {
    super(A), A?.insertion && this.push(new dw(A.insertion)), A?.deletion && this.push(new fw(A.deletion));
  }
}, Uw = class extends mA {
  constructor(A) {
    super("w:rPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.addChildElement(new Ft(A));
  }
}, ds = class extends mA {
  constructor(A) {
    if (super("w:t"), typeof A == "string")
      this.root.push(new pr({ space: dr.PRESERVE })), this.root.push(A);
    else {
      var n;
      this.root.push(new pr({ space: (n = A.space) !== null && n !== void 0 ? n : dr.DEFAULT })), this.root.push(A.text);
    }
  }
}, Kn = {
  CURRENT: "CURRENT",
  TOTAL_PAGES: "TOTAL_PAGES",
  TOTAL_PAGES_IN_SECTION: "TOTAL_PAGES_IN_SECTION",
  CURRENT_SECTION: "SECTION"
}, Vt = class extends mA {
  constructor(A) {
    if (super("w:r"), hA(this, "properties", void 0), this.properties = new Ft(A), this.root.push(this.properties), A.break) for (let n = 0; n < A.break; n++) this.root.push(ow());
    if (A.children) for (const n of A.children) {
      if (typeof n == "string") {
        switch (n) {
          case Kn.CURRENT:
            this.root.push(On()), this.root.push(new lw()), this.root.push(Nn()), this.root.push(kn());
            break;
          case Kn.TOTAL_PAGES:
            this.root.push(On()), this.root.push(new uw()), this.root.push(Nn()), this.root.push(kn());
            break;
          case Kn.TOTAL_PAGES_IN_SECTION:
            this.root.push(On()), this.root.push(new cw()), this.root.push(Nn()), this.root.push(kn());
            break;
          case Kn.CURRENT_SECTION:
            this.root.push(On()), this.root.push(new hw()), this.root.push(Nn()), this.root.push(kn());
            break;
          default:
            this.root.push(new ds(n));
            break;
        }
        continue;
      }
      this.root.push(n);
    }
    else A.text !== void 0 && this.root.push(new ds(A.text));
  }
}, Oe = class extends Vt {
  constructor(A) {
    super(typeof A == "string" ? { text: A } : A);
  }
}, Yr = /* @__PURE__ */ FA(((A, n) => {
  n.exports = r;
  function r(u, h) {
    if (!u) throw new Error(h || "Assertion failed");
  }
  r.equal = function(h, f, a) {
    if (h != f) throw new Error(a || "Assertion failed: " + h + " != " + f);
  };
})), ze = /* @__PURE__ */ FA(((A) => {
  var n = Yr();
  A.inherits = yt();
  function r(k, q) {
    return (k.charCodeAt(q) & 64512) !== 55296 || q < 0 || q + 1 >= k.length ? !1 : (k.charCodeAt(q + 1) & 64512) === 56320;
  }
  function u(k, q) {
    if (Array.isArray(k)) return k.slice();
    if (!k) return [];
    var L = [];
    if (typeof k == "string")
      if (q) {
        if (q === "hex")
          for (k = k.replace(/[^a-z0-9]+/gi, ""), k.length % 2 !== 0 && (k = "0" + k), lA = 0; lA < k.length; lA += 2) L.push(parseInt(k[lA] + k[lA + 1], 16));
      } else for (var Z = 0, lA = 0; lA < k.length; lA++) {
        var rA = k.charCodeAt(lA);
        rA < 128 ? L[Z++] = rA : rA < 2048 ? (L[Z++] = rA >> 6 | 192, L[Z++] = rA & 63 | 128) : r(k, lA) ? (rA = 65536 + ((rA & 1023) << 10) + (k.charCodeAt(++lA) & 1023), L[Z++] = rA >> 18 | 240, L[Z++] = rA >> 12 & 63 | 128, L[Z++] = rA >> 6 & 63 | 128, L[Z++] = rA & 63 | 128) : (L[Z++] = rA >> 12 | 224, L[Z++] = rA >> 6 & 63 | 128, L[Z++] = rA & 63 | 128);
      }
    else for (lA = 0; lA < k.length; lA++) L[lA] = k[lA] | 0;
    return L;
  }
  A.toArray = u;
  function h(k) {
    for (var q = "", L = 0; L < k.length; L++) q += o(k[L].toString(16));
    return q;
  }
  A.toHex = h;
  function f(k) {
    return (k >>> 24 | k >>> 8 & 65280 | k << 8 & 16711680 | (k & 255) << 24) >>> 0;
  }
  A.htonl = f;
  function a(k, q) {
    for (var L = "", Z = 0; Z < k.length; Z++) {
      var lA = k[Z];
      q === "little" && (lA = f(lA)), L += d(lA.toString(16));
    }
    return L;
  }
  A.toHex32 = a;
  function o(k) {
    return k.length === 1 ? "0" + k : k;
  }
  A.zero2 = o;
  function d(k) {
    return k.length === 7 ? "0" + k : k.length === 6 ? "00" + k : k.length === 5 ? "000" + k : k.length === 4 ? "0000" + k : k.length === 3 ? "00000" + k : k.length === 2 ? "000000" + k : k.length === 1 ? "0000000" + k : k;
  }
  A.zero8 = d;
  function U(k, q, L, Z) {
    var lA = L - q;
    n(lA % 4 === 0);
    for (var rA = new Array(lA / 4), vA = 0, sA = q; vA < rA.length; vA++, sA += 4) {
      var dA;
      Z === "big" ? dA = k[sA] << 24 | k[sA + 1] << 16 | k[sA + 2] << 8 | k[sA + 3] : dA = k[sA + 3] << 24 | k[sA + 2] << 16 | k[sA + 1] << 8 | k[sA], rA[vA] = dA >>> 0;
    }
    return rA;
  }
  A.join32 = U;
  function Q(k, q) {
    for (var L = new Array(k.length * 4), Z = 0, lA = 0; Z < k.length; Z++, lA += 4) {
      var rA = k[Z];
      q === "big" ? (L[lA] = rA >>> 24, L[lA + 1] = rA >>> 16 & 255, L[lA + 2] = rA >>> 8 & 255, L[lA + 3] = rA & 255) : (L[lA + 3] = rA >>> 24, L[lA + 2] = rA >>> 16 & 255, L[lA + 1] = rA >>> 8 & 255, L[lA] = rA & 255);
    }
    return L;
  }
  A.split32 = Q;
  function B(k, q) {
    return k >>> q | k << 32 - q;
  }
  A.rotr32 = B;
  function b(k, q) {
    return k << q | k >>> 32 - q;
  }
  A.rotl32 = b;
  function m(k, q) {
    return k + q >>> 0;
  }
  A.sum32 = m;
  function w(k, q, L) {
    return k + q + L >>> 0;
  }
  A.sum32_3 = w;
  function y(k, q, L, Z) {
    return k + q + L + Z >>> 0;
  }
  A.sum32_4 = y;
  function I(k, q, L, Z, lA) {
    return k + q + L + Z + lA >>> 0;
  }
  A.sum32_5 = I;
  function x(k, q, L, Z) {
    var lA = k[q], rA = Z + k[q + 1] >>> 0;
    k[q] = (rA < Z ? 1 : 0) + L + lA >>> 0, k[q + 1] = rA;
  }
  A.sum64 = x;
  function _(k, q, L, Z) {
    return (q + Z >>> 0 < q ? 1 : 0) + k + L >>> 0;
  }
  A.sum64_hi = _;
  function N(k, q, L, Z) {
    return q + Z >>> 0;
  }
  A.sum64_lo = N;
  function O(k, q, L, Z, lA, rA, vA, sA) {
    var dA = 0, tA = q;
    return tA = tA + Z >>> 0, dA += tA < q ? 1 : 0, tA = tA + rA >>> 0, dA += tA < rA ? 1 : 0, tA = tA + sA >>> 0, dA += tA < sA ? 1 : 0, k + L + lA + vA + dA >>> 0;
  }
  A.sum64_4_hi = O;
  function F(k, q, L, Z, lA, rA, vA, sA) {
    return q + Z + rA + sA >>> 0;
  }
  A.sum64_4_lo = F;
  function g(k, q, L, Z, lA, rA, vA, sA, dA, tA) {
    var P = 0, iA = q;
    return iA = iA + Z >>> 0, P += iA < q ? 1 : 0, iA = iA + rA >>> 0, P += iA < rA ? 1 : 0, iA = iA + sA >>> 0, P += iA < sA ? 1 : 0, iA = iA + tA >>> 0, P += iA < tA ? 1 : 0, k + L + lA + vA + dA + P >>> 0;
  }
  A.sum64_5_hi = g;
  function R(k, q, L, Z, lA, rA, vA, sA, dA, tA) {
    return q + Z + rA + sA + tA >>> 0;
  }
  A.sum64_5_lo = R;
  function V(k, q, L) {
    return (q << 32 - L | k >>> L) >>> 0;
  }
  A.rotr64_hi = V;
  function T(k, q, L) {
    return (k << 32 - L | q >>> L) >>> 0;
  }
  A.rotr64_lo = T;
  function $(k, q, L) {
    return k >>> L;
  }
  A.shr64_hi = $;
  function uA(k, q, L) {
    return (k << 32 - L | q >>> L) >>> 0;
  }
  A.shr64_lo = uA;
})), qr = /* @__PURE__ */ FA(((A) => {
  var n = ze(), r = Yr();
  function u() {
    this.pending = null, this.pendingTotal = 0, this.blockSize = this.constructor.blockSize, this.outSize = this.constructor.outSize, this.hmacStrength = this.constructor.hmacStrength, this.padLength = this.constructor.padLength / 8, this.endian = "big", this._delta8 = this.blockSize / 8, this._delta32 = this.blockSize / 32;
  }
  A.BlockHash = u, u.prototype.update = function(f, a) {
    if (f = n.toArray(f, a), this.pending ? this.pending = this.pending.concat(f) : this.pending = f, this.pendingTotal += f.length, this.pending.length >= this._delta8) {
      f = this.pending;
      var o = f.length % this._delta8;
      this.pending = f.slice(f.length - o, f.length), this.pending.length === 0 && (this.pending = null), f = n.join32(f, 0, f.length - o, this.endian);
      for (var d = 0; d < f.length; d += this._delta32) this._update(f, d, d + this._delta32);
    }
    return this;
  }, u.prototype.digest = function(f) {
    return this.update(this._pad()), r(this.pending === null), this._digest(f);
  }, u.prototype._pad = function() {
    var f = this.pendingTotal, a = this._delta8, o = a - (f + this.padLength) % a, d = new Array(o + this.padLength);
    d[0] = 128;
    for (var U = 1; U < o; U++) d[U] = 0;
    if (f <<= 3, this.endian === "big") {
      for (var Q = 8; Q < this.padLength; Q++) d[U++] = 0;
      d[U++] = 0, d[U++] = 0, d[U++] = 0, d[U++] = 0, d[U++] = f >>> 24 & 255, d[U++] = f >>> 16 & 255, d[U++] = f >>> 8 & 255, d[U++] = f & 255;
    } else
      for (d[U++] = f & 255, d[U++] = f >>> 8 & 255, d[U++] = f >>> 16 & 255, d[U++] = f >>> 24 & 255, d[U++] = 0, d[U++] = 0, d[U++] = 0, d[U++] = 0, Q = 8; Q < this.padLength; Q++) d[U++] = 0;
    return d;
  };
})), Pl = /* @__PURE__ */ FA(((A) => {
  var n = ze().rotr32;
  function r(Q, B, b, m) {
    if (Q === 0) return u(B, b, m);
    if (Q === 1 || Q === 3) return f(B, b, m);
    if (Q === 2) return h(B, b, m);
  }
  A.ft_1 = r;
  function u(Q, B, b) {
    return Q & B ^ ~Q & b;
  }
  A.ch32 = u;
  function h(Q, B, b) {
    return Q & B ^ Q & b ^ B & b;
  }
  A.maj32 = h;
  function f(Q, B, b) {
    return Q ^ B ^ b;
  }
  A.p32 = f;
  function a(Q) {
    return n(Q, 2) ^ n(Q, 13) ^ n(Q, 22);
  }
  A.s0_256 = a;
  function o(Q) {
    return n(Q, 6) ^ n(Q, 11) ^ n(Q, 25);
  }
  A.s1_256 = o;
  function d(Q) {
    return n(Q, 7) ^ n(Q, 18) ^ Q >>> 3;
  }
  A.g0_256 = d;
  function U(Q) {
    return n(Q, 17) ^ n(Q, 19) ^ Q >>> 10;
  }
  A.g1_256 = U;
})), bw = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = qr(), h = Pl(), f = r.rotl32, a = r.sum32, o = r.sum32_5, d = h.ft_1, U = u.BlockHash, Q = [
    1518500249,
    1859775393,
    2400959708,
    3395469782
  ];
  function B() {
    if (!(this instanceof B)) return new B();
    U.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.W = new Array(80);
  }
  r.inherits(B, U), n.exports = B, B.blockSize = 512, B.outSize = 160, B.hmacStrength = 80, B.padLength = 64, B.prototype._update = function(m, w) {
    for (var y = this.W, I = 0; I < 16; I++) y[I] = m[w + I];
    for (; I < y.length; I++) y[I] = f(y[I - 3] ^ y[I - 8] ^ y[I - 14] ^ y[I - 16], 1);
    var x = this.h[0], _ = this.h[1], N = this.h[2], O = this.h[3], F = this.h[4];
    for (I = 0; I < y.length; I++) {
      var g = ~~(I / 20), R = o(f(x, 5), d(g, _, N, O), F, y[I], Q[g]);
      F = O, O = N, N = f(_, 30), _ = x, x = R;
    }
    this.h[0] = a(this.h[0], x), this.h[1] = a(this.h[1], _), this.h[2] = a(this.h[2], N), this.h[3] = a(this.h[3], O), this.h[4] = a(this.h[4], F);
  }, B.prototype._digest = function(m) {
    return m === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), Gl = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = qr(), h = Pl(), f = Yr(), a = r.sum32, o = r.sum32_4, d = r.sum32_5, U = h.ch32, Q = h.maj32, B = h.s0_256, b = h.s1_256, m = h.g0_256, w = h.g1_256, y = u.BlockHash, I = [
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
  function x() {
    if (!(this instanceof x)) return new x();
    y.call(this), this.h = [
      1779033703,
      3144134277,
      1013904242,
      2773480762,
      1359893119,
      2600822924,
      528734635,
      1541459225
    ], this.k = I, this.W = new Array(64);
  }
  r.inherits(x, y), n.exports = x, x.blockSize = 512, x.outSize = 256, x.hmacStrength = 192, x.padLength = 64, x.prototype._update = function(N, O) {
    for (var F = this.W, g = 0; g < 16; g++) F[g] = N[O + g];
    for (; g < F.length; g++) F[g] = o(w(F[g - 2]), F[g - 7], m(F[g - 15]), F[g - 16]);
    var R = this.h[0], V = this.h[1], T = this.h[2], $ = this.h[3], uA = this.h[4], k = this.h[5], q = this.h[6], L = this.h[7];
    for (f(this.k.length === F.length), g = 0; g < F.length; g++) {
      var Z = d(L, b(uA), U(uA, k, q), this.k[g], F[g]), lA = a(B(R), Q(R, V, T));
      L = q, q = k, k = uA, uA = a($, Z), $ = T, T = V, V = R, R = a(Z, lA);
    }
    this.h[0] = a(this.h[0], R), this.h[1] = a(this.h[1], V), this.h[2] = a(this.h[2], T), this.h[3] = a(this.h[3], $), this.h[4] = a(this.h[4], uA), this.h[5] = a(this.h[5], k), this.h[6] = a(this.h[6], q), this.h[7] = a(this.h[7], L);
  }, x.prototype._digest = function(N) {
    return N === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
})), Iw = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = Gl();
  function h() {
    if (!(this instanceof h)) return new h();
    u.call(this), this.h = [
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
  r.inherits(h, u), n.exports = h, h.blockSize = 512, h.outSize = 224, h.hmacStrength = 192, h.padLength = 64, h.prototype._digest = function(a) {
    return a === "hex" ? r.toHex32(this.h.slice(0, 7), "big") : r.split32(this.h.slice(0, 7), "big");
  };
})), Vl = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = qr(), h = Yr(), f = r.rotr64_hi, a = r.rotr64_lo, o = r.shr64_hi, d = r.shr64_lo, U = r.sum64, Q = r.sum64_hi, B = r.sum64_lo, b = r.sum64_4_hi, m = r.sum64_4_lo, w = r.sum64_5_hi, y = r.sum64_5_lo, I = u.BlockHash, x = [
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
  function _() {
    if (!(this instanceof _)) return new _();
    I.call(this), this.h = [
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
    ], this.k = x, this.W = new Array(160);
  }
  r.inherits(_, I), n.exports = _, _.blockSize = 1024, _.outSize = 512, _.hmacStrength = 192, _.padLength = 128, _.prototype._prepareBlock = function(lA, rA) {
    for (var vA = this.W, sA = 0; sA < 32; sA++) vA[sA] = lA[rA + sA];
    for (; sA < vA.length; sA += 2) {
      var dA = q(vA[sA - 4], vA[sA - 3]), tA = L(vA[sA - 4], vA[sA - 3]), P = vA[sA - 14], iA = vA[sA - 13], aA = uA(vA[sA - 30], vA[sA - 29]), fA = k(vA[sA - 30], vA[sA - 29]), _A = vA[sA - 32], H = vA[sA - 31];
      vA[sA] = b(dA, tA, P, iA, aA, fA, _A, H), vA[sA + 1] = m(dA, tA, P, iA, aA, fA, _A, H);
    }
  }, _.prototype._update = function(lA, rA) {
    this._prepareBlock(lA, rA);
    var vA = this.W, sA = this.h[0], dA = this.h[1], tA = this.h[2], P = this.h[3], iA = this.h[4], aA = this.h[5], fA = this.h[6], _A = this.h[7], H = this.h[8], C = this.h[9], J = this.h[10], z = this.h[11], pA = this.h[12], M = this.h[13], G = this.h[14], v = this.h[15];
    h(this.k.length === vA.length);
    for (var eA = 0; eA < vA.length; eA += 2) {
      var D = G, l = v, c = T(H, C), E = $(H, C), j = N(H, C, J, z, pA, M), AA = O(H, C, J, z, pA, M), Y = this.k[eA], gA = this.k[eA + 1], yA = vA[eA], BA = vA[eA + 1], QA = w(D, l, c, E, j, AA, Y, gA, yA, BA), xA = y(D, l, c, E, j, AA, Y, gA, yA, BA);
      D = R(sA, dA), l = V(sA, dA), c = F(sA, dA, tA, P, iA, aA), E = g(sA, dA, tA, P, iA, aA);
      var RA = Q(D, l, c, E), Ae = B(D, l, c, E);
      G = pA, v = M, pA = J, M = z, J = H, z = C, H = Q(fA, _A, QA, xA), C = B(_A, _A, QA, xA), fA = iA, _A = aA, iA = tA, aA = P, tA = sA, P = dA, sA = Q(QA, xA, RA, Ae), dA = B(QA, xA, RA, Ae);
    }
    U(this.h, 0, sA, dA), U(this.h, 2, tA, P), U(this.h, 4, iA, aA), U(this.h, 6, fA, _A), U(this.h, 8, H, C), U(this.h, 10, J, z), U(this.h, 12, pA, M), U(this.h, 14, G, v);
  }, _.prototype._digest = function(lA) {
    return lA === "hex" ? r.toHex32(this.h, "big") : r.split32(this.h, "big");
  };
  function N(Z, lA, rA, vA, sA) {
    var dA = Z & rA ^ ~Z & sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function O(Z, lA, rA, vA, sA, dA) {
    var tA = lA & vA ^ ~lA & dA;
    return tA < 0 && (tA += 4294967296), tA;
  }
  function F(Z, lA, rA, vA, sA) {
    var dA = Z & rA ^ Z & sA ^ rA & sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function g(Z, lA, rA, vA, sA, dA) {
    var tA = lA & vA ^ lA & dA ^ vA & dA;
    return tA < 0 && (tA += 4294967296), tA;
  }
  function R(Z, lA) {
    var rA = f(Z, lA, 28), vA = f(lA, Z, 2), sA = f(lA, Z, 7), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function V(Z, lA) {
    var rA = a(Z, lA, 28), vA = a(lA, Z, 2), sA = a(lA, Z, 7), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function T(Z, lA) {
    var rA = f(Z, lA, 14), vA = f(Z, lA, 18), sA = f(lA, Z, 9), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function $(Z, lA) {
    var rA = a(Z, lA, 14), vA = a(Z, lA, 18), sA = a(lA, Z, 9), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function uA(Z, lA) {
    var rA = f(Z, lA, 1), vA = f(Z, lA, 8), sA = o(Z, lA, 7), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function k(Z, lA) {
    var rA = a(Z, lA, 1), vA = a(Z, lA, 8), sA = d(Z, lA, 7), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function q(Z, lA) {
    var rA = f(Z, lA, 19), vA = f(lA, Z, 29), sA = o(Z, lA, 6), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
  function L(Z, lA) {
    var rA = a(Z, lA, 19), vA = a(lA, Z, 29), sA = d(Z, lA, 6), dA = rA ^ vA ^ sA;
    return dA < 0 && (dA += 4294967296), dA;
  }
})), _w = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = Vl();
  function h() {
    if (!(this instanceof h)) return new h();
    u.call(this), this.h = [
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
  r.inherits(h, u), n.exports = h, h.blockSize = 1024, h.outSize = 384, h.hmacStrength = 192, h.padLength = 128, h.prototype._digest = function(a) {
    return a === "hex" ? r.toHex32(this.h.slice(0, 12), "big") : r.split32(this.h.slice(0, 12), "big");
  };
})), xw = /* @__PURE__ */ FA(((A) => {
  A.sha1 = bw(), A.sha224 = Iw(), A.sha256 = Gl(), A.sha384 = _w(), A.sha512 = Vl();
})), Tw = /* @__PURE__ */ FA(((A) => {
  var n = ze(), r = qr(), u = n.rotl32, h = n.sum32, f = n.sum32_3, a = n.sum32_4, o = r.BlockHash;
  function d() {
    if (!(this instanceof d)) return new d();
    o.call(this), this.h = [
      1732584193,
      4023233417,
      2562383102,
      271733878,
      3285377520
    ], this.endian = "little";
  }
  n.inherits(d, o), A.ripemd160 = d, d.blockSize = 512, d.outSize = 160, d.hmacStrength = 192, d.padLength = 64, d.prototype._update = function(x, _) {
    for (var N = this.h[0], O = this.h[1], F = this.h[2], g = this.h[3], R = this.h[4], V = N, T = O, $ = F, uA = g, k = R, q = 0; q < 80; q++) {
      var L = h(u(a(N, U(q, O, F, g), x[b[q] + _], Q(q)), w[q]), R);
      N = R, R = g, g = u(F, 10), F = O, O = L, L = h(u(a(V, U(79 - q, T, $, uA), x[m[q] + _], B(q)), y[q]), k), V = k, k = uA, uA = u($, 10), $ = T, T = L;
    }
    L = f(this.h[1], F, uA), this.h[1] = f(this.h[2], g, k), this.h[2] = f(this.h[3], R, V), this.h[3] = f(this.h[4], N, T), this.h[4] = f(this.h[0], O, $), this.h[0] = L;
  }, d.prototype._digest = function(x) {
    return x === "hex" ? n.toHex32(this.h, "little") : n.split32(this.h, "little");
  };
  function U(I, x, _, N) {
    return I <= 15 ? x ^ _ ^ N : I <= 31 ? x & _ | ~x & N : I <= 47 ? (x | ~_) ^ N : I <= 63 ? x & N | _ & ~N : x ^ (_ | ~N);
  }
  function Q(I) {
    return I <= 15 ? 0 : I <= 31 ? 1518500249 : I <= 47 ? 1859775393 : I <= 63 ? 2400959708 : 2840853838;
  }
  function B(I) {
    return I <= 15 ? 1352829926 : I <= 31 ? 1548603684 : I <= 47 ? 1836072691 : I <= 63 ? 2053994217 : 0;
  }
  var b = [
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
  ], m = [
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
  ], w = [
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
})), Sw = /* @__PURE__ */ FA(((A, n) => {
  var r = ze(), u = Yr();
  function h(f, a, o) {
    if (!(this instanceof h)) return new h(f, a, o);
    this.Hash = f, this.blockSize = f.blockSize / 8, this.outSize = f.outSize / 8, this.inner = null, this.outer = null, this._init(r.toArray(a, o));
  }
  n.exports = h, h.prototype._init = function(a) {
    a.length > this.blockSize && (a = new this.Hash().update(a).digest()), u(a.length <= this.blockSize);
    for (var o = a.length; o < this.blockSize; o++) a.push(0);
    for (o = 0; o < a.length; o++) a[o] ^= 54;
    for (this.inner = new this.Hash().update(a), o = 0; o < a.length; o++) a[o] ^= 106;
    this.outer = new this.Hash().update(a);
  }, h.prototype.update = function(a, o) {
    return this.inner.update(a, o), this;
  }, h.prototype.digest = function(a) {
    return this.outer.update(this.inner.digest()), this.outer.digest(a);
  };
})), Hw = /* @__PURE__ */ Cs((/* @__PURE__ */ FA(((A) => {
  var n = A;
  n.utils = ze(), n.common = qr(), n.sha = xw(), n.ripemd = Tw(), n.hmac = Sw(), n.sha1 = n.sha.sha1, n.sha256 = n.sha.sha256, n.sha224 = n.sha.sha224, n.sha384 = n.sha.sha384, n.sha512 = n.sha.sha512, n.ripemd160 = n.ripemd.ripemd160;
})))(), 1), Lw = "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict", Dw = (A, n = 21) => (r = n) => {
  let u = "", h = r | 0;
  for (; h--; ) u += A[Math.random() * A.length | 0];
  return u;
}, Rw = (A = 21) => {
  let n = "", r = A | 0;
  for (; r--; ) n += Lw[Math.random() * 64 | 0];
  return n;
}, Re = (A) => Math.floor(A * 72 * 20), si = (A = 0) => {
  let n = A;
  return () => ++n;
}, Ow = () => si(), Nw = () => si(1), kw = () => si(), Kw = () => si(), Wl = () => Rw().toLowerCase(), Oo = (A) => Hw.default.sha1().update(A instanceof ArrayBuffer ? new Uint8Array(A) : A).digest("hex"), kr = (A) => Dw("1234567890abcdef", A)(), Mw = () => `${kr(8)}-${kr(4)}-${kr(4)}-${kr(4)}-${kr(12)}`, Vn = (A) => new Uint8Array(new TextEncoder().encode(A)), Pw = {
  CHARACTER: "character",
  COLUMN: "column",
  INSIDE_MARGIN: "insideMargin",
  LEFT_MARGIN: "leftMargin",
  MARGIN: "margin",
  OUTSIDE_MARGIN: "outsideMargin",
  PAGE: "page",
  RIGHT_MARGIN: "rightMargin"
}, Gw = {
  BOTTOM_MARGIN: "bottomMargin",
  INSIDE_MARGIN: "insideMargin",
  LINE: "line",
  MARGIN: "margin",
  OUTSIDE_MARGIN: "outsideMargin",
  PAGE: "page",
  PARAGRAPH: "paragraph",
  TOP_MARGIN: "topMargin"
}, Vw = () => new bA({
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
}), Xl = (A) => new bA({
  name: "wp:align",
  children: [A]
}), jl = (A) => new bA({
  name: "wp:posOffset",
  children: [A.toString()]
}), Ww = ({ relative: A, align: n, offset: r }) => new bA({
  name: "wp:positionH",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: A ?? Pw.PAGE
  } },
  children: [(() => {
    if (n) return Xl(n);
    if (r !== void 0) return jl(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), Xw = ({ relative: A, align: n, offset: r }) => new bA({
  name: "wp:positionV",
  attributes: { relativeFrom: {
    key: "relativeFrom",
    value: A ?? Gw.PAGE
  } },
  children: [(() => {
    if (n) return Xl(n);
    if (r !== void 0) return jl(r);
    throw new Error("There is no configuration provided for floating position (Align or offset)");
  })()]
}), jw = (A = {}) => {
  var n, r, u, h;
  return new bA({
    name: "wps:bodyPr",
    attributes: {
      lIns: {
        key: "lIns",
        value: (n = A.margins) === null || n === void 0 ? void 0 : n.left
      },
      rIns: {
        key: "rIns",
        value: (r = A.margins) === null || r === void 0 ? void 0 : r.right
      },
      tIns: {
        key: "tIns",
        value: (u = A.margins) === null || u === void 0 ? void 0 : u.top
      },
      bIns: {
        key: "bIns",
        value: (h = A.margins) === null || h === void 0 ? void 0 : h.bottom
      },
      anchor: {
        key: "anchor",
        value: A.verticalAnchor
      }
    },
    children: [...A.noAutoFit ? [new CA("a:noAutofit", A.noAutoFit)] : []]
  });
}, zw = (A = { txBox: "1" }) => new bA({
  name: "wps:cNvSpPr",
  attributes: { txBox: {
    key: "txBox",
    value: A.txBox
  } }
}), Jw = (A) => new bA({
  name: "w:txbxContent",
  children: [...A]
}), Yw = (A) => new bA({
  name: "wps:txbx",
  children: [Jw(A)]
}), qw = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      cx: "cx",
      cy: "cy"
    });
  }
}, Zw = class extends mA {
  constructor(A, n) {
    super("a:ext"), hA(this, "attributes", void 0), this.attributes = new qw({
      cx: A,
      cy: n
    }), this.root.push(this.attributes);
  }
}, $w = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      x: "x",
      y: "y"
    });
  }
}, AB = class extends mA {
  constructor(A, n) {
    super("a:off"), this.root.push(new $w({
      x: A ?? 0,
      y: n ?? 0
    }));
  }
}, eB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      flipVertical: "flipV",
      flipHorizontal: "flipH",
      rotation: "rot"
    });
  }
}, zl = class extends mA {
  constructor(A) {
    var n, r, u, h;
    super("a:xfrm"), hA(this, "extents", void 0), hA(this, "offset", void 0), this.root.push(new eB({
      flipVertical: (n = A.flip) === null || n === void 0 ? void 0 : n.vertical,
      flipHorizontal: (r = A.flip) === null || r === void 0 ? void 0 : r.horizontal,
      rotation: A.rotation
    })), this.offset = new AB((u = A.offset) === null || u === void 0 || (u = u.emus) === null || u === void 0 ? void 0 : u.x, (h = A.offset) === null || h === void 0 || (h = h.emus) === null || h === void 0 ? void 0 : h.y), this.extents = new Zw(A.emus.x, A.emus.y), this.root.push(this.offset), this.root.push(this.extents);
  }
}, Jl = () => new bA({ name: "a:noFill" }), tB = (A) => new bA({
  name: "a:srgbClr",
  attributes: { value: {
    key: "val",
    value: A.value
  } }
}), rB = (A) => new bA({
  name: "a:schemeClr",
  attributes: { value: {
    key: "val",
    value: A.value
  } }
}), ps = (A) => new bA({
  name: "a:solidFill",
  children: [A.type === "rgb" ? tB(A) : rB(A)]
}), nB = (A) => new bA({
  name: "a:ln",
  attributes: {
    width: {
      key: "w",
      value: A.width
    },
    cap: {
      key: "cap",
      value: A.cap
    },
    compoundLine: {
      key: "cmpd",
      value: A.compoundLine
    },
    align: {
      key: "algn",
      value: A.align
    }
  },
  children: [A.type === "noFill" ? Jl() : A.solidFillType === "rgb" ? ps({
    type: "rgb",
    value: A.value
  }) : ps({
    type: "scheme",
    value: A.value
  })]
}), iB = class extends mA {
  constructor() {
    super("a:avLst");
  }
}, sB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { prst: "prst" });
  }
}, aB = class extends mA {
  constructor() {
    super("a:prstGeom"), this.root.push(new sB({ prst: "rect" })), this.root.push(new iB());
  }
}, oB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { bwMode: "bwMode" });
  }
}, Yl = class extends mA {
  constructor({ element: A, outline: n, solidFill: r, transform: u }) {
    super(`${A}:spPr`), hA(this, "form", void 0), this.root.push(new oB({ bwMode: "auto" })), this.form = new zl(u), this.root.push(this.form), this.root.push(new aB()), n && (this.root.push(Jl()), this.root.push(nB(n))), r && this.root.push(ps(r));
  }
}, No = (A) => new bA({
  name: "wps:wsp",
  children: [
    zw(A.nonVisualProperties),
    new Yl({
      element: "wps",
      transform: A.transformation,
      outline: A.outline,
      solidFill: A.solidFill
    }),
    Yw(A.children),
    jw(A.bodyProperties)
  ]
}), Zi = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { uri: "uri" });
  }
}, lB = (A) => new bA({
  name: "asvg:svgBlip",
  attributes: {
    asvg: {
      key: "xmlns:asvg",
      value: "http://schemas.microsoft.com/office/drawing/2016/SVG/main"
    },
    embed: {
      key: "r:embed",
      value: `rId{${A.fileName}}`
    }
  }
}), uB = (A) => new bA({
  name: "a:ext",
  attributes: { uri: {
    key: "uri",
    value: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}"
  } },
  children: [lB(A)]
}), cB = (A) => new bA({
  name: "a:extLst",
  children: [uB(A)]
}), hB = (A) => new bA({
  name: "a:blip",
  attributes: {
    embed: {
      key: "r:embed",
      value: `rId{${A.type === "svg" ? A.fallback.fileName : A.fileName}}`
    },
    cstate: {
      key: "cstate",
      value: "none"
    }
  },
  children: A.type === "svg" ? [cB(A)] : []
}), fB = class extends mA {
  constructor() {
    super("a:srcRect");
  }
}, dB = class extends mA {
  constructor() {
    super("a:fillRect");
  }
}, pB = class extends mA {
  constructor() {
    super("a:stretch"), this.root.push(new dB());
  }
}, gB = class extends mA {
  constructor(A) {
    super("pic:blipFill"), this.root.push(hB(A)), this.root.push(new fB()), this.root.push(new pB());
  }
}, wB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      noChangeAspect: "noChangeAspect",
      noChangeArrowheads: "noChangeArrowheads"
    });
  }
}, BB = class extends mA {
  constructor() {
    super("a:picLocks"), this.root.push(new wB({
      noChangeAspect: 1,
      noChangeArrowheads: 1
    }));
  }
}, mB = class extends mA {
  constructor() {
    super("pic:cNvPicPr"), this.root.push(new BB());
  }
}, ql = (A, n) => new bA({
  name: "a:hlinkClick",
  attributes: UA(UA({}, n ? { xmlns: {
    key: "xmlns:a",
    value: "http://schemas.openxmlformats.org/drawingml/2006/main"
  } } : {}), {}, { id: {
    key: "r:id",
    value: `rId${A}`
  } })
}), vB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "id",
      name: "name",
      descr: "descr"
    });
  }
}, yB = class extends mA {
  constructor() {
    super("pic:cNvPr"), this.root.push(new vB({
      id: 0,
      name: "",
      descr: ""
    }));
  }
  prepForXml(A) {
    for (let n = A.stack.length - 1; n >= 0; n--) {
      const r = A.stack[n];
      if (r instanceof ai) {
        this.root.push(ql(r.linkId, !1));
        break;
      }
    }
    return super.prepForXml(A);
  }
}, CB = class extends mA {
  constructor() {
    super("pic:nvPicPr"), this.root.push(new yB()), this.root.push(new mB());
  }
}, FB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { xmlns: "xmlns:pic" });
  }
}, ko = class extends mA {
  constructor({ mediaData: A, transform: n, outline: r }) {
    super("pic:pic"), this.root.push(new FB({ xmlns: "http://schemas.openxmlformats.org/drawingml/2006/picture" })), this.root.push(new CB()), this.root.push(new gB(A)), this.root.push(new Yl({
      element: "pic",
      transform: n,
      outline: r
    }));
  }
}, EB = (A) => new bA({
  name: "wpg:grpSpPr",
  children: [new zl(A)]
}), QB = () => new bA({ name: "wpg:cNvGrpSpPr" }), UB = (A) => new bA({
  name: "wpg:wgp",
  children: [
    QB(),
    EB(A.transformation),
    ...A.children
  ]
}), bB = class extends mA {
  constructor({ mediaData: A, transform: n, outline: r, solidFill: u }) {
    if (super("a:graphicData"), A.type === "wps") {
      this.root.push(new Zi({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingShape" }));
      const h = No(UA(UA({}, A.data), {}, {
        transformation: n,
        outline: r,
        solidFill: u
      }));
      this.root.push(h);
    } else if (A.type === "wpg") {
      this.root.push(new Zi({ uri: "http://schemas.microsoft.com/office/word/2010/wordprocessingGroup" }));
      const h = UB({
        children: A.children.map((f) => f.type === "wps" ? No(UA(UA({}, f.data), {}, {
          transformation: f.transformation,
          outline: f.outline,
          solidFill: f.solidFill
        })) : new ko({
          mediaData: f,
          transform: f.transformation,
          outline: f.outline
        })),
        transformation: n
      });
      this.root.push(h);
    } else {
      this.root.push(new Zi({ uri: "http://schemas.openxmlformats.org/drawingml/2006/picture" }));
      const h = new ko({
        mediaData: A,
        transform: n,
        outline: r
      });
      this.root.push(h);
    }
  }
}, IB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { a: "xmlns:a" });
  }
}, Zl = class extends mA {
  constructor({ mediaData: A, transform: n, outline: r, solidFill: u }) {
    super("a:graphic"), hA(this, "data", void 0), this.root.push(new IB({ a: "http://schemas.openxmlformats.org/drawingml/2006/main" })), this.data = new bB({
      mediaData: A,
      transform: n,
      outline: r,
      solidFill: u
    }), this.root.push(this.data);
  }
}, Mn = {
  NONE: 0,
  SQUARE: 1,
  TIGHT: 2,
  TOP_AND_BOTTOM: 3
}, _B = {
  BOTH_SIDES: "bothSides",
  LEFT: "left",
  RIGHT: "right",
  LARGEST: "largest"
}, Ko = () => new bA({ name: "wp:wrapNone" }), xB = (A, n = {
  top: 0,
  bottom: 0,
  left: 0,
  right: 0
}) => new bA({
  name: "wp:wrapSquare",
  attributes: {
    wrapText: {
      key: "wrapText",
      value: A.side || _B.BOTH_SIDES
    },
    distT: {
      key: "distT",
      value: n.top
    },
    distB: {
      key: "distB",
      value: n.bottom
    },
    distL: {
      key: "distL",
      value: n.left
    },
    distR: {
      key: "distR",
      value: n.right
    }
  }
}), TB = (A = {
  top: 0,
  bottom: 0
}) => new bA({
  name: "wp:wrapTight",
  attributes: {
    distT: {
      key: "distT",
      value: A.top
    },
    distB: {
      key: "distB",
      value: A.bottom
    }
  }
}), SB = (A = {
  top: 0,
  bottom: 0
}) => new bA({
  name: "wp:wrapTopAndBottom",
  attributes: {
    distT: {
      key: "distT",
      value: A.top
    },
    distB: {
      key: "distB",
      value: A.bottom
    }
  }
}), $l = class extends mA {
  constructor({ name: A, description: n, title: r, id: u } = {
    name: "",
    description: "",
    title: ""
  }) {
    super("wp:docPr"), hA(this, "docPropertiesUniqueNumericId", kw());
    const h = {
      id: {
        key: "id",
        value: u ?? this.docPropertiesUniqueNumericId()
      },
      name: {
        key: "name",
        value: A
      }
    };
    n != null && (h.description = {
      key: "descr",
      value: n
    }), r != null && (h.title = {
      key: "title",
      value: r
    }), this.root.push(new fl(h));
  }
  prepForXml(A) {
    for (let n = A.stack.length - 1; n >= 0; n--) {
      const r = A.stack[n];
      if (r instanceof ai) {
        this.root.push(ql(r.linkId, !0));
        break;
      }
    }
    return super.prepForXml(A);
  }
}, Au = ({ top: A, right: n, bottom: r, left: u }) => new bA({
  name: "wp:effectExtent",
  attributes: {
    top: {
      key: "t",
      value: A
    },
    right: {
      key: "r",
      value: n
    },
    bottom: {
      key: "b",
      value: r
    },
    left: {
      key: "l",
      value: u
    }
  }
}), eu = ({ x: A, y: n }) => new bA({
  name: "wp:extent",
  attributes: {
    x: {
      key: "cx",
      value: A
    },
    y: {
      key: "cy",
      value: n
    }
  }
}), HB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      xmlns: "xmlns:a",
      noChangeAspect: "noChangeAspect"
    });
  }
}, LB = class extends mA {
  constructor() {
    super("a:graphicFrameLocks"), this.root.push(new HB({
      xmlns: "http://schemas.openxmlformats.org/drawingml/2006/main",
      noChangeAspect: 1
    }));
  }
}, tu = () => new bA({
  name: "wp:cNvGraphicFramePr",
  children: [new LB()]
}), DB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, RB = class extends mA {
  constructor({ mediaData: A, transform: n, drawingOptions: r }) {
    super("wp:anchor");
    const u = UA({
      allowOverlap: !0,
      behindDocument: !1,
      lockAnchor: !1,
      layoutInCell: !0,
      verticalPosition: {},
      horizontalPosition: {}
    }, r.floating);
    if (this.root.push(new DB({
      distT: u.margins && u.margins.top || 0,
      distB: u.margins && u.margins.bottom || 0,
      distL: u.margins && u.margins.left || 0,
      distR: u.margins && u.margins.right || 0,
      simplePos: "0",
      allowOverlap: u.allowOverlap === !0 ? "1" : "0",
      behindDoc: u.behindDocument === !0 ? "1" : "0",
      locked: u.lockAnchor === !0 ? "1" : "0",
      layoutInCell: u.layoutInCell === !0 ? "1" : "0",
      relativeHeight: u.zIndex ? u.zIndex : n.emus.y
    })), this.root.push(Vw()), this.root.push(Ww(u.horizontalPosition)), this.root.push(Xw(u.verticalPosition)), this.root.push(eu({
      x: n.emus.x,
      y: n.emus.y
    })), this.root.push(Au({
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    })), r.floating !== void 0 && r.floating.wrap !== void 0) switch (r.floating.wrap.type) {
      case Mn.SQUARE:
        this.root.push(xB(r.floating.wrap, r.floating.margins));
        break;
      case Mn.TIGHT:
        this.root.push(TB(r.floating.margins));
        break;
      case Mn.TOP_AND_BOTTOM:
        this.root.push(SB(r.floating.margins));
        break;
      case Mn.NONE:
      default:
        this.root.push(Ko());
    }
    else this.root.push(Ko());
    this.root.push(new $l(r.docProperties)), this.root.push(tu()), this.root.push(new Zl({
      mediaData: A,
      transform: n,
      outline: r.outline,
      solidFill: r.solidFill
    }));
  }
}, OB = ({ mediaData: A, transform: n, docProperties: r, outline: u, solidFill: h }) => {
  var f, a, o, d;
  return new bA({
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
      eu({
        x: n.emus.x,
        y: n.emus.y
      }),
      Au(u ? {
        top: ((f = u.width) !== null && f !== void 0 ? f : 9525) * 2,
        right: ((a = u.width) !== null && a !== void 0 ? a : 9525) * 2,
        bottom: ((o = u.width) !== null && o !== void 0 ? o : 9525) * 2,
        left: ((d = u.width) !== null && d !== void 0 ? d : 9525) * 2
      } : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      }),
      new $l(r),
      tu(),
      new Zl({
        mediaData: A,
        transform: n,
        outline: u,
        solidFill: h
      })
    ]
  });
}, NB = class extends mA {
  constructor(A, n = {}) {
    super("w:drawing"), n.floating ? this.root.push(new RB({
      mediaData: A,
      transform: A.transformation,
      drawingOptions: n
    })) : this.root.push(OB({
      mediaData: A,
      transform: A.transformation,
      docProperties: n.docProperties,
      outline: n.outline,
      solidFill: n.solidFill
    }));
  }
}, kB = (A) => {
  const n = A.indexOf(";base64,"), r = n === -1 ? 0 : n + 8;
  return new Uint8Array(atob(A.substring(r)).split("").map((u) => u.charCodeAt(0)));
}, KB = (A) => typeof A == "string" ? kB(A) : A, $i = (A, n) => ({
  data: KB(A.data),
  fileName: n,
  transformation: {
    pixels: {
      x: Math.round(A.transformation.width),
      y: Math.round(A.transformation.height)
    },
    emus: {
      x: Math.round(A.transformation.width * 9525),
      y: Math.round(A.transformation.height * 9525)
    },
    flip: A.transformation.flip,
    rotation: A.transformation.rotation ? A.transformation.rotation * 6e4 : void 0
  }
}), MB = class extends mA {
  constructor(A) {
    var n = (...a) => (super(...a), hA(this, "imageData", void 0), this);
    const r = `${Oo(A.data)}.${A.type}`, u = A.type === "svg" ? UA(UA({ type: A.type }, $i(A, r)), {}, { fallback: UA({ type: A.fallback.type }, $i(UA(UA({}, A.fallback), {}, { transformation: A.transformation }), `${Oo(A.fallback.data)}.${A.fallback.type}`)) }) : UA({ type: A.type }, $i(A, r)), h = new NB(u, {
      floating: A.floating,
      docProperties: A.altText,
      outline: A.outline
    }), f = new Vt({ children: [h] });
    A.insertion ? (n("w:ins"), this.root.push(new Qe({
      id: A.insertion.id,
      author: A.insertion.author,
      date: A.insertion.date
    })), this.addChildElement(f)) : A.deletion ? (n("w:del"), this.root.push(new Qe({
      id: A.deletion.id,
      author: A.deletion.author,
      date: A.deletion.date
    })), this.addChildElement(f)) : (n("w:r"), this.root.push(new Ft({})), this.root.push(h)), this.imageData = u;
  }
  prepForXml(A) {
    return A.file.Media.addImage(this.imageData.fileName, this.imageData), this.imageData.type === "svg" && A.file.Media.addImage(this.imageData.fallback.fileName, this.imageData.fallback), super.prepForXml(A);
  }
}, PB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, ru = { EXTERNAL: "External" }, GB = (A, n, r, u) => new bA({
  name: "Relationship",
  attributes: {
    id: {
      key: "Id",
      value: A
    },
    type: {
      key: "Type",
      value: n
    },
    target: {
      key: "Target",
      value: r
    },
    targetMode: {
      key: "TargetMode",
      value: u
    }
  }
}), Et = class extends mA {
  constructor() {
    super("Relationships"), this.root.push(new PB({ xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }));
  }
  addRelationship(A, n, r, u) {
    this.root.push(GB(`rId${A}`, n, r, u));
  }
  get RelationshipCount() {
    return this.root.length - 1;
  }
}, VB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "w:id",
      initials: "w:initials",
      author: "w:author",
      date: "w:date"
    });
  }
}, WB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, Mo = class extends mA {
  constructor({ id: A, initials: n, author: r, date: u = /* @__PURE__ */ new Date(), children: h }, f) {
    super("w:comment"), hA(this, "paraId", void 0), this.paraId = f, this.root.push(new VB({
      id: A,
      initials: n,
      author: r,
      date: u.toISOString()
    }));
    for (const a of h) this.root.push(a);
  }
  prepForXml(A) {
    const n = super.prepForXml(A);
    if (!n || !this.paraId) return n;
    const r = n["w:comment"];
    if (!Array.isArray(r)) return n;
    for (let u = r.length - 1; u >= 0; u--) {
      const h = r[u];
      if (h && typeof h == "object" && "w:p" in h) {
        const f = h["w:p"];
        Array.isArray(f) && f.unshift({ _attr: {
          "w14:paraId": this.paraId,
          "w14:textId": this.paraId
        } });
        break;
      }
    }
    return n;
  }
}, XB = (A) => (A + 1).toString(16).toUpperCase().padStart(8, "0"), jB = class extends mA {
  constructor({ children: A }) {
    if (super("w:comments"), hA(this, "relationships", void 0), hA(this, "threadData", void 0), this.root.push(new WB({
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
    })), A.some((n) => n.parentId !== void 0)) {
      const n = new Map(A.map((r) => [r.id, XB(r.id)]));
      for (const r of A) this.root.push(new Mo(r, n.get(r.id)));
      this.threadData = A.map((r) => ({
        paraId: n.get(r.id),
        parentParaId: r.parentId !== void 0 ? n.get(r.parentId) : void 0,
        done: r.resolved
      }));
    } else for (const n of A) this.root.push(new Mo(n));
    this.relationships = new Et();
  }
  get Relationships() {
    return this.relationships;
  }
  get ThreadData() {
    return this.threadData;
  }
}, zB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      "xmlns:wpc": "xmlns:wpc",
      "xmlns:mc": "xmlns:mc",
      "xmlns:w15": "xmlns:w15",
      "mc:Ignorable": "mc:Ignorable"
    });
  }
}, JB = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      paraId: "w15:paraId",
      paraIdParent: "w15:paraIdParent",
      done: "w15:done"
    });
  }
}, YB = class extends mA {
  constructor(A) {
    super("w15:commentEx"), this.root.push(new JB({
      paraId: A.paraId,
      paraIdParent: A.parentParaId,
      done: A.done !== void 0 ? A.done ? "1" : "0" : void 0
    }));
  }
}, qB = class extends mA {
  constructor(A) {
    super("w15:commentsEx"), this.root.push(new zB({
      "xmlns:wpc": "http://schemas.microsoft.com/office/word/2010/wordprocessingCanvas",
      "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006",
      "xmlns:w15": "http://schemas.microsoft.com/office/word/2012/wordml",
      "mc:Ignorable": "w15"
    }));
    for (const n of A) this.root.push(new YB(n));
  }
}, ZB = class extends nw {
  constructor() {
    super("w:endnoteRef");
  }
}, $B = {
  COLUMN: "column",
  PAGE: "page"
}, Am = class extends mA {
  constructor(A) {
    super("w:br"), this.root.push(new ge({ type: A }));
  }
}, em = class extends Vt {
  constructor() {
    super({}), this.root.push(new Am($B.PAGE));
  }
}, tm = class extends mA {
  constructor() {
    super("w:pageBreakBefore");
  }
}, gr = {
  AT_LEAST: "atLeast",
  EXACTLY: "exactly",
  EXACT: "exact",
  AUTO: "auto"
}, rm = ({ after: A, before: n, line: r, lineRule: u, beforeAutoSpacing: h, afterAutoSpacing: f }) => new bA({
  name: "w:spacing",
  attributes: {
    after: {
      key: "w:after",
      value: A
    },
    before: {
      key: "w:before",
      value: n
    },
    line: {
      key: "w:line",
      value: r
    },
    lineRule: {
      key: "w:lineRule",
      value: u
    },
    beforeAutoSpacing: {
      key: "w:beforeAutospacing",
      value: h
    },
    afterAutoSpacing: {
      key: "w:afterAutospacing",
      value: f
    }
  }
}), nr = {
  HEADING_1: "Heading1",
  HEADING_2: "Heading2",
  HEADING_3: "Heading3",
  HEADING_4: "Heading4",
  HEADING_5: "Heading5",
  HEADING_6: "Heading6",
  TITLE: "Title"
}, Pr = (A) => new bA({
  name: "w:pStyle",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), Po = {
  LEFT: "left",
  RIGHT: "right",
  CENTER: "center",
  BAR: "bar",
  CLEAR: "clear",
  DECIMAL: "decimal",
  END: "end",
  NUM: "num",
  START: "start"
}, nm = ({ type: A, position: n, leader: r }) => new bA({
  name: "w:tab",
  attributes: {
    val: {
      key: "w:val",
      value: A
    },
    pos: {
      key: "w:pos",
      value: n
    },
    leader: {
      key: "w:leader",
      value: r
    }
  }
}), im = (A) => new bA({
  name: "w:tabs",
  children: A.map((n) => nm(n))
}), As = class extends mA {
  constructor(A, n) {
    super("w:numPr"), this.root.push(new sm(n)), this.root.push(new am(A));
  }
}, sm = class extends mA {
  constructor(A) {
    if (super("w:ilvl"), A > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new ge({ val: A }));
  }
}, am = class extends mA {
  constructor(A) {
    super("w:numId"), this.root.push(new ge({ val: typeof A == "string" ? `{${A}}` : A }));
  }
}, nu = class extends mA {
  constructor(...A) {
    super(...A), hA(this, "fileChild", /* @__PURE__ */ Symbol());
  }
}, om = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "r:id",
      history: "w:history",
      anchor: "w:anchor"
    });
  }
}, ai = class extends mA {
  constructor(A, n, r) {
    super("w:hyperlink"), hA(this, "linkId", void 0), this.linkId = n;
    const u = new om({
      history: 1,
      anchor: r || void 0,
      id: r ? void 0 : `rId${this.linkId}`
    });
    this.root.push(u), A.forEach((h) => {
      this.root.push(h);
    });
  }
}, iu = class extends mA {
  constructor(A) {
    super("w:externalHyperlink"), hA(this, "options", void 0), this.options = A;
  }
}, lm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "w:id",
      name: "w:name"
    });
  }
}, um = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { id: "w:id" });
  }
}, cm = class {
  constructor(A) {
    hA(this, "bookmarkUniqueNumericId", Kw()), hA(this, "start", void 0), hA(this, "children", void 0), hA(this, "end", void 0);
    const n = this.bookmarkUniqueNumericId();
    this.start = new hm(A.id, n), this.children = A.children, this.end = new fm(n);
  }
}, hm = class extends mA {
  constructor(A, n) {
    super("w:bookmarkStart");
    const r = new lm({
      name: A,
      id: n
    });
    this.root.push(r);
  }
}, fm = class extends mA {
  constructor(A) {
    super("w:bookmarkEnd");
    const n = new um({ id: A });
    this.root.push(n);
  }
}, dm = (A) => new bA({
  name: "w:outlineLvl",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), Pn = ({ id: A, fontKey: n, subsetted: r }, u) => new bA({
  name: u,
  attributes: UA({ id: {
    key: "r:id",
    value: A
  } }, n ? { fontKey: {
    key: "w:fontKey",
    value: `{${n}}`
  } } : {}),
  children: [...r ? [new CA("w:subsetted", r)] : []]
}), pm = ({ name: A, altName: n, panose1: r, charset: u, family: h, notTrueType: f, pitch: a, sig: o, embedRegular: d, embedBold: U, embedItalic: Q, embedBoldItalic: B }) => new bA({
  name: "w:font",
  attributes: { name: {
    key: "w:name",
    value: A
  } },
  children: [
    ...n ? [Nr("w:altName", n)] : [],
    ...r ? [Nr("w:panose1", r)] : [],
    ...u ? [Nr("w:charset", u)] : [],
    ...h ? [Nr("w:family", h)] : [],
    ...f ? [new CA("w:notTrueType", f)] : [],
    ...a ? [Nr("w:pitch", a)] : [],
    ...o ? [new bA({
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
    ...d ? [Pn(d, "w:embedRegular")] : [],
    ...U ? [Pn(U, "w:embedBold")] : [],
    ...Q ? [Pn(Q, "w:embedItalic")] : [],
    ...B ? [Pn(B, "w:embedBoldItalic")] : []
  ]
}), gm = ({ name: A, index: n, fontKey: r, characterSet: u }) => pm({
  name: A,
  sig: {
    usb0: "E0002AFF",
    usb1: "C000247B",
    usb2: "00000009",
    usb3: "00000000",
    csb0: "000001FF",
    csb1: "00000000"
  },
  charset: u,
  family: "auto",
  pitch: "variable",
  embedRegular: {
    fontKey: r,
    id: `rId${n}`
  }
}), wm = (A) => new bA({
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
  children: A.map((n, r) => gm({
    name: n.name,
    index: r + 1,
    fontKey: n.fontKey,
    characterSet: n.characterSet
  }))
}), su = class {
  constructor(A) {
    hA(this, "options", void 0), hA(this, "fontTable", void 0), hA(this, "relationships", void 0), hA(this, "fontOptionsWithKey", []), this.options = A, this.fontOptionsWithKey = A.map((n) => UA(UA({}, n), {}, { fontKey: Mw() })), this.fontTable = wm(this.fontOptionsWithKey), this.relationships = new Et();
    for (let n = 0; n < A.length; n++) this.relationships.addRelationship(n + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/font", `fonts/font${n + 1}.odttf`);
  }
  get View() {
    return this.fontTable;
  }
  get Relationships() {
    return this.relationships;
  }
}, Bm = () => new bA({
  name: "w:wordWrap",
  attributes: { val: {
    key: "w:val",
    value: 0
  } }
}), mm = (A) => {
  var n, r;
  return new bA({
    name: "w:framePr",
    attributes: {
      anchorLock: {
        key: "w:anchorLock",
        value: A.anchorLock
      },
      dropCap: {
        key: "w:dropCap",
        value: A.dropCap
      },
      width: {
        key: "w:w",
        value: A.width
      },
      height: {
        key: "w:h",
        value: A.height
      },
      x: {
        key: "w:x",
        value: A.position ? A.position.x : void 0
      },
      y: {
        key: "w:y",
        value: A.position ? A.position.y : void 0
      },
      anchorHorizontal: {
        key: "w:hAnchor",
        value: A.anchor.horizontal
      },
      anchorVertical: {
        key: "w:vAnchor",
        value: A.anchor.vertical
      },
      spaceHorizontal: {
        key: "w:hSpace",
        value: (n = A.space) === null || n === void 0 ? void 0 : n.horizontal
      },
      spaceVertical: {
        key: "w:vSpace",
        value: (r = A.space) === null || r === void 0 ? void 0 : r.vertical
      },
      rule: {
        key: "w:hRule",
        value: A.rule
      },
      alignmentX: {
        key: "w:xAlign",
        value: A.alignment ? A.alignment.x : void 0
      },
      alignmentY: {
        key: "w:yAlign",
        value: A.alignment ? A.alignment.y : void 0
      },
      lines: {
        key: "w:lines",
        value: A.lines
      },
      wrap: {
        key: "w:wrap",
        value: A.wrap
      }
    }
  });
}, Pt = class extends vt {
  constructor(A) {
    if (super("w:pPr", A?.includeIfEmpty), hA(this, "numberingReferences", []), !A) return this;
    if (A.heading && this.push(Pr(A.heading)), A.bullet && this.push(Pr("ListParagraph")), A.numbering && !A.style && !A.heading && (A.numbering.custom || this.push(Pr("ListParagraph"))), A.style && this.push(Pr(A.style)), A.keepNext !== void 0 && this.push(new CA("w:keepNext", A.keepNext)), A.keepLines !== void 0 && this.push(new CA("w:keepLines", A.keepLines)), A.pageBreakBefore && this.push(new tm()), A.frame && this.push(mm(A.frame)), A.widowControl !== void 0 && this.push(new CA("w:widowControl", A.widowControl)), A.bullet && this.push(new As(1, A.bullet.level)), A.numbering) {
      var n, r;
      this.numberingReferences.push({
        reference: A.numbering.reference,
        instance: (n = A.numbering.instance) !== null && n !== void 0 ? n : 0
      }), this.push(new As(`${A.numbering.reference}-${(r = A.numbering.instance) !== null && r !== void 0 ? r : 0}`, A.numbering.level));
    } else A.numbering === !1 && this.push(new As(0, 0));
    A.border && this.push(new iw(A.border)), A.thematicBreak && this.push(new sw()), A.shading && this.push(ii(A.shading)), A.wordWrap && this.push(Bm()), A.overflowPunctuation && this.push(new CA("w:overflowPunct", A.overflowPunctuation));
    const u = [
      ...A.rightTabStop !== void 0 ? [{
        type: Po.RIGHT,
        position: A.rightTabStop
      }] : [],
      ...A.tabStops ? A.tabStops : [],
      ...A.leftTabStop !== void 0 ? [{
        type: Po.LEFT,
        position: A.leftTabStop
      }] : []
    ];
    u.length > 0 && this.push(im(u)), A.bidirectional !== void 0 && this.push(new CA("w:bidi", A.bidirectional)), A.spacing && this.push(rm(A.spacing)), A.indent && this.push(aw(A.indent)), A.contextualSpacing !== void 0 && this.push(new CA("w:contextualSpacing", A.contextualSpacing)), A.alignment && this.push(kl(A.alignment)), A.outlineLevel !== void 0 && this.push(dm(A.outlineLevel)), A.suppressLineNumbers !== void 0 && this.push(new CA("w:suppressLineNumbers", A.suppressLineNumbers)), A.autoSpaceEastAsianText !== void 0 && this.push(new CA("w:autoSpaceDN", A.autoSpaceEastAsianText)), A.run && this.push(new Qw(A.run)), A.revision && this.push(new vm(A.revision));
  }
  push(A) {
    this.root.push(A);
  }
  prepForXml(A) {
    if (!(A.viewWrapper instanceof su)) for (const n of this.numberingReferences) A.file.Numbering.createConcreteNumberingInstance(n.reference, n.instance);
    return super.prepForXml(A);
  }
}, vm = class extends mA {
  constructor(A) {
    super("w:pPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.root.push(new Pt(UA(UA({}, A), {}, { includeIfEmpty: !0 })));
  }
}, Le = class extends nu {
  constructor(A) {
    if (super("w:p"), hA(this, "properties", void 0), typeof A == "string")
      return this.properties = new Pt({}), this.root.push(this.properties), this.root.push(new Oe(A)), this;
    if (this.properties = new Pt(A), this.root.push(this.properties), A.text && this.root.push(new Oe(A.text)), A.children) for (const n of A.children) {
      if (n instanceof cm) {
        this.root.push(n.start);
        for (const r of n.children) this.root.push(r);
        this.root.push(n.end);
        continue;
      }
      this.root.push(n);
    }
  }
  prepForXml(A) {
    for (const n of this.root) if (n instanceof iu) {
      const r = this.root.indexOf(n), u = new ai(n.options.children, Wl());
      A.viewWrapper.Relationships.addRelationship(u.linkId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", n.options.link, ru.EXTERNAL), this.root[r] = u;
    }
    return super.prepForXml(A);
  }
  addRunToFront(A) {
    return this.root.splice(1, 0, A), this;
  }
}, ym = (A) => new bA({
  name: "w:gridCol",
  attributes: A !== void 0 ? { width: {
    key: "w:w",
    value: de(A)
  } } : void 0
}), au = class extends mA {
  constructor(A, n) {
    super("w:tblGrid");
    for (const r of A) this.root.push(ym(r));
    n && this.root.push(new Fm(n));
  }
}, Cm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { id: "w:id" });
  }
}, Fm = class extends mA {
  constructor(A) {
    super("w:tblGridChange"), this.root.push(new Cm({ id: A.id })), this.root.push(new au(A.columnWidths));
  }
}, Em = class extends mA {
  constructor(A) {
    super("w:ins"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, Qm = class extends mA {
  constructor(A) {
    super("w:del"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, Um = class extends mA {
  constructor(A) {
    super("w:cellIns"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, bm = class extends mA {
  constructor(A) {
    super("w:cellDel"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    }));
  }
}, Im = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      id: "w:id",
      author: "w:author",
      date: "w:date",
      verticalMerge: "w:vMerge",
      verticalMergeOriginal: "w:vMergeOrig"
    });
  }
}, _m = class extends mA {
  constructor(A) {
    super("w:cellMerge"), this.root.push(new Im(A));
  }
}, ou = {
  TOP: "top",
  CENTER: "center",
  BOTTOM: "bottom"
}, Ly = UA(UA({}, ou), {}, { BOTH: "both" }), lu = (A) => new bA({
  name: "w:vAlign",
  attributes: { verticalAlign: {
    key: "w:val",
    value: A
  } }
}), uu = ({ marginUnitType: A = Gt.DXA, top: n, left: r, bottom: u, right: h }) => [
  {
    name: "w:top",
    size: n
  },
  {
    name: "w:left",
    size: r
  },
  {
    name: "w:bottom",
    size: u
  },
  {
    name: "w:right",
    size: h
  }
].filter((f) => f.size !== void 0).map(({ name: f, size: a }) => Jn(f, {
  type: A,
  size: a
})), xm = (A) => {
  const n = uu(A);
  if (n.length !== 0)
    return new bA({
      name: "w:tblCellMar",
      children: n
    });
}, Tm = (A) => {
  const n = uu(A);
  if (n.length !== 0)
    return new bA({
      name: "w:tcMar",
      children: n
    });
}, Gt = {
  AUTO: "auto",
  DXA: "dxa",
  NIL: "nil",
  PERCENTAGE: "pct"
}, Jn = (A, { type: n = Gt.AUTO, size: r }) => {
  let u = r;
  return n === Gt.PERCENTAGE && typeof r == "number" && (u = `${r}%`), new bA({
    name: A,
    attributes: {
      type: {
        key: "w:type",
        value: n
      },
      size: {
        key: "w:w",
        value: Nl(u)
      }
    }
  });
}, Sm = class extends vt {
  constructor(A) {
    super("w:tcBorders"), A.top && this.root.push(re("w:top", A.top)), A.start && this.root.push(re("w:start", A.start)), A.left && this.root.push(re("w:left", A.left)), A.bottom && this.root.push(re("w:bottom", A.bottom)), A.end && this.root.push(re("w:end", A.end)), A.right && this.root.push(re("w:right", A.right));
  }
}, Hm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, Lm = class extends mA {
  constructor(A) {
    super("w:gridSpan"), this.root.push(new Hm({ val: pe(A) }));
  }
}, cu = {
  CONTINUE: "continue",
  RESTART: "restart"
}, Dm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, Go = class extends mA {
  constructor(A) {
    super("w:vMerge"), this.root.push(new Dm({ val: A }));
  }
}, Rm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, Om = class extends mA {
  constructor(A) {
    super("w:textDirection"), this.root.push(new Rm({ val: A }));
  }
}, hu = class extends vt {
  constructor(A) {
    if (super("w:tcPr", A.includeIfEmpty), A.width && this.root.push(Jn("w:tcW", A.width)), A.columnSpan && this.root.push(new Lm(A.columnSpan)), A.verticalMerge ? this.root.push(new Go(A.verticalMerge)) : A.rowSpan && A.rowSpan > 1 && this.root.push(new Go(cu.RESTART)), A.borders && this.root.push(new Sm(A.borders)), A.shading && this.root.push(ii(A.shading)), A.margins) {
      const n = Tm(A.margins);
      n && this.root.push(n);
    }
    A.textDirection && this.root.push(new Om(A.textDirection)), A.verticalAlign && this.root.push(lu(A.verticalAlign)), A.insertion && this.root.push(new Um(A.insertion)), A.deletion && this.root.push(new bm(A.deletion)), A.revision && this.root.push(new Nm(A.revision)), A.cellMerge && this.root.push(new _m(A.cellMerge));
  }
}, Nm = class extends mA {
  constructor(A) {
    super("w:tcPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.root.push(new hu(UA(UA({}, A), {}, { includeIfEmpty: !0 })));
  }
}, Rs = class extends mA {
  constructor(A) {
    super("w:tc"), hA(this, "options", void 0), this.options = A, this.root.push(new hu(A));
    for (const n of A.children) this.root.push(n);
  }
  prepForXml(A) {
    return this.root[this.root.length - 1] instanceof Le || this.root.push(new Le({})), super.prepForXml(A);
  }
}, ir = {
  style: mr.NONE,
  size: 0,
  color: "auto"
}, sr = {
  style: mr.SINGLE,
  size: 4,
  color: "auto"
}, fu = class extends mA {
  constructor(A) {
    var n, r, u, h, f, a;
    super("w:tblBorders"), this.root.push(re("w:top", (n = A.top) !== null && n !== void 0 ? n : sr)), this.root.push(re("w:left", (r = A.left) !== null && r !== void 0 ? r : sr)), this.root.push(re("w:bottom", (u = A.bottom) !== null && u !== void 0 ? u : sr)), this.root.push(re("w:right", (h = A.right) !== null && h !== void 0 ? h : sr)), this.root.push(re("w:insideH", (f = A.insideHorizontal) !== null && f !== void 0 ? f : sr)), this.root.push(re("w:insideV", (a = A.insideVertical) !== null && a !== void 0 ? a : sr));
  }
};
hA(fu, "NONE", {
  top: ir,
  bottom: ir,
  left: ir,
  right: ir,
  insideHorizontal: ir,
  insideVertical: ir
});
var km = (A) => new bA({
  name: "w:tblOverlap",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), Km = ({ horizontalAnchor: A, verticalAnchor: n, absoluteHorizontalPosition: r, relativeHorizontalPosition: u, absoluteVerticalPosition: h, relativeVerticalPosition: f, bottomFromText: a, topFromText: o, leftFromText: d, rightFromText: U, overlap: Q }) => new bA({
  name: "w:tblpPr",
  attributes: {
    leftFromText: {
      key: "w:leftFromText",
      value: d === void 0 ? void 0 : de(d)
    },
    rightFromText: {
      key: "w:rightFromText",
      value: U === void 0 ? void 0 : de(U)
    },
    topFromText: {
      key: "w:topFromText",
      value: o === void 0 ? void 0 : de(o)
    },
    bottomFromText: {
      key: "w:bottomFromText",
      value: a === void 0 ? void 0 : de(a)
    },
    absoluteHorizontalPosition: {
      key: "w:tblpX",
      value: r === void 0 ? void 0 : nt(r)
    },
    absoluteVerticalPosition: {
      key: "w:tblpY",
      value: h === void 0 ? void 0 : nt(h)
    },
    horizontalAnchor: {
      key: "w:horzAnchor",
      value: A
    },
    relativeHorizontalPosition: {
      key: "w:tblpXSpec",
      value: u
    },
    relativeVerticalPosition: {
      key: "w:tblpYSpec",
      value: f
    },
    verticalAnchor: {
      key: "w:vertAnchor",
      value: n
    }
  },
  children: Q ? [km(Q)] : void 0
}), du = {
  AUTOFIT: "autofit",
  FIXED: "fixed"
}, Mm = (A) => new bA({
  name: "w:tblLayout",
  attributes: { type: {
    key: "w:type",
    value: A
  } }
}), Pm = {
  DXA: "dxa",
  NIL: "nil"
}, pu = ({ type: A = Pm.DXA, value: n }) => new bA({
  name: "w:tblCellSpacing",
  attributes: {
    type: {
      key: "w:type",
      value: A
    },
    value: {
      key: "w:w",
      value: Nl(n)
    }
  }
}), Gm = ({ firstRow: A, lastRow: n, firstColumn: r, lastColumn: u, noHBand: h, noVBand: f }) => new bA({
  name: "w:tblLook",
  attributes: {
    firstRow: {
      key: "w:firstRow",
      value: A
    },
    lastRow: {
      key: "w:lastRow",
      value: n
    },
    firstColumn: {
      key: "w:firstColumn",
      value: r
    },
    lastColumn: {
      key: "w:lastColumn",
      value: u
    },
    noHBand: {
      key: "w:noHBand",
      value: h
    },
    noVBand: {
      key: "w:noVBand",
      value: f
    }
  }
}), gu = class extends vt {
  constructor(A) {
    if (super("w:tblPr", A.includeIfEmpty), A.style && this.root.push(new Mt("w:tblStyle", A.style)), A.float && this.root.push(Km(A.float)), A.visuallyRightToLeft !== void 0 && this.root.push(new CA("w:bidiVisual", A.visuallyRightToLeft)), A.width && this.root.push(Jn("w:tblW", A.width)), A.alignment && this.root.push(kl(A.alignment)), A.indent && this.root.push(Jn("w:tblInd", A.indent)), A.borders && this.root.push(new fu(A.borders)), A.shading && this.root.push(ii(A.shading)), A.layout && this.root.push(Mm(A.layout)), A.cellMargin) {
      const n = xm(A.cellMargin);
      n && this.root.push(n);
    }
    A.tableLook && this.root.push(Gm(A.tableLook)), A.cellSpacing && this.root.push(pu(A.cellSpacing)), A.revision && this.root.push(new Vm(A.revision));
  }
}, Vm = class extends mA {
  constructor(A) {
    super("w:tblPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.root.push(new gu(UA(UA({}, A), {}, { includeIfEmpty: !0 })));
  }
}, wu = class extends nu {
  constructor({ rows: A, width: n, columnWidths: r = Array(Math.max(...A.map((y) => y.CellCount))).fill(100), columnWidthsRevision: u, margins: h, indent: f, float: a, layout: o, style: d, borders: U, alignment: Q, visuallyRightToLeft: B, tableLook: b, cellSpacing: m, revision: w }) {
    super("w:tbl"), this.root.push(new gu({
      borders: U ?? {},
      width: n ?? { size: 100 },
      indent: f,
      float: a,
      layout: o,
      style: d,
      alignment: Q,
      cellMargin: h,
      visuallyRightToLeft: B,
      tableLook: b,
      cellSpacing: m,
      revision: w
    })), this.root.push(new au(r, u));
    for (const y of A) this.root.push(y);
    A.forEach((y, I) => {
      if (I === A.length - 1) return;
      let x = 0;
      y.cells.forEach((_) => {
        if (_.options.rowSpan && _.options.rowSpan > 1) {
          const N = new Rs({
            rowSpan: _.options.rowSpan - 1,
            columnSpan: _.options.columnSpan,
            borders: _.options.borders,
            children: [],
            verticalMerge: cu.CONTINUE
          });
          A[I + 1].addCellToColumnIndex(N, x);
        }
        x += _.options.columnSpan || 1;
      });
    });
  }
}, Wm = (A, n) => new bA({
  name: "w:trHeight",
  attributes: {
    value: {
      key: "w:val",
      value: de(A)
    },
    rule: {
      key: "w:hRule",
      value: n
    }
  }
}), Bu = class extends vt {
  constructor(A) {
    super("w:trPr", A.includeIfEmpty), A.cantSplit !== void 0 && this.root.push(new CA("w:cantSplit", A.cantSplit)), A.tableHeader !== void 0 && this.root.push(new CA("w:tblHeader", A.tableHeader)), A.height && this.root.push(Wm(A.height.value, A.height.rule)), A.cellSpacing && this.root.push(pu(A.cellSpacing)), A.insertion && this.root.push(new Em(A.insertion)), A.deletion && this.root.push(new Qm(A.deletion)), A.revision && this.root.push(new Xm(A.revision));
  }
}, Xm = class extends mA {
  constructor(A) {
    super("w:trPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.root.push(new Bu(UA(UA({}, A), {}, { includeIfEmpty: !0 })));
  }
}, Os = class extends mA {
  constructor(A) {
    super("w:tr"), hA(this, "options", void 0), this.options = A, this.root.push(new Bu(A));
    for (const n of A.children) this.root.push(n);
  }
  get CellCount() {
    return this.options.children.length;
  }
  get cells() {
    return this.root.filter((A) => A instanceof Rs);
  }
  addCellToIndex(A, n) {
    this.root.splice(n + 1, 0, A);
  }
  addCellToColumnIndex(A, n) {
    const r = this.columnIndexToRootIndex(n, !0);
    this.addCellToIndex(A, r - 1);
  }
  rootIndexToColumnIndex(A) {
    if (A < 1 || A >= this.root.length) throw new Error(`cell 'rootIndex' should between 1 to ${this.root.length - 1}`);
    let n = 0;
    for (let r = 1; r < A; r++) {
      const u = this.root[r];
      n += u.options.columnSpan || 1;
    }
    return n;
  }
  columnIndexToRootIndex(A, n = !1) {
    if (A < 0) throw new Error("cell 'columnIndex' should not less than zero");
    let r = 0, u = 1;
    for (; r <= A; ) {
      if (u >= this.root.length) {
        if (n) return this.root.length;
        throw new Error(`cell 'columnIndex' should not great than ${r - 1}`);
      }
      const h = this.root[u];
      u += 1, r += h && h.options.columnSpan || 1;
    }
    return u - 1;
  }
}, jm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, zm = class extends mA {
  constructor() {
    super("Properties"), this.root.push(new jm({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/extended-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    }));
  }
}, Jm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { xmlns: "xmlns" });
  }
}, tt = (A, n) => new bA({
  name: "Default",
  attributes: {
    contentType: {
      key: "ContentType",
      value: A
    },
    extension: {
      key: "Extension",
      value: n
    }
  }
}), Ee = (A, n) => new bA({
  name: "Override",
  attributes: {
    contentType: {
      key: "ContentType",
      value: A
    },
    partName: {
      key: "PartName",
      value: n
    }
  }
}), Ym = class extends mA {
  constructor() {
    super("Types"), this.root.push(new Jm({ xmlns: "http://schemas.openxmlformats.org/package/2006/content-types" })), this.root.push(tt("image/png", "png")), this.root.push(tt("image/jpeg", "jpeg")), this.root.push(tt("image/jpeg", "jpg")), this.root.push(tt("image/bmp", "bmp")), this.root.push(tt("image/gif", "gif")), this.root.push(tt("image/svg+xml", "svg")), this.root.push(tt("application/vnd.openxmlformats-package.relationships+xml", "rels")), this.root.push(tt("application/xml", "xml")), this.root.push(tt("application/vnd.openxmlformats-officedocument.obfuscatedFont", "odttf")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml", "/word/document.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml", "/word/styles.xml")), this.root.push(Ee("application/vnd.openxmlformats-package.core-properties+xml", "/docProps/core.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.custom-properties+xml", "/docProps/custom.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.extended-properties+xml", "/docProps/app.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml", "/word/numbering.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml", "/word/footnotes.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.endnotes+xml", "/word/endnotes.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.settings+xml", "/word/settings.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml", "/word/comments.xml")), this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.fontTable+xml", "/word/fontTable.xml"));
  }
  addCommentsExtended() {
    this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml", "/word/commentsExtended.xml"));
  }
  addFooter(A) {
    this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml", `/word/footer${A}.xml`));
  }
  addHeader(A) {
    this.root.push(Ee("application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml", `/word/header${A}.xml`));
  }
}, gs = {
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
}, oi = class extends NA {
  constructor(A, n) {
    super(UA({ Ignorable: n }, Object.fromEntries(A.map((r) => [r, gs[r]])))), hA(this, "xmlKeys", UA({ Ignorable: "mc:Ignorable" }, Object.fromEntries(Object.keys(gs).map((r) => [r, `xmlns:${r}`]))));
  }
}, qm = class extends mA {
  constructor(A) {
    super("cp:coreProperties"), this.root.push(new oi([
      "cp",
      "dc",
      "dcterms",
      "dcmitype",
      "xsi"
    ])), A.title && this.root.push(new Dt("dc:title", A.title)), A.subject && this.root.push(new Dt("dc:subject", A.subject)), A.creator && this.root.push(new Dt("dc:creator", A.creator)), A.keywords && this.root.push(new Dt("cp:keywords", A.keywords)), A.description && this.root.push(new Dt("dc:description", A.description)), A.lastModifiedBy && this.root.push(new Dt("cp:lastModifiedBy", A.lastModifiedBy)), A.revision && this.root.push(new Dt("cp:revision", String(A.revision))), this.root.push(new Vo("dcterms:created")), this.root.push(new Vo("dcterms:modified"));
  }
}, Zm = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { type: "xsi:type" });
  }
}, Vo = class extends mA {
  constructor(A) {
    super(A), this.root.push(new Zm({ type: "dcterms:W3CDTF" })), this.root.push(rw(/* @__PURE__ */ new Date()));
  }
}, $m = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      xmlns: "xmlns",
      vt: "xmlns:vt"
    });
  }
}, Av = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      formatId: "fmtid",
      pid: "pid",
      name: "name"
    });
  }
}, ev = class extends mA {
  constructor(A, n) {
    super("property"), this.root.push(new Av({
      formatId: "{D5CDD505-2E9C-101B-9397-08002B2CF9AE}",
      pid: A.toString(),
      name: n.name
    })), this.root.push(new tv(n.value));
  }
}, tv = class extends mA {
  constructor(A) {
    super("vt:lpwstr"), this.root.push(A);
  }
}, rv = class extends mA {
  constructor(A) {
    super("Properties"), hA(this, "nextId", void 0), hA(this, "properties", []), this.root.push(new $m({
      xmlns: "http://schemas.openxmlformats.org/officeDocument/2006/custom-properties",
      vt: "http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"
    })), this.nextId = 2;
    for (const n of A) this.addCustomProperty(n);
  }
  prepForXml(A) {
    return this.properties.forEach((n) => this.root.push(n)), super.prepForXml(A);
  }
  addCustomProperty(A) {
    this.properties.push(new ev(this.nextId++, A));
  }
}, nv = ({ space: A, count: n, separate: r, equalWidth: u, children: h }) => new bA({
  name: "w:cols",
  attributes: {
    space: {
      key: "w:space",
      value: A === void 0 ? void 0 : de(A)
    },
    count: {
      key: "w:num",
      value: n === void 0 ? void 0 : pe(n)
    },
    separate: {
      key: "w:sep",
      value: r
    },
    equalWidth: {
      key: "w:equalWidth",
      value: u
    }
  },
  children: !u && h ? h : void 0
}), iv = ({ type: A, linePitch: n, charSpace: r }) => new bA({
  name: "w:docGrid",
  attributes: {
    type: {
      key: "w:type",
      value: A
    },
    linePitch: {
      key: "w:linePitch",
      value: pe(n)
    },
    charSpace: {
      key: "w:charSpace",
      value: r ? pe(r) : void 0
    }
  }
}), lr = {
  DEFAULT: "default",
  FIRST: "first",
  EVEN: "even"
}, Wo = {
  HEADER: "w:headerReference",
  FOOTER: "w:footerReference"
}, es = (A, n) => new bA({
  name: A,
  attributes: {
    type: {
      key: "w:type",
      value: n.type || lr.DEFAULT
    },
    id: {
      key: "r:id",
      value: `rId${n.id}`
    }
  }
}), sv = ({ countBy: A, start: n, restart: r, distance: u }) => new bA({
  name: "w:lnNumType",
  attributes: {
    countBy: {
      key: "w:countBy",
      value: A === void 0 ? void 0 : pe(A)
    },
    start: {
      key: "w:start",
      value: n === void 0 ? void 0 : pe(n)
    },
    restart: {
      key: "w:restart",
      value: r
    },
    distance: {
      key: "w:distance",
      value: u === void 0 ? void 0 : de(u)
    }
  }
}), Xo = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      display: "w:display",
      offsetFrom: "w:offsetFrom",
      zOrder: "w:zOrder"
    });
  }
}, av = class extends vt {
  constructor(A) {
    if (super("w:pgBorders"), !A) return this;
    A.pageBorders ? this.root.push(new Xo({
      display: A.pageBorders.display,
      offsetFrom: A.pageBorders.offsetFrom,
      zOrder: A.pageBorders.zOrder
    })) : this.root.push(new Xo({})), A.pageBorderTop && this.root.push(re("w:top", A.pageBorderTop)), A.pageBorderLeft && this.root.push(re("w:left", A.pageBorderLeft)), A.pageBorderBottom && this.root.push(re("w:bottom", A.pageBorderBottom)), A.pageBorderRight && this.root.push(re("w:right", A.pageBorderRight));
  }
}, ov = (A, n, r, u, h, f, a) => new bA({
  name: "w:pgMar",
  attributes: {
    top: {
      key: "w:top",
      value: nt(A)
    },
    right: {
      key: "w:right",
      value: de(n)
    },
    bottom: {
      key: "w:bottom",
      value: nt(r)
    },
    left: {
      key: "w:left",
      value: de(u)
    },
    header: {
      key: "w:header",
      value: de(h)
    },
    footer: {
      key: "w:footer",
      value: de(f)
    },
    gutter: {
      key: "w:gutter",
      value: de(a)
    }
  }
}), lv = ({ start: A, formatType: n, separator: r }) => new bA({
  name: "w:pgNumType",
  attributes: {
    start: {
      key: "w:start",
      value: A === void 0 ? void 0 : pe(A)
    },
    formatType: {
      key: "w:fmt",
      value: n
    },
    separator: {
      key: "w:chapSep",
      value: r
    }
  }
}), Yn = {
  PORTRAIT: "portrait",
  LANDSCAPE: "landscape"
}, uv = ({ width: A, height: n, orientation: r, code: u }) => {
  const h = de(A), f = de(n);
  return new bA({
    name: "w:pgSz",
    attributes: {
      width: {
        key: "w:w",
        value: r === Yn.LANDSCAPE ? f : h
      },
      height: {
        key: "w:h",
        value: r === Yn.LANDSCAPE ? h : f
      },
      orientation: {
        key: "w:orient",
        value: r
      },
      code: {
        key: "w:code",
        value: u
      }
    }
  });
}, cv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, hv = class extends mA {
  constructor(A) {
    super("w:textDirection"), this.root.push(new cv({ val: A }));
  }
}, fv = (A) => new bA({
  name: "w:type",
  attributes: { val: {
    key: "w:val",
    value: A
  } }
}), Rt = {
  TOP: 1440,
  RIGHT: 1440,
  BOTTOM: 1440,
  LEFT: 1440,
  HEADER: 708,
  FOOTER: 708,
  GUTTER: 0
}, ts = {
  WIDTH: 11906,
  HEIGHT: 16838,
  ORIENTATION: Yn.PORTRAIT
}, mu = class extends mA {
  constructor({ page: { size: { width: A = ts.WIDTH, height: n = ts.HEIGHT, orientation: r = ts.ORIENTATION, code: u } = {}, margin: { top: h = Rt.TOP, right: f = Rt.RIGHT, bottom: a = Rt.BOTTOM, left: o = Rt.LEFT, header: d = Rt.HEADER, footer: U = Rt.FOOTER, gutter: Q = Rt.GUTTER } = {}, pageNumbers: B = {}, borders: b, textDirection: m } = {}, grid: { linePitch: w = 360, charSpace: y, type: I } = {}, headerWrapperGroup: x = {}, footerWrapperGroup: _ = {}, lineNumbers: N, titlePage: O, verticalAlign: F, column: g, type: R, revision: V } = {}) {
    super("w:sectPr"), this.addHeaderFooterGroup(Wo.HEADER, x), this.addHeaderFooterGroup(Wo.FOOTER, _), R && this.root.push(fv(R)), this.root.push(uv({
      width: A,
      height: n,
      orientation: r,
      code: u
    })), this.root.push(ov(h, f, a, o, d, U, Q)), b && this.root.push(new av(b)), N && this.root.push(sv(N)), this.root.push(lv(B)), g && this.root.push(nv(g)), F && this.root.push(lu(F)), O !== void 0 && this.root.push(new CA("w:titlePg", O)), m && this.root.push(new hv(m)), V && this.root.push(new dv(V)), this.root.push(iv({
      linePitch: w,
      charSpace: y,
      type: I
    }));
  }
  addHeaderFooterGroup(A, n) {
    n.default && this.root.push(es(A, {
      type: lr.DEFAULT,
      id: n.default.View.ReferenceId
    })), n.first && this.root.push(es(A, {
      type: lr.FIRST,
      id: n.first.View.ReferenceId
    })), n.even && this.root.push(es(A, {
      type: lr.EVEN,
      id: n.even.View.ReferenceId
    }));
  }
}, dv = class extends mA {
  constructor(A) {
    super("w:sectPrChange"), this.root.push(new Qe({
      id: A.id,
      author: A.author,
      date: A.date
    })), this.root.push(new mu(A));
  }
}, pv = class extends mA {
  constructor() {
    super("w:body"), hA(this, "sections", []);
  }
  addSection(A) {
    const n = this.sections.pop();
    this.root.push(this.createSectionParagraph(n)), this.sections.push(new mu(A));
  }
  prepForXml(A) {
    return this.sections.length === 1 && (this.root.splice(0, 1), this.root.push(this.sections.pop())), super.prepForXml(A);
  }
  push(A) {
    this.root.push(A);
  }
  createSectionParagraph(A) {
    const n = new Le({}), r = new Pt({});
    return r.push(A), n.addChildElement(r), n;
  }
}, gv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      color: "w:color",
      themeColor: "w:themeColor",
      themeShade: "w:themeShade",
      themeTint: "w:themeTint"
    });
  }
}, wv = class extends mA {
  constructor(A) {
    super("w:background"), this.root.push(new gv({
      color: A.color === void 0 ? void 0 : fr(A.color),
      themeColor: A.themeColor,
      themeShade: A.themeShade === void 0 ? void 0 : Ro(A.themeShade),
      themeTint: A.themeTint === void 0 ? void 0 : Ro(A.themeTint)
    }));
  }
}, Bv = class extends mA {
  constructor(A) {
    super("w:document"), hA(this, "body", void 0), this.root.push(new oi([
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
    ], "w14 w15 wp14")), this.body = new pv(), A.background && this.root.push(new wv(A.background)), this.root.push(this.body);
  }
  add(A) {
    return this.body.push(A), this;
  }
  get Body() {
    return this.body;
  }
}, mv = class {
  constructor(A) {
    hA(this, "document", void 0), hA(this, "relationships", void 0), this.document = new Bv(A), this.relationships = new Et();
  }
  get View() {
    return this.document;
  }
  get Relationships() {
    return this.relationships;
  }
}, vv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, yv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Cv = class extends Vt {
  constructor() {
    super({ style: "EndnoteReference" }), this.root.push(new ZB());
  }
}, jo = {
  SEPARATOR: "separator",
  CONTINUATION_SEPARATOR: "continuationSeparator"
}, rs = class extends mA {
  constructor(A) {
    super("w:endnote"), this.root.push(new yv({
      type: A.type,
      id: A.id
    }));
    for (let n = 0; n < A.children.length; n++) {
      const r = A.children[n];
      n === 0 && r.addRunToFront(new Cv()), this.root.push(r);
    }
  }
}, Fv = class extends mA {
  constructor() {
    super("w:continuationSeparator");
  }
}, vu = class extends Vt {
  constructor() {
    super({}), this.root.push(new Fv());
  }
}, Ev = class extends mA {
  constructor() {
    super("w:separator");
  }
}, yu = class extends Vt {
  constructor() {
    super({}), this.root.push(new Ev());
  }
}, Qv = class extends mA {
  constructor() {
    super("w:endnotes"), this.root.push(new vv({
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
    const A = new rs({
      id: -1,
      type: jo.SEPARATOR,
      children: [new Le({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gr.AUTO
        },
        children: [new yu()]
      })]
    });
    this.root.push(A);
    const n = new rs({
      id: 0,
      type: jo.CONTINUATION_SEPARATOR,
      children: [new Le({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gr.AUTO
        },
        children: [new vu()]
      })]
    });
    this.root.push(n);
  }
  createEndnote(A, n) {
    const r = new rs({
      id: A,
      children: n
    });
    this.root.push(r);
  }
}, Uv = class {
  constructor() {
    hA(this, "endnotes", void 0), hA(this, "relationships", void 0), this.endnotes = new Qv(), this.relationships = new Et();
  }
  get View() {
    return this.endnotes;
  }
  get Relationships() {
    return this.relationships;
  }
}, bv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, Iv = class extends Dl {
  constructor(A, n) {
    super("w:ftr", n), hA(this, "refId", void 0), this.refId = A, n || this.root.push(new bv({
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
  add(A) {
    this.root.push(A);
  }
}, _v = class {
  constructor(A, n, r) {
    hA(this, "media", void 0), hA(this, "footer", void 0), hA(this, "relationships", void 0), this.media = A, this.footer = new Iv(n, r), this.relationships = new Et();
  }
  add(A) {
    this.footer.add(A);
  }
  addChildElement(A) {
    this.footer.addChildElement(A);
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
}, xv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      type: "w:type",
      id: "w:id"
    });
  }
}, Tv = class extends mA {
  constructor() {
    super("w:footnoteRef");
  }
}, Sv = class extends Vt {
  constructor() {
    super({ style: "FootnoteReference" }), this.root.push(new Tv());
  }
}, zo = {
  SEPERATOR: "separator",
  CONTINUATION_SEPERATOR: "continuationSeparator"
}, ns = class extends mA {
  constructor(A) {
    super("w:footnote"), this.root.push(new xv({
      type: A.type,
      id: A.id
    }));
    for (let n = 0; n < A.children.length; n++) {
      const r = A.children[n];
      n === 0 && r.addRunToFront(new Sv()), this.root.push(r);
    }
  }
}, Hv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, Lv = class extends mA {
  constructor() {
    super("w:footnotes"), this.root.push(new Hv({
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
    const A = new ns({
      id: -1,
      type: zo.SEPERATOR,
      children: [new Le({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gr.AUTO
        },
        children: [new yu()]
      })]
    });
    this.root.push(A);
    const n = new ns({
      id: 0,
      type: zo.CONTINUATION_SEPERATOR,
      children: [new Le({
        spacing: {
          after: 0,
          line: 240,
          lineRule: gr.AUTO
        },
        children: [new vu()]
      })]
    });
    this.root.push(n);
  }
  createFootNote(A, n) {
    const r = new ns({
      id: A,
      children: n
    });
    this.root.push(r);
  }
}, Dv = class {
  constructor() {
    hA(this, "footnotess", void 0), hA(this, "relationships", void 0), this.footnotess = new Lv(), this.relationships = new Et();
  }
  get View() {
    return this.footnotess;
  }
  get Relationships() {
    return this.relationships;
  }
}, Rv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, Ov = class extends Dl {
  constructor(A, n) {
    super("w:hdr", n), hA(this, "refId", void 0), this.refId = A, n || this.root.push(new Rv({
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
  add(A) {
    this.root.push(A);
  }
}, Nv = class {
  constructor(A, n, r) {
    hA(this, "media", void 0), hA(this, "header", void 0), hA(this, "relationships", void 0), this.media = A, this.header = new Ov(n, r), this.relationships = new Et();
  }
  add(A) {
    return this.header.add(A), this;
  }
  addChildElement(A) {
    this.header.addChildElement(A);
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
}, Cu = class {
  constructor() {
    hA(this, "map", void 0), this.map = /* @__PURE__ */ new Map();
  }
  addImage(A, n) {
    this.map.set(A, n);
  }
  get Array() {
    return Array.from(this.map.values());
  }
}, rt = {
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
}, kv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      ilvl: "w:ilvl",
      tentative: "w15:tentative"
    });
  }
}, Kv = class extends mA {
  constructor(A) {
    super("w:numFmt"), this.root.push(new ge({ val: A }));
  }
}, Mv = class extends mA {
  constructor(A) {
    super("w:lvlText"), this.root.push(new ge({ val: A }));
  }
}, Pv = class extends mA {
  constructor(A) {
    super("w:lvlJc"), this.root.push(new ge({ val: A }));
  }
}, Gv = class extends mA {
  constructor(A) {
    super("w:suff"), this.root.push(new ge({ val: A }));
  }
}, Vv = class extends mA {
  constructor() {
    super("w:isLgl");
  }
}, Wv = class extends mA {
  constructor({ level: A, format: n, text: r, alignment: u = fe.START, start: h = 1, style: f, suffix: a, isLegalNumberingStyle: o }) {
    if (super("w:lvl"), hA(this, "paragraphProperties", void 0), hA(this, "runProperties", void 0), this.root.push(new Vr("w:start", pe(h))), n && this.root.push(new Kv(n)), a && this.root.push(new Gv(a)), o && this.root.push(new Vv()), r && this.root.push(new Mv(r)), this.root.push(new Pv(u)), f?.style && this.root.push(Pr(f.style)), this.paragraphProperties = new Pt(f && f.paragraph), this.runProperties = new Ft(f && f.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties), A > 9) throw new Error("Level cannot be greater than 9. Read more here: https://answers.microsoft.com/en-us/msoffice/forum/all/does-word-support-more-than-9-list-levels/d130fdcd-1781-446d-8c84-c6c79124e4d7");
    this.root.push(new kv({
      ilvl: pe(A),
      tentative: 1
    }));
  }
}, Xv = class extends Wv {
}, jv = class extends mA {
  constructor(A) {
    super("w:multiLevelType"), this.root.push(new ge({ val: A }));
  }
}, zv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      abstractNumId: "w:abstractNumId",
      restartNumberingAfterBreak: "w15:restartNumberingAfterBreak"
    });
  }
}, Jo = class extends mA {
  constructor(A, n) {
    super("w:abstractNum"), hA(this, "id", void 0), this.root.push(new zv({
      abstractNumId: pe(A),
      restartNumberingAfterBreak: 0
    })), this.root.push(new jv("hybridMultilevel")), this.id = A;
    for (const r of n) this.root.push(new Xv(r));
  }
}, Jv = class extends mA {
  constructor(A) {
    super("w:abstractNumId"), this.root.push(new ge({ val: A }));
  }
}, Yv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { numId: "w:numId" });
  }
}, Yo = class extends mA {
  constructor(A) {
    if (super("w:num"), hA(this, "numId", void 0), hA(this, "reference", void 0), hA(this, "instance", void 0), this.numId = A.numId, this.reference = A.reference, this.instance = A.instance, this.root.push(new Yv({ numId: pe(A.numId) })), this.root.push(new Jv(pe(A.abstractNumId))), A.overrideLevels && A.overrideLevels.length) for (const n of A.overrideLevels) this.root.push(new Zv(n.num, n.start));
  }
}, qv = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { ilvl: "w:ilvl" });
  }
}, Zv = class extends mA {
  constructor(A, n) {
    super("w:lvlOverride"), this.root.push(new qv({ ilvl: A })), n !== void 0 && this.root.push(new A0(n));
  }
}, $v = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, A0 = class extends mA {
  constructor(A) {
    super("w:startOverride"), this.root.push(new $v({ val: A }));
  }
}, e0 = class extends mA {
  constructor(A) {
    super("w:numbering"), hA(this, "abstractNumberingMap", /* @__PURE__ */ new Map()), hA(this, "concreteNumberingMap", /* @__PURE__ */ new Map()), hA(this, "referenceConfigMap", /* @__PURE__ */ new Map()), hA(this, "abstractNumUniqueNumericId", Ow()), hA(this, "concreteNumUniqueNumericId", Nw()), this.root.push(new oi([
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
    const n = new Jo(this.abstractNumUniqueNumericId(), [
      {
        level: 0,
        format: rt.BULLET,
        text: "●",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: Re(0.5),
          hanging: Re(0.25)
        } } }
      },
      {
        level: 1,
        format: rt.BULLET,
        text: "○",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: Re(1),
          hanging: Re(0.25)
        } } }
      },
      {
        level: 2,
        format: rt.BULLET,
        text: "■",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 2160,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 3,
        format: rt.BULLET,
        text: "●",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 2880,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 4,
        format: rt.BULLET,
        text: "○",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 3600,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 5,
        format: rt.BULLET,
        text: "■",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 4320,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 6,
        format: rt.BULLET,
        text: "●",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 5040,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 7,
        format: rt.BULLET,
        text: "●",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 5760,
          hanging: Re(0.25)
        } } }
      },
      {
        level: 8,
        format: rt.BULLET,
        text: "●",
        alignment: fe.LEFT,
        style: { paragraph: { indent: {
          left: 6480,
          hanging: Re(0.25)
        } } }
      }
    ]);
    this.concreteNumberingMap.set("default-bullet-numbering", new Yo({
      numId: 1,
      abstractNumId: n.id,
      reference: "default-bullet-numbering",
      instance: 0,
      overrideLevels: [{
        num: 0,
        start: 1
      }]
    })), this.abstractNumberingMap.set("default-bullet-numbering", n);
    for (const r of A.config)
      this.abstractNumberingMap.set(r.reference, new Jo(this.abstractNumUniqueNumericId(), r.levels)), this.referenceConfigMap.set(r.reference, r.levels);
  }
  prepForXml(A) {
    for (const n of this.abstractNumberingMap.values()) this.root.push(n);
    for (const n of this.concreteNumberingMap.values()) this.root.push(n);
    return super.prepForXml(A);
  }
  createConcreteNumberingInstance(A, n) {
    const r = this.abstractNumberingMap.get(A);
    if (!r) return;
    const u = `${A}-${n}`;
    if (this.concreteNumberingMap.has(u)) return;
    const h = this.referenceConfigMap.get(A), f = h && h[0].start, a = {
      numId: this.concreteNumUniqueNumericId(),
      abstractNumId: r.id,
      reference: A,
      instance: n,
      overrideLevels: [typeof f == "number" && Number.isInteger(f) ? {
        num: 0,
        start: f
      } : {
        num: 0,
        start: 1
      }]
    };
    this.concreteNumberingMap.set(u, new Yo(a));
  }
  get ConcreteNumbering() {
    return Array.from(this.concreteNumberingMap.values());
  }
  get ReferenceConfig() {
    return Array.from(this.referenceConfigMap.values());
  }
}, t0 = (A) => new bA({
  name: "w:compatSetting",
  attributes: {
    version: {
      key: "w:val",
      value: A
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
}), r0 = class extends mA {
  constructor(A) {
    super("w:compat"), A.version && this.root.push(t0(A.version)), A.useSingleBorderforContiguousCells && this.root.push(new CA("w:useSingleBorderforContiguousCells", A.useSingleBorderforContiguousCells)), A.wordPerfectJustification && this.root.push(new CA("w:wpJustification", A.wordPerfectJustification)), A.noTabStopForHangingIndent && this.root.push(new CA("w:noTabHangInd", A.noTabStopForHangingIndent)), A.noLeading && this.root.push(new CA("w:noLeading", A.noLeading)), A.spaceForUnderline && this.root.push(new CA("w:spaceForUL", A.spaceForUnderline)), A.noColumnBalance && this.root.push(new CA("w:noColumnBalance", A.noColumnBalance)), A.balanceSingleByteDoubleByteWidth && this.root.push(new CA("w:balanceSingleByteDoubleByteWidth", A.balanceSingleByteDoubleByteWidth)), A.noExtraLineSpacing && this.root.push(new CA("w:noExtraLineSpacing", A.noExtraLineSpacing)), A.doNotLeaveBackslashAlone && this.root.push(new CA("w:doNotLeaveBackslashAlone", A.doNotLeaveBackslashAlone)), A.underlineTrailingSpaces && this.root.push(new CA("w:ulTrailSpace", A.underlineTrailingSpaces)), A.doNotExpandShiftReturn && this.root.push(new CA("w:doNotExpandShiftReturn", A.doNotExpandShiftReturn)), A.spacingInWholePoints && this.root.push(new CA("w:spacingInWholePoints", A.spacingInWholePoints)), A.lineWrapLikeWord6 && this.root.push(new CA("w:lineWrapLikeWord6", A.lineWrapLikeWord6)), A.printBodyTextBeforeHeader && this.root.push(new CA("w:printBodyTextBeforeHeader", A.printBodyTextBeforeHeader)), A.printColorsBlack && this.root.push(new CA("w:printColBlack", A.printColorsBlack)), A.spaceWidth && this.root.push(new CA("w:wpSpaceWidth", A.spaceWidth)), A.showBreaksInFrames && this.root.push(new CA("w:showBreaksInFrames", A.showBreaksInFrames)), A.subFontBySize && this.root.push(new CA("w:subFontBySize", A.subFontBySize)), A.suppressBottomSpacing && this.root.push(new CA("w:suppressBottomSpacing", A.suppressBottomSpacing)), A.suppressTopSpacing && this.root.push(new CA("w:suppressTopSpacing", A.suppressTopSpacing)), A.suppressSpacingAtTopOfPage && this.root.push(new CA("w:suppressSpacingAtTopOfPage", A.suppressSpacingAtTopOfPage)), A.suppressTopSpacingWP && this.root.push(new CA("w:suppressTopSpacingWP", A.suppressTopSpacingWP)), A.suppressSpBfAfterPgBrk && this.root.push(new CA("w:suppressSpBfAfterPgBrk", A.suppressSpBfAfterPgBrk)), A.swapBordersFacingPages && this.root.push(new CA("w:swapBordersFacingPages", A.swapBordersFacingPages)), A.convertMailMergeEsc && this.root.push(new CA("w:convMailMergeEsc", A.convertMailMergeEsc)), A.truncateFontHeightsLikeWP6 && this.root.push(new CA("w:truncateFontHeightsLikeWP6", A.truncateFontHeightsLikeWP6)), A.macWordSmallCaps && this.root.push(new CA("w:mwSmallCaps", A.macWordSmallCaps)), A.usePrinterMetrics && this.root.push(new CA("w:usePrinterMetrics", A.usePrinterMetrics)), A.doNotSuppressParagraphBorders && this.root.push(new CA("w:doNotSuppressParagraphBorders", A.doNotSuppressParagraphBorders)), A.wrapTrailSpaces && this.root.push(new CA("w:wrapTrailSpaces", A.wrapTrailSpaces)), A.footnoteLayoutLikeWW8 && this.root.push(new CA("w:footnoteLayoutLikeWW8", A.footnoteLayoutLikeWW8)), A.shapeLayoutLikeWW8 && this.root.push(new CA("w:shapeLayoutLikeWW8", A.shapeLayoutLikeWW8)), A.alignTablesRowByRow && this.root.push(new CA("w:alignTablesRowByRow", A.alignTablesRowByRow)), A.forgetLastTabAlignment && this.root.push(new CA("w:forgetLastTabAlignment", A.forgetLastTabAlignment)), A.adjustLineHeightInTable && this.root.push(new CA("w:adjustLineHeightInTable", A.adjustLineHeightInTable)), A.autoSpaceLikeWord95 && this.root.push(new CA("w:autoSpaceLikeWord95", A.autoSpaceLikeWord95)), A.noSpaceRaiseLower && this.root.push(new CA("w:noSpaceRaiseLower", A.noSpaceRaiseLower)), A.doNotUseHTMLParagraphAutoSpacing && this.root.push(new CA("w:doNotUseHTMLParagraphAutoSpacing", A.doNotUseHTMLParagraphAutoSpacing)), A.layoutRawTableWidth && this.root.push(new CA("w:layoutRawTableWidth", A.layoutRawTableWidth)), A.layoutTableRowsApart && this.root.push(new CA("w:layoutTableRowsApart", A.layoutTableRowsApart)), A.useWord97LineBreakRules && this.root.push(new CA("w:useWord97LineBreakRules", A.useWord97LineBreakRules)), A.doNotBreakWrappedTables && this.root.push(new CA("w:doNotBreakWrappedTables", A.doNotBreakWrappedTables)), A.doNotSnapToGridInCell && this.root.push(new CA("w:doNotSnapToGridInCell", A.doNotSnapToGridInCell)), A.selectFieldWithFirstOrLastCharacter && this.root.push(new CA("w:selectFldWithFirstOrLastChar", A.selectFieldWithFirstOrLastCharacter)), A.applyBreakingRules && this.root.push(new CA("w:applyBreakingRules", A.applyBreakingRules)), A.doNotWrapTextWithPunctuation && this.root.push(new CA("w:doNotWrapTextWithPunct", A.doNotWrapTextWithPunctuation)), A.doNotUseEastAsianBreakRules && this.root.push(new CA("w:doNotUseEastAsianBreakRules", A.doNotUseEastAsianBreakRules)), A.useWord2002TableStyleRules && this.root.push(new CA("w:useWord2002TableStyleRules", A.useWord2002TableStyleRules)), A.growAutofit && this.root.push(new CA("w:growAutofit", A.growAutofit)), A.useFELayout && this.root.push(new CA("w:useFELayout", A.useFELayout)), A.useNormalStyleForList && this.root.push(new CA("w:useNormalStyleForList", A.useNormalStyleForList)), A.doNotUseIndentAsNumberingTabStop && this.root.push(new CA("w:doNotUseIndentAsNumberingTabStop", A.doNotUseIndentAsNumberingTabStop)), A.useAlternateEastAsianLineBreakRules && this.root.push(new CA("w:useAltKinsokuLineBreakRules", A.useAlternateEastAsianLineBreakRules)), A.allowSpaceOfSameStyleInTable && this.root.push(new CA("w:allowSpaceOfSameStyleInTable", A.allowSpaceOfSameStyleInTable)), A.doNotSuppressIndentation && this.root.push(new CA("w:doNotSuppressIndentation", A.doNotSuppressIndentation)), A.doNotAutofitConstrainedTables && this.root.push(new CA("w:doNotAutofitConstrainedTables", A.doNotAutofitConstrainedTables)), A.autofitToFirstFixedWidthCell && this.root.push(new CA("w:autofitToFirstFixedWidthCell", A.autofitToFirstFixedWidthCell)), A.underlineTabInNumberingList && this.root.push(new CA("w:underlineTabInNumList", A.underlineTabInNumberingList)), A.displayHangulFixedWidth && this.root.push(new CA("w:displayHangulFixedWidth", A.displayHangulFixedWidth)), A.splitPgBreakAndParaMark && this.root.push(new CA("w:splitPgBreakAndParaMark", A.splitPgBreakAndParaMark)), A.doNotVerticallyAlignCellWithSp && this.root.push(new CA("w:doNotVertAlignCellWithSp", A.doNotVerticallyAlignCellWithSp)), A.doNotBreakConstrainedForcedTable && this.root.push(new CA("w:doNotBreakConstrainedForcedTable", A.doNotBreakConstrainedForcedTable)), A.ignoreVerticalAlignmentInTextboxes && this.root.push(new CA("w:doNotVertAlignInTxbx", A.ignoreVerticalAlignmentInTextboxes)), A.useAnsiKerningPairs && this.root.push(new CA("w:useAnsiKerningPairs", A.useAnsiKerningPairs)), A.cachedColumnBalance && this.root.push(new CA("w:cachedColBalance", A.cachedColumnBalance));
  }
}, n0 = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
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
}, i0 = class extends mA {
  constructor(A) {
    var n, r, u, h, f, a, o, d;
    super("w:settings"), this.root.push(new n0({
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
    })), this.root.push(new CA("w:displayBackgroundShape", !0)), A.trackRevisions !== void 0 && this.root.push(new CA("w:trackRevisions", A.trackRevisions)), A.evenAndOddHeaders !== void 0 && this.root.push(new CA("w:evenAndOddHeaders", A.evenAndOddHeaders)), A.updateFields !== void 0 && this.root.push(new CA("w:updateFields", A.updateFields)), A.defaultTabStop !== void 0 && this.root.push(new Vr("w:defaultTabStop", A.defaultTabStop)), ((n = A.hyphenation) === null || n === void 0 ? void 0 : n.autoHyphenation) !== void 0 && this.root.push(new CA("w:autoHyphenation", A.hyphenation.autoHyphenation)), ((r = A.hyphenation) === null || r === void 0 ? void 0 : r.hyphenationZone) !== void 0 && this.root.push(new Vr("w:hyphenationZone", A.hyphenation.hyphenationZone)), ((u = A.hyphenation) === null || u === void 0 ? void 0 : u.consecutiveHyphenLimit) !== void 0 && this.root.push(new Vr("w:consecutiveHyphenLimit", A.hyphenation.consecutiveHyphenLimit)), ((h = A.hyphenation) === null || h === void 0 ? void 0 : h.doNotHyphenateCaps) !== void 0 && this.root.push(new CA("w:doNotHyphenateCaps", A.hyphenation.doNotHyphenateCaps)), this.root.push(new r0(UA(UA({}, (f = A.compatibility) !== null && f !== void 0 ? f : {}), {}, { version: (a = (o = (d = A.compatibility) === null || d === void 0 ? void 0 : d.version) !== null && o !== void 0 ? o : A.compatibilityModeVersion) !== null && a !== void 0 ? a : 15 })));
  }
}, Fu = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", { val: "w:val" });
  }
}, s0 = class extends mA {
  constructor(A) {
    super("w:name"), this.root.push(new Fu({ val: A }));
  }
}, a0 = class extends mA {
  constructor(A) {
    super("w:uiPriority"), this.root.push(new Fu({ val: pe(A) }));
  }
}, o0 = class extends NA {
  constructor(...A) {
    super(...A), hA(this, "xmlKeys", {
      type: "w:type",
      styleId: "w:styleId",
      default: "w:default",
      customStyle: "w:customStyle"
    });
  }
}, Eu = class extends mA {
  constructor(A, n) {
    super("w:style"), this.root.push(new o0(A)), n.name && this.root.push(new s0(n.name)), n.basedOn && this.root.push(new Mt("w:basedOn", n.basedOn)), n.next && this.root.push(new Mt("w:next", n.next)), n.link && this.root.push(new Mt("w:link", n.link)), n.uiPriority !== void 0 && this.root.push(new a0(n.uiPriority)), n.semiHidden !== void 0 && this.root.push(new CA("w:semiHidden", n.semiHidden)), n.unhideWhenUsed !== void 0 && this.root.push(new CA("w:unhideWhenUsed", n.unhideWhenUsed)), n.quickFormat !== void 0 && this.root.push(new CA("w:qFormat", n.quickFormat));
  }
}, Zr = class extends Eu {
  constructor(A) {
    super({
      type: "paragraph",
      styleId: A.id
    }, A), hA(this, "paragraphProperties", void 0), hA(this, "runProperties", void 0), this.paragraphProperties = new Pt(A.paragraph), this.runProperties = new Ft(A.run), this.root.push(this.paragraphProperties), this.root.push(this.runProperties);
  }
}, vr = class extends Eu {
  constructor(A) {
    super({
      type: "character",
      styleId: A.id
    }, UA({
      uiPriority: 99,
      unhideWhenUsed: !0
    }, A)), hA(this, "runProperties", void 0), this.runProperties = new Ft(A.run), this.root.push(this.runProperties);
  }
}, Qt = class extends Zr {
  constructor(A) {
    super(UA({
      basedOn: "Normal",
      next: "Normal",
      quickFormat: !0
    }, A));
  }
}, l0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Title",
      name: "Title"
    }, A));
  }
}, u0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading1",
      name: "Heading 1"
    }, A));
  }
}, c0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading2",
      name: "Heading 2"
    }, A));
  }
}, h0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading3",
      name: "Heading 3"
    }, A));
  }
}, f0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading4",
      name: "Heading 4"
    }, A));
  }
}, d0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading5",
      name: "Heading 5"
    }, A));
  }
}, p0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Heading6",
      name: "Heading 6"
    }, A));
  }
}, g0 = class extends Qt {
  constructor(A) {
    super(UA({
      id: "Strong",
      name: "Strong"
    }, A));
  }
}, w0 = class extends Zr {
  constructor(A) {
    super(UA({
      id: "ListParagraph",
      name: "List Paragraph",
      basedOn: "Normal",
      quickFormat: !0
    }, A));
  }
}, B0 = class extends Zr {
  constructor(A) {
    super(UA({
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
        lineRule: gr.AUTO
      } },
      run: { size: 20 }
    }, A));
  }
}, m0 = class extends vr {
  constructor(A) {
    super(UA({
      id: "FootnoteReference",
      name: "footnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, A));
  }
}, v0 = class extends vr {
  constructor(A) {
    super(UA({
      id: "FootnoteTextChar",
      name: "Footnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "FootnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, A));
  }
}, y0 = class extends Zr {
  constructor(A) {
    super(UA({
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
        lineRule: gr.AUTO
      } },
      run: { size: 20 }
    }, A));
  }
}, C0 = class extends vr {
  constructor(A) {
    super(UA({
      id: "EndnoteReference",
      name: "endnote reference",
      basedOn: "DefaultParagraphFont",
      semiHidden: !0,
      run: { superScript: !0 }
    }, A));
  }
}, F0 = class extends vr {
  constructor(A) {
    super(UA({
      id: "EndnoteTextChar",
      name: "Endnote Text Char",
      basedOn: "DefaultParagraphFont",
      link: "EndnoteText",
      semiHidden: !0,
      run: { size: 20 }
    }, A));
  }
}, E0 = class extends vr {
  constructor(A) {
    super(UA({
      id: "Hyperlink",
      name: "Hyperlink",
      basedOn: "DefaultParagraphFont",
      run: {
        color: "0563C1",
        underline: { type: Ml.SINGLE }
      }
    }, A));
  }
}, is = class extends mA {
  constructor(A) {
    if (super("w:styles"), A.initialStyles && this.root.push(A.initialStyles), A.importedStyles) for (const n of A.importedStyles) this.root.push(n);
    if (A.paragraphStyles) for (const n of A.paragraphStyles) this.root.push(new Zr(n));
    if (A.characterStyles) for (const n of A.characterStyles) this.root.push(new vr(n));
  }
}, Q0 = class extends mA {
  constructor(A) {
    super("w:pPrDefault"), this.root.push(new Pt(A));
  }
}, U0 = class extends mA {
  constructor(A) {
    super("w:rPrDefault"), this.root.push(new Ft(A));
  }
}, b0 = class extends mA {
  constructor(A) {
    super("w:docDefaults"), hA(this, "runPropertiesDefaults", void 0), hA(this, "paragraphPropertiesDefaults", void 0), this.runPropertiesDefaults = new U0(A.run), this.paragraphPropertiesDefaults = new Q0(A.paragraph), this.root.push(this.runPropertiesDefaults), this.root.push(this.paragraphPropertiesDefaults);
  }
}, I0 = class {
  newInstance(A) {
    const n = (0, ri.xml2js)(A, { compact: !1 });
    let r;
    for (const h of n.elements || []) h.name === "w:styles" && (r = h);
    if (r === void 0) throw new Error("can not find styles element");
    const u = r.elements || [];
    return {
      initialStyles: new Zg(r.attributes),
      importedStyles: u.map((h) => Ss(h))
    };
  }
}, ss = class {
  newInstance(A = {}) {
    var n;
    return {
      initialStyles: new oi([
        "mc",
        "r",
        "w",
        "w14",
        "w15"
      ], "w14 w15"),
      importedStyles: [
        new b0((n = A.document) !== null && n !== void 0 ? n : {}),
        new l0(UA({ run: { size: 56 } }, A.title)),
        new u0(UA({ run: {
          color: "2E74B5",
          size: 32
        } }, A.heading1)),
        new c0(UA({ run: {
          color: "2E74B5",
          size: 26
        } }, A.heading2)),
        new h0(UA({ run: {
          color: "1F4D78",
          size: 24
        } }, A.heading3)),
        new f0(UA({ run: {
          color: "2E74B5",
          italics: !0
        } }, A.heading4)),
        new d0(UA({ run: { color: "2E74B5" } }, A.heading5)),
        new p0(UA({ run: { color: "1F4D78" } }, A.heading6)),
        new g0(UA({ run: { bold: !0 } }, A.strong)),
        new w0(A.listParagraph || {}),
        new E0(A.hyperlink || {}),
        new m0(A.footnoteReference || {}),
        new B0(A.footnoteText || {}),
        new v0(A.footnoteTextChar || {}),
        new C0(A.endnoteReference || {}),
        new y0(A.endnoteText || {}),
        new F0(A.endnoteTextChar || {})
      ]
    };
  }
}, _0 = class {
  constructor(A) {
    var n, r, u, h, f, a, o, d, U, Q, B, b;
    if (hA(this, "currentRelationshipId", 1), hA(this, "documentWrapper", void 0), hA(this, "headers", []), hA(this, "footers", []), hA(this, "coreProperties", void 0), hA(this, "numbering", void 0), hA(this, "media", void 0), hA(this, "fileRelationships", void 0), hA(this, "footnotesWrapper", void 0), hA(this, "endnotesWrapper", void 0), hA(this, "settings", void 0), hA(this, "contentTypes", void 0), hA(this, "customProperties", void 0), hA(this, "appProperties", void 0), hA(this, "styles", void 0), hA(this, "comments", void 0), hA(this, "commentsExtended", void 0), hA(this, "fontWrapper", void 0), this.coreProperties = new qm(UA(UA({}, A), {}, {
      creator: (n = A.creator) !== null && n !== void 0 ? n : "Un-named",
      revision: (r = A.revision) !== null && r !== void 0 ? r : 1,
      lastModifiedBy: (u = A.lastModifiedBy) !== null && u !== void 0 ? u : "Un-named"
    })), this.numbering = new e0(A.numbering ? A.numbering : { config: [] }), this.comments = new jB((h = A.comments) !== null && h !== void 0 ? h : { children: [] }), this.comments.ThreadData && (this.commentsExtended = new qB(this.comments.ThreadData)), this.fileRelationships = new Et(), this.customProperties = new rv((f = A.customProperties) !== null && f !== void 0 ? f : []), this.appProperties = new zm(), this.footnotesWrapper = new Dv(), this.endnotesWrapper = new Uv(), this.contentTypes = new Ym(), this.documentWrapper = new mv({ background: A.background }), this.settings = new i0({
      compatibilityModeVersion: A.compatabilityModeVersion,
      compatibility: A.compatibility,
      evenAndOddHeaders: !!A.evenAndOddHeaderAndFooters,
      trackRevisions: (a = A.features) === null || a === void 0 ? void 0 : a.trackRevisions,
      updateFields: (o = A.features) === null || o === void 0 ? void 0 : o.updateFields,
      defaultTabStop: A.defaultTabStop,
      hyphenation: {
        autoHyphenation: (d = A.hyphenation) === null || d === void 0 ? void 0 : d.autoHyphenation,
        hyphenationZone: (U = A.hyphenation) === null || U === void 0 ? void 0 : U.hyphenationZone,
        consecutiveHyphenLimit: (Q = A.hyphenation) === null || Q === void 0 ? void 0 : Q.consecutiveHyphenLimit,
        doNotHyphenateCaps: (B = A.hyphenation) === null || B === void 0 ? void 0 : B.doNotHyphenateCaps
      }
    }), this.media = new Cu(), A.externalStyles !== void 0) {
      var m;
      const w = new ss().newInstance((m = A.styles) === null || m === void 0 ? void 0 : m.default), y = new I0().newInstance(A.externalStyles);
      this.styles = new is(UA(UA({}, y), {}, { importedStyles: [...w.importedStyles, ...y.importedStyles] }));
    } else if (A.styles) {
      const w = new ss().newInstance(A.styles.default);
      this.styles = new is(UA(UA({}, w), A.styles));
    } else {
      const w = new ss();
      this.styles = new is(w.newInstance());
    }
    this.addDefaultRelationships();
    for (const w of A.sections) this.addSection(w);
    if (A.footnotes) for (const w in A.footnotes) this.footnotesWrapper.View.createFootNote(parseFloat(w), A.footnotes[w].children);
    if (A.endnotes) for (const w in A.endnotes) this.endnotesWrapper.View.createEndnote(parseFloat(w), A.endnotes[w].children);
    this.fontWrapper = new su((b = A.fonts) !== null && b !== void 0 ? b : []);
  }
  addSection({ headers: A = {}, footers: n = {}, children: r, properties: u }) {
    this.documentWrapper.View.Body.addSection(UA(UA({}, u), {}, {
      headerWrapperGroup: {
        default: A.default ? this.createHeader(A.default) : void 0,
        first: A.first ? this.createHeader(A.first) : void 0,
        even: A.even ? this.createHeader(A.even) : void 0
      },
      footerWrapperGroup: {
        default: n.default ? this.createFooter(n.default) : void 0,
        first: n.first ? this.createFooter(n.first) : void 0,
        even: n.even ? this.createFooter(n.even) : void 0
      }
    }));
    for (const h of r) this.documentWrapper.View.add(h);
  }
  createHeader(A) {
    const n = new Nv(this.media, this.currentRelationshipId++);
    for (const r of A.options.children) n.add(r);
    return this.addHeaderToDocument(n), n;
  }
  createFooter(A) {
    const n = new _v(this.media, this.currentRelationshipId++);
    for (const r of A.options.children) n.add(r);
    return this.addFooterToDocument(n), n;
  }
  addHeaderToDocument(A, n = lr.DEFAULT) {
    this.headers.push({
      header: A,
      type: n
    }), this.documentWrapper.Relationships.addRelationship(A.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/header", `header${this.headers.length}.xml`), this.contentTypes.addHeader(this.headers.length);
  }
  addFooterToDocument(A, n = lr.DEFAULT) {
    this.footers.push({
      footer: A,
      type: n
    }), this.documentWrapper.Relationships.addRelationship(A.View.ReferenceId, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer", `footer${this.footers.length}.xml`), this.contentTypes.addFooter(this.footers.length);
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
    return this.headers.map((A) => A.header);
  }
  get Footers() {
    return this.footers.map((A) => A.footer);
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
}, x0 = /* @__PURE__ */ FA(((A, n) => {
  wr(), Ct(), (function(r) {
    typeof A == "object" && typeof n < "u" ? n.exports = r() : typeof define == "function" && define.amd ? define([], r) : (typeof window < "u" ? window : typeof me < "u" ? me : typeof self < "u" ? self : this).JSZip = r();
  })(function() {
    return (function r(u, h, f) {
      function a(U, Q) {
        if (!h[U]) {
          if (!u[U]) {
            var B = typeof Rn == "function" && Rn;
            if (!Q && B) return B(U, !0);
            if (o) return o(U, !0);
            var b = /* @__PURE__ */ new Error("Cannot find module '" + U + "'");
            throw b.code = "MODULE_NOT_FOUND", b;
          }
          var m = h[U] = { exports: {} };
          u[U][0].call(m.exports, function(w) {
            var y = u[U][1][w];
            return a(y || w);
          }, m, m.exports, r, u, h, f);
        }
        return h[U].exports;
      }
      for (var o = typeof Rn == "function" && Rn, d = 0; d < f.length; d++) a(f[d]);
      return a;
    })({
      1: [function(r, u, h) {
        "use strict";
        var f = r("./utils"), a = r("./support"), o = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
        h.encode = function(d) {
          for (var U, Q, B, b, m, w, y, I = [], x = 0, _ = d.length, N = _, O = f.getTypeOf(d) !== "string"; x < d.length; ) N = _ - x, B = O ? (U = d[x++], Q = x < _ ? d[x++] : 0, x < _ ? d[x++] : 0) : (U = d.charCodeAt(x++), Q = x < _ ? d.charCodeAt(x++) : 0, x < _ ? d.charCodeAt(x++) : 0), b = U >> 2, m = (3 & U) << 4 | Q >> 4, w = 1 < N ? (15 & Q) << 2 | B >> 6 : 64, y = 2 < N ? 63 & B : 64, I.push(o.charAt(b) + o.charAt(m) + o.charAt(w) + o.charAt(y));
          return I.join("");
        }, h.decode = function(d) {
          var U, Q, B, b, m, w, y = 0, I = 0, x = "data:";
          if (d.substr(0, x.length) === x) throw new Error("Invalid base64 input, it looks like a data url.");
          var _, N = 3 * (d = d.replace(/[^A-Za-z0-9+/=]/g, "")).length / 4;
          if (d.charAt(d.length - 1) === o.charAt(64) && N--, d.charAt(d.length - 2) === o.charAt(64) && N--, N % 1 != 0) throw new Error("Invalid base64 input, bad content length.");
          for (_ = a.uint8array ? new Uint8Array(0 | N) : new Array(0 | N); y < d.length; ) U = o.indexOf(d.charAt(y++)) << 2 | (b = o.indexOf(d.charAt(y++))) >> 4, Q = (15 & b) << 4 | (m = o.indexOf(d.charAt(y++))) >> 2, B = (3 & m) << 6 | (w = o.indexOf(d.charAt(y++))), _[I++] = U, m !== 64 && (_[I++] = Q), w !== 64 && (_[I++] = B);
          return _;
        };
      }, {
        "./support": 30,
        "./utils": 32
      }],
      2: [function(r, u, h) {
        "use strict";
        var f = r("./external"), a = r("./stream/DataWorker"), o = r("./stream/Crc32Probe"), d = r("./stream/DataLengthProbe");
        function U(Q, B, b, m, w) {
          this.compressedSize = Q, this.uncompressedSize = B, this.crc32 = b, this.compression = m, this.compressedContent = w;
        }
        U.prototype = {
          getContentWorker: function() {
            var Q = new a(f.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new d("data_length")), B = this;
            return Q.on("end", function() {
              if (this.streamInfo.data_length !== B.uncompressedSize) throw new Error("Bug : uncompressed data size mismatch");
            }), Q;
          },
          getCompressedWorker: function() {
            return new a(f.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize", this.compressedSize).withStreamInfo("uncompressedSize", this.uncompressedSize).withStreamInfo("crc32", this.crc32).withStreamInfo("compression", this.compression);
          }
        }, U.createWorkerFrom = function(Q, B, b) {
          return Q.pipe(new o()).pipe(new d("uncompressedSize")).pipe(B.compressWorker(b)).pipe(new d("compressedSize")).withStreamInfo("compression", B);
        }, u.exports = U;
      }, {
        "./external": 6,
        "./stream/Crc32Probe": 25,
        "./stream/DataLengthProbe": 26,
        "./stream/DataWorker": 27
      }],
      3: [function(r, u, h) {
        "use strict";
        var f = r("./stream/GenericWorker");
        h.STORE = {
          magic: "\0\0",
          compressWorker: function() {
            return new f("STORE compression");
          },
          uncompressWorker: function() {
            return new f("STORE decompression");
          }
        }, h.DEFLATE = r("./flate");
      }, {
        "./flate": 7,
        "./stream/GenericWorker": 28
      }],
      4: [function(r, u, h) {
        "use strict";
        var f = r("./utils"), a = (function() {
          for (var o, d = [], U = 0; U < 256; U++) {
            o = U;
            for (var Q = 0; Q < 8; Q++) o = 1 & o ? 3988292384 ^ o >>> 1 : o >>> 1;
            d[U] = o;
          }
          return d;
        })();
        u.exports = function(o, d) {
          return o !== void 0 && o.length ? f.getTypeOf(o) !== "string" ? (function(U, Q, B, b) {
            var m = a, w = b + B;
            U ^= -1;
            for (var y = b; y < w; y++) U = U >>> 8 ^ m[255 & (U ^ Q[y])];
            return -1 ^ U;
          })(0 | d, o, o.length, 0) : (function(U, Q, B, b) {
            var m = a, w = b + B;
            U ^= -1;
            for (var y = b; y < w; y++) U = U >>> 8 ^ m[255 & (U ^ Q.charCodeAt(y))];
            return -1 ^ U;
          })(0 | d, o, o.length, 0) : 0;
        };
      }, { "./utils": 32 }],
      5: [function(r, u, h) {
        "use strict";
        h.base64 = !1, h.binary = !1, h.dir = !1, h.createFolders = !0, h.date = null, h.compression = null, h.compressionOptions = null, h.comment = null, h.unixPermissions = null, h.dosPermissions = null;
      }, {}],
      6: [function(r, u, h) {
        "use strict";
        var f = null;
        f = typeof Promise < "u" ? Promise : r("lie"), u.exports = { Promise: f };
      }, { lie: 37 }],
      7: [function(r, u, h) {
        "use strict";
        var f = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Uint32Array < "u", a = r("pako"), o = r("./utils"), d = r("./stream/GenericWorker"), U = f ? "uint8array" : "array";
        function Q(B, b) {
          d.call(this, "FlateWorker/" + B), this._pako = null, this._pakoAction = B, this._pakoOptions = b, this.meta = {};
        }
        h.magic = "\b\0", o.inherits(Q, d), Q.prototype.processChunk = function(B) {
          this.meta = B.meta, this._pako === null && this._createPako(), this._pako.push(o.transformTo(U, B.data), !1);
        }, Q.prototype.flush = function() {
          d.prototype.flush.call(this), this._pako === null && this._createPako(), this._pako.push([], !0);
        }, Q.prototype.cleanUp = function() {
          d.prototype.cleanUp.call(this), this._pako = null;
        }, Q.prototype._createPako = function() {
          this._pako = new a[this._pakoAction]({
            raw: !0,
            level: this._pakoOptions.level || -1
          });
          var B = this;
          this._pako.onData = function(b) {
            B.push({
              data: b,
              meta: B.meta
            });
          };
        }, h.compressWorker = function(B) {
          return new Q("Deflate", B);
        }, h.uncompressWorker = function() {
          return new Q("Inflate", {});
        };
      }, {
        "./stream/GenericWorker": 28,
        "./utils": 32,
        pako: 38
      }],
      8: [function(r, u, h) {
        "use strict";
        function f(m, w) {
          var y, I = "";
          for (y = 0; y < w; y++) I += String.fromCharCode(255 & m), m >>>= 8;
          return I;
        }
        function a(m, w, y, I, x, _) {
          var N, O, F = m.file, g = m.compression, R = _ !== U.utf8encode, V = o.transformTo("string", _(F.name)), T = o.transformTo("string", U.utf8encode(F.name)), $ = F.comment, uA = o.transformTo("string", _($)), k = o.transformTo("string", U.utf8encode($)), q = T.length !== F.name.length, L = k.length !== $.length, Z = "", lA = "", rA = "", vA = F.dir, sA = F.date, dA = {
            crc32: 0,
            compressedSize: 0,
            uncompressedSize: 0
          };
          w && !y || (dA.crc32 = m.crc32, dA.compressedSize = m.compressedSize, dA.uncompressedSize = m.uncompressedSize);
          var tA = 0;
          w && (tA |= 8), R || !q && !L || (tA |= 2048);
          var P = 0, iA = 0;
          vA && (P |= 16), x === "UNIX" ? (iA = 798, P |= (function(fA, _A) {
            var H = fA;
            return fA || (H = _A ? 16893 : 33204), (65535 & H) << 16;
          })(F.unixPermissions, vA)) : (iA = 20, P |= (function(fA) {
            return 63 & (fA || 0);
          })(F.dosPermissions)), N = sA.getUTCHours(), N <<= 6, N |= sA.getUTCMinutes(), N <<= 5, N |= sA.getUTCSeconds() / 2, O = sA.getUTCFullYear() - 1980, O <<= 4, O |= sA.getUTCMonth() + 1, O <<= 5, O |= sA.getUTCDate(), q && (lA = f(1, 1) + f(Q(V), 4) + T, Z += "up" + f(lA.length, 2) + lA), L && (rA = f(1, 1) + f(Q(uA), 4) + k, Z += "uc" + f(rA.length, 2) + rA);
          var aA = "";
          return aA += `
\0`, aA += f(tA, 2), aA += g.magic, aA += f(N, 2), aA += f(O, 2), aA += f(dA.crc32, 4), aA += f(dA.compressedSize, 4), aA += f(dA.uncompressedSize, 4), aA += f(V.length, 2), aA += f(Z.length, 2), {
            fileRecord: B.LOCAL_FILE_HEADER + aA + V + Z,
            dirRecord: B.CENTRAL_FILE_HEADER + f(iA, 2) + aA + f(uA.length, 2) + "\0\0\0\0" + f(P, 4) + f(I, 4) + V + Z + uA
          };
        }
        var o = r("../utils"), d = r("../stream/GenericWorker"), U = r("../utf8"), Q = r("../crc32"), B = r("../signature");
        function b(m, w, y, I) {
          d.call(this, "ZipFileWorker"), this.bytesWritten = 0, this.zipComment = w, this.zipPlatform = y, this.encodeFileName = I, this.streamFiles = m, this.accumulate = !1, this.contentBuffer = [], this.dirRecords = [], this.currentSourceOffset = 0, this.entriesCount = 0, this.currentFile = null, this._sources = [];
        }
        o.inherits(b, d), b.prototype.push = function(m) {
          var w = m.meta.percent || 0, y = this.entriesCount, I = this._sources.length;
          this.accumulate ? this.contentBuffer.push(m) : (this.bytesWritten += m.data.length, d.prototype.push.call(this, {
            data: m.data,
            meta: {
              currentFile: this.currentFile,
              percent: y ? (w + 100 * (y - I - 1)) / y : 100
            }
          }));
        }, b.prototype.openedSource = function(m) {
          this.currentSourceOffset = this.bytesWritten, this.currentFile = m.file.name;
          var w = this.streamFiles && !m.file.dir;
          if (w) {
            var y = a(m, w, !1, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
            this.push({
              data: y.fileRecord,
              meta: { percent: 0 }
            });
          } else this.accumulate = !0;
        }, b.prototype.closedSource = function(m) {
          this.accumulate = !1;
          var w = this.streamFiles && !m.file.dir, y = a(m, w, !0, this.currentSourceOffset, this.zipPlatform, this.encodeFileName);
          if (this.dirRecords.push(y.dirRecord), w) this.push({
            data: (function(I) {
              return B.DATA_DESCRIPTOR + f(I.crc32, 4) + f(I.compressedSize, 4) + f(I.uncompressedSize, 4);
            })(m),
            meta: { percent: 100 }
          });
          else for (this.push({
            data: y.fileRecord,
            meta: { percent: 0 }
          }); this.contentBuffer.length; ) this.push(this.contentBuffer.shift());
          this.currentFile = null;
        }, b.prototype.flush = function() {
          for (var m = this.bytesWritten, w = 0; w < this.dirRecords.length; w++) this.push({
            data: this.dirRecords[w],
            meta: { percent: 100 }
          });
          var y = this.bytesWritten - m, I = (function(x, _, N, O, F) {
            var g = o.transformTo("string", F(O));
            return B.CENTRAL_DIRECTORY_END + "\0\0\0\0" + f(x, 2) + f(x, 2) + f(_, 4) + f(N, 4) + f(g.length, 2) + g;
          })(this.dirRecords.length, y, m, this.zipComment, this.encodeFileName);
          this.push({
            data: I,
            meta: { percent: 100 }
          });
        }, b.prototype.prepareNextSource = function() {
          this.previous = this._sources.shift(), this.openedSource(this.previous.streamInfo), this.isPaused ? this.previous.pause() : this.previous.resume();
        }, b.prototype.registerPrevious = function(m) {
          this._sources.push(m);
          var w = this;
          return m.on("data", function(y) {
            w.processChunk(y);
          }), m.on("end", function() {
            w.closedSource(w.previous.streamInfo), w._sources.length ? w.prepareNextSource() : w.end();
          }), m.on("error", function(y) {
            w.error(y);
          }), this;
        }, b.prototype.resume = function() {
          return !!d.prototype.resume.call(this) && (!this.previous && this._sources.length ? (this.prepareNextSource(), !0) : this.previous || this._sources.length || this.generatedError ? void 0 : (this.end(), !0));
        }, b.prototype.error = function(m) {
          var w = this._sources;
          if (!d.prototype.error.call(this, m)) return !1;
          for (var y = 0; y < w.length; y++) try {
            w[y].error(m);
          } catch {
          }
          return !0;
        }, b.prototype.lock = function() {
          d.prototype.lock.call(this);
          for (var m = this._sources, w = 0; w < m.length; w++) m[w].lock();
        }, u.exports = b;
      }, {
        "../crc32": 4,
        "../signature": 23,
        "../stream/GenericWorker": 28,
        "../utf8": 31,
        "../utils": 32
      }],
      9: [function(r, u, h) {
        "use strict";
        var f = r("../compressions"), a = r("./ZipFileWorker");
        h.generateWorker = function(o, d, U) {
          var Q = new a(d.streamFiles, U, d.platform, d.encodeFileName), B = 0;
          try {
            o.forEach(function(b, m) {
              B++;
              var w = (function(_, N) {
                var O = _ || N, F = f[O];
                if (!F) throw new Error(O + " is not a valid compression method !");
                return F;
              })(m.options.compression, d.compression), y = m.options.compressionOptions || d.compressionOptions || {}, I = m.dir, x = m.date;
              m._compressWorker(w, y).withStreamInfo("file", {
                name: b,
                dir: I,
                date: x,
                comment: m.comment || "",
                unixPermissions: m.unixPermissions,
                dosPermissions: m.dosPermissions
              }).pipe(Q);
            }), Q.entriesCount = B;
          } catch (b) {
            Q.error(b);
          }
          return Q;
        };
      }, {
        "../compressions": 3,
        "./ZipFileWorker": 8
      }],
      10: [function(r, u, h) {
        "use strict";
        function f() {
          if (!(this instanceof f)) return new f();
          if (arguments.length) throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");
          this.files = /* @__PURE__ */ Object.create(null), this.comment = null, this.root = "", this.clone = function() {
            var a = new f();
            for (var o in this) typeof this[o] != "function" && (a[o] = this[o]);
            return a;
          };
        }
        (f.prototype = r("./object")).loadAsync = r("./load"), f.support = r("./support"), f.defaults = r("./defaults"), f.version = "3.10.1", f.loadAsync = function(a, o) {
          return new f().loadAsync(a, o);
        }, f.external = r("./external"), u.exports = f;
      }, {
        "./defaults": 5,
        "./external": 6,
        "./load": 11,
        "./object": 15,
        "./support": 30
      }],
      11: [function(r, u, h) {
        "use strict";
        var f = r("./utils"), a = r("./external"), o = r("./utf8"), d = r("./zipEntries"), U = r("./stream/Crc32Probe"), Q = r("./nodejsUtils");
        function B(b) {
          return new a.Promise(function(m, w) {
            var y = b.decompressed.getContentWorker().pipe(new U());
            y.on("error", function(I) {
              w(I);
            }).on("end", function() {
              y.streamInfo.crc32 !== b.decompressed.crc32 ? w(/* @__PURE__ */ new Error("Corrupted zip : CRC32 mismatch")) : m();
            }).resume();
          });
        }
        u.exports = function(b, m) {
          var w = this;
          return m = f.extend(m || {}, {
            base64: !1,
            checkCRC32: !1,
            optimizedBinaryString: !1,
            createFolders: !1,
            decodeFileName: o.utf8decode
          }), Q.isNode && Q.isStream(b) ? a.Promise.reject(/* @__PURE__ */ new Error("JSZip can't accept a stream when loading a zip file.")) : f.prepareContent("the loaded zip file", b, !0, m.optimizedBinaryString, m.base64).then(function(y) {
            var I = new d(m);
            return I.load(y), I;
          }).then(function(y) {
            var I = [a.Promise.resolve(y)], x = y.files;
            if (m.checkCRC32) for (var _ = 0; _ < x.length; _++) I.push(B(x[_]));
            return a.Promise.all(I);
          }).then(function(y) {
            for (var I = y.shift(), x = I.files, _ = 0; _ < x.length; _++) {
              var N = x[_], O = N.fileNameStr, F = f.resolve(N.fileNameStr);
              w.file(F, N.decompressed, {
                binary: !0,
                optimizedBinaryString: !0,
                date: N.date,
                dir: N.dir,
                comment: N.fileCommentStr.length ? N.fileCommentStr : null,
                unixPermissions: N.unixPermissions,
                dosPermissions: N.dosPermissions,
                createFolders: m.createFolders
              }), N.dir || (w.file(F).unsafeOriginalName = O);
            }
            return I.zipComment.length && (w.comment = I.zipComment), w;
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
      12: [function(r, u, h) {
        "use strict";
        var f = r("../utils"), a = r("../stream/GenericWorker");
        function o(d, U) {
          a.call(this, "Nodejs stream input adapter for " + d), this._upstreamEnded = !1, this._bindStream(U);
        }
        f.inherits(o, a), o.prototype._bindStream = function(d) {
          var U = this;
          (this._stream = d).pause(), d.on("data", function(Q) {
            U.push({
              data: Q,
              meta: { percent: 0 }
            });
          }).on("error", function(Q) {
            U.isPaused ? this.generatedError = Q : U.error(Q);
          }).on("end", function() {
            U.isPaused ? U._upstreamEnded = !0 : U.end();
          });
        }, o.prototype.pause = function() {
          return !!a.prototype.pause.call(this) && (this._stream.pause(), !0);
        }, o.prototype.resume = function() {
          return !!a.prototype.resume.call(this) && (this._upstreamEnded ? this.end() : this._stream.resume(), !0);
        }, u.exports = o;
      }, {
        "../stream/GenericWorker": 28,
        "../utils": 32
      }],
      13: [function(r, u, h) {
        "use strict";
        var f = r("readable-stream").Readable;
        function a(o, d, U) {
          f.call(this, d), this._helper = o;
          var Q = this;
          o.on("data", function(B, b) {
            Q.push(B) || Q._helper.pause(), U && U(b);
          }).on("error", function(B) {
            Q.emit("error", B);
          }).on("end", function() {
            Q.push(null);
          });
        }
        r("../utils").inherits(a, f), a.prototype._read = function() {
          this._helper.resume();
        }, u.exports = a;
      }, {
        "../utils": 32,
        "readable-stream": 16
      }],
      14: [function(r, u, h) {
        "use strict";
        u.exports = {
          isNode: typeof Buffer < "u",
          newBufferFrom: function(f, a) {
            if (Buffer.from && Buffer.from !== Uint8Array.from) return Buffer.from(f, a);
            if (typeof f == "number") throw new Error('The "data" argument must not be a number');
            return new Buffer(f, a);
          },
          allocBuffer: function(f) {
            if (Buffer.alloc) return Buffer.alloc(f);
            var a = new Buffer(f);
            return a.fill(0), a;
          },
          isBuffer: function(f) {
            return Buffer.isBuffer(f);
          },
          isStream: function(f) {
            return f && typeof f.on == "function" && typeof f.pause == "function" && typeof f.resume == "function";
          }
        };
      }, {}],
      15: [function(r, u, h) {
        "use strict";
        function f(O, F, g) {
          var R, V = o.getTypeOf(F), T = o.extend(g || {}, Q);
          T.date = T.date || /* @__PURE__ */ new Date(), T.compression !== null && (T.compression = T.compression.toUpperCase()), typeof T.unixPermissions == "string" && (T.unixPermissions = parseInt(T.unixPermissions, 8)), T.unixPermissions && 16384 & T.unixPermissions && (T.dir = !0), T.dosPermissions && 16 & T.dosPermissions && (T.dir = !0), T.dir && (O = x(O)), T.createFolders && (R = I(O)) && _.call(this, R, !0);
          var $ = V === "string" && T.binary === !1 && T.base64 === !1;
          g && g.binary !== void 0 || (T.binary = !$), (F instanceof B && F.uncompressedSize === 0 || T.dir || !F || F.length === 0) && (T.base64 = !1, T.binary = !0, F = "", T.compression = "STORE", V = "string");
          var uA = null;
          uA = F instanceof B || F instanceof d ? F : w.isNode && w.isStream(F) ? new y(O, F) : o.prepareContent(O, F, T.binary, T.optimizedBinaryString, T.base64);
          var k = new b(O, uA, T);
          this.files[O] = k;
        }
        var a = r("./utf8"), o = r("./utils"), d = r("./stream/GenericWorker"), U = r("./stream/StreamHelper"), Q = r("./defaults"), B = r("./compressedObject"), b = r("./zipObject"), m = r("./generate"), w = r("./nodejsUtils"), y = r("./nodejs/NodejsStreamInputAdapter"), I = function(O) {
          O.slice(-1) === "/" && (O = O.substring(0, O.length - 1));
          var F = O.lastIndexOf("/");
          return 0 < F ? O.substring(0, F) : "";
        }, x = function(O) {
          return O.slice(-1) !== "/" && (O += "/"), O;
        }, _ = function(O, F) {
          return F = F !== void 0 ? F : Q.createFolders, O = x(O), this.files[O] || f.call(this, O, null, {
            dir: !0,
            createFolders: F
          }), this.files[O];
        };
        function N(O) {
          return Object.prototype.toString.call(O) === "[object RegExp]";
        }
        u.exports = {
          load: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          forEach: function(O) {
            var F, g, R;
            for (F in this.files) R = this.files[F], (g = F.slice(this.root.length, F.length)) && F.slice(0, this.root.length) === this.root && O(g, R);
          },
          filter: function(O) {
            var F = [];
            return this.forEach(function(g, R) {
              O(g, R) && F.push(R);
            }), F;
          },
          file: function(O, F, g) {
            if (arguments.length !== 1) return O = this.root + O, f.call(this, O, F, g), this;
            if (N(O)) {
              var R = O;
              return this.filter(function(T, $) {
                return !$.dir && R.test(T);
              });
            }
            var V = this.files[this.root + O];
            return V && !V.dir ? V : null;
          },
          folder: function(O) {
            if (!O) return this;
            if (N(O)) return this.filter(function(V, T) {
              return T.dir && O.test(V);
            });
            var F = this.root + O, g = _.call(this, F), R = this.clone();
            return R.root = g.name, R;
          },
          remove: function(O) {
            O = this.root + O;
            var F = this.files[O];
            if (F || (O.slice(-1) !== "/" && (O += "/"), F = this.files[O]), F && !F.dir) delete this.files[O];
            else for (var g = this.filter(function(V, T) {
              return T.name.slice(0, O.length) === O;
            }), R = 0; R < g.length; R++) delete this.files[g[R].name];
            return this;
          },
          generate: function() {
            throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
          },
          generateInternalStream: function(O) {
            var F, g = {};
            try {
              if ((g = o.extend(O || {}, {
                streamFiles: !1,
                compression: "STORE",
                compressionOptions: null,
                type: "",
                platform: "DOS",
                comment: null,
                mimeType: "application/zip",
                encodeFileName: a.utf8encode
              })).type = g.type.toLowerCase(), g.compression = g.compression.toUpperCase(), g.type === "binarystring" && (g.type = "string"), !g.type) throw new Error("No output type specified.");
              o.checkSupport(g.type), g.platform !== "darwin" && g.platform !== "freebsd" && g.platform !== "linux" && g.platform !== "sunos" || (g.platform = "UNIX"), g.platform === "win32" && (g.platform = "DOS");
              var R = g.comment || this.comment || "";
              F = m.generateWorker(this, g, R);
            } catch (V) {
              (F = new d("error")).error(V);
            }
            return new U(F, g.type || "string", g.mimeType);
          },
          generateAsync: function(O, F) {
            return this.generateInternalStream(O).accumulate(F);
          },
          generateNodeStream: function(O, F) {
            return (O = O || {}).type || (O.type = "nodebuffer"), this.generateInternalStream(O).toNodejsStream(F);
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
      16: [function(r, u, h) {
        "use strict";
        u.exports = r("stream");
      }, { stream: void 0 }],
      17: [function(r, u, h) {
        "use strict";
        var f = r("./DataReader");
        function a(o) {
          f.call(this, o);
          for (var d = 0; d < this.data.length; d++) o[d] = 255 & o[d];
        }
        r("../utils").inherits(a, f), a.prototype.byteAt = function(o) {
          return this.data[this.zero + o];
        }, a.prototype.lastIndexOfSignature = function(o) {
          for (var d = o.charCodeAt(0), U = o.charCodeAt(1), Q = o.charCodeAt(2), B = o.charCodeAt(3), b = this.length - 4; 0 <= b; --b) if (this.data[b] === d && this.data[b + 1] === U && this.data[b + 2] === Q && this.data[b + 3] === B) return b - this.zero;
          return -1;
        }, a.prototype.readAndCheckSignature = function(o) {
          var d = o.charCodeAt(0), U = o.charCodeAt(1), Q = o.charCodeAt(2), B = o.charCodeAt(3), b = this.readData(4);
          return d === b[0] && U === b[1] && Q === b[2] && B === b[3];
        }, a.prototype.readData = function(o) {
          if (this.checkOffset(o), o === 0) return [];
          var d = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, d;
        }, u.exports = a;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      18: [function(r, u, h) {
        "use strict";
        var f = r("../utils");
        function a(o) {
          this.data = o, this.length = o.length, this.index = 0, this.zero = 0;
        }
        a.prototype = {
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
            var d, U = 0;
            for (this.checkOffset(o), d = this.index + o - 1; d >= this.index; d--) U = (U << 8) + this.byteAt(d);
            return this.index += o, U;
          },
          readString: function(o) {
            return f.transformTo("string", this.readData(o));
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
        }, u.exports = a;
      }, { "../utils": 32 }],
      19: [function(r, u, h) {
        "use strict";
        var f = r("./Uint8ArrayReader");
        function a(o) {
          f.call(this, o);
        }
        r("../utils").inherits(a, f), a.prototype.readData = function(o) {
          this.checkOffset(o);
          var d = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, d;
        }, u.exports = a;
      }, {
        "../utils": 32,
        "./Uint8ArrayReader": 21
      }],
      20: [function(r, u, h) {
        "use strict";
        var f = r("./DataReader");
        function a(o) {
          f.call(this, o);
        }
        r("../utils").inherits(a, f), a.prototype.byteAt = function(o) {
          return this.data.charCodeAt(this.zero + o);
        }, a.prototype.lastIndexOfSignature = function(o) {
          return this.data.lastIndexOf(o) - this.zero;
        }, a.prototype.readAndCheckSignature = function(o) {
          return o === this.readData(4);
        }, a.prototype.readData = function(o) {
          this.checkOffset(o);
          var d = this.data.slice(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, d;
        }, u.exports = a;
      }, {
        "../utils": 32,
        "./DataReader": 18
      }],
      21: [function(r, u, h) {
        "use strict";
        var f = r("./ArrayReader");
        function a(o) {
          f.call(this, o);
        }
        r("../utils").inherits(a, f), a.prototype.readData = function(o) {
          if (this.checkOffset(o), o === 0) return new Uint8Array(0);
          var d = this.data.subarray(this.zero + this.index, this.zero + this.index + o);
          return this.index += o, d;
        }, u.exports = a;
      }, {
        "../utils": 32,
        "./ArrayReader": 17
      }],
      22: [function(r, u, h) {
        "use strict";
        var f = r("../utils"), a = r("../support"), o = r("./ArrayReader"), d = r("./StringReader"), U = r("./NodeBufferReader"), Q = r("./Uint8ArrayReader");
        u.exports = function(B) {
          var b = f.getTypeOf(B);
          return f.checkSupport(b), b !== "string" || a.uint8array ? b === "nodebuffer" ? new U(B) : a.uint8array ? new Q(f.transformTo("uint8array", B)) : new o(f.transformTo("array", B)) : new d(B);
        };
      }, {
        "../support": 30,
        "../utils": 32,
        "./ArrayReader": 17,
        "./NodeBufferReader": 19,
        "./StringReader": 20,
        "./Uint8ArrayReader": 21
      }],
      23: [function(r, u, h) {
        "use strict";
        h.LOCAL_FILE_HEADER = "PK", h.CENTRAL_FILE_HEADER = "PK", h.CENTRAL_DIRECTORY_END = "PK", h.ZIP64_CENTRAL_DIRECTORY_LOCATOR = "PK\x07", h.ZIP64_CENTRAL_DIRECTORY_END = "PK", h.DATA_DESCRIPTOR = "PK\x07\b";
      }, {}],
      24: [function(r, u, h) {
        "use strict";
        var f = r("./GenericWorker"), a = r("../utils");
        function o(d) {
          f.call(this, "ConvertWorker to " + d), this.destType = d;
        }
        a.inherits(o, f), o.prototype.processChunk = function(d) {
          this.push({
            data: a.transformTo(this.destType, d.data),
            meta: d.meta
          });
        }, u.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      25: [function(r, u, h) {
        "use strict";
        var f = r("./GenericWorker"), a = r("../crc32");
        function o() {
          f.call(this, "Crc32Probe"), this.withStreamInfo("crc32", 0);
        }
        r("../utils").inherits(o, f), o.prototype.processChunk = function(d) {
          this.streamInfo.crc32 = a(d.data, this.streamInfo.crc32 || 0), this.push(d);
        }, u.exports = o;
      }, {
        "../crc32": 4,
        "../utils": 32,
        "./GenericWorker": 28
      }],
      26: [function(r, u, h) {
        "use strict";
        var f = r("../utils"), a = r("./GenericWorker");
        function o(d) {
          a.call(this, "DataLengthProbe for " + d), this.propName = d, this.withStreamInfo(d, 0);
        }
        f.inherits(o, a), o.prototype.processChunk = function(d) {
          if (d) {
            var U = this.streamInfo[this.propName] || 0;
            this.streamInfo[this.propName] = U + d.data.length;
          }
          a.prototype.processChunk.call(this, d);
        }, u.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      27: [function(r, u, h) {
        "use strict";
        var f = r("../utils"), a = r("./GenericWorker");
        function o(d) {
          a.call(this, "DataWorker");
          var U = this;
          this.dataIsReady = !1, this.index = 0, this.max = 0, this.data = null, this.type = "", this._tickScheduled = !1, d.then(function(Q) {
            U.dataIsReady = !0, U.data = Q, U.max = Q && Q.length || 0, U.type = f.getTypeOf(Q), U.isPaused || U._tickAndRepeat();
          }, function(Q) {
            U.error(Q);
          });
        }
        f.inherits(o, a), o.prototype.cleanUp = function() {
          a.prototype.cleanUp.call(this), this.data = null;
        }, o.prototype.resume = function() {
          return !!a.prototype.resume.call(this) && (!this._tickScheduled && this.dataIsReady && (this._tickScheduled = !0, f.delay(this._tickAndRepeat, [], this)), !0);
        }, o.prototype._tickAndRepeat = function() {
          this._tickScheduled = !1, this.isPaused || this.isFinished || (this._tick(), this.isFinished || (f.delay(this._tickAndRepeat, [], this), this._tickScheduled = !0));
        }, o.prototype._tick = function() {
          if (this.isPaused || this.isFinished) return !1;
          var d = null, U = Math.min(this.max, this.index + 16384);
          if (this.index >= this.max) return this.end();
          switch (this.type) {
            case "string":
              d = this.data.substring(this.index, U);
              break;
            case "uint8array":
              d = this.data.subarray(this.index, U);
              break;
            case "array":
            case "nodebuffer":
              d = this.data.slice(this.index, U);
          }
          return this.index = U, this.push({
            data: d,
            meta: { percent: this.max ? this.index / this.max * 100 : 0 }
          });
        }, u.exports = o;
      }, {
        "../utils": 32,
        "./GenericWorker": 28
      }],
      28: [function(r, u, h) {
        "use strict";
        function f(a) {
          this.name = a || "default", this.streamInfo = {}, this.generatedError = null, this.extraStreamInfo = {}, this.isPaused = !0, this.isFinished = !1, this.isLocked = !1, this._listeners = {
            data: [],
            end: [],
            error: []
          }, this.previous = null;
        }
        f.prototype = {
          push: function(a) {
            this.emit("data", a);
          },
          end: function() {
            if (this.isFinished) return !1;
            this.flush();
            try {
              this.emit("end"), this.cleanUp(), this.isFinished = !0;
            } catch (a) {
              this.emit("error", a);
            }
            return !0;
          },
          error: function(a) {
            return !this.isFinished && (this.isPaused ? this.generatedError = a : (this.isFinished = !0, this.emit("error", a), this.previous && this.previous.error(a), this.cleanUp()), !0);
          },
          on: function(a, o) {
            return this._listeners[a].push(o), this;
          },
          cleanUp: function() {
            this.streamInfo = this.generatedError = this.extraStreamInfo = null, this._listeners = [];
          },
          emit: function(a, o) {
            if (this._listeners[a]) for (var d = 0; d < this._listeners[a].length; d++) this._listeners[a][d].call(this, o);
          },
          pipe: function(a) {
            return a.registerPrevious(this);
          },
          registerPrevious: function(a) {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.streamInfo = a.streamInfo, this.mergeStreamInfo(), this.previous = a;
            var o = this;
            return a.on("data", function(d) {
              o.processChunk(d);
            }), a.on("end", function() {
              o.end();
            }), a.on("error", function(d) {
              o.error(d);
            }), this;
          },
          pause: function() {
            return !this.isPaused && !this.isFinished && (this.isPaused = !0, this.previous && this.previous.pause(), !0);
          },
          resume: function() {
            if (!this.isPaused || this.isFinished) return !1;
            var a = this.isPaused = !1;
            return this.generatedError && (this.error(this.generatedError), a = !0), this.previous && this.previous.resume(), !a;
          },
          flush: function() {
          },
          processChunk: function(a) {
            this.push(a);
          },
          withStreamInfo: function(a, o) {
            return this.extraStreamInfo[a] = o, this.mergeStreamInfo(), this;
          },
          mergeStreamInfo: function() {
            for (var a in this.extraStreamInfo) Object.prototype.hasOwnProperty.call(this.extraStreamInfo, a) && (this.streamInfo[a] = this.extraStreamInfo[a]);
          },
          lock: function() {
            if (this.isLocked) throw new Error("The stream '" + this + "' has already been used.");
            this.isLocked = !0, this.previous && this.previous.lock();
          },
          toString: function() {
            var a = "Worker " + this.name;
            return this.previous ? this.previous + " -> " + a : a;
          }
        }, u.exports = f;
      }, {}],
      29: [function(r, u, h) {
        "use strict";
        var f = r("../utils"), a = r("./ConvertWorker"), o = r("./GenericWorker"), d = r("../base64"), U = r("../support"), Q = r("../external"), B = null;
        if (U.nodestream) try {
          B = r("../nodejs/NodejsStreamOutputAdapter");
        } catch {
        }
        function b(w, y) {
          return new Q.Promise(function(I, x) {
            var _ = [], N = w._internalType, O = w._outputType, F = w._mimeType;
            w.on("data", function(g, R) {
              _.push(g), y && y(R);
            }).on("error", function(g) {
              _ = [], x(g);
            }).on("end", function() {
              try {
                I((function(g, R, V) {
                  switch (g) {
                    case "blob":
                      return f.newBlob(f.transformTo("arraybuffer", R), V);
                    case "base64":
                      return d.encode(R);
                    default:
                      return f.transformTo(g, R);
                  }
                })(O, (function(g, R) {
                  var V, T = 0, $ = null, uA = 0;
                  for (V = 0; V < R.length; V++) uA += R[V].length;
                  switch (g) {
                    case "string":
                      return R.join("");
                    case "array":
                      return Array.prototype.concat.apply([], R);
                    case "uint8array":
                      for ($ = new Uint8Array(uA), V = 0; V < R.length; V++) $.set(R[V], T), T += R[V].length;
                      return $;
                    case "nodebuffer":
                      return Buffer.concat(R);
                    default:
                      throw new Error("concat : unsupported type '" + g + "'");
                  }
                })(N, _), F));
              } catch (g) {
                x(g);
              }
              _ = [];
            }).resume();
          });
        }
        function m(w, y, I) {
          var x = y;
          switch (y) {
            case "blob":
            case "arraybuffer":
              x = "uint8array";
              break;
            case "base64":
              x = "string";
          }
          try {
            this._internalType = x, this._outputType = y, this._mimeType = I, f.checkSupport(x), this._worker = w.pipe(new a(x)), w.lock();
          } catch (_) {
            this._worker = new o("error"), this._worker.error(_);
          }
        }
        m.prototype = {
          accumulate: function(w) {
            return b(this, w);
          },
          on: function(w, y) {
            var I = this;
            return w === "data" ? this._worker.on(w, function(x) {
              y.call(I, x.data, x.meta);
            }) : this._worker.on(w, function() {
              f.delay(y, arguments, I);
            }), this;
          },
          resume: function() {
            return f.delay(this._worker.resume, [], this._worker), this;
          },
          pause: function() {
            return this._worker.pause(), this;
          },
          toNodejsStream: function(w) {
            if (f.checkSupport("nodestream"), this._outputType !== "nodebuffer") throw new Error(this._outputType + " is not supported by this method");
            return new B(this, { objectMode: this._outputType !== "nodebuffer" }, w);
          }
        }, u.exports = m;
      }, {
        "../base64": 1,
        "../external": 6,
        "../nodejs/NodejsStreamOutputAdapter": 13,
        "../support": 30,
        "../utils": 32,
        "./ConvertWorker": 24,
        "./GenericWorker": 28
      }],
      30: [function(r, u, h) {
        "use strict";
        if (h.base64 = !0, h.array = !0, h.string = !0, h.arraybuffer = typeof ArrayBuffer < "u" && typeof Uint8Array < "u", h.nodebuffer = typeof Buffer < "u", h.uint8array = typeof Uint8Array < "u", typeof ArrayBuffer > "u") h.blob = !1;
        else {
          var f = /* @__PURE__ */ new ArrayBuffer(0);
          try {
            h.blob = new Blob([f], { type: "application/zip" }).size === 0;
          } catch {
            try {
              var a = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              a.append(f), h.blob = a.getBlob("application/zip").size === 0;
            } catch {
              h.blob = !1;
            }
          }
        }
        try {
          h.nodestream = !!r("readable-stream").Readable;
        } catch {
          h.nodestream = !1;
        }
      }, { "readable-stream": 16 }],
      31: [function(r, u, h) {
        "use strict";
        for (var f = r("./utils"), a = r("./support"), o = r("./nodejsUtils"), d = r("./stream/GenericWorker"), U = new Array(256), Q = 0; Q < 256; Q++) U[Q] = 252 <= Q ? 6 : 248 <= Q ? 5 : 240 <= Q ? 4 : 224 <= Q ? 3 : 192 <= Q ? 2 : 1;
        U[254] = U[254] = 1;
        function B() {
          d.call(this, "utf-8 decode"), this.leftOver = null;
        }
        function b() {
          d.call(this, "utf-8 encode");
        }
        h.utf8encode = function(m) {
          return a.nodebuffer ? o.newBufferFrom(m, "utf-8") : (function(w) {
            var y, I, x, _, N, O = w.length, F = 0;
            for (_ = 0; _ < O; _++) (64512 & (I = w.charCodeAt(_))) == 55296 && _ + 1 < O && (64512 & (x = w.charCodeAt(_ + 1))) == 56320 && (I = 65536 + (I - 55296 << 10) + (x - 56320), _++), F += I < 128 ? 1 : I < 2048 ? 2 : I < 65536 ? 3 : 4;
            for (y = a.uint8array ? new Uint8Array(F) : new Array(F), _ = N = 0; N < F; _++) (64512 & (I = w.charCodeAt(_))) == 55296 && _ + 1 < O && (64512 & (x = w.charCodeAt(_ + 1))) == 56320 && (I = 65536 + (I - 55296 << 10) + (x - 56320), _++), I < 128 ? y[N++] = I : (I < 2048 ? y[N++] = 192 | I >>> 6 : (I < 65536 ? y[N++] = 224 | I >>> 12 : (y[N++] = 240 | I >>> 18, y[N++] = 128 | I >>> 12 & 63), y[N++] = 128 | I >>> 6 & 63), y[N++] = 128 | 63 & I);
            return y;
          })(m);
        }, h.utf8decode = function(m) {
          return a.nodebuffer ? f.transformTo("nodebuffer", m).toString("utf-8") : (function(w) {
            var y, I, x, _, N = w.length, O = new Array(2 * N);
            for (y = I = 0; y < N; ) if ((x = w[y++]) < 128) O[I++] = x;
            else if (4 < (_ = U[x])) O[I++] = 65533, y += _ - 1;
            else {
              for (x &= _ === 2 ? 31 : _ === 3 ? 15 : 7; 1 < _ && y < N; ) x = x << 6 | 63 & w[y++], _--;
              1 < _ ? O[I++] = 65533 : x < 65536 ? O[I++] = x : (x -= 65536, O[I++] = 55296 | x >> 10 & 1023, O[I++] = 56320 | 1023 & x);
            }
            return O.length !== I && (O.subarray ? O = O.subarray(0, I) : O.length = I), f.applyFromCharCode(O);
          })(m = f.transformTo(a.uint8array ? "uint8array" : "array", m));
        }, f.inherits(B, d), B.prototype.processChunk = function(m) {
          var w = f.transformTo(a.uint8array ? "uint8array" : "array", m.data);
          if (this.leftOver && this.leftOver.length) {
            if (a.uint8array) {
              var y = w;
              (w = new Uint8Array(y.length + this.leftOver.length)).set(this.leftOver, 0), w.set(y, this.leftOver.length);
            } else w = this.leftOver.concat(w);
            this.leftOver = null;
          }
          var I = (function(_, N) {
            var O;
            for ((N = N || _.length) > _.length && (N = _.length), O = N - 1; 0 <= O && (192 & _[O]) == 128; ) O--;
            return O < 0 || O === 0 ? N : O + U[_[O]] > N ? O : N;
          })(w), x = w;
          I !== w.length && (a.uint8array ? (x = w.subarray(0, I), this.leftOver = w.subarray(I, w.length)) : (x = w.slice(0, I), this.leftOver = w.slice(I, w.length))), this.push({
            data: h.utf8decode(x),
            meta: m.meta
          });
        }, B.prototype.flush = function() {
          this.leftOver && this.leftOver.length && (this.push({
            data: h.utf8decode(this.leftOver),
            meta: {}
          }), this.leftOver = null);
        }, h.Utf8DecodeWorker = B, f.inherits(b, d), b.prototype.processChunk = function(m) {
          this.push({
            data: h.utf8encode(m.data),
            meta: m.meta
          });
        }, h.Utf8EncodeWorker = b;
      }, {
        "./nodejsUtils": 14,
        "./stream/GenericWorker": 28,
        "./support": 30,
        "./utils": 32
      }],
      32: [function(r, u, h) {
        "use strict";
        var f = r("./support"), a = r("./base64"), o = r("./nodejsUtils"), d = r("./external");
        function U(y) {
          return y;
        }
        function Q(y, I) {
          for (var x = 0; x < y.length; ++x) I[x] = 255 & y.charCodeAt(x);
          return I;
        }
        r("setimmediate"), h.newBlob = function(y, I) {
          h.checkSupport("blob");
          try {
            return new Blob([y], { type: I });
          } catch {
            try {
              var x = new (self.BlobBuilder || self.WebKitBlobBuilder || self.MozBlobBuilder || self.MSBlobBuilder)();
              return x.append(y), x.getBlob(I);
            } catch {
              throw new Error("Bug : can't construct the Blob.");
            }
          }
        };
        var B = {
          stringifyByChunk: function(y, I, x) {
            var _ = [], N = 0, O = y.length;
            if (O <= x) return String.fromCharCode.apply(null, y);
            for (; N < O; ) I === "array" || I === "nodebuffer" ? _.push(String.fromCharCode.apply(null, y.slice(N, Math.min(N + x, O)))) : _.push(String.fromCharCode.apply(null, y.subarray(N, Math.min(N + x, O)))), N += x;
            return _.join("");
          },
          stringifyByChar: function(y) {
            for (var I = "", x = 0; x < y.length; x++) I += String.fromCharCode(y[x]);
            return I;
          },
          applyCanBeUsed: {
            uint8array: (function() {
              try {
                return f.uint8array && String.fromCharCode.apply(null, new Uint8Array(1)).length === 1;
              } catch {
                return !1;
              }
            })(),
            nodebuffer: (function() {
              try {
                return f.nodebuffer && String.fromCharCode.apply(null, o.allocBuffer(1)).length === 1;
              } catch {
                return !1;
              }
            })()
          }
        };
        function b(y) {
          var I = 65536, x = h.getTypeOf(y), _ = !0;
          if (x === "uint8array" ? _ = B.applyCanBeUsed.uint8array : x === "nodebuffer" && (_ = B.applyCanBeUsed.nodebuffer), _) for (; 1 < I; ) try {
            return B.stringifyByChunk(y, x, I);
          } catch {
            I = Math.floor(I / 2);
          }
          return B.stringifyByChar(y);
        }
        function m(y, I) {
          for (var x = 0; x < y.length; x++) I[x] = y[x];
          return I;
        }
        h.applyFromCharCode = b;
        var w = {};
        w.string = {
          string: U,
          array: function(y) {
            return Q(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return w.string.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return Q(y, new Uint8Array(y.length));
          },
          nodebuffer: function(y) {
            return Q(y, o.allocBuffer(y.length));
          }
        }, w.array = {
          string: b,
          array: U,
          arraybuffer: function(y) {
            return new Uint8Array(y).buffer;
          },
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return o.newBufferFrom(y);
          }
        }, w.arraybuffer = {
          string: function(y) {
            return b(new Uint8Array(y));
          },
          array: function(y) {
            return m(new Uint8Array(y), new Array(y.byteLength));
          },
          arraybuffer: U,
          uint8array: function(y) {
            return new Uint8Array(y);
          },
          nodebuffer: function(y) {
            return o.newBufferFrom(new Uint8Array(y));
          }
        }, w.uint8array = {
          string: b,
          array: function(y) {
            return m(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return y.buffer;
          },
          uint8array: U,
          nodebuffer: function(y) {
            return o.newBufferFrom(y);
          }
        }, w.nodebuffer = {
          string: b,
          array: function(y) {
            return m(y, new Array(y.length));
          },
          arraybuffer: function(y) {
            return w.nodebuffer.uint8array(y).buffer;
          },
          uint8array: function(y) {
            return m(y, new Uint8Array(y.length));
          },
          nodebuffer: U
        }, h.transformTo = function(y, I) {
          return I = I || "", y ? (h.checkSupport(y), w[h.getTypeOf(I)][y](I)) : I;
        }, h.resolve = function(y) {
          for (var I = y.split("/"), x = [], _ = 0; _ < I.length; _++) {
            var N = I[_];
            N === "." || N === "" && _ !== 0 && _ !== I.length - 1 || (N === ".." ? x.pop() : x.push(N));
          }
          return x.join("/");
        }, h.getTypeOf = function(y) {
          return typeof y == "string" ? "string" : Object.prototype.toString.call(y) === "[object Array]" ? "array" : f.nodebuffer && o.isBuffer(y) ? "nodebuffer" : f.uint8array && y instanceof Uint8Array ? "uint8array" : f.arraybuffer && y instanceof ArrayBuffer ? "arraybuffer" : void 0;
        }, h.checkSupport = function(y) {
          if (!f[y.toLowerCase()]) throw new Error(y + " is not supported by this platform");
        }, h.MAX_VALUE_16BITS = 65535, h.MAX_VALUE_32BITS = -1, h.pretty = function(y) {
          var I, x, _ = "";
          for (x = 0; x < (y || "").length; x++) _ += "\\x" + ((I = y.charCodeAt(x)) < 16 ? "0" : "") + I.toString(16).toUpperCase();
          return _;
        }, h.delay = function(y, I, x) {
          setImmediate(function() {
            y.apply(x || null, I || []);
          });
        }, h.inherits = function(y, I) {
          function x() {
          }
          x.prototype = I.prototype, y.prototype = new x();
        }, h.extend = function() {
          var y, I, x = {};
          for (y = 0; y < arguments.length; y++) for (I in arguments[y]) Object.prototype.hasOwnProperty.call(arguments[y], I) && x[I] === void 0 && (x[I] = arguments[y][I]);
          return x;
        }, h.prepareContent = function(y, I, x, _, N) {
          return d.Promise.resolve(I).then(function(O) {
            return f.blob && (O instanceof Blob || ["[object File]", "[object Blob]"].indexOf(Object.prototype.toString.call(O)) !== -1) && typeof FileReader < "u" ? new d.Promise(function(F, g) {
              var R = new FileReader();
              R.onload = function(V) {
                F(V.target.result);
              }, R.onerror = function(V) {
                g(V.target.error);
              }, R.readAsArrayBuffer(O);
            }) : O;
          }).then(function(O) {
            var F = h.getTypeOf(O);
            return F ? (F === "arraybuffer" ? O = h.transformTo("uint8array", O) : F === "string" && (N ? O = a.decode(O) : x && _ !== !0 && (O = (function(g) {
              return Q(g, f.uint8array ? new Uint8Array(g.length) : new Array(g.length));
            })(O))), O) : d.Promise.reject(/* @__PURE__ */ new Error("Can't read the data of '" + y + "'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"));
          });
        };
      }, {
        "./base64": 1,
        "./external": 6,
        "./nodejsUtils": 14,
        "./support": 30,
        setimmediate: 54
      }],
      33: [function(r, u, h) {
        "use strict";
        var f = r("./reader/readerFor"), a = r("./utils"), o = r("./signature"), d = r("./zipEntry"), U = r("./support");
        function Q(B) {
          this.files = [], this.loadOptions = B;
        }
        Q.prototype = {
          checkSignature: function(B) {
            if (!this.reader.readAndCheckSignature(B)) {
              this.reader.index -= 4;
              var b = this.reader.readString(4);
              throw new Error("Corrupted zip or bug: unexpected signature (" + a.pretty(b) + ", expected " + a.pretty(B) + ")");
            }
          },
          isSignature: function(B, b) {
            var m = this.reader.index;
            this.reader.setIndex(B);
            var w = this.reader.readString(4) === b;
            return this.reader.setIndex(m), w;
          },
          readBlockEndOfCentral: function() {
            this.diskNumber = this.reader.readInt(2), this.diskWithCentralDirStart = this.reader.readInt(2), this.centralDirRecordsOnThisDisk = this.reader.readInt(2), this.centralDirRecords = this.reader.readInt(2), this.centralDirSize = this.reader.readInt(4), this.centralDirOffset = this.reader.readInt(4), this.zipCommentLength = this.reader.readInt(2);
            var B = this.reader.readData(this.zipCommentLength), b = U.uint8array ? "uint8array" : "array", m = a.transformTo(b, B);
            this.zipComment = this.loadOptions.decodeFileName(m);
          },
          readBlockZip64EndOfCentral: function() {
            this.zip64EndOfCentralSize = this.reader.readInt(8), this.reader.skip(4), this.diskNumber = this.reader.readInt(4), this.diskWithCentralDirStart = this.reader.readInt(4), this.centralDirRecordsOnThisDisk = this.reader.readInt(8), this.centralDirRecords = this.reader.readInt(8), this.centralDirSize = this.reader.readInt(8), this.centralDirOffset = this.reader.readInt(8), this.zip64ExtensibleData = {};
            for (var B, b, m, w = this.zip64EndOfCentralSize - 44; 0 < w; ) B = this.reader.readInt(2), b = this.reader.readInt(4), m = this.reader.readData(b), this.zip64ExtensibleData[B] = {
              id: B,
              length: b,
              value: m
            };
          },
          readBlockZip64EndOfCentralLocator: function() {
            if (this.diskWithZip64CentralDirStart = this.reader.readInt(4), this.relativeOffsetEndOfZip64CentralDir = this.reader.readInt(8), this.disksCount = this.reader.readInt(4), 1 < this.disksCount) throw new Error("Multi-volumes zip are not supported");
          },
          readLocalFiles: function() {
            var B, b;
            for (B = 0; B < this.files.length; B++) b = this.files[B], this.reader.setIndex(b.localHeaderOffset), this.checkSignature(o.LOCAL_FILE_HEADER), b.readLocalPart(this.reader), b.handleUTF8(), b.processAttributes();
          },
          readCentralDir: function() {
            var B;
            for (this.reader.setIndex(this.centralDirOffset); this.reader.readAndCheckSignature(o.CENTRAL_FILE_HEADER); ) (B = new d({ zip64: this.zip64 }, this.loadOptions)).readCentralPart(this.reader), this.files.push(B);
            if (this.centralDirRecords !== this.files.length && this.centralDirRecords !== 0 && this.files.length === 0) throw new Error("Corrupted zip or bug: expected " + this.centralDirRecords + " records in central dir, got " + this.files.length);
          },
          readEndOfCentral: function() {
            var B = this.reader.lastIndexOfSignature(o.CENTRAL_DIRECTORY_END);
            if (B < 0) throw this.isSignature(0, o.LOCAL_FILE_HEADER) ? /* @__PURE__ */ new Error("Corrupted zip: can't find end of central directory") : /* @__PURE__ */ new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");
            this.reader.setIndex(B);
            var b = B;
            if (this.checkSignature(o.CENTRAL_DIRECTORY_END), this.readBlockEndOfCentral(), this.diskNumber === a.MAX_VALUE_16BITS || this.diskWithCentralDirStart === a.MAX_VALUE_16BITS || this.centralDirRecordsOnThisDisk === a.MAX_VALUE_16BITS || this.centralDirRecords === a.MAX_VALUE_16BITS || this.centralDirSize === a.MAX_VALUE_32BITS || this.centralDirOffset === a.MAX_VALUE_32BITS) {
              if (this.zip64 = !0, (B = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR)) < 0) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");
              if (this.reader.setIndex(B), this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_LOCATOR), this.readBlockZip64EndOfCentralLocator(), !this.isSignature(this.relativeOffsetEndOfZip64CentralDir, o.ZIP64_CENTRAL_DIRECTORY_END) && (this.relativeOffsetEndOfZip64CentralDir = this.reader.lastIndexOfSignature(o.ZIP64_CENTRAL_DIRECTORY_END), this.relativeOffsetEndOfZip64CentralDir < 0)) throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");
              this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir), this.checkSignature(o.ZIP64_CENTRAL_DIRECTORY_END), this.readBlockZip64EndOfCentral();
            }
            var m = this.centralDirOffset + this.centralDirSize;
            this.zip64 && (m += 20, m += 12 + this.zip64EndOfCentralSize);
            var w = b - m;
            if (0 < w) this.isSignature(b, o.CENTRAL_FILE_HEADER) || (this.reader.zero = w);
            else if (w < 0) throw new Error("Corrupted zip: missing " + Math.abs(w) + " bytes.");
          },
          prepareReader: function(B) {
            this.reader = f(B);
          },
          load: function(B) {
            this.prepareReader(B), this.readEndOfCentral(), this.readCentralDir(), this.readLocalFiles();
          }
        }, u.exports = Q;
      }, {
        "./reader/readerFor": 22,
        "./signature": 23,
        "./support": 30,
        "./utils": 32,
        "./zipEntry": 34
      }],
      34: [function(r, u, h) {
        "use strict";
        var f = r("./reader/readerFor"), a = r("./utils"), o = r("./compressedObject"), d = r("./crc32"), U = r("./utf8"), Q = r("./compressions"), B = r("./support");
        function b(m, w) {
          this.options = m, this.loadOptions = w;
        }
        b.prototype = {
          isEncrypted: function() {
            return (1 & this.bitFlag) == 1;
          },
          useUTF8: function() {
            return (2048 & this.bitFlag) == 2048;
          },
          readLocalPart: function(m) {
            var w, y;
            if (m.skip(22), this.fileNameLength = m.readInt(2), y = m.readInt(2), this.fileName = m.readData(this.fileNameLength), m.skip(y), this.compressedSize === -1 || this.uncompressedSize === -1) throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");
            if ((w = (function(I) {
              for (var x in Q) if (Object.prototype.hasOwnProperty.call(Q, x) && Q[x].magic === I) return Q[x];
              return null;
            })(this.compressionMethod)) === null) throw new Error("Corrupted zip : compression " + a.pretty(this.compressionMethod) + " unknown (inner file : " + a.transformTo("string", this.fileName) + ")");
            this.decompressed = new o(this.compressedSize, this.uncompressedSize, this.crc32, w, m.readData(this.compressedSize));
          },
          readCentralPart: function(m) {
            this.versionMadeBy = m.readInt(2), m.skip(2), this.bitFlag = m.readInt(2), this.compressionMethod = m.readString(2), this.date = m.readDate(), this.crc32 = m.readInt(4), this.compressedSize = m.readInt(4), this.uncompressedSize = m.readInt(4);
            var w = m.readInt(2);
            if (this.extraFieldsLength = m.readInt(2), this.fileCommentLength = m.readInt(2), this.diskNumberStart = m.readInt(2), this.internalFileAttributes = m.readInt(2), this.externalFileAttributes = m.readInt(4), this.localHeaderOffset = m.readInt(4), this.isEncrypted()) throw new Error("Encrypted zip are not supported");
            m.skip(w), this.readExtraFields(m), this.parseZIP64ExtraField(m), this.fileComment = m.readData(this.fileCommentLength);
          },
          processAttributes: function() {
            this.unixPermissions = null, this.dosPermissions = null;
            var m = this.versionMadeBy >> 8;
            this.dir = !!(16 & this.externalFileAttributes), m == 0 && (this.dosPermissions = 63 & this.externalFileAttributes), m == 3 && (this.unixPermissions = this.externalFileAttributes >> 16 & 65535), this.dir || this.fileNameStr.slice(-1) !== "/" || (this.dir = !0);
          },
          parseZIP64ExtraField: function() {
            if (this.extraFields[1]) {
              var m = f(this.extraFields[1].value);
              this.uncompressedSize === a.MAX_VALUE_32BITS && (this.uncompressedSize = m.readInt(8)), this.compressedSize === a.MAX_VALUE_32BITS && (this.compressedSize = m.readInt(8)), this.localHeaderOffset === a.MAX_VALUE_32BITS && (this.localHeaderOffset = m.readInt(8)), this.diskNumberStart === a.MAX_VALUE_32BITS && (this.diskNumberStart = m.readInt(4));
            }
          },
          readExtraFields: function(m) {
            var w, y, I, x = m.index + this.extraFieldsLength;
            for (this.extraFields || (this.extraFields = {}); m.index + 4 < x; ) w = m.readInt(2), y = m.readInt(2), I = m.readData(y), this.extraFields[w] = {
              id: w,
              length: y,
              value: I
            };
            m.setIndex(x);
          },
          handleUTF8: function() {
            var m = B.uint8array ? "uint8array" : "array";
            if (this.useUTF8()) this.fileNameStr = U.utf8decode(this.fileName), this.fileCommentStr = U.utf8decode(this.fileComment);
            else {
              var w = this.findExtraFieldUnicodePath();
              if (w !== null) this.fileNameStr = w;
              else {
                var y = a.transformTo(m, this.fileName);
                this.fileNameStr = this.loadOptions.decodeFileName(y);
              }
              var I = this.findExtraFieldUnicodeComment();
              if (I !== null) this.fileCommentStr = I;
              else {
                var x = a.transformTo(m, this.fileComment);
                this.fileCommentStr = this.loadOptions.decodeFileName(x);
              }
            }
          },
          findExtraFieldUnicodePath: function() {
            var m = this.extraFields[28789];
            if (m) {
              var w = f(m.value);
              return w.readInt(1) !== 1 || d(this.fileName) !== w.readInt(4) ? null : U.utf8decode(w.readData(m.length - 5));
            }
            return null;
          },
          findExtraFieldUnicodeComment: function() {
            var m = this.extraFields[25461];
            if (m) {
              var w = f(m.value);
              return w.readInt(1) !== 1 || d(this.fileComment) !== w.readInt(4) ? null : U.utf8decode(w.readData(m.length - 5));
            }
            return null;
          }
        }, u.exports = b;
      }, {
        "./compressedObject": 2,
        "./compressions": 3,
        "./crc32": 4,
        "./reader/readerFor": 22,
        "./support": 30,
        "./utf8": 31,
        "./utils": 32
      }],
      35: [function(r, u, h) {
        "use strict";
        function f(w, y, I) {
          this.name = w, this.dir = I.dir, this.date = I.date, this.comment = I.comment, this.unixPermissions = I.unixPermissions, this.dosPermissions = I.dosPermissions, this._data = y, this._dataBinary = I.binary, this.options = {
            compression: I.compression,
            compressionOptions: I.compressionOptions
          };
        }
        var a = r("./stream/StreamHelper"), o = r("./stream/DataWorker"), d = r("./utf8"), U = r("./compressedObject"), Q = r("./stream/GenericWorker");
        f.prototype = {
          internalStream: function(w) {
            var y = null, I = "string";
            try {
              if (!w) throw new Error("No output type specified.");
              var x = (I = w.toLowerCase()) === "string" || I === "text";
              I !== "binarystring" && I !== "text" || (I = "string"), y = this._decompressWorker();
              var _ = !this._dataBinary;
              _ && !x && (y = y.pipe(new d.Utf8EncodeWorker())), !_ && x && (y = y.pipe(new d.Utf8DecodeWorker()));
            } catch (N) {
              (y = new Q("error")).error(N);
            }
            return new a(y, I, "");
          },
          async: function(w, y) {
            return this.internalStream(w).accumulate(y);
          },
          nodeStream: function(w, y) {
            return this.internalStream(w || "nodebuffer").toNodejsStream(y);
          },
          _compressWorker: function(w, y) {
            if (this._data instanceof U && this._data.compression.magic === w.magic) return this._data.getCompressedWorker();
            var I = this._decompressWorker();
            return this._dataBinary || (I = I.pipe(new d.Utf8EncodeWorker())), U.createWorkerFrom(I, w, y);
          },
          _decompressWorker: function() {
            return this._data instanceof U ? this._data.getContentWorker() : this._data instanceof Q ? this._data : new o(this._data);
          }
        };
        for (var B = [
          "asText",
          "asBinary",
          "asNodeBuffer",
          "asUint8Array",
          "asArrayBuffer"
        ], b = function() {
          throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.");
        }, m = 0; m < B.length; m++) f.prototype[B[m]] = b;
        u.exports = f;
      }, {
        "./compressedObject": 2,
        "./stream/DataWorker": 27,
        "./stream/GenericWorker": 28,
        "./stream/StreamHelper": 29,
        "./utf8": 31
      }],
      36: [function(r, u, h) {
        (function(f) {
          "use strict";
          var a, o, d = f.MutationObserver || f.WebKitMutationObserver;
          if (d) {
            var U = 0, Q = new d(w), B = f.document.createTextNode("");
            Q.observe(B, { characterData: !0 }), a = function() {
              B.data = U = ++U % 2;
            };
          } else if (f.setImmediate || f.MessageChannel === void 0) a = "document" in f && "onreadystatechange" in f.document.createElement("script") ? function() {
            var y = f.document.createElement("script");
            y.onreadystatechange = function() {
              w(), y.onreadystatechange = null, y.parentNode.removeChild(y), y = null;
            }, f.document.documentElement.appendChild(y);
          } : function() {
            setTimeout(w, 0);
          };
          else {
            var b = new f.MessageChannel();
            b.port1.onmessage = w, a = function() {
              b.port2.postMessage(0);
            };
          }
          var m = [];
          function w() {
            var y, I;
            o = !0;
            for (var x = m.length; x; ) {
              for (I = m, m = [], y = -1; ++y < x; ) I[y]();
              x = m.length;
            }
            o = !1;
          }
          u.exports = function(y) {
            m.push(y) !== 1 || o || a();
          };
        }).call(this, typeof me < "u" ? me : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}],
      37: [function(r, u, h) {
        "use strict";
        var f = r("immediate");
        function a() {
        }
        var o = {}, d = ["REJECTED"], U = ["FULFILLED"], Q = ["PENDING"];
        function B(x) {
          if (typeof x != "function") throw new TypeError("resolver must be a function");
          this.state = Q, this.queue = [], this.outcome = void 0, x !== a && y(this, x);
        }
        function b(x, _, N) {
          this.promise = x, typeof _ == "function" && (this.onFulfilled = _, this.callFulfilled = this.otherCallFulfilled), typeof N == "function" && (this.onRejected = N, this.callRejected = this.otherCallRejected);
        }
        function m(x, _, N) {
          f(function() {
            var O;
            try {
              O = _(N);
            } catch (F) {
              return o.reject(x, F);
            }
            O === x ? o.reject(x, /* @__PURE__ */ new TypeError("Cannot resolve promise with itself")) : o.resolve(x, O);
          });
        }
        function w(x) {
          var _ = x && x.then;
          if (x && (typeof x == "object" || typeof x == "function") && typeof _ == "function") return function() {
            _.apply(x, arguments);
          };
        }
        function y(x, _) {
          var N = !1;
          function O(R) {
            N || (N = !0, o.reject(x, R));
          }
          function F(R) {
            N || (N = !0, o.resolve(x, R));
          }
          var g = I(function() {
            _(F, O);
          });
          g.status === "error" && O(g.value);
        }
        function I(x, _) {
          var N = {};
          try {
            N.value = x(_), N.status = "success";
          } catch (O) {
            N.status = "error", N.value = O;
          }
          return N;
        }
        (u.exports = B).prototype.finally = function(x) {
          if (typeof x != "function") return this;
          var _ = this.constructor;
          return this.then(function(N) {
            return _.resolve(x()).then(function() {
              return N;
            });
          }, function(N) {
            return _.resolve(x()).then(function() {
              throw N;
            });
          });
        }, B.prototype.catch = function(x) {
          return this.then(null, x);
        }, B.prototype.then = function(x, _) {
          if (typeof x != "function" && this.state === U || typeof _ != "function" && this.state === d) return this;
          var N = new this.constructor(a);
          return this.state !== Q ? m(N, this.state === U ? x : _, this.outcome) : this.queue.push(new b(N, x, _)), N;
        }, b.prototype.callFulfilled = function(x) {
          o.resolve(this.promise, x);
        }, b.prototype.otherCallFulfilled = function(x) {
          m(this.promise, this.onFulfilled, x);
        }, b.prototype.callRejected = function(x) {
          o.reject(this.promise, x);
        }, b.prototype.otherCallRejected = function(x) {
          m(this.promise, this.onRejected, x);
        }, o.resolve = function(x, _) {
          var N = I(w, _);
          if (N.status === "error") return o.reject(x, N.value);
          var O = N.value;
          if (O) y(x, O);
          else {
            x.state = U, x.outcome = _;
            for (var F = -1, g = x.queue.length; ++F < g; ) x.queue[F].callFulfilled(_);
          }
          return x;
        }, o.reject = function(x, _) {
          x.state = d, x.outcome = _;
          for (var N = -1, O = x.queue.length; ++N < O; ) x.queue[N].callRejected(_);
          return x;
        }, B.resolve = function(x) {
          return x instanceof this ? x : o.resolve(new this(a), x);
        }, B.reject = function(x) {
          var _ = new this(a);
          return o.reject(_, x);
        }, B.all = function(x) {
          var _ = this;
          if (Object.prototype.toString.call(x) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var N = x.length, O = !1;
          if (!N) return this.resolve([]);
          for (var F = new Array(N), g = 0, R = -1, V = new this(a); ++R < N; ) T(x[R], R);
          return V;
          function T($, uA) {
            _.resolve($).then(function(k) {
              F[uA] = k, ++g !== N || O || (O = !0, o.resolve(V, F));
            }, function(k) {
              O || (O = !0, o.reject(V, k));
            });
          }
        }, B.race = function(x) {
          var _ = this;
          if (Object.prototype.toString.call(x) !== "[object Array]") return this.reject(/* @__PURE__ */ new TypeError("must be an array"));
          var N = x.length, O = !1;
          if (!N) return this.resolve([]);
          for (var F = -1, g = new this(a); ++F < N; ) R = x[F], _.resolve(R).then(function(V) {
            O || (O = !0, o.resolve(g, V));
          }, function(V) {
            O || (O = !0, o.reject(g, V));
          });
          var R;
          return g;
        };
      }, { immediate: 36 }],
      38: [function(r, u, h) {
        "use strict";
        var f = {};
        (0, r("./lib/utils/common").assign)(f, r("./lib/deflate"), r("./lib/inflate"), r("./lib/zlib/constants")), u.exports = f;
      }, {
        "./lib/deflate": 39,
        "./lib/inflate": 40,
        "./lib/utils/common": 41,
        "./lib/zlib/constants": 44
      }],
      39: [function(r, u, h) {
        "use strict";
        var f = r("./zlib/deflate"), a = r("./utils/common"), o = r("./utils/strings"), d = r("./zlib/messages"), U = r("./zlib/zstream"), Q = Object.prototype.toString, B = 0, b = -1, m = 0, w = 8;
        function y(x) {
          if (!(this instanceof y)) return new y(x);
          this.options = a.assign({
            level: b,
            method: w,
            chunkSize: 16384,
            windowBits: 15,
            memLevel: 8,
            strategy: m,
            to: ""
          }, x || {});
          var _ = this.options;
          _.raw && 0 < _.windowBits ? _.windowBits = -_.windowBits : _.gzip && 0 < _.windowBits && _.windowBits < 16 && (_.windowBits += 16), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new U(), this.strm.avail_out = 0;
          var N = f.deflateInit2(this.strm, _.level, _.method, _.windowBits, _.memLevel, _.strategy);
          if (N !== B) throw new Error(d[N]);
          if (_.header && f.deflateSetHeader(this.strm, _.header), _.dictionary) {
            var O;
            if (O = typeof _.dictionary == "string" ? o.string2buf(_.dictionary) : Q.call(_.dictionary) === "[object ArrayBuffer]" ? new Uint8Array(_.dictionary) : _.dictionary, (N = f.deflateSetDictionary(this.strm, O)) !== B) throw new Error(d[N]);
            this._dict_set = !0;
          }
        }
        function I(x, _) {
          var N = new y(_);
          if (N.push(x, !0), N.err) throw N.msg || d[N.err];
          return N.result;
        }
        y.prototype.push = function(x, _) {
          var N, O, F = this.strm, g = this.options.chunkSize;
          if (this.ended) return !1;
          O = _ === ~~_ ? _ : _ === !0 ? 4 : 0, typeof x == "string" ? F.input = o.string2buf(x) : Q.call(x) === "[object ArrayBuffer]" ? F.input = new Uint8Array(x) : F.input = x, F.next_in = 0, F.avail_in = F.input.length;
          do {
            if (F.avail_out === 0 && (F.output = new a.Buf8(g), F.next_out = 0, F.avail_out = g), (N = f.deflate(F, O)) !== 1 && N !== B) return this.onEnd(N), !(this.ended = !0);
            F.avail_out !== 0 && (F.avail_in !== 0 || O !== 4 && O !== 2) || (this.options.to === "string" ? this.onData(o.buf2binstring(a.shrinkBuf(F.output, F.next_out))) : this.onData(a.shrinkBuf(F.output, F.next_out)));
          } while ((0 < F.avail_in || F.avail_out === 0) && N !== 1);
          return O === 4 ? (N = f.deflateEnd(this.strm), this.onEnd(N), this.ended = !0, N === B) : O !== 2 || (this.onEnd(B), !(F.avail_out = 0));
        }, y.prototype.onData = function(x) {
          this.chunks.push(x);
        }, y.prototype.onEnd = function(x) {
          x === B && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = a.flattenChunks(this.chunks)), this.chunks = [], this.err = x, this.msg = this.strm.msg;
        }, h.Deflate = y, h.deflate = I, h.deflateRaw = function(x, _) {
          return (_ = _ || {}).raw = !0, I(x, _);
        }, h.gzip = function(x, _) {
          return (_ = _ || {}).gzip = !0, I(x, _);
        };
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/deflate": 46,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      40: [function(r, u, h) {
        "use strict";
        var f = r("./zlib/inflate"), a = r("./utils/common"), o = r("./utils/strings"), d = r("./zlib/constants"), U = r("./zlib/messages"), Q = r("./zlib/zstream"), B = r("./zlib/gzheader"), b = Object.prototype.toString;
        function m(y) {
          if (!(this instanceof m)) return new m(y);
          this.options = a.assign({
            chunkSize: 16384,
            windowBits: 0,
            to: ""
          }, y || {});
          var I = this.options;
          I.raw && 0 <= I.windowBits && I.windowBits < 16 && (I.windowBits = -I.windowBits, I.windowBits === 0 && (I.windowBits = -15)), !(0 <= I.windowBits && I.windowBits < 16) || y && y.windowBits || (I.windowBits += 32), 15 < I.windowBits && I.windowBits < 48 && (15 & I.windowBits) == 0 && (I.windowBits |= 15), this.err = 0, this.msg = "", this.ended = !1, this.chunks = [], this.strm = new Q(), this.strm.avail_out = 0;
          var x = f.inflateInit2(this.strm, I.windowBits);
          if (x !== d.Z_OK) throw new Error(U[x]);
          this.header = new B(), f.inflateGetHeader(this.strm, this.header);
        }
        function w(y, I) {
          var x = new m(I);
          if (x.push(y, !0), x.err) throw x.msg || U[x.err];
          return x.result;
        }
        m.prototype.push = function(y, I) {
          var x, _, N, O, F, g, R = this.strm, V = this.options.chunkSize, T = this.options.dictionary, $ = !1;
          if (this.ended) return !1;
          _ = I === ~~I ? I : I === !0 ? d.Z_FINISH : d.Z_NO_FLUSH, typeof y == "string" ? R.input = o.binstring2buf(y) : b.call(y) === "[object ArrayBuffer]" ? R.input = new Uint8Array(y) : R.input = y, R.next_in = 0, R.avail_in = R.input.length;
          do {
            if (R.avail_out === 0 && (R.output = new a.Buf8(V), R.next_out = 0, R.avail_out = V), (x = f.inflate(R, d.Z_NO_FLUSH)) === d.Z_NEED_DICT && T && (g = typeof T == "string" ? o.string2buf(T) : b.call(T) === "[object ArrayBuffer]" ? new Uint8Array(T) : T, x = f.inflateSetDictionary(this.strm, g)), x === d.Z_BUF_ERROR && $ === !0 && (x = d.Z_OK, $ = !1), x !== d.Z_STREAM_END && x !== d.Z_OK) return this.onEnd(x), !(this.ended = !0);
            R.next_out && (R.avail_out !== 0 && x !== d.Z_STREAM_END && (R.avail_in !== 0 || _ !== d.Z_FINISH && _ !== d.Z_SYNC_FLUSH) || (this.options.to === "string" ? (N = o.utf8border(R.output, R.next_out), O = R.next_out - N, F = o.buf2string(R.output, N), R.next_out = O, R.avail_out = V - O, O && a.arraySet(R.output, R.output, N, O, 0), this.onData(F)) : this.onData(a.shrinkBuf(R.output, R.next_out)))), R.avail_in === 0 && R.avail_out === 0 && ($ = !0);
          } while ((0 < R.avail_in || R.avail_out === 0) && x !== d.Z_STREAM_END);
          return x === d.Z_STREAM_END && (_ = d.Z_FINISH), _ === d.Z_FINISH ? (x = f.inflateEnd(this.strm), this.onEnd(x), this.ended = !0, x === d.Z_OK) : _ !== d.Z_SYNC_FLUSH || (this.onEnd(d.Z_OK), !(R.avail_out = 0));
        }, m.prototype.onData = function(y) {
          this.chunks.push(y);
        }, m.prototype.onEnd = function(y) {
          y === d.Z_OK && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = a.flattenChunks(this.chunks)), this.chunks = [], this.err = y, this.msg = this.strm.msg;
        }, h.Inflate = m, h.inflate = w, h.inflateRaw = function(y, I) {
          return (I = I || {}).raw = !0, w(y, I);
        }, h.ungzip = w;
      }, {
        "./utils/common": 41,
        "./utils/strings": 42,
        "./zlib/constants": 44,
        "./zlib/gzheader": 47,
        "./zlib/inflate": 49,
        "./zlib/messages": 51,
        "./zlib/zstream": 53
      }],
      41: [function(r, u, h) {
        "use strict";
        var f = typeof Uint8Array < "u" && typeof Uint16Array < "u" && typeof Int32Array < "u";
        h.assign = function(d) {
          for (var U = Array.prototype.slice.call(arguments, 1); U.length; ) {
            var Q = U.shift();
            if (Q) {
              if (typeof Q != "object") throw new TypeError(Q + "must be non-object");
              for (var B in Q) Q.hasOwnProperty(B) && (d[B] = Q[B]);
            }
          }
          return d;
        }, h.shrinkBuf = function(d, U) {
          return d.length === U ? d : d.subarray ? d.subarray(0, U) : (d.length = U, d);
        };
        var a = {
          arraySet: function(d, U, Q, B, b) {
            if (U.subarray && d.subarray) d.set(U.subarray(Q, Q + B), b);
            else for (var m = 0; m < B; m++) d[b + m] = U[Q + m];
          },
          flattenChunks: function(d) {
            var U, Q, B, b, m, w;
            for (U = B = 0, Q = d.length; U < Q; U++) B += d[U].length;
            for (w = new Uint8Array(B), U = b = 0, Q = d.length; U < Q; U++) m = d[U], w.set(m, b), b += m.length;
            return w;
          }
        }, o = {
          arraySet: function(d, U, Q, B, b) {
            for (var m = 0; m < B; m++) d[b + m] = U[Q + m];
          },
          flattenChunks: function(d) {
            return [].concat.apply([], d);
          }
        };
        h.setTyped = function(d) {
          d ? (h.Buf8 = Uint8Array, h.Buf16 = Uint16Array, h.Buf32 = Int32Array, h.assign(h, a)) : (h.Buf8 = Array, h.Buf16 = Array, h.Buf32 = Array, h.assign(h, o));
        }, h.setTyped(f);
      }, {}],
      42: [function(r, u, h) {
        "use strict";
        var f = r("./common"), a = !0, o = !0;
        try {
          String.fromCharCode.apply(null, [0]);
        } catch {
          a = !1;
        }
        try {
          String.fromCharCode.apply(null, new Uint8Array(1));
        } catch {
          o = !1;
        }
        for (var d = new f.Buf8(256), U = 0; U < 256; U++) d[U] = 252 <= U ? 6 : 248 <= U ? 5 : 240 <= U ? 4 : 224 <= U ? 3 : 192 <= U ? 2 : 1;
        function Q(B, b) {
          if (b < 65537 && (B.subarray && o || !B.subarray && a)) return String.fromCharCode.apply(null, f.shrinkBuf(B, b));
          for (var m = "", w = 0; w < b; w++) m += String.fromCharCode(B[w]);
          return m;
        }
        d[254] = d[254] = 1, h.string2buf = function(B) {
          var b, m, w, y, I, x = B.length, _ = 0;
          for (y = 0; y < x; y++) (64512 & (m = B.charCodeAt(y))) == 55296 && y + 1 < x && (64512 & (w = B.charCodeAt(y + 1))) == 56320 && (m = 65536 + (m - 55296 << 10) + (w - 56320), y++), _ += m < 128 ? 1 : m < 2048 ? 2 : m < 65536 ? 3 : 4;
          for (b = new f.Buf8(_), y = I = 0; I < _; y++) (64512 & (m = B.charCodeAt(y))) == 55296 && y + 1 < x && (64512 & (w = B.charCodeAt(y + 1))) == 56320 && (m = 65536 + (m - 55296 << 10) + (w - 56320), y++), m < 128 ? b[I++] = m : (m < 2048 ? b[I++] = 192 | m >>> 6 : (m < 65536 ? b[I++] = 224 | m >>> 12 : (b[I++] = 240 | m >>> 18, b[I++] = 128 | m >>> 12 & 63), b[I++] = 128 | m >>> 6 & 63), b[I++] = 128 | 63 & m);
          return b;
        }, h.buf2binstring = function(B) {
          return Q(B, B.length);
        }, h.binstring2buf = function(B) {
          for (var b = new f.Buf8(B.length), m = 0, w = b.length; m < w; m++) b[m] = B.charCodeAt(m);
          return b;
        }, h.buf2string = function(B, b) {
          var m, w, y, I, x = b || B.length, _ = new Array(2 * x);
          for (m = w = 0; m < x; ) if ((y = B[m++]) < 128) _[w++] = y;
          else if (4 < (I = d[y])) _[w++] = 65533, m += I - 1;
          else {
            for (y &= I === 2 ? 31 : I === 3 ? 15 : 7; 1 < I && m < x; ) y = y << 6 | 63 & B[m++], I--;
            1 < I ? _[w++] = 65533 : y < 65536 ? _[w++] = y : (y -= 65536, _[w++] = 55296 | y >> 10 & 1023, _[w++] = 56320 | 1023 & y);
          }
          return Q(_, w);
        }, h.utf8border = function(B, b) {
          var m;
          for ((b = b || B.length) > B.length && (b = B.length), m = b - 1; 0 <= m && (192 & B[m]) == 128; ) m--;
          return m < 0 || m === 0 ? b : m + d[B[m]] > b ? m : b;
        };
      }, { "./common": 41 }],
      43: [function(r, u, h) {
        "use strict";
        u.exports = function(f, a, o, d) {
          for (var U = 65535 & f | 0, Q = f >>> 16 & 65535 | 0, B = 0; o !== 0; ) {
            for (o -= B = 2e3 < o ? 2e3 : o; Q = Q + (U = U + a[d++] | 0) | 0, --B; ) ;
            U %= 65521, Q %= 65521;
          }
          return U | Q << 16 | 0;
        };
      }, {}],
      44: [function(r, u, h) {
        "use strict";
        u.exports = {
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
      45: [function(r, u, h) {
        "use strict";
        var f = (function() {
          for (var a, o = [], d = 0; d < 256; d++) {
            a = d;
            for (var U = 0; U < 8; U++) a = 1 & a ? 3988292384 ^ a >>> 1 : a >>> 1;
            o[d] = a;
          }
          return o;
        })();
        u.exports = function(a, o, d, U) {
          var Q = f, B = U + d;
          a ^= -1;
          for (var b = U; b < B; b++) a = a >>> 8 ^ Q[255 & (a ^ o[b])];
          return -1 ^ a;
        };
      }, {}],
      46: [function(r, u, h) {
        "use strict";
        var f, a = r("../utils/common"), o = r("./trees"), d = r("./adler32"), U = r("./crc32"), Q = r("./messages"), B = 0, b = 4, m = 0, w = -2, y = -1, I = 4, x = 2, _ = 8, N = 9, O = 286, F = 30, g = 19, R = 2 * O + 1, V = 15, T = 3, $ = 258, uA = $ + T + 1, k = 42, q = 113, L = 1, Z = 2, lA = 3, rA = 4;
        function vA(v, eA) {
          return v.msg = Q[eA], eA;
        }
        function sA(v) {
          return (v << 1) - (4 < v ? 9 : 0);
        }
        function dA(v) {
          for (var eA = v.length; 0 <= --eA; ) v[eA] = 0;
        }
        function tA(v) {
          var eA = v.state, D = eA.pending;
          D > v.avail_out && (D = v.avail_out), D !== 0 && (a.arraySet(v.output, eA.pending_buf, eA.pending_out, D, v.next_out), v.next_out += D, eA.pending_out += D, v.total_out += D, v.avail_out -= D, eA.pending -= D, eA.pending === 0 && (eA.pending_out = 0));
        }
        function P(v, eA) {
          o._tr_flush_block(v, 0 <= v.block_start ? v.block_start : -1, v.strstart - v.block_start, eA), v.block_start = v.strstart, tA(v.strm);
        }
        function iA(v, eA) {
          v.pending_buf[v.pending++] = eA;
        }
        function aA(v, eA) {
          v.pending_buf[v.pending++] = eA >>> 8 & 255, v.pending_buf[v.pending++] = 255 & eA;
        }
        function fA(v, eA) {
          var D, l, c = v.max_chain_length, E = v.strstart, j = v.prev_length, AA = v.nice_match, Y = v.strstart > v.w_size - uA ? v.strstart - (v.w_size - uA) : 0, gA = v.window, yA = v.w_mask, BA = v.prev, QA = v.strstart + $, xA = gA[E + j - 1], RA = gA[E + j];
          v.prev_length >= v.good_match && (c >>= 2), AA > v.lookahead && (AA = v.lookahead);
          do
            if (gA[(D = eA) + j] === RA && gA[D + j - 1] === xA && gA[D] === gA[E] && gA[++D] === gA[E + 1]) {
              E += 2, D++;
              do
                ;
              while (gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && gA[++E] === gA[++D] && E < QA);
              if (l = $ - (QA - E), E = QA - $, j < l) {
                if (v.match_start = eA, AA <= (j = l)) break;
                xA = gA[E + j - 1], RA = gA[E + j];
              }
            }
          while ((eA = BA[eA & yA]) > Y && --c != 0);
          return j <= v.lookahead ? j : v.lookahead;
        }
        function _A(v) {
          var eA, D, l, c, E, j, AA, Y, gA, yA, BA = v.w_size;
          do {
            if (c = v.window_size - v.lookahead - v.strstart, v.strstart >= BA + (BA - uA)) {
              for (a.arraySet(v.window, v.window, BA, BA, 0), v.match_start -= BA, v.strstart -= BA, v.block_start -= BA, eA = D = v.hash_size; l = v.head[--eA], v.head[eA] = BA <= l ? l - BA : 0, --D; ) ;
              for (eA = D = BA; l = v.prev[--eA], v.prev[eA] = BA <= l ? l - BA : 0, --D; ) ;
              c += BA;
            }
            if (v.strm.avail_in === 0) break;
            if (j = v.strm, AA = v.window, Y = v.strstart + v.lookahead, gA = c, yA = void 0, yA = j.avail_in, gA < yA && (yA = gA), D = yA === 0 ? 0 : (j.avail_in -= yA, a.arraySet(AA, j.input, j.next_in, yA, Y), j.state.wrap === 1 ? j.adler = d(j.adler, AA, yA, Y) : j.state.wrap === 2 && (j.adler = U(j.adler, AA, yA, Y)), j.next_in += yA, j.total_in += yA, yA), v.lookahead += D, v.lookahead + v.insert >= T) for (E = v.strstart - v.insert, v.ins_h = v.window[E], v.ins_h = (v.ins_h << v.hash_shift ^ v.window[E + 1]) & v.hash_mask; v.insert && (v.ins_h = (v.ins_h << v.hash_shift ^ v.window[E + T - 1]) & v.hash_mask, v.prev[E & v.w_mask] = v.head[v.ins_h], v.head[v.ins_h] = E, E++, v.insert--, !(v.lookahead + v.insert < T)); ) ;
          } while (v.lookahead < uA && v.strm.avail_in !== 0);
        }
        function H(v, eA) {
          for (var D, l; ; ) {
            if (v.lookahead < uA) {
              if (_A(v), v.lookahead < uA && eA === B) return L;
              if (v.lookahead === 0) break;
            }
            if (D = 0, v.lookahead >= T && (v.ins_h = (v.ins_h << v.hash_shift ^ v.window[v.strstart + T - 1]) & v.hash_mask, D = v.prev[v.strstart & v.w_mask] = v.head[v.ins_h], v.head[v.ins_h] = v.strstart), D !== 0 && v.strstart - D <= v.w_size - uA && (v.match_length = fA(v, D)), v.match_length >= T) if (l = o._tr_tally(v, v.strstart - v.match_start, v.match_length - T), v.lookahead -= v.match_length, v.match_length <= v.max_lazy_match && v.lookahead >= T) {
              for (v.match_length--; v.strstart++, v.ins_h = (v.ins_h << v.hash_shift ^ v.window[v.strstart + T - 1]) & v.hash_mask, D = v.prev[v.strstart & v.w_mask] = v.head[v.ins_h], v.head[v.ins_h] = v.strstart, --v.match_length != 0; ) ;
              v.strstart++;
            } else v.strstart += v.match_length, v.match_length = 0, v.ins_h = v.window[v.strstart], v.ins_h = (v.ins_h << v.hash_shift ^ v.window[v.strstart + 1]) & v.hash_mask;
            else l = o._tr_tally(v, 0, v.window[v.strstart]), v.lookahead--, v.strstart++;
            if (l && (P(v, !1), v.strm.avail_out === 0)) return L;
          }
          return v.insert = v.strstart < T - 1 ? v.strstart : T - 1, eA === b ? (P(v, !0), v.strm.avail_out === 0 ? lA : rA) : v.last_lit && (P(v, !1), v.strm.avail_out === 0) ? L : Z;
        }
        function C(v, eA) {
          for (var D, l, c; ; ) {
            if (v.lookahead < uA) {
              if (_A(v), v.lookahead < uA && eA === B) return L;
              if (v.lookahead === 0) break;
            }
            if (D = 0, v.lookahead >= T && (v.ins_h = (v.ins_h << v.hash_shift ^ v.window[v.strstart + T - 1]) & v.hash_mask, D = v.prev[v.strstart & v.w_mask] = v.head[v.ins_h], v.head[v.ins_h] = v.strstart), v.prev_length = v.match_length, v.prev_match = v.match_start, v.match_length = T - 1, D !== 0 && v.prev_length < v.max_lazy_match && v.strstart - D <= v.w_size - uA && (v.match_length = fA(v, D), v.match_length <= 5 && (v.strategy === 1 || v.match_length === T && 4096 < v.strstart - v.match_start) && (v.match_length = T - 1)), v.prev_length >= T && v.match_length <= v.prev_length) {
              for (c = v.strstart + v.lookahead - T, l = o._tr_tally(v, v.strstart - 1 - v.prev_match, v.prev_length - T), v.lookahead -= v.prev_length - 1, v.prev_length -= 2; ++v.strstart <= c && (v.ins_h = (v.ins_h << v.hash_shift ^ v.window[v.strstart + T - 1]) & v.hash_mask, D = v.prev[v.strstart & v.w_mask] = v.head[v.ins_h], v.head[v.ins_h] = v.strstart), --v.prev_length != 0; ) ;
              if (v.match_available = 0, v.match_length = T - 1, v.strstart++, l && (P(v, !1), v.strm.avail_out === 0)) return L;
            } else if (v.match_available) {
              if ((l = o._tr_tally(v, 0, v.window[v.strstart - 1])) && P(v, !1), v.strstart++, v.lookahead--, v.strm.avail_out === 0) return L;
            } else v.match_available = 1, v.strstart++, v.lookahead--;
          }
          return v.match_available && (l = o._tr_tally(v, 0, v.window[v.strstart - 1]), v.match_available = 0), v.insert = v.strstart < T - 1 ? v.strstart : T - 1, eA === b ? (P(v, !0), v.strm.avail_out === 0 ? lA : rA) : v.last_lit && (P(v, !1), v.strm.avail_out === 0) ? L : Z;
        }
        function J(v, eA, D, l, c) {
          this.good_length = v, this.max_lazy = eA, this.nice_length = D, this.max_chain = l, this.func = c;
        }
        function z() {
          this.strm = null, this.status = 0, this.pending_buf = null, this.pending_buf_size = 0, this.pending_out = 0, this.pending = 0, this.wrap = 0, this.gzhead = null, this.gzindex = 0, this.method = _, this.last_flush = -1, this.w_size = 0, this.w_bits = 0, this.w_mask = 0, this.window = null, this.window_size = 0, this.prev = null, this.head = null, this.ins_h = 0, this.hash_size = 0, this.hash_bits = 0, this.hash_mask = 0, this.hash_shift = 0, this.block_start = 0, this.match_length = 0, this.prev_match = 0, this.match_available = 0, this.strstart = 0, this.match_start = 0, this.lookahead = 0, this.prev_length = 0, this.max_chain_length = 0, this.max_lazy_match = 0, this.level = 0, this.strategy = 0, this.good_match = 0, this.nice_match = 0, this.dyn_ltree = new a.Buf16(2 * R), this.dyn_dtree = new a.Buf16(2 * (2 * F + 1)), this.bl_tree = new a.Buf16(2 * (2 * g + 1)), dA(this.dyn_ltree), dA(this.dyn_dtree), dA(this.bl_tree), this.l_desc = null, this.d_desc = null, this.bl_desc = null, this.bl_count = new a.Buf16(V + 1), this.heap = new a.Buf16(2 * O + 1), dA(this.heap), this.heap_len = 0, this.heap_max = 0, this.depth = new a.Buf16(2 * O + 1), dA(this.depth), this.l_buf = 0, this.lit_bufsize = 0, this.last_lit = 0, this.d_buf = 0, this.opt_len = 0, this.static_len = 0, this.matches = 0, this.insert = 0, this.bi_buf = 0, this.bi_valid = 0;
        }
        function pA(v) {
          var eA;
          return v && v.state ? (v.total_in = v.total_out = 0, v.data_type = x, (eA = v.state).pending = 0, eA.pending_out = 0, eA.wrap < 0 && (eA.wrap = -eA.wrap), eA.status = eA.wrap ? k : q, v.adler = eA.wrap === 2 ? 0 : 1, eA.last_flush = B, o._tr_init(eA), m) : vA(v, w);
        }
        function M(v) {
          var eA = pA(v);
          return eA === m && (function(D) {
            D.window_size = 2 * D.w_size, dA(D.head), D.max_lazy_match = f[D.level].max_lazy, D.good_match = f[D.level].good_length, D.nice_match = f[D.level].nice_length, D.max_chain_length = f[D.level].max_chain, D.strstart = 0, D.block_start = 0, D.lookahead = 0, D.insert = 0, D.match_length = D.prev_length = T - 1, D.match_available = 0, D.ins_h = 0;
          })(v.state), eA;
        }
        function G(v, eA, D, l, c, E) {
          if (!v) return w;
          var j = 1;
          if (eA === y && (eA = 6), l < 0 ? (j = 0, l = -l) : 15 < l && (j = 2, l -= 16), c < 1 || N < c || D !== _ || l < 8 || 15 < l || eA < 0 || 9 < eA || E < 0 || I < E) return vA(v, w);
          l === 8 && (l = 9);
          var AA = new z();
          return (v.state = AA).strm = v, AA.wrap = j, AA.gzhead = null, AA.w_bits = l, AA.w_size = 1 << AA.w_bits, AA.w_mask = AA.w_size - 1, AA.hash_bits = c + 7, AA.hash_size = 1 << AA.hash_bits, AA.hash_mask = AA.hash_size - 1, AA.hash_shift = ~~((AA.hash_bits + T - 1) / T), AA.window = new a.Buf8(2 * AA.w_size), AA.head = new a.Buf16(AA.hash_size), AA.prev = new a.Buf16(AA.w_size), AA.lit_bufsize = 1 << c + 6, AA.pending_buf_size = 4 * AA.lit_bufsize, AA.pending_buf = new a.Buf8(AA.pending_buf_size), AA.d_buf = 1 * AA.lit_bufsize, AA.l_buf = 3 * AA.lit_bufsize, AA.level = eA, AA.strategy = E, AA.method = D, M(v);
        }
        f = [
          new J(0, 0, 0, 0, function(v, eA) {
            var D = 65535;
            for (D > v.pending_buf_size - 5 && (D = v.pending_buf_size - 5); ; ) {
              if (v.lookahead <= 1) {
                if (_A(v), v.lookahead === 0 && eA === B) return L;
                if (v.lookahead === 0) break;
              }
              v.strstart += v.lookahead, v.lookahead = 0;
              var l = v.block_start + D;
              if ((v.strstart === 0 || v.strstart >= l) && (v.lookahead = v.strstart - l, v.strstart = l, P(v, !1), v.strm.avail_out === 0) || v.strstart - v.block_start >= v.w_size - uA && (P(v, !1), v.strm.avail_out === 0)) return L;
            }
            return v.insert = 0, eA === b ? (P(v, !0), v.strm.avail_out === 0 ? lA : rA) : (v.strstart > v.block_start && (P(v, !1), v.strm.avail_out), L);
          }),
          new J(4, 4, 8, 4, H),
          new J(4, 5, 16, 8, H),
          new J(4, 6, 32, 32, H),
          new J(4, 4, 16, 16, C),
          new J(8, 16, 32, 32, C),
          new J(8, 16, 128, 128, C),
          new J(8, 32, 128, 256, C),
          new J(32, 128, 258, 1024, C),
          new J(32, 258, 258, 4096, C)
        ], h.deflateInit = function(v, eA) {
          return G(v, eA, _, 15, 8, 0);
        }, h.deflateInit2 = G, h.deflateReset = M, h.deflateResetKeep = pA, h.deflateSetHeader = function(v, eA) {
          return v && v.state ? v.state.wrap !== 2 ? w : (v.state.gzhead = eA, m) : w;
        }, h.deflate = function(v, eA) {
          var D, l, c, E;
          if (!v || !v.state || 5 < eA || eA < 0) return v ? vA(v, w) : w;
          if (l = v.state, !v.output || !v.input && v.avail_in !== 0 || l.status === 666 && eA !== b) return vA(v, v.avail_out === 0 ? -5 : w);
          if (l.strm = v, D = l.last_flush, l.last_flush = eA, l.status === k) if (l.wrap === 2) v.adler = 0, iA(l, 31), iA(l, 139), iA(l, 8), l.gzhead ? (iA(l, (l.gzhead.text ? 1 : 0) + (l.gzhead.hcrc ? 2 : 0) + (l.gzhead.extra ? 4 : 0) + (l.gzhead.name ? 8 : 0) + (l.gzhead.comment ? 16 : 0)), iA(l, 255 & l.gzhead.time), iA(l, l.gzhead.time >> 8 & 255), iA(l, l.gzhead.time >> 16 & 255), iA(l, l.gzhead.time >> 24 & 255), iA(l, l.level === 9 ? 2 : 2 <= l.strategy || l.level < 2 ? 4 : 0), iA(l, 255 & l.gzhead.os), l.gzhead.extra && l.gzhead.extra.length && (iA(l, 255 & l.gzhead.extra.length), iA(l, l.gzhead.extra.length >> 8 & 255)), l.gzhead.hcrc && (v.adler = U(v.adler, l.pending_buf, l.pending, 0)), l.gzindex = 0, l.status = 69) : (iA(l, 0), iA(l, 0), iA(l, 0), iA(l, 0), iA(l, 0), iA(l, l.level === 9 ? 2 : 2 <= l.strategy || l.level < 2 ? 4 : 0), iA(l, 3), l.status = q);
          else {
            var j = _ + (l.w_bits - 8 << 4) << 8;
            j |= (2 <= l.strategy || l.level < 2 ? 0 : l.level < 6 ? 1 : l.level === 6 ? 2 : 3) << 6, l.strstart !== 0 && (j |= 32), j += 31 - j % 31, l.status = q, aA(l, j), l.strstart !== 0 && (aA(l, v.adler >>> 16), aA(l, 65535 & v.adler)), v.adler = 1;
          }
          if (l.status === 69) if (l.gzhead.extra) {
            for (c = l.pending; l.gzindex < (65535 & l.gzhead.extra.length) && (l.pending !== l.pending_buf_size || (l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), tA(v), c = l.pending, l.pending !== l.pending_buf_size)); ) iA(l, 255 & l.gzhead.extra[l.gzindex]), l.gzindex++;
            l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), l.gzindex === l.gzhead.extra.length && (l.gzindex = 0, l.status = 73);
          } else l.status = 73;
          if (l.status === 73) if (l.gzhead.name) {
            c = l.pending;
            do {
              if (l.pending === l.pending_buf_size && (l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), tA(v), c = l.pending, l.pending === l.pending_buf_size)) {
                E = 1;
                break;
              }
              E = l.gzindex < l.gzhead.name.length ? 255 & l.gzhead.name.charCodeAt(l.gzindex++) : 0, iA(l, E);
            } while (E !== 0);
            l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), E === 0 && (l.gzindex = 0, l.status = 91);
          } else l.status = 91;
          if (l.status === 91) if (l.gzhead.comment) {
            c = l.pending;
            do {
              if (l.pending === l.pending_buf_size && (l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), tA(v), c = l.pending, l.pending === l.pending_buf_size)) {
                E = 1;
                break;
              }
              E = l.gzindex < l.gzhead.comment.length ? 255 & l.gzhead.comment.charCodeAt(l.gzindex++) : 0, iA(l, E);
            } while (E !== 0);
            l.gzhead.hcrc && l.pending > c && (v.adler = U(v.adler, l.pending_buf, l.pending - c, c)), E === 0 && (l.status = 103);
          } else l.status = 103;
          if (l.status === 103 && (l.gzhead.hcrc ? (l.pending + 2 > l.pending_buf_size && tA(v), l.pending + 2 <= l.pending_buf_size && (iA(l, 255 & v.adler), iA(l, v.adler >> 8 & 255), v.adler = 0, l.status = q)) : l.status = q), l.pending !== 0) {
            if (tA(v), v.avail_out === 0) return l.last_flush = -1, m;
          } else if (v.avail_in === 0 && sA(eA) <= sA(D) && eA !== b) return vA(v, -5);
          if (l.status === 666 && v.avail_in !== 0) return vA(v, -5);
          if (v.avail_in !== 0 || l.lookahead !== 0 || eA !== B && l.status !== 666) {
            var AA = l.strategy === 2 ? (function(Y, gA) {
              for (var yA; ; ) {
                if (Y.lookahead === 0 && (_A(Y), Y.lookahead === 0)) {
                  if (gA === B) return L;
                  break;
                }
                if (Y.match_length = 0, yA = o._tr_tally(Y, 0, Y.window[Y.strstart]), Y.lookahead--, Y.strstart++, yA && (P(Y, !1), Y.strm.avail_out === 0)) return L;
              }
              return Y.insert = 0, gA === b ? (P(Y, !0), Y.strm.avail_out === 0 ? lA : rA) : Y.last_lit && (P(Y, !1), Y.strm.avail_out === 0) ? L : Z;
            })(l, eA) : l.strategy === 3 ? (function(Y, gA) {
              for (var yA, BA, QA, xA, RA = Y.window; ; ) {
                if (Y.lookahead <= $) {
                  if (_A(Y), Y.lookahead <= $ && gA === B) return L;
                  if (Y.lookahead === 0) break;
                }
                if (Y.match_length = 0, Y.lookahead >= T && 0 < Y.strstart && (BA = RA[QA = Y.strstart - 1]) === RA[++QA] && BA === RA[++QA] && BA === RA[++QA]) {
                  xA = Y.strstart + $;
                  do
                    ;
                  while (BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && BA === RA[++QA] && QA < xA);
                  Y.match_length = $ - (xA - QA), Y.match_length > Y.lookahead && (Y.match_length = Y.lookahead);
                }
                if (Y.match_length >= T ? (yA = o._tr_tally(Y, 1, Y.match_length - T), Y.lookahead -= Y.match_length, Y.strstart += Y.match_length, Y.match_length = 0) : (yA = o._tr_tally(Y, 0, Y.window[Y.strstart]), Y.lookahead--, Y.strstart++), yA && (P(Y, !1), Y.strm.avail_out === 0)) return L;
              }
              return Y.insert = 0, gA === b ? (P(Y, !0), Y.strm.avail_out === 0 ? lA : rA) : Y.last_lit && (P(Y, !1), Y.strm.avail_out === 0) ? L : Z;
            })(l, eA) : f[l.level].func(l, eA);
            if (AA !== lA && AA !== rA || (l.status = 666), AA === L || AA === lA) return v.avail_out === 0 && (l.last_flush = -1), m;
            if (AA === Z && (eA === 1 ? o._tr_align(l) : eA !== 5 && (o._tr_stored_block(l, 0, 0, !1), eA === 3 && (dA(l.head), l.lookahead === 0 && (l.strstart = 0, l.block_start = 0, l.insert = 0))), tA(v), v.avail_out === 0)) return l.last_flush = -1, m;
          }
          return eA !== b ? m : l.wrap <= 0 ? 1 : (l.wrap === 2 ? (iA(l, 255 & v.adler), iA(l, v.adler >> 8 & 255), iA(l, v.adler >> 16 & 255), iA(l, v.adler >> 24 & 255), iA(l, 255 & v.total_in), iA(l, v.total_in >> 8 & 255), iA(l, v.total_in >> 16 & 255), iA(l, v.total_in >> 24 & 255)) : (aA(l, v.adler >>> 16), aA(l, 65535 & v.adler)), tA(v), 0 < l.wrap && (l.wrap = -l.wrap), l.pending !== 0 ? m : 1);
        }, h.deflateEnd = function(v) {
          var eA;
          return v && v.state ? (eA = v.state.status) !== k && eA !== 69 && eA !== 73 && eA !== 91 && eA !== 103 && eA !== q && eA !== 666 ? vA(v, w) : (v.state = null, eA === q ? vA(v, -3) : m) : w;
        }, h.deflateSetDictionary = function(v, eA) {
          var D, l, c, E, j, AA, Y, gA, yA = eA.length;
          if (!v || !v.state || (E = (D = v.state).wrap) === 2 || E === 1 && D.status !== k || D.lookahead) return w;
          for (E === 1 && (v.adler = d(v.adler, eA, yA, 0)), D.wrap = 0, yA >= D.w_size && (E === 0 && (dA(D.head), D.strstart = 0, D.block_start = 0, D.insert = 0), gA = new a.Buf8(D.w_size), a.arraySet(gA, eA, yA - D.w_size, D.w_size, 0), eA = gA, yA = D.w_size), j = v.avail_in, AA = v.next_in, Y = v.input, v.avail_in = yA, v.next_in = 0, v.input = eA, _A(D); D.lookahead >= T; ) {
            for (l = D.strstart, c = D.lookahead - (T - 1); D.ins_h = (D.ins_h << D.hash_shift ^ D.window[l + T - 1]) & D.hash_mask, D.prev[l & D.w_mask] = D.head[D.ins_h], D.head[D.ins_h] = l, l++, --c; ) ;
            D.strstart = l, D.lookahead = T - 1, _A(D);
          }
          return D.strstart += D.lookahead, D.block_start = D.strstart, D.insert = D.lookahead, D.lookahead = 0, D.match_length = D.prev_length = T - 1, D.match_available = 0, v.next_in = AA, v.input = Y, v.avail_in = j, D.wrap = E, m;
        }, h.deflateInfo = "pako deflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./messages": 51,
        "./trees": 52
      }],
      47: [function(r, u, h) {
        "use strict";
        u.exports = function() {
          this.text = 0, this.time = 0, this.xflags = 0, this.os = 0, this.extra = null, this.extra_len = 0, this.name = "", this.comment = "", this.hcrc = 0, this.done = !1;
        };
      }, {}],
      48: [function(r, u, h) {
        "use strict";
        u.exports = function(f, a) {
          var o = f.state, d = f.next_in, U, Q, B, b, m, w, y, I, x, _, N, O, F, g, R, V, T, $, uA, k, q, L = f.input, Z;
          U = d + (f.avail_in - 5), Q = f.next_out, Z = f.output, B = Q - (a - f.avail_out), b = Q + (f.avail_out - 257), m = o.dmax, w = o.wsize, y = o.whave, I = o.wnext, x = o.window, _ = o.hold, N = o.bits, O = o.lencode, F = o.distcode, g = (1 << o.lenbits) - 1, R = (1 << o.distbits) - 1;
          A: do {
            N < 15 && (_ += L[d++] << N, N += 8, _ += L[d++] << N, N += 8), V = O[_ & g];
            e: for (; ; ) {
              if (_ >>>= T = V >>> 24, N -= T, (T = V >>> 16 & 255) === 0) Z[Q++] = 65535 & V;
              else {
                if (!(16 & T)) {
                  if ((64 & T) == 0) {
                    V = O[(65535 & V) + (_ & (1 << T) - 1)];
                    continue e;
                  }
                  if (32 & T) {
                    o.mode = 12;
                    break A;
                  }
                  f.msg = "invalid literal/length code", o.mode = 30;
                  break A;
                }
                $ = 65535 & V, (T &= 15) && (N < T && (_ += L[d++] << N, N += 8), $ += _ & (1 << T) - 1, _ >>>= T, N -= T), N < 15 && (_ += L[d++] << N, N += 8, _ += L[d++] << N, N += 8), V = F[_ & R];
                t: for (; ; ) {
                  if (_ >>>= T = V >>> 24, N -= T, !(16 & (T = V >>> 16 & 255))) {
                    if ((64 & T) == 0) {
                      V = F[(65535 & V) + (_ & (1 << T) - 1)];
                      continue t;
                    }
                    f.msg = "invalid distance code", o.mode = 30;
                    break A;
                  }
                  if (uA = 65535 & V, N < (T &= 15) && (_ += L[d++] << N, (N += 8) < T && (_ += L[d++] << N, N += 8)), m < (uA += _ & (1 << T) - 1)) {
                    f.msg = "invalid distance too far back", o.mode = 30;
                    break A;
                  }
                  if (_ >>>= T, N -= T, (T = Q - B) < uA) {
                    if (y < (T = uA - T) && o.sane) {
                      f.msg = "invalid distance too far back", o.mode = 30;
                      break A;
                    }
                    if (q = x, (k = 0) === I) {
                      if (k += w - T, T < $) {
                        for ($ -= T; Z[Q++] = x[k++], --T; ) ;
                        k = Q - uA, q = Z;
                      }
                    } else if (I < T) {
                      if (k += w + I - T, (T -= I) < $) {
                        for ($ -= T; Z[Q++] = x[k++], --T; ) ;
                        if (k = 0, I < $) {
                          for ($ -= T = I; Z[Q++] = x[k++], --T; ) ;
                          k = Q - uA, q = Z;
                        }
                      }
                    } else if (k += I - T, T < $) {
                      for ($ -= T; Z[Q++] = x[k++], --T; ) ;
                      k = Q - uA, q = Z;
                    }
                    for (; 2 < $; ) Z[Q++] = q[k++], Z[Q++] = q[k++], Z[Q++] = q[k++], $ -= 3;
                    $ && (Z[Q++] = q[k++], 1 < $ && (Z[Q++] = q[k++]));
                  } else {
                    for (k = Q - uA; Z[Q++] = Z[k++], Z[Q++] = Z[k++], Z[Q++] = Z[k++], 2 < ($ -= 3); ) ;
                    $ && (Z[Q++] = Z[k++], 1 < $ && (Z[Q++] = Z[k++]));
                  }
                  break;
                }
              }
              break;
            }
          } while (d < U && Q < b);
          d -= $ = N >> 3, _ &= (1 << (N -= $ << 3)) - 1, f.next_in = d, f.next_out = Q, f.avail_in = d < U ? U - d + 5 : 5 - (d - U), f.avail_out = Q < b ? b - Q + 257 : 257 - (Q - b), o.hold = _, o.bits = N;
        };
      }, {}],
      49: [function(r, u, h) {
        "use strict";
        var f = r("../utils/common"), a = r("./adler32"), o = r("./crc32"), d = r("./inffast"), U = r("./inftrees"), Q = 1, B = 2, b = 0, m = -2, w = 1, y = 852, I = 592;
        function x(k) {
          return (k >>> 24 & 255) + (k >>> 8 & 65280) + ((65280 & k) << 8) + ((255 & k) << 24);
        }
        function _() {
          this.mode = 0, this.last = !1, this.wrap = 0, this.havedict = !1, this.flags = 0, this.dmax = 0, this.check = 0, this.total = 0, this.head = null, this.wbits = 0, this.wsize = 0, this.whave = 0, this.wnext = 0, this.window = null, this.hold = 0, this.bits = 0, this.length = 0, this.offset = 0, this.extra = 0, this.lencode = null, this.distcode = null, this.lenbits = 0, this.distbits = 0, this.ncode = 0, this.nlen = 0, this.ndist = 0, this.have = 0, this.next = null, this.lens = new f.Buf16(320), this.work = new f.Buf16(288), this.lendyn = null, this.distdyn = null, this.sane = 0, this.back = 0, this.was = 0;
        }
        function N(k) {
          var q;
          return k && k.state ? (q = k.state, k.total_in = k.total_out = q.total = 0, k.msg = "", q.wrap && (k.adler = 1 & q.wrap), q.mode = w, q.last = 0, q.havedict = 0, q.dmax = 32768, q.head = null, q.hold = 0, q.bits = 0, q.lencode = q.lendyn = new f.Buf32(y), q.distcode = q.distdyn = new f.Buf32(I), q.sane = 1, q.back = -1, b) : m;
        }
        function O(k) {
          var q;
          return k && k.state ? ((q = k.state).wsize = 0, q.whave = 0, q.wnext = 0, N(k)) : m;
        }
        function F(k, q) {
          var L, Z;
          return k && k.state ? (Z = k.state, q < 0 ? (L = 0, q = -q) : (L = 1 + (q >> 4), q < 48 && (q &= 15)), q && (q < 8 || 15 < q) ? m : (Z.window !== null && Z.wbits !== q && (Z.window = null), Z.wrap = L, Z.wbits = q, O(k))) : m;
        }
        function g(k, q) {
          var L, Z;
          return k ? (Z = new _(), (k.state = Z).window = null, (L = F(k, q)) !== b && (k.state = null), L) : m;
        }
        var R, V, T = !0;
        function $(k) {
          if (T) {
            var q;
            for (R = new f.Buf32(512), V = new f.Buf32(32), q = 0; q < 144; ) k.lens[q++] = 8;
            for (; q < 256; ) k.lens[q++] = 9;
            for (; q < 280; ) k.lens[q++] = 7;
            for (; q < 288; ) k.lens[q++] = 8;
            for (U(Q, k.lens, 0, 288, R, 0, k.work, { bits: 9 }), q = 0; q < 32; ) k.lens[q++] = 5;
            U(B, k.lens, 0, 32, V, 0, k.work, { bits: 5 }), T = !1;
          }
          k.lencode = R, k.lenbits = 9, k.distcode = V, k.distbits = 5;
        }
        function uA(k, q, L, Z) {
          var lA, rA = k.state;
          return rA.window === null && (rA.wsize = 1 << rA.wbits, rA.wnext = 0, rA.whave = 0, rA.window = new f.Buf8(rA.wsize)), Z >= rA.wsize ? (f.arraySet(rA.window, q, L - rA.wsize, rA.wsize, 0), rA.wnext = 0, rA.whave = rA.wsize) : (Z < (lA = rA.wsize - rA.wnext) && (lA = Z), f.arraySet(rA.window, q, L - Z, lA, rA.wnext), (Z -= lA) ? (f.arraySet(rA.window, q, L - Z, Z, 0), rA.wnext = Z, rA.whave = rA.wsize) : (rA.wnext += lA, rA.wnext === rA.wsize && (rA.wnext = 0), rA.whave < rA.wsize && (rA.whave += lA))), 0;
        }
        h.inflateReset = O, h.inflateReset2 = F, h.inflateResetKeep = N, h.inflateInit = function(k) {
          return g(k, 15);
        }, h.inflateInit2 = g, h.inflate = function(k, q) {
          var L, Z, lA, rA, vA, sA, dA, tA, P, iA, aA, fA, _A, H, C, J, z, pA, M, G, v, eA, D, l, c = 0, E = new f.Buf8(4), j = [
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
          if (!k || !k.state || !k.output || !k.input && k.avail_in !== 0) return m;
          (L = k.state).mode === 12 && (L.mode = 13), vA = k.next_out, lA = k.output, dA = k.avail_out, rA = k.next_in, Z = k.input, sA = k.avail_in, tA = L.hold, P = L.bits, iA = sA, aA = dA, eA = b;
          A: for (; ; ) switch (L.mode) {
            case w:
              if (L.wrap === 0) {
                L.mode = 13;
                break;
              }
              for (; P < 16; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if (2 & L.wrap && tA === 35615) {
                E[L.check = 0] = 255 & tA, E[1] = tA >>> 8 & 255, L.check = o(L.check, E, 2, 0), P = tA = 0, L.mode = 2;
                break;
              }
              if (L.flags = 0, L.head && (L.head.done = !1), !(1 & L.wrap) || (((255 & tA) << 8) + (tA >> 8)) % 31) {
                k.msg = "incorrect header check", L.mode = 30;
                break;
              }
              if ((15 & tA) != 8) {
                k.msg = "unknown compression method", L.mode = 30;
                break;
              }
              if (P -= 4, v = 8 + (15 & (tA >>>= 4)), L.wbits === 0) L.wbits = v;
              else if (v > L.wbits) {
                k.msg = "invalid window size", L.mode = 30;
                break;
              }
              L.dmax = 1 << v, k.adler = L.check = 1, L.mode = 512 & tA ? 10 : 12, P = tA = 0;
              break;
            case 2:
              for (; P < 16; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if (L.flags = tA, (255 & L.flags) != 8) {
                k.msg = "unknown compression method", L.mode = 30;
                break;
              }
              if (57344 & L.flags) {
                k.msg = "unknown header flags set", L.mode = 30;
                break;
              }
              L.head && (L.head.text = tA >> 8 & 1), 512 & L.flags && (E[0] = 255 & tA, E[1] = tA >>> 8 & 255, L.check = o(L.check, E, 2, 0)), P = tA = 0, L.mode = 3;
            case 3:
              for (; P < 32; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              L.head && (L.head.time = tA), 512 & L.flags && (E[0] = 255 & tA, E[1] = tA >>> 8 & 255, E[2] = tA >>> 16 & 255, E[3] = tA >>> 24 & 255, L.check = o(L.check, E, 4, 0)), P = tA = 0, L.mode = 4;
            case 4:
              for (; P < 16; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              L.head && (L.head.xflags = 255 & tA, L.head.os = tA >> 8), 512 & L.flags && (E[0] = 255 & tA, E[1] = tA >>> 8 & 255, L.check = o(L.check, E, 2, 0)), P = tA = 0, L.mode = 5;
            case 5:
              if (1024 & L.flags) {
                for (; P < 16; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                L.length = tA, L.head && (L.head.extra_len = tA), 512 & L.flags && (E[0] = 255 & tA, E[1] = tA >>> 8 & 255, L.check = o(L.check, E, 2, 0)), P = tA = 0;
              } else L.head && (L.head.extra = null);
              L.mode = 6;
            case 6:
              if (1024 & L.flags && (sA < (fA = L.length) && (fA = sA), fA && (L.head && (v = L.head.extra_len - L.length, L.head.extra || (L.head.extra = new Array(L.head.extra_len)), f.arraySet(L.head.extra, Z, rA, fA, v)), 512 & L.flags && (L.check = o(L.check, Z, fA, rA)), sA -= fA, rA += fA, L.length -= fA), L.length)) break A;
              L.length = 0, L.mode = 7;
            case 7:
              if (2048 & L.flags) {
                if (sA === 0) break A;
                for (fA = 0; v = Z[rA + fA++], L.head && v && L.length < 65536 && (L.head.name += String.fromCharCode(v)), v && fA < sA; ) ;
                if (512 & L.flags && (L.check = o(L.check, Z, fA, rA)), sA -= fA, rA += fA, v) break A;
              } else L.head && (L.head.name = null);
              L.length = 0, L.mode = 8;
            case 8:
              if (4096 & L.flags) {
                if (sA === 0) break A;
                for (fA = 0; v = Z[rA + fA++], L.head && v && L.length < 65536 && (L.head.comment += String.fromCharCode(v)), v && fA < sA; ) ;
                if (512 & L.flags && (L.check = o(L.check, Z, fA, rA)), sA -= fA, rA += fA, v) break A;
              } else L.head && (L.head.comment = null);
              L.mode = 9;
            case 9:
              if (512 & L.flags) {
                for (; P < 16; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                if (tA !== (65535 & L.check)) {
                  k.msg = "header crc mismatch", L.mode = 30;
                  break;
                }
                P = tA = 0;
              }
              L.head && (L.head.hcrc = L.flags >> 9 & 1, L.head.done = !0), k.adler = L.check = 0, L.mode = 12;
              break;
            case 10:
              for (; P < 32; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              k.adler = L.check = x(tA), P = tA = 0, L.mode = 11;
            case 11:
              if (L.havedict === 0) return k.next_out = vA, k.avail_out = dA, k.next_in = rA, k.avail_in = sA, L.hold = tA, L.bits = P, 2;
              k.adler = L.check = 1, L.mode = 12;
            case 12:
              if (q === 5 || q === 6) break A;
            case 13:
              if (L.last) {
                tA >>>= 7 & P, P -= 7 & P, L.mode = 27;
                break;
              }
              for (; P < 3; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              switch (L.last = 1 & tA, P -= 1, 3 & (tA >>>= 1)) {
                case 0:
                  L.mode = 14;
                  break;
                case 1:
                  if ($(L), L.mode = 20, q !== 6) break;
                  tA >>>= 2, P -= 2;
                  break A;
                case 2:
                  L.mode = 17;
                  break;
                case 3:
                  k.msg = "invalid block type", L.mode = 30;
              }
              tA >>>= 2, P -= 2;
              break;
            case 14:
              for (tA >>>= 7 & P, P -= 7 & P; P < 32; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if ((65535 & tA) != (tA >>> 16 ^ 65535)) {
                k.msg = "invalid stored block lengths", L.mode = 30;
                break;
              }
              if (L.length = 65535 & tA, P = tA = 0, L.mode = 15, q === 6) break A;
            case 15:
              L.mode = 16;
            case 16:
              if (fA = L.length) {
                if (sA < fA && (fA = sA), dA < fA && (fA = dA), fA === 0) break A;
                f.arraySet(lA, Z, rA, fA, vA), sA -= fA, rA += fA, dA -= fA, vA += fA, L.length -= fA;
                break;
              }
              L.mode = 12;
              break;
            case 17:
              for (; P < 14; ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if (L.nlen = 257 + (31 & tA), tA >>>= 5, P -= 5, L.ndist = 1 + (31 & tA), tA >>>= 5, P -= 5, L.ncode = 4 + (15 & tA), tA >>>= 4, P -= 4, 286 < L.nlen || 30 < L.ndist) {
                k.msg = "too many length or distance symbols", L.mode = 30;
                break;
              }
              L.have = 0, L.mode = 18;
            case 18:
              for (; L.have < L.ncode; ) {
                for (; P < 3; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                L.lens[j[L.have++]] = 7 & tA, tA >>>= 3, P -= 3;
              }
              for (; L.have < 19; ) L.lens[j[L.have++]] = 0;
              if (L.lencode = L.lendyn, L.lenbits = 7, D = { bits: L.lenbits }, eA = U(0, L.lens, 0, 19, L.lencode, 0, L.work, D), L.lenbits = D.bits, eA) {
                k.msg = "invalid code lengths set", L.mode = 30;
                break;
              }
              L.have = 0, L.mode = 19;
            case 19:
              for (; L.have < L.nlen + L.ndist; ) {
                for (; J = (c = L.lencode[tA & (1 << L.lenbits) - 1]) >>> 16 & 255, z = 65535 & c, !((C = c >>> 24) <= P); ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                if (z < 16) tA >>>= C, P -= C, L.lens[L.have++] = z;
                else {
                  if (z === 16) {
                    for (l = C + 2; P < l; ) {
                      if (sA === 0) break A;
                      sA--, tA += Z[rA++] << P, P += 8;
                    }
                    if (tA >>>= C, P -= C, L.have === 0) {
                      k.msg = "invalid bit length repeat", L.mode = 30;
                      break;
                    }
                    v = L.lens[L.have - 1], fA = 3 + (3 & tA), tA >>>= 2, P -= 2;
                  } else if (z === 17) {
                    for (l = C + 3; P < l; ) {
                      if (sA === 0) break A;
                      sA--, tA += Z[rA++] << P, P += 8;
                    }
                    P -= C, v = 0, fA = 3 + (7 & (tA >>>= C)), tA >>>= 3, P -= 3;
                  } else {
                    for (l = C + 7; P < l; ) {
                      if (sA === 0) break A;
                      sA--, tA += Z[rA++] << P, P += 8;
                    }
                    P -= C, v = 0, fA = 11 + (127 & (tA >>>= C)), tA >>>= 7, P -= 7;
                  }
                  if (L.have + fA > L.nlen + L.ndist) {
                    k.msg = "invalid bit length repeat", L.mode = 30;
                    break;
                  }
                  for (; fA--; ) L.lens[L.have++] = v;
                }
              }
              if (L.mode === 30) break;
              if (L.lens[256] === 0) {
                k.msg = "invalid code -- missing end-of-block", L.mode = 30;
                break;
              }
              if (L.lenbits = 9, D = { bits: L.lenbits }, eA = U(Q, L.lens, 0, L.nlen, L.lencode, 0, L.work, D), L.lenbits = D.bits, eA) {
                k.msg = "invalid literal/lengths set", L.mode = 30;
                break;
              }
              if (L.distbits = 6, L.distcode = L.distdyn, D = { bits: L.distbits }, eA = U(B, L.lens, L.nlen, L.ndist, L.distcode, 0, L.work, D), L.distbits = D.bits, eA) {
                k.msg = "invalid distances set", L.mode = 30;
                break;
              }
              if (L.mode = 20, q === 6) break A;
            case 20:
              L.mode = 21;
            case 21:
              if (6 <= sA && 258 <= dA) {
                k.next_out = vA, k.avail_out = dA, k.next_in = rA, k.avail_in = sA, L.hold = tA, L.bits = P, d(k, aA), vA = k.next_out, lA = k.output, dA = k.avail_out, rA = k.next_in, Z = k.input, sA = k.avail_in, tA = L.hold, P = L.bits, L.mode === 12 && (L.back = -1);
                break;
              }
              for (L.back = 0; J = (c = L.lencode[tA & (1 << L.lenbits) - 1]) >>> 16 & 255, z = 65535 & c, !((C = c >>> 24) <= P); ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if (J && (240 & J) == 0) {
                for (pA = C, M = J, G = z; J = (c = L.lencode[G + ((tA & (1 << pA + M) - 1) >> pA)]) >>> 16 & 255, z = 65535 & c, !(pA + (C = c >>> 24) <= P); ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                tA >>>= pA, P -= pA, L.back += pA;
              }
              if (tA >>>= C, P -= C, L.back += C, L.length = z, J === 0) {
                L.mode = 26;
                break;
              }
              if (32 & J) {
                L.back = -1, L.mode = 12;
                break;
              }
              if (64 & J) {
                k.msg = "invalid literal/length code", L.mode = 30;
                break;
              }
              L.extra = 15 & J, L.mode = 22;
            case 22:
              if (L.extra) {
                for (l = L.extra; P < l; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                L.length += tA & (1 << L.extra) - 1, tA >>>= L.extra, P -= L.extra, L.back += L.extra;
              }
              L.was = L.length, L.mode = 23;
            case 23:
              for (; J = (c = L.distcode[tA & (1 << L.distbits) - 1]) >>> 16 & 255, z = 65535 & c, !((C = c >>> 24) <= P); ) {
                if (sA === 0) break A;
                sA--, tA += Z[rA++] << P, P += 8;
              }
              if ((240 & J) == 0) {
                for (pA = C, M = J, G = z; J = (c = L.distcode[G + ((tA & (1 << pA + M) - 1) >> pA)]) >>> 16 & 255, z = 65535 & c, !(pA + (C = c >>> 24) <= P); ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                tA >>>= pA, P -= pA, L.back += pA;
              }
              if (tA >>>= C, P -= C, L.back += C, 64 & J) {
                k.msg = "invalid distance code", L.mode = 30;
                break;
              }
              L.offset = z, L.extra = 15 & J, L.mode = 24;
            case 24:
              if (L.extra) {
                for (l = L.extra; P < l; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                L.offset += tA & (1 << L.extra) - 1, tA >>>= L.extra, P -= L.extra, L.back += L.extra;
              }
              if (L.offset > L.dmax) {
                k.msg = "invalid distance too far back", L.mode = 30;
                break;
              }
              L.mode = 25;
            case 25:
              if (dA === 0) break A;
              if (fA = aA - dA, L.offset > fA) {
                if ((fA = L.offset - fA) > L.whave && L.sane) {
                  k.msg = "invalid distance too far back", L.mode = 30;
                  break;
                }
                _A = fA > L.wnext ? (fA -= L.wnext, L.wsize - fA) : L.wnext - fA, fA > L.length && (fA = L.length), H = L.window;
              } else H = lA, _A = vA - L.offset, fA = L.length;
              for (dA < fA && (fA = dA), dA -= fA, L.length -= fA; lA[vA++] = H[_A++], --fA; ) ;
              L.length === 0 && (L.mode = 21);
              break;
            case 26:
              if (dA === 0) break A;
              lA[vA++] = L.length, dA--, L.mode = 21;
              break;
            case 27:
              if (L.wrap) {
                for (; P < 32; ) {
                  if (sA === 0) break A;
                  sA--, tA |= Z[rA++] << P, P += 8;
                }
                if (aA -= dA, k.total_out += aA, L.total += aA, aA && (k.adler = L.check = L.flags ? o(L.check, lA, aA, vA - aA) : a(L.check, lA, aA, vA - aA)), aA = dA, (L.flags ? tA : x(tA)) !== L.check) {
                  k.msg = "incorrect data check", L.mode = 30;
                  break;
                }
                P = tA = 0;
              }
              L.mode = 28;
            case 28:
              if (L.wrap && L.flags) {
                for (; P < 32; ) {
                  if (sA === 0) break A;
                  sA--, tA += Z[rA++] << P, P += 8;
                }
                if (tA !== (4294967295 & L.total)) {
                  k.msg = "incorrect length check", L.mode = 30;
                  break;
                }
                P = tA = 0;
              }
              L.mode = 29;
            case 29:
              eA = 1;
              break A;
            case 30:
              eA = -3;
              break A;
            case 31:
              return -4;
            default:
              return m;
          }
          return k.next_out = vA, k.avail_out = dA, k.next_in = rA, k.avail_in = sA, L.hold = tA, L.bits = P, (L.wsize || aA !== k.avail_out && L.mode < 30 && (L.mode < 27 || q !== 4)) && uA(k, k.output, k.next_out, aA - k.avail_out) ? (L.mode = 31, -4) : (iA -= k.avail_in, aA -= k.avail_out, k.total_in += iA, k.total_out += aA, L.total += aA, L.wrap && aA && (k.adler = L.check = L.flags ? o(L.check, lA, aA, k.next_out - aA) : a(L.check, lA, aA, k.next_out - aA)), k.data_type = L.bits + (L.last ? 64 : 0) + (L.mode === 12 ? 128 : 0) + (L.mode === 20 || L.mode === 15 ? 256 : 0), (iA == 0 && aA === 0 || q === 4) && eA === b && (eA = -5), eA);
        }, h.inflateEnd = function(k) {
          if (!k || !k.state) return m;
          var q = k.state;
          return q.window && (q.window = null), k.state = null, b;
        }, h.inflateGetHeader = function(k, q) {
          var L;
          return k && k.state ? (2 & (L = k.state).wrap) == 0 ? m : ((L.head = q).done = !1, b) : m;
        }, h.inflateSetDictionary = function(k, q) {
          var L, Z = q.length;
          return k && k.state ? (L = k.state).wrap !== 0 && L.mode !== 11 ? m : L.mode === 11 && a(1, q, Z, 0) !== L.check ? -3 : uA(k, q, Z, Z) ? (L.mode = 31, -4) : (L.havedict = 1, b) : m;
        }, h.inflateInfo = "pako inflate (from Nodeca project)";
      }, {
        "../utils/common": 41,
        "./adler32": 43,
        "./crc32": 45,
        "./inffast": 48,
        "./inftrees": 50
      }],
      50: [function(r, u, h) {
        "use strict";
        var f = r("../utils/common"), a = [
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
        ], d = [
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
        ], U = [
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
        u.exports = function(Q, B, b, m, w, y, I, x) {
          var _, N, O, F, g, R, V, T, $, uA = x.bits, k = 0, q = 0, L = 0, Z = 0, lA = 0, rA = 0, vA = 0, sA = 0, dA = 0, tA = 0, P = null, iA = 0, aA = new f.Buf16(16), fA = new f.Buf16(16), _A = null, H = 0;
          for (k = 0; k <= 15; k++) aA[k] = 0;
          for (q = 0; q < m; q++) aA[B[b + q]]++;
          for (lA = uA, Z = 15; 1 <= Z && aA[Z] === 0; Z--) ;
          if (Z < lA && (lA = Z), Z === 0) return w[y++] = 20971520, w[y++] = 20971520, x.bits = 1, 0;
          for (L = 1; L < Z && aA[L] === 0; L++) ;
          for (lA < L && (lA = L), k = sA = 1; k <= 15; k++) if (sA <<= 1, (sA -= aA[k]) < 0) return -1;
          if (0 < sA && (Q === 0 || Z !== 1)) return -1;
          for (fA[1] = 0, k = 1; k < 15; k++) fA[k + 1] = fA[k] + aA[k];
          for (q = 0; q < m; q++) B[b + q] !== 0 && (I[fA[B[b + q]]++] = q);
          if (R = Q === 0 ? (P = _A = I, 19) : Q === 1 ? (P = a, iA -= 257, _A = o, H -= 257, 256) : (P = d, _A = U, -1), k = L, g = y, vA = q = tA = 0, O = -1, F = (dA = 1 << (rA = lA)) - 1, Q === 1 && 852 < dA || Q === 2 && 592 < dA) return 1;
          for (; ; ) {
            for (V = k - vA, $ = I[q] < R ? (T = 0, I[q]) : I[q] > R ? (T = _A[H + I[q]], P[iA + I[q]]) : (T = 96, 0), _ = 1 << k - vA, L = N = 1 << rA; w[g + (tA >> vA) + (N -= _)] = V << 24 | T << 16 | $ | 0, N !== 0; ) ;
            for (_ = 1 << k - 1; tA & _; ) _ >>= 1;
            if (_ !== 0 ? (tA &= _ - 1, tA += _) : tA = 0, q++, --aA[k] == 0) {
              if (k === Z) break;
              k = B[b + I[q]];
            }
            if (lA < k && (tA & F) !== O) {
              for (vA === 0 && (vA = lA), g += L, sA = 1 << (rA = k - vA); rA + vA < Z && !((sA -= aA[rA + vA]) <= 0); ) rA++, sA <<= 1;
              if (dA += 1 << rA, Q === 1 && 852 < dA || Q === 2 && 592 < dA) return 1;
              w[O = tA & F] = lA << 24 | rA << 16 | g - y | 0;
            }
          }
          return tA !== 0 && (w[g + tA] = k - vA << 24 | 4194304), x.bits = lA, 0;
        };
      }, { "../utils/common": 41 }],
      51: [function(r, u, h) {
        "use strict";
        u.exports = {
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
      52: [function(r, u, h) {
        "use strict";
        var f = r("../utils/common"), a = 0, o = 1;
        function d(c) {
          for (var E = c.length; 0 <= --E; ) c[E] = 0;
        }
        var U = 0, Q = 29, B = 256, b = B + 1 + Q, m = 30, w = 19, y = 2 * b + 1, I = 15, x = 16, _ = 7, N = 256, O = 16, F = 17, g = 18, R = [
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
        ], V = [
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
        ], T = [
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
        ], $ = [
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
        ], uA = new Array(2 * (b + 2));
        d(uA);
        var k = new Array(2 * m);
        d(k);
        var q = new Array(512);
        d(q);
        var L = new Array(256);
        d(L);
        var Z = new Array(Q);
        d(Z);
        var lA, rA, vA, sA = new Array(m);
        function dA(c, E, j, AA, Y) {
          this.static_tree = c, this.extra_bits = E, this.extra_base = j, this.elems = AA, this.max_length = Y, this.has_stree = c && c.length;
        }
        function tA(c, E) {
          this.dyn_tree = c, this.max_code = 0, this.stat_desc = E;
        }
        function P(c) {
          return c < 256 ? q[c] : q[256 + (c >>> 7)];
        }
        function iA(c, E) {
          c.pending_buf[c.pending++] = 255 & E, c.pending_buf[c.pending++] = E >>> 8 & 255;
        }
        function aA(c, E, j) {
          c.bi_valid > x - j ? (c.bi_buf |= E << c.bi_valid & 65535, iA(c, c.bi_buf), c.bi_buf = E >> x - c.bi_valid, c.bi_valid += j - x) : (c.bi_buf |= E << c.bi_valid & 65535, c.bi_valid += j);
        }
        function fA(c, E, j) {
          aA(c, j[2 * E], j[2 * E + 1]);
        }
        function _A(c, E) {
          for (var j = 0; j |= 1 & c, c >>>= 1, j <<= 1, 0 < --E; ) ;
          return j >>> 1;
        }
        function H(c, E, j) {
          var AA, Y, gA = new Array(I + 1), yA = 0;
          for (AA = 1; AA <= I; AA++) gA[AA] = yA = yA + j[AA - 1] << 1;
          for (Y = 0; Y <= E; Y++) {
            var BA = c[2 * Y + 1];
            BA !== 0 && (c[2 * Y] = _A(gA[BA]++, BA));
          }
        }
        function C(c) {
          var E;
          for (E = 0; E < b; E++) c.dyn_ltree[2 * E] = 0;
          for (E = 0; E < m; E++) c.dyn_dtree[2 * E] = 0;
          for (E = 0; E < w; E++) c.bl_tree[2 * E] = 0;
          c.dyn_ltree[2 * N] = 1, c.opt_len = c.static_len = 0, c.last_lit = c.matches = 0;
        }
        function J(c) {
          8 < c.bi_valid ? iA(c, c.bi_buf) : 0 < c.bi_valid && (c.pending_buf[c.pending++] = c.bi_buf), c.bi_buf = 0, c.bi_valid = 0;
        }
        function z(c, E, j, AA) {
          var Y = 2 * E, gA = 2 * j;
          return c[Y] < c[gA] || c[Y] === c[gA] && AA[E] <= AA[j];
        }
        function pA(c, E, j) {
          for (var AA = c.heap[j], Y = j << 1; Y <= c.heap_len && (Y < c.heap_len && z(E, c.heap[Y + 1], c.heap[Y], c.depth) && Y++, !z(E, AA, c.heap[Y], c.depth)); ) c.heap[j] = c.heap[Y], j = Y, Y <<= 1;
          c.heap[j] = AA;
        }
        function M(c, E, j) {
          var AA, Y, gA, yA, BA = 0;
          if (c.last_lit !== 0) for (; AA = c.pending_buf[c.d_buf + 2 * BA] << 8 | c.pending_buf[c.d_buf + 2 * BA + 1], Y = c.pending_buf[c.l_buf + BA], BA++, AA === 0 ? fA(c, Y, E) : (fA(c, (gA = L[Y]) + B + 1, E), (yA = R[gA]) !== 0 && aA(c, Y -= Z[gA], yA), fA(c, gA = P(--AA), j), (yA = V[gA]) !== 0 && aA(c, AA -= sA[gA], yA)), BA < c.last_lit; ) ;
          fA(c, N, E);
        }
        function G(c, E) {
          var j, AA, Y, gA = E.dyn_tree, yA = E.stat_desc.static_tree, BA = E.stat_desc.has_stree, QA = E.stat_desc.elems, xA = -1;
          for (c.heap_len = 0, c.heap_max = y, j = 0; j < QA; j++) gA[2 * j] !== 0 ? (c.heap[++c.heap_len] = xA = j, c.depth[j] = 0) : gA[2 * j + 1] = 0;
          for (; c.heap_len < 2; ) gA[2 * (Y = c.heap[++c.heap_len] = xA < 2 ? ++xA : 0)] = 1, c.depth[Y] = 0, c.opt_len--, BA && (c.static_len -= yA[2 * Y + 1]);
          for (E.max_code = xA, j = c.heap_len >> 1; 1 <= j; j--) pA(c, gA, j);
          for (Y = QA; j = c.heap[1], c.heap[1] = c.heap[c.heap_len--], pA(c, gA, 1), AA = c.heap[1], c.heap[--c.heap_max] = j, c.heap[--c.heap_max] = AA, gA[2 * Y] = gA[2 * j] + gA[2 * AA], c.depth[Y] = (c.depth[j] >= c.depth[AA] ? c.depth[j] : c.depth[AA]) + 1, gA[2 * j + 1] = gA[2 * AA + 1] = Y, c.heap[1] = Y++, pA(c, gA, 1), 2 <= c.heap_len; ) ;
          c.heap[--c.heap_max] = c.heap[1], (function(RA, Ae) {
            var Be, _e, Ue, te, Je, at, be = Ae.dyn_tree, Wt = Ae.max_code, yr = Ae.stat_desc.static_tree, Ut = Ae.stat_desc.has_stree, Cr = Ae.stat_desc.extra_bits, bt = Ae.stat_desc.extra_base, Ne = Ae.stat_desc.max_length, ot = 0;
            for (te = 0; te <= I; te++) RA.bl_count[te] = 0;
            for (be[2 * RA.heap[RA.heap_max] + 1] = 0, Be = RA.heap_max + 1; Be < y; Be++) Ne < (te = be[2 * be[2 * (_e = RA.heap[Be]) + 1] + 1] + 1) && (te = Ne, ot++), be[2 * _e + 1] = te, Wt < _e || (RA.bl_count[te]++, Je = 0, bt <= _e && (Je = Cr[_e - bt]), at = be[2 * _e], RA.opt_len += at * (te + Je), Ut && (RA.static_len += at * (yr[2 * _e + 1] + Je)));
            if (ot !== 0) {
              do {
                for (te = Ne - 1; RA.bl_count[te] === 0; ) te--;
                RA.bl_count[te]--, RA.bl_count[te + 1] += 2, RA.bl_count[Ne]--, ot -= 2;
              } while (0 < ot);
              for (te = Ne; te !== 0; te--) for (_e = RA.bl_count[te]; _e !== 0; ) Wt < (Ue = RA.heap[--Be]) || (be[2 * Ue + 1] !== te && (RA.opt_len += (te - be[2 * Ue + 1]) * be[2 * Ue], be[2 * Ue + 1] = te), _e--);
            }
          })(c, E), H(gA, xA, c.bl_count);
        }
        function v(c, E, j) {
          var AA, Y, gA = -1, yA = E[1], BA = 0, QA = 7, xA = 4;
          for (yA === 0 && (QA = 138, xA = 3), E[2 * (j + 1) + 1] = 65535, AA = 0; AA <= j; AA++) Y = yA, yA = E[2 * (AA + 1) + 1], ++BA < QA && Y === yA || (BA < xA ? c.bl_tree[2 * Y] += BA : Y !== 0 ? (Y !== gA && c.bl_tree[2 * Y]++, c.bl_tree[2 * O]++) : BA <= 10 ? c.bl_tree[2 * F]++ : c.bl_tree[2 * g]++, gA = Y, xA = (BA = 0) === yA ? (QA = 138, 3) : Y === yA ? (QA = 6, 3) : (QA = 7, 4));
        }
        function eA(c, E, j) {
          var AA, Y, gA = -1, yA = E[1], BA = 0, QA = 7, xA = 4;
          for (yA === 0 && (QA = 138, xA = 3), AA = 0; AA <= j; AA++) if (Y = yA, yA = E[2 * (AA + 1) + 1], !(++BA < QA && Y === yA)) {
            if (BA < xA) for (; fA(c, Y, c.bl_tree), --BA != 0; ) ;
            else Y !== 0 ? (Y !== gA && (fA(c, Y, c.bl_tree), BA--), fA(c, O, c.bl_tree), aA(c, BA - 3, 2)) : BA <= 10 ? (fA(c, F, c.bl_tree), aA(c, BA - 3, 3)) : (fA(c, g, c.bl_tree), aA(c, BA - 11, 7));
            gA = Y, xA = (BA = 0) === yA ? (QA = 138, 3) : Y === yA ? (QA = 6, 3) : (QA = 7, 4);
          }
        }
        d(sA);
        var D = !1;
        function l(c, E, j, AA) {
          aA(c, (U << 1) + (AA ? 1 : 0), 3), (function(Y, gA, yA, BA) {
            J(Y), BA && (iA(Y, yA), iA(Y, ~yA)), f.arraySet(Y.pending_buf, Y.window, gA, yA, Y.pending), Y.pending += yA;
          })(c, E, j, !0);
        }
        h._tr_init = function(c) {
          D || ((function() {
            var E, j, AA, Y, gA, yA = new Array(I + 1);
            for (Y = AA = 0; Y < Q - 1; Y++) for (Z[Y] = AA, E = 0; E < 1 << R[Y]; E++) L[AA++] = Y;
            for (L[AA - 1] = Y, Y = gA = 0; Y < 16; Y++) for (sA[Y] = gA, E = 0; E < 1 << V[Y]; E++) q[gA++] = Y;
            for (gA >>= 7; Y < m; Y++) for (sA[Y] = gA << 7, E = 0; E < 1 << V[Y] - 7; E++) q[256 + gA++] = Y;
            for (j = 0; j <= I; j++) yA[j] = 0;
            for (E = 0; E <= 143; ) uA[2 * E + 1] = 8, E++, yA[8]++;
            for (; E <= 255; ) uA[2 * E + 1] = 9, E++, yA[9]++;
            for (; E <= 279; ) uA[2 * E + 1] = 7, E++, yA[7]++;
            for (; E <= 287; ) uA[2 * E + 1] = 8, E++, yA[8]++;
            for (H(uA, b + 1, yA), E = 0; E < m; E++) k[2 * E + 1] = 5, k[2 * E] = _A(E, 5);
            lA = new dA(uA, R, B + 1, b, I), rA = new dA(k, V, 0, m, I), vA = new dA(new Array(0), T, 0, w, _);
          })(), D = !0), c.l_desc = new tA(c.dyn_ltree, lA), c.d_desc = new tA(c.dyn_dtree, rA), c.bl_desc = new tA(c.bl_tree, vA), c.bi_buf = 0, c.bi_valid = 0, C(c);
        }, h._tr_stored_block = l, h._tr_flush_block = function(c, E, j, AA) {
          var Y, gA, yA = 0;
          0 < c.level ? (c.strm.data_type === 2 && (c.strm.data_type = (function(BA) {
            var QA, xA = 4093624447;
            for (QA = 0; QA <= 31; QA++, xA >>>= 1) if (1 & xA && BA.dyn_ltree[2 * QA] !== 0) return a;
            if (BA.dyn_ltree[18] !== 0 || BA.dyn_ltree[20] !== 0 || BA.dyn_ltree[26] !== 0) return o;
            for (QA = 32; QA < B; QA++) if (BA.dyn_ltree[2 * QA] !== 0) return o;
            return a;
          })(c)), G(c, c.l_desc), G(c, c.d_desc), yA = (function(BA) {
            var QA;
            for (v(BA, BA.dyn_ltree, BA.l_desc.max_code), v(BA, BA.dyn_dtree, BA.d_desc.max_code), G(BA, BA.bl_desc), QA = w - 1; 3 <= QA && BA.bl_tree[2 * $[QA] + 1] === 0; QA--) ;
            return BA.opt_len += 3 * (QA + 1) + 5 + 5 + 4, QA;
          })(c), Y = c.opt_len + 3 + 7 >>> 3, (gA = c.static_len + 3 + 7 >>> 3) <= Y && (Y = gA)) : Y = gA = j + 5, j + 4 <= Y && E !== -1 ? l(c, E, j, AA) : c.strategy === 4 || gA === Y ? (aA(c, 2 + (AA ? 1 : 0), 3), M(c, uA, k)) : (aA(c, 4 + (AA ? 1 : 0), 3), (function(BA, QA, xA, RA) {
            var Ae;
            for (aA(BA, QA - 257, 5), aA(BA, xA - 1, 5), aA(BA, RA - 4, 4), Ae = 0; Ae < RA; Ae++) aA(BA, BA.bl_tree[2 * $[Ae] + 1], 3);
            eA(BA, BA.dyn_ltree, QA - 1), eA(BA, BA.dyn_dtree, xA - 1);
          })(c, c.l_desc.max_code + 1, c.d_desc.max_code + 1, yA + 1), M(c, c.dyn_ltree, c.dyn_dtree)), C(c), AA && J(c);
        }, h._tr_tally = function(c, E, j) {
          return c.pending_buf[c.d_buf + 2 * c.last_lit] = E >>> 8 & 255, c.pending_buf[c.d_buf + 2 * c.last_lit + 1] = 255 & E, c.pending_buf[c.l_buf + c.last_lit] = 255 & j, c.last_lit++, E === 0 ? c.dyn_ltree[2 * j]++ : (c.matches++, E--, c.dyn_ltree[2 * (L[j] + B + 1)]++, c.dyn_dtree[2 * P(E)]++), c.last_lit === c.lit_bufsize - 1;
        }, h._tr_align = function(c) {
          aA(c, 2, 3), fA(c, N, uA), (function(E) {
            E.bi_valid === 16 ? (iA(E, E.bi_buf), E.bi_buf = 0, E.bi_valid = 0) : 8 <= E.bi_valid && (E.pending_buf[E.pending++] = 255 & E.bi_buf, E.bi_buf >>= 8, E.bi_valid -= 8);
          })(c);
        };
      }, { "../utils/common": 41 }],
      53: [function(r, u, h) {
        "use strict";
        u.exports = function() {
          this.input = null, this.next_in = 0, this.avail_in = 0, this.total_in = 0, this.output = null, this.next_out = 0, this.avail_out = 0, this.total_out = 0, this.msg = "", this.state = null, this.data_type = 2, this.adler = 0;
        };
      }, {}],
      54: [function(r, u, h) {
        (function(f) {
          (function(a, o) {
            "use strict";
            if (!a.setImmediate) {
              var d, U, Q, B, b = 1, m = {}, w = !1, y = a.document, I = Object.getPrototypeOf && Object.getPrototypeOf(a);
              I = I && I.setTimeout ? I : a, d = {}.toString.call(a.process) === "[object process]" ? function(O) {
                MA.nextTick(function() {
                  _(O);
                });
              } : (function() {
                if (a.postMessage && !a.importScripts) {
                  var O = !0, F = a.onmessage;
                  return a.onmessage = function() {
                    O = !1;
                  }, a.postMessage("", "*"), a.onmessage = F, O;
                }
              })() ? (B = "setImmediate$" + Math.random() + "$", a.addEventListener ? a.addEventListener("message", N, !1) : a.attachEvent("onmessage", N), function(O) {
                a.postMessage(B + O, "*");
              }) : a.MessageChannel ? ((Q = new MessageChannel()).port1.onmessage = function(O) {
                _(O.data);
              }, function(O) {
                Q.port2.postMessage(O);
              }) : y && "onreadystatechange" in y.createElement("script") ? (U = y.documentElement, function(O) {
                var F = y.createElement("script");
                F.onreadystatechange = function() {
                  _(O), F.onreadystatechange = null, U.removeChild(F), F = null;
                }, U.appendChild(F);
              }) : function(O) {
                setTimeout(_, 0, O);
              }, I.setImmediate = function(O) {
                typeof O != "function" && (O = new Function("" + O));
                for (var F = new Array(arguments.length - 1), g = 0; g < F.length; g++) F[g] = arguments[g + 1];
                return m[b] = {
                  callback: O,
                  args: F
                }, d(b), b++;
              }, I.clearImmediate = x;
            }
            function x(O) {
              delete m[O];
            }
            function _(O) {
              if (w) setTimeout(_, 0, O);
              else {
                var F = m[O];
                if (F) {
                  w = !0;
                  try {
                    (function(g) {
                      var R = g.callback, V = g.args;
                      switch (V.length) {
                        case 0:
                          R();
                          break;
                        case 1:
                          R(V[0]);
                          break;
                        case 2:
                          R(V[0], V[1]);
                          break;
                        case 3:
                          R(V[0], V[1], V[2]);
                          break;
                        default:
                          R.apply(o, V);
                      }
                    })(F);
                  } finally {
                    x(O), w = !1;
                  }
                }
              }
            }
            function N(O) {
              O.source === a && typeof O.data == "string" && O.data.indexOf(B) === 0 && _(+O.data.slice(B.length));
            }
          })(typeof self > "u" ? f === void 0 ? this : f : self);
        }).call(this, typeof me < "u" ? me : typeof self < "u" ? self : typeof window < "u" ? window : {});
      }, {}]
    }, {}, [10])(10);
  });
})), T0 = /* @__PURE__ */ FA(((A, n) => {
  var r = {
    "&": "&amp;",
    '"': "&quot;",
    "'": "&apos;",
    "<": "&lt;",
    ">": "&gt;"
  };
  function u(h) {
    return h && h.replace ? h.replace(/([&"<>'])/g, function(f, a) {
      return r[a];
    }) : h;
  }
  n.exports = u;
})), S0 = /* @__PURE__ */ FA(((A, n) => {
  Ct();
  var r = T0(), u = _s().Stream, h = "    ";
  function f(B, b) {
    typeof b != "object" && (b = { indent: b });
    var m = b.stream ? new u() : null, w = "", y = !1, I = b.indent ? b.indent === !0 ? h : b.indent : "", x = !0;
    function _(R) {
      x ? MA.nextTick(R) : R();
    }
    function N(R, V) {
      if (V !== void 0 && (w += V), R && !y && (m = m || new u(), y = !0), R && y) {
        var T = w;
        _(function() {
          m.emit("data", T);
        }), w = "";
      }
    }
    function O(R, V) {
      U(N, d(R, I, I ? 1 : 0), V);
    }
    function F() {
      if (m) {
        var R = w;
        _(function() {
          m.emit("data", R), m.emit("end"), m.readable = !1, m.emit("close");
        });
      }
    }
    function g(R) {
      var V = {
        version: "1.0",
        encoding: R.encoding || "UTF-8"
      };
      R.standalone && (V.standalone = R.standalone), O({ "?xml": { _attr: V } }), w = w.replace("/>", "?>");
    }
    return _(function() {
      x = !1;
    }), b.declaration && g(b.declaration), B && B.forEach ? B.forEach(function(R, V) {
      var T;
      V + 1 === B.length && (T = F), O(R, T);
    }) : O(B, F), m ? (m.readable = !0, m) : w;
  }
  function a() {
    var B = { _elem: d(Array.prototype.slice.call(arguments)) };
    return B.push = function(b) {
      if (!this.append) throw new Error("not assigned to a parent!");
      var m = this, w = this._elem.indent;
      U(this.append, d(b, w, this._elem.icount + (w ? 1 : 0)), function() {
        m.append(!0);
      });
    }, B.close = function(b) {
      b !== void 0 && this.push(b), this.end && this.end();
    }, B;
  }
  function o(B, b) {
    return new Array(b || 0).join(B || "");
  }
  function d(B, b, m) {
    m = m || 0;
    var w = o(b, m), y, I = B, x = !1;
    if (typeof B == "object" && (y = Object.keys(B)[0], I = B[y], I && I._elem))
      return I._elem.name = y, I._elem.icount = m, I._elem.indent = b, I._elem.indents = w, I._elem.interrupt = I, I._elem;
    var _ = [], N = [], O;
    function F(g) {
      Object.keys(g).forEach(function(R) {
        _.push(Q(R, g[R]));
      });
    }
    switch (typeof I) {
      case "object":
        if (I === null) break;
        I._attr && F(I._attr), I._cdata && N.push(("<![CDATA[" + I._cdata).replace(/\]\]>/g, "]]]]><![CDATA[>") + "]]>"), I.forEach && (O = !1, N.push(""), I.forEach(function(g) {
          typeof g == "object" ? Object.keys(g)[0] == "_attr" ? F(g._attr) : N.push(d(g, b, m + 1)) : (N.pop(), O = !0, N.push(r(g)));
        }), O || N.push(""));
        break;
      default:
        N.push(r(I));
    }
    return {
      name: y,
      interrupt: x,
      attributes: _,
      content: N,
      icount: m,
      indents: w,
      indent: b
    };
  }
  function U(B, b, m) {
    if (typeof b != "object") return B(!1, b);
    var w = b.interrupt ? 1 : b.content.length;
    function y() {
      for (; b.content.length; ) {
        var x = b.content.shift();
        if (x !== void 0) {
          if (I(x)) return;
          U(B, x);
        }
      }
      B(!1, (w > 1 ? b.indents : "") + (b.name ? "</" + b.name + ">" : "") + (b.indent && !m ? `
` : "")), m && m();
    }
    function I(x) {
      return x.interrupt ? (x.interrupt.append = B, x.interrupt.end = y, x.interrupt = !1, B(!0), !0) : !1;
    }
    if (B(!1, b.indents + (b.name ? "<" + b.name : "") + (b.attributes.length ? " " + b.attributes.join(" ") : "") + (w ? b.name ? ">" : "" : b.name ? "/>" : "") + (b.indent && w > 1 ? `
` : "")), !w) return B(!1, b.indent ? `
` : "");
    I(b) || y();
  }
  function Q(B, b) {
    return B + '="' + r(b) + '"';
  }
  n.exports = f, n.exports.element = n.exports.Element = a;
})), H0 = _s(), ur = /* @__PURE__ */ Cs(x0(), 1), qA = /* @__PURE__ */ Cs(S0(), 1), Kr = 0, as = 32, L0 = 32, D0 = (A, n) => {
  const r = n.replace(/-/g, "");
  if (r.length !== L0) throw new Error(`Error: Cannot extract GUID from font filename: ${n}`);
  const u = r.replace(/(..)/g, "$1 ").trim().split(" ").map((a) => parseInt(a, 16));
  u.reverse();
  const h = A.slice(Kr, as).map((a, o) => a ^ u[o % u.length]), f = new Uint8Array(Kr + h.length + Math.max(0, A.length - as));
  return f.set(A.slice(0, Kr)), f.set(h, Kr), f.set(A.slice(as), Kr + h.length), f;
}, Ns = class {
  format(A, n = { stack: [] }) {
    const r = A.prepForXml(n);
    if (r) return r;
    throw Error("XMLComponent did not format correctly");
  }
}, Qu = class {
  replace(A, n, r) {
    let u = A;
    return n.forEach((h, f) => {
      u = u.replace(new RegExp(`{${h.fileName}}`, "g"), (r + f).toString());
    }), u;
  }
  getMediaData(A, n) {
    return n.Array.filter((r) => A.search(`{${r.fileName}}`) > 0);
  }
}, R0 = class {
  replace(A, n) {
    let r = A;
    for (const u of n) r = r.replace(new RegExp(`{${u.reference}-${u.instance}}`, "g"), u.numId.toString());
    return r;
  }
}, O0 = class {
  constructor() {
    hA(this, "formatter", void 0), hA(this, "imageReplacer", void 0), hA(this, "numberingReplacer", void 0), this.formatter = new Ns(), this.imageReplacer = new Qu(), this.numberingReplacer = new R0();
  }
  compile(A, n, r = []) {
    const u = new ur.default(), h = this.xmlifyFile(A, n), f = new Map(Object.entries(h));
    for (const [, a] of f) if (Array.isArray(a)) for (const o of a) u.file(o.path, Vn(o.data));
    else u.file(a.path, Vn(a.data));
    for (const a of r) u.file(a.path, Vn(a.data));
    for (const a of A.Media.Array) a.type !== "svg" ? u.file(`word/media/${a.fileName}`, a.data) : (u.file(`word/media/${a.fileName}`, a.data), u.file(`word/media/${a.fallback.fileName}`, a.fallback.data));
    for (const [a, { data: o, fontKey: d }] of A.FontTable.fontOptionsWithKey.entries()) u.file(`word/fonts/font${a + 1}.odttf`, D0(o, d));
    return u;
  }
  xmlifyFile(A, n) {
    const r = A.Document.Relationships.RelationshipCount + 1, u = (0, qA.default)(this.formatter.format(A.Document.View, {
      viewWrapper: A.Document,
      file: A,
      stack: []
    }), {
      indent: n,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), h = A.Comments.Relationships.RelationshipCount + 1, f = (0, qA.default)(this.formatter.format(A.Comments, {
      viewWrapper: {
        View: A.Comments,
        Relationships: A.Comments.Relationships
      },
      file: A,
      stack: []
    }), {
      indent: n,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), a = A.FootNotes.Relationships.RelationshipCount + 1, o = (0, qA.default)(this.formatter.format(A.FootNotes.View, {
      viewWrapper: A.FootNotes,
      file: A,
      stack: []
    }), {
      indent: n,
      declaration: {
        standalone: "yes",
        encoding: "UTF-8"
      }
    }), d = this.imageReplacer.getMediaData(u, A.Media), U = this.imageReplacer.getMediaData(f, A.Media), Q = this.imageReplacer.getMediaData(o, A.Media);
    return UA(UA({
      Relationships: {
        data: (d.forEach((B, b) => {
          A.Document.Relationships.addRelationship(r + b, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${B.fileName}`);
        }), A.Document.Relationships.addRelationship(A.Document.Relationships.RelationshipCount + 1, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/fontTable", "fontTable.xml"), (0, qA.default)(this.formatter.format(A.Document.Relationships, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/document.xml.rels"
      },
      Document: {
        data: (() => {
          const B = this.imageReplacer.replace(u, d, r);
          return this.numberingReplacer.replace(B, A.Numbering.ConcreteNumbering);
        })(),
        path: "word/document.xml"
      },
      Styles: {
        data: (() => {
          const B = (0, qA.default)(this.formatter.format(A.Styles, {
            viewWrapper: A.Document,
            file: A,
            stack: []
          }), {
            indent: n,
            declaration: {
              standalone: "yes",
              encoding: "UTF-8"
            }
          });
          return this.numberingReplacer.replace(B, A.Numbering.ConcreteNumbering);
        })(),
        path: "word/styles.xml"
      },
      Properties: {
        data: (0, qA.default)(this.formatter.format(A.CoreProperties, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/core.xml"
      },
      Numbering: {
        data: (0, qA.default)(this.formatter.format(A.Numbering, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/numbering.xml"
      },
      FileRelationships: {
        data: (0, qA.default)(this.formatter.format(A.FileRelationships, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }),
        path: "_rels/.rels"
      },
      HeaderRelationships: A.Headers.map((B, b) => {
        const m = (0, qA.default)(this.formatter.format(B.View, {
          viewWrapper: B,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(m, A.Media).forEach((w, y) => {
          B.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${w.fileName}`);
        }), {
          data: (0, qA.default)(this.formatter.format(B.Relationships, {
            viewWrapper: B,
            file: A,
            stack: []
          }), {
            indent: n,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/header${b + 1}.xml.rels`
        };
      }),
      FooterRelationships: A.Footers.map((B, b) => {
        const m = (0, qA.default)(this.formatter.format(B.View, {
          viewWrapper: B,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        });
        return this.imageReplacer.getMediaData(m, A.Media).forEach((w, y) => {
          B.Relationships.addRelationship(y, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${w.fileName}`);
        }), {
          data: (0, qA.default)(this.formatter.format(B.Relationships, {
            viewWrapper: B,
            file: A,
            stack: []
          }), {
            indent: n,
            declaration: { encoding: "UTF-8" }
          }),
          path: `word/_rels/footer${b + 1}.xml.rels`
        };
      }),
      Headers: A.Headers.map((B, b) => {
        const m = (0, qA.default)(this.formatter.format(B.View, {
          viewWrapper: B,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }), w = this.imageReplacer.getMediaData(m, A.Media), y = this.imageReplacer.replace(m, w, 0);
        return {
          data: this.numberingReplacer.replace(y, A.Numbering.ConcreteNumbering),
          path: `word/header${b + 1}.xml`
        };
      }),
      Footers: A.Footers.map((B, b) => {
        const m = (0, qA.default)(this.formatter.format(B.View, {
          viewWrapper: B,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }), w = this.imageReplacer.getMediaData(m, A.Media), y = this.imageReplacer.replace(m, w, 0);
        return {
          data: this.numberingReplacer.replace(y, A.Numbering.ConcreteNumbering),
          path: `word/footer${b + 1}.xml`
        };
      }),
      ContentTypes: {
        data: (0, qA.default)(this.formatter.format(A.ContentTypes, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }),
        path: "[Content_Types].xml"
      },
      CustomProperties: {
        data: (0, qA.default)(this.formatter.format(A.CustomProperties, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/custom.xml"
      },
      AppProperties: {
        data: (0, qA.default)(this.formatter.format(A.AppProperties, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "docProps/app.xml"
      },
      FootNotes: {
        data: (() => {
          const B = this.imageReplacer.replace(o, Q, a);
          return this.numberingReplacer.replace(B, A.Numbering.ConcreteNumbering);
        })(),
        path: "word/footnotes.xml"
      },
      FootNotesRelationships: {
        data: (Q.forEach((B, b) => {
          A.FootNotes.Relationships.addRelationship(a + b, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${B.fileName}`);
        }), (0, qA.default)(this.formatter.format(A.FootNotes.Relationships, {
          viewWrapper: A.FootNotes,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/footnotes.xml.rels"
      },
      Endnotes: {
        data: (0, qA.default)(this.formatter.format(A.Endnotes.View, {
          viewWrapper: A.Endnotes,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/endnotes.xml"
      },
      EndnotesRelationships: {
        data: (0, qA.default)(this.formatter.format(A.Endnotes.Relationships, {
          viewWrapper: A.Endnotes,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/endnotes.xml.rels"
      },
      Settings: {
        data: (0, qA.default)(this.formatter.format(A.Settings, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/settings.xml"
      },
      Comments: {
        data: (() => {
          const B = this.imageReplacer.replace(f, U, h);
          return this.numberingReplacer.replace(B, A.Numbering.ConcreteNumbering);
        })(),
        path: "word/comments.xml"
      },
      CommentsRelationships: {
        data: (U.forEach((B, b) => {
          A.Comments.Relationships.addRelationship(h + b, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${B.fileName}`);
        }), (0, qA.default)(this.formatter.format(A.Comments.Relationships, {
          viewWrapper: {
            View: A.Comments,
            Relationships: A.Comments.Relationships
          },
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        })),
        path: "word/_rels/comments.xml.rels"
      }
    }, A.CommentsExtended ? { CommentsExtended: {
      data: (0, qA.default)(this.formatter.format(A.CommentsExtended, {
        viewWrapper: {
          View: A.CommentsExtended,
          Relationships: A.Comments.Relationships
        },
        file: A,
        stack: []
      }), {
        indent: n,
        declaration: {
          standalone: "yes",
          encoding: "UTF-8"
        }
      }),
      path: "word/commentsExtended.xml"
    } } : {}), {}, {
      FontTable: {
        data: (0, qA.default)(this.formatter.format(A.FontTable.View, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: {
            standalone: "yes",
            encoding: "UTF-8"
          }
        }),
        path: "word/fontTable.xml"
      },
      FontTableRelationships: {
        data: (0, qA.default)(this.formatter.format(A.FontTable.Relationships, {
          viewWrapper: A.Document,
          file: A,
          stack: []
        }), {
          indent: n,
          declaration: { encoding: "UTF-8" }
        }),
        path: "word/_rels/fontTable.xml.rels"
      }
    });
  }
};
function qo(A, n, r, u, h, f, a) {
  try {
    var o = A[f](a), d = o.value;
  } catch (U) {
    r(U);
    return;
  }
  o.done ? n(d) : Promise.resolve(d).then(u, h);
}
function ks(A) {
  return function() {
    var n = this, r = arguments;
    return new Promise(function(u, h) {
      var f = A.apply(n, r);
      function a(d) {
        qo(f, u, h, a, o, "next", d);
      }
      function o(d) {
        qo(f, u, h, a, o, "throw", d);
      }
      a(void 0);
    });
  };
}
var N0 = {
  NONE: "",
  WITH_2_BLANKS: "  ",
  WITH_4_BLANKS: "    ",
  WITH_TAB: "	"
}, Zo = (A) => A === !0 ? N0.WITH_2_BLANKS : A === !1 ? void 0 : A, Wn = class or {
  static pack(n, r, u) {
    var h = this;
    return ks(function* (f, a, o, d = []) {
      return h.compiler.compile(f, Zo(o), d).generateAsync({
        type: a,
        mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        compression: "DEFLATE"
      });
    }).apply(this, arguments);
  }
  static toString(n, r, u = []) {
    return or.pack(n, "string", r, u);
  }
  static toBuffer(n, r, u = []) {
    return or.pack(n, "nodebuffer", r, u);
  }
  static toBase64String(n, r, u = []) {
    return or.pack(n, "base64", r, u);
  }
  static toBlob(n, r, u = []) {
    return or.pack(n, "blob", r, u);
  }
  static toArrayBuffer(n, r, u = []) {
    return or.pack(n, "arraybuffer", r, u);
  }
  static toStream(n, r, u = []) {
    const h = new H0.Stream();
    return this.compiler.compile(n, Zo(r), u).generateAsync({
      type: "nodebuffer",
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    }).then((f) => {
      h.emit("data", f), h.emit("end");
    }), h;
  }
};
hA(Wn, "compiler", new O0());
var k0 = new Ns(), li = (A) => (0, ri.xml2js)(A, {
  compact: !1,
  captureSpacesBetweenElements: !0
}), Uu = (A) => {
  var n;
  return (n = li((0, qA.default)(k0.format(new ds({ text: A })))).elements[0].elements) !== null && n !== void 0 ? n : [];
}, bu = (A) => UA(UA({}, A), {}, { attributes: { "xml:space": "preserve" } }), Ks = (A, n) => {
  var r, u;
  return (r = (u = A.elements) === null || u === void 0 ? void 0 : u.filter((h) => h.name === n)[0].elements) !== null && r !== void 0 ? r : [];
}, ar = (A, n, r) => {
  const u = Ks(A, "Types");
  u.some((h) => {
    var f, a;
    return h.type === "element" && h.name === "Default" && (h == null || (f = h.attributes) === null || f === void 0 ? void 0 : f.ContentType) === n && (h == null || (a = h.attributes) === null || a === void 0 ? void 0 : a.Extension) === r;
  }) || u.push({
    attributes: {
      ContentType: n,
      Extension: r
    },
    name: "Default",
    type: "element"
  });
}, K0 = (A) => {
  const n = parseInt(A.substring(3), 10);
  return isNaN(n) ? 0 : n;
}, M0 = (A) => Ks(A, "Relationships").map((n) => {
  var r, u;
  return K0((r = (u = n.attributes) === null || u === void 0 || (u = u.Id) === null || u === void 0 ? void 0 : u.toString()) !== null && r !== void 0 ? r : "");
}).reduce((n, r) => Math.max(n, r), 0) + 1, $o = (A, n, r, u, h) => {
  const f = Ks(A, "Relationships");
  return f.push({
    attributes: {
      Id: `rId${n}`,
      Type: r,
      Target: u,
      TargetMode: h
    },
    name: "Relationship",
    type: "element"
  }), f;
}, P0 = class extends Error {
  constructor(A) {
    super(`Token ${A} not found`), this.name = "TokenNotFoundError";
  }
}, G0 = (A, n) => {
  var r;
  for (let a = 0; a < ((r = A.elements) !== null && r !== void 0 ? r : []).length; a++) {
    const o = A.elements[a];
    if (o.type === "element" && o.name === "w:r") {
      var u;
      const d = ((u = o.elements) !== null && u !== void 0 ? u : []).filter((U) => U.type === "element" && U.name === "w:t");
      for (const U of d) {
        var h, f;
        if (!((h = U.elements) === null || h === void 0) && h[0] && !((f = U.elements[0].text) === null || f === void 0) && f.includes(n))
          return a;
      }
    }
  }
  throw new P0(n);
}, V0 = (A, n) => {
  var r, u;
  let h = -1;
  const f = (r = (u = A.elements) === null || u === void 0 ? void 0 : u.map((a, o) => {
    if (h !== -1) return a;
    if (a.type === "element" && a.name === "w:t") {
      var d, U;
      const Q = ((d = (U = a.elements) === null || U === void 0 || (U = U[0]) === null || U === void 0 ? void 0 : U.text) !== null && d !== void 0 ? d : "").split(n), B = Q.map((b) => UA(UA(UA({}, a), bu(a)), {}, { elements: Uu(b) }));
      return Q.length > 1 && (h = o), B;
    } else return a;
  }).flat()) !== null && r !== void 0 ? r : [];
  return {
    left: UA(UA({}, JSON.parse(JSON.stringify(A))), {}, { elements: f.slice(0, h + 1) }),
    right: UA(UA({}, JSON.parse(JSON.stringify(A))), {}, { elements: f.slice(h + 1) })
  };
}, Mr = {
  START: 0,
  MIDDLE: 1,
  END: 2
}, W0 = ({ paragraphElement: A, renderedParagraph: n, originalText: r, replacementText: u }) => {
  const h = n.text.indexOf(r), f = h + r.length - 1;
  let a = Mr.START;
  for (const o of n.runs) for (const { text: d, index: U, start: Q, end: B } of o.parts) switch (a) {
    case Mr.START:
      if (h >= Q && h <= B) {
        const b = h - Q, m = Math.min(f, B) - Q, w = o.text.substring(b, m + 1);
        if (w === "") continue;
        const y = d.replace(w, u);
        os(A.elements[o.index].elements[U], y), a = Mr.MIDDLE;
        continue;
      }
      break;
    case Mr.MIDDLE:
      if (f <= B) {
        const b = d.substring(f - Q + 1);
        os(A.elements[o.index].elements[U], b);
        const m = A.elements[o.index].elements[U];
        A.elements[o.index].elements[U] = bu(m), a = Mr.END;
      } else os(A.elements[o.index].elements[U], "");
      break;
    default:
  }
  return A;
}, os = (A, n) => (A.elements = Uu(n), A), X0 = (A) => {
  if (A.element.name !== "w:p") throw new Error(`Invalid node type: ${A.element.name}`);
  if (!A.element.elements) return {
    text: "",
    runs: [],
    index: -1,
    pathToParagraph: []
  };
  let n = 0;
  const r = A.element.elements.map((u, h) => ({
    element: u,
    i: h
  })).filter(({ element: u }) => u.name === "w:r").map(({ element: u, i: h }) => {
    const f = j0(u, h, n);
    return n += f.text.length, f;
  }).filter((u) => !!u);
  return {
    text: r.reduce((u, h) => u + h.text, ""),
    runs: r,
    index: A.index,
    pathToParagraph: Iu(A)
  };
}, j0 = (A, n, r) => {
  if (!A.elements) return {
    text: "",
    parts: [],
    index: -1,
    start: r,
    end: r
  };
  let u = r;
  const h = A.elements.map((f, a) => {
    var o, d;
    return f.name === "w:t" && f.elements && f.elements.length > 0 ? {
      text: (o = (d = f.elements[0].text) === null || d === void 0 ? void 0 : d.toString()) !== null && o !== void 0 ? o : "",
      index: a,
      start: u,
      end: (() => {
        var U, Q;
        return u += ((U = (Q = f.elements[0].text) === null || Q === void 0 ? void 0 : Q.toString()) !== null && U !== void 0 ? U : "").length - 1, u;
      })()
    } : void 0;
  }).filter((f) => !!f).map((f) => f);
  return {
    text: h.reduce((f, a) => f + a.text, ""),
    parts: h,
    index: n,
    start: r,
    end: u
  };
}, Iu = (A) => A.parent ? [...Iu(A.parent), A.index] : [A.index], Al = (A) => {
  var n, r;
  return (n = (r = A.element.elements) === null || r === void 0 ? void 0 : r.map((u, h) => ({
    element: u,
    index: h,
    parent: A
  }))) !== null && n !== void 0 ? n : [];
}, _u = (A) => {
  let n = [];
  const r = [...Al({
    element: A,
    index: 0,
    parent: void 0
  })];
  let u;
  for (; r.length > 0; )
    u = r.shift(), u.element.name === "w:p" && (n = [...n, X0(u)]), r.push(...Al(u));
  return n;
}, z0 = (A, n) => _u(A).filter((r) => r.text.includes(n)), J0 = new Ns(), ls = "ɵ", Y0 = ({ json: A, patch: n, patchText: r, context: u, keepOriginalStyles: h = !0 }) => {
  const f = z0(A, r);
  if (f.length === 0) return {
    element: A,
    didFindOccurrence: !1
  };
  for (const a of f) {
    const o = n.children.map((d) => li((0, qA.default)(J0.format(d, u)))).map((d) => d.elements[0]);
    switch (n.type) {
      case el.DOCUMENT: {
        const d = q0(A, a.pathToParagraph), U = Z0(a.pathToParagraph);
        d.elements.splice(U, 1, ...o);
        break;
      }
      case el.PARAGRAPH:
      default: {
        const d = xu(A, a.pathToParagraph);
        W0({
          paragraphElement: d,
          renderedParagraph: a,
          originalText: r,
          replacementText: ls
        });
        const U = G0(d, ls), Q = d.elements[U], { left: B, right: b } = V0(Q, ls);
        let m = o, w = b;
        if (h) {
          const y = Q.elements.filter((I) => I.type === "element" && I.name === "w:rPr");
          m = o.map((I) => {
            var x;
            return UA(UA({}, I), {}, { elements: [...y, ...(x = I.elements) !== null && x !== void 0 ? x : []] });
          }), w = UA(UA({}, b), {}, { elements: [...y, ...b.elements] });
        }
        d.elements.splice(U, 1, B, ...m, w);
        break;
      }
    }
  }
  return {
    element: A,
    didFindOccurrence: !0
  };
}, xu = (A, n) => {
  let r = A;
  for (let u = 1; u < n.length; u++) {
    const h = n[u];
    r = r.elements[h];
  }
  return r;
}, q0 = (A, n) => xu(A, n.slice(0, n.length - 1)), Z0 = (A) => A[A.length - 1], el = {
  DOCUMENT: "file",
  PARAGRAPH: "paragraph"
}, tl = new Qu(), $0 = new Uint8Array([255, 254]), Ay = new Uint8Array([254, 255]), rl = (A, n) => {
  if (A.length !== n.length) return !1;
  for (let r = 0; r < A.length; r++) if (A[r] !== n[r]) return !1;
  return !0;
}, Dy = (function() {
  var A = ks(function* ({ outputType: n, data: r, patches: u, keepOriginalStyles: h, placeholderDelimiters: f = {
    start: "{{",
    end: "}}"
  }, recursive: a = !0 }) {
    const o = r instanceof ur.default ? r : yield ur.default.loadAsync(r), d = /* @__PURE__ */ new Map(), U = { Media: new Cu() }, Q = /* @__PURE__ */ new Map(), B = [], b = [];
    let m = !1;
    const w = /* @__PURE__ */ new Map();
    for (const [N, O] of Object.entries(o.files)) {
      const F = yield O.async("uint8array"), g = F.slice(0, 2);
      if (rl(g, $0) || rl(g, Ay)) {
        w.set(N, F);
        continue;
      }
      if (!N.endsWith(".xml") && !N.endsWith(".rels")) {
        w.set(N, F);
        continue;
      }
      const R = li(yield O.async("text"));
      if (N === "word/document.xml") {
        var y;
        const V = (y = R.elements) === null || y === void 0 ? void 0 : y.find((T) => T.name === "w:document");
        if (V && V.attributes) {
          for (const T of [
            "mc",
            "wp",
            "r",
            "w15",
            "m"
          ]) V.attributes[`xmlns:${T}`] = gs[T];
          V.attributes["mc:Ignorable"] = `${V.attributes["mc:Ignorable"] || ""} w15`.trim();
        }
      }
      if (N.startsWith("word/") && !N.endsWith(".xml.rels")) {
        const V = {
          file: U,
          viewWrapper: { Relationships: { addRelationship: (k, q, L, Z) => {
            b.push({
              key: N,
              hyperlink: {
                id: k,
                link: L
              }
            });
          } } },
          stack: []
        };
        if (d.set(N, V), !f?.start.trim() || !f?.end.trim()) throw new Error("Both start and end delimiters must be non-empty strings.");
        const { start: T, end: $ } = f;
        for (const [k, q] of Object.entries(u)) {
          const L = `${T}${k}${$}`;
          for (; ; ) {
            const { didFindOccurrence: Z } = Y0({
              json: R,
              patch: UA(UA({}, q), {}, { children: q.children.map((lA) => {
                if (lA instanceof iu) {
                  const rA = new ai(lA.options.children, Wl());
                  return b.push({
                    key: N,
                    hyperlink: {
                      id: rA.linkId,
                      link: lA.options.link
                    }
                  }), rA;
                } else return lA;
              }) }),
              patchText: L,
              context: V,
              keepOriginalStyles: h
            });
            if (!a || !Z) break;
          }
        }
        const uA = tl.getMediaData(JSON.stringify(R), V.file.Media);
        uA.length > 0 && (m = !0, B.push({
          key: N,
          mediaDatas: uA
        }));
      }
      Q.set(N, R);
    }
    for (const { key: N, mediaDatas: O } of B) {
      var I;
      const F = `word/_rels/${N.split("/").pop()}.rels`, g = (I = Q.get(F)) !== null && I !== void 0 ? I : nl();
      Q.set(F, g);
      const R = M0(g), V = tl.replace(JSON.stringify(Q.get(N)), O, R);
      Q.set(N, JSON.parse(V));
      for (let T = 0; T < O.length; T++) {
        const { fileName: $ } = O[T];
        $o(g, R + T, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/image", `media/${$}`);
      }
    }
    for (const { key: N, hyperlink: O } of b) {
      var x;
      const F = `word/_rels/${N.split("/").pop()}.rels`, g = (x = Q.get(F)) !== null && x !== void 0 ? x : nl();
      Q.set(F, g), $o(g, O.id, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", O.link, ru.EXTERNAL);
    }
    if (m) {
      const N = Q.get("[Content_Types].xml");
      if (!N) throw new Error("Could not find content types file");
      ar(N, "image/png", "png"), ar(N, "image/jpeg", "jpeg"), ar(N, "image/jpeg", "jpg"), ar(N, "image/bmp", "bmp"), ar(N, "image/gif", "gif"), ar(N, "image/svg+xml", "svg");
    }
    const _ = new ur.default();
    for (const [N, O] of Q) {
      const F = ey(O);
      _.file(N, Vn(F));
    }
    for (const [N, O] of w) _.file(N, O);
    for (const { data: N, fileName: O } of U.Media.Array) _.file(`word/media/${O}`, N);
    return _.generateAsync({
      type: n,
      mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      compression: "DEFLATE"
    });
  });
  return function(r) {
    return A.apply(this, arguments);
  };
})(), ey = (A) => (0, ri.js2xml)(A, { attributeValueFn: (n) => String(n).replace(/&(?!amp;|lt;|gt;|quot;|apos;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;") }), nl = () => ({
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
}), Ry = (function() {
  var A = ks(function* ({ data: n }) {
    const r = n instanceof ur.default ? n : yield ur.default.loadAsync(n), u = /* @__PURE__ */ new Set();
    for (const [h, f] of Object.entries(r.files))
      !h.endsWith(".xml") && !h.endsWith(".rels") || h.startsWith("word/") && !h.endsWith(".xml.rels") && _u(li(yield f.async("text"))).forEach((a) => ty(a.text).forEach((o) => u.add(o)));
    return Array.from(u);
  });
  return function(r) {
    return A.apply(this, arguments);
  };
})(), ty = (A) => {
  var n;
  const r = /* @__PURE__ */ new RegExp("(?<=\\{\\{).+?(?=\\}\\})", "gs");
  return (n = A.match(r)) !== null && n !== void 0 ? n : [];
}, ry = /* @__PURE__ */ Vp(((A, n) => {
  (function(r, u) {
    typeof A == "object" && typeof n < "u" ? n.exports = u() : typeof define == "function" && define.amd ? define(u) : (r = typeof globalThis < "u" ? globalThis : r || self, r.html2canvas = u());
  })(A, (function() {
    "use strict";
    var r = function(t, e) {
      return r = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(s, i) {
        s.__proto__ = i;
      } || function(s, i) {
        for (var p in i) Object.prototype.hasOwnProperty.call(i, p) && (s[p] = i[p]);
      }, r(t, e);
    };
    function u(t, e) {
      if (typeof e != "function" && e !== null) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
      r(t, e);
      function s() {
        this.constructor = t;
      }
      t.prototype = e === null ? Object.create(e) : (s.prototype = e.prototype, new s());
    }
    var h = function() {
      return h = Object.assign || function(e) {
        for (var s, i = 1, p = arguments.length; i < p; i++) {
          s = arguments[i];
          for (var S in s) Object.prototype.hasOwnProperty.call(s, S) && (e[S] = s[S]);
        }
        return e;
      }, h.apply(this, arguments);
    };
    function f(t, e, s, i) {
      function p(S) {
        return S instanceof s ? S : new s(function(K) {
          K(S);
        });
      }
      return new (s || (s = Promise))(function(S, K) {
        function W(oA) {
          try {
            nA(i.next(oA));
          } catch (cA) {
            K(cA);
          }
        }
        function X(oA) {
          try {
            nA(i.throw(oA));
          } catch (cA) {
            K(cA);
          }
        }
        function nA(oA) {
          oA.done ? S(oA.value) : p(oA.value).then(W, X);
        }
        nA((i = i.apply(t, e || [])).next());
      });
    }
    function a(t, e) {
      var s = {
        label: 0,
        sent: function() {
          if (S[0] & 1) throw S[1];
          return S[1];
        },
        trys: [],
        ops: []
      }, i, p, S, K;
      return K = {
        next: W(0),
        throw: W(1),
        return: W(2)
      }, typeof Symbol == "function" && (K[Symbol.iterator] = function() {
        return this;
      }), K;
      function W(nA) {
        return function(oA) {
          return X([nA, oA]);
        };
      }
      function X(nA) {
        if (i) throw new TypeError("Generator is already executing.");
        for (; s; ) try {
          if (i = 1, p && (S = nA[0] & 2 ? p.return : nA[0] ? p.throw || ((S = p.return) && S.call(p), 0) : p.next) && !(S = S.call(p, nA[1])).done) return S;
          switch (p = 0, S && (nA = [nA[0] & 2, S.value]), nA[0]) {
            case 0:
            case 1:
              S = nA;
              break;
            case 4:
              return s.label++, {
                value: nA[1],
                done: !1
              };
            case 5:
              s.label++, p = nA[1], nA = [0];
              continue;
            case 7:
              nA = s.ops.pop(), s.trys.pop();
              continue;
            default:
              if (S = s.trys, !(S = S.length > 0 && S[S.length - 1]) && (nA[0] === 6 || nA[0] === 2)) {
                s = 0;
                continue;
              }
              if (nA[0] === 3 && (!S || nA[1] > S[0] && nA[1] < S[3])) {
                s.label = nA[1];
                break;
              }
              if (nA[0] === 6 && s.label < S[1]) {
                s.label = S[1], S = nA;
                break;
              }
              if (S && s.label < S[2]) {
                s.label = S[2], s.ops.push(nA);
                break;
              }
              S[2] && s.ops.pop(), s.trys.pop();
              continue;
          }
          nA = e.call(t, s);
        } catch (oA) {
          nA = [6, oA], p = 0;
        } finally {
          i = S = 0;
        }
        if (nA[0] & 5) throw nA[1];
        return {
          value: nA[0] ? nA[1] : void 0,
          done: !0
        };
      }
    }
    function o(t, e, s) {
      if (s || arguments.length === 2)
        for (var i = 0, p = e.length, S; i < p; i++) (S || !(i in e)) && (S || (S = Array.prototype.slice.call(e, 0, i)), S[i] = e[i]);
      return t.concat(S || e);
    }
    for (var d = (function() {
      function t(e, s, i, p) {
        this.left = e, this.top = s, this.width = i, this.height = p;
      }
      return t.prototype.add = function(e, s, i, p) {
        return new t(this.left + e, this.top + s, this.width + i, this.height + p);
      }, t.fromClientRect = function(e, s) {
        return new t(s.left + e.windowBounds.left, s.top + e.windowBounds.top, s.width, s.height);
      }, t.fromDOMRectList = function(e, s) {
        var i = Array.from(s).find(function(p) {
          return p.width !== 0;
        });
        return i ? new t(i.left + e.windowBounds.left, i.top + e.windowBounds.top, i.width, i.height) : t.EMPTY;
      }, t.EMPTY = new t(0, 0, 0, 0), t;
    })(), U = function(t, e) {
      return d.fromClientRect(t, e.getBoundingClientRect());
    }, Q = function(t) {
      var e = t.body, s = t.documentElement;
      if (!e || !s) throw new Error("Unable to get document size");
      return new d(0, 0, Math.max(Math.max(e.scrollWidth, s.scrollWidth), Math.max(e.offsetWidth, s.offsetWidth), Math.max(e.clientWidth, s.clientWidth)), Math.max(Math.max(e.scrollHeight, s.scrollHeight), Math.max(e.offsetHeight, s.offsetHeight), Math.max(e.clientHeight, s.clientHeight)));
    }, B = function(t) {
      for (var e = [], s = 0, i = t.length; s < i; ) {
        var p = t.charCodeAt(s++);
        if (p >= 55296 && p <= 56319 && s < i) {
          var S = t.charCodeAt(s++);
          (S & 64512) === 56320 ? e.push(((p & 1023) << 10) + (S & 1023) + 65536) : (e.push(p), s--);
        } else e.push(p);
      }
      return e;
    }, b = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      if (String.fromCodePoint) return String.fromCodePoint.apply(String, t);
      var s = t.length;
      if (!s) return "";
      for (var i = [], p = -1, S = ""; ++p < s; ) {
        var K = t[p];
        K <= 65535 ? i.push(K) : (K -= 65536, i.push((K >> 10) + 55296, K % 1024 + 56320)), (p + 1 === s || i.length > 16384) && (S += String.fromCharCode.apply(String, i), i.length = 0);
      }
      return S;
    }, m = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", w = typeof Uint8Array > "u" ? [] : new Uint8Array(256), y = 0; y < m.length; y++) w[m.charCodeAt(y)] = y;
    for (var I = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", x = typeof Uint8Array > "u" ? [] : new Uint8Array(256), _ = 0; _ < I.length; _++) x[I.charCodeAt(_)] = _;
    for (var N = function(t) {
      var e = t.length * 0.75, s = t.length, i, p = 0, S, K, W, X;
      t[t.length - 1] === "=" && (e--, t[t.length - 2] === "=" && e--);
      var nA = typeof ArrayBuffer < "u" && typeof Uint8Array < "u" && typeof Uint8Array.prototype.slice < "u" ? new ArrayBuffer(e) : new Array(e), oA = Array.isArray(nA) ? nA : new Uint8Array(nA);
      for (i = 0; i < s; i += 4)
        S = x[t.charCodeAt(i)], K = x[t.charCodeAt(i + 1)], W = x[t.charCodeAt(i + 2)], X = x[t.charCodeAt(i + 3)], oA[p++] = S << 2 | K >> 4, oA[p++] = (K & 15) << 4 | W >> 2, oA[p++] = (W & 3) << 6 | X & 63;
      return nA;
    }, O = function(t) {
      for (var e = t.length, s = [], i = 0; i < e; i += 2) s.push(t[i + 1] << 8 | t[i]);
      return s;
    }, F = function(t) {
      for (var e = t.length, s = [], i = 0; i < e; i += 4) s.push(t[i + 3] << 24 | t[i + 2] << 16 | t[i + 1] << 8 | t[i]);
      return s;
    }, g = 5, R = 11, V = 2, T = R - g, $ = 65536 >> g, uA = (1 << g) - 1, k = $ + (1024 >> g) + 32, q = 65536 >> R, L = (1 << T) - 1, Z = function(t, e, s) {
      return t.slice ? t.slice(e, s) : new Uint16Array(Array.prototype.slice.call(t, e, s));
    }, lA = function(t, e, s) {
      return t.slice ? t.slice(e, s) : new Uint32Array(Array.prototype.slice.call(t, e, s));
    }, rA = function(t, e) {
      var s = N(t), i = Array.isArray(s) ? F(s) : new Uint32Array(s), p = Array.isArray(s) ? O(s) : new Uint16Array(s), S = 24, K = Z(p, S / 2, i[4] / 2), W = i[5] === 2 ? Z(p, (S + i[4]) / 2) : lA(i, Math.ceil((S + i[4]) / 4));
      return new vA(i[0], i[1], i[2], i[3], K, W);
    }, vA = (function() {
      function t(e, s, i, p, S, K) {
        this.initialValue = e, this.errorValue = s, this.highStart = i, this.highValueIndex = p, this.index = S, this.data = K;
      }
      return t.prototype.get = function(e) {
        var s;
        if (e >= 0) {
          if (e < 55296 || e > 56319 && e <= 65535)
            return s = this.index[e >> g], s = (s << V) + (e & uA), this.data[s];
          if (e <= 65535)
            return s = this.index[$ + (e - 55296 >> g)], s = (s << V) + (e & uA), this.data[s];
          if (e < this.highStart)
            return s = k - q + (e >> R), s = this.index[s], s += e >> g & L, s = this.index[s], s = (s << V) + (e & uA), this.data[s];
          if (e <= 1114111) return this.data[this.highValueIndex];
        }
        return this.errorValue;
      }, t;
    })(), sA = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", dA = typeof Uint8Array > "u" ? [] : new Uint8Array(256), tA = 0; tA < sA.length; tA++) dA[sA.charCodeAt(tA)] = tA;
    var P = "KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA==", iA = 50, aA = 1, fA = 2, _A = 3, H = 4, C = 5, J = 7, z = 8, pA = 9, M = 10, G = 11, v = 12, eA = 13, D = 14, l = 15, c = 16, E = 17, j = 18, AA = 19, Y = 20, gA = 21, yA = 22, BA = 23, QA = 24, xA = 25, RA = 26, Ae = 27, Be = 28, _e = 29, Ue = 30, te = 31, Je = 32, at = 33, be = 34, Wt = 35, yr = 36, Ut = 37, Cr = 38, bt = 39, Ne = 40, ot = 41, Gs = 42, Xu = 43, ju = [9001, 65288], Vs = "!", GA = "×", $r = "÷", fi = rA(P), Ye = [Ue, yr], di = [
      aA,
      fA,
      _A,
      C
    ], Ws = [M, z], Xs = [Ae, RA], zu = di.concat(Ws), js = [
      Cr,
      bt,
      Ne,
      be,
      Wt
    ], Ju = [l, eA], Yu = function(t, e) {
      e === void 0 && (e = "strict");
      var s = [], i = [], p = [];
      return t.forEach(function(S, K) {
        var W = fi.get(S);
        if (W > iA ? (p.push(!0), W -= iA) : p.push(!1), [
          "normal",
          "auto",
          "loose"
        ].indexOf(e) !== -1 && [
          8208,
          8211,
          12316,
          12448
        ].indexOf(S) !== -1)
          return i.push(K), s.push(c);
        if (W === H || W === G) {
          if (K === 0)
            return i.push(K), s.push(Ue);
          var X = s[K - 1];
          return zu.indexOf(X) === -1 ? (i.push(i[K - 1]), s.push(X)) : (i.push(K), s.push(Ue));
        }
        if (i.push(K), W === te) return s.push(e === "strict" ? gA : Ut);
        if (W === Gs || W === _e) return s.push(Ue);
        if (W === Xu) return S >= 131072 && S <= 196605 || S >= 196608 && S <= 262141 ? s.push(Ut) : s.push(Ue);
        s.push(W);
      }), [
        i,
        s,
        p
      ];
    }, pi = function(t, e, s, i) {
      var p = i[s];
      if (Array.isArray(t) ? t.indexOf(p) !== -1 : t === p)
        for (var S = s; S <= i.length; ) {
          S++;
          var K = i[S];
          if (K === e) return !0;
          if (K !== M) break;
        }
      if (p === M)
        for (var S = s; S > 0; ) {
          S--;
          var W = i[S];
          if (Array.isArray(t) ? t.indexOf(W) !== -1 : t === W)
            for (var X = s; X <= i.length; ) {
              X++;
              var K = i[X];
              if (K === e) return !0;
              if (K !== M) break;
            }
          if (W !== M) break;
        }
      return !1;
    }, zs = function(t, e) {
      for (var s = t; s >= 0; ) {
        var i = e[s];
        if (i === M) s--;
        else return i;
      }
      return 0;
    }, qu = function(t, e, s, i, p) {
      if (s[i] === 0) return GA;
      var S = i - 1;
      if (Array.isArray(p) && p[S] === !0) return GA;
      var K = S - 1, W = S + 1, X = e[S], nA = K >= 0 ? e[K] : 0, oA = e[W];
      if (X === fA && oA === _A) return GA;
      if (di.indexOf(X) !== -1) return Vs;
      if (di.indexOf(oA) !== -1 || Ws.indexOf(oA) !== -1) return GA;
      if (zs(S, e) === z) return $r;
      if (fi.get(t[S]) === G || (X === Je || X === at) && fi.get(t[W]) === G || X === J || oA === J || X === pA || [
        M,
        eA,
        l
      ].indexOf(X) === -1 && oA === pA || [
        E,
        j,
        AA,
        QA,
        Be
      ].indexOf(oA) !== -1 || zs(S, e) === yA || pi(BA, yA, S, e) || pi([E, j], gA, S, e) || pi(v, v, S, e)) return GA;
      if (X === M) return $r;
      if (X === BA || oA === BA) return GA;
      if (oA === c || X === c) return $r;
      if ([
        eA,
        l,
        gA
      ].indexOf(oA) !== -1 || X === D || nA === yr && Ju.indexOf(X) !== -1 || X === Be && oA === yr || oA === Y || Ye.indexOf(oA) !== -1 && X === xA || Ye.indexOf(X) !== -1 && oA === xA || X === Ae && [
        Ut,
        Je,
        at
      ].indexOf(oA) !== -1 || [
        Ut,
        Je,
        at
      ].indexOf(X) !== -1 && oA === RA || Ye.indexOf(X) !== -1 && Xs.indexOf(oA) !== -1 || Xs.indexOf(X) !== -1 && Ye.indexOf(oA) !== -1 || [Ae, RA].indexOf(X) !== -1 && (oA === xA || [yA, l].indexOf(oA) !== -1 && e[W + 1] === xA) || [yA, l].indexOf(X) !== -1 && oA === xA || X === xA && [
        xA,
        Be,
        QA
      ].indexOf(oA) !== -1) return GA;
      if ([
        xA,
        Be,
        QA,
        E,
        j
      ].indexOf(oA) !== -1)
        for (var cA = S; cA >= 0; ) {
          var wA = e[cA];
          if (wA === xA) return GA;
          if ([Be, QA].indexOf(wA) !== -1) cA--;
          else break;
        }
      if ([Ae, RA].indexOf(oA) !== -1)
        for (var cA = [E, j].indexOf(X) !== -1 ? K : S; cA >= 0; ) {
          var wA = e[cA];
          if (wA === xA) return GA;
          if ([Be, QA].indexOf(wA) !== -1) cA--;
          else break;
        }
      if (Cr === X && [
        Cr,
        bt,
        be,
        Wt
      ].indexOf(oA) !== -1 || [bt, be].indexOf(X) !== -1 && [bt, Ne].indexOf(oA) !== -1 || [Ne, Wt].indexOf(X) !== -1 && oA === Ne || js.indexOf(X) !== -1 && [Y, RA].indexOf(oA) !== -1 || js.indexOf(oA) !== -1 && X === Ae || Ye.indexOf(X) !== -1 && Ye.indexOf(oA) !== -1 || X === QA && Ye.indexOf(oA) !== -1 || Ye.concat(xA).indexOf(X) !== -1 && oA === yA && ju.indexOf(t[W]) === -1 || Ye.concat(xA).indexOf(oA) !== -1 && X === j) return GA;
      if (X === ot && oA === ot) {
        for (var TA = s[S], EA = 1; TA > 0 && (TA--, e[TA] === ot); )
          EA++;
        if (EA % 2 !== 0) return GA;
      }
      return X === Je && oA === at ? GA : $r;
    }, Zu = function(t, e) {
      e || (e = {
        lineBreak: "normal",
        wordBreak: "normal"
      });
      var s = Yu(t, e.lineBreak), i = s[0], p = s[1], S = s[2];
      (e.wordBreak === "break-all" || e.wordBreak === "break-word") && (p = p.map(function(W) {
        return [
          xA,
          Ue,
          Gs
        ].indexOf(W) !== -1 ? Ut : W;
      }));
      var K = e.wordBreak === "keep-all" ? S.map(function(W, X) {
        return W && t[X] >= 19968 && t[X] <= 40959;
      }) : void 0;
      return [
        i,
        p,
        K
      ];
    }, $u = (function() {
      function t(e, s, i, p) {
        this.codePoints = e, this.required = s === Vs, this.start = i, this.end = p;
      }
      return t.prototype.slice = function() {
        return b.apply(void 0, this.codePoints.slice(this.start, this.end));
      }, t;
    })(), Ac = function(t, e) {
      var s = B(t), i = Zu(s, e), p = i[0], S = i[1], K = i[2], W = s.length, X = 0, nA = 0;
      return { next: function() {
        if (nA >= W) return {
          done: !0,
          value: null
        };
        for (var oA = GA; nA < W && (oA = qu(s, S, p, ++nA, K)) === GA; ) ;
        if (oA !== GA || nA === W) {
          var cA = new $u(s, oA, X, nA);
          return X = nA, {
            value: cA,
            done: !1
          };
        }
        return {
          done: !0,
          value: null
        };
      } };
    }, ec = 1, tc = 2, Fr = 4, Js = 8, An = 10, Ys = 47, Er = 92, rc = 9, nc = 32, en = 34, Qr = 61, ic = 35, sc = 36, ac = 37, tn = 39, rn = 40, Ur = 41, oc = 95, ve = 45, lc = 33, uc = 60, cc = 62, hc = 64, fc = 91, dc = 93, pc = 61, gc = 123, nn = 63, wc = 125, qs = 124, Bc = 126, mc = 128, Zs = 65533, gi = 42, It = 43, vc = 44, yc = 58, Cc = 59, br = 46, Fc = 0, Ec = 8, Qc = 11, Uc = 14, bc = 31, Ic = 127, ke = -1, $s = 48, Aa = 97, ea = 101, _c = 102, xc = 117, Tc = 122, ta = 65, ra = 69, na = 70, Sc = 85, Hc = 90, we = function(t) {
      return t >= $s && t <= 57;
    }, Lc = function(t) {
      return t >= 55296 && t <= 57343;
    }, Xt = function(t) {
      return we(t) || t >= ta && t <= na || t >= Aa && t <= _c;
    }, Dc = function(t) {
      return t >= Aa && t <= Tc;
    }, Rc = function(t) {
      return t >= ta && t <= Hc;
    }, Oc = function(t) {
      return Dc(t) || Rc(t);
    }, Nc = function(t) {
      return t >= mc;
    }, sn = function(t) {
      return t === An || t === rc || t === nc;
    }, an = function(t) {
      return Oc(t) || Nc(t) || t === oc;
    }, ia = function(t) {
      return an(t) || we(t) || t === ve;
    }, kc = function(t) {
      return t >= Fc && t <= Ec || t === Qc || t >= Uc && t <= bc || t === Ic;
    }, lt = function(t, e) {
      return t !== Er ? !1 : e !== An;
    }, on = function(t, e, s) {
      return t === ve ? an(e) || lt(e, s) : an(t) ? !0 : !!(t === Er && lt(t, e));
    }, wi = function(t, e, s) {
      return t === It || t === ve ? we(e) ? !0 : e === br && we(s) : we(t === br ? e : t);
    }, Kc = function(t) {
      var e = 0, s = 1;
      (t[e] === It || t[e] === ve) && (t[e] === ve && (s = -1), e++);
      for (var i = []; we(t[e]); ) i.push(t[e++]);
      var p = i.length ? parseInt(b.apply(void 0, i), 10) : 0;
      t[e] === br && e++;
      for (var S = []; we(t[e]); ) S.push(t[e++]);
      var K = S.length, W = K ? parseInt(b.apply(void 0, S), 10) : 0;
      (t[e] === ra || t[e] === ea) && e++;
      var X = 1;
      (t[e] === It || t[e] === ve) && (t[e] === ve && (X = -1), e++);
      for (var nA = []; we(t[e]); ) nA.push(t[e++]);
      var oA = nA.length ? parseInt(b.apply(void 0, nA), 10) : 0;
      return s * (p + W * Math.pow(10, -K)) * Math.pow(10, X * oA);
    }, Mc = { type: 2 }, Pc = { type: 3 }, Gc = { type: 4 }, Vc = { type: 13 }, Wc = { type: 8 }, Xc = { type: 21 }, jc = { type: 9 }, zc = { type: 10 }, Jc = { type: 11 }, Yc = { type: 12 }, qc = { type: 14 }, ln = { type: 23 }, Zc = { type: 1 }, $c = { type: 25 }, Ah = { type: 24 }, eh = { type: 26 }, th = { type: 27 }, rh = { type: 28 }, nh = { type: 29 }, ih = { type: 31 }, Bi = { type: 32 }, sa = (function() {
      function t() {
        this._value = [];
      }
      return t.prototype.write = function(e) {
        this._value = this._value.concat(B(e));
      }, t.prototype.read = function() {
        for (var e = [], s = this.consumeToken(); s !== Bi; )
          e.push(s), s = this.consumeToken();
        return e;
      }, t.prototype.consumeToken = function() {
        var e = this.consumeCodePoint();
        switch (e) {
          case en:
            return this.consumeStringToken(en);
          case ic:
            var s = this.peekCodePoint(0), i = this.peekCodePoint(1), p = this.peekCodePoint(2);
            if (ia(s) || lt(i, p)) {
              var S = on(s, i, p) ? tc : ec, K = this.consumeName();
              return {
                type: 5,
                value: K,
                flags: S
              };
            }
            break;
          case sc:
            if (this.peekCodePoint(0) === Qr)
              return this.consumeCodePoint(), Vc;
            break;
          case tn:
            return this.consumeStringToken(tn);
          case rn:
            return Mc;
          case Ur:
            return Pc;
          case gi:
            if (this.peekCodePoint(0) === Qr)
              return this.consumeCodePoint(), qc;
            break;
          case It:
            if (wi(e, this.peekCodePoint(0), this.peekCodePoint(1)))
              return this.reconsumeCodePoint(e), this.consumeNumericToken();
            break;
          case vc:
            return Gc;
          case ve:
            var W = e, X = this.peekCodePoint(0), nA = this.peekCodePoint(1);
            if (wi(W, X, nA))
              return this.reconsumeCodePoint(e), this.consumeNumericToken();
            if (on(W, X, nA))
              return this.reconsumeCodePoint(e), this.consumeIdentLikeToken();
            if (X === ve && nA === cc)
              return this.consumeCodePoint(), this.consumeCodePoint(), Ah;
            break;
          case br:
            if (wi(e, this.peekCodePoint(0), this.peekCodePoint(1)))
              return this.reconsumeCodePoint(e), this.consumeNumericToken();
            break;
          case Ys:
            if (this.peekCodePoint(0) === gi)
              for (this.consumeCodePoint(); ; ) {
                var oA = this.consumeCodePoint();
                if (oA === gi && (oA = this.consumeCodePoint(), oA === Ys))
                  return this.consumeToken();
                if (oA === ke) return this.consumeToken();
              }
            break;
          case yc:
            return eh;
          case Cc:
            return th;
          case uc:
            if (this.peekCodePoint(0) === lc && this.peekCodePoint(1) === ve && this.peekCodePoint(2) === ve)
              return this.consumeCodePoint(), this.consumeCodePoint(), $c;
            break;
          case hc:
            if (on(this.peekCodePoint(0), this.peekCodePoint(1), this.peekCodePoint(2))) {
              var K = this.consumeName();
              return {
                type: 7,
                value: K
              };
            }
            break;
          case fc:
            return rh;
          case Er:
            if (lt(e, this.peekCodePoint(0)))
              return this.reconsumeCodePoint(e), this.consumeIdentLikeToken();
            break;
          case dc:
            return nh;
          case pc:
            if (this.peekCodePoint(0) === Qr)
              return this.consumeCodePoint(), Wc;
            break;
          case gc:
            return Jc;
          case wc:
            return Yc;
          case xc:
          case Sc:
            var cA = this.peekCodePoint(0), wA = this.peekCodePoint(1);
            return cA === It && (Xt(wA) || wA === nn) && (this.consumeCodePoint(), this.consumeUnicodeRangeToken()), this.reconsumeCodePoint(e), this.consumeIdentLikeToken();
          case qs:
            if (this.peekCodePoint(0) === Qr)
              return this.consumeCodePoint(), jc;
            if (this.peekCodePoint(0) === qs)
              return this.consumeCodePoint(), Xc;
            break;
          case Bc:
            if (this.peekCodePoint(0) === Qr)
              return this.consumeCodePoint(), zc;
            break;
          case ke:
            return Bi;
        }
        return sn(e) ? (this.consumeWhiteSpace(), ih) : we(e) ? (this.reconsumeCodePoint(e), this.consumeNumericToken()) : an(e) ? (this.reconsumeCodePoint(e), this.consumeIdentLikeToken()) : {
          type: 6,
          value: b(e)
        };
      }, t.prototype.consumeCodePoint = function() {
        var e = this._value.shift();
        return typeof e > "u" ? -1 : e;
      }, t.prototype.reconsumeCodePoint = function(e) {
        this._value.unshift(e);
      }, t.prototype.peekCodePoint = function(e) {
        return e >= this._value.length ? -1 : this._value[e];
      }, t.prototype.consumeUnicodeRangeToken = function() {
        for (var e = [], s = this.consumeCodePoint(); Xt(s) && e.length < 6; )
          e.push(s), s = this.consumeCodePoint();
        for (var i = !1; s === nn && e.length < 6; )
          e.push(s), s = this.consumeCodePoint(), i = !0;
        if (i) {
          var p = parseInt(b.apply(void 0, e.map(function(X) {
            return X === nn ? $s : X;
          })), 16), S = parseInt(b.apply(void 0, e.map(function(X) {
            return X === nn ? na : X;
          })), 16);
          return {
            type: 30,
            start: p,
            end: S
          };
        }
        var K = parseInt(b.apply(void 0, e), 16);
        if (this.peekCodePoint(0) === ve && Xt(this.peekCodePoint(1))) {
          this.consumeCodePoint(), s = this.consumeCodePoint();
          for (var W = []; Xt(s) && W.length < 6; )
            W.push(s), s = this.consumeCodePoint();
          var S = parseInt(b.apply(void 0, W), 16);
          return {
            type: 30,
            start: K,
            end: S
          };
        } else return {
          type: 30,
          start: K,
          end: K
        };
      }, t.prototype.consumeIdentLikeToken = function() {
        var e = this.consumeName();
        return e.toLowerCase() === "url" && this.peekCodePoint(0) === rn ? (this.consumeCodePoint(), this.consumeUrlToken()) : this.peekCodePoint(0) === rn ? (this.consumeCodePoint(), {
          type: 19,
          value: e
        }) : {
          type: 20,
          value: e
        };
      }, t.prototype.consumeUrlToken = function() {
        var e = [];
        if (this.consumeWhiteSpace(), this.peekCodePoint(0) === ke) return {
          type: 22,
          value: ""
        };
        var s = this.peekCodePoint(0);
        if (s === tn || s === en) {
          var i = this.consumeStringToken(this.consumeCodePoint());
          return i.type === 0 && (this.consumeWhiteSpace(), this.peekCodePoint(0) === ke || this.peekCodePoint(0) === Ur) ? (this.consumeCodePoint(), {
            type: 22,
            value: i.value
          }) : (this.consumeBadUrlRemnants(), ln);
        }
        for (; ; ) {
          var p = this.consumeCodePoint();
          if (p === ke || p === Ur) return {
            type: 22,
            value: b.apply(void 0, e)
          };
          if (sn(p))
            return this.consumeWhiteSpace(), this.peekCodePoint(0) === ke || this.peekCodePoint(0) === Ur ? (this.consumeCodePoint(), {
              type: 22,
              value: b.apply(void 0, e)
            }) : (this.consumeBadUrlRemnants(), ln);
          if (p === en || p === tn || p === rn || kc(p))
            return this.consumeBadUrlRemnants(), ln;
          if (p === Er) if (lt(p, this.peekCodePoint(0))) e.push(this.consumeEscapedCodePoint());
          else
            return this.consumeBadUrlRemnants(), ln;
          else e.push(p);
        }
      }, t.prototype.consumeWhiteSpace = function() {
        for (; sn(this.peekCodePoint(0)); ) this.consumeCodePoint();
      }, t.prototype.consumeBadUrlRemnants = function() {
        for (; ; ) {
          var e = this.consumeCodePoint();
          if (e === Ur || e === ke) return;
          lt(e, this.peekCodePoint(0)) && this.consumeEscapedCodePoint();
        }
      }, t.prototype.consumeStringSlice = function(e) {
        for (var s = 5e4, i = ""; e > 0; ) {
          var p = Math.min(s, e);
          i += b.apply(void 0, this._value.splice(0, p)), e -= p;
        }
        return this._value.shift(), i;
      }, t.prototype.consumeStringToken = function(e) {
        var s = "", i = 0;
        do {
          var p = this._value[i];
          if (p === ke || p === void 0 || p === e)
            return s += this.consumeStringSlice(i), {
              type: 0,
              value: s
            };
          if (p === An)
            return this._value.splice(0, i), Zc;
          if (p === Er) {
            var S = this._value[i + 1];
            S !== ke && S !== void 0 && (S === An ? (s += this.consumeStringSlice(i), i = -1, this._value.shift()) : lt(p, S) && (s += this.consumeStringSlice(i), s += b(this.consumeEscapedCodePoint()), i = -1));
          }
          i++;
        } while (!0);
      }, t.prototype.consumeNumber = function() {
        var e = [], s = Fr, i = this.peekCodePoint(0);
        for ((i === It || i === ve) && e.push(this.consumeCodePoint()); we(this.peekCodePoint(0)); ) e.push(this.consumeCodePoint());
        i = this.peekCodePoint(0);
        var p = this.peekCodePoint(1);
        if (i === br && we(p))
          for (e.push(this.consumeCodePoint(), this.consumeCodePoint()), s = Js; we(this.peekCodePoint(0)); ) e.push(this.consumeCodePoint());
        i = this.peekCodePoint(0), p = this.peekCodePoint(1);
        var S = this.peekCodePoint(2);
        if ((i === ra || i === ea) && ((p === It || p === ve) && we(S) || we(p)))
          for (e.push(this.consumeCodePoint(), this.consumeCodePoint()), s = Js; we(this.peekCodePoint(0)); ) e.push(this.consumeCodePoint());
        return [Kc(e), s];
      }, t.prototype.consumeNumericToken = function() {
        var e = this.consumeNumber(), s = e[0], i = e[1], p = this.peekCodePoint(0);
        return on(p, this.peekCodePoint(1), this.peekCodePoint(2)) ? {
          type: 15,
          number: s,
          flags: i,
          unit: this.consumeName()
        } : p === ac ? (this.consumeCodePoint(), {
          type: 16,
          number: s,
          flags: i
        }) : {
          type: 17,
          number: s,
          flags: i
        };
      }, t.prototype.consumeEscapedCodePoint = function() {
        var e = this.consumeCodePoint();
        if (Xt(e)) {
          for (var s = b(e); Xt(this.peekCodePoint(0)) && s.length < 6; ) s += b(this.consumeCodePoint());
          sn(this.peekCodePoint(0)) && this.consumeCodePoint();
          var i = parseInt(s, 16);
          return i === 0 || Lc(i) || i > 1114111 ? Zs : i;
        }
        return e === ke ? Zs : e;
      }, t.prototype.consumeName = function() {
        for (var e = ""; ; ) {
          var s = this.consumeCodePoint();
          if (ia(s)) e += b(s);
          else if (lt(s, this.peekCodePoint(0))) e += b(this.consumeEscapedCodePoint());
          else
            return this.reconsumeCodePoint(s), e;
        }
      }, t;
    })(), aa = (function() {
      function t(e) {
        this._tokens = e;
      }
      return t.create = function(e) {
        var s = new sa();
        return s.write(e), new t(s.read());
      }, t.parseValue = function(e) {
        return t.create(e).parseComponentValue();
      }, t.parseValues = function(e) {
        return t.create(e).parseComponentValues();
      }, t.prototype.parseComponentValue = function() {
        for (var e = this.consumeToken(); e.type === 31; ) e = this.consumeToken();
        if (e.type === 32) throw new SyntaxError("Error parsing CSS component value, unexpected EOF");
        this.reconsumeToken(e);
        var s = this.consumeComponentValue();
        do
          e = this.consumeToken();
        while (e.type === 31);
        if (e.type === 32) return s;
        throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one");
      }, t.prototype.parseComponentValues = function() {
        for (var e = []; ; ) {
          var s = this.consumeComponentValue();
          if (s.type === 32) return e;
          e.push(s), e.push();
        }
      }, t.prototype.consumeComponentValue = function() {
        var e = this.consumeToken();
        switch (e.type) {
          case 11:
          case 28:
          case 2:
            return this.consumeSimpleBlock(e.type);
          case 19:
            return this.consumeFunction(e);
        }
        return e;
      }, t.prototype.consumeSimpleBlock = function(e) {
        for (var s = {
          type: e,
          values: []
        }, i = this.consumeToken(); ; ) {
          if (i.type === 32 || ah(i, e)) return s;
          this.reconsumeToken(i), s.values.push(this.consumeComponentValue()), i = this.consumeToken();
        }
      }, t.prototype.consumeFunction = function(e) {
        for (var s = {
          name: e.value,
          values: [],
          type: 18
        }; ; ) {
          var i = this.consumeToken();
          if (i.type === 32 || i.type === 3) return s;
          this.reconsumeToken(i), s.values.push(this.consumeComponentValue());
        }
      }, t.prototype.consumeToken = function() {
        var e = this._tokens.shift();
        return typeof e > "u" ? Bi : e;
      }, t.prototype.reconsumeToken = function(e) {
        this._tokens.unshift(e);
      }, t;
    })(), Ir = function(t) {
      return t.type === 15;
    }, jt = function(t) {
      return t.type === 17;
    }, JA = function(t) {
      return t.type === 20;
    }, sh = function(t) {
      return t.type === 0;
    }, mi = function(t, e) {
      return JA(t) && t.value === e;
    }, oa = function(t) {
      return t.type !== 31;
    }, zt = function(t) {
      return t.type !== 31 && t.type !== 4;
    }, Ke = function(t) {
      var e = [], s = [];
      return t.forEach(function(i) {
        if (i.type === 4) {
          if (s.length === 0) throw new Error("Error parsing function args, zero tokens for arg");
          e.push(s), s = [];
          return;
        }
        i.type !== 31 && s.push(i);
      }), s.length && e.push(s), e;
    }, ah = function(t, e) {
      return e === 11 && t.type === 12 || e === 28 && t.type === 29 ? !0 : e === 2 && t.type === 3;
    }, ut = function(t) {
      return t.type === 17 || t.type === 15;
    }, se = function(t) {
      return t.type === 16 || ut(t);
    }, la = function(t) {
      return t.length > 1 ? [t[0], t[1]] : [t[0]];
    }, ue = {
      type: 17,
      number: 0,
      flags: Fr
    }, vi = {
      type: 16,
      number: 50,
      flags: Fr
    }, ct = {
      type: 16,
      number: 100,
      flags: Fr
    }, _r = function(t, e, s) {
      var i = t[0], p = t[1];
      return [ZA(i, e), ZA(typeof p < "u" ? p : i, s)];
    }, ZA = function(t, e) {
      if (t.type === 16) return t.number / 100 * e;
      if (Ir(t)) switch (t.unit) {
        case "rem":
        case "em":
          return 16 * t.number;
        default:
          return t.number;
      }
      return t.number;
    }, ua = "deg", ca = "grad", ha = "rad", fa = "turn", un = {
      name: "angle",
      parse: function(t, e) {
        if (e.type === 15) switch (e.unit) {
          case ua:
            return Math.PI * e.number / 180;
          case ca:
            return Math.PI / 200 * e.number;
          case ha:
            return e.number;
          case fa:
            return Math.PI * 2 * e.number;
        }
        throw new Error("Unsupported angle type");
      }
    }, da = function(t) {
      return t.type === 15 && (t.unit === ua || t.unit === ca || t.unit === ha || t.unit === fa);
    }, pa = function(t) {
      switch (t.filter(JA).map(function(e) {
        return e.value;
      }).join(" ")) {
        case "to bottom right":
        case "to right bottom":
        case "left top":
        case "top left":
          return [ue, ue];
        case "to top":
        case "bottom":
          return xe(0);
        case "to bottom left":
        case "to left bottom":
        case "right top":
        case "top right":
          return [ue, ct];
        case "to right":
        case "left":
          return xe(90);
        case "to top left":
        case "to left top":
        case "right bottom":
        case "bottom right":
          return [ct, ct];
        case "to bottom":
        case "top":
          return xe(180);
        case "to top right":
        case "to right top":
        case "left bottom":
        case "bottom left":
          return [ct, ue];
        case "to left":
        case "right":
          return xe(270);
      }
      return 0;
    }, xe = function(t) {
      return Math.PI * t / 180;
    }, ht = {
      name: "color",
      parse: function(t, e) {
        if (e.type === 18) {
          var s = oh[e.name];
          if (typeof s > "u") throw new Error('Attempting to parse an unsupported color function "' + e.name + '"');
          return s(t, e.values);
        }
        if (e.type === 5) {
          if (e.value.length === 3) {
            var i = e.value.substring(0, 1), p = e.value.substring(1, 2), S = e.value.substring(2, 3);
            return dt(parseInt(i + i, 16), parseInt(p + p, 16), parseInt(S + S, 16), 1);
          }
          if (e.value.length === 4) {
            var i = e.value.substring(0, 1), p = e.value.substring(1, 2), S = e.value.substring(2, 3), K = e.value.substring(3, 4);
            return dt(parseInt(i + i, 16), parseInt(p + p, 16), parseInt(S + S, 16), parseInt(K + K, 16) / 255);
          }
          if (e.value.length === 6) {
            var i = e.value.substring(0, 2), p = e.value.substring(2, 4), S = e.value.substring(4, 6);
            return dt(parseInt(i, 16), parseInt(p, 16), parseInt(S, 16), 1);
          }
          if (e.value.length === 8) {
            var i = e.value.substring(0, 2), p = e.value.substring(2, 4), S = e.value.substring(4, 6), K = e.value.substring(6, 8);
            return dt(parseInt(i, 16), parseInt(p, 16), parseInt(S, 16), parseInt(K, 16) / 255);
          }
        }
        if (e.type === 20) {
          var W = qe[e.value.toUpperCase()];
          if (typeof W < "u") return W;
        }
        return qe.TRANSPARENT;
      }
    }, ft = function(t) {
      return (255 & t) === 0;
    }, le = function(t) {
      var e = 255 & t, s = 255 & t >> 8, i = 255 & t >> 16, p = 255 & t >> 24;
      return e < 255 ? "rgba(" + p + "," + i + "," + s + "," + e / 255 + ")" : "rgb(" + p + "," + i + "," + s + ")";
    }, dt = function(t, e, s, i) {
      return (t << 24 | e << 16 | s << 8 | Math.round(i * 255) << 0) >>> 0;
    }, ga = function(t, e) {
      if (t.type === 17) return t.number;
      if (t.type === 16) {
        var s = e === 3 ? 1 : 255;
        return e === 3 ? t.number / 100 * s : Math.round(t.number / 100 * s);
      }
      return 0;
    }, wa = function(t, e) {
      var s = e.filter(zt);
      if (s.length === 3) {
        var i = s.map(ga), p = i[0], S = i[1], K = i[2];
        return dt(p, S, K, 1);
      }
      if (s.length === 4) {
        var W = s.map(ga), p = W[0], S = W[1], K = W[2], X = W[3];
        return dt(p, S, K, X);
      }
      return 0;
    };
    function yi(t, e, s) {
      return s < 0 && (s += 1), s >= 1 && (s -= 1), s < 1 / 6 ? (e - t) * s * 6 + t : s < 1 / 2 ? e : s < 2 / 3 ? (e - t) * 6 * (2 / 3 - s) + t : t;
    }
    var Ba = function(t, e) {
      var s = e.filter(zt), i = s[0], p = s[1], S = s[2], K = s[3], W = (i.type === 17 ? xe(i.number) : un.parse(t, i)) / (Math.PI * 2), X = se(p) ? p.number / 100 : 0, nA = se(S) ? S.number / 100 : 0, oA = typeof K < "u" && se(K) ? ZA(K, 1) : 1;
      if (X === 0) return dt(nA * 255, nA * 255, nA * 255, 1);
      var cA = nA <= 0.5 ? nA * (X + 1) : nA + X - nA * X, wA = nA * 2 - cA, TA = yi(wA, cA, W + 1 / 3), EA = yi(wA, cA, W), IA = yi(wA, cA, W - 1 / 3);
      return dt(TA * 255, EA * 255, IA * 255, oA);
    }, oh = {
      hsl: Ba,
      hsla: Ba,
      rgb: wa,
      rgba: wa
    }, xr = function(t, e) {
      return ht.parse(t, aa.create(e).parseComponentValue());
    }, qe = {
      ALICEBLUE: 4042850303,
      ANTIQUEWHITE: 4209760255,
      AQUA: 16777215,
      AQUAMARINE: 2147472639,
      AZURE: 4043309055,
      BEIGE: 4126530815,
      BISQUE: 4293182719,
      BLACK: 255,
      BLANCHEDALMOND: 4293643775,
      BLUE: 65535,
      BLUEVIOLET: 2318131967,
      BROWN: 2771004159,
      BURLYWOOD: 3736635391,
      CADETBLUE: 1604231423,
      CHARTREUSE: 2147418367,
      CHOCOLATE: 3530104575,
      CORAL: 4286533887,
      CORNFLOWERBLUE: 1687547391,
      CORNSILK: 4294499583,
      CRIMSON: 3692313855,
      CYAN: 16777215,
      DARKBLUE: 35839,
      DARKCYAN: 9145343,
      DARKGOLDENROD: 3095837695,
      DARKGRAY: 2846468607,
      DARKGREEN: 6553855,
      DARKGREY: 2846468607,
      DARKKHAKI: 3182914559,
      DARKMAGENTA: 2332068863,
      DARKOLIVEGREEN: 1433087999,
      DARKORANGE: 4287365375,
      DARKORCHID: 2570243327,
      DARKRED: 2332033279,
      DARKSALMON: 3918953215,
      DARKSEAGREEN: 2411499519,
      DARKSLATEBLUE: 1211993087,
      DARKSLATEGRAY: 793726975,
      DARKSLATEGREY: 793726975,
      DARKTURQUOISE: 13554175,
      DARKVIOLET: 2483082239,
      DEEPPINK: 4279538687,
      DEEPSKYBLUE: 12582911,
      DIMGRAY: 1768516095,
      DIMGREY: 1768516095,
      DODGERBLUE: 512819199,
      FIREBRICK: 2988581631,
      FLORALWHITE: 4294635775,
      FORESTGREEN: 579543807,
      FUCHSIA: 4278255615,
      GAINSBORO: 3705462015,
      GHOSTWHITE: 4177068031,
      GOLD: 4292280575,
      GOLDENROD: 3668254975,
      GRAY: 2155905279,
      GREEN: 8388863,
      GREENYELLOW: 2919182335,
      GREY: 2155905279,
      HONEYDEW: 4043305215,
      HOTPINK: 4285117695,
      INDIANRED: 3445382399,
      INDIGO: 1258324735,
      IVORY: 4294963455,
      KHAKI: 4041641215,
      LAVENDER: 3873897215,
      LAVENDERBLUSH: 4293981695,
      LAWNGREEN: 2096890111,
      LEMONCHIFFON: 4294626815,
      LIGHTBLUE: 2916673279,
      LIGHTCORAL: 4034953471,
      LIGHTCYAN: 3774873599,
      LIGHTGOLDENRODYELLOW: 4210742015,
      LIGHTGRAY: 3553874943,
      LIGHTGREEN: 2431553791,
      LIGHTGREY: 3553874943,
      LIGHTPINK: 4290167295,
      LIGHTSALMON: 4288707327,
      LIGHTSEAGREEN: 548580095,
      LIGHTSKYBLUE: 2278488831,
      LIGHTSLATEGRAY: 2005441023,
      LIGHTSLATEGREY: 2005441023,
      LIGHTSTEELBLUE: 2965692159,
      LIGHTYELLOW: 4294959359,
      LIME: 16711935,
      LIMEGREEN: 852308735,
      LINEN: 4210091775,
      MAGENTA: 4278255615,
      MAROON: 2147483903,
      MEDIUMAQUAMARINE: 1724754687,
      MEDIUMBLUE: 52735,
      MEDIUMORCHID: 3126187007,
      MEDIUMPURPLE: 2473647103,
      MEDIUMSEAGREEN: 1018393087,
      MEDIUMSLATEBLUE: 2070474495,
      MEDIUMSPRINGGREEN: 16423679,
      MEDIUMTURQUOISE: 1221709055,
      MEDIUMVIOLETRED: 3340076543,
      MIDNIGHTBLUE: 421097727,
      MINTCREAM: 4127193855,
      MISTYROSE: 4293190143,
      MOCCASIN: 4293178879,
      NAVAJOWHITE: 4292783615,
      NAVY: 33023,
      OLDLACE: 4260751103,
      OLIVE: 2155872511,
      OLIVEDRAB: 1804477439,
      ORANGE: 4289003775,
      ORANGERED: 4282712319,
      ORCHID: 3664828159,
      PALEGOLDENROD: 4008225535,
      PALEGREEN: 2566625535,
      PALETURQUOISE: 2951671551,
      PALEVIOLETRED: 3681588223,
      PAPAYAWHIP: 4293907967,
      PEACHPUFF: 4292524543,
      PERU: 3448061951,
      PINK: 4290825215,
      PLUM: 3718307327,
      POWDERBLUE: 2967529215,
      PURPLE: 2147516671,
      REBECCAPURPLE: 1714657791,
      RED: 4278190335,
      ROSYBROWN: 3163525119,
      ROYALBLUE: 1097458175,
      SADDLEBROWN: 2336560127,
      SALMON: 4202722047,
      SANDYBROWN: 4104413439,
      SEAGREEN: 780883967,
      SEASHELL: 4294307583,
      SIENNA: 2689740287,
      SILVER: 3233857791,
      SKYBLUE: 2278484991,
      SLATEBLUE: 1784335871,
      SLATEGRAY: 1887473919,
      SLATEGREY: 1887473919,
      SNOW: 4294638335,
      SPRINGGREEN: 16744447,
      STEELBLUE: 1182971135,
      TAN: 3535047935,
      TEAL: 8421631,
      THISTLE: 3636451583,
      TOMATO: 4284696575,
      TRANSPARENT: 0,
      TURQUOISE: 1088475391,
      VIOLET: 4001558271,
      WHEAT: 4125012991,
      WHITE: 4294967295,
      WHITESMOKE: 4126537215,
      YELLOW: 4294902015,
      YELLOWGREEN: 2597139199
    }, lh = {
      name: "background-clip",
      initialValue: "border-box",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.map(function(s) {
          if (JA(s)) switch (s.value) {
            case "padding-box":
              return 1;
            case "content-box":
              return 2;
          }
          return 0;
        });
      }
    }, uh = {
      name: "background-color",
      initialValue: "transparent",
      prefix: !1,
      type: 3,
      format: "color"
    }, cn = function(t, e) {
      var s = ht.parse(t, e[0]), i = e[1];
      return i && se(i) ? {
        color: s,
        stop: i
      } : {
        color: s,
        stop: null
      };
    }, ma = function(t, e) {
      var s = t[0], i = t[t.length - 1];
      s.stop === null && (s.stop = ue), i.stop === null && (i.stop = ct);
      for (var p = [], S = 0, K = 0; K < t.length; K++) {
        var W = t[K].stop;
        if (W !== null) {
          var X = ZA(W, e);
          X > S ? p.push(X) : p.push(S), S = X;
        } else p.push(null);
      }
      for (var nA = null, K = 0; K < p.length; K++) {
        var oA = p[K];
        if (oA === null)
          nA === null && (nA = K);
        else if (nA !== null) {
          for (var cA = K - nA, wA = (oA - p[nA - 1]) / (cA + 1), TA = 1; TA <= cA; TA++) p[nA + TA - 1] = wA * TA;
          nA = null;
        }
      }
      return t.map(function(EA, IA) {
        return {
          color: EA.color,
          stop: Math.max(Math.min(1, p[IA] / e), 0)
        };
      });
    }, ch = function(t, e, s) {
      var i = e / 2, p = s / 2, S = ZA(t[0], e) - i, K = p - ZA(t[1], s);
      return (Math.atan2(K, S) + Math.PI * 2) % (Math.PI * 2);
    }, hh = function(t, e, s) {
      var i = typeof t == "number" ? t : ch(t, e, s), p = Math.abs(e * Math.sin(i)) + Math.abs(s * Math.cos(i)), S = e / 2, K = s / 2, W = p / 2, X = Math.sin(i - Math.PI / 2) * W, nA = Math.cos(i - Math.PI / 2) * W;
      return [
        p,
        S - nA,
        S + nA,
        K - X,
        K + X
      ];
    }, De = function(t, e) {
      return Math.sqrt(t * t + e * e);
    }, va = function(t, e, s, i, p) {
      return [
        [0, 0],
        [0, e],
        [t, 0],
        [t, e]
      ].reduce(function(S, K) {
        var W = K[0], X = K[1], nA = De(s - W, i - X);
        return (p ? nA < S.optimumDistance : nA > S.optimumDistance) ? {
          optimumCorner: K,
          optimumDistance: nA
        } : S;
      }, {
        optimumDistance: p ? 1 / 0 : -1 / 0,
        optimumCorner: null
      }).optimumCorner;
    }, fh = function(t, e, s, i, p) {
      var S = 0, K = 0;
      switch (t.size) {
        case 0:
          t.shape === 0 ? S = K = Math.min(Math.abs(e), Math.abs(e - i), Math.abs(s), Math.abs(s - p)) : t.shape === 1 && (S = Math.min(Math.abs(e), Math.abs(e - i)), K = Math.min(Math.abs(s), Math.abs(s - p)));
          break;
        case 2:
          if (t.shape === 0) S = K = Math.min(De(e, s), De(e, s - p), De(e - i, s), De(e - i, s - p));
          else if (t.shape === 1) {
            var W = Math.min(Math.abs(s), Math.abs(s - p)) / Math.min(Math.abs(e), Math.abs(e - i)), X = va(i, p, e, s, !0), nA = X[0], oA = X[1];
            S = De(nA - e, (oA - s) / W), K = W * S;
          }
          break;
        case 1:
          t.shape === 0 ? S = K = Math.max(Math.abs(e), Math.abs(e - i), Math.abs(s), Math.abs(s - p)) : t.shape === 1 && (S = Math.max(Math.abs(e), Math.abs(e - i)), K = Math.max(Math.abs(s), Math.abs(s - p)));
          break;
        case 3:
          if (t.shape === 0) S = K = Math.max(De(e, s), De(e, s - p), De(e - i, s), De(e - i, s - p));
          else if (t.shape === 1) {
            var W = Math.max(Math.abs(s), Math.abs(s - p)) / Math.max(Math.abs(e), Math.abs(e - i)), cA = va(i, p, e, s, !1), nA = cA[0], oA = cA[1];
            S = De(nA - e, (oA - s) / W), K = W * S;
          }
          break;
      }
      return Array.isArray(t.size) && (S = ZA(t.size[0], i), K = t.size.length === 2 ? ZA(t.size[1], p) : S), [S, K];
    }, dh = function(t, e) {
      var s = xe(180), i = [];
      return Ke(e).forEach(function(p, S) {
        if (S === 0) {
          var K = p[0];
          if (K.type === 20 && K.value === "to") {
            s = pa(p);
            return;
          } else if (da(K)) {
            s = un.parse(t, K);
            return;
          }
        }
        var W = cn(t, p);
        i.push(W);
      }), {
        angle: s,
        stops: i,
        type: 1
      };
    }, hn = function(t, e) {
      var s = xe(180), i = [];
      return Ke(e).forEach(function(p, S) {
        if (S === 0) {
          var K = p[0];
          if (K.type === 20 && [
            "top",
            "left",
            "right",
            "bottom"
          ].indexOf(K.value) !== -1) {
            s = pa(p);
            return;
          } else if (da(K)) {
            s = (un.parse(t, K) + xe(270)) % xe(360);
            return;
          }
        }
        var W = cn(t, p);
        i.push(W);
      }), {
        angle: s,
        stops: i,
        type: 1
      };
    }, ph = function(t, e) {
      var s = xe(180), i = [], p = 1, S = 0, K = 3, W = [];
      return Ke(e).forEach(function(X, nA) {
        var oA = X[0];
        if (nA === 0) {
          if (JA(oA) && oA.value === "linear") {
            p = 1;
            return;
          } else if (JA(oA) && oA.value === "radial") {
            p = 2;
            return;
          }
        }
        if (oA.type === 18) {
          if (oA.name === "from") {
            var cA = ht.parse(t, oA.values[0]);
            i.push({
              stop: ue,
              color: cA
            });
          } else if (oA.name === "to") {
            var cA = ht.parse(t, oA.values[0]);
            i.push({
              stop: ct,
              color: cA
            });
          } else if (oA.name === "color-stop") {
            var wA = oA.values.filter(zt);
            if (wA.length === 2) {
              var cA = ht.parse(t, wA[1]), TA = wA[0];
              jt(TA) && i.push({
                stop: {
                  type: 16,
                  number: TA.number * 100,
                  flags: TA.flags
                },
                color: cA
              });
            }
          }
        }
      }), p === 1 ? {
        angle: (s + xe(180)) % xe(360),
        stops: i,
        type: p
      } : {
        size: K,
        shape: S,
        stops: i,
        position: W,
        type: p
      };
    }, ya = "closest-side", Ca = "farthest-side", Fa = "closest-corner", Ea = "farthest-corner", Qa = "circle", Ua = "ellipse", ba = "cover", Ia = "contain", gh = function(t, e) {
      var s = 0, i = 3, p = [], S = [];
      return Ke(e).forEach(function(K, W) {
        var X = !0;
        if (W === 0) {
          var nA = !1;
          X = K.reduce(function(cA, wA) {
            if (nA)
              if (JA(wA)) switch (wA.value) {
                case "center":
                  return S.push(vi), cA;
                case "top":
                case "left":
                  return S.push(ue), cA;
                case "right":
                case "bottom":
                  return S.push(ct), cA;
              }
              else (se(wA) || ut(wA)) && S.push(wA);
            else if (JA(wA)) switch (wA.value) {
              case Qa:
                return s = 0, !1;
              case Ua:
                return s = 1, !1;
              case "at":
                return nA = !0, !1;
              case ya:
                return i = 0, !1;
              case ba:
              case Ca:
                return i = 1, !1;
              case Ia:
              case Fa:
                return i = 2, !1;
              case Ea:
                return i = 3, !1;
            }
            else if (ut(wA) || se(wA))
              return Array.isArray(i) || (i = []), i.push(wA), !1;
            return cA;
          }, X);
        }
        if (X) {
          var oA = cn(t, K);
          p.push(oA);
        }
      }), {
        size: i,
        shape: s,
        stops: p,
        position: S,
        type: 2
      };
    }, fn = function(t, e) {
      var s = 0, i = 3, p = [], S = [];
      return Ke(e).forEach(function(K, W) {
        var X = !0;
        if (W === 0 ? X = K.reduce(function(oA, cA) {
          if (JA(cA)) switch (cA.value) {
            case "center":
              return S.push(vi), !1;
            case "top":
            case "left":
              return S.push(ue), !1;
            case "right":
            case "bottom":
              return S.push(ct), !1;
          }
          else if (se(cA) || ut(cA))
            return S.push(cA), !1;
          return oA;
        }, X) : W === 1 && (X = K.reduce(function(oA, cA) {
          if (JA(cA)) switch (cA.value) {
            case Qa:
              return s = 0, !1;
            case Ua:
              return s = 1, !1;
            case Ia:
            case ya:
              return i = 0, !1;
            case Ca:
              return i = 1, !1;
            case Fa:
              return i = 2, !1;
            case ba:
            case Ea:
              return i = 3, !1;
          }
          else if (ut(cA) || se(cA))
            return Array.isArray(i) || (i = []), i.push(cA), !1;
          return oA;
        }, X)), X) {
          var nA = cn(t, K);
          p.push(nA);
        }
      }), {
        size: i,
        shape: s,
        stops: p,
        position: S,
        type: 2
      };
    }, wh = function(t) {
      return t.type === 1;
    }, Bh = function(t) {
      return t.type === 2;
    }, Ci = {
      name: "image",
      parse: function(t, e) {
        if (e.type === 22) {
          var s = {
            url: e.value,
            type: 0
          };
          return t.cache.addImage(e.value), s;
        }
        if (e.type === 18) {
          var i = _a[e.name];
          if (typeof i > "u") throw new Error('Attempting to parse an unsupported image function "' + e.name + '"');
          return i(t, e.values);
        }
        throw new Error("Unsupported image type " + e.type);
      }
    };
    function mh(t) {
      return !(t.type === 20 && t.value === "none") && (t.type !== 18 || !!_a[t.name]);
    }
    var _a = {
      "linear-gradient": dh,
      "-moz-linear-gradient": hn,
      "-ms-linear-gradient": hn,
      "-o-linear-gradient": hn,
      "-webkit-linear-gradient": hn,
      "radial-gradient": gh,
      "-moz-radial-gradient": fn,
      "-ms-radial-gradient": fn,
      "-o-radial-gradient": fn,
      "-webkit-radial-gradient": fn,
      "-webkit-gradient": ph
    }, vh = {
      name: "background-image",
      initialValue: "none",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        if (e.length === 0) return [];
        var s = e[0];
        return s.type === 20 && s.value === "none" ? [] : e.filter(function(i) {
          return zt(i) && mh(i);
        }).map(function(i) {
          return Ci.parse(t, i);
        });
      }
    }, yh = {
      name: "background-origin",
      initialValue: "border-box",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.map(function(s) {
          if (JA(s)) switch (s.value) {
            case "padding-box":
              return 1;
            case "content-box":
              return 2;
          }
          return 0;
        });
      }
    }, Ch = {
      name: "background-position",
      initialValue: "0% 0%",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        return Ke(e).map(function(s) {
          return s.filter(se);
        }).map(la);
      }
    }, Fh = {
      name: "background-repeat",
      initialValue: "repeat",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return Ke(e).map(function(s) {
          return s.filter(JA).map(function(i) {
            return i.value;
          }).join(" ");
        }).map(Eh);
      }
    }, Eh = function(t) {
      switch (t) {
        case "no-repeat":
          return 1;
        case "repeat-x":
        case "repeat no-repeat":
          return 2;
        case "repeat-y":
        case "no-repeat repeat":
          return 3;
        default:
          return 0;
      }
    }, Jt;
    (function(t) {
      t.AUTO = "auto", t.CONTAIN = "contain", t.COVER = "cover";
    })(Jt || (Jt = {}));
    var Qh = {
      name: "background-size",
      initialValue: "0",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return Ke(e).map(function(s) {
          return s.filter(Uh);
        });
      }
    }, Uh = function(t) {
      return JA(t) || se(t);
    }, dn = function(t) {
      return {
        name: "border-" + t + "-color",
        initialValue: "transparent",
        prefix: !1,
        type: 3,
        format: "color"
      };
    }, bh = dn("top"), Ih = dn("right"), _h = dn("bottom"), xh = dn("left"), pn = function(t) {
      return {
        name: "border-radius-" + t,
        initialValue: "0 0",
        prefix: !1,
        type: 1,
        parse: function(e, s) {
          return la(s.filter(se));
        }
      };
    }, Th = pn("top-left"), Sh = pn("top-right"), Hh = pn("bottom-right"), Lh = pn("bottom-left"), gn = function(t) {
      return {
        name: "border-" + t + "-style",
        initialValue: "solid",
        prefix: !1,
        type: 2,
        parse: function(e, s) {
          switch (s) {
            case "none":
              return 0;
            case "dashed":
              return 2;
            case "dotted":
              return 3;
            case "double":
              return 4;
          }
          return 1;
        }
      };
    }, Dh = gn("top"), Rh = gn("right"), Oh = gn("bottom"), Nh = gn("left"), wn = function(t) {
      return {
        name: "border-" + t + "-width",
        initialValue: "0",
        type: 0,
        prefix: !1,
        parse: function(e, s) {
          return Ir(s) ? s.number : 0;
        }
      };
    }, kh = wn("top"), Kh = wn("right"), Mh = wn("bottom"), Ph = wn("left"), Gh = {
      name: "color",
      initialValue: "transparent",
      prefix: !1,
      type: 3,
      format: "color"
    }, Vh = {
      name: "direction",
      initialValue: "ltr",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        return e === "rtl" ? 1 : 0;
      }
    }, Wh = {
      name: "display",
      initialValue: "inline-block",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.filter(JA).reduce(function(s, i) {
          return s | Xh(i.value);
        }, 0);
      }
    }, Xh = function(t) {
      switch (t) {
        case "block":
        case "-webkit-box":
          return 2;
        case "inline":
          return 4;
        case "run-in":
          return 8;
        case "flow":
          return 16;
        case "flow-root":
          return 32;
        case "table":
          return 64;
        case "flex":
        case "-webkit-flex":
          return 128;
        case "grid":
        case "-ms-grid":
          return 256;
        case "ruby":
          return 512;
        case "subgrid":
          return 1024;
        case "list-item":
          return 2048;
        case "table-row-group":
          return 4096;
        case "table-header-group":
          return 8192;
        case "table-footer-group":
          return 16384;
        case "table-row":
          return 32768;
        case "table-cell":
          return 65536;
        case "table-column-group":
          return 131072;
        case "table-column":
          return 262144;
        case "table-caption":
          return 524288;
        case "ruby-base":
          return 1048576;
        case "ruby-text":
          return 2097152;
        case "ruby-base-container":
          return 4194304;
        case "ruby-text-container":
          return 8388608;
        case "contents":
          return 16777216;
        case "inline-block":
          return 33554432;
        case "inline-list-item":
          return 67108864;
        case "inline-table":
          return 134217728;
        case "inline-flex":
          return 268435456;
        case "inline-grid":
          return 536870912;
      }
      return 0;
    }, jh = {
      name: "float",
      initialValue: "none",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "left":
            return 1;
          case "right":
            return 2;
          case "inline-start":
            return 3;
          case "inline-end":
            return 4;
        }
        return 0;
      }
    }, zh = {
      name: "letter-spacing",
      initialValue: "0",
      prefix: !1,
      type: 0,
      parse: function(t, e) {
        return e.type === 20 && e.value === "normal" ? 0 : e.type === 17 || e.type === 15 ? e.number : 0;
      }
    }, Bn;
    (function(t) {
      t.NORMAL = "normal", t.STRICT = "strict";
    })(Bn || (Bn = {}));
    var Jh = {
      name: "line-break",
      initialValue: "normal",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        return e === "strict" ? Bn.STRICT : Bn.NORMAL;
      }
    }, Yh = {
      name: "line-height",
      initialValue: "normal",
      prefix: !1,
      type: 4
    }, xa = function(t, e) {
      return JA(t) && t.value === "normal" ? 1.2 * e : t.type === 17 ? e * t.number : se(t) ? ZA(t, e) : e;
    }, qh = {
      name: "list-style-image",
      initialValue: "none",
      type: 0,
      prefix: !1,
      parse: function(t, e) {
        return e.type === 20 && e.value === "none" ? null : Ci.parse(t, e);
      }
    }, Zh = {
      name: "list-style-position",
      initialValue: "outside",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        return e === "inside" ? 0 : 1;
      }
    }, Fi = {
      name: "list-style-type",
      initialValue: "none",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "disc":
            return 0;
          case "circle":
            return 1;
          case "square":
            return 2;
          case "decimal":
            return 3;
          case "cjk-decimal":
            return 4;
          case "decimal-leading-zero":
            return 5;
          case "lower-roman":
            return 6;
          case "upper-roman":
            return 7;
          case "lower-greek":
            return 8;
          case "lower-alpha":
            return 9;
          case "upper-alpha":
            return 10;
          case "arabic-indic":
            return 11;
          case "armenian":
            return 12;
          case "bengali":
            return 13;
          case "cambodian":
            return 14;
          case "cjk-earthly-branch":
            return 15;
          case "cjk-heavenly-stem":
            return 16;
          case "cjk-ideographic":
            return 17;
          case "devanagari":
            return 18;
          case "ethiopic-numeric":
            return 19;
          case "georgian":
            return 20;
          case "gujarati":
            return 21;
          case "gurmukhi":
            return 22;
          case "hebrew":
            return 22;
          case "hiragana":
            return 23;
          case "hiragana-iroha":
            return 24;
          case "japanese-formal":
            return 25;
          case "japanese-informal":
            return 26;
          case "kannada":
            return 27;
          case "katakana":
            return 28;
          case "katakana-iroha":
            return 29;
          case "khmer":
            return 30;
          case "korean-hangul-formal":
            return 31;
          case "korean-hanja-formal":
            return 32;
          case "korean-hanja-informal":
            return 33;
          case "lao":
            return 34;
          case "lower-armenian":
            return 35;
          case "malayalam":
            return 36;
          case "mongolian":
            return 37;
          case "myanmar":
            return 38;
          case "oriya":
            return 39;
          case "persian":
            return 40;
          case "simp-chinese-formal":
            return 41;
          case "simp-chinese-informal":
            return 42;
          case "tamil":
            return 43;
          case "telugu":
            return 44;
          case "thai":
            return 45;
          case "tibetan":
            return 46;
          case "trad-chinese-formal":
            return 47;
          case "trad-chinese-informal":
            return 48;
          case "upper-armenian":
            return 49;
          case "disclosure-open":
            return 50;
          case "disclosure-closed":
            return 51;
          default:
            return -1;
        }
      }
    }, mn = function(t) {
      return {
        name: "margin-" + t,
        initialValue: "0",
        prefix: !1,
        type: 4
      };
    }, $h = mn("top"), Af = mn("right"), ef = mn("bottom"), tf = mn("left"), rf = {
      name: "overflow",
      initialValue: "visible",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.filter(JA).map(function(s) {
          switch (s.value) {
            case "hidden":
              return 1;
            case "scroll":
              return 2;
            case "clip":
              return 3;
            case "auto":
              return 4;
            default:
              return 0;
          }
        });
      }
    }, nf = {
      name: "overflow-wrap",
      initialValue: "normal",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        return e === "break-word" ? "break-word" : "normal";
      }
    }, vn = function(t) {
      return {
        name: "padding-" + t,
        initialValue: "0",
        prefix: !1,
        type: 3,
        format: "length-percentage"
      };
    }, sf = vn("top"), af = vn("right"), of = vn("bottom"), lf = vn("left"), uf = {
      name: "text-align",
      initialValue: "left",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "right":
            return 2;
          case "center":
          case "justify":
            return 1;
          default:
            return 0;
        }
      }
    }, cf = {
      name: "position",
      initialValue: "static",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "relative":
            return 1;
          case "absolute":
            return 2;
          case "fixed":
            return 3;
          case "sticky":
            return 4;
        }
        return 0;
      }
    }, hf = {
      name: "text-shadow",
      initialValue: "none",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        return e.length === 1 && mi(e[0], "none") ? [] : Ke(e).map(function(s) {
          for (var i = {
            color: qe.TRANSPARENT,
            offsetX: ue,
            offsetY: ue,
            blur: ue
          }, p = 0, S = 0; S < s.length; S++) {
            var K = s[S];
            ut(K) ? (p === 0 ? i.offsetX = K : p === 1 ? i.offsetY = K : i.blur = K, p++) : i.color = ht.parse(t, K);
          }
          return i;
        });
      }
    }, ff = {
      name: "text-transform",
      initialValue: "none",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "uppercase":
            return 2;
          case "lowercase":
            return 1;
          case "capitalize":
            return 3;
        }
        return 0;
      }
    }, df = {
      name: "transform",
      initialValue: "none",
      prefix: !0,
      type: 0,
      parse: function(t, e) {
        if (e.type === 20 && e.value === "none") return null;
        if (e.type === 18) {
          var s = wf[e.name];
          if (typeof s > "u") throw new Error('Attempting to parse an unsupported transform function "' + e.name + '"');
          return s(e.values);
        }
        return null;
      }
    }, pf = function(t) {
      var e = t.filter(function(s) {
        return s.type === 17;
      }).map(function(s) {
        return s.number;
      });
      return e.length === 6 ? e : null;
    }, gf = function(t) {
      var e = t.filter(function(X) {
        return X.type === 17;
      }).map(function(X) {
        return X.number;
      }), s = e[0], i = e[1];
      e[2], e[3];
      var p = e[4], S = e[5];
      e[6], e[7], e[8], e[9], e[10], e[11];
      var K = e[12], W = e[13];
      return e[14], e[15], e.length === 16 ? [
        s,
        i,
        p,
        S,
        K,
        W
      ] : null;
    }, wf = {
      matrix: pf,
      matrix3d: gf
    }, Ta = {
      type: 16,
      number: 50,
      flags: Fr
    }, Bf = [Ta, Ta], mf = {
      name: "transform-origin",
      initialValue: "50% 50%",
      prefix: !0,
      type: 1,
      parse: function(t, e) {
        var s = e.filter(se);
        return s.length !== 2 ? Bf : [s[0], s[1]];
      }
    }, vf = {
      name: "visible",
      initialValue: "none",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "hidden":
            return 1;
          case "collapse":
            return 2;
          default:
            return 0;
        }
      }
    }, Tr;
    (function(t) {
      t.NORMAL = "normal", t.BREAK_ALL = "break-all", t.KEEP_ALL = "keep-all";
    })(Tr || (Tr = {}));
    for (var yf = {
      name: "word-break",
      initialValue: "normal",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "break-all":
            return Tr.BREAK_ALL;
          case "keep-all":
            return Tr.KEEP_ALL;
          default:
            return Tr.NORMAL;
        }
      }
    }, Cf = {
      name: "z-index",
      initialValue: "auto",
      prefix: !1,
      type: 0,
      parse: function(t, e) {
        if (e.type === 20) return {
          auto: !0,
          order: 0
        };
        if (jt(e)) return {
          auto: !1,
          order: e.number
        };
        throw new Error("Invalid z-index number parsed");
      }
    }, Sa = {
      name: "time",
      parse: function(t, e) {
        if (e.type === 15) switch (e.unit.toLowerCase()) {
          case "s":
            return 1e3 * e.number;
          case "ms":
            return e.number;
        }
        throw new Error("Unsupported time type");
      }
    }, Ff = {
      name: "opacity",
      initialValue: "1",
      type: 0,
      prefix: !1,
      parse: function(t, e) {
        return jt(e) ? e.number : 1;
      }
    }, Ef = {
      name: "text-decoration-color",
      initialValue: "transparent",
      prefix: !1,
      type: 3,
      format: "color"
    }, Qf = {
      name: "text-decoration-line",
      initialValue: "none",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.filter(JA).map(function(s) {
          switch (s.value) {
            case "underline":
              return 1;
            case "overline":
              return 2;
            case "line-through":
              return 3;
            case "none":
              return 4;
          }
          return 0;
        }).filter(function(s) {
          return s !== 0;
        });
      }
    }, Uf = {
      name: "font-family",
      initialValue: "",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        var s = [], i = [];
        return e.forEach(function(p) {
          switch (p.type) {
            case 20:
            case 0:
              s.push(p.value);
              break;
            case 17:
              s.push(p.number.toString());
              break;
            case 4:
              i.push(s.join(" ")), s.length = 0;
              break;
          }
        }), s.length && i.push(s.join(" ")), i.map(function(p) {
          return p.indexOf(" ") === -1 ? p : "'" + p + "'";
        });
      }
    }, bf = {
      name: "font-size",
      initialValue: "0",
      prefix: !1,
      type: 3,
      format: "length"
    }, If = {
      name: "font-weight",
      initialValue: "normal",
      type: 0,
      prefix: !1,
      parse: function(t, e) {
        return jt(e) ? e.number : JA(e) && e.value === "bold" ? 700 : 400;
      }
    }, _f = {
      name: "font-variant",
      initialValue: "none",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        return e.filter(JA).map(function(s) {
          return s.value;
        });
      }
    }, xf = {
      name: "font-style",
      initialValue: "normal",
      prefix: !1,
      type: 2,
      parse: function(t, e) {
        switch (e) {
          case "oblique":
            return "oblique";
          case "italic":
            return "italic";
          default:
            return "normal";
        }
      }
    }, oe = function(t, e) {
      return (t & e) !== 0;
    }, Tf = {
      name: "content",
      initialValue: "none",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        if (e.length === 0) return [];
        var s = e[0];
        return s.type === 20 && s.value === "none" ? [] : e;
      }
    }, Sf = {
      name: "counter-increment",
      initialValue: "none",
      prefix: !0,
      type: 1,
      parse: function(t, e) {
        if (e.length === 0) return null;
        var s = e[0];
        if (s.type === 20 && s.value === "none") return null;
        for (var i = [], p = e.filter(oa), S = 0; S < p.length; S++) {
          var K = p[S], W = p[S + 1];
          if (K.type === 20) {
            var X = W && jt(W) ? W.number : 1;
            i.push({
              counter: K.value,
              increment: X
            });
          }
        }
        return i;
      }
    }, Hf = {
      name: "counter-reset",
      initialValue: "none",
      prefix: !0,
      type: 1,
      parse: function(t, e) {
        if (e.length === 0) return [];
        for (var s = [], i = e.filter(oa), p = 0; p < i.length; p++) {
          var S = i[p], K = i[p + 1];
          if (JA(S) && S.value !== "none") {
            var W = K && jt(K) ? K.number : 0;
            s.push({
              counter: S.value,
              reset: W
            });
          }
        }
        return s;
      }
    }, Lf = {
      name: "duration",
      initialValue: "0s",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        return e.filter(Ir).map(function(s) {
          return Sa.parse(t, s);
        });
      }
    }, Df = {
      name: "quotes",
      initialValue: "none",
      prefix: !0,
      type: 1,
      parse: function(t, e) {
        if (e.length === 0) return null;
        var s = e[0];
        if (s.type === 20 && s.value === "none") return null;
        var i = [], p = e.filter(sh);
        if (p.length % 2 !== 0) return null;
        for (var S = 0; S < p.length; S += 2) {
          var K = p[S].value, W = p[S + 1].value;
          i.push({
            open: K,
            close: W
          });
        }
        return i;
      }
    }, Ha = function(t, e, s) {
      if (!t) return "";
      var i = t[Math.min(e, t.length - 1)];
      return i ? s ? i.open : i.close : "";
    }, Rf = {
      name: "box-shadow",
      initialValue: "none",
      type: 1,
      prefix: !1,
      parse: function(t, e) {
        return e.length === 1 && mi(e[0], "none") ? [] : Ke(e).map(function(s) {
          for (var i = {
            color: 255,
            offsetX: ue,
            offsetY: ue,
            blur: ue,
            spread: ue,
            inset: !1
          }, p = 0, S = 0; S < s.length; S++) {
            var K = s[S];
            mi(K, "inset") ? i.inset = !0 : ut(K) ? (p === 0 ? i.offsetX = K : p === 1 ? i.offsetY = K : p === 2 ? i.blur = K : i.spread = K, p++) : i.color = ht.parse(t, K);
          }
          return i;
        });
      }
    }, Of = {
      name: "paint-order",
      initialValue: "normal",
      prefix: !1,
      type: 1,
      parse: function(t, e) {
        var s = [
          0,
          1,
          2
        ], i = [];
        return e.filter(JA).forEach(function(p) {
          switch (p.value) {
            case "stroke":
              i.push(1);
              break;
            case "fill":
              i.push(0);
              break;
            case "markers":
              i.push(2);
              break;
          }
        }), s.forEach(function(p) {
          i.indexOf(p) === -1 && i.push(p);
        }), i;
      }
    }, Nf = {
      name: "-webkit-text-stroke-color",
      initialValue: "currentcolor",
      prefix: !1,
      type: 3,
      format: "color"
    }, kf = {
      name: "-webkit-text-stroke-width",
      initialValue: "0",
      type: 0,
      prefix: !1,
      parse: function(t, e) {
        return Ir(e) ? e.number : 0;
      }
    }, Kf = (function() {
      function t(e, s) {
        var i, p;
        this.animationDuration = LA(e, Lf, s.animationDuration), this.backgroundClip = LA(e, lh, s.backgroundClip), this.backgroundColor = LA(e, uh, s.backgroundColor), this.backgroundImage = LA(e, vh, s.backgroundImage), this.backgroundOrigin = LA(e, yh, s.backgroundOrigin), this.backgroundPosition = LA(e, Ch, s.backgroundPosition), this.backgroundRepeat = LA(e, Fh, s.backgroundRepeat), this.backgroundSize = LA(e, Qh, s.backgroundSize), this.borderTopColor = LA(e, bh, s.borderTopColor), this.borderRightColor = LA(e, Ih, s.borderRightColor), this.borderBottomColor = LA(e, _h, s.borderBottomColor), this.borderLeftColor = LA(e, xh, s.borderLeftColor), this.borderTopLeftRadius = LA(e, Th, s.borderTopLeftRadius), this.borderTopRightRadius = LA(e, Sh, s.borderTopRightRadius), this.borderBottomRightRadius = LA(e, Hh, s.borderBottomRightRadius), this.borderBottomLeftRadius = LA(e, Lh, s.borderBottomLeftRadius), this.borderTopStyle = LA(e, Dh, s.borderTopStyle), this.borderRightStyle = LA(e, Rh, s.borderRightStyle), this.borderBottomStyle = LA(e, Oh, s.borderBottomStyle), this.borderLeftStyle = LA(e, Nh, s.borderLeftStyle), this.borderTopWidth = LA(e, kh, s.borderTopWidth), this.borderRightWidth = LA(e, Kh, s.borderRightWidth), this.borderBottomWidth = LA(e, Mh, s.borderBottomWidth), this.borderLeftWidth = LA(e, Ph, s.borderLeftWidth), this.boxShadow = LA(e, Rf, s.boxShadow), this.color = LA(e, Gh, s.color), this.direction = LA(e, Vh, s.direction), this.display = LA(e, Wh, s.display), this.float = LA(e, jh, s.cssFloat), this.fontFamily = LA(e, Uf, s.fontFamily), this.fontSize = LA(e, bf, s.fontSize), this.fontStyle = LA(e, xf, s.fontStyle), this.fontVariant = LA(e, _f, s.fontVariant), this.fontWeight = LA(e, If, s.fontWeight), this.letterSpacing = LA(e, zh, s.letterSpacing), this.lineBreak = LA(e, Jh, s.lineBreak), this.lineHeight = LA(e, Yh, s.lineHeight), this.listStyleImage = LA(e, qh, s.listStyleImage), this.listStylePosition = LA(e, Zh, s.listStylePosition), this.listStyleType = LA(e, Fi, s.listStyleType), this.marginTop = LA(e, $h, s.marginTop), this.marginRight = LA(e, Af, s.marginRight), this.marginBottom = LA(e, ef, s.marginBottom), this.marginLeft = LA(e, tf, s.marginLeft), this.opacity = LA(e, Ff, s.opacity);
        var S = LA(e, rf, s.overflow);
        this.overflowX = S[0], this.overflowY = S[S.length > 1 ? 1 : 0], this.overflowWrap = LA(e, nf, s.overflowWrap), this.paddingTop = LA(e, sf, s.paddingTop), this.paddingRight = LA(e, af, s.paddingRight), this.paddingBottom = LA(e, of, s.paddingBottom), this.paddingLeft = LA(e, lf, s.paddingLeft), this.paintOrder = LA(e, Of, s.paintOrder), this.position = LA(e, cf, s.position), this.textAlign = LA(e, uf, s.textAlign), this.textDecorationColor = LA(e, Ef, (i = s.textDecorationColor) !== null && i !== void 0 ? i : s.color), this.textDecorationLine = LA(e, Qf, (p = s.textDecorationLine) !== null && p !== void 0 ? p : s.textDecoration), this.textShadow = LA(e, hf, s.textShadow), this.textTransform = LA(e, ff, s.textTransform), this.transform = LA(e, df, s.transform), this.transformOrigin = LA(e, mf, s.transformOrigin), this.visibility = LA(e, vf, s.visibility), this.webkitTextStrokeColor = LA(e, Nf, s.webkitTextStrokeColor), this.webkitTextStrokeWidth = LA(e, kf, s.webkitTextStrokeWidth), this.wordBreak = LA(e, yf, s.wordBreak), this.zIndex = LA(e, Cf, s.zIndex);
      }
      return t.prototype.isVisible = function() {
        return this.display > 0 && this.opacity > 0 && this.visibility === 0;
      }, t.prototype.isTransparent = function() {
        return ft(this.backgroundColor);
      }, t.prototype.isTransformed = function() {
        return this.transform !== null;
      }, t.prototype.isPositioned = function() {
        return this.position !== 0;
      }, t.prototype.isPositionedWithZIndex = function() {
        return this.isPositioned() && !this.zIndex.auto;
      }, t.prototype.isFloating = function() {
        return this.float !== 0;
      }, t.prototype.isInlineLevel = function() {
        return oe(this.display, 4) || oe(this.display, 33554432) || oe(this.display, 268435456) || oe(this.display, 536870912) || oe(this.display, 67108864) || oe(this.display, 134217728);
      }, t;
    })(), Mf = /* @__PURE__ */ (function() {
      function t(e, s) {
        this.content = LA(e, Tf, s.content), this.quotes = LA(e, Df, s.quotes);
      }
      return t;
    })(), La = /* @__PURE__ */ (function() {
      function t(e, s) {
        this.counterIncrement = LA(e, Sf, s.counterIncrement), this.counterReset = LA(e, Hf, s.counterReset);
      }
      return t;
    })(), LA = function(t, e, s) {
      var i = new sa(), p = s !== null && typeof s < "u" ? s.toString() : e.initialValue;
      i.write(p);
      var S = new aa(i.read());
      switch (e.type) {
        case 2:
          var K = S.parseComponentValue();
          return e.parse(t, JA(K) ? K.value : e.initialValue);
        case 0:
          return e.parse(t, S.parseComponentValue());
        case 1:
          return e.parse(t, S.parseComponentValues());
        case 4:
          return S.parseComponentValue();
        case 3:
          switch (e.format) {
            case "angle":
              return un.parse(t, S.parseComponentValue());
            case "color":
              return ht.parse(t, S.parseComponentValue());
            case "image":
              return Ci.parse(t, S.parseComponentValue());
            case "length":
              var W = S.parseComponentValue();
              return ut(W) ? W : ue;
            case "length-percentage":
              var X = S.parseComponentValue();
              return se(X) ? X : ue;
            case "time":
              return Sa.parse(t, S.parseComponentValue());
          }
          break;
      }
    }, Pf = "data-html2canvas-debug", Gf = function(t) {
      switch (t.getAttribute(Pf)) {
        case "all":
          return 1;
        case "clone":
          return 2;
        case "parse":
          return 3;
        case "render":
          return 4;
        default:
          return 0;
      }
    }, Ei = function(t, e) {
      var s = Gf(t);
      return s === 1 || e === s;
    }, Me = /* @__PURE__ */ (function() {
      function t(e, s) {
        if (this.context = e, this.textNodes = [], this.elements = [], this.flags = 0, Ei(s, 3)) debugger;
        this.styles = new Kf(e, window.getComputedStyle(s, null)), Ni(s) && (this.styles.animationDuration.some(function(i) {
          return i > 0;
        }) && (s.style.animationDuration = "0s"), this.styles.transform !== null && (s.style.transform = "none")), this.bounds = U(this.context, s), Ei(s, 4) && (this.flags |= 16);
      }
      return t;
    })(), Vf = "AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA=", Da = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Sr = typeof Uint8Array > "u" ? [] : new Uint8Array(256), yn = 0; yn < Da.length; yn++) Sr[Da.charCodeAt(yn)] = yn;
    for (var Wf = function(t) {
      var e = t.length * 0.75, s = t.length, i, p = 0, S, K, W, X;
      t[t.length - 1] === "=" && (e--, t[t.length - 2] === "=" && e--);
      var nA = typeof ArrayBuffer < "u" && typeof Uint8Array < "u" && typeof Uint8Array.prototype.slice < "u" ? new ArrayBuffer(e) : new Array(e), oA = Array.isArray(nA) ? nA : new Uint8Array(nA);
      for (i = 0; i < s; i += 4)
        S = Sr[t.charCodeAt(i)], K = Sr[t.charCodeAt(i + 1)], W = Sr[t.charCodeAt(i + 2)], X = Sr[t.charCodeAt(i + 3)], oA[p++] = S << 2 | K >> 4, oA[p++] = (K & 15) << 4 | W >> 2, oA[p++] = (W & 3) << 6 | X & 63;
      return nA;
    }, Xf = function(t) {
      for (var e = t.length, s = [], i = 0; i < e; i += 2) s.push(t[i + 1] << 8 | t[i]);
      return s;
    }, jf = function(t) {
      for (var e = t.length, s = [], i = 0; i < e; i += 4) s.push(t[i + 3] << 24 | t[i + 2] << 16 | t[i + 1] << 8 | t[i]);
      return s;
    }, _t = 5, Qi = 11, Ui = 2, zf = Qi - _t, Ra = 65536 >> _t, bi = (1 << _t) - 1, Jf = Ra + (1024 >> _t) + 32, Yf = 65536 >> Qi, qf = (1 << zf) - 1, Oa = function(t, e, s) {
      return t.slice ? t.slice(e, s) : new Uint16Array(Array.prototype.slice.call(t, e, s));
    }, Zf = function(t, e, s) {
      return t.slice ? t.slice(e, s) : new Uint32Array(Array.prototype.slice.call(t, e, s));
    }, $f = function(t, e) {
      var s = Wf(t), i = Array.isArray(s) ? jf(s) : new Uint32Array(s), p = Array.isArray(s) ? Xf(s) : new Uint16Array(s), S = 24, K = Oa(p, S / 2, i[4] / 2), W = i[5] === 2 ? Oa(p, (S + i[4]) / 2) : Zf(i, Math.ceil((S + i[4]) / 4));
      return new Ad(i[0], i[1], i[2], i[3], K, W);
    }, Ad = (function() {
      function t(e, s, i, p, S, K) {
        this.initialValue = e, this.errorValue = s, this.highStart = i, this.highValueIndex = p, this.index = S, this.data = K;
      }
      return t.prototype.get = function(e) {
        var s;
        if (e >= 0) {
          if (e < 55296 || e > 56319 && e <= 65535)
            return s = this.index[e >> _t], s = (s << Ui) + (e & bi), this.data[s];
          if (e <= 65535)
            return s = this.index[Ra + (e - 55296 >> _t)], s = (s << Ui) + (e & bi), this.data[s];
          if (e < this.highStart)
            return s = Jf - Yf + (e >> Qi), s = this.index[s], s += e >> _t & qf, s = this.index[s], s = (s << Ui) + (e & bi), this.data[s];
          if (e <= 1114111) return this.data[this.highValueIndex];
        }
        return this.errorValue;
      }, t;
    })(), Na = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", ed = typeof Uint8Array > "u" ? [] : new Uint8Array(256), Cn = 0; Cn < Na.length; Cn++) ed[Na.charCodeAt(Cn)] = Cn;
    var td = 1, Ii = 2, _i = 3, ka = 4, Ka = 5, rd = 7, Ma = 8, xi = 9, Ti = 10, Pa = 11, Ga = 12, Va = 13, Wa = 14, Si = 15, nd = function(t) {
      for (var e = [], s = 0, i = t.length; s < i; ) {
        var p = t.charCodeAt(s++);
        if (p >= 55296 && p <= 56319 && s < i) {
          var S = t.charCodeAt(s++);
          (S & 64512) === 56320 ? e.push(((p & 1023) << 10) + (S & 1023) + 65536) : (e.push(p), s--);
        } else e.push(p);
      }
      return e;
    }, id = function() {
      for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
      if (String.fromCodePoint) return String.fromCodePoint.apply(String, t);
      var s = t.length;
      if (!s) return "";
      for (var i = [], p = -1, S = ""; ++p < s; ) {
        var K = t[p];
        K <= 65535 ? i.push(K) : (K -= 65536, i.push((K >> 10) + 55296, K % 1024 + 56320)), (p + 1 === s || i.length > 16384) && (S += String.fromCharCode.apply(String, i), i.length = 0);
      }
      return S;
    }, sd = $f(Vf), Te = "×", Hi = "÷", ad = function(t) {
      return sd.get(t);
    }, od = function(t, e, s) {
      var i = s - 2, p = e[i], S = e[s - 1], K = e[s];
      if (S === Ii && K === _i) return Te;
      if (S === Ii || S === _i || S === ka || K === Ii || K === _i || K === ka) return Hi;
      if (S === Ma && [
        Ma,
        xi,
        Pa,
        Ga
      ].indexOf(K) !== -1 || (S === Pa || S === xi) && (K === xi || K === Ti) || (S === Ga || S === Ti) && K === Ti || K === Va || K === Ka || K === rd || S === td) return Te;
      if (S === Va && K === Wa) {
        for (; p === Ka; ) p = e[--i];
        if (p === Wa) return Te;
      }
      if (S === Si && K === Si) {
        for (var W = 0; p === Si; )
          W++, p = e[--i];
        if (W % 2 === 0) return Te;
      }
      return Hi;
    }, ld = function(t) {
      var e = nd(t), s = e.length, i = 0, p = 0, S = e.map(ad);
      return { next: function() {
        if (i >= s) return {
          done: !0,
          value: null
        };
        for (var K = Te; i < s && (K = od(e, S, ++i)) === Te; ) ;
        if (K !== Te || i === s) {
          var W = id.apply(null, e.slice(p, i));
          return p = i, {
            value: W,
            done: !1
          };
        }
        return {
          done: !0,
          value: null
        };
      } };
    }, ud = function(t) {
      for (var e = ld(t), s = [], i; !(i = e.next()).done; ) i.value && s.push(i.value.slice());
      return s;
    }, cd = function(t) {
      var e = 123;
      if (t.createRange) {
        var s = t.createRange();
        if (s.getBoundingClientRect) {
          var i = t.createElement("boundtest");
          i.style.height = e + "px", i.style.display = "block", t.body.appendChild(i), s.selectNode(i);
          var p = s.getBoundingClientRect(), S = Math.round(p.height);
          if (t.body.removeChild(i), S === e) return !0;
        }
      }
      return !1;
    }, hd = function(t) {
      var e = t.createElement("boundtest");
      e.style.width = "50px", e.style.display = "block", e.style.fontSize = "12px", e.style.letterSpacing = "0px", e.style.wordSpacing = "0px", t.body.appendChild(e);
      var s = t.createRange();
      e.innerHTML = typeof "".repeat == "function" ? "&#128104;".repeat(10) : "";
      var i = e.firstChild, p = B(i.data).map(function(X) {
        return b(X);
      }), S = 0, K = {}, W = p.every(function(X, nA) {
        s.setStart(i, S), s.setEnd(i, S + X.length);
        var oA = s.getBoundingClientRect();
        S += X.length;
        var cA = oA.x > K.x || oA.y > K.y;
        return K = oA, nA === 0 ? !0 : cA;
      });
      return t.body.removeChild(e), W;
    }, fd = function() {
      return typeof new Image().crossOrigin < "u";
    }, dd = function() {
      return typeof new XMLHttpRequest().responseType == "string";
    }, pd = function(t) {
      var e = new Image(), s = t.createElement("canvas"), i = s.getContext("2d");
      if (!i) return !1;
      e.src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";
      try {
        i.drawImage(e, 0, 0), s.toDataURL();
      } catch {
        return !1;
      }
      return !0;
    }, Xa = function(t) {
      return t[0] === 0 && t[1] === 255 && t[2] === 0 && t[3] === 255;
    }, gd = function(t) {
      var e = t.createElement("canvas"), s = 100;
      e.width = s, e.height = s;
      var i = e.getContext("2d");
      if (!i) return Promise.reject(!1);
      i.fillStyle = "rgb(0, 255, 0)", i.fillRect(0, 0, s, s);
      var p = new Image(), S = e.toDataURL();
      p.src = S;
      var K = Li(s, s, 0, 0, p);
      return i.fillStyle = "red", i.fillRect(0, 0, s, s), ja(K).then(function(W) {
        i.drawImage(W, 0, 0);
        var X = i.getImageData(0, 0, s, s).data;
        i.fillStyle = "red", i.fillRect(0, 0, s, s);
        var nA = t.createElement("div");
        return nA.style.backgroundImage = "url(" + S + ")", nA.style.height = s + "px", Xa(X) ? ja(Li(s, s, 0, 0, nA)) : Promise.reject(!1);
      }).then(function(W) {
        return i.drawImage(W, 0, 0), Xa(i.getImageData(0, 0, s, s).data);
      }).catch(function() {
        return !1;
      });
    }, Li = function(t, e, s, i, p) {
      var S = "http://www.w3.org/2000/svg", K = document.createElementNS(S, "svg"), W = document.createElementNS(S, "foreignObject");
      return K.setAttributeNS(null, "width", t.toString()), K.setAttributeNS(null, "height", e.toString()), W.setAttributeNS(null, "width", "100%"), W.setAttributeNS(null, "height", "100%"), W.setAttributeNS(null, "x", s.toString()), W.setAttributeNS(null, "y", i.toString()), W.setAttributeNS(null, "externalResourcesRequired", "true"), K.appendChild(W), W.appendChild(p), K;
    }, ja = function(t) {
      return new Promise(function(e, s) {
        var i = new Image();
        i.onload = function() {
          return e(i);
        }, i.onerror = s, i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(t));
      });
    }, ce = {
      get SUPPORT_RANGE_BOUNDS() {
        var t = cd(document);
        return Object.defineProperty(ce, "SUPPORT_RANGE_BOUNDS", { value: t }), t;
      },
      get SUPPORT_WORD_BREAKING() {
        var t = ce.SUPPORT_RANGE_BOUNDS && hd(document);
        return Object.defineProperty(ce, "SUPPORT_WORD_BREAKING", { value: t }), t;
      },
      get SUPPORT_SVG_DRAWING() {
        var t = pd(document);
        return Object.defineProperty(ce, "SUPPORT_SVG_DRAWING", { value: t }), t;
      },
      get SUPPORT_FOREIGNOBJECT_DRAWING() {
        var t = typeof Array.from == "function" && typeof window.fetch == "function" ? gd(document) : Promise.resolve(!1);
        return Object.defineProperty(ce, "SUPPORT_FOREIGNOBJECT_DRAWING", { value: t }), t;
      },
      get SUPPORT_CORS_IMAGES() {
        var t = fd();
        return Object.defineProperty(ce, "SUPPORT_CORS_IMAGES", { value: t }), t;
      },
      get SUPPORT_RESPONSE_TYPE() {
        var t = dd();
        return Object.defineProperty(ce, "SUPPORT_RESPONSE_TYPE", { value: t }), t;
      },
      get SUPPORT_CORS_XHR() {
        var t = "withCredentials" in new XMLHttpRequest();
        return Object.defineProperty(ce, "SUPPORT_CORS_XHR", { value: t }), t;
      },
      get SUPPORT_NATIVE_TEXT_SEGMENTATION() {
        var t = !!(typeof Intl < "u" && Intl.Segmenter);
        return Object.defineProperty(ce, "SUPPORT_NATIVE_TEXT_SEGMENTATION", { value: t }), t;
      }
    }, Hr = /* @__PURE__ */ (function() {
      function t(e, s) {
        this.text = e, this.bounds = s;
      }
      return t;
    })(), wd = function(t, e, s, i) {
      var p = vd(e, s), S = [], K = 0;
      return p.forEach(function(W) {
        if (s.textDecorationLine.length || W.trim().length > 0) if (ce.SUPPORT_RANGE_BOUNDS) {
          var X = za(i, K, W.length).getClientRects();
          if (X.length > 1) {
            var nA = Di(W), oA = 0;
            nA.forEach(function(wA) {
              S.push(new Hr(wA, d.fromDOMRectList(t, za(i, oA + K, wA.length).getClientRects()))), oA += wA.length;
            });
          } else S.push(new Hr(W, d.fromDOMRectList(t, X)));
        } else {
          var cA = i.splitText(W.length);
          S.push(new Hr(W, Bd(t, i))), i = cA;
        }
        else ce.SUPPORT_RANGE_BOUNDS || (i = i.splitText(W.length));
        K += W.length;
      }), S;
    }, Bd = function(t, e) {
      var s = e.ownerDocument;
      if (s) {
        var i = s.createElement("html2canvaswrapper");
        i.appendChild(e.cloneNode(!0));
        var p = e.parentNode;
        if (p) {
          p.replaceChild(i, e);
          var S = U(t, i);
          return i.firstChild && p.replaceChild(i.firstChild, i), S;
        }
      }
      return d.EMPTY;
    }, za = function(t, e, s) {
      var i = t.ownerDocument;
      if (!i) throw new Error("Node has no owner document");
      var p = i.createRange();
      return p.setStart(t, e), p.setEnd(t, e + s), p;
    }, Di = function(t) {
      if (ce.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
        var e = new Intl.Segmenter(void 0, { granularity: "grapheme" });
        return Array.from(e.segment(t)).map(function(s) {
          return s.segment;
        });
      }
      return ud(t);
    }, md = function(t, e) {
      if (ce.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
        var s = new Intl.Segmenter(void 0, { granularity: "word" });
        return Array.from(s.segment(t)).map(function(i) {
          return i.segment;
        });
      }
      return Cd(t, e);
    }, vd = function(t, e) {
      return e.letterSpacing !== 0 ? Di(t) : md(t, e);
    }, yd = [
      32,
      160,
      4961,
      65792,
      65793,
      4153,
      4241
    ], Cd = function(t, e) {
      for (var s = Ac(t, {
        lineBreak: e.lineBreak,
        wordBreak: e.overflowWrap === "break-word" ? "break-word" : e.wordBreak
      }), i = [], p, S = function() {
        if (p.value) {
          var K = B(p.value.slice()), W = "";
          K.forEach(function(X) {
            yd.indexOf(X) === -1 ? W += b(X) : (W.length && i.push(W), i.push(b(X)), W = "");
          }), W.length && i.push(W);
        }
      }; !(p = s.next()).done; ) S();
      return i;
    }, Fd = /* @__PURE__ */ (function() {
      function t(e, s, i) {
        this.text = Ed(s.data, i.textTransform), this.textBounds = wd(e, this.text, i, s);
      }
      return t;
    })(), Ed = function(t, e) {
      switch (e) {
        case 1:
          return t.toLowerCase();
        case 3:
          return t.replace(Qd, Ud);
        case 2:
          return t.toUpperCase();
        default:
          return t;
      }
    }, Qd = /(^|\s|:|-|\(|\))([a-z])/g, Ud = function(t, e, s) {
      return t.length > 0 ? e + s.toUpperCase() : t;
    }, Ja = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.src = i.currentSrc || i.src, p.intrinsicWidth = i.naturalWidth, p.intrinsicHeight = i.naturalHeight, p.context.cache.addImage(p.src), p;
      }
      return e;
    })(Me), Ya = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.canvas = i, p.intrinsicWidth = i.width, p.intrinsicHeight = i.height, p;
      }
      return e;
    })(Me), qa = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this, S = new XMLSerializer(), K = U(s, i);
        return i.setAttribute("width", K.width + "px"), i.setAttribute("height", K.height + "px"), p.svg = "data:image/svg+xml," + encodeURIComponent(S.serializeToString(i)), p.intrinsicWidth = i.width.baseVal.value, p.intrinsicHeight = i.height.baseVal.value, p.context.cache.addImage(p.svg), p;
      }
      return e;
    })(Me), Za = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.value = i.value, p;
      }
      return e;
    })(Me), Ri = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.start = i.start, p.reversed = typeof i.reversed == "boolean" && i.reversed === !0, p;
      }
      return e;
    })(Me), bd = [{
      type: 15,
      flags: 0,
      unit: "px",
      number: 3
    }], Id = [{
      type: 16,
      flags: 0,
      number: 50
    }], _d = function(t) {
      return t.width > t.height ? new d(t.left + (t.width - t.height) / 2, t.top, t.height, t.height) : t.width < t.height ? new d(t.left, t.top + (t.height - t.width) / 2, t.width, t.width) : t;
    }, xd = function(t) {
      var e = t.type === Td ? new Array(t.value.length + 1).join("•") : t.value;
      return e.length === 0 ? t.placeholder || "" : e;
    }, Fn = "checkbox", En = "radio", Td = "password", $a = 707406591, Oi = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        switch (p.type = i.type.toLowerCase(), p.checked = i.checked, p.value = xd(i), (p.type === Fn || p.type === En) && (p.styles.backgroundColor = 3739148031, p.styles.borderTopColor = p.styles.borderRightColor = p.styles.borderBottomColor = p.styles.borderLeftColor = 2779096575, p.styles.borderTopWidth = p.styles.borderRightWidth = p.styles.borderBottomWidth = p.styles.borderLeftWidth = 1, p.styles.borderTopStyle = p.styles.borderRightStyle = p.styles.borderBottomStyle = p.styles.borderLeftStyle = 1, p.styles.backgroundClip = [0], p.styles.backgroundOrigin = [0], p.bounds = _d(p.bounds)), p.type) {
          case Fn:
            p.styles.borderTopRightRadius = p.styles.borderTopLeftRadius = p.styles.borderBottomRightRadius = p.styles.borderBottomLeftRadius = bd;
            break;
          case En:
            p.styles.borderTopRightRadius = p.styles.borderTopLeftRadius = p.styles.borderBottomRightRadius = p.styles.borderBottomLeftRadius = Id;
            break;
        }
        return p;
      }
      return e;
    })(Me), Ao = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this, S = i.options[i.selectedIndex || 0];
        return p.value = S && S.text || "", p;
      }
      return e;
    })(Me), eo = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.value = i.value, p;
      }
      return e;
    })(Me), to = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        p.src = i.src, p.width = parseInt(i.width, 10) || 0, p.height = parseInt(i.height, 10) || 0, p.backgroundColor = p.styles.backgroundColor;
        try {
          if (i.contentWindow && i.contentWindow.document && i.contentWindow.document.documentElement) {
            p.tree = no(s, i.contentWindow.document.documentElement);
            var S = i.contentWindow.document.documentElement ? xr(s, getComputedStyle(i.contentWindow.document.documentElement).backgroundColor) : qe.TRANSPARENT, K = i.contentWindow.document.body ? xr(s, getComputedStyle(i.contentWindow.document.body).backgroundColor) : qe.TRANSPARENT;
            p.backgroundColor = ft(S) ? ft(K) ? p.styles.backgroundColor : K : S;
          }
        } catch {
        }
        return p;
      }
      return e;
    })(Me), Sd = [
      "OL",
      "UL",
      "MENU"
    ], Qn = function(t, e, s, i) {
      for (var p = e.firstChild, S = void 0; p; p = S)
        if (S = p.nextSibling, io(p) && p.data.trim().length > 0) s.textNodes.push(new Fd(t, p, s.styles));
        else if (Yt(p)) if (co(p) && p.assignedNodes) p.assignedNodes().forEach(function(W) {
          return Qn(t, W, s, i);
        });
        else {
          var K = ro(t, p);
          K.styles.isVisible() && (Hd(p, K, i) ? K.flags |= 4 : Ld(K.styles) && (K.flags |= 2), Sd.indexOf(p.tagName) !== -1 && (K.flags |= 8), s.elements.push(K), p.slot, p.shadowRoot ? Qn(t, p.shadowRoot, K, i) : !bn(p) && !so(p) && !In(p) && Qn(t, p, K, i));
        }
    }, ro = function(t, e) {
      return Ki(e) ? new Ja(t, e) : ao(e) ? new Ya(t, e) : so(e) ? new qa(t, e) : Dd(e) ? new Za(t, e) : Rd(e) ? new Ri(t, e) : Od(e) ? new Oi(t, e) : In(e) ? new Ao(t, e) : bn(e) ? new eo(t, e) : lo(e) ? new to(t, e) : new Me(t, e);
    }, no = function(t, e) {
      var s = ro(t, e);
      return s.flags |= 4, Qn(t, e, s, s), s;
    }, Hd = function(t, e, s) {
      return e.styles.isPositionedWithZIndex() || e.styles.opacity < 1 || e.styles.isTransformed() || ki(t) && s.styles.isTransparent();
    }, Ld = function(t) {
      return t.isPositioned() || t.isFloating();
    }, io = function(t) {
      return t.nodeType === Node.TEXT_NODE;
    }, Yt = function(t) {
      return t.nodeType === Node.ELEMENT_NODE;
    }, Ni = function(t) {
      return Yt(t) && typeof t.style < "u" && !Un(t);
    }, Un = function(t) {
      return typeof t.className == "object";
    }, Dd = function(t) {
      return t.tagName === "LI";
    }, Rd = function(t) {
      return t.tagName === "OL";
    }, Od = function(t) {
      return t.tagName === "INPUT";
    }, Nd = function(t) {
      return t.tagName === "HTML";
    }, so = function(t) {
      return t.tagName === "svg";
    }, ki = function(t) {
      return t.tagName === "BODY";
    }, ao = function(t) {
      return t.tagName === "CANVAS";
    }, oo = function(t) {
      return t.tagName === "VIDEO";
    }, Ki = function(t) {
      return t.tagName === "IMG";
    }, lo = function(t) {
      return t.tagName === "IFRAME";
    }, uo = function(t) {
      return t.tagName === "STYLE";
    }, kd = function(t) {
      return t.tagName === "SCRIPT";
    }, bn = function(t) {
      return t.tagName === "TEXTAREA";
    }, In = function(t) {
      return t.tagName === "SELECT";
    }, co = function(t) {
      return t.tagName === "SLOT";
    }, ho = function(t) {
      return t.tagName.indexOf("-") > 0;
    }, Kd = (function() {
      function t() {
        this.counters = {};
      }
      return t.prototype.getCounterValue = function(e) {
        var s = this.counters[e];
        return s && s.length ? s[s.length - 1] : 1;
      }, t.prototype.getCounterValues = function(e) {
        var s = this.counters[e];
        return s || [];
      }, t.prototype.pop = function(e) {
        var s = this;
        e.forEach(function(i) {
          return s.counters[i].pop();
        });
      }, t.prototype.parse = function(e) {
        var s = this, i = e.counterIncrement, p = e.counterReset, S = !0;
        i !== null && i.forEach(function(W) {
          var X = s.counters[W.counter];
          X && W.increment !== 0 && (S = !1, X.length || X.push(1), X[Math.max(0, X.length - 1)] += W.increment);
        });
        var K = [];
        return S && p.forEach(function(W) {
          var X = s.counters[W.counter];
          K.push(W.counter), X || (X = s.counters[W.counter] = []), X.push(W.reset);
        }), K;
      }, t;
    })(), fo = {
      integers: [
        1e3,
        900,
        500,
        400,
        100,
        90,
        50,
        40,
        10,
        9,
        5,
        4,
        1
      ],
      values: [
        "M",
        "CM",
        "D",
        "CD",
        "C",
        "XC",
        "L",
        "XL",
        "X",
        "IX",
        "V",
        "IV",
        "I"
      ]
    }, po = {
      integers: [
        9e3,
        8e3,
        7e3,
        6e3,
        5e3,
        4e3,
        3e3,
        2e3,
        1e3,
        900,
        800,
        700,
        600,
        500,
        400,
        300,
        200,
        100,
        90,
        80,
        70,
        60,
        50,
        40,
        30,
        20,
        10,
        9,
        8,
        7,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      values: [
        "Ք",
        "Փ",
        "Ւ",
        "Ց",
        "Ր",
        "Տ",
        "Վ",
        "Ս",
        "Ռ",
        "Ջ",
        "Պ",
        "Չ",
        "Ո",
        "Շ",
        "Ն",
        "Յ",
        "Մ",
        "Ճ",
        "Ղ",
        "Ձ",
        "Հ",
        "Կ",
        "Ծ",
        "Խ",
        "Լ",
        "Ի",
        "Ժ",
        "Թ",
        "Ը",
        "Է",
        "Զ",
        "Ե",
        "Դ",
        "Գ",
        "Բ",
        "Ա"
      ]
    }, Md = {
      integers: [
        1e4,
        9e3,
        8e3,
        7e3,
        6e3,
        5e3,
        4e3,
        3e3,
        2e3,
        1e3,
        400,
        300,
        200,
        100,
        90,
        80,
        70,
        60,
        50,
        40,
        30,
        20,
        19,
        18,
        17,
        16,
        15,
        10,
        9,
        8,
        7,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      values: [
        "י׳",
        "ט׳",
        "ח׳",
        "ז׳",
        "ו׳",
        "ה׳",
        "ד׳",
        "ג׳",
        "ב׳",
        "א׳",
        "ת",
        "ש",
        "ר",
        "ק",
        "צ",
        "פ",
        "ע",
        "ס",
        "נ",
        "מ",
        "ל",
        "כ",
        "יט",
        "יח",
        "יז",
        "טז",
        "טו",
        "י",
        "ט",
        "ח",
        "ז",
        "ו",
        "ה",
        "ד",
        "ג",
        "ב",
        "א"
      ]
    }, Pd = {
      integers: [
        1e4,
        9e3,
        8e3,
        7e3,
        6e3,
        5e3,
        4e3,
        3e3,
        2e3,
        1e3,
        900,
        800,
        700,
        600,
        500,
        400,
        300,
        200,
        100,
        90,
        80,
        70,
        60,
        50,
        40,
        30,
        20,
        10,
        9,
        8,
        7,
        6,
        5,
        4,
        3,
        2,
        1
      ],
      values: [
        "ჵ",
        "ჰ",
        "ჯ",
        "ჴ",
        "ხ",
        "ჭ",
        "წ",
        "ძ",
        "ც",
        "ჩ",
        "შ",
        "ყ",
        "ღ",
        "ქ",
        "ფ",
        "ჳ",
        "ტ",
        "ს",
        "რ",
        "ჟ",
        "პ",
        "ო",
        "ჲ",
        "ნ",
        "მ",
        "ლ",
        "კ",
        "ი",
        "თ",
        "ჱ",
        "ზ",
        "ვ",
        "ე",
        "დ",
        "გ",
        "ბ",
        "ა"
      ]
    }, qt = function(t, e, s, i, p, S) {
      return t < e || t > s ? Dr(t, p, S.length > 0) : i.integers.reduce(function(K, W, X) {
        for (; t >= W; )
          t -= W, K += i.values[X];
        return K;
      }, "") + S;
    }, go = function(t, e, s, i) {
      var p = "";
      do
        s || t--, p = i(t) + p, t /= e;
      while (t * e >= e);
      return p;
    }, ie = function(t, e, s, i, p) {
      var S = s - e + 1;
      return (t < 0 ? "-" : "") + (go(Math.abs(t), S, i, function(K) {
        return b(Math.floor(K % S) + e);
      }) + p);
    }, xt = function(t, e, s) {
      s === void 0 && (s = ". ");
      var i = e.length;
      return go(Math.abs(t), i, !1, function(p) {
        return e[Math.floor(p % i)];
      }) + s;
    }, Zt = 1, pt = 2, gt = 4, Lr = 8, Ze = function(t, e, s, i, p, S) {
      if (t < -9999 || t > 9999) return Dr(t, 4, p.length > 0);
      var K = Math.abs(t), W = p;
      if (K === 0) return e[0] + W;
      for (var X = 0; K > 0 && X <= 4; X++) {
        var nA = K % 10;
        nA === 0 && oe(S, Zt) && W !== "" ? W = e[nA] + W : nA > 1 || nA === 1 && X === 0 || nA === 1 && X === 1 && oe(S, pt) || nA === 1 && X === 1 && oe(S, gt) && t > 100 || nA === 1 && X > 1 && oe(S, Lr) ? W = e[nA] + (X > 0 ? s[X - 1] : "") + W : nA === 1 && X > 0 && (W = s[X - 1] + W), K = Math.floor(K / 10);
      }
      return (t < 0 ? i : "") + W;
    }, wo = "十百千萬", Bo = "拾佰仟萬", mo = "マイナス", Mi = "마이너스", Dr = function(t, e, s) {
      var i = s ? ". " : "", p = s ? "、" : "", S = s ? ", " : "", K = s ? " " : "";
      switch (e) {
        case 0:
          return "•" + K;
        case 1:
          return "◦" + K;
        case 2:
          return "◾" + K;
        case 5:
          var W = ie(t, 48, 57, !0, i);
          return W.length < 4 ? "0" + W : W;
        case 4:
          return xt(t, "〇一二三四五六七八九", p);
        case 6:
          return qt(t, 1, 3999, fo, 3, i).toLowerCase();
        case 7:
          return qt(t, 1, 3999, fo, 3, i);
        case 8:
          return ie(t, 945, 969, !1, i);
        case 9:
          return ie(t, 97, 122, !1, i);
        case 10:
          return ie(t, 65, 90, !1, i);
        case 11:
          return ie(t, 1632, 1641, !0, i);
        case 12:
        case 49:
          return qt(t, 1, 9999, po, 3, i);
        case 35:
          return qt(t, 1, 9999, po, 3, i).toLowerCase();
        case 13:
          return ie(t, 2534, 2543, !0, i);
        case 14:
        case 30:
          return ie(t, 6112, 6121, !0, i);
        case 15:
          return xt(t, "子丑寅卯辰巳午未申酉戌亥", p);
        case 16:
          return xt(t, "甲乙丙丁戊己庚辛壬癸", p);
        case 17:
        case 48:
          return Ze(t, "零一二三四五六七八九", wo, "負", p, pt | gt | Lr);
        case 47:
          return Ze(t, "零壹貳參肆伍陸柒捌玖", Bo, "負", p, Zt | pt | gt | Lr);
        case 42:
          return Ze(t, "零一二三四五六七八九", wo, "负", p, pt | gt | Lr);
        case 41:
          return Ze(t, "零壹贰叁肆伍陆柒捌玖", Bo, "负", p, Zt | pt | gt | Lr);
        case 26:
          return Ze(t, "〇一二三四五六七八九", "十百千万", mo, p, 0);
        case 25:
          return Ze(t, "零壱弐参四伍六七八九", "拾百千万", mo, p, Zt | pt | gt);
        case 31:
          return Ze(t, "영일이삼사오육칠팔구", "십백천만", Mi, S, Zt | pt | gt);
        case 33:
          return Ze(t, "零一二三四五六七八九", "十百千萬", Mi, S, 0);
        case 32:
          return Ze(t, "零壹貳參四五六七八九", "拾百千", Mi, S, Zt | pt | gt);
        case 18:
          return ie(t, 2406, 2415, !0, i);
        case 20:
          return qt(t, 1, 19999, Pd, 3, i);
        case 21:
          return ie(t, 2790, 2799, !0, i);
        case 22:
          return ie(t, 2662, 2671, !0, i);
        case 22:
          return qt(t, 1, 10999, Md, 3, i);
        case 23:
          return xt(t, "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");
        case 24:
          return xt(t, "いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");
        case 27:
          return ie(t, 3302, 3311, !0, i);
        case 28:
          return xt(t, "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン", p);
        case 29:
          return xt(t, "イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス", p);
        case 34:
          return ie(t, 3792, 3801, !0, i);
        case 37:
          return ie(t, 6160, 6169, !0, i);
        case 38:
          return ie(t, 4160, 4169, !0, i);
        case 39:
          return ie(t, 2918, 2927, !0, i);
        case 40:
          return ie(t, 1776, 1785, !0, i);
        case 43:
          return ie(t, 3046, 3055, !0, i);
        case 44:
          return ie(t, 3174, 3183, !0, i);
        case 45:
          return ie(t, 3664, 3673, !0, i);
        case 46:
          return ie(t, 3872, 3881, !0, i);
        default:
          return ie(t, 48, 57, !0, i);
      }
    }, vo = "data-html2canvas-ignore", yo = (function() {
      function t(e, s, i) {
        if (this.context = e, this.options = i, this.scrolledElements = [], this.referenceElement = s, this.counters = new Kd(), this.quoteDepth = 0, !s.ownerDocument) throw new Error("Cloned element does not have an owner document");
        this.documentElement = this.cloneNode(s.ownerDocument.documentElement, !1);
      }
      return t.prototype.toIFrame = function(e, s) {
        var i = this, p = Gd(e, s);
        if (!p.contentWindow) return Promise.reject("Unable to find iframe window");
        var S = e.defaultView.pageXOffset, K = e.defaultView.pageYOffset, W = p.contentWindow, X = W.document, nA = Xd(p).then(function() {
          return f(i, void 0, void 0, function() {
            var oA, cA;
            return a(this, function(wA) {
              switch (wA.label) {
                case 0:
                  return this.scrolledElements.forEach(Yd), W && (W.scrollTo(s.left, s.top), /(iPad|iPhone|iPod)/g.test(navigator.userAgent) && (W.scrollY !== s.top || W.scrollX !== s.left) && (this.context.logger.warn("Unable to restore scroll position for cloned document"), this.context.windowBounds = this.context.windowBounds.add(W.scrollX - s.left, W.scrollY - s.top, 0, 0))), oA = this.options.onclone, cA = this.clonedReferenceElement, typeof cA > "u" ? [2, Promise.reject("Error finding the " + this.referenceElement.nodeName + " in the cloned document")] : X.fonts && X.fonts.ready ? [4, X.fonts.ready] : [3, 2];
                case 1:
                  wA.sent(), wA.label = 2;
                case 2:
                  return /(AppleWebKit)/g.test(navigator.userAgent) ? [4, Wd(X)] : [3, 4];
                case 3:
                  wA.sent(), wA.label = 4;
                case 4:
                  return typeof oA == "function" ? [2, Promise.resolve().then(function() {
                    return oA(X, cA);
                  }).then(function() {
                    return p;
                  })] : [2, p];
              }
            });
          });
        });
        return X.open(), X.write(zd(document.doctype) + "<html></html>"), Jd(this.referenceElement.ownerDocument, S, K), X.replaceChild(X.adoptNode(this.documentElement), X.documentElement), X.close(), nA;
      }, t.prototype.createElementClone = function(e) {
        if (Ei(e, 2)) debugger;
        if (ao(e)) return this.createCanvasClone(e);
        if (oo(e)) return this.createVideoClone(e);
        if (uo(e)) return this.createStyleClone(e);
        var s = e.cloneNode(!1);
        return Ki(s) && (Ki(e) && e.currentSrc && e.currentSrc !== e.src && (s.src = e.currentSrc, s.srcset = ""), s.loading === "lazy" && (s.loading = "eager")), ho(s) ? this.createCustomElementClone(s) : s;
      }, t.prototype.createCustomElementClone = function(e) {
        var s = document.createElement("html2canvascustomelement");
        return Pi(e.style, s), s;
      }, t.prototype.createStyleClone = function(e) {
        try {
          var s = e.sheet;
          if (s && s.cssRules) {
            var i = [].slice.call(s.cssRules, 0).reduce(function(S, K) {
              return K && typeof K.cssText == "string" ? S + K.cssText : S;
            }, ""), p = e.cloneNode(!1);
            return p.textContent = i, p;
          }
        } catch (S) {
          if (this.context.logger.error("Unable to access cssRules property", S), S.name !== "SecurityError") throw S;
        }
        return e.cloneNode(!1);
      }, t.prototype.createCanvasClone = function(e) {
        var s;
        if (this.options.inlineImages && e.ownerDocument) {
          var i = e.ownerDocument.createElement("img");
          try {
            return i.src = e.toDataURL(), i;
          } catch {
            this.context.logger.info("Unable to inline canvas contents, canvas is tainted", e);
          }
        }
        var p = e.cloneNode(!1);
        try {
          p.width = e.width, p.height = e.height;
          var S = e.getContext("2d"), K = p.getContext("2d");
          if (K) if (!this.options.allowTaint && S) K.putImageData(S.getImageData(0, 0, e.width, e.height), 0, 0);
          else {
            var W = (s = e.getContext("webgl2")) !== null && s !== void 0 ? s : e.getContext("webgl");
            if (W) {
              var X = W.getContextAttributes();
              X?.preserveDrawingBuffer === !1 && this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false", e);
            }
            K.drawImage(e, 0, 0);
          }
          return p;
        } catch {
          this.context.logger.info("Unable to clone canvas as it is tainted", e);
        }
        return p;
      }, t.prototype.createVideoClone = function(e) {
        var s = e.ownerDocument.createElement("canvas");
        s.width = e.offsetWidth, s.height = e.offsetHeight;
        var i = s.getContext("2d");
        try {
          return i && (i.drawImage(e, 0, 0, s.width, s.height), this.options.allowTaint || i.getImageData(0, 0, s.width, s.height)), s;
        } catch {
          this.context.logger.info("Unable to clone video as it is tainted", e);
        }
        var p = e.ownerDocument.createElement("canvas");
        return p.width = e.offsetWidth, p.height = e.offsetHeight, p;
      }, t.prototype.appendChildNode = function(e, s, i) {
        (!Yt(s) || !kd(s) && !s.hasAttribute(vo) && (typeof this.options.ignoreElements != "function" || !this.options.ignoreElements(s))) && (!this.options.copyStyles || !Yt(s) || !uo(s)) && e.appendChild(this.cloneNode(s, i));
      }, t.prototype.cloneChildNodes = function(e, s, i) {
        for (var p = this, S = e.shadowRoot ? e.shadowRoot.firstChild : e.firstChild; S; S = S.nextSibling) if (Yt(S) && co(S) && typeof S.assignedNodes == "function") {
          var K = S.assignedNodes();
          K.length && K.forEach(function(W) {
            return p.appendChildNode(s, W, i);
          });
        } else this.appendChildNode(s, S, i);
      }, t.prototype.cloneNode = function(e, s) {
        if (io(e)) return document.createTextNode(e.data);
        if (!e.ownerDocument) return e.cloneNode(!1);
        var i = e.ownerDocument.defaultView;
        if (i && Yt(e) && (Ni(e) || Un(e))) {
          var p = this.createElementClone(e);
          p.style.transitionProperty = "none";
          var S = i.getComputedStyle(e), K = i.getComputedStyle(e, ":before"), W = i.getComputedStyle(e, ":after");
          this.referenceElement === e && Ni(p) && (this.clonedReferenceElement = p), ki(p) && $d(p);
          var X = this.counters.parse(new La(this.context, S)), nA = this.resolvePseudoContent(e, p, K, Rr.BEFORE);
          ho(e) && (s = !0), oo(e) || this.cloneChildNodes(e, p, s), nA && p.insertBefore(nA, p.firstChild);
          var oA = this.resolvePseudoContent(e, p, W, Rr.AFTER);
          return oA && p.appendChild(oA), this.counters.pop(X), (S && (this.options.copyStyles || Un(e)) && !lo(e) || s) && Pi(S, p), (e.scrollTop !== 0 || e.scrollLeft !== 0) && this.scrolledElements.push([
            p,
            e.scrollLeft,
            e.scrollTop
          ]), (bn(e) || In(e)) && (bn(p) || In(p)) && (p.value = e.value), p;
        }
        return e.cloneNode(!1);
      }, t.prototype.resolvePseudoContent = function(e, s, i, p) {
        var S = this;
        if (i) {
          var K = i.content, W = s.ownerDocument;
          if (!(!W || !K || K === "none" || K === "-moz-alt-content" || i.display === "none")) {
            this.counters.parse(new La(this.context, i));
            var X = new Mf(this.context, i), nA = W.createElement("html2canvaspseudoelement");
            Pi(i, nA), X.content.forEach(function(cA) {
              if (cA.type === 0) nA.appendChild(W.createTextNode(cA.value));
              else if (cA.type === 22) {
                var wA = W.createElement("img");
                wA.src = cA.value, wA.style.opacity = "1", nA.appendChild(wA);
              } else if (cA.type === 18) {
                if (cA.name === "attr") {
                  var TA = cA.values.filter(JA);
                  TA.length && nA.appendChild(W.createTextNode(e.getAttribute(TA[0].value) || ""));
                } else if (cA.name === "counter") {
                  var EA = cA.values.filter(zt), IA = EA[0], PA = EA[1];
                  if (IA && JA(IA)) {
                    var OA = S.counters.getCounterValue(IA.value), DA = PA && JA(PA) ? Fi.parse(S.context, PA.value) : 3;
                    nA.appendChild(W.createTextNode(Dr(OA, DA, !1)));
                  }
                } else if (cA.name === "counters") {
                  var $A = cA.values.filter(zt), IA = $A[0], jA = $A[1], PA = $A[2];
                  if (IA && JA(IA)) {
                    var kA = S.counters.getCounterValues(IA.value), HA = PA && JA(PA) ? Fi.parse(S.context, PA.value) : 3, WA = jA && jA.type === 0 ? jA.value : "", XA = kA.map(function(ye) {
                      return Dr(ye, HA, !1);
                    }).join(WA);
                    nA.appendChild(W.createTextNode(XA));
                  }
                }
              } else if (cA.type === 20) switch (cA.value) {
                case "open-quote":
                  nA.appendChild(W.createTextNode(Ha(X.quotes, S.quoteDepth++, !0)));
                  break;
                case "close-quote":
                  nA.appendChild(W.createTextNode(Ha(X.quotes, --S.quoteDepth, !1)));
                  break;
                default:
                  nA.appendChild(W.createTextNode(cA.value));
              }
            }), nA.className = Gi + " " + Vi;
            var oA = p === Rr.BEFORE ? " " + Gi : " " + Vi;
            return Un(s) ? s.className.baseValue += oA : s.className += oA, nA;
          }
        }
      }, t.destroy = function(e) {
        return e.parentNode ? (e.parentNode.removeChild(e), !0) : !1;
      }, t;
    })(), Rr;
    (function(t) {
      t[t.BEFORE = 0] = "BEFORE", t[t.AFTER = 1] = "AFTER";
    })(Rr || (Rr = {}));
    var Gd = function(t, e) {
      var s = t.createElement("iframe");
      return s.className = "html2canvas-container", s.style.visibility = "hidden", s.style.position = "fixed", s.style.left = "-10000px", s.style.top = "0px", s.style.border = "0", s.width = e.width.toString(), s.height = e.height.toString(), s.scrolling = "no", s.setAttribute(vo, "true"), t.body.appendChild(s), s;
    }, Vd = function(t) {
      return new Promise(function(e) {
        if (t.complete) {
          e();
          return;
        }
        if (!t.src) {
          e();
          return;
        }
        t.onload = e, t.onerror = e;
      });
    }, Wd = function(t) {
      return Promise.all([].slice.call(t.images, 0).map(Vd));
    }, Xd = function(t) {
      return new Promise(function(e, s) {
        var i = t.contentWindow;
        if (!i) return s("No window assigned for iframe");
        var p = i.document;
        i.onload = t.onload = function() {
          i.onload = t.onload = null;
          var S = setInterval(function() {
            p.body.childNodes.length > 0 && p.readyState === "complete" && (clearInterval(S), e(t));
          }, 50);
        };
      });
    }, jd = [
      "all",
      "d",
      "content"
    ], Pi = function(t, e) {
      for (var s = t.length - 1; s >= 0; s--) {
        var i = t.item(s);
        jd.indexOf(i) === -1 && e.style.setProperty(i, t.getPropertyValue(i));
      }
      return e;
    }, zd = function(t) {
      var e = "";
      return t && (e += "<!DOCTYPE ", t.name && (e += t.name), t.internalSubset && (e += t.internalSubset), t.publicId && (e += '"' + t.publicId + '"'), t.systemId && (e += '"' + t.systemId + '"'), e += ">"), e;
    }, Jd = function(t, e, s) {
      t && t.defaultView && (e !== t.defaultView.pageXOffset || s !== t.defaultView.pageYOffset) && t.defaultView.scrollTo(e, s);
    }, Yd = function(t) {
      var e = t[0], s = t[1], i = t[2];
      e.scrollLeft = s, e.scrollTop = i;
    }, qd = ":before", Zd = ":after", Gi = "___html2canvas___pseudoelement_before", Vi = "___html2canvas___pseudoelement_after", Co = `{
    content: "" !important;
    display: none !important;
}`, $d = function(t) {
      Ap(t, "." + Gi + qd + Co + `
         .` + Vi + Zd + Co);
    }, Ap = function(t, e) {
      var s = t.ownerDocument;
      if (s) {
        var i = s.createElement("style");
        i.textContent = e, t.appendChild(i);
      }
    }, Fo = (function() {
      function t() {
      }
      return t.getOrigin = function(e) {
        var s = t._link;
        return s ? (s.href = e, s.href = s.href, s.protocol + s.hostname + s.port) : "about:blank";
      }, t.isSameOrigin = function(e) {
        return t.getOrigin(e) === t._origin;
      }, t.setContext = function(e) {
        t._link = e.document.createElement("a"), t._origin = t.getOrigin(e.location.href);
      }, t._origin = "about:blank", t;
    })(), ep = (function() {
      function t(e, s) {
        this.context = e, this._options = s, this._cache = {};
      }
      return t.prototype.addImage = function(e) {
        var s = Promise.resolve();
        return this.has(e) || (Xi(e) || ip(e)) && (this._cache[e] = this.loadImage(e)).catch(function() {
        }), s;
      }, t.prototype.match = function(e) {
        return this._cache[e];
      }, t.prototype.loadImage = function(e) {
        return f(this, void 0, void 0, function() {
          var s, i, p, S, K = this;
          return a(this, function(W) {
            switch (W.label) {
              case 0:
                return s = Fo.isSameOrigin(e), i = !Wi(e) && this._options.useCORS === !0 && ce.SUPPORT_CORS_IMAGES && !s, p = !Wi(e) && !s && !Xi(e) && typeof this._options.proxy == "string" && ce.SUPPORT_CORS_XHR && !i, !s && this._options.allowTaint === !1 && !Wi(e) && !Xi(e) && !p && !i ? [2] : (S = e, p ? [4, this.proxy(S)] : [3, 2]);
              case 1:
                S = W.sent(), W.label = 2;
              case 2:
                return this.context.logger.debug("Added image " + e.substring(0, 256)), [4, new Promise(function(X, nA) {
                  var oA = new Image();
                  oA.onload = function() {
                    return X(oA);
                  }, oA.onerror = nA, (sp(S) || i) && (oA.crossOrigin = "anonymous"), oA.src = S, oA.complete === !0 && setTimeout(function() {
                    return X(oA);
                  }, 500), K._options.imageTimeout > 0 && setTimeout(function() {
                    return nA("Timed out (" + K._options.imageTimeout + "ms) loading image");
                  }, K._options.imageTimeout);
                })];
              case 3:
                return [2, W.sent()];
            }
          });
        });
      }, t.prototype.has = function(e) {
        return typeof this._cache[e] < "u";
      }, t.prototype.keys = function() {
        return Promise.resolve(Object.keys(this._cache));
      }, t.prototype.proxy = function(e) {
        var s = this, i = this._options.proxy;
        if (!i) throw new Error("No proxy defined");
        var p = e.substring(0, 256);
        return new Promise(function(S, K) {
          var W = ce.SUPPORT_RESPONSE_TYPE ? "blob" : "text", X = new XMLHttpRequest();
          X.onload = function() {
            if (X.status === 200) if (W === "text") S(X.response);
            else {
              var cA = new FileReader();
              cA.addEventListener("load", function() {
                return S(cA.result);
              }, !1), cA.addEventListener("error", function(wA) {
                return K(wA);
              }, !1), cA.readAsDataURL(X.response);
            }
            else K("Failed to proxy resource " + p + " with status code " + X.status);
          }, X.onerror = K;
          var nA = i.indexOf("?") > -1 ? "&" : "?";
          if (X.open("GET", "" + i + nA + "url=" + encodeURIComponent(e) + "&responseType=" + W), W !== "text" && X instanceof XMLHttpRequest && (X.responseType = W), s._options.imageTimeout) {
            var oA = s._options.imageTimeout;
            X.timeout = oA, X.ontimeout = function() {
              return K("Timed out (" + oA + "ms) proxying " + p);
            };
          }
          X.send();
        });
      }, t;
    })(), tp = /^data:image\/svg\+xml/i, rp = /^data:image\/.*;base64,/i, np = /^data:image\/.*/i, ip = function(t) {
      return ce.SUPPORT_SVG_DRAWING || !ap(t);
    }, Wi = function(t) {
      return np.test(t);
    }, sp = function(t) {
      return rp.test(t);
    }, Xi = function(t) {
      return t.substr(0, 4) === "blob";
    }, ap = function(t) {
      return t.substr(-3).toLowerCase() === "svg" || tp.test(t);
    }, SA = (function() {
      function t(e, s) {
        this.type = 0, this.x = e, this.y = s;
      }
      return t.prototype.add = function(e, s) {
        return new t(this.x + e, this.y + s);
      }, t;
    })(), $t = function(t, e, s) {
      return new SA(t.x + (e.x - t.x) * s, t.y + (e.y - t.y) * s);
    }, _n = (function() {
      function t(e, s, i, p) {
        this.type = 1, this.start = e, this.startControl = s, this.endControl = i, this.end = p;
      }
      return t.prototype.subdivide = function(e, s) {
        var i = $t(this.start, this.startControl, e), p = $t(this.startControl, this.endControl, e), S = $t(this.endControl, this.end, e), K = $t(i, p, e), W = $t(p, S, e), X = $t(K, W, e);
        return s ? new t(this.start, i, K, X) : new t(X, W, S, this.end);
      }, t.prototype.add = function(e, s) {
        return new t(this.start.add(e, s), this.startControl.add(e, s), this.endControl.add(e, s), this.end.add(e, s));
      }, t.prototype.reverse = function() {
        return new t(this.end, this.endControl, this.startControl, this.start);
      }, t;
    })(), Se = function(t) {
      return t.type === 1;
    }, op = /* @__PURE__ */ (function() {
      function t(e) {
        var s = e.styles, i = e.bounds, p = _r(s.borderTopLeftRadius, i.width, i.height), S = p[0], K = p[1], W = _r(s.borderTopRightRadius, i.width, i.height), X = W[0], nA = W[1], oA = _r(s.borderBottomRightRadius, i.width, i.height), cA = oA[0], wA = oA[1], TA = _r(s.borderBottomLeftRadius, i.width, i.height), EA = TA[0], IA = TA[1], PA = [];
        PA.push((S + X) / i.width), PA.push((EA + cA) / i.width), PA.push((K + IA) / i.height), PA.push((nA + wA) / i.height);
        var OA = Math.max.apply(Math, PA);
        OA > 1 && (S /= OA, K /= OA, X /= OA, nA /= OA, cA /= OA, wA /= OA, EA /= OA, IA /= OA);
        var DA = i.width - X, $A = i.height - wA, jA = i.width - cA, kA = i.height - IA, HA = s.borderTopWidth, WA = s.borderRightWidth, XA = s.borderBottomWidth, KA = s.borderLeftWidth, ae = ZA(s.paddingTop, e.bounds.width), ye = ZA(s.paddingRight, e.bounds.width), Ie = ZA(s.paddingBottom, e.bounds.width), YA = ZA(s.paddingLeft, e.bounds.width);
        this.topLeftBorderDoubleOuterBox = S > 0 || K > 0 ? ee(i.left + KA / 3, i.top + HA / 3, S - KA / 3, K - HA / 3, zA.TOP_LEFT) : new SA(i.left + KA / 3, i.top + HA / 3), this.topRightBorderDoubleOuterBox = S > 0 || K > 0 ? ee(i.left + DA, i.top + HA / 3, X - WA / 3, nA - HA / 3, zA.TOP_RIGHT) : new SA(i.left + i.width - WA / 3, i.top + HA / 3), this.bottomRightBorderDoubleOuterBox = cA > 0 || wA > 0 ? ee(i.left + jA, i.top + $A, cA - WA / 3, wA - XA / 3, zA.BOTTOM_RIGHT) : new SA(i.left + i.width - WA / 3, i.top + i.height - XA / 3), this.bottomLeftBorderDoubleOuterBox = EA > 0 || IA > 0 ? ee(i.left + KA / 3, i.top + kA, EA - KA / 3, IA - XA / 3, zA.BOTTOM_LEFT) : new SA(i.left + KA / 3, i.top + i.height - XA / 3), this.topLeftBorderDoubleInnerBox = S > 0 || K > 0 ? ee(i.left + KA * 2 / 3, i.top + HA * 2 / 3, S - KA * 2 / 3, K - HA * 2 / 3, zA.TOP_LEFT) : new SA(i.left + KA * 2 / 3, i.top + HA * 2 / 3), this.topRightBorderDoubleInnerBox = S > 0 || K > 0 ? ee(i.left + DA, i.top + HA * 2 / 3, X - WA * 2 / 3, nA - HA * 2 / 3, zA.TOP_RIGHT) : new SA(i.left + i.width - WA * 2 / 3, i.top + HA * 2 / 3), this.bottomRightBorderDoubleInnerBox = cA > 0 || wA > 0 ? ee(i.left + jA, i.top + $A, cA - WA * 2 / 3, wA - XA * 2 / 3, zA.BOTTOM_RIGHT) : new SA(i.left + i.width - WA * 2 / 3, i.top + i.height - XA * 2 / 3), this.bottomLeftBorderDoubleInnerBox = EA > 0 || IA > 0 ? ee(i.left + KA * 2 / 3, i.top + kA, EA - KA * 2 / 3, IA - XA * 2 / 3, zA.BOTTOM_LEFT) : new SA(i.left + KA * 2 / 3, i.top + i.height - XA * 2 / 3), this.topLeftBorderStroke = S > 0 || K > 0 ? ee(i.left + KA / 2, i.top + HA / 2, S - KA / 2, K - HA / 2, zA.TOP_LEFT) : new SA(i.left + KA / 2, i.top + HA / 2), this.topRightBorderStroke = S > 0 || K > 0 ? ee(i.left + DA, i.top + HA / 2, X - WA / 2, nA - HA / 2, zA.TOP_RIGHT) : new SA(i.left + i.width - WA / 2, i.top + HA / 2), this.bottomRightBorderStroke = cA > 0 || wA > 0 ? ee(i.left + jA, i.top + $A, cA - WA / 2, wA - XA / 2, zA.BOTTOM_RIGHT) : new SA(i.left + i.width - WA / 2, i.top + i.height - XA / 2), this.bottomLeftBorderStroke = EA > 0 || IA > 0 ? ee(i.left + KA / 2, i.top + kA, EA - KA / 2, IA - XA / 2, zA.BOTTOM_LEFT) : new SA(i.left + KA / 2, i.top + i.height - XA / 2), this.topLeftBorderBox = S > 0 || K > 0 ? ee(i.left, i.top, S, K, zA.TOP_LEFT) : new SA(i.left, i.top), this.topRightBorderBox = X > 0 || nA > 0 ? ee(i.left + DA, i.top, X, nA, zA.TOP_RIGHT) : new SA(i.left + i.width, i.top), this.bottomRightBorderBox = cA > 0 || wA > 0 ? ee(i.left + jA, i.top + $A, cA, wA, zA.BOTTOM_RIGHT) : new SA(i.left + i.width, i.top + i.height), this.bottomLeftBorderBox = EA > 0 || IA > 0 ? ee(i.left, i.top + kA, EA, IA, zA.BOTTOM_LEFT) : new SA(i.left, i.top + i.height), this.topLeftPaddingBox = S > 0 || K > 0 ? ee(i.left + KA, i.top + HA, Math.max(0, S - KA), Math.max(0, K - HA), zA.TOP_LEFT) : new SA(i.left + KA, i.top + HA), this.topRightPaddingBox = X > 0 || nA > 0 ? ee(i.left + Math.min(DA, i.width - WA), i.top + HA, DA > i.width + WA ? 0 : Math.max(0, X - WA), Math.max(0, nA - HA), zA.TOP_RIGHT) : new SA(i.left + i.width - WA, i.top + HA), this.bottomRightPaddingBox = cA > 0 || wA > 0 ? ee(i.left + Math.min(jA, i.width - KA), i.top + Math.min($A, i.height - XA), Math.max(0, cA - WA), Math.max(0, wA - XA), zA.BOTTOM_RIGHT) : new SA(i.left + i.width - WA, i.top + i.height - XA), this.bottomLeftPaddingBox = EA > 0 || IA > 0 ? ee(i.left + KA, i.top + Math.min(kA, i.height - XA), Math.max(0, EA - KA), Math.max(0, IA - XA), zA.BOTTOM_LEFT) : new SA(i.left + KA, i.top + i.height - XA), this.topLeftContentBox = S > 0 || K > 0 ? ee(i.left + KA + YA, i.top + HA + ae, Math.max(0, S - (KA + YA)), Math.max(0, K - (HA + ae)), zA.TOP_LEFT) : new SA(i.left + KA + YA, i.top + HA + ae), this.topRightContentBox = X > 0 || nA > 0 ? ee(i.left + Math.min(DA, i.width + KA + YA), i.top + HA + ae, DA > i.width + KA + YA ? 0 : X - KA + YA, nA - (HA + ae), zA.TOP_RIGHT) : new SA(i.left + i.width - (WA + ye), i.top + HA + ae), this.bottomRightContentBox = cA > 0 || wA > 0 ? ee(i.left + Math.min(jA, i.width - (KA + YA)), i.top + Math.min($A, i.height + HA + ae), Math.max(0, cA - (WA + ye)), wA - (XA + Ie), zA.BOTTOM_RIGHT) : new SA(i.left + i.width - (WA + ye), i.top + i.height - (XA + Ie)), this.bottomLeftContentBox = EA > 0 || IA > 0 ? ee(i.left + KA + YA, i.top + kA, Math.max(0, EA - (KA + YA)), IA - (XA + Ie), zA.BOTTOM_LEFT) : new SA(i.left + KA + YA, i.top + i.height - (XA + Ie));
      }
      return t;
    })(), zA;
    (function(t) {
      t[t.TOP_LEFT = 0] = "TOP_LEFT", t[t.TOP_RIGHT = 1] = "TOP_RIGHT", t[t.BOTTOM_RIGHT = 2] = "BOTTOM_RIGHT", t[t.BOTTOM_LEFT = 3] = "BOTTOM_LEFT";
    })(zA || (zA = {}));
    var ee = function(t, e, s, i, p) {
      var S = 4 * ((Math.sqrt(2) - 1) / 3), K = s * S, W = i * S, X = t + s, nA = e + i;
      switch (p) {
        case zA.TOP_LEFT:
          return new _n(new SA(t, nA), new SA(t, nA - W), new SA(X - K, e), new SA(X, e));
        case zA.TOP_RIGHT:
          return new _n(new SA(t, e), new SA(t + K, e), new SA(X, nA - W), new SA(X, nA));
        case zA.BOTTOM_RIGHT:
          return new _n(new SA(X, e), new SA(X, e + W), new SA(t + K, nA), new SA(t, nA));
        case zA.BOTTOM_LEFT:
        default:
          return new _n(new SA(X, nA), new SA(X - K, nA), new SA(t, e + W), new SA(t, e));
      }
    }, xn = function(t) {
      return [
        t.topLeftBorderBox,
        t.topRightBorderBox,
        t.bottomRightBorderBox,
        t.bottomLeftBorderBox
      ];
    }, lp = function(t) {
      return [
        t.topLeftContentBox,
        t.topRightContentBox,
        t.bottomRightContentBox,
        t.bottomLeftContentBox
      ];
    }, Tn = function(t) {
      return [
        t.topLeftPaddingBox,
        t.topRightPaddingBox,
        t.bottomRightPaddingBox,
        t.bottomLeftPaddingBox
      ];
    }, up = /* @__PURE__ */ (function() {
      function t(e, s, i) {
        this.offsetX = e, this.offsetY = s, this.matrix = i, this.type = 0, this.target = 6;
      }
      return t;
    })(), Sn = /* @__PURE__ */ (function() {
      function t(e, s) {
        this.path = e, this.target = s, this.type = 1;
      }
      return t;
    })(), cp = /* @__PURE__ */ (function() {
      function t(e) {
        this.opacity = e, this.type = 2, this.target = 6;
      }
      return t;
    })(), hp = function(t) {
      return t.type === 0;
    }, Eo = function(t) {
      return t.type === 1;
    }, fp = function(t) {
      return t.type === 2;
    }, Qo = function(t, e) {
      return t.length === e.length ? t.some(function(s, i) {
        return s === e[i];
      }) : !1;
    }, dp = function(t, e, s, i, p) {
      return t.map(function(S, K) {
        switch (K) {
          case 0:
            return S.add(e, s);
          case 1:
            return S.add(e + i, s);
          case 2:
            return S.add(e + i, s + p);
          case 3:
            return S.add(e, s + p);
        }
        return S;
      });
    }, Uo = /* @__PURE__ */ (function() {
      function t(e) {
        this.element = e, this.inlineLevel = [], this.nonInlineLevel = [], this.negativeZIndex = [], this.zeroOrAutoZIndexOrTransformedOrOpacity = [], this.positiveZIndex = [], this.nonPositionedFloats = [], this.nonPositionedInlineLevel = [];
      }
      return t;
    })(), bo = (function() {
      function t(e, s) {
        if (this.container = e, this.parent = s, this.effects = [], this.curves = new op(this.container), this.container.styles.opacity < 1 && this.effects.push(new cp(this.container.styles.opacity)), this.container.styles.transform !== null) {
          var i = this.container.bounds.left + this.container.styles.transformOrigin[0].number, p = this.container.bounds.top + this.container.styles.transformOrigin[1].number, S = this.container.styles.transform;
          this.effects.push(new up(i, p, S));
        }
        if (this.container.styles.overflowX !== 0) {
          var K = xn(this.curves), W = Tn(this.curves);
          Qo(K, W) ? this.effects.push(new Sn(K, 6)) : (this.effects.push(new Sn(K, 2)), this.effects.push(new Sn(W, 4)));
        }
      }
      return t.prototype.getEffects = function(e) {
        for (var s = [2, 3].indexOf(this.container.styles.position) === -1, i = this.parent, p = this.effects.slice(0); i; ) {
          var S = i.effects.filter(function(X) {
            return !Eo(X);
          });
          if (s || i.container.styles.position !== 0 || !i.parent) {
            if (p.unshift.apply(p, S), s = [2, 3].indexOf(i.container.styles.position) === -1, i.container.styles.overflowX !== 0) {
              var K = xn(i.curves), W = Tn(i.curves);
              Qo(K, W) || p.unshift(new Sn(W, 6));
            }
          } else p.unshift.apply(p, S);
          i = i.parent;
        }
        return p.filter(function(X) {
          return oe(X.target, e);
        });
      }, t;
    })(), ji = function(t, e, s, i) {
      t.container.elements.forEach(function(p) {
        var S = oe(p.flags, 4), K = oe(p.flags, 2), W = new bo(p, t);
        oe(p.styles.display, 2048) && i.push(W);
        var X = oe(p.flags, 8) ? [] : i;
        if (S || K) {
          var nA = S || p.styles.isPositioned() ? s : e, oA = new Uo(W);
          if (p.styles.isPositioned() || p.styles.opacity < 1 || p.styles.isTransformed()) {
            var cA = p.styles.zIndex.order;
            if (cA < 0) {
              var wA = 0;
              nA.negativeZIndex.some(function(EA, IA) {
                return cA > EA.element.container.styles.zIndex.order ? (wA = IA, !1) : wA > 0;
              }), nA.negativeZIndex.splice(wA, 0, oA);
            } else if (cA > 0) {
              var TA = 0;
              nA.positiveZIndex.some(function(EA, IA) {
                return cA >= EA.element.container.styles.zIndex.order ? (TA = IA + 1, !1) : TA > 0;
              }), nA.positiveZIndex.splice(TA, 0, oA);
            } else nA.zeroOrAutoZIndexOrTransformedOrOpacity.push(oA);
          } else p.styles.isFloating() ? nA.nonPositionedFloats.push(oA) : nA.nonPositionedInlineLevel.push(oA);
          ji(W, oA, S ? oA : s, X);
        } else
          p.styles.isInlineLevel() ? e.inlineLevel.push(W) : e.nonInlineLevel.push(W), ji(W, e, s, X);
        oe(p.flags, 8) && Io(p, X);
      });
    }, Io = function(t, e) {
      for (var s = t instanceof Ri ? t.start : 1, i = t instanceof Ri ? t.reversed : !1, p = 0; p < e.length; p++) {
        var S = e[p];
        S.container instanceof Za && typeof S.container.value == "number" && S.container.value !== 0 && (s = S.container.value), S.listValue = Dr(s, S.container.styles.listStyleType, !0), s += i ? -1 : 1;
      }
    }, pp = function(t) {
      var e = new bo(t, null), s = new Uo(e), i = [];
      return ji(e, s, s, i), Io(e.container, i), s;
    }, _o = function(t, e) {
      switch (e) {
        case 0:
          return He(t.topLeftBorderBox, t.topLeftPaddingBox, t.topRightBorderBox, t.topRightPaddingBox);
        case 1:
          return He(t.topRightBorderBox, t.topRightPaddingBox, t.bottomRightBorderBox, t.bottomRightPaddingBox);
        case 2:
          return He(t.bottomRightBorderBox, t.bottomRightPaddingBox, t.bottomLeftBorderBox, t.bottomLeftPaddingBox);
        default:
          return He(t.bottomLeftBorderBox, t.bottomLeftPaddingBox, t.topLeftBorderBox, t.topLeftPaddingBox);
      }
    }, gp = function(t, e) {
      switch (e) {
        case 0:
          return He(t.topLeftBorderBox, t.topLeftBorderDoubleOuterBox, t.topRightBorderBox, t.topRightBorderDoubleOuterBox);
        case 1:
          return He(t.topRightBorderBox, t.topRightBorderDoubleOuterBox, t.bottomRightBorderBox, t.bottomRightBorderDoubleOuterBox);
        case 2:
          return He(t.bottomRightBorderBox, t.bottomRightBorderDoubleOuterBox, t.bottomLeftBorderBox, t.bottomLeftBorderDoubleOuterBox);
        default:
          return He(t.bottomLeftBorderBox, t.bottomLeftBorderDoubleOuterBox, t.topLeftBorderBox, t.topLeftBorderDoubleOuterBox);
      }
    }, wp = function(t, e) {
      switch (e) {
        case 0:
          return He(t.topLeftBorderDoubleInnerBox, t.topLeftPaddingBox, t.topRightBorderDoubleInnerBox, t.topRightPaddingBox);
        case 1:
          return He(t.topRightBorderDoubleInnerBox, t.topRightPaddingBox, t.bottomRightBorderDoubleInnerBox, t.bottomRightPaddingBox);
        case 2:
          return He(t.bottomRightBorderDoubleInnerBox, t.bottomRightPaddingBox, t.bottomLeftBorderDoubleInnerBox, t.bottomLeftPaddingBox);
        default:
          return He(t.bottomLeftBorderDoubleInnerBox, t.bottomLeftPaddingBox, t.topLeftBorderDoubleInnerBox, t.topLeftPaddingBox);
      }
    }, Bp = function(t, e) {
      switch (e) {
        case 0:
          return Hn(t.topLeftBorderStroke, t.topRightBorderStroke);
        case 1:
          return Hn(t.topRightBorderStroke, t.bottomRightBorderStroke);
        case 2:
          return Hn(t.bottomRightBorderStroke, t.bottomLeftBorderStroke);
        default:
          return Hn(t.bottomLeftBorderStroke, t.topLeftBorderStroke);
      }
    }, Hn = function(t, e) {
      var s = [];
      return Se(t) ? s.push(t.subdivide(0.5, !1)) : s.push(t), Se(e) ? s.push(e.subdivide(0.5, !0)) : s.push(e), s;
    }, He = function(t, e, s, i) {
      var p = [];
      return Se(t) ? p.push(t.subdivide(0.5, !1)) : p.push(t), Se(s) ? p.push(s.subdivide(0.5, !0)) : p.push(s), Se(i) ? p.push(i.subdivide(0.5, !0).reverse()) : p.push(i), Se(e) ? p.push(e.subdivide(0.5, !1).reverse()) : p.push(e), p;
    }, xo = function(t) {
      var e = t.bounds, s = t.styles;
      return e.add(s.borderLeftWidth, s.borderTopWidth, -(s.borderRightWidth + s.borderLeftWidth), -(s.borderTopWidth + s.borderBottomWidth));
    }, Ln = function(t) {
      var e = t.styles, s = t.bounds, i = ZA(e.paddingLeft, s.width), p = ZA(e.paddingRight, s.width), S = ZA(e.paddingTop, s.width), K = ZA(e.paddingBottom, s.width);
      return s.add(i + e.borderLeftWidth, S + e.borderTopWidth, -(e.borderRightWidth + e.borderLeftWidth + i + p), -(e.borderTopWidth + e.borderBottomWidth + S + K));
    }, mp = function(t, e) {
      return t === 0 ? e.bounds : t === 2 ? Ln(e) : xo(e);
    }, vp = function(t, e) {
      return t === 0 ? e.bounds : t === 2 ? Ln(e) : xo(e);
    }, zi = function(t, e, s) {
      var i = mp(er(t.styles.backgroundOrigin, e), t), p = vp(er(t.styles.backgroundClip, e), t), S = yp(er(t.styles.backgroundSize, e), s, i), K = S[0], W = S[1], X = _r(er(t.styles.backgroundPosition, e), i.width - K, i.height - W);
      return [
        Cp(er(t.styles.backgroundRepeat, e), X, S, i, p),
        Math.round(i.left + X[0]),
        Math.round(i.top + X[1]),
        K,
        W
      ];
    }, Ar = function(t) {
      return JA(t) && t.value === Jt.AUTO;
    }, Dn = function(t) {
      return typeof t == "number";
    }, yp = function(t, e, s) {
      var i = e[0], p = e[1], S = e[2], K = t[0], W = t[1];
      if (!K) return [0, 0];
      if (se(K) && W && se(W)) return [ZA(K, s.width), ZA(W, s.height)];
      var X = Dn(S);
      if (JA(K) && (K.value === Jt.CONTAIN || K.value === Jt.COVER))
        return Dn(S) ? s.width / s.height < S != (K.value === Jt.COVER) ? [s.width, s.width / S] : [s.height * S, s.height] : [s.width, s.height];
      var nA = Dn(i), oA = Dn(p), cA = nA || oA;
      if (Ar(K) && (!W || Ar(W)))
        return nA && oA ? [i, p] : !X && !cA ? [s.width, s.height] : cA && X ? [nA ? i : p * S, oA ? p : i / S] : [nA ? i : s.width, oA ? p : s.height];
      if (X) {
        var wA = 0, TA = 0;
        return se(K) ? wA = ZA(K, s.width) : se(W) && (TA = ZA(W, s.height)), Ar(K) ? wA = TA * S : (!W || Ar(W)) && (TA = wA / S), [wA, TA];
      }
      var EA = null, IA = null;
      if (se(K) ? EA = ZA(K, s.width) : W && se(W) && (IA = ZA(W, s.height)), EA !== null && (!W || Ar(W)) && (IA = nA && oA ? EA / i * p : s.height), IA !== null && Ar(K) && (EA = nA && oA ? IA / p * i : s.width), EA !== null && IA !== null) return [EA, IA];
      throw new Error("Unable to calculate background-size for element");
    }, er = function(t, e) {
      var s = t[e];
      return typeof s > "u" ? t[0] : s;
    }, Cp = function(t, e, s, i, p) {
      var S = e[0], K = e[1], W = s[0], X = s[1];
      switch (t) {
        case 2:
          return [
            new SA(Math.round(i.left), Math.round(i.top + K)),
            new SA(Math.round(i.left + i.width), Math.round(i.top + K)),
            new SA(Math.round(i.left + i.width), Math.round(X + i.top + K)),
            new SA(Math.round(i.left), Math.round(X + i.top + K))
          ];
        case 3:
          return [
            new SA(Math.round(i.left + S), Math.round(i.top)),
            new SA(Math.round(i.left + S + W), Math.round(i.top)),
            new SA(Math.round(i.left + S + W), Math.round(i.height + i.top)),
            new SA(Math.round(i.left + S), Math.round(i.height + i.top))
          ];
        case 1:
          return [
            new SA(Math.round(i.left + S), Math.round(i.top + K)),
            new SA(Math.round(i.left + S + W), Math.round(i.top + K)),
            new SA(Math.round(i.left + S + W), Math.round(i.top + K + X)),
            new SA(Math.round(i.left + S), Math.round(i.top + K + X))
          ];
        default:
          return [
            new SA(Math.round(p.left), Math.round(p.top)),
            new SA(Math.round(p.left + p.width), Math.round(p.top)),
            new SA(Math.round(p.left + p.width), Math.round(p.height + p.top)),
            new SA(Math.round(p.left), Math.round(p.height + p.top))
          ];
      }
    }, Fp = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", To = "Hidden Text", Ep = (function() {
      function t(e) {
        this._data = {}, this._document = e;
      }
      return t.prototype.parseMetrics = function(e, s) {
        var i = this._document.createElement("div"), p = this._document.createElement("img"), S = this._document.createElement("span"), K = this._document.body;
        i.style.visibility = "hidden", i.style.fontFamily = e, i.style.fontSize = s, i.style.margin = "0", i.style.padding = "0", i.style.whiteSpace = "nowrap", K.appendChild(i), p.src = Fp, p.width = 1, p.height = 1, p.style.margin = "0", p.style.padding = "0", p.style.verticalAlign = "baseline", S.style.fontFamily = e, S.style.fontSize = s, S.style.margin = "0", S.style.padding = "0", S.appendChild(this._document.createTextNode(To)), i.appendChild(S), i.appendChild(p);
        var W = p.offsetTop - S.offsetTop + 2;
        i.removeChild(S), i.appendChild(this._document.createTextNode(To)), i.style.lineHeight = "normal", p.style.verticalAlign = "super";
        var X = p.offsetTop - i.offsetTop + 2;
        return K.removeChild(i), {
          baseline: W,
          middle: X
        };
      }, t.prototype.getMetrics = function(e, s) {
        var i = e + " " + s;
        return typeof this._data[i] > "u" && (this._data[i] = this.parseMetrics(e, s)), this._data[i];
      }, t;
    })(), So = /* @__PURE__ */ (function() {
      function t(e, s) {
        this.context = e, this.options = s;
      }
      return t;
    })(), Qp = 1e4, Up = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p._activeEffects = [], p.canvas = i.canvas ? i.canvas : document.createElement("canvas"), p.ctx = p.canvas.getContext("2d"), i.canvas || (p.canvas.width = Math.floor(i.width * i.scale), p.canvas.height = Math.floor(i.height * i.scale), p.canvas.style.width = i.width + "px", p.canvas.style.height = i.height + "px"), p.fontMetrics = new Ep(document), p.ctx.scale(p.options.scale, p.options.scale), p.ctx.translate(-i.x, -i.y), p.ctx.textBaseline = "bottom", p._activeEffects = [], p.context.logger.debug("Canvas renderer initialized (" + i.width + "x" + i.height + ") with scale " + i.scale), p;
      }
      return e.prototype.applyEffects = function(s) {
        for (var i = this; this._activeEffects.length; ) this.popEffect();
        s.forEach(function(p) {
          return i.applyEffect(p);
        });
      }, e.prototype.applyEffect = function(s) {
        this.ctx.save(), fp(s) && (this.ctx.globalAlpha = s.opacity), hp(s) && (this.ctx.translate(s.offsetX, s.offsetY), this.ctx.transform(s.matrix[0], s.matrix[1], s.matrix[2], s.matrix[3], s.matrix[4], s.matrix[5]), this.ctx.translate(-s.offsetX, -s.offsetY)), Eo(s) && (this.path(s.path), this.ctx.clip()), this._activeEffects.push(s);
      }, e.prototype.popEffect = function() {
        this._activeEffects.pop(), this.ctx.restore();
      }, e.prototype.renderStack = function(s) {
        return f(this, void 0, void 0, function() {
          var i;
          return a(this, function(p) {
            switch (p.label) {
              case 0:
                return i = s.element.container.styles, i.isVisible() ? [4, this.renderStackContent(s)] : [3, 2];
              case 1:
                p.sent(), p.label = 2;
              case 2:
                return [2];
            }
          });
        });
      }, e.prototype.renderNode = function(s) {
        return f(this, void 0, void 0, function() {
          return a(this, function(i) {
            switch (i.label) {
              case 0:
                if (oe(s.container.flags, 16)) debugger;
                return s.container.styles.isVisible() ? [4, this.renderNodeBackgroundAndBorders(s)] : [3, 3];
              case 1:
                return i.sent(), [4, this.renderNodeContent(s)];
              case 2:
                i.sent(), i.label = 3;
              case 3:
                return [2];
            }
          });
        });
      }, e.prototype.renderTextWithLetterSpacing = function(s, i, p) {
        var S = this;
        i === 0 ? this.ctx.fillText(s.text, s.bounds.left, s.bounds.top + p) : Di(s.text).reduce(function(K, W) {
          return S.ctx.fillText(W, K, s.bounds.top + p), K + S.ctx.measureText(W).width;
        }, s.bounds.left);
      }, e.prototype.createFontStyle = function(s) {
        var i = s.fontVariant.filter(function(K) {
          return K === "normal" || K === "small-caps";
        }).join(""), p = Tp(s.fontFamily).join(", "), S = Ir(s.fontSize) ? "" + s.fontSize.number + s.fontSize.unit : s.fontSize.number + "px";
        return [
          [
            s.fontStyle,
            i,
            s.fontWeight,
            S,
            p
          ].join(" "),
          p,
          S
        ];
      }, e.prototype.renderTextNode = function(s, i) {
        return f(this, void 0, void 0, function() {
          var p, S, K, W, X, nA, oA, cA, wA = this;
          return a(this, function(TA) {
            return p = this.createFontStyle(i), S = p[0], K = p[1], W = p[2], this.ctx.font = S, this.ctx.direction = i.direction === 1 ? "rtl" : "ltr", this.ctx.textAlign = "left", this.ctx.textBaseline = "alphabetic", X = this.fontMetrics.getMetrics(K, W), nA = X.baseline, oA = X.middle, cA = i.paintOrder, s.textBounds.forEach(function(EA) {
              cA.forEach(function(IA) {
                switch (IA) {
                  case 0:
                    wA.ctx.fillStyle = le(i.color), wA.renderTextWithLetterSpacing(EA, i.letterSpacing, nA);
                    var PA = i.textShadow;
                    PA.length && EA.text.trim().length && (PA.slice(0).reverse().forEach(function(OA) {
                      wA.ctx.shadowColor = le(OA.color), wA.ctx.shadowOffsetX = OA.offsetX.number * wA.options.scale, wA.ctx.shadowOffsetY = OA.offsetY.number * wA.options.scale, wA.ctx.shadowBlur = OA.blur.number, wA.renderTextWithLetterSpacing(EA, i.letterSpacing, nA);
                    }), wA.ctx.shadowColor = "", wA.ctx.shadowOffsetX = 0, wA.ctx.shadowOffsetY = 0, wA.ctx.shadowBlur = 0), i.textDecorationLine.length && (wA.ctx.fillStyle = le(i.textDecorationColor || i.color), i.textDecorationLine.forEach(function(OA) {
                      switch (OA) {
                        case 1:
                          wA.ctx.fillRect(EA.bounds.left, Math.round(EA.bounds.top + nA), EA.bounds.width, 1);
                          break;
                        case 2:
                          wA.ctx.fillRect(EA.bounds.left, Math.round(EA.bounds.top), EA.bounds.width, 1);
                          break;
                        case 3:
                          wA.ctx.fillRect(EA.bounds.left, Math.ceil(EA.bounds.top + oA), EA.bounds.width, 1);
                          break;
                      }
                    }));
                    break;
                  case 1:
                    i.webkitTextStrokeWidth && EA.text.trim().length && (wA.ctx.strokeStyle = le(i.webkitTextStrokeColor), wA.ctx.lineWidth = i.webkitTextStrokeWidth, wA.ctx.lineJoin = window.chrome ? "miter" : "round", wA.ctx.strokeText(EA.text, EA.bounds.left, EA.bounds.top + nA)), wA.ctx.strokeStyle = "", wA.ctx.lineWidth = 0, wA.ctx.lineJoin = "miter";
                    break;
                }
              });
            }), [2];
          });
        });
      }, e.prototype.renderReplacedElement = function(s, i, p) {
        if (p && s.intrinsicWidth > 0 && s.intrinsicHeight > 0) {
          var S = Ln(s), K = Tn(i);
          this.path(K), this.ctx.save(), this.ctx.clip(), this.ctx.drawImage(p, 0, 0, s.intrinsicWidth, s.intrinsicHeight, S.left, S.top, S.width, S.height), this.ctx.restore();
        }
      }, e.prototype.renderNodeContent = function(s) {
        return f(this, void 0, void 0, function() {
          var i, p, S, K, W, X, DA, DA, nA, oA, cA, wA, jA, TA, EA, kA, IA, PA, OA, DA, $A, jA, kA;
          return a(this, function(HA) {
            switch (HA.label) {
              case 0:
                this.applyEffects(s.getEffects(4)), i = s.container, p = s.curves, S = i.styles, K = 0, W = i.textNodes, HA.label = 1;
              case 1:
                return K < W.length ? (X = W[K], [4, this.renderTextNode(X, S)]) : [3, 4];
              case 2:
                HA.sent(), HA.label = 3;
              case 3:
                return K++, [3, 1];
              case 4:
                if (!(i instanceof Ja)) return [3, 8];
                HA.label = 5;
              case 5:
                return HA.trys.push([
                  5,
                  7,
                  ,
                  8
                ]), [4, this.context.cache.match(i.src)];
              case 6:
                return DA = HA.sent(), this.renderReplacedElement(i, p, DA), [3, 8];
              case 7:
                return HA.sent(), this.context.logger.error("Error loading image " + i.src), [3, 8];
              case 8:
                if (i instanceof Ya && this.renderReplacedElement(i, p, i.canvas), !(i instanceof qa)) return [3, 12];
                HA.label = 9;
              case 9:
                return HA.trys.push([
                  9,
                  11,
                  ,
                  12
                ]), [4, this.context.cache.match(i.svg)];
              case 10:
                return DA = HA.sent(), this.renderReplacedElement(i, p, DA), [3, 12];
              case 11:
                return HA.sent(), this.context.logger.error("Error loading svg " + i.svg.substring(0, 255)), [3, 12];
              case 12:
                return i instanceof to && i.tree ? (nA = new e(this.context, {
                  scale: this.options.scale,
                  backgroundColor: i.backgroundColor,
                  x: 0,
                  y: 0,
                  width: i.width,
                  height: i.height
                }), [4, nA.render(i.tree)]) : [3, 14];
              case 13:
                oA = HA.sent(), i.width && i.height && this.ctx.drawImage(oA, 0, 0, i.width, i.height, i.bounds.left, i.bounds.top, i.bounds.width, i.bounds.height), HA.label = 14;
              case 14:
                if (i instanceof Oi && (cA = Math.min(i.bounds.width, i.bounds.height), i.type === Fn ? i.checked && (this.ctx.save(), this.path([
                  new SA(i.bounds.left + cA * 0.39363, i.bounds.top + cA * 0.79),
                  new SA(i.bounds.left + cA * 0.16, i.bounds.top + cA * 0.5549),
                  new SA(i.bounds.left + cA * 0.27347, i.bounds.top + cA * 0.44071),
                  new SA(i.bounds.left + cA * 0.39694, i.bounds.top + cA * 0.5649),
                  new SA(i.bounds.left + cA * 0.72983, i.bounds.top + cA * 0.23),
                  new SA(i.bounds.left + cA * 0.84, i.bounds.top + cA * 0.34085),
                  new SA(i.bounds.left + cA * 0.39363, i.bounds.top + cA * 0.79)
                ]), this.ctx.fillStyle = le($a), this.ctx.fill(), this.ctx.restore()) : i.type === En && i.checked && (this.ctx.save(), this.ctx.beginPath(), this.ctx.arc(i.bounds.left + cA / 2, i.bounds.top + cA / 2, cA / 4, 0, Math.PI * 2, !0), this.ctx.fillStyle = le($a), this.ctx.fill(), this.ctx.restore())), bp(i) && i.value.length) {
                  switch (wA = this.createFontStyle(S), jA = wA[0], TA = wA[1], EA = this.fontMetrics.getMetrics(jA, TA).baseline, this.ctx.font = jA, this.ctx.fillStyle = le(S.color), this.ctx.textBaseline = "alphabetic", this.ctx.textAlign = _p(i.styles.textAlign), kA = Ln(i), IA = 0, i.styles.textAlign) {
                    case 1:
                      IA += kA.width / 2;
                      break;
                    case 2:
                      IA += kA.width;
                      break;
                  }
                  PA = kA.add(IA, 0, 0, -kA.height / 2 + 1), this.ctx.save(), this.path([
                    new SA(kA.left, kA.top),
                    new SA(kA.left + kA.width, kA.top),
                    new SA(kA.left + kA.width, kA.top + kA.height),
                    new SA(kA.left, kA.top + kA.height)
                  ]), this.ctx.clip(), this.renderTextWithLetterSpacing(new Hr(i.value, PA), S.letterSpacing, EA), this.ctx.restore(), this.ctx.textBaseline = "alphabetic", this.ctx.textAlign = "left";
                }
                if (!oe(i.styles.display, 2048)) return [3, 20];
                if (i.styles.listStyleImage === null) return [3, 19];
                if (OA = i.styles.listStyleImage, OA.type !== 0) return [3, 18];
                DA = void 0, $A = OA.url, HA.label = 15;
              case 15:
                return HA.trys.push([
                  15,
                  17,
                  ,
                  18
                ]), [4, this.context.cache.match($A)];
              case 16:
                return DA = HA.sent(), this.ctx.drawImage(DA, i.bounds.left - (DA.width + 10), i.bounds.top), [3, 18];
              case 17:
                return HA.sent(), this.context.logger.error("Error loading list-style-image " + $A), [3, 18];
              case 18:
                return [3, 20];
              case 19:
                s.listValue && i.styles.listStyleType !== -1 && (jA = this.createFontStyle(S)[0], this.ctx.font = jA, this.ctx.fillStyle = le(S.color), this.ctx.textBaseline = "middle", this.ctx.textAlign = "right", kA = new d(i.bounds.left, i.bounds.top + ZA(i.styles.paddingTop, i.bounds.width), i.bounds.width, xa(S.lineHeight, S.fontSize.number) / 2 + 1), this.renderTextWithLetterSpacing(new Hr(s.listValue, kA), S.letterSpacing, xa(S.lineHeight, S.fontSize.number) / 2 + 2), this.ctx.textBaseline = "bottom", this.ctx.textAlign = "left"), HA.label = 20;
              case 20:
                return [2];
            }
          });
        });
      }, e.prototype.renderStackContent = function(s) {
        return f(this, void 0, void 0, function() {
          var i, p, OA, S, K, OA, W, X, OA, nA, oA, OA, cA, wA, OA, TA, EA, OA, IA, PA, OA;
          return a(this, function(DA) {
            switch (DA.label) {
              case 0:
                if (oe(s.element.container.flags, 16)) debugger;
                return [4, this.renderNodeBackgroundAndBorders(s.element)];
              case 1:
                DA.sent(), i = 0, p = s.negativeZIndex, DA.label = 2;
              case 2:
                return i < p.length ? (OA = p[i], [4, this.renderStack(OA)]) : [3, 5];
              case 3:
                DA.sent(), DA.label = 4;
              case 4:
                return i++, [3, 2];
              case 5:
                return [4, this.renderNodeContent(s.element)];
              case 6:
                DA.sent(), S = 0, K = s.nonInlineLevel, DA.label = 7;
              case 7:
                return S < K.length ? (OA = K[S], [4, this.renderNode(OA)]) : [3, 10];
              case 8:
                DA.sent(), DA.label = 9;
              case 9:
                return S++, [3, 7];
              case 10:
                W = 0, X = s.nonPositionedFloats, DA.label = 11;
              case 11:
                return W < X.length ? (OA = X[W], [4, this.renderStack(OA)]) : [3, 14];
              case 12:
                DA.sent(), DA.label = 13;
              case 13:
                return W++, [3, 11];
              case 14:
                nA = 0, oA = s.nonPositionedInlineLevel, DA.label = 15;
              case 15:
                return nA < oA.length ? (OA = oA[nA], [4, this.renderStack(OA)]) : [3, 18];
              case 16:
                DA.sent(), DA.label = 17;
              case 17:
                return nA++, [3, 15];
              case 18:
                cA = 0, wA = s.inlineLevel, DA.label = 19;
              case 19:
                return cA < wA.length ? (OA = wA[cA], [4, this.renderNode(OA)]) : [3, 22];
              case 20:
                DA.sent(), DA.label = 21;
              case 21:
                return cA++, [3, 19];
              case 22:
                TA = 0, EA = s.zeroOrAutoZIndexOrTransformedOrOpacity, DA.label = 23;
              case 23:
                return TA < EA.length ? (OA = EA[TA], [4, this.renderStack(OA)]) : [3, 26];
              case 24:
                DA.sent(), DA.label = 25;
              case 25:
                return TA++, [3, 23];
              case 26:
                IA = 0, PA = s.positiveZIndex, DA.label = 27;
              case 27:
                return IA < PA.length ? (OA = PA[IA], [4, this.renderStack(OA)]) : [3, 30];
              case 28:
                DA.sent(), DA.label = 29;
              case 29:
                return IA++, [3, 27];
              case 30:
                return [2];
            }
          });
        });
      }, e.prototype.mask = function(s) {
        this.ctx.beginPath(), this.ctx.moveTo(0, 0), this.ctx.lineTo(this.canvas.width, 0), this.ctx.lineTo(this.canvas.width, this.canvas.height), this.ctx.lineTo(0, this.canvas.height), this.ctx.lineTo(0, 0), this.formatPath(s.slice(0).reverse()), this.ctx.closePath();
      }, e.prototype.path = function(s) {
        this.ctx.beginPath(), this.formatPath(s), this.ctx.closePath();
      }, e.prototype.formatPath = function(s) {
        var i = this;
        s.forEach(function(p, S) {
          var K = Se(p) ? p.start : p;
          S === 0 ? i.ctx.moveTo(K.x, K.y) : i.ctx.lineTo(K.x, K.y), Se(p) && i.ctx.bezierCurveTo(p.startControl.x, p.startControl.y, p.endControl.x, p.endControl.y, p.end.x, p.end.y);
        });
      }, e.prototype.renderRepeat = function(s, i, p, S) {
        this.path(s), this.ctx.fillStyle = i, this.ctx.translate(p, S), this.ctx.fill(), this.ctx.translate(-p, -S);
      }, e.prototype.resizeImage = function(s, i, p) {
        var S;
        if (s.width === i && s.height === p) return s;
        var K = ((S = this.canvas.ownerDocument) !== null && S !== void 0 ? S : document).createElement("canvas");
        return K.width = Math.max(1, i), K.height = Math.max(1, p), K.getContext("2d").drawImage(s, 0, 0, s.width, s.height, 0, 0, i, p), K;
      }, e.prototype.renderBackgroundImage = function(s) {
        return f(this, void 0, void 0, function() {
          var i, p, S, K, W, X;
          return a(this, function(nA) {
            switch (nA.label) {
              case 0:
                i = s.styles.backgroundImage.length - 1, p = function(oA) {
                  var cA, wA, TA, ae, Ce, Fe, YA, he, XA, EA, ae, Ce, Fe, YA, he, IA, PA, OA, DA, $A, jA, kA, HA, WA, XA, KA, ae, ye, Ie, YA, he, wt, Ce, Fe, Tt, Pe, Bt, St, Ht, $e, Lt, At;
                  return a(this, function(tr) {
                    switch (tr.label) {
                      case 0:
                        if (oA.type !== 0) return [3, 5];
                        cA = void 0, wA = oA.url, tr.label = 1;
                      case 1:
                        return tr.trys.push([
                          1,
                          3,
                          ,
                          4
                        ]), [4, S.context.cache.match(wA)];
                      case 2:
                        return cA = tr.sent(), [3, 4];
                      case 3:
                        return tr.sent(), S.context.logger.error("Error loading background-image " + wA), [3, 4];
                      case 4:
                        return cA && (TA = zi(s, i, [
                          cA.width,
                          cA.height,
                          cA.width / cA.height
                        ]), ae = TA[0], Ce = TA[1], Fe = TA[2], YA = TA[3], he = TA[4], XA = S.ctx.createPattern(S.resizeImage(cA, YA, he), "repeat"), S.renderRepeat(ae, XA, Ce, Fe)), [3, 6];
                      case 5:
                        wh(oA) ? (EA = zi(s, i, [
                          null,
                          null,
                          null
                        ]), ae = EA[0], Ce = EA[1], Fe = EA[2], YA = EA[3], he = EA[4], IA = hh(oA.angle, YA, he), PA = IA[0], OA = IA[1], DA = IA[2], $A = IA[3], jA = IA[4], kA = document.createElement("canvas"), kA.width = YA, kA.height = he, HA = kA.getContext("2d"), WA = HA.createLinearGradient(OA, $A, DA, jA), ma(oA.stops, PA).forEach(function(Or) {
                          return WA.addColorStop(Or.stop, le(Or.color));
                        }), HA.fillStyle = WA, HA.fillRect(0, 0, YA, he), YA > 0 && he > 0 && (XA = S.ctx.createPattern(kA, "repeat"), S.renderRepeat(ae, XA, Ce, Fe))) : Bh(oA) && (KA = zi(s, i, [
                          null,
                          null,
                          null
                        ]), ae = KA[0], ye = KA[1], Ie = KA[2], YA = KA[3], he = KA[4], wt = oA.position.length === 0 ? [vi] : oA.position, Ce = ZA(wt[0], YA), Fe = ZA(wt[wt.length - 1], he), Tt = fh(oA, Ce, Fe, YA, he), Pe = Tt[0], Bt = Tt[1], Pe > 0 && Bt > 0 && (St = S.ctx.createRadialGradient(ye + Ce, Ie + Fe, 0, ye + Ce, Ie + Fe, Pe), ma(oA.stops, Pe * 2).forEach(function(Or) {
                          return St.addColorStop(Or.stop, le(Or.color));
                        }), S.path(ae), S.ctx.fillStyle = St, Pe !== Bt ? (Ht = s.bounds.left + 0.5 * s.bounds.width, $e = s.bounds.top + 0.5 * s.bounds.height, Lt = Bt / Pe, At = 1 / Lt, S.ctx.save(), S.ctx.translate(Ht, $e), S.ctx.transform(1, 0, 0, Lt, 0, 0), S.ctx.translate(-Ht, -$e), S.ctx.fillRect(ye, At * (Ie - $e) + $e, YA, he * At), S.ctx.restore()) : S.ctx.fill())), tr.label = 6;
                      case 6:
                        return i--, [2];
                    }
                  });
                }, S = this, K = 0, W = s.styles.backgroundImage.slice(0).reverse(), nA.label = 1;
              case 1:
                return K < W.length ? (X = W[K], [5, p(X)]) : [3, 4];
              case 2:
                nA.sent(), nA.label = 3;
              case 3:
                return K++, [3, 1];
              case 4:
                return [2];
            }
          });
        });
      }, e.prototype.renderSolidBorder = function(s, i, p) {
        return f(this, void 0, void 0, function() {
          return a(this, function(S) {
            return this.path(_o(p, i)), this.ctx.fillStyle = le(s), this.ctx.fill(), [2];
          });
        });
      }, e.prototype.renderDoubleBorder = function(s, i, p, S) {
        return f(this, void 0, void 0, function() {
          var K, W;
          return a(this, function(X) {
            switch (X.label) {
              case 0:
                return i < 3 ? [4, this.renderSolidBorder(s, p, S)] : [3, 2];
              case 1:
                return X.sent(), [2];
              case 2:
                return K = gp(S, p), this.path(K), this.ctx.fillStyle = le(s), this.ctx.fill(), W = wp(S, p), this.path(W), this.ctx.fill(), [2];
            }
          });
        });
      }, e.prototype.renderNodeBackgroundAndBorders = function(s) {
        return f(this, void 0, void 0, function() {
          var i, p, S, K, W, X, nA, oA, cA = this;
          return a(this, function(wA) {
            switch (wA.label) {
              case 0:
                return this.applyEffects(s.getEffects(2)), i = s.container.styles, p = !ft(i.backgroundColor) || i.backgroundImage.length, S = [
                  {
                    style: i.borderTopStyle,
                    color: i.borderTopColor,
                    width: i.borderTopWidth
                  },
                  {
                    style: i.borderRightStyle,
                    color: i.borderRightColor,
                    width: i.borderRightWidth
                  },
                  {
                    style: i.borderBottomStyle,
                    color: i.borderBottomColor,
                    width: i.borderBottomWidth
                  },
                  {
                    style: i.borderLeftStyle,
                    color: i.borderLeftColor,
                    width: i.borderLeftWidth
                  }
                ], K = Ip(er(i.backgroundClip, 0), s.curves), p || i.boxShadow.length ? (this.ctx.save(), this.path(K), this.ctx.clip(), ft(i.backgroundColor) || (this.ctx.fillStyle = le(i.backgroundColor), this.ctx.fill()), [4, this.renderBackgroundImage(s.container)]) : [3, 2];
              case 1:
                wA.sent(), this.ctx.restore(), i.boxShadow.slice(0).reverse().forEach(function(TA) {
                  cA.ctx.save();
                  var EA = xn(s.curves), IA = TA.inset ? 0 : Qp, PA = dp(EA, -IA + (TA.inset ? 1 : -1) * TA.spread.number, (TA.inset ? 1 : -1) * TA.spread.number, TA.spread.number * (TA.inset ? -2 : 2), TA.spread.number * (TA.inset ? -2 : 2));
                  TA.inset ? (cA.path(EA), cA.ctx.clip(), cA.mask(PA)) : (cA.mask(EA), cA.ctx.clip(), cA.path(PA)), cA.ctx.shadowOffsetX = TA.offsetX.number + IA, cA.ctx.shadowOffsetY = TA.offsetY.number, cA.ctx.shadowColor = le(TA.color), cA.ctx.shadowBlur = TA.blur.number, cA.ctx.fillStyle = TA.inset ? le(TA.color) : "rgba(0,0,0,1)", cA.ctx.fill(), cA.ctx.restore();
                }), wA.label = 2;
              case 2:
                W = 0, X = 0, nA = S, wA.label = 3;
              case 3:
                return X < nA.length ? (oA = nA[X], oA.style !== 0 && !ft(oA.color) && oA.width > 0 ? oA.style !== 2 ? [3, 5] : [4, this.renderDashedDottedBorder(oA.color, oA.width, W, s.curves, 2)] : [3, 11]) : [3, 13];
              case 4:
                return wA.sent(), [3, 11];
              case 5:
                return oA.style !== 3 ? [3, 7] : [4, this.renderDashedDottedBorder(oA.color, oA.width, W, s.curves, 3)];
              case 6:
                return wA.sent(), [3, 11];
              case 7:
                return oA.style !== 4 ? [3, 9] : [4, this.renderDoubleBorder(oA.color, oA.width, W, s.curves)];
              case 8:
                return wA.sent(), [3, 11];
              case 9:
                return [4, this.renderSolidBorder(oA.color, W, s.curves)];
              case 10:
                wA.sent(), wA.label = 11;
              case 11:
                W++, wA.label = 12;
              case 12:
                return X++, [3, 3];
              case 13:
                return [2];
            }
          });
        });
      }, e.prototype.renderDashedDottedBorder = function(s, i, p, S, K) {
        return f(this, void 0, void 0, function() {
          var W, X, nA, oA, cA, wA, TA, EA, IA, PA, OA, DA, $A, jA, kA, HA, kA, HA;
          return a(this, function(WA) {
            return this.ctx.save(), W = Bp(S, p), X = _o(S, p), K === 2 && (this.path(X), this.ctx.clip()), Se(X[0]) ? (nA = X[0].start.x, oA = X[0].start.y) : (nA = X[0].x, oA = X[0].y), Se(X[1]) ? (cA = X[1].end.x, wA = X[1].end.y) : (cA = X[1].x, wA = X[1].y), p === 0 || p === 2 ? TA = Math.abs(nA - cA) : TA = Math.abs(oA - wA), this.ctx.beginPath(), K === 3 ? this.formatPath(W) : this.formatPath(X.slice(0, 2)), EA = i < 3 ? i * 3 : i * 2, IA = i < 3 ? i * 2 : i, K === 3 && (EA = i, IA = i), PA = !0, TA <= EA * 2 ? PA = !1 : TA <= EA * 2 + IA ? (OA = TA / (2 * EA + IA), EA *= OA, IA *= OA) : (DA = Math.floor((TA + IA) / (EA + IA)), $A = (TA - DA * EA) / (DA - 1), jA = (TA - (DA + 1) * EA) / DA, IA = jA <= 0 || Math.abs(IA - $A) < Math.abs(IA - jA) ? $A : jA), PA && (K === 3 ? this.ctx.setLineDash([0, EA + IA]) : this.ctx.setLineDash([EA, IA])), K === 3 ? (this.ctx.lineCap = "round", this.ctx.lineWidth = i) : this.ctx.lineWidth = i * 2 + 1.1, this.ctx.strokeStyle = le(s), this.ctx.stroke(), this.ctx.setLineDash([]), K === 2 && (Se(X[0]) && (kA = X[3], HA = X[0], this.ctx.beginPath(), this.formatPath([new SA(kA.end.x, kA.end.y), new SA(HA.start.x, HA.start.y)]), this.ctx.stroke()), Se(X[1]) && (kA = X[1], HA = X[2], this.ctx.beginPath(), this.formatPath([new SA(kA.end.x, kA.end.y), new SA(HA.start.x, HA.start.y)]), this.ctx.stroke())), this.ctx.restore(), [2];
          });
        });
      }, e.prototype.render = function(s) {
        return f(this, void 0, void 0, function() {
          var i;
          return a(this, function(p) {
            switch (p.label) {
              case 0:
                return this.options.backgroundColor && (this.ctx.fillStyle = le(this.options.backgroundColor), this.ctx.fillRect(this.options.x, this.options.y, this.options.width, this.options.height)), i = pp(s), [4, this.renderStack(i)];
              case 1:
                return p.sent(), this.applyEffects([]), [2, this.canvas];
            }
          });
        });
      }, e;
    })(So), bp = function(t) {
      return t instanceof eo || t instanceof Ao ? !0 : t instanceof Oi && t.type !== En && t.type !== Fn;
    }, Ip = function(t, e) {
      switch (t) {
        case 0:
          return xn(e);
        case 2:
          return lp(e);
        default:
          return Tn(e);
      }
    }, _p = function(t) {
      switch (t) {
        case 1:
          return "center";
        case 2:
          return "right";
        default:
          return "left";
      }
    }, xp = ["-apple-system", "system-ui"], Tp = function(t) {
      return /iPhone OS 15_(0|1)/.test(window.navigator.userAgent) ? t.filter(function(e) {
        return xp.indexOf(e) === -1;
      }) : t;
    }, Sp = (function(t) {
      u(e, t);
      function e(s, i) {
        var p = t.call(this, s, i) || this;
        return p.canvas = i.canvas ? i.canvas : document.createElement("canvas"), p.ctx = p.canvas.getContext("2d"), p.options = i, p.canvas.width = Math.floor(i.width * i.scale), p.canvas.height = Math.floor(i.height * i.scale), p.canvas.style.width = i.width + "px", p.canvas.style.height = i.height + "px", p.ctx.scale(p.options.scale, p.options.scale), p.ctx.translate(-i.x, -i.y), p.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized (" + i.width + "x" + i.height + " at " + i.x + "," + i.y + ") with scale " + i.scale), p;
      }
      return e.prototype.render = function(s) {
        return f(this, void 0, void 0, function() {
          var i, p;
          return a(this, function(S) {
            switch (S.label) {
              case 0:
                return i = Li(this.options.width * this.options.scale, this.options.height * this.options.scale, this.options.scale, this.options.scale, s), [4, Hp(i)];
              case 1:
                return p = S.sent(), this.options.backgroundColor && (this.ctx.fillStyle = le(this.options.backgroundColor), this.ctx.fillRect(0, 0, this.options.width * this.options.scale, this.options.height * this.options.scale)), this.ctx.drawImage(p, -this.options.x * this.options.scale, -this.options.y * this.options.scale), [2, this.canvas];
            }
          });
        });
      }, e;
    })(So), Hp = function(t) {
      return new Promise(function(e, s) {
        var i = new Image();
        i.onload = function() {
          e(i);
        }, i.onerror = s, i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(t));
      });
    }, Lp = (function() {
      function t(e) {
        var s = e.id, i = e.enabled;
        this.id = s, this.enabled = i, this.start = Date.now();
      }
      return t.prototype.debug = function() {
        for (var e = [], s = 0; s < arguments.length; s++) e[s] = arguments[s];
        this.enabled && (typeof window < "u" && window.console && typeof console.debug == "function" ? console.debug.apply(console, o([this.id, this.getTime() + "ms"], e)) : this.info.apply(this, e));
      }, t.prototype.getTime = function() {
        return Date.now() - this.start;
      }, t.prototype.info = function() {
        for (var e = [], s = 0; s < arguments.length; s++) e[s] = arguments[s];
        this.enabled && typeof window < "u" && window.console && typeof console.info == "function" && console.info.apply(console, o([this.id, this.getTime() + "ms"], e));
      }, t.prototype.warn = function() {
        for (var e = [], s = 0; s < arguments.length; s++) e[s] = arguments[s];
        this.enabled && (typeof window < "u" && window.console && typeof console.warn == "function" ? console.warn.apply(console, o([this.id, this.getTime() + "ms"], e)) : this.info.apply(this, e));
      }, t.prototype.error = function() {
        for (var e = [], s = 0; s < arguments.length; s++) e[s] = arguments[s];
        this.enabled && (typeof window < "u" && window.console && typeof console.error == "function" ? console.error.apply(console, o([this.id, this.getTime() + "ms"], e)) : this.info.apply(this, e));
      }, t.instances = {}, t;
    })(), Dp = (function() {
      function t(e, s) {
        var i;
        this.windowBounds = s, this.instanceName = "#" + t.instanceCount++, this.logger = new Lp({
          id: this.instanceName,
          enabled: e.logging
        }), this.cache = (i = e.cache) !== null && i !== void 0 ? i : new ep(this, e);
      }
      return t.instanceCount = 1, t;
    })(), Rp = function(t, e) {
      return e === void 0 && (e = {}), Op(t, e);
    };
    typeof window < "u" && Fo.setContext(window);
    var Op = function(t, e) {
      return f(void 0, void 0, void 0, function() {
        var s, i, p, S, K, W, X, nA, oA, cA, wA, TA, EA, IA, PA, OA, DA, $A, jA, kA, WA, HA, WA, XA, KA, ae, ye, Ie, YA, he, wt, Ce, Fe, Tt, Pe, Bt, St, Ht, $e, Lt;
        return a(this, function(At) {
          switch (At.label) {
            case 0:
              if (!t || typeof t != "object") return [2, Promise.reject("Invalid element provided as first argument")];
              if (s = t.ownerDocument, !s) throw new Error("Element is not attached to a Document");
              if (i = s.defaultView, !i) throw new Error("Document is not attached to a Window");
              return p = {
                allowTaint: (XA = e.allowTaint) !== null && XA !== void 0 ? XA : !1,
                imageTimeout: (KA = e.imageTimeout) !== null && KA !== void 0 ? KA : 15e3,
                proxy: e.proxy,
                useCORS: (ae = e.useCORS) !== null && ae !== void 0 ? ae : !1
              }, S = h({
                logging: (ye = e.logging) !== null && ye !== void 0 ? ye : !0,
                cache: e.cache
              }, p), K = {
                windowWidth: (Ie = e.windowWidth) !== null && Ie !== void 0 ? Ie : i.innerWidth,
                windowHeight: (YA = e.windowHeight) !== null && YA !== void 0 ? YA : i.innerHeight,
                scrollX: (he = e.scrollX) !== null && he !== void 0 ? he : i.pageXOffset,
                scrollY: (wt = e.scrollY) !== null && wt !== void 0 ? wt : i.pageYOffset
              }, W = new d(K.scrollX, K.scrollY, K.windowWidth, K.windowHeight), X = new Dp(S, W), nA = (Ce = e.foreignObjectRendering) !== null && Ce !== void 0 ? Ce : !1, oA = {
                allowTaint: (Fe = e.allowTaint) !== null && Fe !== void 0 ? Fe : !1,
                onclone: e.onclone,
                ignoreElements: e.ignoreElements,
                inlineImages: nA,
                copyStyles: nA
              }, X.logger.debug("Starting document clone with size " + W.width + "x" + W.height + " scrolled to " + -W.left + "," + -W.top), cA = new yo(X, t, oA), wA = cA.clonedReferenceElement, wA ? [4, cA.toIFrame(s, W)] : [2, Promise.reject("Unable to find element in cloned iframe")];
            case 1:
              return TA = At.sent(), EA = ki(wA) || Nd(wA) ? Q(wA.ownerDocument) : U(X, wA), IA = EA.width, PA = EA.height, OA = EA.left, DA = EA.top, $A = Np(X, wA, e.backgroundColor), jA = {
                canvas: e.canvas,
                backgroundColor: $A,
                scale: (Pe = (Tt = e.scale) !== null && Tt !== void 0 ? Tt : i.devicePixelRatio) !== null && Pe !== void 0 ? Pe : 1,
                x: ((Bt = e.x) !== null && Bt !== void 0 ? Bt : 0) + OA,
                y: ((St = e.y) !== null && St !== void 0 ? St : 0) + DA,
                width: (Ht = e.width) !== null && Ht !== void 0 ? Ht : Math.ceil(IA),
                height: ($e = e.height) !== null && $e !== void 0 ? $e : Math.ceil(PA)
              }, nA ? (X.logger.debug("Document cloned, using foreign object rendering"), WA = new Sp(X, jA), [4, WA.render(wA)]) : [3, 3];
            case 2:
              return kA = At.sent(), [3, 5];
            case 3:
              return X.logger.debug("Document cloned, element located at " + OA + "," + DA + " with size " + IA + "x" + PA + " using computed rendering"), X.logger.debug("Starting DOM parsing"), HA = no(X, wA), $A === HA.styles.backgroundColor && (HA.styles.backgroundColor = qe.TRANSPARENT), X.logger.debug("Starting renderer for element at " + jA.x + "," + jA.y + " with size " + jA.width + "x" + jA.height), WA = new Up(X, jA), [4, WA.render(HA)];
            case 4:
              kA = At.sent(), At.label = 5;
            case 5:
              return (!((Lt = e.removeContainer) !== null && Lt !== void 0) || Lt) && (yo.destroy(TA) || X.logger.error("Cannot detach cloned iframe as it is not in the DOM anymore")), X.logger.debug("Finished rendering"), [2, kA];
          }
        });
      });
    }, Np = function(t, e, s) {
      var i = e.ownerDocument, p = i.documentElement ? xr(t, getComputedStyle(i.documentElement).backgroundColor) : qe.TRANSPARENT, S = i.body ? xr(t, getComputedStyle(i.body).backgroundColor) : qe.TRANSPARENT, K = typeof s == "string" ? xr(t, s) : s === null ? qe.TRANSPARENT : 4294967295;
      return e === i.documentElement ? ft(p) ? ft(S) ? K : S : p : K;
    };
    return Rp;
  }));
})), ny = /* @__PURE__ */ Xp(ry(), 1), Ot = Object.freeze({
  red: "C42C2C",
  blue: "5060F8",
  orange: "DC8938",
  magenta: "992899",
  green: "2F9C2F",
  olive: "A7A728",
  teal: "288383"
}), Ge = (A, n) => `<a:${A}><a:srgbClr val="${n}"/></a:${A}>`, iy = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="Traité">
  <a:themeElements>
    <a:clrScheme name="Traité">
      <a:dk1><a:sysClr val="windowText" lastClr="000000"/></a:dk1>
      <a:lt1><a:sysClr val="window" lastClr="FFFFFF"/></a:lt1>
      ${Ge("dk2", Ot.red)}
      ${Ge("lt2", "E7E6E6")}
      ${Ge("accent1", Ot.blue)}
      ${Ge("accent2", Ot.orange)}
      ${Ge("accent3", Ot.magenta)}
      ${Ge("accent4", Ot.green)}
      ${Ge("accent5", Ot.olive)}
      ${Ge("accent6", Ot.teal)}
      ${Ge("hlink", "0563C1")}
      ${Ge("folHlink", "954F72")}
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
function sy(A) {
  A.Document.Relationships.addRelationship("TraiteTheme", "http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme", "theme/theme1.xml");
  const n = new mA("Override");
  return n.addChildElement(new NA({
    PartName: "/word/theme/theme1.xml",
    ContentType: "application/vnd.openxmlformats-officedocument.theme+xml"
  })), A.ContentTypes.addChildElement(n), [{
    path: "word/theme/theme1.xml",
    data: iy
  }];
}
var mt = "HEJI2Text", Xe = "Roboto Slab", Xr = "Roboto Slab Light", st = "Inter Light", il = "Calibri Light", ay = "Arial Unicode MS", oy = {
  5: "C42C2C",
  7: "5060F8",
  11: "DC8938",
  13: "992899"
}, Tu = 12240, Su = 15840, ws = 1134, Bs = 1440, Hu = Tu - ws * 2, ui = Su - Bs * 2, Lu = Math.round(Hu * 96 / 1440), Xn = Math.round(ui * 96 / 1440), Du = Math.round(15.5 / 2.54 * 96), ly = 8842, ci = Hu - 120, uy = ci / ly, cy = ci / 812, hy = [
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
], cr, fy = [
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
].join(", "), Nt = 28, VA = {
  style: mr.SINGLE,
  size: 4,
  color: "000000"
}, dy = {
  style: mr.DASHED,
  size: 6,
  color: "000000"
}, it = {
  style: mr.NONE,
  size: 0,
  color: "auto"
}, ms = {
  top: VA,
  bottom: VA,
  left: VA,
  right: VA,
  insideHorizontal: VA,
  insideVertical: VA
};
function vs() {
  return new Promise((A) => requestAnimationFrame(() => requestAnimationFrame(A)));
}
function jr(A) {
  return String(A ?? "").replace(/\s+/g, " ");
}
function qn(A) {
  return jr(A).trim().replaceAll("♭", "b").replaceAll("♯", "#");
}
function Ms(A) {
  return cr ||= document.createElement("canvas").getContext("2d"), cr.font = `300 10pt "${st}"`, cr.measureText(qn(A)).width * 15;
}
function Ru(A, n) {
  const r = A.reduce((f, a) => f + a, 0) || 1;
  let u = 0, h = 0;
  return A.map((f, a) => {
    u += f;
    const o = a === A.length - 1 ? n : Math.round(u * n / r), d = o - h;
    return h = o, d;
  });
}
function py(A) {
  const n = String(A ?? "").trim();
  if (/^#[0-9a-f]{6}$/i.test(n)) return n.slice(1).toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(n)) return n.slice(1).split("").map((u) => u.repeat(2)).join("").toUpperCase();
  const r = n.match(/^rgba?\(\s*(\d+)\D+(\d+)\D+(\d+)/i);
  if (r)
    return r.slice(1, 4).map((u) => Number(u).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function gy(A, n = {}) {
  const r = { ...n }, u = py(A.style?.color);
  return u && (r.color = u), A.matches("strong, b") && (r.bold = !0), A.classList.contains("is-characteristic") && (r.bold = !0), A.matches("em, i, .summary-empty") && (r.italics = !0), A.matches("sup") && (r.superScript = !0), A.matches("sub") && (r.subScript = !0), A.classList.contains("degree-accidental") ? (r.font = ay, r.size = 20, r.noProof = !0) : A.classList.contains("degree-text") && (r.font = st, r.size = 20, r.noProof = !0), A.classList.contains("mode-chord-suffix") && (r.superScript = !0, r.font = st, r.size = 20, r.noProof = !0), A.classList.contains("heji-accidental") ? (r.style = "SummaryHejiAccidental", r.font = mt, r.size = 28, r.bold = !1, r.noProof = !0) : A.classList.contains("heji-note") ? (r.size = 28, r.bold = !1, r.noProof = !0) : A.classList.contains("cents-label") && (r.size = 28, r.noProof = !0, r.subScript = !0), A.classList.contains("discordant-proportion") && (r.color = "FF0000"), r;
}
function Ps(A, n = {}) {
  if (A.nodeType === Node.TEXT_NODE) {
    const u = A.parentElement?.closest?.(".mode-chord-name") ? qn(A.textContent) : jr(A.textContent);
    return u ? [new Oe({
      ...n,
      text: u
    })] : [];
  }
  if (!(A instanceof Element) || A.hidden || A.classList.contains("visually-hidden")) return [];
  if (A.tagName === "BR") return [new Oe({
    break: 1,
    text: ""
  })];
  const r = gy(A, n);
  if (A.classList.contains("mode-chord-suffix")) return [new Oe({
    ...r,
    text: qn(A.textContent)
  })];
  if (A.classList.contains("heji-accidental")) {
    const u = jr(A.textContent);
    return u ? [new Oe({
      ...r,
      text: u
    })] : [];
  }
  return [...A.childNodes].flatMap((u, h) => [...h > 0 && u instanceof Element && u.classList.contains("mode-chord-name-line") ? [new Oe({
    break: 1,
    text: ""
  })] : [], ...Ps(u, r)]);
}
function wy(A, n) {
  const r = jr(A).trim().replace(/#(?=\d)/g, "♯").replace(/b(?=\d)/g, "♭").replace(/^m\(maj(7|9)\)$/, "mmaj$1"), u = r.match(/^(add)([♭♯]\d+)$/) || r.match(/^((?:sm|m))(add[♭♯]?\d+)$/) || r.match(/^((?:sm|m))(6)$/) || r.match(/^((?:sm|m))(maj\d+)$/) || r.match(/^((?:sm|m|maj\d+|m\d+|sm\d+|7|9|Fr|Gr|Fr\/Ger))([♭♯]\d+|\+6|no\d+)$/), h = (o, d = !1) => new Oe({
    ...n,
    font: st,
    ...d ? {
      size: 20,
      superScript: !0
    } : {},
    noProof: !0,
    text: qn(o)
  });
  if (!u) return [h(r)];
  const [, f, a] = u;
  return [h(f), h(a, !0)];
}
function Ou(A, n = {}) {
  const r = Ps(A, n.run ?? {});
  return new Le({
    children: r.length ? r : [new Oe("")],
    alignment: n.alignment ?? fe.LEFT,
    keepNext: n.keepNext ?? !1,
    keepLines: !0,
    style: n.style,
    spacing: n.spacing === null ? void 0 : n.spacing ?? {
      after: 80,
      line: 260,
      lineRule: "auto"
    }
  });
}
function By(A, { explicitPageBreakBefore: n = !1 } = {}) {
  const r = Number(A.tagName.slice(1)), u = [
    nr.TITLE,
    nr.HEADING_1,
    nr.HEADING_2,
    nr.HEADING_3,
    nr.HEADING_4,
    nr.HEADING_5
  ][Math.max(0, Math.min(5, r - 1))], h = [
    36,
    32,
    28,
    24,
    20,
    20
  ], f = [
    Xr,
    Xr,
    Xe,
    Xe,
    Xe,
    Xe
  ], a = [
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
  ], o = Math.max(0, Math.min(5, r - 1)), d = {
    bold: !1,
    color: "000000",
    font: f[o],
    italics: !1,
    noProof: !0,
    size: h[o]
  }, U = r === 1 ? jr(A.textContent).split(/(\d+)/).filter(Boolean).map((Q) => new Oe({
    ...d,
    color: oy[Q] ?? d.color,
    text: Q
  })) : Ps(A, d);
  return new Le({
    heading: u,
    children: n ? [new em(), ...U] : U,
    keepNext: !0,
    keepLines: !0,
    spacing: a[o]
  });
}
function hi(A, { alignment: n = fe.CENTER, columnSpan: r = 1, borderless: u = !1, borders: h, margins: f, run: a, keepNext: o = !1 } = {}) {
  const d = {
    font: st,
    size: 20,
    noProof: !0,
    ...a
  };
  return new Rs({
    children: [A.matches("th:first-child") && A.closest(".summary-chord-matrix") ? new Le({
      children: wy(A.textContent, d),
      alignment: n,
      keepNext: o,
      keepLines: !0,
      style: "SummaryTableCell",
      spacing: {
        before: 0,
        after: 0,
        line: 240,
        lineRule: "auto"
      }
    }) : Ou(A, {
      alignment: n,
      keepNext: o,
      style: "SummaryTableCell",
      run: d,
      spacing: {
        before: 0,
        after: 0,
        line: 240,
        lineRule: "auto"
      }
    })],
    columnSpan: r,
    verticalAlign: ou.CENTER,
    borders: u ? {
      top: it,
      bottom: it,
      left: it,
      right: it
    } : h,
    margins: f
  });
}
var Nu = 800, ku = 550, Zn = 242, jn = 56, Ku = 1.06;
function Mu(A, n = Ku) {
  return Math.round(n * A.reduce((r, u) => {
    const h = (f) => {
      const a = f.querySelectorAll(":scope > .heji-pitch, :scope > .heji-with-cents").length;
      return a ? a * ku : Math.max(1, f.querySelectorAll(":scope > br").length + 1) * Zn;
    };
    return r + jn + Math.max(Zn, ...[...u.cells].map(h));
  }, 0));
}
function my(A, n = 0) {
  const r = [...A.querySelectorAll(":scope > colgroup > col")], u = A.classList.contains("summary-chord-matrix") ? 84 : A.classList.contains("summary-tetrachord-synthesis") ? 124 : 56, h = r.length ? r.map((B, b) => b === 0 ? u : 56) : Array.from({ length: Math.max(1, A.rows[0]?.cells.length ?? 1) }, () => 1), f = h.reduce((B, b) => B + b, 0), a = Math.min(ci, Math.round(f * cy)), o = Ru(h, a), d = A.classList.contains("summary-fixed-degree-table"), U = [...A.rows], Q = Mu(U) + n <= ui - Nu;
  return new wu({
    rows: U.map((B, b) => new Os({
      children: [...B.cells].map((m, w, y) => {
        const I = d ? {
          top: VA,
          bottom: VA,
          left: w === 0 || m.classList.contains("is-family-start") ? VA : it,
          right: w === y.length - 1 || m.classList.contains("is-family-end") ? VA : it,
          ...w === 0 ? { start: VA } : {},
          ...w === y.length - 1 ? { end: VA } : {}
        } : {
          ...w === 0 ? {
            left: VA,
            start: VA
          } : {},
          ...w === y.length - 1 ? {
            right: VA,
            end: VA
          } : {}
        };
        return hi(m, {
          alignment: fe.CENTER,
          columnSpan: Math.max(1, Number(m.colSpan) || 1),
          borders: I,
          keepNext: Q ? b < U.length - 1 : b === 0 || B.parentElement?.tagName === "THEAD"
        });
      }),
      cantSplit: !0,
      tableHeader: B.parentElement?.tagName === "THEAD"
    })),
    width: {
      size: a,
      type: Gt.DXA
    },
    columnWidths: o,
    layout: du.FIXED,
    margins: {
      top: 40,
      right: 40,
      bottom: 40,
      left: 40
    },
    borders: d ? {
      ...ms,
      insideVertical: it
    } : ms,
    alignment: fe.LEFT,
    indent: {
      size: 0,
      type: Gt.DXA
    }
  });
}
function ys(A) {
  const n = (A.style.gridColumn || `${A.style.gridColumnStart} / ${A.style.gridColumnEnd}`).match(/(\d+)\s*\/\s*(\d+)/);
  if (!n) return null;
  const r = Number(n[1]), u = Number(n[2]);
  return Number.isInteger(r) && Number.isInteger(u) && u > r ? {
    start: r,
    end: u
  } : null;
}
function $n(A = 1, n = !1, r = !1, u) {
  return hi(document.createElement("span"), {
    columnSpan: A,
    borderless: n,
    borders: u,
    keepNext: r,
    margins: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  });
}
function sl(A, n, r) {
  const u = r.reduce((f, a) => f + a, 0) || 1, h = [];
  return r.slice(0, -1).reduce((f, a, o) => {
    const d = f + a;
    return h.push({
      column: o + 1,
      percentage: d * 100 / u
    }), d;
  }, 0), new Set([...A.querySelectorAll(n)].map((f) => {
    const a = Number.parseFloat(f.style.left);
    return !Number.isFinite(a) || !h.length ? null : h.reduce((o, d) => Math.abs(d.percentage - a) < Math.abs(o.percentage - a) ? d : o).column;
  }).filter(Number.isInteger));
}
function al(A, { top: n = !1, bottom: r = !1, left: u = !1, right: h = !1 } = {}, f, a) {
  const o = {};
  return n && (o.top = VA), r && (o.bottom = VA), u && (o.left = VA, o.start = VA), h ? (o.right = VA, o.end = VA) : a.has(A) ? o.right = dy : f.has(A) && (o.right = VA), Object.keys(o).length ? o : void 0;
}
function vy(A, n, { columnLines: r, blankBoundaries: u = /* @__PURE__ */ new Set(), keepNext: h = !1, tableHeader: f = !1, top: a = !1, bottom: o = !1, solidBoundaries: d = /* @__PURE__ */ new Set(), dashedBoundaries: U = /* @__PURE__ */ new Set() } = {}) {
  const Q = [...A.children].filter((y) => !y.matches(".visually-hidden, .mode-family-boundary, .mode-tetrachord-start")).map((y) => {
    const I = ys(y);
    return {
      element: y,
      range: I && r ? {
        start: r[I.start],
        end: r[I.end]
      } : I
    };
  }).filter(({ range: y }) => y).sort((y, I) => y.range.start - I.range.start), B = [], b = [.../* @__PURE__ */ new Set([
    ...u,
    ...d,
    ...U
  ])].filter((y) => y > 0 && y < n).sort((y, I) => y - I), m = (y, I) => {
    if (I < y) return;
    let x = y;
    for (const _ of [...b.filter((N) => N >= y && N < I), I])
      B.push($n(_ - x + 1, !1, h, al(_, {
        top: a,
        bottom: o,
        left: x === 1,
        right: _ === n
      }, d, U))), x = _ + 1;
  };
  let w = 1;
  return Q.forEach(({ element: y, range: I }) => {
    if (I.start < w) return;
    I.start > w && m(w, I.start - 1);
    const x = Math.min(n + 1, I.end) - I.start;
    B.push(hi(y, {
      borders: al(I.start + x - 1, {
        top: a,
        bottom: o,
        left: I.start === 1,
        right: I.start + x - 1 === n
      }, d, U),
      columnSpan: x,
      keepNext: h
    })), w = I.start + x;
  }), w <= n && m(w, n), new Os({
    children: B.length ? B : [$n(n, !1, h, {
      ...a ? { top: VA } : {},
      ...o ? { bottom: VA } : {},
      left: VA,
      start: VA,
      right: VA,
      end: VA
    })],
    cantSplit: !0,
    tableHeader: f
  });
}
function yy(A, n) {
  const r = Number.parseFloat(A.style.left);
  return Number.isFinite(r) ? Math.max(0, Math.min(n, Math.round(r * n / 100))) : 0;
}
function Cy(A) {
  cr ||= document.createElement("canvas").getContext("2d");
  const n = (f, a) => (cr.font = f, cr.measureText(a).width * 15), r = [...A.querySelectorAll(".heji-accidental")].map((f) => f.textContent).join(""), u = [...A.querySelectorAll(".heji-note")].map((f) => f.textContent).join(""), h = [...A.querySelectorAll(".cents-label")].map((f) => f.textContent).join("");
  return !r && !u ? Ms(A.textContent) : n('14pt "HEJI2Text"', r) + n(`300 14pt "${st}"`, u) + n(`300 9.3pt "${st}"`, h);
}
function Fy(A, n, r) {
  const u = n.filter(({ range: a }) => a && a.end <= A.length + 1), h = new Set(u.flatMap(({ range: a }) => Array.from({ length: a.end - a.start }, (o, d) => a.start + d - 1))), f = [...A];
  return u.forEach(({ range: a, contentDxa: o }) => {
    const d = Math.ceil(o * 1.13 + 2 * r), U = f.slice(a.start - 1, a.end - 1).reduce((B, b) => B + b, 0);
    let Q = Math.max(0, d - U);
    [{
      donor: a.end - 1,
      receiver: a.end - 2
    }, {
      donor: a.start - 2,
      receiver: a.start - 1
    }].filter(({ donor: B }) => B >= 0 && B < f.length && !h.has(B)).sort((B, b) => f[b.donor] - f[B.donor]).forEach(({ donor: B, receiver: b }) => {
      if (!Q) return;
      const m = Math.min(Q, Math.max(0, f[B] - 120));
      f[B] -= m, f[b] += m, Q -= m;
    });
  }), f;
}
function Ey(A, n) {
  const r = A ? [...A.querySelectorAll(":scope > .mode-chord-name")].map((h) => {
    const f = [...h.querySelectorAll(":scope > .mode-chord-name-line")];
    return {
      range: ys(h),
      contentDxa: Math.max(...(f.length ? f : [h]).map((a) => Ms(a.textContent)))
    };
  }) : [], u = n.flatMap((h) => [...h.querySelectorAll(":scope > .mode-heji-cell")]).map((h) => ({
    range: ys(h),
    contentDxa: Cy(h)
  }));
  return [...r, ...u];
}
function Qy(A, n, r) {
  const u = n.findIndex((a) => a > A), h = u < 0 ? n.length - 2 : Math.max(0, u - 1), f = n[h + 1] - n[h] || 1;
  return Math.round(r[h] + (A - n[h]) * (r[h + 1] - r[h]) / f);
}
function Uy(A, n, r, u, h) {
  const f = Ru(A, r), a = Fy(f, u, h), o = [0];
  f.forEach((w) => o.push(o.at(-1) + w));
  const d = [0];
  a.forEach((w) => d.push(d.at(-1) + w));
  const U = /* @__PURE__ */ new Map();
  n.forEach((w) => {
    const y = [...w.querySelectorAll(":scope > .proportion-label")].map((I) => ({
      label: I,
      center: Math.max(1, Math.min(r - 1, Qy(yy(I, r), o, d))),
      requiredHalfWidth: Math.ceil(Ms(I.textContent) * 1.22 / 2) + 12
    })).sort((I, x) => I.center - x.center);
    y.forEach(({ label: I, center: x, requiredHalfWidth: _ }, N) => {
      const O = N ? x - y[N - 1].center : 1 / 0, F = N < y.length - 1 ? y[N + 1].center - x : 1 / 0, g = N ? O - y[N - 1].requiredHalfWidth - 12 : 1 / 0, R = N < y.length - 1 ? F - y[N + 1].requiredHalfWidth - 12 : 1 / 0, V = Math.min(520, O * 0.44, F * 0.44), T = Math.max(1, Math.floor(Math.min(Math.max(V, _), g, R, x, r - x)));
      U.set(I, {
        left: x - T,
        right: x + T
      });
    });
  });
  const Q = [...d], B = new Map(d.map((w) => [w, w]));
  [...U.values()].flatMap(({ left: w, right: y }) => [w, y]).sort((w, y) => w - y).forEach((w) => {
    if (B.has(w)) return;
    const y = Q.reduce((x, _) => Math.abs(_ - w) < Math.abs(x - w) ? _ : x), I = Math.abs(y - w) <= 45 ? y : w;
    B.set(w, I), I === w && Q.push(w);
  });
  const b = [...new Set(Q)].sort((w, y) => w - y), m = new Map(b.map((w, y) => [w, y + 1]));
  return {
    columnCount: b.length - 1,
    columnWidths: b.slice(1).map((w, y) => w - b[y]),
    columnLines: [null, ...d.map((w) => m.get(w))],
    labelRanges: new Map([...U].map(([w, { left: y, right: I }]) => [w, {
      start: m.get(B.get(y)),
      end: m.get(B.get(I))
    }]))
  };
}
function by(A, n, { keepNext: r = !1, top: u = !1, bottom: h = !1 } = {}) {
  const f = [...A.querySelectorAll(":scope > .proportion-label")].map((Q) => ({
    label: Q,
    range: n.labelRanges.get(Q)
  })).filter(({ range: Q }) => Q).sort((Q, B) => Q.range.start - B.range.start), a = [], o = (Q, B) => ({
    ...u ? { top: VA } : {},
    ...h ? { bottom: VA } : {},
    ...Q === 1 ? {
      left: VA,
      start: VA
    } : {},
    ...B === n.columnCount ? {
      right: VA,
      end: VA
    } : {}
  }), d = (Q, B) => {
    B < Q || a.push($n(B - Q + 1, !1, r, o(Q, B)));
  };
  let U = 1;
  return f.forEach(({ label: Q, range: B }) => {
    B.start < U || (d(U, B.start - 1), a.push(hi(Q, {
      alignment: fe.CENTER,
      borders: o(B.start, B.end - 1),
      columnSpan: B.end - B.start,
      keepNext: r,
      margins: {
        top: Nt,
        right: 0,
        bottom: Nt,
        left: 0
      }
    })), U = B.end);
  }), d(U, n.columnCount), new Os({
    children: a.length ? a : [$n(n.columnCount, !1, r, o(1, n.columnCount))],
    cantSplit: !0
  });
}
function Pu(A, n = Ku) {
  return Math.round(n * A.reduce((r, { role: u, row: h }) => {
    if (u === "chord-name") {
      const f = [...h.querySelectorAll(":scope > .mode-chord-name")], a = Math.max(1, ...f.map((o) => o.querySelectorAll(":scope > .mode-chord-name-line").length));
      return r + jn + Zn * a;
    }
    return u === "heji" ? r + jn + ku : r + jn + Zn;
  }, 0));
}
function Gu(A, n) {
  const r = [];
  [
    [".mode-chord-function-row", "function"],
    [".mode-chord-name-row", "chord-name"],
    [".mode-degree-row", "degree"]
  ].forEach(([f, a]) => {
    if (a === "function" && n.roman === !1 || a === "chord-name" && !n.chords || a === "degree" && n.degrees === !1) return;
    const o = A.querySelector(`:scope > ${f}`);
    o && r.push({
      role: a,
      row: o
    });
  });
  const u = A.querySelector(":scope > .mode-pitch-body"), h = u?.querySelector(":scope > .mode-ratio-row");
  return n.ratios && h && r.push({
    role: "ratio",
    row: h
  }), u?.querySelectorAll(":scope > .summary-heji-rows > .summary-heji-row").forEach((f) => {
    r.push({
      role: "heji",
      row: f
    });
  }), n.intervals && A.querySelectorAll(":scope > .mode-proportions > .proportion-row:not(.is-empty)").forEach((f) => {
    n.thirds === !1 && f.dataset.distance === "2" || r.push({
      role: "proportion",
      row: f
    });
  }), r;
}
function Iy(A, n, r = 0) {
  const u = A.style.getPropertyValue("--mode-table-grid").trim().split(/\s+/).map((g) => Number.parseFloat(g)).filter((g) => Number.isFinite(g) && g > 0), h = u.reduce((g, R) => g + R, 0) || 1, f = Math.min(ci, Math.max(1, Math.round(h * uy))), a = sl(A, ".mode-family-boundary", u), o = n.tetrachords ? sl(A, ".mode-tetrachord-start", u) : /* @__PURE__ */ new Set(), d = Gu(A, n), U = Uy(u.length ? u : [1], d.filter(({ role: g }) => g === "proportion").map(({ row: g }) => g), f, Ey(d.find(({ role: g }) => g === "chord-name")?.row, d.filter(({ role: g }) => g === "heji").map(({ row: g }) => g)), Nt), { columnCount: Q, columnWidths: B, columnLines: b } = U, m = new Set(hy.map((g) => b[g] - 1).filter((g) => Number.isInteger(g) && g > 0 && g < Q)), w = (g) => new Set([...g].map((R) => b[R + 1] - 1)), y = w(a), I = w(o), x = y, _ = Pu(d) + r <= ui - Nu, N = /* @__PURE__ */ new Set([
    "function",
    "chord-name",
    "degree",
    "ratio"
  ]), O = d.findIndex(({ role: g }) => g === "proportion"), F = d.findLastIndex(({ role: g }) => g === "heji");
  return new wu({
    rows: d.map(({ role: g, row: R }, V) => {
      const T = !_ && N.has(g), $ = _ ? V < d.length - 1 : T || g === "heji" && V === F && O >= 0 || g === "proportion" && V < d.length - 1;
      return g === "proportion" ? by(R, U, {
        keepNext: $,
        top: V === O,
        bottom: V === d.length - 1
      }) : vy(R, Q, {
        columnLines: b,
        blankBoundaries: m,
        top: V === 0,
        bottom: g === "chord-name" || g === "degree" || V === d.length - 1,
        dashedBoundaries: g === "ratio" || g === "heji" ? I : /* @__PURE__ */ new Set(),
        keepNext: $,
        solidBoundaries: g === "degree" ? x : g === "function" || g === "chord-name" ? y : /* @__PURE__ */ new Set(),
        tableHeader: T
      });
    }),
    width: {
      size: f,
      type: Gt.DXA
    },
    columnWidths: B,
    layout: du.FIXED,
    margins: {
      top: Nt,
      right: Nt,
      bottom: Nt,
      left: Nt
    },
    borders: {
      ...ms,
      insideHorizontal: it,
      insideVertical: it
    },
    alignment: fe.LEFT,
    indent: {
      size: 0,
      type: Gt.DXA
    }
  });
}
function _y(A, n) {
  for (const r of document.styleSheets) {
    let u;
    try {
      u = r.cssRules;
    } catch {
      continue;
    }
    for (const h of u ?? []) {
      if (h.type !== CSSRule.FONT_FACE_RULE || h.style.getPropertyValue("font-family").replace(/["']/g, "").trim() !== A) continue;
      const f = h.style.getPropertyValue("src").match(/url\(["']?([^"')]+)["']?\)/)?.[1];
      if (f) return f;
    }
  }
  return new URL(n, document.baseURI).href;
}
async function Gn(A, n) {
  const r = await fetch(_y(A, n));
  if (!r.ok) throw new Error(`Police ${A} indisponible (${r.status}).`);
  return {
    name: A,
    data: new Uint8Array(await r.arrayBuffer())
  };
}
async function xy() {
  return Promise.all([
    Gn(mt, "/assets/HEJI2Text.otf"),
    Gn(st, "/assets/Inter-Light.ttf"),
    Gn(Xe, "/assets/RobotoSlab-Regular.ttf"),
    Gn(Xr, "/assets/RobotoSlab-Light.ttf")
  ]);
}
function Ty(A) {
  const n = atob(A.split(",")[1] ?? ""), r = new Uint8Array(n.length);
  for (let u = 0; u < n.length; u += 1) r[u] = n.charCodeAt(u);
  return r;
}
function Sy(A, n, r) {
  const u = new Uint32Array(A.getImageData(0, 0, n, r).data.buffer), h = (B) => {
    const b = B & 255, m = B >>> 8 & 255, w = B >>> 16 & 255;
    return Math.abs(b - 255) + Math.abs(m - 254) + Math.abs(w - 251) >= 18;
  }, f = (B) => {
    for (let b = 0, m = B * n; b < n; b += 1, m += 1) if (h(u[m])) return !0;
    return !1;
  };
  let a = 0;
  for (; a < r && !f(a); ) a += 1;
  if (a === r) return {
    left: n,
    top: r,
    right: -1,
    bottom: -1
  };
  let o = r - 1;
  for (; o > a && !f(o); ) o -= 1;
  const d = (B) => {
    for (let b = a, m = a * n + B; b <= o; b += 1, m += n) if (h(u[m])) return !0;
    return !1;
  };
  let U = 0;
  for (; U < n && !d(U); ) U += 1;
  let Q = n - 1;
  for (; Q > U && !d(Q); ) Q -= 1;
  return {
    left: U,
    top: a,
    right: Q,
    bottom: o
  };
}
async function Hy(A, n) {
  if (!A.length) return /* @__PURE__ */ new Map();
  const r = A.map((d) => {
    const U = Number(d.dataset.exportCaptureWidth);
    return U > 0 ? U : 1040;
  }), u = Math.ceil(Math.max(...r)), h = 2, f = "#fffefb", a = document.createElement("div");
  Object.assign(a.style, {
    position: "fixed",
    left: "-20000px",
    top: "0",
    width: `${u}px`,
    background: f,
    pointerEvents: "none"
  });
  const o = A.map((d, U) => {
    const Q = r[U], B = document.createElement("div");
    Object.assign(B.style, {
      width: `${Q}px`,
      position: "relative",
      overflow: "hidden",
      background: f
    });
    const b = d.cloneNode(!0);
    return Object.assign(b.style, {
      width: `${Q}px`,
      margin: "0",
      contentVisibility: "visible"
    }), b.querySelector("figcaption")?.remove(), B.append(b), a.append(B), {
      figure: d,
      wrapper: B,
      clone: b
    };
  });
  document.body.append(a);
  try {
    if (typeof FontFace == "function" && document.fonts && n) {
      const m = new FontFace(mt, n);
      await m.load(), document.fonts.add(m), await document.fonts.load(`32px "${mt}"`);
    }
    document.fonts?.ready && await document.fonts.ready, await vs();
    const d = o.map(({ wrapper: m, clone: w }) => {
      const y = m.getBoundingClientRect();
      return [...w.querySelectorAll("foreignObject")].map((I) => {
        const x = I.firstElementChild ? getComputedStyle(I.firstElementChild) : null;
        return {
          label: I,
          wrapperBounds: y,
          bounds: I.getBoundingClientRect(),
          fontSize: x?.fontSize,
          alignItems: x?.alignItems
        };
      });
    });
    o.forEach(({ wrapper: m }, w) => {
      d[w].forEach(({ label: y, wrapperBounds: I, bounds: x, fontSize: _, alignItems: N }) => {
        const O = document.createElement("div");
        Object.assign(O.style, {
          position: "absolute",
          left: `${x.left - I.left}px`,
          top: `${x.top - I.top}px`,
          width: `${x.width}px`,
          height: `${x.height}px`,
          overflow: "visible"
        }), [...y.children].forEach((F) => {
          _ && (F.style.fontSize = _), N && (F.style.alignItems = N), O.append(F);
        }), m.append(O), y.remove();
      });
    }), await vs();
    const U = o.map(({ wrapper: m }) => ({
      top: m.offsetTop,
      height: Math.max(1, m.offsetHeight)
    })), Q = await (0, ny.default)(a, {
      backgroundColor: f,
      logging: !1,
      scale: h,
      useCORS: !0,
      width: u,
      height: Math.max(1, Math.ceil(a.scrollHeight)),
      windowWidth: u,
      ignoreElements: (m) => m.parentElement === document.body && m !== a && ![
        "STYLE",
        "LINK",
        "SCRIPT"
      ].includes(m.tagName),
      onclone: async (m) => {
        const w = m.defaultView?.FontFace;
        if (!w || !m.fonts || !n) return;
        const y = new w(mt, n);
        await y.load(), m.fonts.add(y), await m.fonts.load(`32px "${mt}"`), await m.fonts.ready;
      }
    }), B = Q.width / u, b = await Promise.all(o.map(async ({ figure: m }, w) => {
      const y = Math.round(U[w].top * B), I = Math.max(1, Math.round(U[w].height * B)), x = document.createElement("canvas");
      x.width = Q.width, x.height = I;
      const _ = x.getContext("2d", { alpha: !1 });
      _.fillStyle = f, _.fillRect(0, 0, x.width, x.height), _.drawImage(Q, 0, y, Q.width, I, 0, 0, x.width, I);
      const { left: N, top: O, right: F, bottom: g } = Sy(_, x.width, x.height);
      let R = x;
      if (F >= N && g >= O) {
        const uA = Math.round(12 * B), k = Math.max(0, N - uA), q = Math.max(0, O - uA), L = Math.min(x.width - 1, F + uA), Z = Math.min(x.height - 1, g + uA);
        R = document.createElement("canvas"), R.width = L - k + 1, R.height = Z - q + 1, R.getContext("2d", { alpha: !1 }).drawImage(x, k, q, R.width, R.height, 0, 0, R.width, R.height);
      }
      let V = Math.min(Lu, Du), T = Math.max(1, Math.round(V * R.height / R.width));
      T > Xn && (V = Math.max(1, Math.round(V * Xn / T)), T = Xn);
      const $ = await new Promise((uA) => R.toBlob(uA, "image/png"));
      return [m, {
        bytes: $ ? new Uint8Array(await $.arrayBuffer()) : Ty(R.toDataURL("image/png")),
        height: T,
        width: V
      }];
    }));
    return new Map(b);
  } finally {
    a.remove();
  }
}
function Vu(A) {
  const n = [], r = (u) => {
    [...u.children].forEach((h) => {
      if (!(h.hidden || h.closest("[hidden]"))) {
        if (h.matches(fy)) {
          n.push(h);
          return;
        }
        r(h);
      }
    });
  };
  return r(A), n;
}
function ol(A, n, r, u) {
  A?.({
    completed: n,
    total: r,
    label: u
  });
}
function us() {
  return new Le({
    children: [new Oe("")],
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
function Wu(A, n) {
  if (/^H[1-6]$/.test(A[n - 1]?.tagName ?? "")) return !1;
  for (let r = n; r < A.length && /^H[1-6]$/.test(A[r].tagName); r += 1) if (A[r].tagName === "H2" || A[r].tagName === "H3") return !0;
  return !1;
}
function ll(A, n) {
  let r = 0;
  for (let u = n - 1; u >= 0 && /^H[1-6]$/.test(A[u].tagName); u -= 1) r += 800;
  return r;
}
function Oy(A) {
  if (!(A instanceof Element)) return 0;
  const n = Vu(A);
  if (!n.length) return 0;
  const r = {
    chords: A.dataset.showChords !== "false",
    ratios: A.dataset.showRatios !== "false",
    tetrachords: A.dataset.showTetrachords !== "false",
    intervals: A.dataset.showIntervals !== "false",
    roman: A.dataset.showRoman !== "false",
    degrees: A.dataset.showDegrees !== "false",
    thirds: A.dataset.showThirds !== "false"
  }, u = ui, h = [
    36,
    32,
    28,
    24,
    20,
    20
  ], f = [
    [0, 160],
    [240, 140],
    [200, 120],
    [60, 60],
    [160, 60],
    [160, 60]
  ];
  let a = 1, o = 0, d = 0;
  const U = () => {
    a += 1, o = 0;
  }, Q = (B, b) => {
    const m = d + B;
    if (d = 0, o + m <= u) {
      o += m;
      return;
    }
    if (b && m <= u) {
      U(), o = m;
      return;
    }
    let w = o + m;
    for (; w > u; )
      w -= u, a += 1;
    o = w;
  };
  return n.forEach((B, b) => {
    if (/^H[1-6]$/.test(B.tagName)) {
      const m = Math.max(0, Math.min(5, Number(B.tagName.slice(1)) - 1));
      Wu(n, b) && (o || d) && b > 0 && (d && Q(0, !0), U()), d += h[m] * 10 * 1.3 + f[m][0] + f[m][1];
      return;
    }
    if (B.classList.contains("summary-network-figure")) {
      const m = B.querySelector("svg")?.getBoundingClientRect() ?? B.getBoundingClientRect(), w = Math.min(Lu, Du);
      Q(Math.min(Xn, m.width > 0 ? w * m.height / m.width : w) * 15, !0);
      return;
    }
    if (B.classList.contains("summary-analysis-wrap")) {
      const m = B.querySelector(".summary-pattern-model");
      m && Q(Pu(Gu(m, r), 1) + 240, !0);
      return;
    }
    if (B.classList.contains("summary-synthesis-wrap")) {
      const m = B.querySelector("table");
      m && Q(Mu([...m.rows], 1) + 240, !0);
      return;
    }
    Q(Math.max(1, Math.ceil((B.textContent ?? "").length / 95)) * 12 * 20 * 1.15, !1);
  }), d && Q(0, !0), a;
}
async function Ny(A, { title: n = "Sommaire", onProgress: r } = {}) {
  if (!(A instanceof Element)) throw new Error("Le Sommaire n’est pas disponible.");
  const u = Vu(A);
  if (!u.length) throw new Error("Le Sommaire filtré est vide.");
  const h = {
    chords: A.dataset.showChords !== "false",
    ratios: A.dataset.showRatios !== "false",
    tetrachords: A.dataset.showTetrachords !== "false",
    intervals: A.dataset.showIntervals !== "false",
    roman: A.dataset.showRoman !== "false",
    degrees: A.dataset.showDegrees !== "false",
    thirds: A.dataset.showThirds !== "false"
  }, f = [], a = xy(), o = u.filter((B) => B.classList.contains("summary-network-figure")), d = a.then((B) => Hy(o, B.find((b) => b.name === mt)?.data));
  for (let B = 0; B < u.length; B += 1) {
    const b = u[B];
    let m = "contenu";
    if (/^H[1-6]$/.test(b.tagName)) {
      const w = Wu(u, B);
      f.push(By(b, { explicitPageBreakBefore: w && f.length > 0 })), m = "titres";
    } else if (b.classList.contains("summary-network-figure")) {
      const w = (await d).get(b);
      if (!w) throw new Error("Le graphique du réseau n’a pas pu être préparé.");
      f.push(new Le({
        children: [new MB({
          data: w.bytes,
          type: "png",
          transformation: {
            width: w.width,
            height: w.height
          },
          altText: {
            title: b.querySelector("figcaption")?.textContent?.trim() || n,
            description: b.querySelector("svg")?.getAttribute("aria-label") || n,
            name: `Graphique ${B + 1}`
          }
        })],
        alignment: fe.CENTER,
        keepLines: !0,
        spacing: {
          before: 0,
          after: 0
        }
      })), u[B + 1]?.classList.contains("summary-network-figure") && f.push(us()), m = "graphiques";
    } else if (b.classList.contains("summary-analysis-wrap")) {
      const w = b.querySelector(".summary-pattern-model");
      w && (f.push(Iy(w, h, ll(u, B))), B < u.length - 1 && f.push(us())), m = "tableaux détaillés";
    } else if (b.classList.contains("summary-synthesis-wrap")) {
      const w = b.querySelector("table");
      w && (f.push(my(w, ll(u, B))), B < u.length - 1 && f.push(us())), m = "tableaux de synthèse";
    } else {
      const w = u[B + 1];
      f.push(Ou(b, {
        keepNext: !!w?.matches(".summary-analysis-wrap, .summary-synthesis-wrap"),
        run: {
          color: "000000",
          font: il,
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
    ol(r, B + 1, u.length, m), (B + 1) % 20 === 0 && await vs();
  }
  const U = new _0({
    creator: "Harmonie naturelle",
    title: n,
    description: "Sommaire du réseau harmonique sélectionné",
    fonts: await a,
    styles: {
      default: {
        document: {
          run: {
            color: "000000",
            font: il,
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
            font: Xr,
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
            font: Xr,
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
            font: Xe,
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
            font: Xe,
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
            font: Xe,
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
            font: Xe,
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
            font: Xe,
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
          font: st,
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
        run: { font: mt }
      }]
    },
    sections: [{
      properties: { page: {
        size: {
          width: Tu,
          height: Su,
          orientation: Yn.PORTRAIT
        },
        margin: {
          top: Bs,
          right: ws,
          bottom: Bs,
          left: ws
        }
      } },
      children: f
    }]
  });
  ol(r, u.length, u.length, "création du fichier");
  const Q = sy(U);
  return Wn.compiler?.compile ? Wn.compiler.compile(U, void 0, Q).generateAsync({
    type: "blob",
    mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    compression: "DEFLATE",
    compressionOptions: { level: 1 }
  }) : Wn.toBlob(U, !1, Q);
}
export {
  Ny as createSummaryDocx,
  Oy as estimateSummaryWordPages
};
