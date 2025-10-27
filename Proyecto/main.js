// JavaScript Personalizado: js/script.js

document.addEventListener('DOMContentLoaded', () => {
    // Manejo de los botones "Añadir al Carrito"
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productName = event.target.dataset.productName;
            alert(`"${productName}" ha sido añadido al carrito. ¡Gracias por tu compra!`);
            
            // Opcional: Cambiar texto del botón y deshabilitarlo
            event.target.textContent = '¡Añadido!';
            event.target.classList.remove('btn-primary');
            event.target.classList.add('btn-success');
            event.target.disabled = true;

            // Simular un contador de carrito (si existiera un ícono de carrito real)
            const cartIcon = document.querySelector('.bi-cart');
            if (cartIcon) {
                // Esto es una simulación, en un proyecto real se gestionaría un número
                // Por ejemplo, añadiendo un span con un contador al lado del icono.
                console.log('Producto añadido al carrito. (Funcionalidad de carrito aquí)');
            }
        });
    });

    // Manejo del botón de Suscripción
    const subscribeButton = document.getElementById('subscribeButton');
    if (subscribeButton) {
        subscribeButton.addEventListener('click', (event) => {
            event.preventDefault(); // Evita que el formulario se envíe realmente
            const emailInput = subscribeButton.closest('.input-group').querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value.includes('@') && emailInput.value.includes('.')) {
                alert(`¡Gracias por suscribirte con ${emailInput.value}!`);
                emailInput.value = ''; // Limpiar el campo
                subscribeButton.textContent = '¡Suscrito!';
                subscribeButton.classList.remove('btn-light');
                subscribeButton.classList.add('btn-success');
                subscribeButton.disabled = true;
            } else {
                alert('Por favor, ingresa un correo electrónico válido.');
            }
        });
    }

    console.log('Script de JavaScript para Tienda de Moda cargado correctamente.');
});