# 🏥 Gestión de Pacientes Crónicos - 4 Comunidades

Sistema de gestión integral para el registro y monitoreo de pacientes con enfermedades crónicas en las comunidades de **Palkaca, Cocota, Tansing y Walpata**.

## ✨ Características Principales

- **📋 Gestión por Comunidades**: Registro separado para cada una de las 4 comunidades
- **➕ Agregar Pacientes**: Formulario completo con todos los datos necesarios
- **🔍 Editar Información**: Modifica datos y patologías de pacientes existentes
- **❌ Eliminar Pacientes**: Gestión completa de registros con confirmación
- **🏥 Patologías Estándar**: 
  - Hipertensión Arterial
  - Diabetes
  - Epilepsia
  - Asma Bronquial
- **➕ Patologías Personalizadas**: Agrega otras patologías según sea necesario
- **📊 Estadísticas**: Visualiza datos demográficos y patologías más comunes
- **📄 Exportar a Word**: Genera reportes profesionales en formato .doc
- **💾 Almacenamiento Local**: Los datos se guardan automáticamente en el navegador

## 🚀 Cómo Usar

### Instalación

1. **Descargar archivos**:
   ```bash
   git clone https://github.com/uliseshg69-eng/gestion-pacientes-cronicos.git
   cd gestion-pacientes-cronicos
   ```

2. **Abrir la aplicación**:
   - Simplemente abre el archivo `index.html` en tu navegador web
   - No requiere instalación de servidor web

### Uso Básico

#### 1. Seleccionar Comunidad
- Haz clic en uno de los botones de comunidades (Palkaca, Cocota, Tansing, Walpata)
- La tabla se actualizará con los pacientes de esa comunidad

#### 2. Agregar Paciente
- Haz clic en el botón "➕ Agregar Paciente"
- Completa el formulario:
  - **Nombres y Apellidos** (requerido)
  - **Edad** (requerido)
  - **Cédula** (requerido)
  - **Teléfono** (opcional)
  - **Dirección** (opcional)
  - **Patologías** (selecciona al menos una)

#### 3. Agregar Patologías Personalizadas
- En el formulario, escribe una patología en el campo "Agregar otra patología"
- Haz clic en el botón "Agregar"
- La patología aparecerá como una etiqueta

#### 4. Editar Paciente
- Haz clic en el botón "✏️ Editar" en la fila del paciente
- Modifica los datos necesarios
- Haz clic en "Guardar Paciente"

#### 5. Eliminar Paciente
- Haz clic en el botón "🗑️ Eliminar" en la fila del paciente
- Confirma la eliminación en el diálogo

#### 6. Ver Estadísticas
- Haz clic en el botón "📊 Ver Estadísticas"
- Visualiza:
  - Total de pacientes
  - Edad promedio
  - Edad mínima y máxima
  - Patologías más comunes con gráfico de barras

#### 7. Exportar a Word
- Haz clic en el botón "📄 Exportar a Word"
- Se descargará un documento .doc con:
  - Listado completo de pacientes
  - Todas las patologías
  - Estadísticas
  - Información de contacto

## 📊 Estructura de Datos

Cada paciente contiene:
```javascript
{
  nombre: "Juan Pérez García",
  edad: 65,
  cedula: "1234567890",
  telefono: "0991234567",
  direccion: "Calle Principal 123",
  patologias: ["Hipertensión Arterial", "Diabetes", "Artritis"],
  fecha: "2024-05-28T10:30:00.000Z"
}
```

## 💾 Almacenamiento

- Los datos se guardan automáticamente en **localStorage** del navegador
- Cada comunidad tiene su propio conjunto de pacientes
- Los datos persisten incluso después de cerrar el navegador

## 🎨 Interfaz de Usuario

- **Diseño Responsivo**: Funciona en desktop, tablet y móvil
- **Colores Profesionales**: Gradientes modernos en púrpura y azul
- **Animaciones Suaves**: Transiciones y efectos visuales agradables
- **Modales Intuitivos**: Formularios bien organizados y fáciles de usar

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos responsivos y animaciones
- **JavaScript Vanilla**: Sin dependencias externas
- **LocalStorage API**: Almacenamiento de datos

## 📋 Archivos del Proyecto

```
gestion-pacientes-cronicos/
├── index.html          # Estructura HTML
├── styles.css          # Estilos CSS
├── app.js              # Lógica JavaScript
└── README.md           # Este archivo
```

## 🔐 Consideraciones de Seguridad

- Los datos se almacenan localmente en el navegador
- Para un entorno de producción con múltiples usuarios, se recomienda implementar un backend
- Los datos no se envían a servidores externos

## 🐛 Solución de Problemas

**P: Los datos no se guardan**
- R: Verifica que localStorage esté habilitado en tu navegador
- R: Intenta usar la aplicación en modo privado (incógnito)

**P: El archivo Word no se descarga**
- R: Comprueba la configuración de descargas del navegador
- R: Asegúrate de que haya al menos un paciente registrado

**P: Las patologías no aparecen**
- R: Asegúrate de seleccionar al menos una patología antes de guardar

## 📝 Notas Importantes

- Realiza copias de seguridad periódicas de tus datos
- Para mayor seguridad, considera una solución backend
- La aplicación funciona mejor en navegadores modernos

## 🤝 Contribuciones

Si encuentras errores o tienes sugerencias, por favor contacta al desarrollador.

## 📄 Licencia

Este proyecto es de código abierto y puede ser utilizado libremente.

---

**Desarrollado para la gestión de pacientes crónicos en las comunidades de Palkaca, Cocota, Tansing y Walpata.**

*Última actualización: 28 de mayo de 2024*