/**
 * Mane Group — shared map helpers (Leaflet + OpenStreetMap)
 * City coordinates: Nigeria (Lagos, Abuja, etc.)
 */
(function (global) {
  var CITIES = {
    lagos: { lat: 6.5244, lng: 3.3792, name: 'Lagos' },
    abuja: { lat: 9.0765, lng: 7.3986, name: 'Abuja' },
    'port-harcourt': { lat: 4.8156, lng: 7.0498, name: 'Port Harcourt' },
    ibadan: { lat: 7.3775, lng: 3.9470, name: 'Ibadan' },
    benin: { lat: 6.3381, lng: 5.6037, name: 'Benin' },
    uyo: { lat: 5.0513, lng: 7.9333, name: 'Uyo' },
    calabar: { lat: 4.9517, lng: 8.3221, name: 'Calabar' },
    enugu: { lat: 6.4521, lng: 7.5104, name: 'Enugu' },
    owerri: { lat: 5.4927, lng: 7.0358, name: 'Owerri' }
  };

  function getCityCenter(cityKey) {
    var key = (cityKey || 'lagos').toLowerCase().replace(/\s+/g, '-');
    return CITIES[key] || CITIES.lagos;
  }

  /**
   * Create a Leaflet map in element id, centered on city or [lat,lng].
   * @param {string} containerId - ID of div for the map
   * @param {object} opts - { center: [lat,lng] or city key, zoom: number, scrollWheelZoom: bool }
   * @returns {L.Map}
   */
  function initMap(containerId, opts) {
    opts = opts || {};
    var center = opts.center;
    if (!center || !Array.isArray(center)) {
      var city = getCityCenter(opts.city || center);
      center = [city.lat, city.lng];
    }
    var zoom = opts.zoom != null ? opts.zoom : 13;
    var map = L.map(containerId).setView(center, zoom);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    if (opts.scrollWheelZoom !== false) map.scrollWheelZoom.enable();
    return map;
  }

  /**
   * Add a marker with optional icon (car, rider, pickup, etc.)
   */
  function addMarker(map, lat, lng, opts) {
    opts = opts || {};
    var icon = opts.icon;
    if (icon === 'car' || icon === 'driver') {
      opts.icon = L.divIcon({
        className: 'mane-marker mane-marker-car',
        html: '<span aria-hidden="true">🚗</span>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
    } else if (icon === 'rider' || icon === 'bike') {
      opts.icon = L.divIcon({
        className: 'mane-marker mane-marker-rider',
        html: '<span aria-hidden="true">🏍️</span>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });
    } else if (icon === 'pickup') {
      opts.icon = L.divIcon({
        className: 'mane-marker mane-marker-pickup',
        html: '<span aria-hidden="true">📍</span>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
    } else if (icon === 'delivery' || icon === 'destination') {
      opts.icon = L.divIcon({
        className: 'mane-marker mane-marker-delivery',
        html: '<span aria-hidden="true">🎯</span>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });
    }
    return L.marker([lat, lng], opts).addTo(map);
  }

  /**
   * Slight offset from center for multiple markers (avoid overlap)
   */
  function offsetCoord(lat, lng, metersLat, metersLng) {
    // ~111320 m per degree lat; 111320*cos(lat) per degree lng
    var dy = (metersLat || 0) / 111320;
    var dx = (metersLng || 0) / (111320 * Math.cos((lat * Math.PI) / 180));
    return [lat + dy, lng + dx];
  }

  global.ManeMaps = {
    CITIES: CITIES,
    getCityCenter: getCityCenter,
    initMap: initMap,
    addMarker: addMarker,
    offsetCoord: offsetCoord
  };
})(typeof window !== 'undefined' ? window : this);
