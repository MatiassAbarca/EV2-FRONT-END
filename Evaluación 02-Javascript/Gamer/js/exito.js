const participante = JSON.parse(localStorage.getItem("participante"));



document.getElementById("dato1").textContent = participante.nombre;

document.getElementById("dato2").textContent = participante.nickname;

document.getElementById("dato3").textContent = participante.edad;

document.getElementById("dato4").textContent = participante.juego;

document.getElementById("dato5").textContent = participante.region;

document.getElementById("dato6").textContent = participante.equipo;

document.getElementById("btnCerrar").addEventListener("click", () => {

    window.location.href = "login.html";
});