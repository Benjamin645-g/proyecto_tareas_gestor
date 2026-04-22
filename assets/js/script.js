// Array donde se guardan todas las tareas
let tareas = [];
// Contador para asignar IDs únicos a cada tarea
let contadorId = 0;

// Función para agregar una nueva tarea desde el formulario
function agregarNuevaTarea(event) {
  event.preventDefault();

// obtener valores del formulario
  const descripcion = document.getElementById("descripcionNuevaTarea").value.trim();
  const prioridad = document.getElementById("prioridadNuevaTarea").value;
  const fecha = document.getElementById("fechaNuevaTarea").value;

// Validar campos
  if (descripcion === "") {
    alert("La descripción no puede estar vacía");
    return;
  }

  if (prioridad === "") {
    alert("Debes seleccionar una prioridad");
    return;
  }

  if (fecha === "") {
    alert("Debes ingresar una fecha límite");
    return;
  }

// Crear nueva tarea
  const nuevaTarea = {
    id: contadorId++,
    descripcion: descripcion,
    prioridad: prioridad,
    fecha: fecha,
    estado: "todo"
  };

// guardar tarea
  tareas.push(nuevaTarea);

// mostrar tareas en las columnas
  renderizarTareas("todo");
  renderizarTareas("doing");
  renderizarTareas("done");

// Limpiar formulario
  document.getElementById("descripcionNuevaTarea").value = "";
  document.getElementById("prioridadNuevaTarea").value = "";
  document.getElementById("fechaNuevaTarea").value = "";
}

// mostrar las tareas segun su estado
function renderizarTareas(estado) {
  let tareasHTML = "";
  tareas
    .filter((tarea) => tarea.estado === estado)
    .forEach((tarea) => {
      let botonesHTML = "";

      // Botones para mover las tareas
      if (estado === "todo") {
        botonesHTML = `<button onclick="cambiarEstadoTarea(${tarea.id}, 'doing')">Mover a En Progreso</button>`;
      } else if (estado === "doing") {
        botonesHTML = `<button onclick="cambiarEstadoTarea(${tarea.id}, 'done')">Mover a Completadas</button>`;
      }

      // Botón para eliminar
      botonesHTML += `<button onclick="eliminarTarea(${tarea.id})">Eliminar</button>`;

       // Plantilla de la tarea
      tareasHTML += `
        <div class="tarea">
          <p><strong>${tarea.descripcion}</strong></p>
          <p>Prioridad: ${tarea.prioridad}</p>
          <p>Fecha límite: ${tarea.fecha}</p>
          ${botonesHTML}
        </div>
      `;
    });

  // Insertar tareas en la columna correcta
  const container = document.querySelector(`#${estado === "todo" ? "pendientes" : estado === "doing" ? "en-progreso" : "completadas"} .tareas-container`);
  container.innerHTML = tareasHTML;

  // Actualizar contador de la columna
  actualizarContador(estado);
}

// Función para cambiar el estado de una tarea
function cambiarEstadoTarea(id, nuevoEstado) {
  const tarea = tareas.find((t) => t.id === id);
  if (tarea) {
    tarea.estado = nuevoEstado;
    renderizarTareas("todo");
    renderizarTareas("doing");
    renderizarTareas("done");
  }
}

// Función para eliminar una tarea
function eliminarTarea(id) {
  tareas = tareas.filter((t) => t.id !== id);
  renderizarTareas("todo");
  renderizarTareas("doing");
  renderizarTareas("done");
}

// Función para actualizar el contador de cada columna
function actualizarContador(estado) {
  const contador = document.querySelector(`#${estado === "todo" ? "pendientes" : estado === "doing" ? "en-progreso" : "completadas"} .contador`);
  contador.textContent = tareas.filter((t) => t.estado === estado).length;
}
