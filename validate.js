#!/usr/bin/env node

/**
 * Trivia Master Pro - Validation Script
 * Valida que todos los archivos y configuraciones estén correctos
 */

const fs = require('fs');
const path = require('path');

class TriviaValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.passed = [];
  }

  log(type, message) {
    const icon = type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅';
    console.log(`${icon} ${message}`);
  }

  error(message) {
    this.errors.push(message);
    this.log('error', message);
  }

  warning(message) {
    this.warnings.push(message);
    this.log('warning', message);
  }

  pass(message) {
    this.passed.push(message);
    this.log('pass', message);
  }

  // Validar archivos principales
  validateFiles() {
    this.log('pass', '=== VALIDANDO ARCHIVOS PRINCIPALES ===');
    
    const requiredFiles = [
      'index.html',
      'manifest.json',
      'sw.js',
      'offline.html',
      'styles/main.css',
      'styles/responsive.css',
      'js/data.js',
      'js/game.js',
      'js/ui.js',
      'js/app.js',
      'package.json',
      'README.md'
    ];

    requiredFiles.forEach(file => {
      if (fs.existsSync(file)) {
        this.pass(`Archivo encontrado: ${file}`);
      } else {
        this.error(`Archivo faltante: ${file}`);
      }
    });
  }

  // Validar manifest.json
  validateManifest() {
    this.log('pass', '=== VALIDANDO MANIFEST.JSON ===');
    
    try {
      const manifest = JSON.parse(fs.readFileSync('manifest.json', 'utf8'));
      
      // Validar campos obligatorios
      const requiredFields = ['name', 'short_name', 'start_url', 'display', 'icons'];
      requiredFields.forEach(field => {
        if (manifest[field]) {
          this.pass(`Campo presente: ${field}`);
        } else {
          this.error(`Campo faltante: ${field}`);
        }
      });

      // Validar iconos
      if (manifest.icons && Array.isArray(manifest.icons)) {
        manifest.icons.forEach(icon => {
          if (icon.src && icon.sizes && icon.type) {
            this.pass(`Icono válido: ${icon.src} (${icon.sizes})`);
          } else {
            this.error(`Icono inválido en manifest.json`);
          }
        });
      } else {
        this.error('No se encontraron iconos en manifest.json');
      }

      // Validar formato JSON
      this.pass('manifest.json tiene formato JSON válido');

    } catch (error) {
      this.error(`Error al leer manifest.json: ${error.message}`);
    }
  }

  // Validar estructura HTML
  validateHTML() {
    this.log('pass', '=== VALIDANDO INDEX.HTML ===');
    
    try {
      const html = fs.readFileSync('index.html', 'utf8');
      
      // Verificar elementos PWA
      if (html.includes('manifest.json')) {
        this.pass('Manifest link presente');
      } else {
        this.warning('Manifest link faltante');
      }

      if (html.includes('serviceWorker')) {
        this.pass('Service Worker registration presente');
      } else {
        this.error('Service Worker registration faltante');
      }

      // Verificar viewport
      if (html.includes('viewport')) {
        this.pass('Viewport meta tag presente');
      } else {
        this.error('Viewport meta tag faltante');
      }

      // Verificar theme-color
      if (html.includes('theme-color')) {
        this.pass('Theme color meta tag presente');
      } else {
        this.warning('Theme color meta tag faltante');
      }

    } catch (error) {
      this.error(`Error al leer index.html: ${error.message}`);
    }
  }

  // Validar datos de trivia
  validateTriviaData() {
    this.log('pass', '=== VALIDANDO DATOS DE TRIVIA ===');
    
    try {
      const dataContent = fs.readFileSync('js/data.js', 'utf8');
      
      // Verificar que TRIVIA_DATA esté definido
      if (dataContent.includes('const TRIVIA_DATA')) {
        this.pass('TRIVIA_DATA definido correctamente');
      } else {
        this.error('TRIVIA_DATA no encontrado');
      }

      // Verificar categorías
      const categories = ['general', 'sports', 'science', 'history', 'entertainment', 'geography'];
      categories.forEach(category => {
        if (dataContent.includes(`${category}:`)) {
          this.pass(`Categoría presente: ${category}`);
        } else {
          this.warning(`Categoría faltante: ${category}`);
        }
      });

    } catch (error) {
      this.error(`Error al leer data.js: ${error.message}`);
    }
  }

  // Validar CSS
  validateCSS() {
    this.log('pass', '=== VALIDANDO ESTILOS CSS ===');
    
    try {
      const mainCSS = fs.readFileSync('styles/main.css', 'utf8');
      const responsiveCSS = fs.readFileSync('styles/responsive.css', 'utf8');

      // Verificar variables CSS
      if (mainCSS.includes('--primary-500')) {
        this.pass('Variables CSS personalizadas presentes');
      } else {
        this.error('Variables CSS personalizadas faltantes');
      }

      // Verificar media queries
      if (responsiveCSS.includes('@media')) {
        this.pass('Media queries responsivas presentes');
      } else {
        this.warning('Media queries responsivas faltantes');
      }

    } catch (error) {
      this.error(`Error al leer archivos CSS: ${error.message}`);
    }
  }

  // Validar JavaScript
  validateJavaScript() {
    this.log('pass', '=== VALIDANDO JAVASCRIPT ===');
    
    const jsFiles = ['js/data.js', 'js/game.js', 'js/ui.js', 'js/app.js'];
    
    jsFiles.forEach(file => {
      try {
        const content = fs.readFileSync(file, 'utf8');
        
        // Verificar sintaxis básica
        const braceCount = (content.match(/{/g) || []).length - (content.match(/}/g) || []).length;
        if (braceCount === 0) {
          this.pass(`${file}: Sintaxis básica válida`);
        } else {
          this.error(`${file}: Posible error de sintaxis (braces no balanceados)`);
        }

        // Verificar que no tenga console.log en producción
        if (content.includes('console.log') && file !== 'js/app.js') {
          this.warning(`${file}: Contiene console.log (considerar remover en producción)`);
        }

      } catch (error) {
        this.error(`Error al leer ${file}: ${error.message}`);
      }
    });
  }

  // Validar PWA features
  validatePWA() {
    this.log('pass', '=== VALIDANDO PWA FEATURES ===');
    
    // Verificar service worker
    if (fs.existsSync('sw.js')) {
      this.pass('Service Worker file existe');
      
      try {
        const sw = fs.readFileSync('sw.js', 'utf8');
        
        if (sw.includes('install')) {
          this.pass('SW install event presente');
        }
        
        if (sw.includes('fetch')) {
          this.pass('SW fetch event presente');
        }
        
        if (sw.includes('activate')) {
          this.pass('SW activate event presente');
        }
        
      } catch (error) {
        this.error(`Error al leer sw.js: ${error.message}`);
      }
    } else {
      this.error('Service Worker file faltante');
    }

    // Verificar iconos
    const iconsDir = 'icons';
    if (fs.existsSync(iconsDir)) {
      const iconFiles = fs.readdirSync(iconsDir).filter(f => f.endsWith('.png') || f.endsWith('.svg'));
      if (iconFiles.length >= 5) {
        this.pass(`Iconos presentes: ${iconFiles.length} archivos`);
      } else {
        this.warning(`Pocos iconos: ${iconFiles.length} archivos`);
      }
    } else {
      this.error('Directorio de iconos faltante');
    }
  }

  // Validar tamaño de archivos
  validateFileSizes() {
    this.log('pass', '=== VALIDANDO TAMAÑOS DE ARCHIVO ===');
    
    const maxSizes = {
      'index.html': 100 * 1024, // 100KB
      'js/game.js': 200 * 1024, // 200KB
      'js/app.js': 100 * 1024,  // 100KB
      'styles/main.css': 150 * 1024 // 150KB
    };

    Object.entries(maxSizes).forEach(([file, maxSize]) => {
      try {
        const stats = fs.statSync(file);
        if (stats.size <= maxSize) {
          this.pass(`${file}: ${(stats.size / 1024).toFixed(1)}KB (≤ ${maxSize / 1024}KB)`);
        } else {
          this.warning(`${file}: ${(stats.size / 1024).toFixed(1)}KB (excede ${maxSize / 1024}KB)`);
        }
      } catch (error) {
        this.warning(`No se pudo obtener tamaño de ${file}`);
      }
    });
  }

  // Ejecutar todas las validaciones
  run() {
    console.log('🔍 Iniciando validación de Trivia Master Pro...\n');
    
    this.validateFiles();
    console.log();
    
    this.validateManifest();
    console.log();
    
    this.validateHTML();
    console.log();
    
    this.validateTriviaData();
    console.log();
    
    this.validateCSS();
    console.log();
    
    this.validateJavaScript();
    console.log();
    
    this.validatePWA();
    console.log();
    
    this.validateFileSizes();
    console.log();

    // Resumen final
    console.log('📊 RESUMEN DE VALIDACIÓN');
    console.log('========================');
    this.log('pass', `✅ Pruebas exitosas: ${this.passed.length}`);
    this.log('warning', `⚠️ Advertencias: ${this.warnings.length}`);
    this.log('error', `❌ Errores: ${this.errors.length}`);

    if (this.errors.length === 0) {
      console.log('\n🎉 ¡VALIDACIÓN EXITOSA! La aplicación está lista para deployment.');
      process.exit(0);
    } else {
      console.log('\n🚨 VALIDACIÓN FALLIDA. Por favor corrige los errores antes del deployment.');
      process.exit(1);
    }
  }
}

// Ejecutar validación
const validator = new TriviaValidator();
validator.run();