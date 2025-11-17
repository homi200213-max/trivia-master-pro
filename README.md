# 🧠 Trivia Master Pro

Una aplicación de trivia moderna y progresiva (PWA) que ofrece una experiencia de juego divertida y competitiva con múltiples categorías, sistema de puntuación, rankings y logros.

## ✨ Características

### 🎮 **Características del Juego**
- **6 Categorías**: Conocimiento General, Deportes, Ciencia, Historia, Entretenimiento y Geografía
- **60+ Preguntas**: Más de 10 preguntas por categoría con diferentes niveles de dificultad
- **Sistema de Puntuación**: Basado en dificultad, tiempo y racha de aciertos
- **Cronómetro**: Tiempo limitado para cada pregunta con indicadores visuales
- **Estadísticas Detalladas**: Precisión, tiempo promedio, mejor racha

### 🏆 **Sistema de Logros**
- **Primer Acierto**: Primera respuesta correcta
- **Juego Perfecto**: 100% de precisión
- **Racha Larga**: 5 respuestas correctas consecutivas
- **Velocista**: Respuesta rápida promedio

### 📊 **Rankings y Competencia**
- **Rankings por Período**: Diario, Semanal, Mensual y General
- **Seguimiento de Puntuaciones**: Historial completo de partidas
- **Comparación de Precisión**: Estadísticas de rendimiento

### 📱 **Progressive Web App (PWA)**
- **Instalable**: Funciona como app nativa en dispositivos móviles
- **Offline**: Juega sin conexión a internet
- **Actualizaciones Automáticas**: Service Worker con caché inteligente
- **Notificaciones**: Soporte para push notifications
- **Responsive**: Optimizado para móvil y desktop

### 🎨 **Diseño Moderno**
- **Interfaz Moderna**: Diseño limpio y atractivo inspirado en Duolingo
- **Animaciones Fluidas**: Transiciones y efectos visuales
- **Tema Claro/Oscuro**: Adaptación automática a preferencias del sistema
- **Accesibilidad**: Cumple estándares WCAG AA

## 🚀 Instalación y Uso

### 📱 **Instalar como PWA**

1. **En Dispositivos Móviles:**
   - Abre la aplicación en tu navegador (Chrome, Safari, Edge)
   - Toca el botón "Instalar" en la barra de dirección
   - Confirma la instalación
   - ¡La app aparecerá en tu pantalla de inicio!

2. **En Desktop:**
   - Abre la aplicación en Chrome
   - Busca el icono de instalación en la barra de direcciones
   - Haz clic en "Instalar"

### 🛠️ **Instalación Local**

```bash
# Clonar o descargar los archivos
# Servir con cualquier servidor web

# Con Python
python -m http.server 8000

# Con Node.js
npx serve .

# Con PHP
php -S localhost:8000
```

Luego abre `http://localhost:8000` en tu navegador.

## 📦 **Convertir a APK para Play Store**

### **Opción 1: PWABuilder (Recomendado)**

1. Ve a [pwabuilder.com](https://pwabuilder.com)
2. Pega la URL de tu aplicación
3. Haz clic en "Start"
4. Selecciona "Android" en las opciones
5. Descarga el APK generado
6. Firma el APK para distribución

### **Opción 2: Trusted Web Activity**

1. **Usar Bubblewrap:**
   ```bash
   npm install -g @bubblewrap/cli
   bubblewrap init --manifest https://tu-dominio.com/manifest.json
   bubblewrap build
   ```

### **Opción 3: Manual con Android Studio**

1. **Crear WebView Activity:**
   ```java
   public class MainActivity extends AppCompatActivity {
       private WebView webView;
       
       @Override
       protected void onCreate(Bundle savedInstanceState) {
           super.onCreate(savedInstanceState);
           setContentView(R.layout.activity_main);
           
           webView = findViewById(R.id.webview);
           WebSettings webSettings = webView.getSettings();
           webSettings.setJavaScriptEnabled(true);
           webSettings.setDomStorageEnabled(true);
           
           webView.loadUrl("https://tu-dominio.com");
       }
   }
   ```

2. **Configurar AndroidManifest.xml:**
   ```xml
   <uses-permission android:name="android.permission.INTERNET" />
   <application
       android:usesCleartextTraffic="true"
       android:theme="@style/AppTheme">
       <activity android:name=".MainActivity">
           <intent-filter>
               <action android:name="android.intent.action.MAIN" />
               <category android:name="android.intent.category.LAUNCHER" />
           </intent-filter>
       </activity>
   </application>
   ```

## 🎯 **Optimización para Play Store**

### **Assets Necesarios**
- **Icono de la App**: 512x512px (PNG)
- **Screenshots**: 3-5 capturas (mínimo 320px, máximo 3840px)
- **Descripción**: Descripción completa de la app
- **Categorías**: Games & Entertainment
- **Clasificación de Contenido**: Todos (5+)
- **Política de Privacidad**: URL con política de datos

### **Metadatos de la App**
```
Título: Trivia Master Pro - Juegos deTrivia
Descripción: La mejor app de trivia para desafiar tu conocimiento con múltiples categorías, sistema de puntuación, rankings y logros. Juega offline y compite con jugadores de todo el mundo.
Palabras clave: trivia, preguntas, quiz, conocimiento, juegos, entretenimiento, educación
```

### **Configuración de Gradle**
```gradle
android {
    compileSdkVersion 34
    buildToolsVersion "34.0.0"
    
    defaultConfig {
        applicationId "com.tuempresa.triviamaster"
        minSdkVersion 24
        targetSdkVersion 34
        versionCode 1
        versionName "1.0.0"
    }
    
    buildTypes {
        release {
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
}
```

## 🔧 **Personalización y Configuración**

### **Modificar Categorías**
Edita `/js/data.js` para agregar o modificar preguntas:
```javascript
const TRIVIA_DATA = {
  tu_categoria: [
    {
      question: "¿Tu pregunta aquí?",
      options: ["Opción A", "Opción B", "Opción C", "Opción D"],
      correct: 0,
      difficulty: "easy", // easy, medium, hard
      timeLimit: 15
    }
  ]
};
```

### **Cambiar Colores**
Edita las variables CSS en `/styles/main.css`:
```css
:root {
  --primary-500: #8A63FF; /* Color principal */
  --success: #28A745;     /* Verde para respuestas correctas */
  --error: #DC3545;       /* Rojo para respuestas incorrectas */
}
```

### **Configurar PWA**
Edita `/manifest.json`:
```json
{
  "name": "Tu Nombre de App",
  "short_name": "Tu App",
  "start_url": "/",
  "theme_color": "#tu-color",
  "background_color": "#tu-fondo"
}
```

## 📊 **Analytics y Métricas**

### **Eventos de Tracking**
- Inicio de partida por categoría
- Respuestas correctas/incorrectas
- Tiempo de respuesta
- Logros desbloqueados
- Páginas visitadas

### **Métricas Clave**
- DAU (Daily Active Users)
- Retention Rate (1, 7, 30 días)
- Session Duration
- Quiz Completion Rate
- Achievement Unlock Rate

## 🔒 **Seguridad y Privacidad**

### **Datos Almacenados Localmente**
- Puntuaciones y estadísticas
- Logros desbloqueados
- Configuraciones de usuario
- **No se recopilan datos personales**

### **Medidas de Seguridad**
- Validación de datos en cliente
- Sanitización de entradas
- HTTPS para todas las comunicaciones
- Service Worker para caché seguro

## 🐛 **Solución de Problemas**

### **Problemas Comunes**

1. **La app no se instala como PWA:**
   - Verifica que el archivo manifest.json sea válido
   - Asegúrate de que HTTPS esté habilitado
   - Confirma que service worker esté registrado

2. **Las preguntas no se cargan:**
   - Verifica la consola del navegador
   - Comprueba que el archivo data.js se esté cargando
   - Revisa la sintaxis de las preguntas

3. **Los scores no se guardan:**
   - Verifica que localStorage esté habilitado
   - Comprueba la configuración de privacidad del navegador

### **Debug Mode**
Agrega `?debug=true` a la URL para habilitar modo debug y ver logs detallados.

## 📈 **Roadmap y Mejoras Futuras**

### **Versión 1.1**
- [ ] Modo multijugador en tiempo real
- [ ] Temas personalizables
- [ ] Más categorías (Tecnología, Arte, etc.)
- [ ] Modo práctica sin límite de tiempo

### **Versión 1.2**
- [ ] Integración con redes sociales
- [ ] Sistema de monedas y tienda
- [ ] Avatar personalizable
- [ ] Eventos especiales temporales

### **Versión 2.0**
- [ ] IA para generar preguntas dinámicas
- [ ] Modo torneos y competencias
- [ ] Integración con dispositivos wearables
- [ ] Modo VR/AR experimental

## 🤝 **Contribuir**

### **Cómo Contribuir**
1. Fork el repositorio
2. Crea una rama para tu feature
3. Realiza cambios y pruebas
4. Envía un Pull Request

### **Estándares de Código**
- Usa HTML5 semántico
- CSS con metodología BEM
- JavaScript ES6+ con JSDoc
- Comenta código complejo
- Sigue las convenciones de nomenclatura

## 📄 **Licencia**

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 **Contacto y Soporte**

- **Email**: support@triviamaster.com
- **Website**: https://triviamaster.com
- **Issues**: GitHub Issues
- **Discord**: [Servidor de la Comunidad](https://discord.gg/triviamaster)

---

**¡Disfruta jugando Trivia Master Pro!** 🎉🧠🎯