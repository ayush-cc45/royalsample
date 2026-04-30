document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initBookingModal();
    initLazyIframe();
});

function initMobileMenu() {
    const btn = document.getElementById('mobileMenuToggle');
    if (!btn) return;
    
    const menu = document.createElement('div');
    menu.className = 'fixed inset-0 bg-surface z-40 translate-x-full transition-transform duration-500 md:hidden';
    menu.id = 'mobile-menu';
    
    const navLinks = document.querySelectorAll('.hidden.md\\:flex a');
    let linksHTML = '';
    navLinks.forEach(link => {
        linksHTML += `<a href="${link.getAttribute('href')}" class="block text-2xl font-medium text-on-surface py-4 border-b border-outline-variant/20">${link.textContent}</a>`;
    });
    
    menu.innerHTML = `<div class="flex flex-col h-full pt-20 px-6"><button id="close-menu" class="self-end text-4xl mb-4">&times;</button><div class="space-y-2 mt-4">${linksHTML}</div></div>`;
    document.body.appendChild(menu);
    
    btn.onclick = () => menu.classList.remove('translate-x-full');
    const closeBtn = document.getElementById('close-menu');
    if (closeBtn) {
        closeBtn.onclick = () => menu.classList.add('translate-x-full');
    }
    menu.querySelectorAll('a').forEach(link => link.onclick = () => menu.classList.add('translate-x-full'));
}

function initBookingModal() {
    const bookTableBtn = document.getElementById('bookTableBtn');
    const bookTableBtnMobile = document.getElementById('bookTableBtnMobile');
    const bookingModal = document.getElementById('bookingModal');
    const bookingOverlay = document.getElementById('bookingOverlay');
    const bookingContent = document.getElementById('bookingContent');
    const closeBooking = document.getElementById('closeBooking');
    const bookingForm = document.getElementById('bookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const successContent = document.getElementById('successContent');
    const closeSuccess = document.getElementById('closeSuccess');
    
    if (!bookingModal || !bookingContent) return;
    
    function openModal() {
        bookingModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        setTimeout(() => {
            bookingContent.classList.remove('scale-95', 'opacity-0');
            bookingContent.classList.add('scale-100', 'opacity-100');
        }, 10);
    }
    
    if (bookTableBtn) bookTableBtn.onclick = openModal;
    if (bookTableBtnMobile) bookTableBtnMobile.onclick = openModal;
    
    function closeModal() {
        bookingContent.classList.remove('scale-100', 'opacity-100');
        bookingContent.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            bookingModal.classList.add('hidden');
            document.body.style.overflow = '';
        }, 300);
    }
    
    if (closeBooking) closeBooking.onclick = closeModal;
    if (bookingOverlay) bookingOverlay.onclick = closeModal;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !bookingModal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    if (bookingForm) {
        bookingForm.onsubmit = (e) => {
            e.preventDefault();
            closeModal();
            setTimeout(() => {
                if (bookingSuccess) {
                    bookingSuccess.classList.remove('hidden');
                    document.body.style.overflow = 'hidden';
                    if (successContent) {
                        setTimeout(() => {
                            successContent.classList.remove('scale-95', 'opacity-0');
                            successContent.classList.add('scale-100', 'opacity-100');
                        }, 10);
                    }
                }
            }, 300);
        };
    }
    
    if (closeSuccess) {
        closeSuccess.onclick = () => {
            if (successContent) {
                successContent.classList.remove('scale-100', 'opacity-100');
                successContent.classList.add('scale-95', 'opacity-0');
            }
            setTimeout(() => {
                if (bookingSuccess) bookingSuccess.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        };
    }
}

function initLazyIframe() {
    const lazyIframe = document.querySelector('.lazy-iframe');
    if (lazyIframe) {
        const src = lazyIframe.getAttribute('data-src');
        if (src) {
            lazyIframe.removeAttribute('data-src');
            lazyIframe.setAttribute('src', src);
        }
    }
}