/*Completa el archivo ejercicio2.js para crear los siguientes elementos en la web:

1. Un título con tu nombre.

2. Un elemento contenedor, que contendrá los artículos de la tienda.

3. Cada artículo contiene un nombre, una descripción, un precio y una imagen. Estos datos los leemos 
del array datos, que tenemos disponible en el archivo datos.js y ya se encuentra cargado en la web

4. Añade las clases necesarias a los elementos y completa el archivo estilos.css para conseguir un aspecto similar al del enunciado.

NOTA: El ejemplo contiene 8 artículos, pero el código generado debería funcionar con cualquier número de artículos.*/

/*APARTADO 1. Un título con tu nombre.*/
let titulo = document.createElement("h1"); //Crear h1
titulo.textContent = "Cristina Martín-Fontecha Blázquez"; //Añadir el texto
titulo.classList.add("titulo"); //Añadir clase titulo
document.body.appendChild(titulo); //Añadir al body

/*APARTADO 2. Un elemento contenedor, que contendrá los artículos de la tienda.*/
let contenedor = document.createElement("div"); //Crear div
contenedor.classList.add("contenedor"); //Añadir clase contenedor
document.body.appendChild(contenedor); //Añadir al body

/*APARTADO 3. Cada artículo contiene un nombre, una descripción, un precio y una imagen. Estos datos los leemos 
del array datos, que tenemos disponible en el archivo datos.js y ya se encuentra cargado en la web*/
for (let i = 0; i < datos.length; i++) {
    let bicicleta = datos[i]; 

    let contenedorBicicleta = document.createElement("div"); //Crear contenedor ("div") individual para cada bicicleta
    contenedorBicicleta.classList.add("bicicleta"); //Añadir clase 

    let nombre = document.createElement("p"); //Crear elemento párrafo para el nombre de cada una de las bicicletas. (He decidido añadirlo 
    // tipo párrafo y no como título ya que en la imagen aparece igual a la descripción y al precio, pero en negrita).
    nombre.textContent = bicicleta.nombre; //Nombre de la bicicleta sacado del array datos
    nombre.classList.add("texto", "nombre"); //Añadir la clase texto, para aplicar un estilo común al nombre, descripción y precio. Y añadir la clase nombre para poner el estilo concreto del nombre, en negrita

    let descripcion = document.createElement("p"); //Crear elemento párrafo
    descripcion.textContent = bicicleta.descripcion; //Descripción sacada del array de datos
    descripcion.classList.add("texto"); //Añadir clase texto (la misma que nombre y precio)

    let precio = document.createElement("p"); //Crear elemento párrafo
    precio.textContent = bicicleta.precio + " €"; //Precio sacado del array de datos, pero concatenando el símbolo del euro
    precio.classList.add("texto"); //Añadir clase texto (la misma que nombre y descripción)

    let imagen = document.createElement("img"); //Crear elemento img
    imagen.src = bicicleta.imagen; //El URL de la imagen de la bicicleta sacado del array de datos
    imagen.alt = bicicleta.nombre; //El texto de la imagen sería el nombre de la bicicleta sacado del array de datos también
    imagen.classList.add("imagen"); //Añadir clase imagen


    //Añadir todos los elementos al contenedor individual "contenedorBicicleta"
    contenedorBicicleta.appendChild(nombre);
    contenedorBicicleta.appendChild(descripcion);
    contenedorBicicleta.appendChild(precio);
    contenedorBicicleta.appendChild(imagen);

    //Añadir cada bicicleta "contenedorBicicleta" al contenedor principal que contiene los artículos de la tienda
    contenedor.appendChild(contenedorBicicleta);
    
}