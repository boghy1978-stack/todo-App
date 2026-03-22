// Simple To-Do List Manager

const todos = [];
let nextId = 1;

function addTodo(title) {
  const todo = { id: nextId++, title, done: false };
  todos.push(todo);
  console.log(`Added: [${todo.id}] ${todo.title}`);
}

function completeTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (!todo) {
    console.log(`Todo #${id} not found.`);
    return;
  }
  todo.done = true;
  console.log(`Completed: [${todo.id}] ${todo.title}`);
}

function removeTodo(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    console.log(`Todo #${id} not found.`);
    return;
  }
  const [removed] = todos.splice(index, 1);
  console.log(`Removed: [${removed.id}] ${removed.title}`);
}

function listTodos() {
  if (todos.length === 0) {
    console.log("No todos yet.");
    return;
  }
  console.log("\n--- To-Do List ---");
  todos.forEach(t => {
    const status = t.done ? "✓" : " ";
    console.log(`[${status}] #${t.id} - ${t.title}`);
  });
  console.log("------------------\n");
}

function helloWorld() {
  console.log("Hello, World!");
}

// --- Demo ---
helloWorld();

addTodo("Buy groceries");
addTodo("Write some code");
addTodo("Go for a walk");

listTodos();

completeTodo(2);
removeTodo(1);

listTodos();
