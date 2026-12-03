// ============================================
// TO-DO LIST LIFE DASHBOARD
// ============================================

// ============================================
// 1. REAL-TIME CLOCK, DATE & GREETING
// ============================================

function updateDateTime() {
  const now = new Date();
  
  // Update time (HH:MM:SS format)
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
  
  // Update date (Day, Month Date, Year format)
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById('date').textContent = now.toLocaleDateString('en-US', options);
  
  // Update greeting based on time
  const hour = now.getHours();
  let greetingText = '';
  if (hour >= 5 && hour < 12) {
    greetingText = 'Good Morning';
  } else if (hour >= 12 && hour < 18) {
    greetingText = 'Good Afternoon';
  } else {
    greetingText = 'Good Evening';
  }
  document.getElementById('greeting').textContent = greetingText;
}

// Initialize clock and update every second
updateDateTime();
setInterval(updateDateTime, 1000);

// ============================================
// 2. USER NAME (Local Storage)
// ============================================

const nameModal = document.getElementById('nameModal');
const editNameBtn = document.getElementById('editNameBtn');
const userNameSpan = document.getElementById('userName');
const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveNameBtn');
const cancelNameBtn = document.getElementById('cancelNameBtn');

// Load name from Local Storage
function loadUserName() {
  const savedName = localStorage.getItem('userName');
  if (savedName) {
    userNameSpan.textContent = savedName;
  } else {
    userNameSpan.textContent = 'Friend';
  }
}

// Save name to Local Storage
function saveUserName() {
  const name = nameInput.value.trim();
  if (name) {
    localStorage.setItem('userName', name);
    userNameSpan.textContent = name;
    closeNameModal();
  }
}

// Open modal
function openNameModal() {
  nameInput.value = userNameSpan.textContent === 'Friend' ? '' : userNameSpan.textContent;
  nameModal.style.display = 'flex';
  nameInput.focus();
}

// Close modal
function closeNameModal() {
  nameModal.style.display = 'none';
  nameInput.value = '';
}

// Event listeners for name editing
editNameBtn.addEventListener('click', openNameModal);
saveNameBtn.addEventListener('click', saveUserName);
cancelNameBtn.addEventListener('click', closeNameModal);
nameInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    saveUserName();
  }
});

// Close modal when clicking outside
nameModal.addEventListener('click', (e) => {
  if (e.target === nameModal) {
    closeNameModal();
  }
});

// Initialize name
loadUserName();

// ============================================
// 3. FOCUS TIMER
// ============================================

const timerDisplay = document.getElementById('timerDisplay');
const timerStatus = document.getElementById('timerStatus');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');

let timerInterval = null;
let totalSeconds = 25 * 60; // 25 minutes default
let isRunning = false;

// Format seconds to MM:SS
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

// Update timer display and status
function updateTimerDisplay() {
  timerDisplay.textContent = formatTime(totalSeconds);
  
  // Update status text
  if (isRunning) {
    timerStatus.textContent = 'Focus Mode';
  } else if (totalSeconds === 0) {
    timerStatus.textContent = 'Complete!';
  } else if (totalSeconds === 25 * 60) {
    timerStatus.textContent = 'Ready!';
  } else {
    timerStatus.textContent = 'Paused';
  }
}

// Start timer
function startTimer() {
  if (isRunning) return;
  isRunning = true;
  
  updateTimerDisplay();
  
  timerInterval = setInterval(() => {
    if (totalSeconds > 0) {
      totalSeconds--;
      updateTimerDisplay();
    } else {
      stopTimer();
      // Optional: Play sound or show notification
      alert('Focus session complete! Time for a break.');
    }
  }, 1000);
}

// Stop timer
function stopTimer() {
  isRunning = false;
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  updateTimerDisplay();
}

// Reset timer
function resetTimer() {
  stopTimer();
  totalSeconds = 25 * 60;
  updateTimerDisplay();
}

// Event listeners for timer
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize timer display
updateTimerDisplay();

// ============================================
// 4. TO-DO LIST (Local Storage)
// ============================================

const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoList = document.getElementById('todoList');
const todoFeedback = document.getElementById('todoFeedback');

let todos = [];

// Load todos from Local Storage
function loadTodos() {
  const savedTodos = localStorage.getItem('todos');
  if (savedTodos) {
    todos = JSON.parse(savedTodos);
  }
  renderTodos();
}

// Save todos to Local Storage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Show feedback message
function showTodoFeedback(message, isError = false) {
  todoFeedback.textContent = message;
  todoFeedback.className = isError ? 'feedback error' : 'feedback success';
  setTimeout(() => {
    todoFeedback.textContent = '';
    todoFeedback.className = 'feedback';
  }, 3000);
}

// Add new todo
function addTodo() {
  const task = todoInput.value.trim();
  
  if (!task) {
    showTodoFeedback('Please enter a task', true);
    return;
  }
  
  // Check for duplicates (case-insensitive)
  const isDuplicate = todos.some(todo => todo.text.toLowerCase() === task.toLowerCase());
  if (isDuplicate) {
    showTodoFeedback('This task already exists!', true);
    return;
  }
  
  // Add new todo
  todos.push({
    id: Date.now(),
    text: task,
    done: false
  });
  
  saveTodos();
  renderTodos();
  todoInput.value = '';
  showTodoFeedback('Task added successfully!');
}

// Delete todo
function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  saveTodos();
  renderTodos();
  showTodoFeedback('Task deleted');
}

// Toggle todo done status
function toggleTodo(id) {
  const todo = todos.find(todo => todo.id === id);
  if (todo) {
    todo.done = !todo.done;
    saveTodos();
    renderTodos();
  }
}

// Edit todo
function editTodo(id) {
  const todo = todos.find(todo => todo.id === id);
  if (!todo) return;
  
  const newText = prompt('Edit task:', todo.text);
  if (newText !== null) {
    const trimmedText = newText.trim();
    if (!trimmedText) {
      showTodoFeedback('Task cannot be empty', true);
      return;
    }
    
    // Check for duplicates (excluding current todo)
    const isDuplicate = todos.some(t => t.id !== id && t.text.toLowerCase() === trimmedText.toLowerCase());
    if (isDuplicate) {
      showTodoFeedback('This task already exists!', true);
      return;
    }
    
    todo.text = trimmedText;
    saveTodos();
    renderTodos();
    showTodoFeedback('Task updated');
  }
}

// Render all todos
function renderTodos() {
  todoList.innerHTML = '';
  
  if (todos.length === 0) {
    todoList.innerHTML = `
      <li class="todo-empty">
        <div class="empty-state">
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="20" width="50" height="50" rx="4" stroke="currentColor" stroke-width="2" opacity="0.3"/>
            <line x1="25" y1="35" x2="55" y2="35" stroke="currentColor" stroke-width="2" opacity="0.3"/>
            <line x1="25" y1="45" x2="55" y2="45" stroke="currentColor" stroke-width="2" opacity="0.3"/>
            <line x1="25" y1="55" x2="45" y2="55" stroke="currentColor" stroke-width="2" opacity="0.3"/>
          </svg>
          <p>No tasks yet. Add one above!</p>
        </div>
      </li>`;
    return;
  }
  
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.className = `todo-item ${todo.done ? 'done' : ''}`;
    
    li.innerHTML = `
      <input 
        type="checkbox" 
        class="todo-checkbox" 
        ${todo.done ? 'checked' : ''}
        aria-label="Mark as ${todo.done ? 'incomplete' : 'complete'}"
      >
      <span class="todo-text">${escapeHtml(todo.text)}</span>
      <div class="todo-actions">
        <button class="todo-btn edit-btn" aria-label="Edit task">✏️</button>
        <button class="todo-btn delete-btn" aria-label="Delete task">🗑️</button>
      </div>
    `;
    
    // Event listeners
    li.querySelector('.todo-checkbox').addEventListener('change', () => toggleTodo(todo.id));
    li.querySelector('.edit-btn').addEventListener('click', () => editTodo(todo.id));
    li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));
    
    todoList.appendChild(li);
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Event listeners for adding todos
addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// Initialize todos
loadTodos();

// ============================================
// 5. QUICK LINKS (Local Storage)
// ============================================

const linkName = document.getElementById('linkName');
const linkUrl = document.getElementById('linkUrl');
const addLinkBtn = document.getElementById('addLinkBtn');
const linksContainer = document.getElementById('linksContainer');
const linkFeedback = document.getElementById('linkFeedback');

let links = [];

// Load links from Local Storage
function loadLinks() {
  const savedLinks = localStorage.getItem('quickLinks');
  if (savedLinks) {
    links = JSON.parse(savedLinks);
  }
  renderLinks();
}

// Save links to Local Storage
function saveLinks() {
  localStorage.setItem('quickLinks', JSON.stringify(links));
}

// Show feedback message
function showLinkFeedback(message, isError = false) {
  linkFeedback.textContent = message;
  linkFeedback.className = isError ? 'feedback error' : 'feedback success';
  setTimeout(() => {
    linkFeedback.textContent = '';
    linkFeedback.className = 'feedback';
  }, 3000);
}

// Validate URL
function isValidUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (_) {
    return false;
  }
}

// Add new link
function addLink() {
  const name = linkName.value.trim();
  const url = linkUrl.value.trim();
  
  if (!name || !url) {
    showLinkFeedback('Please enter both name and URL', true);
    return;
  }
  
  if (!isValidUrl(url)) {
    showLinkFeedback('Please enter a valid URL (starting with http:// or https://)', true);
    return;
  }
  
  // Add new link
  links.push({
    id: Date.now(),
    name: name,
    url: url
  });
  
  saveLinks();
  renderLinks();
  linkName.value = '';
  linkUrl.value = '';
  showLinkFeedback('Link added successfully!');
}

// Delete link
function deleteLink(id) {
  links = links.filter(link => link.id !== id);
  saveLinks();
  renderLinks();
  showLinkFeedback('Link deleted');
}

// Render all links
function renderLinks() {
  linksContainer.innerHTML = '';
  
  if (links.length === 0) {
    linksContainer.innerHTML = '<p class="links-empty">No links yet. Add one above!</p>';
    return;
  }
  
  links.forEach(link => {
    // Build a pill: [anchor with name] + [× delete button]
    const pill = document.createElement('div');
    pill.className = 'link-pill';
    
    // The anchor navigates; stop propagation so it doesn't trigger delete
    const anchor = document.createElement('a');
    anchor.href = escapeHtml(link.url);
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.className = 'link-pill-anchor';
    
    const nameSpan = document.createElement('span');
    nameSpan.className = 'link-pill-name';
    nameSpan.textContent = link.name;
    
    anchor.appendChild(nameSpan);
    
    const delBtn = document.createElement('button');
    delBtn.className = 'link-delete-btn';
    delBtn.setAttribute('aria-label', `Delete ${link.name}`);
    delBtn.textContent = '×';
    delBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteLink(link.id);
    });
    
    pill.appendChild(anchor);
    pill.appendChild(delBtn);
    
    linksContainer.appendChild(pill);
  });
}

// Event listeners for adding links
addLinkBtn.addEventListener('click', addLink);
linkUrl.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    addLink();
  }
});

// Initialize links
loadLinks();

// ============================================
// 6. LIGHT / DARK MODE TOGGLE (Local Storage)
// ============================================

const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;

// Apply theme state to DOM
function applyTheme(theme) {
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeIcon) themeIcon.textContent = '☀️';
    if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    document.body.classList.remove('dark-mode');
    if (themeIcon) themeIcon.textContent = '🌙';
    if (themeToggle) themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}

// Load theme from Local Storage
function loadTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  applyTheme(savedTheme);
}

// Toggle theme
function toggleTheme() {
  const isDark = document.body.classList.contains('dark-mode');
  const newTheme = isDark ? 'light' : 'dark';
  localStorage.setItem('theme', newTheme);
  applyTheme(newTheme);
}

// Event listener for theme toggle
if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

// Initialize theme
loadTheme();

// ============================================
// INITIALIZATION COMPLETE
// ============================================

console.log('✅ To-Do List Life Dashboard initialized successfully!');
