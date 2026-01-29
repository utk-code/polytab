// Initialize data
let shortcuts = [];
let todos = [];
let bookmarks = [];
let currentBg = 1;
let customBgImage = null;
let customBackgrounds = []; // Array to store multiple custom backgrounds

// Load data from localStorage
function loadData() {
  try {
    const savedShortcuts = localStorage.getItem('shortcuts');
    const savedTodos = localStorage.getItem('todos');
    const savedBookmarks = localStorage.getItem('bookmarks');
    const savedBackground = localStorage.getItem('background');
    const savedCustomBgImage = localStorage.getItem('customBgImage');
    const savedCustomBackgrounds = localStorage.getItem('customBackgrounds');
    
    shortcuts = savedShortcuts ? JSON.parse(savedShortcuts) : getDefaultShortcuts();
    todos = savedTodos ? JSON.parse(savedTodos) : [];
    bookmarks = savedBookmarks ? JSON.parse(savedBookmarks) : [];
    currentBg = savedBackground ? parseInt(savedBackground) : 1;
    customBgImage = (savedCustomBgImage && savedCustomBgImage !== 'null') ? savedCustomBgImage : null;
    customBackgrounds = savedCustomBackgrounds ? JSON.parse(savedCustomBackgrounds) : [];
    
    renderShortcuts();
    renderTodos();
    renderBookmarks();
    
    // Apply background - if custom image exists, use it; otherwise use the gradient
    if (customBgImage) {
      applyBackground(0);
    } else {
      applyBackground(currentBg);
    }
  } catch (error) {
    console.error('Error loading data:', error);
    // Initialize with defaults if there's an error
    shortcuts = getDefaultShortcuts();
    todos = [];
    bookmarks = [];
    currentBg = 1;
    customBgImage = null;
    customBackgrounds = [];
    
    renderShortcuts();
    renderTodos();
    renderBookmarks();
    applyBackground(1);
  }
}

function getDefaultShortcuts() {
  return [
    { name: 'GitHub', url: 'https://github.com', icon: '🐙' },
    { name: 'Stack Overflow', url: 'https://stackoverflow.com', icon: '📚' },
    { name: 'VS Code', url: 'https://vscode.dev', icon: '💻' },
    { name: 'MDN', url: 'https://developer.mozilla.org', icon: '📖' }
  ];
}

function saveData() {
  try {
    localStorage.setItem('shortcuts', JSON.stringify(shortcuts));
    localStorage.setItem('todos', JSON.stringify(todos));
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    localStorage.setItem('background', currentBg.toString());
    localStorage.setItem('customBackgrounds', JSON.stringify(customBackgrounds));
    if (customBgImage) {
      localStorage.setItem('customBgImage', customBgImage);
    } else {
      localStorage.removeItem('customBgImage');
    }
  } catch (error) {
    console.error('Error saving data:', error);
    alert('Failed to save background. The image might be too large. Try a smaller image.');
  }
}

// Time and Date
function updateTime() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-US', { hour12: false });
  const dateStr = now.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
  document.getElementById('timeDisplay').textContent = timeStr;
  document.getElementById('dateDisplay').textContent = dateStr;
}

// Shortcuts
function renderShortcuts() {
  const grid = document.getElementById('shortcutsGrid');
  grid.innerHTML = shortcuts.map((shortcut, index) => `
    <a href="${shortcut.url}" class="shortcut" target="_blank" rel="noopener">
      <button class="delete-btn" data-delete-shortcut="${index}">×</button>
      <div class="shortcut-icon">${shortcut.icon}</div>
      <div class="shortcut-name">${shortcut.name}</div>
    </a>
  `).join('');
  
  // Add event listeners
  grid.querySelectorAll('[data-delete-shortcut]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const index = parseInt(btn.getAttribute('data-delete-shortcut'));
      deleteShortcut(index);
    });
  });
}

function openAddShortcut() {
  document.getElementById('addShortcutModal').classList.add('active');
  document.getElementById('shortcutName').value = '';
  document.getElementById('shortcutUrl').value = '';
  document.getElementById('shortcutIcon').value = '';
}

function closeAddShortcut() {
  document.getElementById('addShortcutModal').classList.remove('active');
}

function saveShortcut() {
  const name = document.getElementById('shortcutName').value.trim();
  const url = document.getElementById('shortcutUrl').value.trim();
  const icon = document.getElementById('shortcutIcon').value.trim() || '🔗';

  if (name && url) {
    shortcuts.push({ name, url, icon });
    saveData();
    renderShortcuts();
    closeAddShortcut();
  }
}

function deleteShortcut(index) {
  shortcuts.splice(index, 1);
  saveData();
  renderShortcuts();
}

// Todos
function renderTodos() {
  const list = document.getElementById('todoList');
  if (todos.length === 0) {
    list.innerHTML = '<div class="empty-state">No tasks yet. Add one above!</div>';
    return;
  }

  list.innerHTML = todos.map((todo, index) => {
    let deadlineClass = '';
    let deadlineText = '';
    
    if (todo.deadline) {
      const deadline = new Date(todo.deadline);
      const now = new Date();
      const diffHours = (deadline - now) / (1000 * 60 * 60);
      
      if (diffHours < 0) {
        deadlineClass = 'urgent';
        deadlineText = '⚠️ Overdue';
      } else if (diffHours < 24) {
        deadlineClass = 'urgent';
        deadlineText = `⏰ ${Math.floor(diffHours)}h left`;
      } else if (diffHours < 72) {
        deadlineClass = 'soon';
        deadlineText = `📅 ${Math.floor(diffHours / 24)}d left`;
      } else {
        deadlineText = `📅 ${deadline.toLocaleDateString()}`;
      }
    }

    return `
      <div class="todo-item">
        <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" data-toggle-todo="${index}"></div>
        <div class="todo-content">
          <div class="todo-text ${todo.completed ? 'completed' : ''}">${todo.text}</div>
          ${todo.deadline ? `<div class="todo-deadline ${deadlineClass}">${deadlineText}</div>` : ''}
        </div>
        <button class="todo-delete" data-delete-todo="${index}">×</button>
      </div>
    `;
  }).join('');
  
  // Add event listeners
  list.querySelectorAll('[data-toggle-todo]').forEach(checkbox => {
    checkbox.addEventListener('click', () => {
      const index = parseInt(checkbox.getAttribute('data-toggle-todo'));
      toggleTodo(index);
    });
  });
  
  list.querySelectorAll('[data-delete-todo]').forEach(btn => {
    btn.addEventListener('click', () => {
      const index = parseInt(btn.getAttribute('data-delete-todo'));
      deleteTodo(index);
    });
  });
}

function addTodo() {
  const text = document.getElementById('todoInput').value.trim();
  const deadline = document.getElementById('todoDeadline').value;

  if (text) {
    todos.push({
      text: text,
      deadline: deadline || null,
      completed: false,
      createdAt: new Date().toISOString()
    });
    saveData();
    renderTodos();
    document.getElementById('todoInput').value = '';
    document.getElementById('todoDeadline').value = '';
  }
}

function toggleTodo(index) {
  todos[index].completed = !todos[index].completed;
  saveData();
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  saveData();
  renderTodos();
}

// Bookmarks
function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  if (bookmarks.length === 0) {
    list.innerHTML = '<div class="empty-state">No bookmarks saved yet.</div>';
    return;
  }

  list.innerHTML = bookmarks.map((bookmark, index) => `
    <a href="${bookmark.url}" class="bookmark-item" target="_blank" rel="noopener">
      <div class="bookmark-name">${bookmark.name}</div>
      <button class="bookmark-delete" data-delete-bookmark="${index}">×</button>
    </a>
  `).join('');
  
  // Add event listeners
  list.querySelectorAll('[data-delete-bookmark]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const index = parseInt(btn.getAttribute('data-delete-bookmark'));
      deleteBookmark(index);
    });
  });
}

function addBookmark() {
  const name = document.getElementById('bookmarkName').value.trim();
  const url = document.getElementById('bookmarkUrl').value.trim();

  if (name && url) {
    bookmarks.push({ name, url });
    saveData();
    renderBookmarks();
    document.getElementById('bookmarkName').value = '';
    document.getElementById('bookmarkUrl').value = '';
  }
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  saveData();
  renderBookmarks();
}

// Settings
function openSettings() {
  document.getElementById('settingsModal').classList.add('active');
  updateBackgroundSelector();
}

function closeSettings() {
  document.getElementById('settingsModal').classList.remove('active');
}

function changeBackground(bg) {
  currentBg = bg;
  customBgImage = null; // Clear custom image when selecting gradient
  applyBackground(bg);
  saveData();
  updateBackgroundSelector();
}

function applyBackground(bg) {
  if (customBgImage && customBgImage !== 'null') {
    document.body.style.background = `url(${customBgImage}) center/cover no-repeat fixed`;
    document.body.classList.add('custom-bg');
  } else if (bg > 0) {
    document.body.style.background = `var(--bg-gradient-${bg})`;
    document.body.classList.remove('custom-bg');
  }
}

function updateBackgroundSelector() {
  const bgSelector = document.querySelector('.bg-selector');
  
  // Clear existing custom backgrounds from DOM
  bgSelector.querySelectorAll('.bg-option-custom-item').forEach(el => el.remove());
  
  // Update active state for gradient options
  document.querySelectorAll('.bg-option').forEach((el, index) => {
    if (el.classList.contains('bg-option-custom')) {
      // This is the upload button, keep it
      el.classList.remove('active');
    } else {
      el.classList.toggle('active', index + 1 === currentBg && !customBgImage);
    }
  });
  
  // Add custom background items to the palette
  customBackgrounds.forEach((bgData, index) => {
    const customOption = document.createElement('div');
    customOption.className = 'bg-option bg-option-custom-item';
    customOption.style.backgroundImage = `url(${bgData})`;
    customOption.style.backgroundSize = 'cover';
    customOption.style.backgroundPosition = 'center';
    
    // Check if this is the active background
    if (customBgImage === bgData) {
      customOption.classList.add('active');
    }
    
    // Add delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'custom-bg-delete';
    deleteBtn.innerHTML = '×';
    deleteBtn.onclick = (e) => {
      e.stopPropagation();
      deleteCustomBackground(index);
    };
    customOption.appendChild(deleteBtn);
    
    // Click to select this background
    customOption.onclick = () => {
      customBgImage = bgData;
      currentBg = 0;
      applyBackground(0);
      saveData();
      updateBackgroundSelector();
    };
    
    // Insert before the upload button
    const uploadBtn = bgSelector.querySelector('.bg-option-custom');
    bgSelector.insertBefore(customOption, uploadBtn);
  });
}

function handleCustomBackground() {
  const input = document.getElementById('customBgInput');
  const file = input.files[0];
  
  if (file) {
    // Check file size (limit to 2MB to avoid localStorage issues)
    if (file.size > 2 * 1024 * 1024) {
      alert('Image is too large. Please choose an image smaller than 2MB.');
      input.value = '';
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageData = e.target.result;
      
      // Add to custom backgrounds array
      customBackgrounds.push(imageData);
      
      // Set as current background
      customBgImage = imageData;
      currentBg = 0; // Set to 0 to indicate custom background
      applyBackground(0);
      saveData();
      updateBackgroundSelector();
      
      // Clear the input
      input.value = '';
    };
    reader.readAsDataURL(file);
  }
}

function deleteCustomBackground(index) {
  const bgToDelete = customBackgrounds[index];
  
  // Remove from array
  customBackgrounds.splice(index, 1);
  
  // If this was the current background, switch to gradient 1
  if (customBgImage === bgToDelete) {
    customBgImage = null;
    currentBg = 1;
    applyBackground(1);
  }
  
  saveData();
  updateBackgroundSelector();
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Load data
  loadData();
  
  // Start clock
  updateTime();
  setInterval(updateTime, 1000);
  
  // Settings button
  document.querySelector('.settings-btn').addEventListener('click', openSettings);
  
  // Add shortcut button
  document.querySelector('.add-shortcut-btn').addEventListener('click', openAddShortcut);
  
  // Modal buttons
  document.querySelectorAll('.btn-cancel').forEach(btn => {
    btn.addEventListener('click', () => {
      closeAddShortcut();
      closeSettings();
    });
  });
  
  // Add Shortcut modal - Add button
  const addShortcutBtn = document.querySelector('#addShortcutModal .add-btn');
  if (addShortcutBtn) {
    addShortcutBtn.addEventListener('click', saveShortcut);
  }
  
  // Settings modal - Done button
  const settingsDoneBtn = document.querySelector('#settingsModal .modal-buttons .add-btn');
  if (settingsDoneBtn) {
    settingsDoneBtn.addEventListener('click', closeSettings);
  }
  
  // Todo add button
  const todoAddBtn = document.querySelector('#todoList').parentElement.querySelector('.add-btn');
  if (todoAddBtn) {
    todoAddBtn.addEventListener('click', addTodo);
  }
  
  // Bookmark add button
  const bookmarkAddBtn = document.querySelector('#bookmarkList').parentElement.querySelector('.add-btn');
  if (bookmarkAddBtn) {
    bookmarkAddBtn.addEventListener('click', addBookmark);
  }
  
  // Enter key handlers
  document.getElementById('todoInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
  });
  
  document.getElementById('bookmarkUrl').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addBookmark();
  });
  
  // Background selector
  document.querySelectorAll('.bg-option').forEach((option, index) => {
    if (option.classList.contains('bg-option-custom')) {
      // Custom background option
      option.addEventListener('click', () => {
        document.getElementById('customBgInput').click();
      });
    } else {
      // Gradient options (1-12)
      option.addEventListener('click', () => changeBackground(index + 1));
    }
  });
  
  // Custom background upload
  document.getElementById('uploadBgBtn').addEventListener('click', () => {
    document.getElementById('customBgInput').click();
  });
  
  document.getElementById('customBgInput').addEventListener('change', handleCustomBackground);
  
  // Close modals on background click
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
});