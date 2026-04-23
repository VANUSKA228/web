// Функция для отображения задачи
function displayTask(taskNumber, description, codeString, resultString) {
    const container = document.getElementById('tasks');
    
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-container';
    
    const title = document.createElement('h3');
    title.textContent = `Задача ${taskNumber}: ${description}`;
    
    const codeBlock = document.createElement('pre');
    codeBlock.textContent = codeString;
    
    const resultPara = document.createElement('p');
    resultPara.className = 'result';
    resultPara.innerHTML = `<strong>Результат:</strong> ${resultString}`;
    
    taskDiv.appendChild(title);
    taskDiv.appendChild(codeBlock);
    taskDiv.appendChild(resultPara);
    
    container.appendChild(taskDiv);
}

// Задача 1
function task1() {
    let obj = {x: 1, y: 2, z: 3};
    let result = obj['x'];
    
    displayTask(
        1,
        'Доступ к свойству через квадратные скобки',
        `let obj = {x: 1, y: 2, z: 3};\nconsole.log(obj['x']);`,
        result
    );
    return result;
}

// Задача 2
function task2() {
    let obj = {x: 1, y: 2, z: 3};
    let key = 'x';
    let result = obj[key];
    
    displayTask(
        2,
        'Доступ через переменную',
        `let obj = {x: 1, y: 2, z: 3};\nlet key = 'x';\nconsole.log(obj[key]);`,
        result
    );
    return result;
}

// Задача 3
function task3() {
    let obj = {x: 1, y: 2, z: 3};
    let sum = obj['x'] + obj['y'] + obj['z'];
    
    displayTask(
        3,
        'Сумма значений',
        `let obj = {x: 1, y: 2, z: 3};\nlet sum = obj['x'] + obj['y'] + obj['z'];\nconsole.log(sum);`,
        sum
    );
    return sum;
}

// Задача 4
function task4() {
    let obj = {x: 1, y: 2, z: 3};
    let count = Object.keys(obj).length;
    
    displayTask(
        4,
        'Количество свойств объекта',
        `let obj = {x: 1, y: 2, z: 3};\nconsole.log(Object.keys(obj).length);`,
        count
    );
    return count;
}

// Запуск всех задач при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    task1();
    task2();
    task3();
    task4();
});