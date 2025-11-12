 document.addEventListener('DOMContentLoaded', () => {
            const usuarioLogueado = JSON.parse(sessionStorage.getItem('usuarioLogueado'));

            if (usuarioLogueado) {
                document.getElementById('mensaje-bienvenida').textContent = `¡Bienvenido, ${usuarioLogueado.nombre}!`;
            } else {
                window.location.href = './index.html'; // Si no hay sesión, vuelve al login
            }

            document.getElementById('logout-btn').addEventListener('click', () => {
                sessionStorage.removeItem('usuarioLogueado');
                window.location.href = './index.html';
            });
        });