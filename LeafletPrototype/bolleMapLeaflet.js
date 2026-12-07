

// Leaflet løsning til kortet som vi endte med at gå væk fra grundet at kortet ikke var vores fokuspunkt for projektets forløb
// DOM Manipulation til sidebaren--- de forskellige const der skal bruges//
const sideBar = document.querySelector("#sidebar")
const nameOfRestaurant = document.querySelector("#nameOfRestaurant")
const category = document.querySelector("#category")
const description = document.querySelector("#description")
const closeSideBarButton = document.querySelector("#closeSideBarButton")
const searchInput = document.querySelector("#searchInput")
const searchResults = document.querySelector("#searchResults")
let allLocationsArray = []

// eventlistener på input feltet//
searchInput.addEventListener("input", ()=>{
    console.log(searchInput.value)
let filteredlocations = allLocationsArray.filter((location)=> {
    return location.properties.name.toLowerCase().includes(searchInput.value.toLowerCase())


})
    console.log(filteredlocations)
})



// Map script

import {LeafletMap, TileLayer, Marker, Icon, LayerGroup, LayersControl} from 'leaflet';

// Selve kortet
const map = new LeafletMap('map').setView([55.6761, 12.5683], 13);
// Tilelayer altså hvilken type kort det er/ baggrund
new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

/* // Første test punkt på mappet
// const marker = new Marker([55.6762, 12.5683]).addTo(map);
*/
////// Filtrering af de forskellige kategorier /////OBS DER SKAL MULIGVIS LAVES FLERE!!!
const toGo = new LayerGroup();
const sitting = new LayerGroup();
const closed = new LayerGroup();
const bmoImposter = new LayerGroup();
toGo.addTo(map)
sitting.addTo(map)
closed.addTo(map)
bmoImposter.addTo(map)
const filterCheckboxes = new LayersControl(null, {ToGo: toGo, Siddepladser: sitting, Lukket: closed, BMOImposter: bmoImposter})
filterCheckboxes.addTo(map)



// Funktion til at rendere data ind på mappet //
function renderDataToMap(locationData){

    const newIcon = new Icon({
        iconUrl: `bollemap filer/${locationData.properties.icon}`,
        iconSize: [32, 32]
    })

    const marker = new Marker([locationData.geometry.coordinates[1], locationData.geometry.coordinates[0]], {icon: newIcon});
    marker.bindPopup(`${locationData.properties.name}
            <br>
            ${locationData.properties.category}
            <br>
            ${locationData.properties.description}`);

    // eventlistener til sidebar //
     marker.on("click", ()=>{
       nameOfRestaurant.textContent = locationData.properties.name;
       category.textContent = locationData.properties.category
         description.innerHTML = locationData.properties.description
         sideBar.style.display = "block"
     })


    if (locationData.properties.category === "To Go BMO"){toGo.addLayer(marker)}
    else if (locationData.properties.category === "Har siddepladser (indendørs)"){sitting.addLayer(marker)}
    else if (locationData.properties.category === "Lukket"){closed.addLayer(marker)}
    else if (locationData.properties.category === "BMO-imposter"){bmoImposter.addLayer(marker)}

}
// fetch af alle lokationer der allerede er på deres kort
fetch("bollemap filer/BMO.geojson")
    .then(response=>response.json())
    .then(allLocationsData =>{
        allLocationsArray = allLocationsData.features

        ////////////for loop med funktionen så vi får alle steder ind på kortet kortet///////////////////

        for(let i = 0; i<allLocationsData.features.length; i++){

            renderDataToMap(allLocationsData.features[i])

        }
        ////////////for loop med funktionen så vi får alle steder ind på kortet///////////////////
    })
    .catch(error=>{console.log(`Der er sket en fejl ${error}`)})


// eventlistener til luk sidebar knap//
closeSideBarButton.addEventListener("click", ()=>{
    sideBar.style.display = "none"
})




