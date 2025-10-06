document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }


    });
});

document.getElementById('registroForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const nombreEquipo = document.getElementById('nombreEquipo').value;
    const capitan = document.getElementById('capitan').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const juego = document.getElementById('juego').value;
    const jugadores = document.getElementById('jugadores').value;

    // Validar que se hayan ingresado 5 jugadores
    const listaJugadores = jugadores.split('\n').filter(j => j.trim() !== '');

    if (listaJugadores.length !== 5) {
        alert('⚠️ Debes ingresar exactamente 5 jugadores (uno por línea)');
        return;
    }

    // Obtener nombre del juego
    const juegoNombre = document.getElementById('juego').options[document.getElementById('juego').selectedIndex].text;

    // Mostrar modal con la información
    const modalInfo = document.getElementById('modalInfo');
    modalInfo.innerHTML = `
                <p><strong>🎮 Equipo:</strong> ${nombreEquipo}</p>
                <p><strong>👤 Capitán:</strong> ${capitan}</p>
                <p><strong>📧 Email:</strong> ${email}</p>
                <p><strong>📱 Teléfono:</strong> ${telefono}</p>
                <p><strong>🎯 Juego:</strong> ${juegoNombre}</p>
                <p><strong>👥 Jugadores:</strong> ${listaJugadores.length} registrados</p>
            `;

    // Mostrar modal
    document.getElementById('confirmModal').classList.add('active');

    // Limpiar formulario
    this.reset();
});

// Cerrar modal
function closeModal() {
    document.getElementById('confirmModal').classList.remove('active');
}

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);

// Cerrar modal al hacer clic fuera del contenido
document.getElementById('confirmModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeModal();
    }
});