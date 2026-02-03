const $input = document.querySelector("#tareaInput");
const $button = document.querySelector("#btnAgregar");
const $taskList = document.querySelector("#listaTareas");

const tasks = [];

function updateTasks() {
	$taskList.innerHTML = "";

	tasks.forEach((task, index) => {
		const taskElement = createTaskElement(task, index);
		$taskList.appendChild(taskElement);
	});
}

function createTaskElement(task, index) {
	const li = document.createElement("li");

	const taskSpan = document.createElement("span");
	taskSpan.textContent = task.text;
	taskSpan.addEventListener("click", () => toggleComplete(index));

	const deleteBtn = document.createElement("button");
	deleteBtn.textContent = "Eliminar";
	deleteBtn.addEventListener("click", () => deleteTask(index));

	li.appendChild(taskSpan);
	li.appendChild(deleteBtn);

	if (task.completed) {
		li.classList.add("completada");
	}

	return li;
}

function toggleComplete(index) {
	if (tasks[index].completed) {
		tasks[index].completed = false;
	} else {
		tasks[index].completed = true;
	}
	updateTasks();
}

function deleteTask(index) {
	tasks.splice(index, 1);
	updateTasks();
}

$button.addEventListener("click", () => {
	const task = $input.value;

	if (task.trim() === "") {
		alert("No se permiten tareas vacías");
		return;
	}

	tasks.push({ text: task.trim(), completed: false });

	updateTasks();
	$input.value = "";
});
