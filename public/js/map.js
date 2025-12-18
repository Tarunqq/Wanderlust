//MapTiler
// let mapToken=maptoken;

    maptilersdk.config.apiKey = maptoken;
    const map = new maptilersdk.Map({
    container: 'map', // container's id or the HTML element to render the map
    style: maptilersdk.MapStyle.STREETS,
    center:listing.geometry.coordinates,//startpositioning [lng,lat]
    zoom:9,
    });

const marker=new maptilersdk.Marker({color:"red"})
  .setLngLat(listing.geometry.coordinates)
  .setPopup(new maptilersdk.Popup({ offset: 25 })
  .setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after the Booking</p>`))
  .addTo(map);
