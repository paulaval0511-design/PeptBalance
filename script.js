// Navegación - Efecto de scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Menu Toggle para móvil
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animación del botón hamburguesa
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
});

// Cerrar menú al hacer clic en un enlace
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Activar enlace de navegación según sección visible
const sections = document.querySelectorAll('section[id]');

function activateNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateNavLink);

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Cerrar todos los items
        faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Abrir el item clickeado si no estaba activo
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Función para contactar por producto
function contactProduct(productName) {
    const message = encodeURIComponent(`Hola, estoy interesado en el producto: ${productName}`);
    const whatsappUrl = `https://wa.me/50687213467?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Formulario de contacto
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;
    
    // Crear mensaje para WhatsApp
    const whatsappMessage = `
*Nuevo mensaje de contacto*

*Nombre:* ${nombre}
*Email:* ${email}
*Teléfono:* ${telefono}

*Mensaje:*
${mensaje}
    `.trim();
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/50687213467?text=${encodedMessage}`;
    
    // Abrir WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Mostrar confirmación
    alert('Gracias por tu mensaje. Te redirigiremos a WhatsApp para completar tu consulta.');
    
    // Limpiar formulario
    contactForm.reset();
});

// Animaciones al hacer scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.product-card, .step, .feature-item, .faq-item');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// Smooth scroll para Safari
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Manejo de imagen del logo - si no carga, usar texto
const logoImg = document.getElementById('logo-img');
if (logoImg) {
    logoImg.addEventListener('error', function() {
        this.style.display = 'none';
    });
}

// Prevenir zoom en iOS en inputs
document.querySelectorAll('input, textarea').forEach(element => {
    element.addEventListener('focus', function() {
        if (window.innerWidth < 768) {
            this.style.fontSize = '16px';
        }
    });
});

// Analytics de clicks en productos (opcional)
document.querySelectorAll('.btn-product').forEach(btn => {
    btn.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('h3').textContent;
        console.log('Producto consultado:', productName);
        // Aquí puedes agregar código de analytics si lo necesitas
    });
});

// Mostrar/ocultar botón de WhatsApp flotante según scroll
const whatsappFloat = document.querySelector('.whatsapp-float');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 300) {
        whatsappFloat.style.opacity = '1';
        whatsappFloat.style.visibility = 'visible';
    } else {
        whatsappFloat.style.opacity = '0';
        whatsappFloat.style.visibility = 'hidden';
    }
    
    lastScroll = currentScroll;
});

// Inicializar estado del botón de WhatsApp
whatsappFloat.style.transition = 'opacity 0.3s ease, visibility 0.3s ease';
if (window.pageYOffset <= 300) {
    whatsappFloat.style.opacity = '0';
    whatsappFloat.style.visibility = 'hidden';
}

console.log('PeptBalance - Website cargado correctamente');
