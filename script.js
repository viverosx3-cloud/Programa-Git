const formulario = document.getElementById("miFormulario");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    alert("Mensaje enviado correctamente");

});