// Impossible List maps: self-hosted d3-geo + topojson, no third-party requests.
(function () {
  var US_VISITED = ["Alabama","Arizona","Arkansas","California","Colorado","Delaware","Florida","Georgia","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Maine","Maryland","Massachusetts","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];
  // England and Scotland both sit inside the "United Kingdom" shape on this map.
  var WORLD_VISITED = { "United Kingdom": "England & Scotland", "Ireland": "Ireland", "Iceland": "Iceland", "Czechia": "Czech Republic", "Germany": "Germany", "Netherlands": "Netherlands", "Australia": "Australia", "New Zealand": "New Zealand", "Canada": "Canada", "United States of America": "United States" };

  function draw(sel, geo, projection, isVisited, label) {
    var host = document.querySelector(sel);
    if (!host) return;
    var W = 975, H = sel === '#map-us' ? 610 : 500;
    var path = d3.geoPath(projection);
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', host.getAttribute('data-label'));
    geo.features.forEach(function (f) {
      var p = document.createElementNS(svgNS, 'path');
      p.setAttribute('d', path(f));
      var v = isVisited(f);
      p.setAttribute('class', 'map-area' + (v ? ' visited' : ''));
      var t = document.createElementNS(svgNS, 'title');
      t.textContent = label(f) + (v ? ' ✓ visited' : '');
      p.appendChild(t);
      svg.appendChild(p);
    });
    host.appendChild(svg);
  }

  Promise.all([
    fetch('../assets/data/us-states.json').then(function (r) { return r.json(); }),
    fetch('../assets/data/world.json').then(function (r) { return r.json(); })
  ]).then(function (d) {
    var states = topojson.feature(d[0], d[0].objects.states);
    draw('#map-us', states, d3.geoAlbersUsa().fitSize([975, 610], states),
      function (f) { return US_VISITED.indexOf(f.properties.name) > -1; },
      function (f) { return f.properties.name; });
    var world = topojson.feature(d[1], d[1].objects.countries);
    world.features = world.features.filter(function (f) { return f.properties.name !== 'Antarctica'; });
    draw('#map-world', world, d3.geoNaturalEarth1().fitSize([975, 500], world),
      function (f) { return !!WORLD_VISITED[f.properties.name]; },
      function (f) { return WORLD_VISITED[f.properties.name] || f.properties.name; });
  }).catch(function () {
    document.querySelectorAll('.map-card').forEach(function (c) { c.insertAdjacentHTML('beforeend', '<p>Map failed to load.</p>'); });
  });
})();
