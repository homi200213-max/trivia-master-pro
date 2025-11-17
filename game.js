/* ========================================
   TRIVIA MASTER PRO - GAME LOGIC
   Core game mechanics and state management
   ======================================== */

class TriviaGame {
  constructor() {
    this.currentCategory = null;
    this.questions = [];
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.timeRemaining = 0;
    this.questionTimer = null;
    this.isGameActive = false;
    this.questionStartTime = 0;
    
    // Game statistics
    this.stats = {
      correctAnswers: 0,
      totalQuestions: 0,
      totalTime: 0,
      achievements: []
    };

    // Bind methods
    this.handleAnswer = this.handleAnswer.bind(this);
    this.nextQuestion = this.nextQuestion.bind(this);
    this.endGame = this.endGame.bind(this);
  }

  // Initialize game with category
  startGame(category) {
    this.currentCategory = category;
    this.questions = this.generateQuestions(category);
    this.currentQuestionIndex = 0;
    this.score = 0;
    this.streak = 0;
    this.stats = {
      correctAnswers: 0,
      totalQuestions: this.questions.length,
      totalTime: 0,
      achievements: []
    };

    this.isGameActive = true;
    this.showQuestion();
    this.updateScoreDisplay();
  }

  // Generate random questions from category
  generateQuestions(category) {
    const categoryQuestions = [...TRIVIA_DATA[category]];
    
    // Shuffle questions and take up to 10
    const shuffled = this.shuffleArray(categoryQuestions);
    return shuffled.slice(0, Math.min(10, shuffled.length));
  }

  // Shuffle array using Fisher-Yates algorithm
  shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  // Show current question
  showQuestion() {
    if (!this.isGameActive || this.currentQuestionIndex >= this.questions.length) {
      this.endGame();
      return;
    }

    const question = this.questions[this.currentQuestionIndex];
    
    // Update UI
    this.updateQuestionDisplay(question);
    this.startTimer(question.timeLimit);
    
    // Setup answer handlers
    this.setupAnswerHandlers();
  }

  // Update question display
  updateQuestionDisplay(question) {
    document.getElementById('currentCategory').textContent = 
      CATEGORIES[this.currentCategory].name;
    document.getElementById('currentQuestion').textContent = 
      this.currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = 
      this.questions.length;
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('gameScore').textContent = this.score;

    // Update answer options
    question.options.forEach((option, index) => {
      const optionElement = document.getElementById(`option${String.fromCharCode(65 + index)}`);
      const optionText = optionElement.querySelector('.option-text');
      optionText.textContent = option;
      optionElement.className = 'answer-option';
      optionElement.disabled = false;
    });

    // Update progress
    const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
  }

  // Start question timer
  startTimer(timeLimit) {
    this.timeRemaining = timeLimit;
    this.questionStartTime = Date.now();
    
    document.getElementById('timerText').textContent = this.timeRemaining;
    
    this.questionTimer = setInterval(() => {
      this.timeRemaining--;
      document.getElementById('timerText').textContent = this.timeRemaining;
      
      // Warning when time is running out
      if (this.timeRemaining <= 5) {
        document.querySelector('.timer-display').style.background = '#DC3545';
        document.querySelector('.timer-display').style.animation = 'pulse 0.5s ease-in-out infinite';
      }
      
      // Time's up
      if (this.timeRemaining <= 0) {
        this.handleAnswer(null); // No answer selected
      }
    }, 1000);
  }

  // Stop timer
  stopTimer() {
    if (this.questionTimer) {
      clearInterval(this.questionTimer);
      this.questionTimer = null;
    }
    // Reset timer display
    document.querySelector('.timer-display').style.background = '#FFC107';
    document.querySelector('.timer-display').style.animation = 'none';
  }

  // Setup answer button handlers
  setupAnswerHandlers() {
    const options = document.querySelectorAll('.answer-option');
    options.forEach(option => {
      option.removeEventListener('click', this.handleAnswer);
      option.addEventListener('click', this.handleAnswer);
    });
  }

  // Handle user answer
  handleAnswer(event) {
    if (!this.isGameActive) return;

    const question = this.questions[this.currentQuestionIndex];
    this.stopTimer();

    // Disable all options
    const options = document.querySelectorAll('.answer-option');
    options.forEach(option => option.disabled = true);

    const userAnswerIndex = event ? parseInt(event.currentTarget.dataset.option.charCodeAt(0) - 65) : -1;
    const isCorrect = userAnswerIndex === question.correct;

    // Show correct/incorrect states
    this.showAnswerResults(userAnswerIndex, question.correct);

    // Update statistics
    const questionTime = (Date.now() - this.questionStartTime) / 1000;
    this.stats.totalTime += questionTime;

    if (isCorrect) {
      this.stats.correctAnswers++;
      this.streak++;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      
      // Calculate score
      const difficultyMultiplier = DIFFICULTY_MULTIPLIERS[question.difficulty];
      const baseScore = 100;
      const timeBonus = this.calculateTimeBonus(this.timeRemaining, question.timeLimit);
      const streakBonus = Math.min(this.streak * 10, 50); // Max 50 points from streak
      
      const questionScore = Math.floor((baseScore + timeBonus + streakBonus) * difficultyMultiplier);
      this.score += questionScore;

      this.showToast(`¡Correcto! +${questionScore} puntos`, 'success');
    } else {
      this.streak = 0;
      this.showToast(`Incorrecto. Respuesta correcta: ${question.options[question.correct]}`, 'error');
    }

    // Check for achievements
    this.checkAchievements();

    // Update UI
    this.updateScoreDisplay();

    // Next question after delay
    setTimeout(() => {
      this.nextQuestion();
    }, 2000);
  }

  // Show answer results with animations
  showAnswerResults(userAnswerIndex, correctAnswerIndex) {
    const options = document.querySelectorAll('.answer-option');
    
    options.forEach((option, index) => {
      if (index === correctAnswerIndex) {
        option.classList.add('selected', 'correct');
      } else if (index === userAnswerIndex) {
        option.classList.add('selected', 'incorrect');
        // Shake animation for incorrect answer
        option.style.animation = 'shake 0.5s ease-in-out';
      }
    });

    // Add CSS for shake animation if not exists
    if (!document.getElementById('shake-animation')) {
      const style = document.createElement('style');
      style.id = 'shake-animation';
      style.textContent = `
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // Calculate time bonus
  calculateTimeBonus(timeRemaining, timeLimit) {
    const percentage = timeRemaining / timeLimit;
    return Math.floor(percentage * 100);
  }

  // Move to next question
  nextQuestion() {
    this.currentQuestionIndex++;
    
    if (this.currentQuestionIndex >= this.questions.length) {
      this.endGame();
    } else {
      this.showQuestion();
    }
  }

  // End game and show results
  endGame() {
    this.isGameActive = false;
    this.stopTimer();

    // Calculate final statistics
    const accuracy = (this.stats.correctAnswers / this.stats.totalQuestions) * 100;
    const avgTime = this.stats.totalTime / this.stats.totalQuestions;

    // Show results screen
    this.showResults(accuracy, avgTime);

    // Save high score
    this.saveHighScore();
    
    // Save achievements
    this.saveAchievements();
  }

  // Show results screen
  showResults(accuracy, avgTime) {
    document.getElementById('finalScore').textContent = this.score;
    document.getElementById('correctAnswers').textContent = 
      `${this.stats.correctAnswers}/${this.stats.totalQuestions}`;
    document.getElementById('bestStreak').textContent = this.bestStreak;
    document.getElementById('avgTime').textContent = avgTime.toFixed(1) + 's';
    document.getElementById('accuracy').textContent = Math.round(accuracy) + '%';

    // Show new achievements
    const newAchievements = this.checkNewAchievements();
    if (newAchievements.length > 0) {
      this.showNewAchievements(newAchievements);
    }

    // Switch to results screen
    switchScreen('resultsScreen');
  }

  // Check for achievements
  checkAchievements() {
    const achievements = [];

    // First correct answer
    if (this.streak === 1 && this.stats.correctAnswers === 1) {
      achievements.push({
        name: 'Primer Acierto',
        description: 'Respondiste tu primera pregunta correctamente',
        icon: '🎯',
        unlocked: true
      });
    }

    // Perfect game (100% accuracy)
    if (this.currentQuestionIndex === this.questions.length - 1 && 
        this.stats.correctAnswers === this.stats.totalQuestions) {
      achievements.push({
        name: 'Juego Perfecto',
        description: 'Respondiste todas las preguntas correctamente',
        icon: '💯',
        unlocked: true
      });
    }

    // Long streak
    if (this.streak >= 5) {
      achievements.push({
        name: 'Racha Larga',
        description: 'Consiguiste una racha de 5 respuestas correctas',
        icon: '🔥',
        unlocked: true
      });
    }

    // Speed demon (finish all questions in under 10s average)
    if (this.stats.totalQuestions > 0 && 
        (this.stats.totalTime / this.stats.totalQuestions) < 10) {
      achievements.push({
        name: 'Velocista',
        description: 'Respondiste rápidamente en promedio',
        icon: '⚡',
        unlocked: true
      });
    }

    return achievements;
  }

  // Check which achievements are newly unlocked
  checkNewAchievements() {
    const savedAchievements = this.getSavedAchievements();
    const currentAchievements = this.checkAchievements();
    
    return currentAchievements.filter(achievement => 
      !savedAchievements.some(saved => saved.name === achievement.name)
    );
  }

  // Show new achievements
  showNewAchievements(achievements) {
    const container = document.getElementById('newAchievements');
    const achievementsList = document.getElementById('achievementsList');
    
    achievementsList.innerHTML = '';
    achievements.forEach(achievement => {
      const achievementElement = document.createElement('div');
      achievementElement.className = 'achievement-item';
      achievementElement.innerHTML = `
        <div class="achievement-icon">${achievement.icon}</div>
        <div class="achievement-info">
          <div class="achievement-name">${achievement.name}</div>
          <div class="achievement-desc">${achievement.description}</div>
        </div>
      `;
      achievementsList.appendChild(achievementElement);
    });
    
    container.style.display = 'block';
  }

  // Update score display
  updateScoreDisplay() {
    document.getElementById('totalScore').textContent = this.score;
    document.getElementById('streakCount').textContent = this.streak;
    document.getElementById('gameScore').textContent = this.score;
  }

  // Show toast notification
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  // Save high score
  saveHighScore() {
    const scores = this.getSavedScores();
    const newScore = {
      category: this.currentCategory,
      score: this.score,
      correctAnswers: this.stats.correctAnswers,
      totalQuestions: this.stats.totalQuestions,
      accuracy: (this.stats.correctAnswers / this.stats.totalQuestions) * 100,
      timestamp: Date.now()
    };
    
    scores.push(newScore);
    
    // Keep only top 50 scores
    scores.sort((a, b) => b.score - a.score);
    const topScores = scores.slice(0, 50);
    
    localStorage.setItem('trivia-high-scores', JSON.stringify(topScores));
  }

  // Save achievements
  saveAchievements() {
    const achievements = this.checkAchievements();
    const savedAchievements = this.getSavedAchievements();
    
    achievements.forEach(achievement => {
      if (!savedAchievements.some(saved => saved.name === achievement.name)) {
        savedAchievements.push(achievement);
      }
    });
    
    localStorage.setItem('trivia-achievements', JSON.stringify(savedAchievements));
  }

  // Get saved scores
  getSavedScores() {
    const saved = localStorage.getItem('trivia-high-scores');
    return saved ? JSON.parse(saved) : [];
  }

  // Get saved achievements
  getSavedAchievements() {
    const saved = localStorage.getItem('trivia-achievements');
    return saved ? JSON.parse(saved) : [];
  }

  // Exit game
  exitGame() {
    this.isGameActive = false;
    this.stopTimer();
    switchScreen('homeScreen');
  }

  // Play again
  playAgain() {
    if (this.currentCategory) {
      this.startGame(this.currentCategory);
    }
  }
}

// Global game instance
let triviaGame = null;

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  triviaGame = new TriviaGame();
  
  // Setup event listeners
  document.getElementById('exitGame').addEventListener('click', () => {
    triviaGame.exitGame();
  });

  document.getElementById('playAgain').addEventListener('click', () => {
    triviaGame.playAgain();
  });

  document.getElementById('backToHome').addEventListener('click', () => {
    switchScreen('homeScreen');
  });
});