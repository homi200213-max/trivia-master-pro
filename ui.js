/* ========================================
   TRIVIA MASTER PRO - UI MANAGEMENT
   Screen navigation and user interface logic
   ======================================== */

// Screen management
let currentScreen = 'homeScreen';

// Initialize UI components
document.addEventListener('DOMContentLoaded', () => {
  initializeUI();
  setupEventListeners();
  loadUserData();
});

/**
 * Initialize UI components and setup
 */
function initializeUI() {
  setupCategoryCards();
  setupQuickActions();
  setupRankingTabs();
  setupNavigationButtons();
  loadRecentAchievements();
  updateUserStats();
}

/**
 * Setup category card interactions
 */
function setupCategoryCards() {
  const categoryCards = document.querySelectorAll('.category-card');
  
  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const category = card.dataset.category;
      startCategoryGame(category);
    });
    
    // Add hover effects
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
      card.style.boxShadow = 'var(--shadow-elevated)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
  });
}

/**
 * Setup quick action buttons
 */
function setupQuickActions() {
  // Random game button
  document.getElementById('startRandom').addEventListener('click', () => {
    startRandomGame();
  });
  
  // View rankings button
  document.getElementById('viewRankings').addEventListener('click', () => {
    showRankingsScreen();
  });
}

/**
 * Setup ranking tabs
 */
function setupRankingTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all tabs
      tabButtons.forEach(tab => tab.classList.remove('active'));
      
      // Add active class to clicked tab
      button.classList.add('active');
      
      // Load rankings for selected time period
      const period = button.dataset.tab;
      loadRankings(period);
    });
  });
}

/**
 * Setup navigation buttons
 */
function setupNavigationButtons() {
  // Back button from rankings
  document.getElementById('backFromRankings').addEventListener('click', () => {
    switchScreen('homeScreen');
  });
}

/**
 * Switch between screens with smooth transitions
 */
function switchScreen(screenId) {
  const currentScreenElement = document.querySelector('.screen.active');
  const newScreenElement = document.getElementById(screenId);
  
  if (!currentScreenElement || !newScreenElement) return;
  
  // Add exit animation to current screen
  currentScreenElement.style.transform = 'translateX(-20px)';
  currentScreenElement.style.opacity = '0';
  
  setTimeout(() => {
    currentScreenElement.classList.remove('active');
    
    // Add enter animation to new screen
    newScreenElement.style.transform = 'translateX(20px)';
    newScreenElement.style.opacity = '0';
    newScreenElement.classList.add('active');
    
    setTimeout(() => {
      newScreenElement.style.transform = 'translateX(0)';
      newScreenElement.style.opacity = '1';
    }, 50);
    
    currentScreen = screenId;
    
    // Handle screen-specific logic
    handleScreenChange(screenId);
  }, 150);
}

/**
 * Handle screen change specific logic
 */
function handleScreenChange(screenId) {
  switch(screenId) {
    case 'rankingsScreen':
      loadRankings('daily');
      break;
    case 'homeScreen':
      updateUserStats();
      loadRecentAchievements();
      break;
  }
}

/**
 * Start game with selected category
 */
function startCategoryGame(category) {
  const categoryData = CATEGORIES[category];
  
  // Add loading animation
  showCategorySelection(categoryData);
  
  // Small delay for better UX
  setTimeout(() => {
    triviaGame.startGame(category);
    switchScreen('gameScreen');
  }, 500);
}

/**
 * Start random game across all categories
 */
function startRandomGame() {
  const categories = Object.keys(CATEGORIES);
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  
  const categoryData = CATEGORIES[randomCategory];
  showCategorySelection(categoryData);
  
  setTimeout(() => {
    triviaGame.startGame(randomCategory);
    switchScreen('gameScreen');
  }, 500);
}

/**
 * Show category selection animation
 */
function showCategorySelection(categoryData) {
  const button = document.getElementById('startRandom');
  const originalHTML = button.innerHTML;
  
  button.innerHTML = `
    <div class="loading-spinner" style="width: 20px; height: 20px; border-width: 2px;"></div>
    Cargando ${categoryData.name}...
  `;
  button.disabled = true;
  
  setTimeout(() => {
    button.innerHTML = originalHTML;
    button.disabled = false;
  }, 500);
}

/**
 * Show rankings screen
 */
function showRankingsScreen() {
  switchScreen('rankingsScreen');
}

/**
 * Load rankings for specified time period
 */
function loadRankings(period) {
  const rankingsList = document.getElementById('rankingsList');
  const userPosition = document.getElementById('userPosition');
  const userBestScore = document.getElementById('userBestScore');
  
  // Get saved scores
  const scores = JSON.parse(localStorage.getItem('trivia-high-scores') || '[]');
  
  if (scores.length === 0) {
    rankingsList.innerHTML = `
      <div class="empty-rankings">
        <div class="empty-icon">🏆</div>
        <div class="empty-text">¡Sé el primero en conseguir una puntuación!</div>
      </div>
    `;
    userPosition.textContent = '-';
    userBestScore.textContent = '0 pts';
    return;
  }
  
  // Filter scores by period
  const now = Date.now();
  let filteredScores = scores;
  
  switch(period) {
    case 'daily':
      filteredScores = scores.filter(score => 
        now - score.timestamp < 24 * 60 * 60 * 1000
      );
      break;
    case 'weekly':
      filteredScores = scores.filter(score => 
        now - score.timestamp < 7 * 24 * 60 * 60 * 1000
      );
      break;
    case 'monthly':
      filteredScores = scores.filter(score => 
        now - score.timestamp < 30 * 24 * 60 * 60 * 1000
      );
      break;
    case 'alltime':
      // Use all scores
      break;
  }
  
  // Sort by score (highest first)
  filteredScores.sort((a, b) => b.score - a.score);
  
  // Take top 20
  const topScores = filteredScores.slice(0, 20);
  
  // Generate rankings HTML
  rankingsList.innerHTML = topScores.map((score, index) => {
    const position = index + 1;
    const categoryName = CATEGORIES[score.category]?.name || 'General';
    const date = new Date(score.timestamp).toLocaleDateString();
    const accuracy = Math.round(score.accuracy);
    
    return `
      <div class="ranking-item ${position <= 3 ? 'top-3' : ''}">
        <div class="ranking-position">#${position}</div>
        <div class="ranking-avatar">${getAvatarEmoji(position)}</div>
        <div class="ranking-info">
          <div class="ranking-name">${categoryName}</div>
          <div class="ranking-date">${accuracy}% precisión • ${date}</div>
        </div>
        <div class="ranking-score">${score.score.toLocaleString()} pts</div>
      </div>
    `;
  }).join('');
  
  // Find user's best score in current period
  const userScore = filteredScores[0];
  if (userScore) {
    const userRank = filteredScores.findIndex(score => 
      score.score === userScore.score && score.timestamp === userScore.timestamp
    ) + 1;
    userPosition.textContent = userRank;
    userBestScore.textContent = `${userScore.score.toLocaleString()} pts`;
  } else {
    userPosition.textContent = '-';
    userBestScore.textContent = '0 pts';
  }
}

/**
 * Get emoji avatar based on position
 */
function getAvatarEmoji(position) {
  if (position === 1) return '🥇';
  if (position === 2) return '🥈';
  if (position === 3) return '🥉';
  if (position <= 10) return '👑';
  return '🎯';
}

/**
 * Load recent achievements
 */
function loadRecentAchievements() {
  const achievementsList = document.getElementById('recentAchievements');
  const savedAchievements = JSON.parse(localStorage.getItem('trivia-achievements') || '[]');
  
  if (savedAchievements.length === 0) {
    achievementsList.innerHTML = `
      <div class="no-achievements">
        <div class="achievement-icon">🎯</div>
        <div class="achievement-name">¡Comienza a jugar para conseguir logros!</div>
      </div>
    `;
    return;
  }
  
  // Show last 3 achievements
  const recentAchievements = savedAchievements.slice(-3).reverse();
  
  achievementsList.innerHTML = recentAchievements.map(achievement => `
    <div class="achievement-item">
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-info">
        <div class="achievement-name">${achievement.name}</div>
        <div class="achievement-desc">${achievement.description}</div>
      </div>
    </div>
  `).join('');
}

/**
 * Update user statistics
 */
function updateUserStats() {
  const scores = JSON.parse(localStorage.getItem('trivia-high-scores') || '[]');
  
  if (scores.length === 0) {
    document.getElementById('totalScore').textContent = '0';
    document.getElementById('streakCount').textContent = '0';
    return;
  }
  
  // Calculate total score
  const totalScore = scores.reduce((sum, score) => sum + score.score, 0);
  
  // Calculate best streak (simplified)
  const bestStreak = Math.max(...scores.map(score => 
    Math.floor(score.score / 100) // Approximate streak
  ));
  
  document.getElementById('totalScore').textContent = totalScore.toLocaleString();
  document.getElementById('streakCount').textContent = bestStreak;
}

/**
 * Load and display user data
 */
function loadUserData() {
  // Check if user is new
  const isNewUser = !localStorage.getItem('trivia-user-initialized');
  
  if (isNewUser) {
    // Show welcome message
    showWelcomeMessage();
    localStorage.setItem('trivia-user-initialized', 'true');
  }
}

/**
 * Show welcome message for new users
 */
function showWelcomeMessage() {
  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <span>🎉</span>
      <div>
        <div style="font-weight: 600;">¡Bienvenido a Trivia Master Pro!</div>
        <div style="font-size: 12px; opacity: 0.8;">Selecciona una categoría para comenzar</div>
      </div>
    </div>
  `;
  
  const container = document.getElementById('toastContainer');
  container.appendChild(toast);
  
  // Auto-remove after 4 seconds
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

/**
 * Show achievement notification
 */
function showAchievementNotification(achievement) {
  const toast = document.createElement('div');
  toast.className = 'toast success';
  toast.style.background = 'linear-gradient(135deg, #FFD700, #FFA500)';
  toast.style.color = '#333';
  toast.innerHTML = `
    <div style="display: flex; align-items: center; gap: 8px;">
      <span style="font-size: 20px;">${achievement.icon}</span>
      <div>
        <div style="font-weight: 600;">¡Logro desbloqueado!</div>
        <div style="font-size: 12px;">${achievement.name}</div>
      </div>
    </div>
  `;
  
  const container = document.getElementById('toastContainer');
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.remove();
  }, 4000);
}

/**
 * Vibrate device (if supported)
 */
function vibrateDevice(pattern = [100]) {
  if ('vibration' in navigator) {
    navigator.vibrate(pattern);
  }
}

/**
 * Play sound effect (if supported)
 */
function playSound(type = 'correct') {
  // Simple audio feedback using Web Audio API
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
      case 'correct':
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1);
        break;
      case 'incorrect':
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(200, audioContext.currentTime + 0.1);
        break;
      default:
        oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    }
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
  } catch (error) {
    // Fallback to vibration if audio fails
    vibrateDevice(type === 'correct' ? [100] : [200, 100, 200]);
  }
}

// Add CSS for empty states
const additionalCSS = `
  .empty-rankings, .no-achievements {
    text-align: center;
    padding: var(--space-3xl) var(--space-lg);
    color: var(--neutral-500);
  }
  
  .empty-icon, .achievement-icon {
    font-size: 48px;
    margin-bottom: var(--space-lg);
    opacity: 0.5;
  }
  
  .empty-text, .achievement-name {
    font-size: 16px;
    font-weight: 600;
    color: var(--neutral-700);
  }
`;

// Inject additional CSS
const style = document.createElement('style');
style.textContent = additionalCSS;
document.head.appendChild(style);