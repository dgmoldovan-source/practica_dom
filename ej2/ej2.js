//console.log("ej2 cargado");

//1.1 Inserta dinamicamente en un html un div vacio con javascript.
const myDiv = document.createElement("div");
document.body.appendChild(myDiv);

//1.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
const myDiv2 = document.createElement("div");
const myP = document.createElement("p");
myDiv2.appendChild(myP);
document.body.appendChild(myDiv2);

//1.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un 
// loop con javascript.

const myDiv3 = document.createElement("div");
for (let i = 0; i < 6; i++) {
        // guardamos cada tarea en la variable task recién creada
        const myPLoop = document.createElement("p");
        myDiv3.appendChild(myPLoop);

}
document.body.appendChild(myDiv3);


//1.4 Inserta dinamicamente con javascript en un html una p con el 
//	texto 'Soy dinámico!'.
const myDiv4 = document.createElement("div");
const myPTexto = document.createElement("p");
myPTexto.innerHTML="¡Soy dinámico!";
myDiv4.appendChild(myPTexto);
document.body.appendChild(myDiv4);

//1.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
const myH2 = document.querySelector(".fn-insert-here");
myH2.innerHTML="Wubba Lubba dub du";
document.body.appendChild(myH2);

//1.6 Basandote en el siguiente array crea una lista ul > li con 
//los textos del array.
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];

const myUlApps = document.createElement("ul");
for (let i = 0; i < apps.length; i++) {
        // guardamos cada tarea en la variable task recién creada
        const liApp = document.createElement("li");
        liApp.innerHTML=apps[i];
        myUlApps.appendChild(liApp);
}
document.body.appendChild(myUlApps);

//1.7 Elimina todos los nodos que tengan la clase .fn-remove-me
const elementsToDelete = document.querySelectorAll(".fn-remove-me");
elementsToDelete.forEach(element => element.remove());

//1.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. 
//Recuerda que no solo puedes insertar elementos con .appendChild.

const divsForP = document.querySelectorAll("div.fn-insert-here");
console.log(divsForP);
const pForDivs = document.createElement("p");
pForDivs.innerHTML="¡Voy en medio!";
divsForP[0].after(pForDivs);


//1.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase 
//	.fn-insert-here

divsForP.forEach(divForP => {
    const myPForDiv = document.createElement("p");
    myPForDiv.innerHTML = "¡Voy dentro!";
    divForP.appendChild(myPForDiv);
})