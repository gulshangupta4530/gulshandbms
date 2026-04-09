// Data loaded from data1.js - all queries accessible via window.sqlQueries

function loadQueries(commandName) {
    const data = sqlQueries[commandName] || [];
    const container = document.getElementById('queriesContainer');
    const headerTitle = document.getElementById('commandTitle');
    const headerDesc = document.getElementById('commandDesc');
    const statsCount = document.getElementById('statsCount');
    const commandButtons = document.querySelectorAll('.command-btn');

    commandButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.trim().includes(commandName)) {
            btn.classList.add('active');
        }
    });

    headerTitle.textContent = commandName;
    statsCount.textContent = `${data.length} Questions`;

    container.innerHTML = '';

    if (data.length === 0) {
        container.innerHTML = '<div class="no-queries">No queries for this category</div>';
        return;
    }

    data.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'query-card';
        card.innerHTML = `
            <h3><span class="query-number">${index + 1}</span></h3>
            <div class="question">${item.q.substring(0, 100)}${item.q.length > 100 ? '...' : ''}</div>
            <div class="solution">${item.sql.substring(0, 50)}...</div>
        `;
        card.onclick = () => openModal(item, index + 1, commandName);
        container.appendChild(card);
    });
}

function openModal(item, questionNo, command) {
    document.getElementById('modalTitle').textContent = command + ' - Q' + questionNo;
    document.getElementById('modalQuestion').textContent = item.q;
    document.getElementById('modalSolution').textContent = item.sql;
    document.getElementById('modalOutput').textContent = item.out;
    document.getElementById('queryModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('queryModal').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    loadQueries('1. DDL Commands');
});
