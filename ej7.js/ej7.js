
const places = ["Gondor", "Mordor", "Rivendel", "La Comarca", "Nümenor"];

const divForUl = document.querySelector('[data-function="printHere"]');
const myUlPlaces = document.createElement("ul");
places.forEach(place => {
        const liPlace = document.createElement("li");
        liPlace.innerHTML=place;
        myUlPlaces.appendChild(liPlace);
});

//console.log(myUlPlaces);
//console.log(divForUl);

divForUl.appendChild(myUlPlaces);