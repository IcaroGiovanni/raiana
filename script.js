document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }

    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
            header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.08)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.72)';
            header.style.boxShadow = 'none';
        }
    });

    const fadeElements = document.querySelectorAll(
        '.servico-card, .depoimento-card, .step, .contato-item, .showcase-card, .faq-item, .processo-card, .identificacao-card, .conceito-card, .comecar-card'
    );
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        el.style.transitionDelay = `${index % 3 * 0.1}s`;
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -60px 0px'
    });

    fadeElements.forEach(el => observer.observe(el));

    const form = document.getElementById('form-contato');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;

            btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg> Enviado com sucesso!';
            btn.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';

            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                form.reset();
            }, 3000);
        });
    }

    const phoneInput = document.getElementById('telefone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');

            if (value.length <= 11) {
                if (value.length > 6) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
                } else if (value.length > 2) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else if (value.length > 0) {
                    value = `(${value}`;
                }
            }

            e.target.value = value;
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    const scoreNumber = document.querySelector('.score-number');
    if (scoreNumber) {
        const scoreObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseFloat(entry.target.dataset.target);
                    let current = 0;
                    const increment = target / 50;
                    const duration = 1500;
                    const stepTime = duration / (target / increment);

                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(counter);
                        }
                        entry.target.textContent = current.toFixed(1);
                    }, stepTime);

                    scoreObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        scoreObserver.observe(scoreNumber);
    }

    const showcaseCards = document.querySelectorAll('.showcase-card');
    showcaseCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    const magneticBtn = document.querySelector('.btn-magnetic');
    if (magneticBtn) {
        magneticBtn.addEventListener('mousemove', (e) => {
            const rect = magneticBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            magneticBtn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        magneticBtn.addEventListener('mouseleave', () => {
            magneticBtn.style.transform = 'translate(0, 0)';
        });
    }

    const orbs = document.querySelectorAll('.avaliacoes-orb');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        orbs.forEach((orb, index) => {
            const speed = 0.08 + (index * 0.04);
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    const serviceCards = document.querySelectorAll('.servico-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.servico-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(-5deg)';
                icon.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.servico-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
        });
    });

    const profilePhoto = document.querySelector('.profile-photo');
    if (profilePhoto) {
        profilePhoto.addEventListener('mousemove', (e) => {
            const rect = profilePhoto.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            profilePhoto.style.transform = `perspective(1000px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
        });

        profilePhoto.addEventListener('mouseleave', () => {
            profilePhoto.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
        });
    }

    const sobrePhoto = document.querySelector('.sobre-photo');
    if (sobrePhoto) {
        sobrePhoto.addEventListener('mousemove', (e) => {
            const rect = sobrePhoto.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            
            sobrePhoto.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
        });

        sobrePhoto.addEventListener('mouseleave', () => {
            sobrePhoto.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)';
        });
    }

    const contatoItems = document.querySelectorAll('.contato-item');
    contatoItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.contato-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(-5deg)';
            }
        });

        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.contato-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
        });
    });

    const stepNumbers = document.querySelectorAll('.step-number');
    stepNumbers.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.15)';
        });

        step.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-6px) scale(1.1)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    const features = document.querySelectorAll('.feature');
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });

        feature.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    const comecarCards = document.querySelectorAll('.comecar-card');
    comecarCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.comecar-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(-8deg)';
                icon.style.background = 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)';
                icon.style.color = 'var(--white)';
                icon.style.borderColor = 'transparent';
                icon.style.boxShadow = '0 16px 40px rgba(37, 211, 102, 0.3)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.comecar-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
                icon.style.background = 'linear-gradient(135deg, rgba(37, 211, 102, 0.1) 0%, rgba(18, 140, 126, 0.1) 100%)';
                icon.style.color = '#25d366';
                icon.style.borderColor = 'rgba(37, 211, 102, 0.2)';
                icon.style.boxShadow = 'none';
            }
        });
    });

    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
            });
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(226, 200, 207, 0.08)';
        });

        question.addEventListener('mouseleave', function() {
            this.style.background = 'none';
        });
    });
});
