/*Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html 
que imprima cada uno de los albums.*/

const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const myUlAlbums = document.createElement("ul");
albums.forEach(album => {
    const liAlbum = document.createElement("li");
        liAlbum.innerHTML=album;
        myUlAlbums.appendChild(liAlbum);
});

document.body.appendChild(myUlAlbums);