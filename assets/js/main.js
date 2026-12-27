/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

/*===== MENU SHOW ===== */
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu');
    });
}

/*===== MENU HIDDEN ===== */
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu');
    });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav-link');

const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu');

    navMenu.classList.remove('show-menu');
};

navLink.forEach((n) => n.addEventListener('click', linkAction));

/*==================== CHANGE BACKGROUND HEADER ====================*/
const scrollHeader = () =>{
    const header = document.getElementById('header');

    this.scrollY >= 20
     ? header.classList.add('scroll-header')
     : header.classList.remove('scroll-header');
};

window.addEventListener('scroll', scrollHeader);

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollY = window.pageYOffset;

    sections.forEach((current) =>{
        const sectionHeight = current.offsetHeight,
            sectionTop = current.offsetTop - 58,
            sectionId = current.getAttribute('id'),
            sectionClass = document.querySelector(
                '.nav-menu a[href*=' + sectionId + ']'
            );

        if(!sectionClass) return;

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            sectionClass.classList.add('active-link');
        } else {
            sectionClass.classList.remove('active-link');
        }
    });
};

window.addEventListener('scroll', scrollActive)

/*==================== SCROLL ABOUT ANIMATION ====================*/
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray('.text-gradient').forEach((span) =>{
    gsap.to(span, {
      backgroundSize: '100% 100%',
      ease: 'none',
      scrollTrigger: {
        trigger: span,
        start: 'top bottom',
        end: 'top center',
        scrub: true,
      },  
    });
});

/*==================== DARK LIGHT THEME ====================*/
window.addEventListener('DOMContentLoaded', () =>{
    const toggleBtn = document.getElementById('theme-toggle');

    function applyTheme(theme) {
        if(theme === 'light'){
            document.body.classList.add('light-theme');
            toggleBtn.classList.remove('ri-sun-line');
            toggleBtn.classList.add('ri-moon-line');
        } else {
            document.body.classList.remove('light-theme');
            toggleBtn.classList.add('ri-sun-line');
            toggleBtn.classList.remove('ri-moon-line');
        }

        localStorage.setItem('theme', theme);
    }

    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () =>{
        const isLight = document.body.classList.contains('light-theme');
        applyTheme(isLight ? 'dark' : 'light')
    });
});

/*==================== MIXITUP FILTER PORTFOLIO ====================*/
var mixer = mixitup('.work-container', {
    selectors: {
        target: '.mix',
    },
    animation: {
        duration: 300,
    },
});
/* Active work */
const linkWork = document.querySelectorAll('.work-item');

function activeWork() {
    linkWork.forEach((a) =>{
        a.classList.remove('active-work');
    });

    this.classList.add('active-work');
}

linkWork.forEach((a) => a.addEventListener('click', activeWork));

/*==================== EMAIL JS ====================*/
const contactForm = document.getElementById('contact-form'),
    contactName = document.getElementById('contact-name'),
    contactEmail = document.getElementById('contact-email'),
    contactMessage = document.getElementById('contact-message'),
    message = document.getElementById('message');

const sendEmail = (e) =>{
    e.preventDefault();

    if (
        contactName.value === '' ||
        contactEmail.value === '' ||
        contactMessage.value === ''
    ) {
        message.textContent = 'Write all the input fields';

        setTimeout(() =>{
            message.textContent = '';
        }, 3000);
    } else {
        emailjs
            .sendForm(
                'service_zsr6van',
                'template_kqsd75h',
                '#contact-form',
                'ghu7ddGCHju42kEEV'
            )
            .then(
                () => {
                    message.textContent = 'Message sent ✔️';

                    setTimeout(() =>{
                        message.textContent = '';
                        }, 5000)
                    },
                    (error) => {
                        alert('OOPs! SOMETHING WENT WRONG...', error);
                    }
            );

            contactName.value = '';
            contactEmail.value = '';
            contactMessage.value = '';
    }
};

contactForm.addEventListener('submit', sendEmail);

/*==================== SCROLL REVEAL ANIMATION ====================*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
});

sr.reveal(`.home-data`);
sr.reveal(`.home-img-wrapper`, { delay: 500 });
sr.reveal(`.home-social`, { delay: 600 });
sr.reveal(`.mix`, { interval: 100 });
sr.reveal(`.skills-developer, .resume-left, .contact-group`, { origin: 'left' });
sr.reveal(`.skills-designer, .resume-right, .contact-form`, { origin: 'right' });

/*===== SCROLL REVEAL CERTIFICATIONS =====*/
const srReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!srReducedMotion.matches) {
    sr.reveal(`.certifications .section-title, .certifications-subtitle`);
    sr.reveal(`.certifications-viewport`, { delay: 500 });
    sr.reveal(`.certifications-controls`, { delay: 600 });
}

/*==================== CERTIFICATIONS MARQUEE & MODAL ====================*/
(() => {
    const certifications = [
        {
            area: 'Programación y Desarrollo Web',
            title: 'Técnico Superior en Programación',
            institution: 'Teclab Instituto Técnico Superior',
            date: 'Finalizado en dic. 2022 (diploma 2024)',
            image: 'assets/img/tecnico-sup-en-programacion.png',
            alt: 'Diploma de Técnico Superior en Programación de Teclab Instituto Técnico Superior'
        },
        {
            area: 'Programación y Desarrollo Web',
            title: 'Algoritmos y estructuras de datos en JavaScript legado V8',
            institution: 'freeCodeCamp',
            date: 'Jun. 2024',
            image: 'assets/img/javascript.png',
            alt: 'Certificado de Algoritmos y estructuras de datos en JavaScript legado V8 de freeCodeCamp'
        },
        {
            area: 'Programación y Desarrollo Web',
            title: 'Diseño web adaptable legado V8',
            institution: 'freeCodeCamp',
            date: 'Dic. 2023',
            image: 'assets/img/diseño-web-responsivo.png',
            alt: 'Certificado de Diseño web adaptable legado V8 de freeCodeCamp'
        },
        {
            area: 'Hardware y Electrónica',
            title: 'Reparación de Notebooks',
            institution: 'C.E.T.I.A.',
            date: 'Oct. 2024',
            image: 'assets/img/reparacion-notebook.png',
            alt: 'Certificado de Reparación de Notebooks emitido por C.E.T.I.A.'
        },
        {
            area: 'Hardware y Electrónica',
            title: 'Introducción a la Electrónica',
            institution: 'EducaciónIT',
            date: 'Jul. 2024',
            image: 'assets/img/introduccion-a-la-electronica.png',
            alt: 'Certificado de Introducción a la Electrónica emitido por EducaciónIT'
        },
        {
            area: 'Hardware y Electrónica',
            title: 'Armado y Reparación de PC',
            institution: 'C.E.T.I.A.',
            date: 'Dic. 2023',
            image: 'assets/img/reparacion-pc.png',
            alt: 'Certificado de Armado y Reparación de PC emitido por C.E.T.I.A.'
        },
        {
            area: 'Energía Nuclear',
            title: 'Curso de Energía Nuclear',
            institution: 'UTN.BA — Centro de e-Learning',
            date: 'Nov. 2026',
            image: 'assets/img/energia-nuclear.jpg',
            alt: 'Certificado del Curso de Energía Nuclear de UTN.BA — Centro de e-Learning'
        },
        {
            area: 'Delitos Ambientales',
            title: 'Delitos Ambientales - Gral. Básico',
            institution: 'Policía Federal Argentina',
            date: 'May. 2019',
            image: 'assets/img/certificado-curso-gral-ambietales.jpg',
            alt: 'Certificado del curso Delitos Ambientales - Gral. Básico de la Policía Federal Argentina'
        }
    ];

    const section = document.getElementById('certifications');
    if (!section) return;

    const viewport = document.getElementById('certifications-viewport');
    const track = document.getElementById('certifications-track');
    const prevBtn = document.getElementById('cert-prev');
    const nextBtn = document.getElementById('cert-next');
    const toggleBtn = document.getElementById('cert-toggle');
    const toggleIcon = document.getElementById('cert-toggle-icon');
    const toggleLabel = document.getElementById('cert-toggle-label');

    const modal = document.getElementById('cert-modal');
    const dialog = modal.querySelector('.cert-modal-dialog');
    const modalImg = document.getElementById('cert-modal-img');
    const modalArea = document.getElementById('cert-modal-area');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalInstitution = document.getElementById('cert-modal-institution');
    const modalDate = document.getElementById('cert-modal-date');
    const modalCounter = document.getElementById('cert-modal-counter');
    const modalFull = document.getElementById('cert-modal-full');
    const modalClose = document.getElementById('cert-modal-close');
    const modalPrev = document.getElementById('cert-modal-prev');
    const modalNext = document.getElementById('cert-modal-next');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let groupWidth = 0;
    let cardStep = 0;
    let duration = 58;
    let manualX = 0;
    let manualMode = reducedMotion.matches;
    let paused = reducedMotion.matches;
    let modalIndex = 0;
    let modalOpen = false;
    let lastTrigger = null;
    let closeTimer = null;
    let savedBodyOverflow = '';
    let savedBodyPaddingRight = '';

    /*===== Generación de tarjetas y pista duplicada =====*/
    function createCard(item, index, isClone) {
        const card = document.createElement(isClone ? 'div' : 'button');
        card.className = 'cert-card';
        card.dataset.index = String(index);

        if (!isClone) {
            card.type = 'button';
            card.setAttribute('aria-label', `Ver certificado: ${item.title}, ${item.institution}`);
        }

        const badge = document.createElement('span');
        badge.className = 'cert-card-badge';
        badge.textContent = item.area;

        const media = document.createElement('div');
        media.className = 'cert-card-media';

        const img = document.createElement('img');
        img.className = 'cert-card-img';
        img.src = item.image;
        img.alt = item.alt;
        img.decoding = 'async';
        media.appendChild(img);

        const body = document.createElement('div');
        body.className = 'cert-card-body';

        const title = document.createElement('h3');
        title.className = 'cert-card-title';
        title.textContent = item.title;

        const institution = document.createElement('p');
        institution.className = 'cert-card-institution';
        institution.textContent = item.institution;

        const date = document.createElement('span');
        date.className = 'cert-card-date';
        date.textContent = item.date;

        body.append(title, institution, date);
        card.append(badge, media, body);
        return card;
    }

    const firstGroup = document.createElement('div');
    firstGroup.className = 'certifications-group';

    const secondGroup = document.createElement('div');
    secondGroup.className = 'certifications-group';
    secondGroup.setAttribute('aria-hidden', 'true');

    certifications.forEach((item, index) => {
        firstGroup.appendChild(createCard(item, index, false));
        secondGroup.appendChild(createCard(item, index, true));
    });

    track.append(firstGroup, secondGroup);

    /*===== Mediciones y estado del carrusel =====*/
    function getCurrentX() {
        const transform = getComputedStyle(track).transform;
        if (!transform || transform === 'none') return 0;
        try {
            return new DOMMatrix(transform).m41;
        } catch (error) {
            const match = transform.match(/matrix\(([^)]+)\)/);
            return match ? parseFloat(match[1].split(',')[4]) || 0 : 0;
        }
    }

    function normalizeX(x) {
        if (!groupWidth) return x;
        const minX = viewport.clientWidth - 2 * groupWidth + cardStep;
        let out = x;
        let guard = 0;
        while ((out > 0 || out < minX) && guard++ < 20) {
            out = out > 0 ? out - groupWidth : out + groupWidth;
        }
        return out;
    }

    function applyManualX(x, instant = false) {
        if (instant) {
            track.classList.add('is-no-transition');
            track.style.transform = `translate3d(${x}px, 0, 0)`;
            void track.offsetWidth;
            track.classList.remove('is-no-transition');
        } else {
            track.style.transform = `translate3d(${x}px, 0, 0)`;
        }
    }

    function measure() {
        const group = firstGroup;
        const firstCard = group.querySelector('.cert-card');
        if (!firstCard) return;

        const gap = parseFloat(getComputedStyle(group).columnGap) || 0;
        groupWidth = group.getBoundingClientRect().width;
        cardStep = firstCard.getBoundingClientRect().width + gap;
        duration = Math.max(30, Math.round(groupWidth / 50));
        track.style.setProperty('--cert-duration', `${duration}s`);

        if (manualMode) {
            manualX = normalizeX(manualX);
            applyManualX(manualX, true);
        } else {
            const phase = Math.min(1, Math.max(0, -getCurrentX() / groupWidth));
            track.style.animationDelay = `${-(phase * duration)}s`;
        }
    }

    function setPaused(isPaused) {
        paused = isPaused;
        section.classList.toggle('is-paused', isPaused);
        toggleBtn.setAttribute('aria-pressed', String(isPaused));
        toggleIcon.className = isPaused ? 'ri-play-line' : 'ri-pause-line';
        toggleLabel.textContent = isPaused ? 'Reanudar' : 'Pausar';
    }

    function enterManualMode() {
        if (manualMode) return;
        const currentX = getCurrentX();
        manualMode = true;
        section.classList.add('is-manual');
        track.style.animationDelay = '';
        manualX = normalizeX(currentX);
        applyManualX(manualX, true);
    }

    function resumeAuto() {
        if (!manualMode) {
            setPaused(false);
            return;
        }
        const currentX = getCurrentX();
        let phaseX = ((currentX % groupWidth) + groupWidth) % groupWidth;
        phaseX = phaseX === 0 ? 0 : phaseX - groupWidth;
        const phase = -phaseX / groupWidth;

        manualMode = false;
        section.classList.remove('is-manual');
        void track.offsetWidth;
        track.style.transform = '';
        track.style.animationDelay = `${-(phase * duration)}s`;
        manualX = phaseX;
        setPaused(false);
    }

    function step(direction) {
        enterManualMode();
        setPaused(true);
        const rawTarget = getCurrentX() - direction * cardStep;
        const target = normalizeX(rawTarget);
        applyManualX(target, Math.abs(target - rawTarget) > 0.5);
        manualX = target;
    }

    toggleBtn.addEventListener('click', () => {
        if (manualMode) {
            resumeAuto();
        } else {
            setPaused(!paused);
        }
    });

    prevBtn.addEventListener('click', () => step(-1));
    nextBtn.addEventListener('click', () => step(1));

    if (reducedMotion.matches) {
        section.classList.add('is-manual');
        setPaused(true);
    }

    reducedMotion.addEventListener?.('change', (event) => {
        if (event.matches && !manualMode) {
            enterManualMode();
            setPaused(true);
        }
    });

    /*===== Modal / Lightbox =====*/
    function renderModal(index) {
        modalIndex = (index + certifications.length) % certifications.length;
        const item = certifications[modalIndex];

        modalImg.src = item.image;
        modalImg.alt = item.alt;
        modalArea.textContent = item.area;
        modalTitle.textContent = item.title;
        modalInstitution.textContent = item.institution;
        modalDate.textContent = item.date;
        modalFull.href = item.image;
        modalCounter.textContent = `${modalIndex + 1} / ${certifications.length}`;
    }

    function openModal(index, trigger) {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }

        lastTrigger = trigger || document.activeElement;
        renderModal(index);

        savedBodyOverflow = document.body.style.overflow;
        savedBodyPaddingRight = document.body.style.paddingRight;
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        if (scrollbarWidth > 0) {
            document.body.style.paddingRight = `${scrollbarWidth}px`;
        }
        document.body.style.overflow = 'hidden';

        modal.hidden = false;
        modalOpen = true;
        requestAnimationFrame(() => modal.classList.add('is-open'));
        modalClose.focus({ preventScroll: true });
    }

    function closeModal() {
        if (!modalOpen) return;
        modalOpen = false;
        modal.classList.remove('is-open');
        document.body.style.overflow = savedBodyOverflow;
        document.body.style.paddingRight = savedBodyPaddingRight;

        closeTimer = setTimeout(() => {
            modal.hidden = true;
            closeTimer = null;
            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus({ preventScroll: true });
            }
            lastTrigger = null;
        }, 280);
    }

    track.addEventListener('click', (event) => {
        const card = event.target.closest('.cert-card');
        if (!card) return;
        openModal(Number(card.dataset.index), card);
    });

    modal.addEventListener('click', (event) => {
        if (event.target.hasAttribute('data-cert-close')) closeModal();
    });

    modalClose.addEventListener('click', closeModal);
    modalPrev.addEventListener('click', () => renderModal(modalIndex - 1));
    modalNext.addEventListener('click', () => renderModal(modalIndex + 1));

    document.addEventListener('keydown', (event) => {
        if (!modalOpen) return;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeModal();
            return;
        }

        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            renderModal(modalIndex - 1);
            return;
        }

        if (event.key === 'ArrowRight') {
            event.preventDefault();
            renderModal(modalIndex + 1);
            return;
        }

        if (event.key === 'Tab') {
            const focusables = Array.from(dialog.querySelectorAll('button, a[href]'))
                .filter((el) => !el.disabled && el.offsetParent !== null);
            if (!focusables.length) return;

            const first = focusables[0];
            const last = focusables[focusables.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(measure, 120);
    });

    measure();
})();