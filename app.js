document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;
    const currentTheme = localStorage.getItem('theme');

    // 1. Verificar el tema guardado al cargar
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        toggleButton.textContent = '☀️';
        toggleButton.setAttribute('aria-label', 'Cambiar a modo claro');
    }

    // 2. Agregar el listener al botón
    toggleButton.addEventListener('click', () => {
        // Alternar la clase en el body
        body.classList.toggle('dark-mode');

        // 3. Actualizar el texto del botón y guardar el estado
        if (body.classList.contains('dark-mode')) {
            toggleButton.textContent = '☀️'; // Icono de sol
            toggleButton.setAttribute('aria-label', 'Cambiar a modo claro');
            localStorage.setItem('theme', 'dark');
        } else {
            toggleButton.textContent = '🌙'; // Icono de luna
            toggleButton.setAttribute('aria-label', 'Cambiar a modo oscuro');
            localStorage.setItem('theme', 'light');
        }
    });
});