document.addEventListener('DOMContentLoaded', () => {
    const registroForm = document.querySelector('#registro-form');
    const loginForm = document.querySelector('#login-form');

    // --- Lógica de Registro ---
    if (registroForm) {
        registroForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Evitamos que el formulario se envíe automáticamente

            // Obtenemos los valores de los campos
            const nombre = document.querySelector('#nombre').value;
            const apellido = document.querySelector('#apellido').value;
            const email = document.querySelector('#email').value;
            const usuario = document.querySelector('#usuario').value;
            const contrasena = document.querySelector('#contrasena').value;

            // Recuperamos los usuarios existentes de localStorage o creamos un array vacío
            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

            // Creamos el nuevo objeto de usuario
            const nuevoUsuario = {
                nombre,
                apellido,
                email,
                usuario,
                contrasena
            };

            // Agregamos el nuevo usuario al array
            usuarios.push(nuevoUsuario);

            // Guardamos el array actualizado en localStorage
            localStorage.setItem('usuarios', JSON.stringify(usuarios));

            alert('¡Registro exitoso! Ahora serás redirigido al inicio de sesión.');

            // Redirigimos al login
            window.location.href = './index.html';
        });
    }

    // --- Lógica de Login ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const usuarioInput = document.querySelector('#usuario').value;
            const contrasenaInput = document.querySelector('#contrasena').value;

            const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

            // Buscamos si el usuario y contraseña coinciden
            const usuarioEncontrado = usuarios.find(user => user.usuario === usuarioInput && user.contrasena === contrasenaInput);

            if (usuarioEncontrado) {
                // Guardamos el usuario en sessionStorage para mantener la sesión activa
                sessionStorage.setItem('usuarioLogueado', JSON.stringify({
                    nombre: usuarioEncontrado.nombre,
                    usuario: usuarioEncontrado.usuario
                }));
                // Redirigimos a la página principal
                window.location.href = './main.html';
            } else {
                alert('Usuario o contraseña incorrectos.');
            }
        });
    }
});