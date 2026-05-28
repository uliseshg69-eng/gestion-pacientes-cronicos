// Variables Globales
let comunidadActual = 'palkaca';
let pacientes = {};
let pacienteEditando = null;

const COMUNIDADES = ['palkaca', 'cocota', 'tansing', 'walpata'];

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    inicializarDatos();
    asignarEventos();
    actualizarTabla();
});

// Inicializar estructura de datos
function inicializarDatos() {
    COMUNIDADES.forEach(com => {
        if (!localStorage.getItem(`pacientes_${com}`)) {
            localStorage.setItem(`pacientes_${com}`, JSON.stringify([]));
        }
    });
    cargarPacientes();
}

// Cargar pacientes del localStorage
function cargarPacientes() {
    COMUNIDADES.forEach(com => {
        pacientes[com] = JSON.parse(localStorage.getItem(`pacientes_${com}`) || '[]');
    });
}

// Guardar pacientes en localStorage
function guardarPacientes() {
    COMUNIDADES.forEach(com => {
        localStorage.setItem(`pacientes_${com}`, JSON.stringify(pacientes[com]));
    });
}

// Asignar eventos
function asignarEventos() {
    // Selector de comunidades
    document.querySelectorAll('.comunidad-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.comunidad-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            comunidadActual = e.target.dataset.comunidad;
            actualizarTabla();
        });
    });

    // Botones principales
    document.getElementById('btnAgregarPaciente').addEventListener('click', abrirModalAgregarPaciente);
    document.getElementById('btnExportarWord').addEventListener('click', exportarAWord);
    document.getElementById('btnVerEstadisticas').addEventListener('click', abrirModalEstadisticas);

    // Modal de paciente
    document.getElementById('formPaciente').addEventListener('submit', guardarPaciente);
    document.getElementById('btnAgregarPatologia').addEventListener('click', agregarPatologiaPersonalizada);
    document.getElementById('btnCancelar').addEventListener('click', cerrarModalPaciente);

    // Cerrar modales
    document.querySelectorAll('.close').forEach(btn => {
        btn.addEventListener('click', cerrarModales);
    });

    document.getElementById('btnCerrarEstadisticas').addEventListener('click', cerrarModales);
    document.getElementById('btnCancelarConfirmacion').addEventListener('click', cerrarModales);

    // Modal de confirmación
    document.getElementById('btnConfirmarEliminar').addEventListener('click', confirmarEliminar);
}

// Actualizar tabla de pacientes
function actualizarTabla() {
    const tbody = document.getElementById('tablaPacientes');
    tbody.innerHTML = '';

    const pacientesComuna = pacientes[comunidadActual];

    if (pacientesComuna.length === 0) {
        tbody.innerHTML = '<tr class="sin-datos"><td colspan="7">No hay pacientes registrados</td></tr>';
        return;
    }

    pacientesComuna.forEach((paciente, index) => {
        const patologiasHTML = paciente.patologias
            .map(p => `<span class="patologia-badge">${p}</span>`)
            .join('');

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${paciente.nombre}</strong></td>
            <td>${paciente.edad} años</td>
            <td>${paciente.cedula}</td>
            <td><div class="patologias-lista">${patologiasHTML}</div></td>
            <td>${paciente.telefono || '-'}</td>
            <td>
                <div class="acciones-tabla">
                    <button class="btn-editar" onclick="editarPaciente(${index})">✏️ Editar</button>
                    <button class="btn-eliminar" onclick="eliminarPaciente(${index})">🗑️ Eliminar</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Abrir modal para agregar paciente
function abrirModalAgregarPaciente() {
    pacienteEditando = null;
    document.getElementById('modalTitulo').textContent = 'Agregar Nuevo Paciente';
    limpiarFormulario();
    abrirModal('modalPaciente');
}

// Editar paciente
function editarPaciente(index) {
    pacienteEditando = index;
    const paciente = pacientes[comunidadActual][index];

    document.getElementById('modalTitulo').textContent = 'Editar Paciente';
    document.getElementById('nombres').value = paciente.nombre;
    document.getElementById('edad').value = paciente.edad;
    document.getElementById('cedula').value = paciente.cedula;
    document.getElementById('telefono').value = paciente.telefono || '';
    document.getElementById('direccion').value = paciente.direccion || '';

    // Marcar patologías estándar
    document.querySelectorAll('.patologias-container input[type="checkbox"]').forEach(check => {
        check.checked = paciente.patologias.includes(check.value);
    });

    // Mostrar patologías personalizadas
    const patologiasEstandar = ['Hipertensión Arterial', 'Diabetes', 'Epilepsia', 'Asma Bronquial'];
    const patologiasPersonalizadas = paciente.patologias.filter(p => !patologiasEstandar.includes(p));

    const containerAdicionales = document.getElementById('patologiasAdicionales');
    containerAdicionales.innerHTML = '';
    patologiasPersonalizadas.forEach(pat => {
        const tag = document.createElement('div');
        tag.className = 'patologia-tag';
        tag.innerHTML = `
            ${pat}
            <span class="remove-tag" onclick="this.parentElement.remove()" title="Eliminar">×</span>
        `;
        containerAdicionales.appendChild(tag);
    });

    abrirModal('modalPaciente');
}

// Guardar paciente
function guardarPaciente(e) {
    e.preventDefault();

    // Validar campos requeridos
    const nombres = document.getElementById('nombres').value.trim();
    const edad = document.getElementById('edad').value;
    const cedula = document.getElementById('cedula').value.trim();

    if (!nombres || !edad || !cedula) {
        alert('Por favor complete los campos requeridos (Nombre, Edad, Cédula)');
        return;
    }

    // Obtener patologías seleccionadas
    let patologias = [];
    document.querySelectorAll('.patologias-container input[type="checkbox"]:checked').forEach(check => {
        patologias.push(check.value);
    });

    // Agregar patologías personalizadas
    document.querySelectorAll('.patologias-adicionales .patologia-tag').forEach(tag => {
        const texto = tag.textContent.replace('×', '').trim();
        if (texto) patologias.push(texto);
    });

    if (patologias.length === 0) {
        alert('Por favor seleccione al menos una patología');
        return;
    }

    const paciente = {
        nombre: nombres,
        edad: parseInt(edad),
        cedula: cedula,
        telefono: document.getElementById('telefono').value.trim(),
        direccion: document.getElementById('direccion').value.trim(),
        patologias: patologias,
        fecha: new Date().toISOString()
    };

    if (pacienteEditando !== null) {
        pacientes[comunidadActual][pacienteEditando] = paciente;
    } else {
        pacientes[comunidadActual].push(paciente);
    }

    guardarPacientes();
    actualizarTabla();
    cerrarModalPaciente();
    alert(pacienteEditando !== null ? 'Paciente actualizado correctamente' : 'Paciente agregado correctamente');
}

// Agregar patología personalizada
function agregarPatologiaPersonalizada() {
    const input = document.getElementById('patologiaPersonalizada');
    const valor = input.value.trim();

    if (!valor) {
        alert('Por favor ingrese una patología');
        return;
    }

    // Verificar que no exista
    const existente = document.querySelectorAll('.patologia-tag');
    for (let tag of existente) {
        if (tag.textContent.includes(valor)) {
            alert('Esta patología ya fue agregada');
            return;
        }
    }

    const container = document.getElementById('patologiasAdicionales');
    const tag = document.createElement('div');
    tag.className = 'patologia-tag';
    tag.innerHTML = `
        ${valor}
        <span class="remove-tag" onclick="this.parentElement.remove()" title="Eliminar">×</span>
    `;
    container.appendChild(tag);
    input.value = '';
}

// Eliminar paciente
let indexAEliminar = null;
function eliminarPaciente(index) {
    indexAEliminar = index;
    const paciente = pacientes[comunidadActual][index];
    document.getElementById('mensajeConfirmacion').textContent = 
        `¿Está seguro de que desea eliminar a ${paciente.nombre}?`;
    abrirModal('modalConfirmacion');
}

function confirmarEliminar() {
    if (indexAEliminar !== null) {
        pacientes[comunidadActual].splice(indexAEliminar, 1);
        guardarPacientes();
        actualizarTabla();
        cerrarModales();
        alert('Paciente eliminado correctamente');
        indexAEliminar = null;
    }
}

// Exportar a Word
function exportarAWord() {
    const pacientesComuna = pacientes[comunidadActual];
    
    if (pacientesComuna.length === 0) {
        alert('No hay pacientes para exportar');
        return;
    }

    const comunidadNombre = comunidadActual.charAt(0).toUpperCase() + comunidadActual.slice(1);
    let html = `
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { color: #667eea; text-align: center; }
                h2 { color: #333; margin-top: 20px; border-bottom: 2px solid #667eea; }
                table { width: 100%; border-collapse: collapse; margin: 15px 0; }
                th { background-color: #667eea; color: white; padding: 10px; text-align: left; }
                td { border: 1px solid #ddd; padding: 10px; }
                tr:nth-child(even) { background-color: #f5f5f5; }
                .patologia { display: inline-block; background: #e3f2fd; color: #1976d2; padding: 3px 8px; margin: 2px; border-radius: 3px; font-size: 12px; }
                .fecha { color: #999; font-size: 12px; }
            </style>
        </head>
        <body>
            <h1>🏥 Reporte de Pacientes Crónicos</h1>
            <h2>Comunidad: ${comunidadNombre}</h2>
            <p class="fecha">Generado: ${new Date().toLocaleString('es-ES')}</p>
            <p><strong>Total de Pacientes:</strong> ${pacientesComuna.length}</p>
            
            <h2>Listado de Pacientes</h2>
            <table>
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nombres y Apellidos</th>
                        <th>Edad</th>
                        <th>Cédula</th>
                        <th>Patologías</th>
                        <th>Teléfono</th>
                        <th>Dirección</th>
                    </tr>
                </thead>
                <tbody>
    `;

    pacientesComuna.forEach((paciente, index) => {
        const patologiasHTML = paciente.patologias
            .map(p => `<span class="patologia">${p}</span>`)
            .join('');

        html += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${paciente.nombre}</td>
                        <td>${paciente.edad}</td>
                        <td>${paciente.cedula}</td>
                        <td>${patologiasHTML}</td>
                        <td>${paciente.telefono || '-'}</td>
                        <td>${paciente.direccion || '-'}</td>
                    </tr>
        `;
    });

    html += `
                </tbody>
            </table>
            
            <h2>Estadísticas</h2>
            <p><strong>Edad Promedio:</strong> ${calcularEdadPromedio().toFixed(1)} años</p>
            <p><strong>Edad Mínima:</strong> ${Math.min(...pacientesComuna.map(p => p.edad))} años</p>
            <p><strong>Edad Máxima:</strong> ${Math.max(...pacientesComuna.map(p => p.edad))} años</p>
        </body>
        </html>
    `;

    const blob = new Blob([html], { type: 'application/msword' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Pacientes_${comunidadNombre}_${new Date().toISOString().split('T')[0]}.doc`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);

    alert('Documento exportado correctamente');
}

// Abrir modal de estadísticas
function abrirModalEstadisticas() {
    const pacientesComuna = pacientes[comunidadActual];
    
    document.getElementById('comunidadEstadistica').textContent = 
        comunidadActual.charAt(0).toUpperCase() + comunidadActual.slice(1);

    if (pacientesComuna.length === 0) {
        document.getElementById('totalPacientes').textContent = '0';
        document.getElementById('edadPromedio').textContent = '-';
        document.getElementById('edadMenor').textContent = '-';
        document.getElementById('edadMayor').textContent = '-';
        document.getElementById('patologiasComunes').innerHTML = '<p style="color: #999;">No hay datos</p>';
    } else {
        document.getElementById('totalPacientes').textContent = pacientesComuna.length;
        document.getElementById('edadPromedio').textContent = calcularEdadPromedio().toFixed(1);
        document.getElementById('edadMenor').textContent = Math.min(...pacientesComuna.map(p => p.edad));
        document.getElementById('edadMayor').textContent = Math.max(...pacientesComuna.map(p => p.edad));

        // Calcular patologías más comunes
        const conteoPatologias = {};
        pacientesComuna.forEach(paciente => {
            paciente.patologias.forEach(pat => {
                conteoPatologias[pat] = (conteoPatologias[pat] || 0) + 1;
            });
        });

        const patologiasOrdenadas = Object.entries(conteoPatologias)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 10);

        const maxPatologias = Math.max(...patologiasOrdenadas.map(p => p[1]));

        let html = '';
        patologiasOrdenadas.forEach(([patologia, cantidad]) => {
            const porcentaje = (cantidad / maxPatologias) * 100;
            html += `
                <div class="patologia-estadistica">
                    <span class="patologia-nombre">${patologia}</span>
                    <div class="patologia-barra">
                        <div class="patologia-relleno" style="width: ${porcentaje}%"></div>
                    </div>
                    <span class="patologia-cantidad">${cantidad}</span>
                </div>
            `;
        });

        document.getElementById('patologiasComunes').innerHTML = html;
    }

    abrirModal('modalEstadisticas');
}

// Calcular edad promedio
function calcularEdadPromedio() {
    const pacientesComuna = pacientes[comunidadActual];
    if (pacientesComuna.length === 0) return 0;
    const sumaEdades = pacientesComuna.reduce((sum, p) => sum + p.edad, 0);
    return sumaEdades / pacientesComuna.length;
}

// Limpiar formulario
function limpiarFormulario() {
    document.getElementById('formPaciente').reset();
    document.querySelectorAll('.patologias-container input[type="checkbox"]').forEach(check => {
        check.checked = false;
    });
    document.getElementById('patologiasAdicionales').innerHTML = '';
}

// Abrir modal
function abrirModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

// Cerrar modales
function cerrarModales() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// Cerrar modal de paciente
function cerrarModalPaciente() {
    limpiarFormulario();
    pacienteEditando = null;
    cerrarModales();
}