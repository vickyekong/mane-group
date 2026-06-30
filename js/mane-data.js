/**
 * Mane Group — mock data layer (replace with API in production)
 */
(function (global) {
  var LISTINGS = [
    { id: 'L001', brand: 'Toyota', model: 'Camry', year: 2022, price: 12500000, mileage: 42000, fuel: 'Petrol', transmission: 'Automatic', location: 'Lagos', seats: 5, verified: true, featured: true, emoji: '🚗', use: 'daily' },
    { id: 'L002', brand: 'Honda', model: 'Accord', year: 2021, price: 9800000, mileage: 55000, fuel: 'Petrol', transmission: 'Automatic', location: 'Abuja', seats: 5, verified: true, featured: false, emoji: '🚙', use: 'executive' },
    { id: 'L003', brand: 'Toyota', model: 'Prado', year: 2020, price: 28500000, mileage: 68000, fuel: 'Diesel', transmission: 'Automatic', location: 'Port Harcourt', seats: 7, verified: true, featured: true, emoji: '🚐', use: 'family' },
    { id: 'L004', brand: 'Mercedes-Benz', model: 'E-Class', year: 2023, price: 45000000, mileage: 12000, fuel: 'Petrol', transmission: 'Automatic', location: 'Lagos', seats: 5, verified: true, featured: false, emoji: '✨', use: 'executive' },
    { id: 'L005', brand: 'Toyota', model: 'Hiace', year: 2019, price: 15200000, mileage: 95000, fuel: 'Diesel', transmission: 'Manual', location: 'Ibadan', seats: 14, verified: false, featured: false, emoji: '🚌', use: 'commercial' },
    { id: 'L006', brand: 'Lexus', model: 'RX 350', year: 2022, price: 32000000, mileage: 28000, fuel: 'Petrol', transmission: 'Automatic', location: 'Lagos', seats: 5, verified: true, featured: false, emoji: '🚗', use: 'family' }
  ];

  var DELIVERY_RATES = { same_day: 3500, express: 5500, scheduled: 2500 };

  function getListing(id) {
    return LISTINGS.find(function (l) { return l.id === id; });
  }

  function filterListings(opts) {
    opts = opts || {};
    return LISTINGS.filter(function (l) {
      if (opts.maxPrice && l.price > opts.maxPrice) return false;
      if (opts.brand && l.brand.toLowerCase() !== opts.brand.toLowerCase()) return false;
      if (opts.location && l.location.toLowerCase() !== opts.location.toLowerCase()) return false;
      if (opts.transmission && l.transmission !== opts.transmission) return false;
      if (opts.verifiedOnly && !l.verified) return false;
      if (opts.q) {
        var q = opts.q.toLowerCase();
        if ((l.brand + ' ' + l.model).toLowerCase().indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  function recommendVehicles(budget, carType, intendedUse) {
    return LISTINGS.filter(function (l) {
      if (budget && l.price > budget) return false;
      if (intendedUse && l.use !== intendedUse) return false;
      if (carType === 'suv' && l.seats < 6) return false;
      if (carType === 'sedan' && l.seats > 5) return false;
      return true;
    }).sort(function (a, b) {
      return (b.verified - a.verified) || (a.price - b.price);
    }).slice(0, 4);
  }

  function estimateDelivery(type, distanceKm) {
    var base = DELIVERY_RATES[type] || 2500;
    return Math.round(base + (distanceKm || 5) * 120);
  }

  function optimizeRoute(stops) {
    if (!stops || stops.length < 2) return stops || [];
    return stops.slice().sort(function () { return Math.random() - 0.5; });
  }

  global.ManeData = {
    LISTINGS: LISTINGS,
    DELIVERY_RATES: DELIVERY_RATES,
    getListing: getListing,
    filterListings: filterListings,
    recommendVehicles: recommendVehicles,
    estimateDelivery: estimateDelivery,
    optimizeRoute: optimizeRoute
  };
})(window);
