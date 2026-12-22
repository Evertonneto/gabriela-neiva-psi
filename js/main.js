/**
 * GABRIELA NEIVA - PSICÓLOGA INFANTIL
 * Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });

    // --- Mobile Menu Toggle ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

    function setMenu(open) {
        mobileMenuOverlay.classList.toggle('active', open);
        document.body.classList.toggle('menu-open', open); // anima o ícone hambúrguer → X
        document.body.style.overflow = open ? 'hidden' : '';
        mobileMenuBtn.setAttribute('aria-expanded', String(open));
        mobileMenuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        mobileMenuOverlay.setAttribute('aria-hidden', String(!open));
    }

    const isMenuOpen = () => mobileMenuOverlay.classList.contains('active');

    mobileMenuBtn.addEventListener('click', () => setMenu(!isMenuOpen()));

    // Fecha ao clicar em um link do menu
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => setMenu(false));
    });

    // Fecha com a tecla Esc
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen()) {
            setMenu(false);
            mobileMenuBtn.focus();
        }
    });

    // Fecha se a tela for alargada para o tamanho desktop com o menu aberto
    window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => {
        if (e.matches) setMenu(false);
    });

    // --- Smooth Scrolling for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if(this.getAttribute('href') !== '#') {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Adjust offset for fixed header
                    // No mobile o header flutua (top: 12px), então usamos a borda de baixo dele
                    const headerHeight = header.getBoundingClientRect().bottom + 8;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // --- Intersection Observer for Scroll Animations ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Selecionar todos os elementos com as classes de animação
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-delay');
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
});
