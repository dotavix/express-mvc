let tasks = [
  {
    id: 1,
    title: "Tarea 1",
    completed: false,
  },
  {
    id: 2,
    title: "Tarea 2",
    completed: true,
  },
];

const getAllTask = (req, res) => {
  res.render("index", { title: "Lista de Tareas", tasks });
};

const getAddTaskForm = (req, res) => {
  res.render("add", { title: "Agregar nueva tarea" });
};

const addTask = (req, res) => {
  let { title } = req.body;
  let id = tasks.length + 1;
  tasks.push({ id, title, completed: false });
  res.redirect("/");
};

const getEditTaskForm = (req, res) => {
  let id = parseInt(req.params.id);
  let task = tasks.find((task) => task.id === id);

  if (!task) {
    res.redirect("/");
  } else {
    res.render("edit", { title: "Editar tarea", task });
  }
};

const editTaskForm = (req, res) => {
  let id = parseInt(req.params.id);
  let taskIndex = tasks.find((task) => task.id === id);

  if (taskIndex === -1) {
    res.redirect("/");
  } else {
    task[taskIndex].title = req.body.title;
    res.redirect("/");
  }
};

const completeTask = (req, res) => {
  let id = parseInt(req.params.id);
  let task = tasks.find((task) => task.id === id);
  if (task) {
    task.completed = true;
  }
  res.redirect("/");
};

const uncompleteTask = (req, res) => {
  let id = parseInt(req.params.id);
  let task = tasks.find((task) => task.id === id);
  if (task) {
    task.completed = false;
  }
  res.redirect("/");
};

const deleteTask = (req, res) => {
  let id = parseInt(req.params.id);
  let findTask = tasks.find((task) => task.id === id);
  if (findTask) {
    tasks = tasks.filter(task => task.id !== findTask.id);
  }
  res.redirect("/");
};

export default {
  getAllTask,
  getAddTaskForm,
  completeTask,
  deleteTask,
  editTaskForm,
  getEditTaskForm,
  uncompleteTask,
  addTask,
};
