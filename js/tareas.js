const tareas = [];

const txtTarea = document.getElementById("txtTarea");
const btnAgregar = document.getElementById("btnAgregar");
const listaTareas = document.getElementById("listaTareas");

btnAgregar.addEventListener("click", () => {

    const descripcion = txtTarea.value.trim();

    if (descripcion === "") {
        alert("Escribe una tarea.");
        return;
    }

    tareas.push({
        descripcion: descripcion,
        completada: false
    });

    txtTarea.value = "";

    renderTasks();

});

txtTarea.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        btnAgregar.click();
    }

});

function renderTasks() {

    listaTareas.innerHTML = "";

    const pendientes = tareas.filter(t => !t.completada);

    const completadas = tareas.filter(t => t.completada);

    const ordenadas = [...pendientes, ...completadas];

    ordenadas.forEach(tarea => {

        const indiceOriginal = tareas.indexOf(tarea);

        const li = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarea.descripcion;

        if (tarea.completada) {
            texto.classList.add("completada");
        }

        const check = document.createElement("input");
        check.type = "checkbox";
        check.checked = tarea.completada;

        check.addEventListener("change", () => {

            tareas[indiceOriginal].completada = check.checked;

            renderTasks();

        });

        const eliminar = document.createElement("button");
        eliminar.textContent = "Eliminar";

        eliminar.addEventListener("click", () => {

            tareas.splice(indiceOriginal, 1);

            renderTasks();

        });

        const acciones = document.createElement("div");

        acciones.appendChild(check);
        acciones.appendChild(eliminar);

        li.appendChild(texto);
        li.appendChild(acciones);

        listaTareas.appendChild(li);

    });

}

renderTasks();