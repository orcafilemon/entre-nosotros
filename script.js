/**
 * Carrusel de Noticias - Entre Nosotros
 * JavaScript Vanilla ES6+ con mejores prácticas 2025
 * - Lazy loading de imágenes
 * - Soporte touch/swipe móvil
 * - Navegación por teclado
 * - Accesibilidad WCAG 2.1
 */

class Carousel {
    constructor(containerSelector) {
        // Elementos del DOM
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.track = this.container.querySelector('#carouselTrack');
        this.slides = Array.from(this.track.querySelectorAll('.carousel-item'));
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.indicators = Array.from(document.querySelectorAll('.indicator'));
        this.currentSlideDisplay = document.getElementById('currentSlide');
        this.totalSlidesDisplay = document.getElementById('totalSlides');

        // Estado
        this.currentIndex = 0;
        this.totalSlides = this.slides.length;
        this.isAnimating = false;

        // Touch/Swipe
        this.touchStartX = 0;
        this.touchEndX = 0;
        this.minSwipeDistance = 50;

        // Inicializar
        this.init();
    }

    init() {
        // Mostrar total de slides
        this.totalSlidesDisplay.textContent = this.totalSlides;

        // Lazy load primera imagen y adyacentes
        this.lazyLoadImages(this.currentIndex);

        // Event listeners
        this.bindEvents();

        // Navegación por teclado global
        this.enableKeyboardNavigation();
    }

    bindEvents() {
        // Botones de navegación
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // Indicadores
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
            indicator.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.goToSlide(index);
                }
            });
        });

        // Touch events para móvil
        this.track.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.track.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });

        // Prevenir arrastre de imágenes
        this.slides.forEach(slide => {
            const img = slide.querySelector('img');
            if (img) {
                img.addEventListener('dragstart', (e) => e.preventDefault());
            }
        });
    }

    /**
     * Navegación por teclado (Arrow keys)
     */
    enableKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                this.prevSlide();
            } else if (e.key === 'ArrowRight') {
                this.nextSlide();
            }
        });
    }

    /**
     * Ir al slide anterior
     */
    prevSlide() {
        if (this.isAnimating) return;

        this.currentIndex = (this.currentIndex - 1 + this.totalSlides) % this.totalSlides;
        this.updateSlide();
    }

    /**
     * Ir al slide siguiente
     */
    nextSlide() {
        if (this.isAnimating) return;

        this.currentIndex = (this.currentIndex + 1) % this.totalSlides;
        this.updateSlide();
    }

    /**
     * Ir a un slide específico
     */
    goToSlide(index) {
        if (this.isAnimating || index === this.currentIndex) return;

        this.currentIndex = index;
        this.updateSlide();
    }

    /**
     * Actualizar el slide actual
     */
    updateSlide() {
        this.isAnimating = true;

        // Usar requestAnimationFrame para optimizar la animación
        requestAnimationFrame(() => {
            // Actualizar clases active
            this.slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === this.currentIndex);
                slide.setAttribute('aria-hidden', index !== this.currentIndex);
            });

            // Calcular el desplazamiento
            const offset = -this.currentIndex * 100;
            this.track.style.transform = `translateX(${offset}%)`;

            // Actualizar indicadores
            this.indicators.forEach((indicator, index) => {
                indicator.classList.toggle('active', index === this.currentIndex);
            });

            // Actualizar contador
            this.currentSlideDisplay.textContent = this.currentIndex + 1;

            // Lazy load imágenes adyacentes
            this.lazyLoadImages(this.currentIndex);

            // Permitir siguiente animación después de completar
            setTimeout(() => {
                this.isAnimating = false;
            }, 300);
        });
    }

    /**
     * Lazy loading de imágenes
     * Carga la imagen actual y las adyacentes (±1)
     */
    lazyLoadImages(currentIndex) {
        const indicesToLoad = [
            currentIndex - 1,
            currentIndex,
            currentIndex + 1
        ];

        indicesToLoad.forEach(index => {
            // Manejar índices circulares
            const normalizedIndex = (index + this.totalSlides) % this.totalSlides;
            const slide = this.slides[normalizedIndex];

            if (slide) {
                const img = slide.querySelector('img[data-src]');
                if (img) {
                    // Cargar la imagen
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');

                    // Opcional: agregar evento de carga para feedback
                    img.addEventListener('load', () => {
                        slide.classList.add('loaded');
                    }, { once: true });
                }
            }
        });
    }

    /**
     * Touch start handler
     */
    handleTouchStart(e) {
        this.touchStartX = e.changedTouches[0].screenX;
    }

    /**
     * Touch end handler - detectar swipe
     */
    handleTouchEnd(e) {
        this.touchEndX = e.changedTouches[0].screenX;
        this.handleSwipe();
    }

    /**
     * Detectar dirección del swipe
     */
    handleSwipe() {
        const swipeDistance = this.touchEndX - this.touchStartX;

        // Swipe izquierda (siguiente)
        if (swipeDistance < -this.minSwipeDistance) {
            this.nextSlide();
        }
        // Swipe derecha (anterior)
        else if (swipeDistance > this.minSwipeDistance) {
            this.prevSlide();
        }
    }
}

/**
 * Manejador de Categorías
 */
class Categories {
    constructor() {
        this.categoryBtns = document.querySelectorAll('.category-btn');
        this.init();
    }

    init() {
        this.categoryBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategoryClick(e));
        });
    }

    handleCategoryClick(e) {
        const categoryName = e.currentTarget.querySelector('.category-name').textContent;

        // Aquí puedes agregar la lógica para filtrar/mostrar contenido
        console.log(`Categoría seleccionada: ${categoryName}`);

        // Ejemplo: mostrar alerta (puedes reemplazar con navegación real)
        this.showFeedback(categoryName);
    }

    showFeedback(categoryName) {
        // Crear feedback visual temporal
        const feedback = document.createElement('div');
        feedback.className = 'category-feedback';
        feedback.textContent = `Explorando: ${categoryName}`;
        feedback.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(255, 107, 157, 0.95);
            color: white;
            padding: 1.5rem 2rem;
            border-radius: 12px;
            font-size: 1.2rem;
            font-weight: 700;
            z-index: 9999;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
            animation: fadeInOut 2s ease-in-out;
        `;

        // Agregar animación
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInOut {
                0%, 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.8); }
                10%, 90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(feedback);

        // Remover después de 2 segundos
        setTimeout(() => {
            feedback.remove();
            style.remove();
        }, 2000);
    }
}

/**
 * Inicialización al cargar el DOM
 */
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar carrusel
    const carousel = new Carousel('.carousel-container');

    // Inicializar categorías
    const categories = new Categories();

    // Log de inicialización
    console.log('%c🔥 Entre Nosotros - Inicializado', 'color: #ff6b9d; font-size: 16px; font-weight: bold;');
    console.log('%c✓ Carrusel cargado con lazy loading', 'color: #10b981;');
    console.log('%c✓ Soporte touch/swipe habilitado', 'color: #10b981;');
    console.log('%c✓ Navegación por teclado activa (← →)', 'color: #10b981;');
    console.log('%c✓ Accesibilidad WCAG 2.1 implementada', 'color: #10b981;');
});

/**
 * Performance: Lazy loading de imágenes con IntersectionObserver
 * (Opcional: para imágenes fuera del carrusel)
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            }
        });
    }, {
        rootMargin: '50px' // Cargar 50px antes de que sea visible
    });

    // Observar todas las imágenes con data-src
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}
