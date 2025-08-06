
// Queremos trabajar dentro de la sección principal de la página (<main>).
const mainContent = document.querySelector('main');

// También necesitamos la lista donde están todos los botones de las tablas (<ul>).
const ulButtons = mainContent.querySelector('ul');

// Esta función se llama 'mostrarTablaDeMultiplicar' y necesita saber qué número de tabla dibujar
function mostrarTablaDeMultiplicar(numeroDeTabla) {
    let contenidoHTMLTabla = ''; // Aquí vamos a guardar las líneas de la tabla 

    // Hacemos un bucle para generar las 10 líneas de la tabla
    // Desde 1 hasta 10 
    for (let i = 1; i <= 10; i++) {
        // Creamos cada línea de la tabla y le ponemos estilos de Tailwind para que se vea bien
        
        contenidoHTMLTabla += `<p class="text-3xl ">${numeroDeTabla} * ${i} = ${numeroDeTabla * i}</p>`;
    }
    
    // Ahora, creamos un nuevo espacio (un div) para poner nuestra tabla
    const divDeLaTabla = document.createElement('div');
    // Le añadimos estilos de Tailwind para que el texto esté centrado, tenga un espacio arriba y un relleno alrededor
    divDeLaTabla.classList.add('text-center', 'mt-10', 'p-5'); 
    // Metemos todo el contenido de las líneas de la tabla dentro de este nuevo div
    divDeLaTabla.innerHTML = contenidoHTMLTabla;

    // Antes de mostrar la nueva tabla, vamos a quitar la que estaba antes (si había alguna)
    // Buscamos si ya existe un div que tenga la clase 'tabla-de-multiplicar'
    const tablaExistente = mainContent.querySelector('.tabla-de-multiplicar');
    if (tablaExistente) { // Si encontramos una tabla anterior...
        tablaExistente.remove(); // ...la borramos de la página.
    }
    
    // Le ponemos una clase especial a este nuevo div para poder encontrarlo y borrarlo la próxima vez
    divDeLaTabla.classList.add('tabla-de-multiplicar'); 
    
    // Finalmente, insertamos este nuevo div con la tabla en la página, justo después de los botones
    ulButtons.insertAdjacentElement('afterend', divDeLaTabla);
}


// Paso 3: Hacer que los botones funcionen al hacer clic

// Vamos a revisar todos los botones que están dentro de nuestra lista (<ul>)
ulButtons.querySelectorAll('button').forEach(boton => {
    // Para cada botón, le decimos: "cuando alguien haga clic en mí..."
    boton.addEventListener('click', () => {
        // Primero, tomamos el texto del botón 
        const textoDelBoton = boton.textContent; 
        
        // Ahora, necesitamos sacar el número de ese texto 
        // Esto busca cualquier número en el texto
        const coincideNumero = textoDelBoton.match(/\d+/); 
        
        if (coincideNumero) { // Si encontramos un número...
            // Lo convertimos a un número real (porque al principio es solo texto)
            const numeroDeTabla = parseInt(coincideNumero[0]); 
            // Y llamamos a nuestra función para que dibuje esa tabla
            mostrarTablaDeMultiplicar(numeroDeTabla); 
        }
    });
});


// Paso 4: Mostrar una tabla por defecto cuando la página carga por primera vez
// Cuando la página ya está lista, queremos mostrar la tabla del 1 automáticamente
document.addEventListener('DOMContentLoaded', () => {
    mostrarTablaDeMultiplicar(1); // Llamamos a la función para mostrar la Tabla del 1
});


