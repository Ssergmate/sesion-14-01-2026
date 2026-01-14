window.addEventListener("load", function() {
    
    // --- GESTIÓN DE SONIDO (IFRAME) ---
    const btnPlay = document.getElementById("play");
    const btnStop = document.getElementById("stop");

    function iniciarSonido() {
        // Crear el nodo iframe (Create) [cite: 545, 690]
        var sonido = document.createElement("iframe"); 
        sonido.setAttribute("src", "sonido.mp3"); // [cite: 863]
        sonido.style.display = "none"; 
        document.body.appendChild(sonido); // Adjuntar al DOM [cite: 694, 864]
        
        // Evitar que se creen múltiples iframes
        btnPlay.removeEventListener("click", iniciarSonido); // [cite: 865]
    }

    function detenerSonido() {
        var iframe = document.getElementsByTagName("iframe"); // Buscar nodo [cite: 867]
        if (iframe.length > 0) {
            // Eliminar el nodo del DOM (Delete) [cite: 546, 869]
            iframe[0].parentNode.removeChild(iframe[0]); 
            btnPlay.addEventListener("click", iniciarSonido); // Reactivar play [cite: 870]
        }
    }

    btnPlay.addEventListener("click", iniciarSonido);
    btnStop.addEventListener("click", detenerSonido);

    // --- VALIDACIÓN DE FORMULARIO ---
    // Evento 'change': se activa cuando el input pierde el foco [cite: 924]
    document.getElementById("nombre").addEventListener("change", function() {
        if (this.value === "") {
            // Mensaje de error en consola si está vacío [cite: 171, 929]
            console.error("Aviso: No has introducido tu nombre en la caja de texto.");
        } else {
            console.log("Nombre detectado: " + this.value);
        }
    });
});