let todoList = [
    {
         item: 'complete project',
         dueDate: '2025-09-17' 
    },
   {
         item: 'pay rent',
         dueDate: '2025-09-18' 
    }
];
displayItems();

function addTodo() {
    let inputElement = document.querySelector('#todo-input');
    let todoItem = inputElement.value.trim();
    let dateElement = document.querySelector('#todo-date');
    let todoDate = dateElement.value;
    if (todoItem != '') {
        todoList.push({item: todoItem, dueDate: todoDate});
        inputElement.value = '';
        dateElement.value = '';
        displayItems();
    }
}

function displayItems() {
    let containerElement = document.querySelector('.todo-container');
    let newHtml = ' ';

    for (let i = 0; i < todoList.length; i++) {
        let {item, dueDate} = todoList[i];
        newHtml += `
            <span>${item}</span>
            <span>${dueDate}</span>
            <button onclick="todoList.splice(${i}, 1); 
              displayItems();">Delete</button>
            `;
    }
    containerElement.innerHTML = newHtml;
}