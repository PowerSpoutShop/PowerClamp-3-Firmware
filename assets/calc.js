// PowerClamp 3 dump load calculator. Runs in the browser only, no server or internet needed.
(function (root) {
  "use strict";

  var LOSS = 0.94;          // 6% stator and wiring losses: power reaching the resistors = turbine x 0.94
  var MAX_CURRENT = 30;     // A, maximum diversion current
  var MODELS = {
    140: { crowbar: 140, swLimit: 125, min: 80,  max: 120, divert: 110, ohms: 15,  count: 2 },
    250: { crowbar: 250, swLimit: 230, min: 120, max: 220, divert: 210, ohms: 50,  count: 4 },
    400: { crowbar: 400, swLimit: 370, min: 220, max: 350, divert: 310, ohms: 120, count: 4 }
  };

  // model: 140/250/400, n: resistors, r: ohms each, v: divert voltage, turbine: W or null
  function calculate(model, n, r, v, turbine) {
    var m = MODELS[model];
    var each = v * v / r;
    var total = n * each;
    var res = {
      model: m,
      each: each,
      total: total,
      matches: total / LOSS,
      current: n * v / r,
      swCrowbar: Math.min(v * 1.12, m.swLimit),
      divertAtCrowbar: v >= m.crowbar,
      outOfRange: v < m.min || v > m.max
    };
    if (turbine != null && turbine > 0) {
      var reaching = turbine * LOSS;
      res.reaching = reaching;
      if (reaching <= total) {
        res.settled = v;
        res.holds = true;
        res.percent = reaching / total * 100;
      } else {
        res.settled = Math.sqrt(reaching * r / n);
        res.holds = false;
        res.above = res.settled - v;
      }
      res.settledEach = res.settled * res.settled / r;
      res.settledCurrent = n * res.settled / r;
      res.crowbarFires = res.settled >= m.crowbar;
    }
    return res;
  }

  root.PCCalc = { calculate: calculate, MODELS: MODELS, LOSS: LOSS, MAX_CURRENT: MAX_CURRENT };
  if (typeof module !== "undefined") module.exports = root.PCCalc;
})(typeof window !== "undefined" ? window : globalThis);
