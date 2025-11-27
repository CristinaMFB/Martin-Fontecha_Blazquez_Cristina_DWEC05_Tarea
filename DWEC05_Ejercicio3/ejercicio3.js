//Input para introducir el nombre
let inputNombre = document.createElement("input");
inputNombre.placeholder = "Nombre";
inputNombre.id = "nombre";

//Input para introducir el apellido
let inputApellidos = document.createElement("input");
inputApellidos.placeholder = "Apellidos";
inputApellidos.id = "apellidos";

//Botón Añadir
let botonAnadir = document.createElement("button");
botonAnadir.textContent = "Añadir";
botonAnadir.classList.add("boton");

//Botón Eliminar
let botonEliminar = document.createElement("button");
botonEliminar.textContent = "Eliminar";
botonEliminar.classList.add("boton");

//Párrafo para mostrar los mensajes de error
let mensajeError = document.createElement("p");
mensajeError.id = "mensajeError";

//Tabla
let tabla = document.createElement("table");
tabla.id = "tabla";

//Cabecera de la tabla
let cabeceraTabla = document.createElement("tr");
cabeceraTabla.innerHTML = "<th>Nombre</th><th>Apellidos</th>";
tabla.appendChild(cabeceraTabla);

//Añadir los elementos creados al body
document.body.append(inputNombre, inputApellidos, botonAnadir, botonEliminar, mensajeError, tabla);


//Función para añadir una persona a la tabla
function anadir() {
    //Obtener los valores de los input
    let nombre = inputNombre.value;
    let apellidos = inputApellidos.value;

    //Si alguno de los input está vacío, se muestra mensaje de error
    if (nombre === "" || apellidos === "") {
        mensajeError.textContent = "ERROR. Se deben rellenar todos los campos.";
        return;
    }

     //Buscar si la persona ya está en la tabla
    let filas = tabla.querySelectorAll("tr"); //Seleccionar todas las filas

    //Recorrer las filas
    for (let i = 1; i < filas.length; i++) { //Empiezo por 1 para no recorrer la cabecera
        let celdaNombre = filas[i].children[0]; //Primera columna (nombre)
        let celdaApellidos = filas[i].children[1]; //Segunda columna (apellidos)

        //Comprobar si los nombres y apellidos de la lista coinciden con los introducidos
        if(celdaNombre.textContent === nombre && celdaApellidos.textContent === apellidos) {
            mensajeError.textContent = "ERROR. La persona ya se encuentra en la tabla.";
            return;
        }
    }

    //Crear una nueva fila con el nombre y los apellidos introducidos
    let nuevaFila = document.createElement("tr");
    nuevaFila.innerHTML = "<td>" + nombre + "</td><td>" + apellidos + "</td>";
    //Añadir la fila a la tabla
    tabla.appendChild(nuevaFila);

    //Limpiar mensaje de error y los input
    mensajeError.textContent = "";
    inputNombre.value = "";
     inputApellidos.value = "";
}

//Función para eliminar a una persona de la tabla
function eliminar() {
    //Obtener los valores de los input
    let nombre = inputNombre.value;
    let apellidos = inputApellidos.value;

    //Si alguno de los input está vacío, se muestra mensaje de error
    if (nombre === "" || apellidos === "") {
        mensajeError.textContent = "ERROR. Se deben rellenar todos los campos.";
        return;
    }

    //Buscar si la persona ya está en la tabla
    let filas = tabla.querySelectorAll("tr"); //Seleccionar todas las filas
    let coincidencia = null;

    //Recorrer las filas
    for (let i = 1; i < filas.length; i++) { //Empiezo por 1 para no recorrer la cabecera
        let celdaNombre = filas[i].children[0]; //Primera columna (nombre)
        let celdaApellidos = filas[i].children[1]; //Segunda columna (apellidos)

        if(celdaNombre.textContent === nombre && celdaApellidos.textContent === apellidos) {
            coincidencia = filas[i]; //Se guarda la fila que coincide
            break;
        }
    }

    if(coincidencia) {
        //Se elimina la fila (almacenada en "coincidencia")
         coincidencia.remove();

        //Limpiar mensaje de error y los input
        mensajeError.textContent = "";
        inputNombre.value = "";
        inputApellidos.value = "";
    }
    //Si no existe coincidencia
    else {
        //Mostrar error
        mensajeError.textContent = "ERROR. La persona no existe en la tabla.";
    }
}

//Añadir los eventos a los botones
botonAnadir.addEventListener("click", anadir);
botonEliminar.addEventListener("click", eliminar);