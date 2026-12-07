
// 1. VARIABLES PRINCIPALES
const registros = [];

const form = document.querySelector('#producto');
const estado = document.querySelector('#estado');
const tabla = document.querySelector('#registros');
const dialogo = document.querySelector('#confirmacion');

let indiceSeleccionado = -1;

// 2. MOSTRAR LOS PRODUCTOS EN LA TABLA
function mostrarRegistros() {
    tabla.innerHTML = '';

    registros.forEach((producto, indice) => {
        const fila = document.createElement('tr');

        const valores = [
            producto.codigo,
            producto.nombre,
            producto.categoria,
            producto.precio,
            producto.cantidad,
            producto.tipo,
            producto.activo ? 'Activo' : 'Inactivo'
        ];

        valores.forEach(valor => {
            const celda = document.createElement('td');
            celda.textContent = valor;
            fila.appendChild(celda);
        });

        // Seleccionar un producto al pulsar su fila
        fila.addEventListener('click', () => {
            indiceSeleccionado = indice;
            estado.textContent =
                'Producto seleccionado: ' + producto.nombre;

            document.querySelectorAll('#registros tr')
                .forEach(f => f.style.background = '');

            fila.style.background = '#dbeafe';
        });

        tabla.appendChild(fila);
    });
}

// 3. GUARDAR O ACTUALIZAR PRODUCTOS
form.addEventListener('submit', evento => {
    evento.preventDefault();

    const datos = Object.fromEntries(new FormData(form));

    datos.codigo = datos.codigo.trim();
    datos.nombre = datos.nombre.trim();
    datos.activo = form.elements.activo.checked;

    if (!datos.codigo || !datos.nombre) {
        estado.textContent = 'Complete el código y el nombre.';
        return;
    }

    // Evitar códigos duplicados
    const duplicado = registros.some((producto, indice) =>
        producto.codigo === datos.codigo &&
        indice !== indiceSeleccionado
    );

    if (duplicado) {
        estado.textContent = 'Ese código ya existe.';
        return;
    }

    if (indiceSeleccionado === -1) {
        registros.push(datos);
        estado.textContent = 'Producto registrado correctamente.';
    } else {
        registros[indiceSeleccionado] = datos;
        estado.textContent = 'Producto actualizado correctamente.';
    }

    indiceSeleccionado = -1;
    form.reset();
    mostrarRegistros();
});

// 4. LIMPIAR EL FORMULARIO CON CONFIRMACIÓN
document.querySelector('#limpiar').addEventListener('click', () => {
    dialogo.returnValue = 'cancelar';
    dialogo.showModal();
});

dialogo.addEventListener('close', () => {
    if (dialogo.returnValue === 'confirmar') {
        form.reset();
        indiceSeleccionado = -1;
        estado.textContent = 'Formulario limpiado.';
        document.querySelectorAll('#registros tr')
            .forEach(fila => fila.style.background = '');
    }
});

// 5. ACCIONES DE LOS BOTONES
document.querySelectorAll('[data-accion]').forEach(boton => {
    boton.addEventListener('click', () => {
        switch (boton.dataset.accion) {

            case 'nuevo':
                document.querySelector('#limpiar').click();
                break;

            case 'guardar':
                form.requestSubmit();
                break;

            case 'ayuda':
                alert('Complete los campos y pulse Guardar.');
                break;

            case 'editar':
                if (indiceSeleccionado === -1) {
                    estado.textContent =
                        'Seleccione un producto de la tabla.';
                    break;
                }

                const producto = registros[indiceSeleccionado];

                form.elements.codigo.value = producto.codigo;
                form.elements.nombre.value = producto.nombre;
                form.elements.precio.value = producto.precio;
                form.elements.cantidad.value = producto.cantidad;
                form.elements.categoria.value = producto.categoria;
                form.elements.tipo.value = producto.tipo;
                form.elements.activo.checked = producto.activo;
                form.elements.detalle.value = producto.detalle || '';

                estado.textContent = 'Modifique los datos y pulse Guardar.';
                break;

            case 'eliminar':
                if (indiceSeleccionado === -1) {
                    estado.textContent =
                        'Seleccione un producto para eliminar.';
                    break;
                }

                if (confirm('¿Desea eliminar este producto?')) {
                    registros.splice(indiceSeleccionado, 1);
                    indiceSeleccionado = -1;
                    mostrarRegistros();
                    form.reset();
                    estado.textContent = 'Producto eliminado.';
                }
                break;
        }
    });
});

