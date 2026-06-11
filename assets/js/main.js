(function () {
    'use strict';
    const header = document.getElementById('main-header');
    let ticking = false;

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add('bg-brand-dark/80', 'backdrop-blur-md', 'border-b', 'border-brand-primary/30');
        } else {
            header.classList.remove('bg-brand-dark/80', 'backdrop-blur-md', 'border-b', 'border-brand-primary/30');
        }
        ticking = false;
    }

    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }, { passive: true });
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        function toggleMenu(forceClose) {
            const isOpen = forceClose ? true : !mobileMenu.classList.contains('hidden');

            if (isOpen) {
                mobileMenu.classList.add('hidden');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir Menu');
            } else {
                mobileMenu.classList.remove('hidden');
                menuToggle.setAttribute('aria-expanded', 'true');
                menuToggle.setAttribute('aria-label', 'Fechar Menu');
            }
        }

        menuToggle.addEventListener('click', function () {
            toggleMenu(false);
        });
        var navLinks = mobileMenu.querySelectorAll('a');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                toggleMenu(true);
            });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
                toggleMenu(true);
                menuToggle.focus();
            }
        });
    }
    var timestampField = document.getElementById('submission-time');
    if (timestampField) {
        timestampField.value = Date.now().toString();
    }
    var form = document.getElementById('contact-form');
    var submitBtn = document.getElementById('submit-btn');
    var feedbackDiv = document.getElementById('form-feedback');

    if (form && submitBtn && feedbackDiv) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = form.querySelector('#name');
            var email = form.querySelector('#email');
            var message = form.querySelector('#message');

            if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
                showFeedback('Preencha todos os campos obrigatórios.', 'error');
                return;
            }
            var originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
            hideFeedback();
            fetch(form.action, {
                method: 'POST',
                body: new FormData(form)
            })
                .then(function (response) {
                    return response.json();
                })
                .then(function (data) {
                    if (data.success) {
                        submitBtn.textContent = '✓ Mensagem Enviada!';
                        submitBtn.classList.remove('bg-brand-accent');
                        submitBtn.classList.add('bg-green-600');
                        showFeedback('Obrigado! Retornaremos em até 24 horas úteis.', 'success');
                        form.reset();
                        if (timestampField) {
                            timestampField.value = Date.now().toString();
                        }

                        setTimeout(function () {
                            submitBtn.textContent = originalText;
                            submitBtn.classList.remove('bg-green-600');
                            submitBtn.classList.add('bg-brand-accent');
                            submitBtn.disabled = false;
                            submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                            hideFeedback();
                        }, 4000);
                    } else {
                        throw new Error(data.message || 'Falha no envio');
                    }
                })
                .catch(function () {
                    submitBtn.textContent = '✗ Erro — tente novamente';
                    submitBtn.classList.remove('bg-brand-accent');
                    submitBtn.classList.add('bg-red-600');
                    showFeedback('Não foi possível enviar a mensagem. Tente novamente ou nos contate pelo WhatsApp.', 'error');

                    setTimeout(function () {
                        submitBtn.textContent = originalText;
                        submitBtn.classList.remove('bg-red-600');
                        submitBtn.classList.add('bg-brand-accent');
                        submitBtn.disabled = false;
                        submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
                    }, 4000);
                });
        });
    }

    function showFeedback(msg, type) {
        if (!feedbackDiv) return;
        feedbackDiv.textContent = msg;
        feedbackDiv.classList.remove('hidden', 'text-green-400', 'text-red-400', 'bg-green-900/30', 'bg-red-900/30');

        if (type === 'success') {
            feedbackDiv.classList.add('text-green-400', 'bg-green-900/30');
        } else {
            feedbackDiv.classList.add('text-red-400', 'bg-red-900/30');
        }
        feedbackDiv.classList.remove('hidden');
    }

    function hideFeedback() {
        if (!feedbackDiv) return;
        feedbackDiv.classList.add('hidden');
        feedbackDiv.textContent = '';
    }

})();
