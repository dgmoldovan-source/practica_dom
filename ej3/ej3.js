/*1.1 Basandote en el array siguiente, crea una lista ul > li 
dinámicamente en el html que imprima cada uno de los paises.*/

const countries = ['Japón', 'Nicaragua', 'Suiza', 'Australia', 'Venezuela'];

const myUlCountries = document.createElement("ul");
for (let i = 0; i < countries.length; i++) {
        const liCountry = document.createElement("li");
        liCountry.innerHTML=countries[i];
        myUlCountries.appendChild(liCountry);
}
document.body.appendChild(myUlCountries);

//1.2 Elimina el elemento que tenga la clase .fn-remove-me.

const elementToDelete = document.querySelector(".fn-remove-me");
elementToDelete.remove();

/*1.3 Utiliza el array para crear dinamicamente una lista ul > li de elementos 
en el div de html con el atributo data-function="printHere".*/

const cars = ['Mazda 6', 'Ford fiesta', 'Audi A4', 'Toyota corola'];
const divForCars = document.querySelector('[data-function="printHere"]');
console.log(divForCars);
const myUlCars = document.createElement("ul");
for (let i = 0; i < cars.length; i++) {
        const liCar = document.createElement("li");
        liCar.innerHTML=cars[i];
        console.log(liCar);
        myUlCars.appendChild(liCar);
}
console.log(myUlCars);
divForCars.appendChild(myUlCars);

/*1.4 Crea dinamicamente en el html una serie de divs que contenga un elemento 
h4 para el titulo y otro elemento img para la imagen.*/

const countries2 = [
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=1'}, 
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=2'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=3'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=4'},
	{title: 'Random title', imgUrl: 'https://picsum.photos/300/200?random=5'}
];

for (const country2 of countries2){
        const divCountry = document.createElement("div");
        divCountry.classList.add("divsToDeleteIfButton");
        const h4Country = document.createElement("h4");
        h4Country.innerHTML = country2.title;
        divCountry.appendChild(h4Country);
        const imgCountry = document.createElement("img");
        imgCountry.src = country2.imgUrl;
        divCountry.appendChild(imgCountry);
        document.body.appendChild(divCountry);
}


/*1.5 Basandote en el ejercicio anterior. Crea un botón que elimine el último 
elemento de la serie de divs.*/


const removeButton = document.createElement("button");
removeButton.innerText="ELIMINA LA ÚLTIMA";
document.body.appendChild(removeButton);

removeButton.addEventListener("click", ()=> {
    const divsToDelete = document.querySelectorAll(".divsToDeleteIfButton");
    try{
        divsToDelete[divsToDelete.length-1].remove();
    }catch{
        console.log("No quedan elementos para eliminar.");
    }
})

/*1.6 Basandote en el ejercicio anterior. Crea un botón para cada uno de los 
divs que elimine ese mismo elemento del html.*/

const divsForButton = document.querySelectorAll(".divsToDeleteIfButton");

divsForButton.forEach(divForButton => {
    const removeElementButton = document.createElement("button");
    removeElementButton.innerText="elimina ESTE elemento";
    divForButton.appendChild(removeElementButton);
    removeElementButton.addEventListener("click", ()=> divForButton.remove());

})