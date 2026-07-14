// Kanban Board JavaScript

class KanbanBoard {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentEditId = null;
        this.init();
    }

    init() {
        this.renderTasks();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('addBtn');
        const taskInput = document.getElementById('taskInput');

        addBtn.addEventListener('click', () => this.addTask());
        taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Setup drag-and-drop listeners for existing containers
        const containers = document.querySelectorAll('.tasks-container');
        containers.forEach(container => {
            container.addEventListener('dragover', (e) => this.handleDragOver(e));
            container.addEventListener('drop', (e) => this.handleDrop(e));
            container.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        });

        // Modal controls
        document.getElementById('saveBtn').addEventListener('click', () => this.saveEdit());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('editModal').addEventListener('click', (e) => {
            if (e.target.id === 'editModal') this.closeModal();
        });
    }

    addTask() {
        const input = document.getElementById('taskInput');
        const text = input.value.trim();

        if (!text) {
            alert('Please enter a task!');
            return;
        }

        const task = {
            id: Date.now().toString(),
            text: text,
            column: 'todo'
        };

        this.tasks.push(task);
        this.saveTasks();
        this.renderTasks();
        input.value = '';
        input.focus();
    }

    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.renderTasks();
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            this.currentEditId = id;
            document.getElementById('editInput').value = task.text;
            document.getElementById('editModal').classList.add('show');
            document.getElementById('editInput').focus();
            document.getElementById('editInput').select();
        }
    }

    saveEdit() {
        const newText = document.getElementById('editInput').value.trim();
        if (!newText) {
            alert('Task text cannot be empty!');
            return;
        }

        const task = this.tasks.find(t => t.id === this.currentEditId);
        if (task) {
            task.text = newText;
            this.saveTasks();
            this.renderTasks();
            this.closeModal();
        }
    }

    closeModal() {
        document.getElementById('editModal').classList.remove('show');
        this.currentEditId = null;
    }

    handleDragStart(e) {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('taskId', e.target.dataset.id);
        e.target.classList.add('dragging');
    }

    handleDragEnd(e) {
        e.target.classList.remove('dragging');
        document.querySelectorAll('.tasks-container').forEach(container => {
            container.classList.remove('drag-over');
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        e.currentTarget.classList.add('drag-over');
    }

    handleDragLeave(e) {
        if (e.currentTarget === e.target) {
            e.currentTarget.classList.remove('drag-over');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        const newColumn = e.currentTarget.dataset.column;

        const task = this.tasks.find(t => t.id === taskId);
        if (task) {
            task.column = newColumn;
            this.saveTasks();
            this.renderTasks();
        }

        e.currentTarget.classList.remove('drag-over');
    }

    renderTasks() {
        // Clear all containers
        document.querySelectorAll('.tasks-container').forEach(container => {
            container.innerHTML = '';
        });

        // Render tasks in their respective columns
        const columns = ['todo', 'in-progress', 'done'];
        const counts = {};

        columns.forEach(column => {
            counts[column] = 0;
        });

        this.tasks.forEach(task => {
            const container = document.getElementById(task.column);
            if (container) {
                const taskCard = this.createTaskCard(task);
                container.appendChild(taskCard);
                counts[task.column]++;
            }
        });

        // Update task counts
        document.getElementById('todo-count').textContent = counts['todo'];
        document.getElementById('progress-count').textContent = counts['in-progress'];
        document.getElementById('done-count').textContent = counts['done'];
    }

    createTaskCard(task) {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.draggable = true;
        card.dataset.id = task.id;

        card.innerHTML = `
            <div class="task-text">${this.escapeHtml(task.text)}</div>
            <div class="task-buttons">
                <button class="task-btn edit-btn" title="Edit">✏️</button>
                <button class="task-btn delete-btn" title="Delete">🗑️</button>
            </div>
        `;

        // Event listeners
        card.addEventListener('dragstart', (e) => this.handleDragStart(e));
        card.addEventListener('dragend', (e) => this.handleDragEnd(e));

        card.querySelector('.edit-btn').addEventListener('click', () => this.editTask(task.id));
        card.querySelector('.delete-btn').addEventListener('click', () => this.deleteTask(task.id));

        return card;
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }

    saveTasks() {
        localStorage.setItem('kanbanTasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        const saved = localStorage.getItem('kanbanTasks');
        return saved ? JSON.parse(saved) : [];
    }
}

// Initialize the Kanban Board when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new KanbanBoard();
});
