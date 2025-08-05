let todos = [];
let taskId = 0;

const inpBox = document.querySelector('#task');
const addBtn = document.querySelector('.add');
const taskList = document.querySelector('.task-list');

addBtn.addEventListener('click', () => {
    let entry = inpBox.value;
    if(entry) {
        let task = {
            id: ++taskId,
            val: entry,
        };
        todos.push(task);
        createTask(task);
    }
    inpBox.value = "";
});

function createTask(task) {
    const li = document.createElement('li');
    li.classList.add('task-row');
    li.dataset.id = task.id;

    li.innerHTML = `<label class="checkbox-wrapper">
                        <input type="checkbox" class="task-checkbox">
                        <span class="custom-check"></span>
                        <span class="task-text">${task.val}</span>
                    </label>`;
    
    let delBtn = document.createElement('button');
    delBtn.classList.add('delete', 'fa-regular', 'fa-trash-can');
    
    taskList.append(li);
    li.append(delBtn);
}

taskList.addEventListener('click', (event) => {
    if(event.target.nodeName == 'BUTTON') {
        let listItem = event.target.parentElement;
        let id = Number(listItem.dataset.id);

        todos = todos.filter(task => task.id !== id);
        console.log(todos);
        listItem.remove();
    }
    
    if(event.target.classList.contains('custom-check')) {
        const checkbox = event.target;
        const taskText = checkbox.nextElementSibling;

        taskText.classList.toggle('completed');
    }
});


