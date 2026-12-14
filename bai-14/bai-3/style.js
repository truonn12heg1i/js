let todos = ["Học HTML", "Học CSS", "Học JavaScript"];

function addTodo(task) {
    if (todos.indexOf(task) !== -1) {
        console.log("Công việc đã tồn tại!");
    } else {
        todos.push(task);
    }
}

function removeTodo(index) {
    if (index < 0 || index >= todos.length) {
        console.log("Vị trí không hợp lệ!");
    } else {
        todos.splice(index, 1);
    }
}

function updateTodo(index, newTask) {
    todos[index] = newTask;
}

function searchTodo(keyword) {
    let result = [];

    for (let i = 0; i < todos.length; i++) {
        if (todos[i].toLowerCase().indexOf(keyword.toLowerCase()) !== -1) {
            result.push(todos[i]);
        }
    }

    return result;
}

function printTodos() {
    for (let i = 0; i < todos.length; i++) {
        console.log((i + 1) + ". " + todos[i]);
    }
}

addTodo("Học ReactJS");
addTodo("Học CSS");
removeTodo(0);
updateTodo(1, "Học JavaScript nâng cao");
removeTodo(10);

console.log(searchTodo("học"));
printTodos();