// script.js - Funcionalidad JavaScript para la landing page

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== ELEMENTOS DEL FORMULARIO =====
    const form = document.getElementById('contactForm');
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeInput = document.getElementById('mensaje');
    const submitBtn = form.querySelector('.submit-btn');
    const buttonText = submitBtn.querySelector('.button-text');
    const successMessage = document.getElementById('successMessage');

    // ===== PATRONES DE VALIDACIÓN =====
    const patterns = {
        nombre: /^[a-zA-ZÀ-ÿ\s]{2,50}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        mensaje: /^.{10,500}$/
    };

    // ===== MENSAJES DE ERROR PERSONALIZADOS =====
    const errorMessages = {
        nombre: 'El nombre debe tener entre 2 y 50 caracteres y solo letras',
        email: 'Por favor ingresa un email válido',
        mensaje: 'El mensaje debe tener entre 10 y 500 caracteres'
    };

    // ===== FUNCIÓN DE VALIDACIÓN DE CAMPOS =====
    function validateField(input, pattern, errorMsg) {
        const formGroup = input.closest('.form-group');
        const errorElement = formGroup.querySelector('.error-message');
        const value = input.value.trim();

        // Si el campo está vacío, remover estados
        if (value === '') {
            formGroup.classList.remove('success', 'error');
            return false;
        }

        // Validar con el patrón
        const isValid = pattern.test(value);

        if (isValid) {
            formGroup.classList.remove('error');
            formGroup.classList.add('success');
            return true;
        } else {
            formGroup.classList.remove('success');
            formGroup.classList.add('error');
            errorElement.textContent = errorMsg;
            return false;
        }
    }

    // ===== VALIDACIÓN EN TIEMPO REAL =====
    
    // Validación del campo nombre
    nombreInput.addEventListener('input', function() {
        validateField(this, patterns.nombre, errorMessages.nombre);
    });

    nombreInput.addEventListener('blur', function() {
        validateField(this, patterns.nombre, errorMessages.nombre);
    });

    // Validación del campo email
    emailInput.addEventListener('input', function() {
        validateField(this, patterns.email, errorMessages.email);
    });

    emailInput.addEventListener('blur', function() {
        validateField(this, patterns.email, errorMessages.email);
    });

    // Validación del campo mensaje
    mensajeInput.addEventListener('input', function() {
        validateField(this, patterns.mensaje, errorMessages.mensaje);
    });

    mensajeInput.addEventListener('blur', function() {
        validateField(this, patterns.mensaje, errorMessages.mensaje);
    });

    // ===== FUNCIÓN PARA MOSTRAR MENSAJE DE ÉXITO =====
    function showSuccessMessage() {
        successMessage.classList.add('show');
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }

    // ===== FUNCIÓN PARA RESETEAR EL FORMULARIO =====
    function resetForm() {
        form.reset();
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('success', 'error');
        });
    }

    // ===== SIMULACIÓN DE ENVÍO DE FORMULARIO =====
    function simulateFormSubmission() {
        return new Promise((resolve) => {
            // Simular tiempo de procesamiento (2 segundos)
            setTimeout(() => {
                resolve({ success: true });
            }, 2000);
        });
    }

    // ===== MANEJO DEL ENVÍO DEL FORMULARIO =====
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Validar todos los campos antes del envío
        const isNombreValid = validateField(nombreInput, patterns.nombre, errorMessages.nombre);
        const isEmailValid = validateField(emailInput, patterns.email, errorMessages.email);
        const isMensajeValid = validateField(mensajeInput, patterns.mensaje, errorMessages.mensaje);

        // Si algún campo no es válido, detener el envío
        if (!isNombreValid || !isEmailValid || !isMensajeValid) {
            // Enfocar el primer campo con error
            const firstError = form.querySelector('.form-group.error input, .form-group.error textarea');
            if (firstError) {
                firstError.focus();
            }
            return;
        }

        // Cambiar estado del botón a "enviando"
        submitBtn.classList.add('sending');
        submitBtn.disabled = true;
        buttonText.textContent = 'Enviando...';

        try {
            // Simular envío del formulario
            await simulateFormSubmission();
            
            // Mostrar mensaje de éxito y resetear formulario
            showSuccessMessage();
            resetForm();
            
            console.log('Formulario enviado exitosamente:', {
                nombre: nombreInput.value,
                email: emailInput.value,
                mensaje: mensajeInput.value
            });
            
        } catch (error) {
            console.error('Error al enviar el formulario:', error);
            alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente.');
        } finally {
            // Restaurar estado del botón
            submitBtn.classList.remove('sending');
            submitBtn.disabled = false;
            buttonText.textContent = 'Enviar Mensaje';
        }
    });

    // ===== NAVEGACIÓN SUAVE =====
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== EFECTO DE SCROLL EN EL HEADER =====
    let lastScrollTop = 0;
    const header = document.querySelector('header');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling hacia abajo - ocultar header
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling hacia arriba - mostrar header
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // ===== ANIMACIONES AL ENTRAR EN VIEWPORT =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos que se van a animar
    document.querySelectorAll('.service-card, .mv-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // ===== VALIDACIONES ADICIONALES =====
    
    // Prevenir envío si hay campos vacíos
    form.addEventListener('submit', function(e) {
        const nombre = nombreInput.value.trim();
        const email = emailInput.value.trim();
        const mensaje = mensajeInput.value.trim();

        if (!nombre || !email || !mensaje) {
            e.preventDefault();
            alert('Por favor completa todos los campos requeridos.');
            
            // Enfocar el primer campo vacío
            if (!nombre) nombreInput.focus();
            else if (!email) emailInput.focus();
            else if (!mensaje) mensajeInput.focus();
        }
    });

    // ===== FUNCIONES DE UTILIDAD =====
    
    // Función para validar email más estricta
    function validateEmailStrict(email) {
        const strictPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
        return strictPattern.test(email);
    }

    // Función para limpiar inputs de caracteres especiales
    function sanitizeInput(input) {
        return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
    }

    // ===== EVENTOS ADICIONALES =====
    
    // Mejorar experiencia de usuario en campos de formulario
    const formInputs = document.querySelectorAll('input, textarea');
    
    formInputs.forEach(input => {
        // Efecto de enfoque mejorado
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });

        // Sanitizar entrada en tiempo real
        input.addEventListener('input', function() {
            this.value = sanitizeInput(this.value);
        });
    });

    // ===== ACCESIBILIDAD =====
    
    // Manejo de navegación por teclado
    document.addEventListener('keydown', function(e) {
        // Escape para cerrar mensajes
        if (e.key === 'Escape') {
            if (successMessage.classList.contains('show')) {
                successMessage.classList.remove('show');
            }
        }
    });

    // ===== FUNCIONES DE DEBUGGING =====
    
    // Función para loggear eventos de validación
    function logValidationEvent(field, isValid) {
        console.log(`Validación ${field}: ${isValid ? 'VÁLIDO' : 'INVÁLIDO'}`);
    }

    // Agregar logging a las validaciones
    const originalValidateField = validateField;
    validateField = function(input, pattern, errorMsg) {
        const result = originalValidateField(input, pattern, errorMsg);
        logValidationEvent(input.name || input.id, result);
        return result;
    };

    // ===== INICIALIZACIÓN COMPLETA =====
    console.log('🚀 TechSolutions Landing Page cargada exitosamente!');
    console.log('📧 Formulario de contacto inicializado');
    console.log('🎨 Animaciones y efectos activados');
    console.log('📱 Navegación responsiva lista');

    // Mensaje de bienvenida para desarrolladores
    console.log('%c¡Hola Developer! 👋', 'color: #667eea; font-size: 16px; font-weight: bold;');
    console.log('%cEsta landing page fue desarrollada con:', 'color: #333; font-size: 12px;');
    console.log('%c• HTML5 Semántico', 'color: #e34c26; font-weight: bold;');
    console.log('%c• CSS3 con Grid y Flexbox', 'color: #1572b6; font-weight: bold;');
    console.log('%c• JavaScript Vanilla ES6+', 'color: #f7df1e; font-weight: bold;');
    console.log('%c• Diseño Responsivo', 'color: #28a745; font-weight: bold;');
    console.log('%c• Validación en Tiempo Real', 'color: #6f42c1; font-weight: bold;');

});