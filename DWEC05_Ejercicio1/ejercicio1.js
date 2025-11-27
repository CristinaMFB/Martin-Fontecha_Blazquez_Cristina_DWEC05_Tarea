/*Completa el archivo ejercicio1.js para que realice los siguientes cambios en el contenido.

1. Modifica el contenido del título, poniéndole tu nombre.

2. Modifica la imagen que muestra el segundo artículo.

3. Oculta el último articulo.

4. Recorre los artículos y añade al inicio de la cabecera el número de noticia (1- Hospitalizado...)

5. Añade la clase cabecera (ya esta declarada en los estilos), al primer div de cada artículo.

6. Busca en todos los artículos donde aparece la cadena "Servicio Murciano de Salud", y sustitúyela por "S.M.S" (¿método replace de cadenas?).*/

document.addEventListener("DOMContentLoaded", function () {
    /*APARTADO 1. Modifica el contenido del título, poniéndole tu nombre.*/
    //let nuevoTitulo = document.body.children[0];
    //console.log(nuevoTitulo);
    let nuevoTitulo = document.getElementById('titulo');
    //console.log(nuevoTitulo);
    nuevoTitulo.innerText = 'Cristina Martín-Fontecha Blázquez';

    /*APARTADO 2. Modifica la imagen que muestra el segundo artículo.*/
    //let imagenArticulo2 = document.body.children[1].children[0].children[1].children[2];
    //console.log(imagenArticulo2);
    //imagenArticulo2.src = 'noticia2-nueva.jpg';
    let articulos = document.querySelectorAll("#noticias article");
    //console.log(articulos);
    let imagenArticulo2 = articulos[1].querySelector("img");
    // console.log(imagenArticulo2);
    imagenArticulo2.src = 'noticia2-nueva.jpg';

    /*APARTADO 3. Oculta el último articulo.*/
    // let ultimoArticulo = document.body.children[1].children[1].children[2];
    //console.log(ultimoArticulo);
    //ultimoArticulo.innerHTML = "";
    let ultimoArticulo = articulos[articulos.length - 1];
    //console.log(ultimoArticulo);
    ultimoArticulo.innerHTML = "";

    /*APARTADO 4. Recorre los artículos y añade al inicio de la cabecera el número de noticia (1- Hospitalizado...)*/
    for (let i = 0; i < articulos.length - 1; i++) { //articulos.length - 1 porque en el apartado 3 he ocultado el último artículo, por lo que el div está vacío
        let cabeceraArticulo = articulos[i].querySelector("div");
        //console.log(cabeceraArticulo);
        cabeceraArticulo.textContent = (i + 1) + " - " + cabeceraArticulo.textContent;
    }

    /*APARTADO 5. 
    Añade la clase cabecera (ya esta declarada en los estilos), al primer div de cada artículo.*/
    for (let i = 0; i < articulos.length - 1; i++) { //articulos.length - 1 porque en el apartado 3 he ocultado el último artículo, por lo que el div está vacío
        let cabeceraArticulo = articulos[i].querySelector("div");
        //console.log(cabeceraArticulo);
        cabeceraArticulo.classList.add("cabecera");
    }

    /*APARTADO 6. Busca en todos los artículos donde aparece la cadena "Servicio Murciano de Salud", y sustitúyela por "S.M.S" (¿método replace de cadenas?).*/
    for (let i = 0; i < articulos.length - 1; i++) {
        let articulo = articulos[i];
        //console.log(articulo);
        articulo.innerHTML = articulo.innerHTML.replace("Servicio Murciano de Salud", "S.M.S");
    }
});