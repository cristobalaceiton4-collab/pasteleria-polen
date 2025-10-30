document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('darkModeToggle');
    const body = document.body;

    // 1. Cargar la preferencia del usuario guardada (si existe)
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode === 'true') {
        body.classList.add('dark-mode');
        updateButton(true);
    } else {
        updateButton(false);
    }

    // 2. Función para actualizar el texto y el ícono del botón
    function updateButton(isDarkMode) {
        if (isDarkMode) {
            // Modo Oscuro activo -> Muestra 'Modo Claro'
            toggleButton.innerHTML = '<i class="fas fa-sun"></i> Modo Claro';
        } else {
            // Modo Claro activo -> Muestra 'Modo Oscuro'
            toggleButton.innerHTML = '<i class="fas fa-moon"></i> Modo Oscuro';
        }
    }

    // 3. Listener para el click del botón
    toggleButton.addEventListener('click', () => {
        // Toggle (alternar) la clase en el body
        const isDarkMode = body.classList.toggle('dark-mode');
        
        // Guardar la preferencia
        localStorage.setItem('darkMode', isDarkMode);

        // Actualizar el botón
        updateButton(isDarkMode);
    });
});