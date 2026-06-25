// Implementar formulario
//https://github.com/MatiassAbarca/EV2-FRONT-END
const btnInscripcion = document.getElementById("btnInscripcion");
const contenedorErrores = document.getElementById("errores");


btnInscripcion.addEventListener("click", () => {

    contenedorErrores.innerHTML = "";


    const nombre = document.getElementById("nombre").value.trim();
    console.log(nombre);
    const nickname = document.getElementById("nickname").value.trim();

    const edad = document.getElementById("edad").value.trim();

    const juego = document.getElementById("juego").value;

    const region = document.getElementById("region").value;

    const equipo = document.getElementById("equipo").value;

    let errores = [];

    if (nombre === "") {
        errores.push("Debes ingresar un nombre");
    }

    if (nickname === "") {
        errores.push("Debes ingresar un nickname");
    }

    if (edad === "") {
        errores.push("Debes ingresar tu edad");
    }else if (parseInt (edad) < 12 || parseInt (edad)> 60 ) {
        errores.push("la edad debe ser entre 12 y 60 años");
    }

    if(juego === "") {
        errores.push("Debes seleccionar un juego");
    }

    if(region === "") {
        errores.push("Debes ingresar tu region");
    }

    if (equipo === ""){
        errores.push("Debes ingresar el nombre del equipo");
    }

    if(errores.length > 0){

        contenedorErrores.innerHTML = `
            <ul>
               ${errores.map(error => `<li>${error} </li>`).join("")} 
            </ul>

        `;

        return;
    }

    const participante = {
        nombre,
        nickname,
        edad,
        juego,
        region,
        equipo
    };

    localStorage.setItem(
        "participante",
        JSON.stringify(participante)

       );

    window.location.href ="exito.html"
});