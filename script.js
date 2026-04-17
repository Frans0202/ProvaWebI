const form = document.getElementById('task-form');
const input = document.getElementById('new-task-input');
const taskList = document.getElementById('lista-de-tarefas');

const countSpan = document.getElementById('task-count');
const completedSpan = document.getElementById('completed-count');


form.addEventListener('submit', function(evento) {
    evento.preventDefault();
    addTask();
});

function addTask() {
    const taskText = input.value.trim();
    if (taskText === '') return;
    
    // Criação dos blocos visuais da Tarefa
    const li = document.createElement('li');
    
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    
    const actionDiv = document.createElement('div');
    actionDiv.className = 'actions';
    
    const editBtn = document.createElement('button');
    editBtn.textContent = '✏️';
    editBtn.className = 'btn-edit';
    
    const delBtn = document.createElement('button');
    delBtn.textContent = '🗑️';
    delBtn.className = 'btn-delete';
    
    
    // Montando a família DOM da linha
    actionDiv.appendChild(editBtn);
    actionDiv.appendChild(delBtn);
    li.appendChild(textSpan);
    li.appendChild(actionDiv);
    
    // Evento para completar
    li.addEventListener('click', function() {
        li.classList.toggle('concluded');
    
        const completed = parseInt(completedSpan.textContent);
        
        if (li.classList.contains('concluded')) {
            completedSpan.textContent = completed + 1;
        } else {
            completedSpan.textContent = completed - 1;
        }
    });

    editBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation();
        
        const newVal = prompt('Edite a tarefa:', textSpan.textContent);
        
        if (newVal !== null && newVal.trim() !== '') {
            textSpan.textContent = newVal; 
        }
    });
    


    delBtn.addEventListener('click', function(eventoDeClique) {
        eventoDeClique.stopPropagation();
    
        const currentCount = parseInt(countSpan.textContent);
        countSpan.textContent = currentCount - 1;
    
        if (li.classList.contains('concluded')) {
            const completed = parseInt(completedSpan.textContent);
            completedSpan.textContent = completed - 1;
        }

        li.remove();
    });
    
    const currentCount = parseInt(countSpan.textContent);
    const newCount = currentCount + 1;
    
    countSpan.textContent = newCount;
    
    // Limpa barra de preenchimento
    taskList.appendChild(li);
    input.value = '';
}
