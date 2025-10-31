// Inicialización de partículas
function initParticles() {
    const container = document.getElementById('particles-container');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Tamaño y posición aleatorios
        const size = Math.random() * 5 + 2;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animation = `floatParticle ${Math.random() * 20 + 10}s infinite linear`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        
        // Color aleatorio
        const colors = ['#8a2be2', '#00ffff', '#ff44cc', '#00ff88'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        
        container.appendChild(particle);
    }
}

// Navegación suave
document.addEventListener('DOMContentLoaded', function() {
    initParticles();
    
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover clase active de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            // Agregar clase active al enlace clickeado
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Efecto de resaltado para secciones activas
    const sections = document.querySelectorAll('.section-card');
    
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                section.style.transform = 'scale(1.02)';
                section.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.5)';
            } else {
                section.style.transform = 'scale(1)';
                section.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.3)';
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveSection);
    
    // Cambio de tema
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', toggleTheme);
});

// Funciones interactivas
function toggleContent(element) {
    const content = element.querySelector('.element-content');
    const chevron = element.querySelector('.fa-chevron-down');
    
    if (content.style.display === 'block') {
        content.style.display = 'none';
        chevron.style.transform = 'rotate(0deg)';
    } else {
        content.style.display = 'block';
        chevron.style.transform = 'rotate(180deg)';
    }
}

function flipCard(card) {
    card.classList.toggle('flipped');
}

function increaseRisk() {
    const progress = document.getElementById('risk-progress');
    let currentWidth = parseInt(progress.style.width) || 30;
    currentWidth = Math.min(currentWidth + 10, 100);
    progress.style.width = `${currentWidth}%`;
    
    // Efecto visual
    progress.style.background = `linear-gradient(90deg, var(--success), var(--warning), var(--danger))`;
    
    // Notificación
    showNotification('¡Cuidado! El riesgo aumentó', 'warning');
}

function decreaseRisk() {
    const progress = document.getElementById('risk-progress');
    let currentWidth = parseInt(progress.style.width) || 30;
    currentWidth = Math.max(currentWidth - 10, 0);
    progress.style.width = `${currentWidth}%`;
    
    // Efecto visual
    if (currentWidth < 30) {
        progress.style.background = `var(--success)`;
    } else if (currentWidth < 70) {
        progress.style.background = `linear-gradient(90deg, var(--success), var(--warning))`;
    }
    
    // Notificación
    showNotification('¡Bien hecho! Riesgo mitigado', 'success');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '10px';
    notification.style.color = 'white';
    notification.style.fontWeight = 'bold';
    notification.style.zIndex = '1000';
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100px)';
    notification.style.transition = 'all 0.3s ease';
    
    if (type === 'success') {
        notification.style.background = 'linear-gradient(45deg, var(--success), var(--secondary))';
    } else {
        notification.style.background = 'linear-gradient(45deg, var(--warning), var(--danger))';
    }
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Animación de salida
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Quiz interactivo mejorado
let currentQuestion = 0;
let score = 0;
let selectedOptionIndex = -1;
let answerChecked = false;

const questions = [
    {
        question: "¿Qué tipo de riesgo representa elegir una tecnología nueva sin experiencia previa?",
        options: [
            "Riesgo técnico",
            "Riesgo de gestión", 
            "Riesgo de comunicación"
        ],
        correct: 0,
        explanation: "✅ Correcto! Elegir tecnología inadecuada es un riesgo técnico clásico. La solución es investigar y hacer prototipos pequeños primero."
    },
    {
        question: "Tu proyecto sigue creciendo con nuevas funcionalidades sin ajustar plazos. ¿Qué riesgo estás enfrentando?",
        options: [
            "Scope Creep (cambio de alcance)",
            "Falta de comunicación",
            "Problemas técnicos"
        ],
        correct: 0,
        explanation: "✅ Exacto! Esto se llama 'Scope Creep' y es un riesgo de gestión. Debes definir alcance claro y gestionar cambios rigurosamente."
    },
    {
        question: "¿Cuál es la mejor estrategia para mitigar riesgos de integración entre componentes?",
        options: [
            "Integrar frecuentemente y hacer pruebas",
            "Documentar exhaustivamente",
            "Usar la tecnología más moderna"
        ],
        correct: 0,
        explanation: "✅ Perfecto! La integración continua con pruebas frecuentes es clave para detectar problemas temprano."
    },
    {
        question: "Un miembro del equipo no informa sobre un problema a tiempo. ¿Qué riesgo se materializó?",
        options: [
            "Riesgo de comunicación",
            "Riesgo técnico", 
            "Riesgo de recursos"
        ],
        correct: 0,
        explanation: "✅ Correcto! La falta de comunicación oportuna es un riesgo de comunicación. Se mitiga con canales claros y protocolos definidos."
    },
    {
        question: "¿Qué herramienta es esencial para gestionar riesgos técnicos en el código?",
        options: [
            "Sistema de control de versiones (Git)",
            "Planilla de Excel",
            "Presentaciones en PowerPoint"
        ],
        correct: 0,
        explanation: "✅ Excelente! Git y el control de versiones son fundamentales para manejar cambios y colaborar sin riesgos."
    }
];

function selectOption(optionElement, index) {
    if (answerChecked) return;
    
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('selected');
        opt.classList.remove('correct', 'incorrect');
    });
    
    optionElement.classList.add('selected');
    selectedOptionIndex = index;
    
    // Mostrar el botón de verificar
    document.querySelector('button[onclick="checkAnswer()"]').style.display = 'block';
}

function checkAnswer() {
    if (selectedOptionIndex === -1) {
        showNotification('¡Selecciona una opción antes de verificar!', 'warning');
        return;
    }
    
    answerChecked = true;
    const question = questions[currentQuestion];
    const options = document.querySelectorAll('.option');
    const feedback = document.getElementById('quiz-feedback');
    
    // Mostrar resultado
    if (selectedOptionIndex === question.correct) {
        score++;
        document.getElementById('score').textContent = score;
        feedback.textContent = question.explanation;
        feedback.className = 'quiz-feedback correct';
        options[selectedOptionIndex].classList.add('correct');
        
        // Efecto de confeti para respuestas correctas
        showNotification('¡Correcto! 🎉', 'success');
    } else {
        feedback.textContent = `❌ Incorrecto. ${question.explanation}`;
        feedback.className = 'quiz-feedback incorrect';
        options[selectedOptionIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
        
        showNotification('¡Ups! Revisa la explicación 👆', 'warning');
    }
    
    feedback.style.display = 'block';
    
    // Mostrar botón siguiente
    document.getElementById('next-btn').style.display = 'inline-block';
    document.querySelector('button[onclick="checkAnswer()"]').style.display = 'none';
    
    // Deshabilitar opciones
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
}

function nextQuestion() {
    answerChecked = false;
    selectedOptionIndex = -1;
    
    // Restaurar opciones
    const options = document.querySelectorAll('.option');
    options.forEach(opt => {
        opt.classList.remove('selected', 'correct', 'incorrect');
        opt.style.pointerEvents = 'auto';
    });
    
    // Ocultar feedback
    document.getElementById('quiz-feedback').style.display = 'none';
    
    // Ocultar botón siguiente y mostrar verificar
    document.getElementById('next-btn').style.display = 'none';
    document.querySelector('button[onclick="checkAnswer()"]').style.display = 'block';
    
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        updateQuiz();
    } else {
        showQuizResults();
    }
}

function updateQuiz() {
    const question = questions[currentQuestion];
    document.getElementById('question-text').textContent = question.question;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.onclick = () => selectOption(optionElement, index);
        optionElement.innerHTML = `<span class="option-text">${option}</span>`;
        optionsContainer.appendChild(optionElement);
    });
    
    // Actualizar progreso
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((step, index) => {
        if (index <= currentQuestion) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function showQuizResults() {
    const quizContent = document.querySelector('.quiz-content');
    const percentage = (score / questions.length) * 100;
    
    let message, emoji;
    if (percentage >= 80) {
        message = "¡Eres un Experto en Riesgos! 🎯";
        emoji = "🏆";
    } else if (percentage >= 60) {
        message = "¡Buen Trabajo! Casi eres un experto 💪";
        emoji = "⭐";
    } else {
        message = "¡Sigue Aprendiendo! La práctica hace al maestro 📚";
        emoji = "🚀";
    }
    
    quizContent.innerHTML = `
        <div class="quiz-results">
            <div class="result-emoji">${emoji}</div>
            <h3>${message}</h3>
            <div class="result-score">Obtuviste ${score} de ${questions.length} puntos</div>
            <div class="result-percentage">${percentage}% de respuestas correctas</div>
            <div class="result-message">
                <p>${percentage >= 80 ? 
                    '¡Dominas los conceptos clave! Estás listo para enfrentar cualquier riesgo en tus proyectos.' : 
                    'Revisa los conceptos y estarás preparado para identificar y mitigar riesgos como un profesional.'
                }</p>
            </div>
            <button class="btn btn-primary" onclick="resetQuiz()">Intentar Nuevamente</button>
        </div>
    `;
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOptionIndex = -1;
    answerChecked = false;
    
    document.getElementById('score').textContent = '0';
    updateQuiz();
    
    // Restaurar botones
    document.querySelector('button[onclick="checkAnswer()"]').style.display = 'block';
    document.getElementById('next-btn').style.display = 'none';
}

// Inicializar quiz cuando la página cargue
document.addEventListener('DOMContentLoaded', function() {
    // ... código existente ...
    updateQuiz(); // Inicializar la primera pregunta
});

// Misión final
function startMission() {
    const missionSteps = [
        "🔄 Reúne a tu equipo",
        "📝 Identifica posibles riesgos", 
        "🎯 Prioriza los más críticos",
        "💡 Define planes de mitigación",
        "🚀 ¡A implementar!"
    ];
    
    let currentStep = 0;
    
    function showNextStep() {
        if (currentStep < missionSteps.length) {
            showNotification(missionSteps[currentStep], 'success');
            currentStep++;
            setTimeout(showNextStep, 2000);
        } else {
            showNotification('¡Misión completada! Estás listo para dominar cualquier proyecto 💪', 'success');
        }
    }
    
    showNextStep();
}

// Cambio de tema (modo claro/oscuro)
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    const icon = themeToggle.querySelector('i');
    
    if (body.classList.contains('light-theme')) {
        // Cambiar a modo oscuro
        body.classList.remove('light-theme');
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        showNotification('Modo oscuro activado 🌙', 'success');
    } else {
        // Cambiar a modo claro
        body.classList.add('light-theme');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        showNotification('Modo claro activado ☀️', 'success');
    }
}

// Efectos de escritura para títulos
function typeWriterEffect() {
    const titles = document.querySelectorAll('h2');
    
    titles.forEach(title => {
        const originalText = title.textContent;
        title.textContent = '';
        
        let i = 0;
        function type() {
            if (i < originalText.length) {
                title.textContent += originalText.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        }
        
        // Iniciar efecto cuando el elemento sea visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    type();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(title);
    });
}

// Inicializar efectos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    typeWriterEffect();
    initParticles();
    
    // Mensaje de bienvenida en consola
    console.log(`%c¡Bienvenido a la Guía de Riesgos en Proyectos de Software! 🚀\n\n¿Listo para dominar los riesgos y convertirte en un héroe de los proyectos?`, 
                'background: linear-gradient(45deg, #8a2be2, #00ffff); color: white; padding: 10px; border-radius: 5px; font-size: 14px;');
});

// Contador de visitas
if (typeof(Storage) !== "undefined") {
    if (localStorage.visitCount) {
        localStorage.visitCount = Number(localStorage.visitCount) + 1;
    } else {
        localStorage.visitCount = 1;
    }
    console.log(`Visitas a la página: ${localStorage.visitCount}`);
}