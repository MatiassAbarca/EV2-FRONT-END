//Implementar login
let boton = document.getElementById("btnIngresar");
boton.addEventListener("click", function(){
   let usuario = document.getElementById("usuario").value;
   let contraseña = document.getElementById("password").value;
   let mensaje = document.getElementById("mensaje");

    

    let usuarioCorrecto = "matias.abarca";
    let contraseñaCorrecta = "JS2026MA01";

    if (usuario === "" || contraseña === ""){
    mensaje.textContent ="Debes completar los campos";
    mensaje.style.color ="red";
    }else if(usuario === usuarioCorrecto && contraseña === contraseñaCorrecta) {
    mensaje.textContent = "Credenciales permitidas.";
    mensaje.style.color = "green";
    window.location.href = "formulario.html"

    }else{ 
    mensaje.textContent = "Usuario o contraseña incorrecta.";
    mensaje.style.color = "red";
    
}

    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)

       );

    


});