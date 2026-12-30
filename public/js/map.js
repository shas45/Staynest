const mapElement = document.getElementById("map");

if (mapElement) {
    const mapToken = mapElement.dataset.mapToken;
    const coordinates = JSON.parse(mapElement.dataset.coordinates);

    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: "map",
        center: coordinates,
        zoom: 12
    });

    new mapboxgl.Marker()
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML("<p>Exact location provided after booking</p>"))
        .addTo(map);
}