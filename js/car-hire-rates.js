/**
 * Mane Logistics — Car hire rates (live / launch-ready)
 *
 * Rates vary by city. Research-sourced Naira figures (Lagos/Abuja/PH chauffeur &
 * rental benchmarks). Update RATES_BY_CITY, CAR_MULTIPLIER, ADDONS, OVERTIME_PER_HOUR
 * for your launch and keep in sync with your ops.
 *
 * Sources (indicative):
 * - Lagos: Toyota Camry ~₦70k/day, economy from ~₦50k (lagosrentalcars, nairaxi, etc.)
 * - Abuja/PH: economy from ~£87–88/day ≈ ₦50k–60k (Sixt, aggregators)
 * - Overtime: Nefolsons (Lagos) ₦5,000/hr after 8pm; similar practice elsewhere
 * - Inter-state: premium vs within-state (e.g. Lagos–Abuja trip pricing)
 */

(function (global) {
  // Base rates per city: Standard sedan, 24h (Naira). 4h ≈ 30%, 8h ≈ 55% of 24h.
  // Lagos & Abuja premium; PH mid; others slightly lower (typical market spread).
  var RATES_BY_CITY = {
    lagos:      { 4: 19500,  8: 35750,  24: 65000 },  // Premium city
    abuja:      { 4: 18000,  8: 33000,  24: 60000 },  // Capital
    'port-harcourt': { 4: 16500,  8: 30250,  24: 55000 },
    ibadan:     { 4: 15000,  8: 27500,  24: 50000 },
    benin:      { 4: 15000,  8: 27500,  24: 50000 },
    uyo:        { 4: 15000,  8: 27500,  24: 50000 },
    calabar:    { 4: 15000,  8: 27500,  24: 50000 },
    enugu:      { 4: 15000,  8: 27500,  24: 50000 },
    owerri:     { 4: 15000,  8: 27500,  24: 50000 }
  };

  // Car type multiplier (applied to base duration rate)
  var CAR_MULTIPLIER = {
    standard: 1,
    suv:      1.35,
    luxury:   1.85,
    bus:      1.55
  };

  // Out-of-state (inter-state) premium
  var OUT_OF_STATE_MULTIPLIER = 1.35;

  // Add-ons (Naira)
  var ADDONS = {
    security_escort: 25000,
    bouncer:         15000
  };

  // Overtime: per hour after booked duration (Naira). Aligned with local practice (e.g. Nefolsons ₦5,000/hr).
  var OVERTIME_PER_HOUR = 5000;

  function getBaseRate(cityKey, duration) {
    var key = (cityKey || 'lagos').toLowerCase();
    var rates = RATES_BY_CITY[key] || RATES_BY_CITY.lagos;
    return rates[duration] || rates['24'];
  }

  function getTotalNaira(options) {
    var city = options.city || 'lagos';
    var duration = options.duration || '24';
    var carType = options.carType || 'standard';
    var outOfState = options.outOfState === true;
    var security = options.security === true;
    var bouncer = options.bouncer === true;

    var base = getBaseRate(city, duration);
    var withCar = Math.round(base * (CAR_MULTIPLIER[carType] || 1));
    if (outOfState) withCar = Math.round(withCar * OUT_OF_STATE_MULTIPLIER);
    if (security) withCar += ADDONS.security_escort;
    if (bouncer) withCar += ADDONS.bouncer;
    return withCar;
  }

  function getOvertimeRate() {
    return OVERTIME_PER_HOUR;
  }

  global.ManeCarHireRates = {
    RATES_BY_CITY: RATES_BY_CITY,
    CAR_MULTIPLIER: CAR_MULTIPLIER,
    ADDONS: ADDONS,
    OVERTIME_PER_HOUR: OVERTIME_PER_HOUR,
    getBaseRate: getBaseRate,
    getTotalNaira: getTotalNaira,
    getOvertimeRate: getOvertimeRate
  };
})(typeof window !== 'undefined' ? window : this);
