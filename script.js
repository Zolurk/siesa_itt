document.getElementById("loginForm").addEventListener("submit", function(e) {
    
    // 1. Obtenemos los valores de las cajas de texto
    let numero = document.getElementById("numero_control").value;
    let password = document.getElementById("password").value;

    // 2. REVISIÓN: ¿Están vacíos?
    if(numero === "" || password === ""){
        e.preventDefault(); // ¡ALTO! Solo frenamos si faltan datos.
        alert("Por favor completa todos los campos");
        return;
    }
});
