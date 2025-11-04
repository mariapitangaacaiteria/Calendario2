// Dados de exemplo para tarefas
const tasksData = {
    '2025-06-30': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-01': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-06': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-10': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-11': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-15': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-17': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-21': ['Fazer Analise...', 'Escrever relató...'],
    '2025-07-30': ['Fazer Analise...', 'Escrever relató...'],
    '2025-08-01': ['Fazer Analise...', 'Escrever relató...']
};

let currentDate = new Date(2025, 6, 1); // Julho 2025

const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

function formatDateKey(year, month, day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function updateMonthYear() {
    const monthYearElement = document.getElementById('monthYear');
    monthYearElement.textContent = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
}

function renderCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Primeiro dia do mês
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    // Dia da semana do primeiro dia (0 = Domingo, 1 = Segunda, etc.)
    const startDayOfWeek = firstDay.getDay();
    
    // Último dia do mês
    const daysInMonth = lastDay.getDate();
    
    // Último dia do mês anterior
    const prevMonthLastDay = new Date(year, month, 0).getDate();

    // Renderizar dias do mês anterior (se necessário)
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
        const day = prevMonthLastDay - i;
        const dayCell = createDayCell(day, year, month - 1, true);
        calendarGrid.appendChild(dayCell);
    }

    // Renderizar dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = createDayCell(day, year, month, false);
        calendarGrid.appendChild(dayCell);
    }

    // Renderizar dias do próximo mês (se necessário)
    const totalCells = calendarGrid.children.length;
    const remainingCells = 42 - totalCells; // 6 semanas × 7 dias = 42
    for (let day = 1; day <= remainingCells; day++) {
        const dayCell = createDayCell(day, year, month + 1, true);
        calendarGrid.appendChild(dayCell);
    }

    updateMonthYear();
}

function createDayCell(day, year, month, isOtherMonth) {
    const dayCell = document.createElement('div');
    dayCell.className = 'day-cell';
    
    if (isOtherMonth) {
        dayCell.classList.add('other-month');
    }

    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = day;
    dayCell.appendChild(dayNumber);

    // Verificar se há tarefas para este dia
    const dateKey = formatDateKey(year, month, day);
    const tasks = tasksData[dateKey];

    if (tasks && tasks.length > 0) {
        const tasksContainer = document.createElement('div');
        tasksContainer.className = 'day-tasks';

        tasks.forEach(task => {
            const taskItem = document.createElement('div');
            taskItem.className = 'task-item';
            taskItem.textContent = task;
            tasksContainer.appendChild(taskItem);
        });

        dayCell.appendChild(tasksContainer);
    }

    return dayCell;
}

function initCalendar() {
    renderCalendar();

    // Event listeners para navegação
    document.getElementById('prevMonth').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() - 1);
        renderCalendar();
    });

    document.getElementById('nextMonth').addEventListener('click', () => {
        currentDate.setMonth(currentDate.getMonth() + 1);
        renderCalendar();
    });

    // Event listener para dropdown (pode ser expandido futuramente)
    document.querySelector('.month-selector').addEventListener('click', () => {
        // Aqui pode ser adicionada funcionalidade de seleção de mês/ano
        console.log('Dropdown clicado');
    });
}

// Inicializar o calendário quando a página carregar
initCalendar();

