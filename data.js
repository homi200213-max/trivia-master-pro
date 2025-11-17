/* ========================================
   TRIVIA MASTER PRO - DATA
   Questions Database organized by Categories
   ======================================== */

const TRIVIA_DATA = {
  general: [
    {
      question: "¿Cuál es la capital de Francia?",
      options: ["París", "Londres", "Madrid", "Roma"],
      correct: 0,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuántos continentes hay en el mundo?",
      options: ["5", "6", "7", "8"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el océano más grande del mundo?",
      options: ["Atlántico", "Índico", "Ártico", "Pacífico"],
      correct: 3,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué año llegó el hombre a la Luna por primera vez?",
      options: ["1965", "1969", "1972", "1975"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuál es el río más largo del mundo?",
      options: ["Amazonas", "Nilo", "Yangtsé", "Misisipi"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Quién escribió 'Don Quijote de la Mancha'?",
      options: ["Lope de Vega", "Miguel de Cervantes", "Francisco de Quevedo", "Garcilaso de la Vega"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el metal más abundante en la corteza terrestre?",
      options: ["Hierro", "Aluminio", "Silicio", "Magnesio"],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿En qué país se encuentra Machu Picchu?",
      options: ["Bolivia", "Perú", "Ecuador", "Colombia"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuántos grados suman los ángulos internos de un triángulo?",
      options: ["90°", "180°", "270°", "360°"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el idioma más hablado del mundo por número de hablantes nativos?",
      options: ["Inglés", "Mandarín", "Español", "Hindi"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    }
  ],

  sports: [
    {
      question: "¿En qué deporte se usa una raqueta y una pelota pequeña amarilla?",
      options: ["Bádminton", "Ping Pong", "Tenis", "Squash"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuántos jugadores hay en un equipo de fútbol soccer?",
      options: ["9", "10", "11", "12"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué deporte se puede lograr un 'triple salto'?",
      options: ["Gimnasia", "Atletismo", "Natación", "Boxeo"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuántos anillos tiene el símbolo olímpico?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué deporte se puede lograr un 'home run'?",
      options: ["Fútbol americano", "Béisbol", "Críquet", "Softbol"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuál es la distancia de un maratón?",
      options: ["40.195 km", "41.195 km", "42.195 km", "43.195 km"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué deporte se usa el término 'ace'?",
      options: ["Tenis", "Voleibol", "Bádminton", "Ping Pong"],
      correct: 0,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuántos jugadores hay en un equipo de baloncesto?",
      options: ["4", "5", "6", "7"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Qué país ganó la Copa del Mundo FIFA 2018?",
      options: ["Alemania", "Brasil", "Francia", "Argentina"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué deporte se usa la palabra 'penalty'?",
      options: ["Tenis", "Fútbol", "Hockey", "Rugby"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    }
  ],

  science: [
    {
      question: "¿Cuál es el símbolo químico del agua?",
      options: ["HO", "H2O", "HO2", "H2O2"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuántos planetas hay en nuestro sistema solar?",
      options: ["7", "8", "9", "10"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Qué científico desarrolló la teoría de la relatividad?",
      options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Stephen Hawking"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el órgano más grande del cuerpo humano?",
      options: ["Hígado", "Pulmones", "Piel", "Cerebro"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué partícula subatómica se encuentran los protones?",
      options: ["Núcleo", "Orbital", "Nube electrónica", "Corteza"],
      correct: 0,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Cuál es la velocidad de la luz en el vacío?",
      options: ["300,000 km/s", "299,792 km/s", "301,000 km/s", "298,000 km/s"],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Qué gas necesitan las plantas para la fotosíntesis?",
      options: ["Oxígeno", "Nitrógeno", "Dióxido de carbono", "Helio"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuál es la unidad de medida de la fuerza en el Sistema Internacional?",
      options: ["Joule", "Watt", "Newton", "Pascal"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Qué científico descubrió la penicilina?",
      options: ["Louis Pasteur", "Alexander Fleming", "Robert Koch", "Paul Ehrlich"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuántos pares de cromosomas tiene un ser humano?",
      options: ["22", "23", "24", "25"],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    }
  ],

  history: [
    {
      question: "¿En qué año comenzó la Segunda Guerra Mundial?",
      options: ["1938", "1939", "1940", "1941"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Quién fue el primer presidente de Estados Unidos?",
      options: ["Thomas Jefferson", "George Washington", "John Adams", "Benjamin Franklin"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué año cayó el Imperio Romano de Occidente?",
      options: ["410 d.C.", "476 d.C.", "500 d.C.", "532 d.C."],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Quién fue Cleopatra VII?",
      options: ["Emperatriz de China", "Reina de Egipto", "Princesa de Persia", "Reina de Roma"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué año llegó Cristóbal Colón a América?",
      options: ["1490", "1491", "1492", "1493"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Quién fue Napoleón Bonaparte?",
      options: ["Rey de Francia", "Emperador de Francia", "Duque de Francia", "Príncipe de Francia"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué siglo vivió Leonardo da Vinci?",
      options: ["Siglo XIV", "Siglo XV", "Siglo XVI", "Siglo XVII"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Qué imperio construyó Machu Picchu?",
      options: ["Azteca", "Inca", "Maya", "Olmeca"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué continente se originó el homo sapiens?",
      options: ["Asia", "Europa", "África", "América"],
      correct: 2,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Qué civilización construyó las pirámides de Giza?",
      options: ["Babilonios", "Egipcios", "Griegos", "Romanos"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    }
  ],

  entertainment: [
    {
      question: "¿Quién dirigió la película 'Titanic'?",
      options: ["Steven Spielberg", "James Cameron", "Ridley Scott", "Christopher Nolan"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el nombre del mago principal de Harry Potter?",
      options: ["Hermione", "Ron", "Harry", "Dumbledore"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Qué actor interpreta a Iron Man en las películas de Marvel?",
      options: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el nombre de la ciudad donde vive Bart Simpson?",
      options: ["Springfield", "Shelbyville", "Ogdenville", "Capital City"],
      correct: 0,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Qué grupo musical escribió la canción 'Bohemian Rhapsody'?",
      options: ["The Beatles", "Queen", "Pink Floyd", "Led Zeppelin"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué año se fundó Pixar?",
      options: ["1985", "1986", "1987", "1988"],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Cuál es el nombre del estudio de animación de Disney?",
      options: ["Walt Disney Studios", "Pixar Animation", "DreamWorks Animation", "Illumination"],
      correct: 0,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Quién escribió la saga 'El Señor de los Anillos'?",
      options: ["J.K. Rowling", "J.R.R. Tolkien", "George R.R. Martin", "Philip Pullman"],
      correct: 1,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿En qué película aparece la canción 'My Heart Will Go On'?",
      options: ["Grease", "Titanic", "Ghost", "Dirty Dancing"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Cuál es el nombre del payaso villano de la serie 'Stranger Things'?",
      options: ["Pennywise", "Mr. Hyde", "Doctor Who", "The Clown"],
      correct: 0,
      difficulty: "hard",
      timeLimit: 25
    }
  ],

  geography: [
    {
      question: "¿Cuál es la capital de Australia?",
      options: ["Sídney", "Melbourne", "Canberra", "Perth"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el río más largo de Europa?",
      options: ["Reno", "Danubio", "Volga", "Loira"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué país se encuentra la Torre de Pisa?",
      options: ["Francia", "España", "Italia", "Grecia"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es el lago más profundo del mundo?",
      options: ["Caspio", "Baikal", "Titicaca", "Ontario"],
      correct: 1,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Qué país tiene más borders con otros países?",
      options: ["Brasil", "China", "Rusia", "Estados Unidos"],
      correct: 0,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Cuál es la montaña más alta de América del Norte?",
      options: ["Monte McKinley", "Monte Whitney", "Monte Elbert", "Monte Rainier"],
      correct: 0,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿En qué continente está Madagascar?",
      options: ["Asia", "Oceanía", "África", "Europa"],
      correct: 2,
      difficulty: "easy",
      timeLimit: 15
    },
    {
      question: "¿Cuál es la capital de Nueva Zelanda?",
      options: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
      correct: 1,
      difficulty: "medium",
      timeLimit: 20
    },
    {
      question: "¿Qué país está situado en dos continentes?",
      options: ["Egipto", "Turquía", "Rusia", "España"],
      correct: 2,
      difficulty: "hard",
      timeLimit: 25
    },
    {
      question: "¿Cuál es el desierto más grande del mundo?",
      options: ["Sahara", "Gobi", "Antártida", "Kalahari"],
      correct: 2,
      difficulty: "medium",
      timeLimit: 20
    }
  ]
};

const CATEGORIES = {
  general: {
    name: "Conocimiento General",
    icon: "🌟",
    color: "#FFD700",
    questionsCount: TRIVIA_DATA.general.length
  },
  sports: {
    name: "Deportes",
    icon: "⚽",
    color: "#28A745",
    questionsCount: TRIVIA_DATA.sports.length
  },
  science: {
    name: "Ciencia",
    icon: "🔬",
    color: "#007BFF",
    questionsCount: TRIVIA_DATA.science.length
  },
  history: {
    name: "Historia",
    icon: "📚",
    color: "#6F42C1",
    questionsCount: TRIVIA_DATA.history.length
  },
  entertainment: {
    name: "Entretenimiento",
    icon: "🎬",
    color: "#DC3545",
    questionsCount: TRIVIA_DATA.entertainment.length
  },
  geography: {
    name: "Geografía",
    icon: "🌍",
    color: "#20C997",
    questionsCount: TRIVIA_DATA.geography.length
  }
};

// Difficulty multipliers for scoring
const DIFFICULTY_MULTIPLIERS = {
  easy: 1,
  medium: 1.5,
  hard: 2
};

// Time bonuses based on remaining time
function calculateTimeBonus(timeRemaining, timeLimit) {
  const percentage = timeRemaining / timeLimit;
  return Math.floor(percentage * 100);
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TRIVIA_DATA, CATEGORIES, DIFFICULTY_MULTIPLIERS, calculateTimeBonus };
}