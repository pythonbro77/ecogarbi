document.addEventListener('DOMContentLoaded', function() {
    
    const boton = document.getElementById('botonAyuda');
    const mensaje = document.getElementById('mensaje');

    
    function mostrarSaludo() {
    
        mensaje.classList.add('mostrar');
        
       ; 
    }

   
    boton.addEventListener('click', mostrarSaludo);
});