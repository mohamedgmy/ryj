document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    let lastScrollTop = 0;

    // Create scroll indicator
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    document.body.appendChild(scrollIndicator);

    // Header hide/show and scroll indicator
    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Header visibility
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        // Scroll indicator
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollIndicator.style.width = scrolled + '%';

        // Parallax effect for hero section
        const hero = document.querySelector('.hero-section');
        if (hero) {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.5;
            hero.style.transform = `translateY(${parallax}px)`;
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('nav a, .hero-btn[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    // Intersection Observer for animations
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

    // Product data
    const products = [
        { name: 'كروت شخصية فاخرة', image: 'p1.jpeg' },
        { name: 'مناديل ورقية', image: 'p2.jpeg' },
        { name: 'فولدرات', image: 'p3.jpeg' },
        { name: 'اوراق رسمية', image: 'p4.jpeg' },
        { name: 'اكواب بلاستيك', image: 'p5.jpeg' },
        { name: 'اكواب ورقية', image: 'p6.jpeg' },
        { name: 'اكواب سيراميك', image: 'p7.jpeg' },
        { name: 'ستيكر بلوتر', image: 'p8.jpeg' },
        { name: 'ستيكر تغليف سيارات', image: 'p9.jpeg' },
        { name: 'اكياس بلاستيك', image: 'p10.jpeg' },
        { name: 'اكياس تغليف', image: 'p11.jpeg' },
        { name: 'اكياس كرتون', image: 'p12.jpeg' },
        { name: 'اكياس قماش', image: 'p13.jpeg' },
        { name: 'اكياس عبايات', image: 'p14.jpeg' },
        { name: 'رول اب ستاند', image: 'p15.jpeg' },
        { name: 'بوكس عباية', image: 'p16.jpeg' },
        { name: 'بوكس كرتون', image: 'p17.jpeg' },
        { name: 'زي موحد', image: 'p18.jpeg' },
        { name: 'بوب اب', image: 'p19.jpeg' },
        { name: 'بنر', image: 'p20.jpeg' },
        { name: 'بروفايل', image: 'p21.jpeg' },
        { name: 'شريط ID', image: 'p22.jpeg' },
        { name: 'اكياس قهوة', image: 'p23.jpeg' },
        { name: 'اختام اوتوماتيك', image: 'p24.jpeg' }
    ];

    const productsGrid = document.querySelector('.products-grid');
    const whatsappNumber = '966500000000';

    // Create products with animation
    products.forEach((product, index) => {
        const productItem = document.createElement('div');
        productItem.classList.add('product-item');
        productItem.style.opacity = '0';
        productItem.style.transform = 'translateY(50px)';
        productItem.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        productItem.style.transitionDelay = `${index * 0.1}s`;
        
        productItem.innerHTML = `
            <img src="img/${product.image}" alt="${product.name}" loading="lazy">
            <h3>${product.name}</h3>
            <a href="https://wa.me/${whatsappNumber}?text=أود الاستفسار عن منتج ${product.name}" target="_blank" class="btn whatsapp-btn-product">
                <i class="fab fa-whatsapp"></i> اطلب عبر واتساب
            </a>
        `;
        
        productsGrid.appendChild(productItem);
        observer.observe(productItem);
    });

    // Animate sections on scroll
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Animate features
    document.querySelectorAll('.feature').forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(30px)';
        feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        feature.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(feature);
    });

    // Animate service items
    document.querySelectorAll('.service-item').forEach((service, index) => {
        service.style.opacity = '0';
        service.style.transform = 'translateY(30px)';
        service.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        service.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(service);
    });

    // Loading animation for images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            this.alt = 'صورة غير متوفرة';
        });
    });

    // Add click effect to buttons
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Floating buttons enhanced animation
    const floatingButtons = document.querySelectorAll('.floating-btn');
    floatingButtons.forEach((btn, index) => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.2) rotate(10deg)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    });

    // Add typing effect to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        let i = 0;
        
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        setTimeout(typeWriter, 1000);
    }
});

