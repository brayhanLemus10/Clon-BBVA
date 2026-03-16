document.getElementById("formulario").addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const mensaje = document.getElementById("mensaje").value;

        alert(`!Gracias por el mensaje`)
    }
)