var legend = L.control({position: 'topright'});
legend.onAdd = function () {
    var div = L.DomUtil.create('div', 'info legend');
    div.innerHTML = "<b>Population</b><br>Low<br>High";
    return div;
};
legend.addTo(map);