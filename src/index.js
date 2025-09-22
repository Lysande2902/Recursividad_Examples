// index.js principal para menú de recursividad

// Pantalla de bienvenida y navegación al menú
document.addEventListener('DOMContentLoaded', () => {
    const bienvenida = document.getElementById('bienvenida-container');
    const menuContainer = document.getElementById('menu-container');
    const btnIrMenu = document.getElementById('btn-ir-menu');
    const container = document.getElementById('ejercicio-container');
    btnIrMenu.addEventListener('click', () => {
        bienvenida.style.display = 'none';
        menuContainer.style.display = 'block';
    });

    // Nuevo: Manejo de cards
    document.querySelectorAll('.card-ejercicio button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.card-ejercicio');
            const ejercicio = card.getAttribute('data-ejercicio');
            // Redirigir a la página del ejercicio
            window.location.href = `./${ejercicio}/index.html`;
        });
    });
});

async function mostrarEjercicio(nombre, container) {
    container.innerHTML = '<p>Cargando...</p>';
    try {
        const response = await fetch(`./${nombre}/index.html`);
        if (!response.ok) throw new Error('No se pudo cargar el ejercicio');
        const html = await response.text();
        container.innerHTML = html;
        cargarScriptEjercicio(nombre);
    } catch (err) {
        container.innerHTML = `<p>Error: ${err.message}</p>`;
    }
}

function cargarScriptEjercicio(nombre) {
    const prevScript = document.getElementById('script-ejercicio');
    if (prevScript) prevScript.remove();
    const script = document.createElement('script');
    script.src = `./${nombre}/index.js`;
    script.id = 'script-ejercicio';
    script.defer = true;
    document.body.appendChild(script);
}
