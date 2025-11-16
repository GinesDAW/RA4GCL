//Ejercicio 1
let articulos = [
  { "codigo": 1, "descripcion": "Mouse inalámbrico", "precio": 25.99, "tipo": "Periféricos" },
  { "codigo": 2, "descripcion": "Teclado mecánico", "precio": 49.99, "tipo": "Periféricos" },
  { "codigo": 3, "descripcion": "Monitor 24 pulgadas", "precio": 179.99, "tipo": "Electrónica" },
  { "codigo": 4, "descripcion": "Disco duro externo 1TB", "precio": 89.99, "tipo": "Electrónica" },
  { "codigo": 5, "descripcion": "Auriculares con micrófono", "precio": 34.99, "tipo": "Periféricos" },
  { "codigo": 6, "descripcion": "Cable HDMI 2m", "precio": 12.99, "tipo": "Accesorios" },
  { "codigo": 7, "descripcion": "Cargador USB-C", "precio": 19.99, "tipo": "Accesorios" },
  { "codigo": 8, "descripcion": "Lámpara LED de escritorio", "precio": 29.99, "tipo": "Mobiliario" },
  { "codigo": 9, "descripcion": "Silla ergonómica", "precio": 199.99, "tipo": "Mobiliario" },
  { "codigo": 10, "descripcion": "Webcam Full HD", "precio": 69.99, "tipo": "Electrónica" },
  { "codigo": 11, "descripcion": "Tarjeta de memoria 128GB", "precio": 24.99, "tipo": "Accesorios" },
  { "codigo": 12, "descripcion": "Base para laptop ajustable", "precio": 39.99, "tipo": "Mobiliario" },
  { "codigo": 13, "descripcion": "Router WiFi 6", "precio": 129.99, "tipo": "Electrónica" },
  { "codigo": 14, "descripcion": "Impresora multifuncional", "precio": 249.99, "tipo": "Electrónica" },
  { "codigo": 15, "descripcion": "Smartwatch deportivo", "precio": 59.99, "tipo": "Electrónica" },
  { "codigo": 16, "descripcion": "Cámara de seguridad inalámbrica", "precio": 99.99, "tipo": "Electrónica" },
  { "codigo": 17, "descripcion": "Micrófono de condensador", "precio": 74.99, "tipo": "Periféricos" },
  { "codigo": 18, "descripcion": "Controlador MIDI", "precio": 119.99, "tipo": "Periféricos" },
  { "codigo": 19, "descripcion": "Altavoz Bluetooth portátil", "precio": 45.99, "tipo": "Electrónica" },
  { "codigo": 20, "descripcion": "Kit de herramientas para PC", "precio": 18.99, "tipo": "Accesorios" }
];

/*1.1.Escribe una función que reciba como parámetro el array de artículos, 
un tipo de artículo (por ejemplo, "Electrónica") y un precio máximo. 
La función debe devolver un array con todos los artículos que pertenezcan a ese tipo 
y tengan un precio menor o igual al especificado.*/

function filtrarTipoPrecio(articulos, tipo, maxPrecio){
    return articulos.filter(a => a.tipo === tipo && a.precio <= maxPrecio); //Usamos filter para crear un nuevo array que nos devuelva la información con el filtro especificado, en este caso el precio máximo.

}

console.log("Ejercicio 1: Función de filtro:");
console.log(filtrarTipoPrecio(articulos, "Electrónica", 100)); //Ponemos un precio fijo maximo que hará de filtro. En este caso, muestra los que no superan los 100 euros

/*1.2. Escribe una función que reciba como parámetro el array de artículos y modifique las descripciones de los artículos para que todas las descripciones comiencen con mayúsculas y el resto de las letras estén en minúsculas. 
La función debe devolver el array modificado.*/ 

function normalizarDescripciones(articulos) {
    return articulos.map(a => { //Usamos map para crear de nuevo un nuevo array, pero modificando cada articulo como queramos, en este caso normalizando (poniendo en mayúsculas)
        a.descripcion =
            a.descripcion.charAt(0).toUpperCase() + //El primer caracter en mayúsculas
            a.descripcion.slice(1).toLowerCase(); //Usamos slice para separar el resto y lo ponemos en minusculas
        return a; //Devuelve los artículos ya modificados, como un array nuevo
    });
}

console.log("Ejercicio 2. Normalizar descripciones:");
console.log(normalizarDescripciones(articulos));

/*1.3. Escribe una función que reciba como parámetro el array de artículos y una cadena.
La función debe devolver un array con los artículos que tienen esa cadena en la descripción. */ 

function buscarPorDescripcion(articulos, cadena) {
    cadena = cadena.toLowerCase(); //Es mejor poner la cadena en minuscula para evitar errores a la hora de introducirla
    return articulos.filter(a =>
        a.descripcion.toLowerCase().includes(cadena) //Usamos el filter, pero ahora especificamos que queremos que contenga la palabra que queramos
    );
}

console.log("Ejercicio 3. Buscar artículos por descripción: ");
console.log(buscarPorDescripcion(articulos, "cam")); //Tomamos de ejemplo cam como descripción

/*1.4. Escribe una función que recibe como parámetro el array y un tipo de artículo, 
y devuelve un objeto con dos atributos; cantidad y preciomedio.
 que contendrán la cantidad y el precio medio de los artículos de ese tipo.*/ 

function resumenPorTipo(articulos, tipo) {
    const filtrados = articulos.filter(a => a.tipo === tipo); //Filtramos los artículos que sean del tipo indicado
    const cantidad = filtrados.length; //Contamos los artículos de ese tipo concreto
    let preciomedio = 0; //Inicializamos el precio medio a 0

    if (cantidad > 0) { //Si hay al menos un artículo de ese tipo
        let suma = 0; //Usamos suma para ir acumulando la suma de precios
        for (let i = 0; i < filtrados.length; i++) { //Recorremos todos los artículos filtrados
            suma += filtrados[i].precio; //Sumamos el precio de cada artículo
        }
        preciomedio = suma / cantidad; //Calculamos el precio medio dividiendo la suma entre la cantidad
    }

    return {cantidad, preciomedio}; //Devolvemos un objeto con la cantidad y el precio medio
}

console.log("Ejercicio 4. Resumen por tipo (Electrónica):");
console.log(resumenPorTipo(articulos, "Electrónica"));


/*1.5. Escribe una función que reorganice el array de artículos según el precio, 
en orden ascendente o descendente (según un parámetro de entrada)*/

function ordenarPorPrecio(articulos, orden = "asc") {
    let copia = articulos.slice(); //Hacemos una copia del array para no cambiarlo por error y usamos este para modificarlo

    if (orden === "asc") { //Si el parámetro es asc (ascendente)
        copia.sort((a, b) => a.precio - b.precio); //Ordenamos de menor a mayor precio
    } else if (orden === "desc") { //Si el parámetro es desc
        copia.sort((a, b) => b.precio - a.precio); //Ordenamos de mayor a menor precio
    }

    return copia; //Devolvemos la copia ya ordenada
}

console.log("Ejercicio 5. Ordenar por precio ascendente:");
console.log(ordenarPorPrecio(articulos, "asc"));

console.log("Ejercicio 5. Ordenar por precio descendente:");
console.log(ordenarPorPrecio(articulos, "desc"));

