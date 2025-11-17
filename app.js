/* ========================================
   TRIVIA MASTER PRO - MAIN APP
   Core application logic and PWA features
   ======================================== */

class TriviaMasterApp {
  constructor() {
    this.isOnline = navigator.onLine;
    this.currentVersion = '1.0.0';
    this.updateAvailable = false;
    
    this.init();
  }

  /**
   * Initialize the application
   */
  init() {
    this.setupEventListeners();
    this.checkNetworkStatus();
    this.setupPWA();
    this.loadAppData();
    this.setupErrorHandling();
    this.hideLoadingScreen();
  }

  /**
   * Setup global event listeners
   */
  setupEventListeners() {
    // Network status
    window.addEventListener('online', () => {
      this.handleNetworkChange(true);
    });

    window.addEventListener('offline', () => {
      this.handleNetworkChange(false);
    });

    // Visibility change
    document.addEventListener('visibilitychange', () => {
      this.handleVisibilityChange();
    });

    // Before unload
    window.addEventListener('beforeunload', (e) => {
      if (triviaGame && triviaGame.isGameActive) {
        e.preventDefault();
        e.returnValue = '¿Estás seguro de que quieres salir? Perderás tu progreso.';
        return e.returnValue;
      }
    });

    // Install prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.showInstallPrompt();
    });

    // App installed
    window.addEventListener('appinstalled', () => {
      this.hideInstallPrompt();
      this.showToast('¡App instalada exitosamente!', 'success');
    });

    // Service worker updates
    navigator.serviceWorker?.addEventListener('controllerchange', () => {
      this.showUpdateAvailable();
    });
  }

  /**
   * Handle network status changes
   */
  handleNetworkChange(isOnline) {
    this.isOnline = isOnline;
    
    if (isOnline) {
      this.showToast('Conexión restaurada', 'success');
      this.syncData();
    } else {
      this.showToast('Sin conexión. Trabajando offline.', 'warning');
      this.setupOfflineMode();
    }
  }

  /**
   * Handle visibility change
   */
  handleVisibilityChange() {
    if (document.hidden) {
      // App is hidden, pause game if active
      if (triviaGame && triviaGame.isGameActive) {
        triviaGame.pauseGame();
      }
    } else {
      // App is visible, resume game if paused
      if (triviaGame && triviaGame.isGameActive) {
        triviaGame.resumeGame();
      }
    }
  }

  /**
   * Setup PWA features
   */
  setupPWA() {
    // Add to home screen prompt handling
    if (this.deferredPrompt) {
      this.showInstallBanner();
    }

    // Update notification
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((registration) => {
        registration.addEventListener('updatefound', () => {
          this.handleServiceWorkerUpdate(registration);
        });
      });
    }

    // Push notifications (if supported)
    this.setupPushNotifications();
  }

  /**
   * Show install banner
   */
  showInstallBanner() {
    const banner = document.createElement('div');
    banner.id = 'installBanner';
    banner.className = 'install-banner';
    banner.innerHTML = `
      <div class="install-content">
        <div class="install-icon">📱</div>
        <div class="install-text">
          <div class="install-title">Instalar Trivia Master</div>
          <div class="install-desc">Obtén la experiencia completa</div>
        </div>
        <div class="install-actions">
          <button class="btn-install" id="btnInstall">Instalar</button>
          <button class="btn-dismiss" id="btnDismiss">×</button>
        </div>
      </div>
    `;

    // Add styles
    const styles = `
      .install-banner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: var(--primary-500);
        color: white;
        padding: var(--space-md);
        z-index: 1000;
        transform: translateY(-100%);
        transition: transform var(--transition-normal);
      }
      .install-banner.show {
        transform: translateY(0);
      }
      .install-content {
        display: flex;
        align-items: center;
        gap: var(--space-lg);
        max-width: 720px;
        margin: 0 auto;
      }
      .install-icon {
        font-size: 24px;
      }
      .install-text {
        flex: 1;
      }
      .install-title {
        font-weight: 600;
        font-size: 14px;
      }
      .install-desc {
        font-size: 12px;
        opacity: 0.8;
      }
      .install-actions {
        display: flex;
        gap: var(--space-sm);
      }
      .btn-install, .btn-dismiss {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        padding: var(--space-sm) var(--space-md);
        border-radius: var(--radius-sm);
        cursor: pointer;
        font-size: 14px;
        font-weight: 500;
      }
      .btn-install:hover {
        background: rgba(255, 255, 255, 0.3);
      }
      .btn-dismiss {
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }
    `;

    if (!document.getElementById('installStyles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'installStyles';
      styleSheet.textContent = styles;
      document.head.appendChild(styleSheet);
    }

    document.body.appendChild(banner);
    
    // Show banner
    setTimeout(() => banner.classList.add('show'), 1000);

    // Setup event listeners
    document.getElementById('btnInstall').addEventListener('click', () => {
      this.installApp();
    });

    document.getElementById('btnDismiss').addEventListener('click', () => {
      this.hideInstallBanner();
    });
  }

  /**
   * Install app
   */
  async installApp() {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      const { outcome } = await this.deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('App installed');
      }
      
      this.deferredPrompt = null;
      this.hideInstallBanner();
    }
  }

  /**
   * Hide install banner
   */
  hideInstallBanner() {
    const banner = document.getElementById('installBanner');
    if (banner) {
      banner.classList.remove('show');
      setTimeout(() => banner.remove(), 300);
    }
  }

  /**
   * Show install prompt
   */
  showInstallPrompt() {
    const installPrompt = document.createElement('div');
    installPrompt.id = 'installPrompt';
    installPrompt.className = 'install-prompt';
    installPrompt.innerHTML = `
      <div class="install-prompt-content">
        <div class="install-prompt-icon">📱</div>
        <div class="install-prompt-text">
          <div class="install-prompt-title">Instalar App</div>
          <div class="install-prompt-desc">Añadir Trivia Master a tu pantalla de inicio</div>
        </div>
        <button class="btn-install" id="btnInstallPrompt">Instalar</button>
      </div>
    `;

    const styles = `
      .install-prompt {
        position: fixed;
        bottom: var(--space-lg);
        left: var(--space-lg);
        right: var(--space-lg);
        background: var(--neutral-900);
        color: white;
        border-radius: var(--radius-lg);
        padding: var(--space-lg);
        box-shadow: var(--shadow-elevated);
        z-index: 1000;
        transform: translateY(100%);
        transition: transform var(--transition-normal);
      }
      .install-prompt.show {
        transform: translateY(0);
      }
      .install-prompt-content {
        display: flex;
        align-items: center;
        gap: var(--space-lg);
      }
      .install-prompt-icon {
        font-size: 24px;
      }
      .install-prompt-text {
        flex: 1;
      }
      .install-prompt-title {
        font-weight: 600;
        margin-bottom: var(--space-xs);
      }
      .install-prompt-desc {
        font-size: 12px;
        opacity: 0.8;
      }
      .btn-install {
        background: var(--primary-500);
        border: none;
        color: white;
        padding: var(--space-md) var(--space-lg);
        border-radius: var(--radius-md);
        cursor: pointer;
        font-weight: 600;
      }
    `;

    if (!document.getElementById('installPromptStyles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'installPromptStyles';
      styleSheet.textContent = styles;
      document.head.appendChild(styleSheet);
    }

    document.body.appendChild(installPrompt);
    setTimeout(() => installPrompt.classList.add('show'), 500);

    document.getElementById('btnInstallPrompt').addEventListener('click', () => {
      this.installApp();
      installPrompt.remove();
    });
  }

  /**
   * Setup push notifications
   */
  async setupPushNotifications() {
    if ('Notification' in window && 'serviceWorker' in navigator) {
      // Request notification permission
      const permission = await Notification.requestPermission();
      
      if (permission === 'granted') {
        console.log('Notification permission granted');
        // Could setup daily trivia notifications here
      }
    }
  }

  /**
   * Handle service worker update
   */
  handleServiceWorkerUpdate(registration) {
    const newWorker = registration.installing;
    
    newWorker.addEventListener('statechange', () => {
      if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
        this.updateAvailable = true;
        this.showUpdateNotification();
      }
    });
  }

  /**
   * Show update notification
   */
  showUpdateNotification() {
    const notification = document.createElement('div');
    notification.className = 'update-notification';
    notification.innerHTML = `
      <div class="update-content">
        <div class="update-icon">🔄</div>
        <div class="update-text">
          <div class="update-title">Actualización disponible</div>
          <div class="update-desc">Nueva versión lista para instalar</div>
        </div>
        <button class="btn-update" id="btnUpdate">Actualizar</button>
      </div>
    `;

    const styles = `
      .update-notification {
        position: fixed;
        bottom: var(--space-xl);
        left: var(--space-xl);
        right: var(--space-xl);
        background: var(--success);
        color: white;
        border-radius: var(--radius-lg);
        padding: var(--space-lg);
        box-shadow: var(--shadow-elevated);
        z-index: 1000;
      }
      .update-content {
        display: flex;
        align-items: center;
        gap: var(--space-lg);
      }
      .update-icon {
        font-size: 24px;
      }
      .update-text {
        flex: 1;
      }
      .update-title {
        font-weight: 600;
      }
      .update-desc {
        font-size: 12px;
        opacity: 0.9;
      }
      .btn-update {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        padding: var(--space-md) var(--space-lg);
        border-radius: var(--radius-md);
        cursor: pointer;
        font-weight: 600;
      }
    `;

    if (!document.getElementById('updateStyles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'updateStyles';
      styleSheet.textContent = styles;
      document.head.appendChild(styleSheet);
    }

    document.body.appendChild(notification);

    document.getElementById('btnUpdate').addEventListener('click', () => {
      this.updateApp();
    });
  }

  /**
   * Update app
   */
  updateApp() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then(registration => {
        registration.waiting?.postMessage({ type: 'SKIP_WAITING' });
        window.location.reload();
      });
    }
  }

  /**
   * Check network status
   */
  checkNetworkStatus() {
    if (!this.isOnline) {
      this.showOfflineIndicator();
    }
  }

  /**
   * Show offline indicator
   */
  showOfflineIndicator() {
    const indicator = document.createElement('div');
    indicator.id = 'offlineIndicator';
    indicator.className = 'offline-indicator';
    indicator.innerHTML = '📶 Sin conexión';
    
    const styles = `
      .offline-indicator {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: var(--warning);
        color: white;
        text-align: center;
        padding: var(--space-sm);
        font-size: 12px;
        font-weight: 600;
        z-index: 1000;
      }
    `;

    if (!document.getElementById('offlineStyles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'offlineStyles';
      styleSheet.textContent = styles;
      document.head.appendChild(styleSheet);
    }

    document.body.appendChild(indicator);
  }

  /**
   * Setup offline mode
   */
  setupOfflineMode() {
    // Cache important data for offline use
    this.cacheAppData();
  }

  /**
   * Cache app data
   */
  cacheAppData() {
    // Store categories and questions in localStorage for offline access
    const appData = {
      categories: CATEGORIES,
      version: this.currentVersion,
      cachedAt: Date.now()
    };
    
    localStorage.setItem('trivia-app-data', JSON.stringify(appData));
  }

  /**
   * Sync data when back online
   */
  syncData() {
    // Sync achievements, scores, etc.
    // This would typically involve sending data to a server
    
    const scores = JSON.parse(localStorage.getItem('trivia-high-scores') || '[]');
    if (scores.length > 0) {
      console.log('Scores synced:', scores.length);
    }
  }

  /**
   * Load app data
   */
  loadAppData() {
    // Load cached data
    const cachedData = localStorage.getItem('trivia-app-data');
    if (cachedData) {
      try {
        const appData = JSON.parse(cachedData);
        // Check if cache is recent (less than 24 hours)
        const cacheAge = Date.now() - appData.cachedAt;
        if (cacheAge < 24 * 60 * 60 * 1000) {
          console.log('Loaded cached app data');
        }
      } catch (error) {
        console.warn('Failed to load cached app data');
      }
    }
  }

  /**
   * Setup error handling
   */
  setupErrorHandling() {
    window.addEventListener('error', (e) => {
      this.handleError(e.error);
    });

    window.addEventListener('unhandledrejection', (e) => {
      this.handleError(e.reason);
    });
  }

  /**
   * Handle application errors
   */
  handleError(error) {
    console.error('Application error:', error);
    
    // Show user-friendly error message
    this.showToast('Algo salió mal. La aplicación se reiniciará.', 'error');
    
    // Reset app state if needed
    setTimeout(() => {
      window.location.reload();
    }, 3000);
  }

  /**
   * Hide loading screen
   */
  hideLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const app = document.getElementById('app');
    
    if (loadingScreen && app) {
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transform = 'scale(0.9)';
        
        setTimeout(() => {
          loadingScreen.style.display = 'none';
          app.style.display = 'block';
          app.style.opacity = '1';
        }, 300);
      }, 1500); // Minimum loading time for better UX
    }
  }

  /**
   * Show toast notification
   */
  showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.style.opacity = '1', 100);
    
    // Remove after delay
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.triviaApp = new TriviaMasterApp();
});

// Extend TriviaGame class with pause/resume functionality
if (typeof TriviaGame !== 'undefined') {
  TriviaGame.prototype.pauseGame = function() {
    if (this.questionTimer) {
      clearInterval(this.questionTimer);
      this.questionTimer = null;
    }
    this.showToast('Juego pausado', 'warning');
  };

  TriviaGame.prototype.resumeGame = function() {
    const question = this.questions[this.currentQuestionIndex];
    if (question && this.timeRemaining > 0) {
      this.startTimer(this.timeRemaining);
      this.showToast('Juego reanudado', 'success');
    }
  };
}