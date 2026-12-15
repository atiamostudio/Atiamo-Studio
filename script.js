'use strict';

// =========================================================
// -1. DARK MODE TOGGLE & PERSISTENCE
// =========================================================
const THEME_STORAGE_KEY = 'atiamo-theme';
const themeToggleBtn = document.getElementById('theme-toggle');
const themeColorMeta = document.getElementById('theme-color-meta');
let themeTransitionTimer;

function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme, animate = false) {
    const isDark = theme === 'dark';

    if (animate) {
        document.documentElement.classList.add('theme-transitioning');
        clearTimeout(themeTransitionTimer);
        themeTransitionTimer = setTimeout(() => {
            document.documentElement.classList.remove('theme-transitioning');
        }, 380);
    }

    document.documentElement.setAttribute('data-theme', theme);

    if (themeColorMeta) {
        themeColorMeta.setAttribute('content', isDark ? '#09090b' : '#f4f4f5');
    }

    if (themeToggleBtn) {
        themeToggleBtn.setAttribute('aria-pressed', String(isDark));
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeToggleBtn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }

    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {}
}

// Sync toggle button ARIA state on initial load
applyTheme(getCurrentTheme(), false);

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
    });
}

// =========================================================
// 0. CACHED LAYOUT METRICS (Eliminates Per-Frame Reflows)
// =========================================================
const topBar = document.querySelector('.top-bar');
const bottomNav = document.querySelector('.bottom-nav');
const heroSection = document.getElementById('hero');
const sections = Array.from(document.querySelectorAll('main section[id]'));

const layout = {
    winWidth: window.innerWidth,
    winHeight: window.innerHeight,
    docHeight: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
    headerHeight: topBar ? topBar.offsetHeight : 72,
    heroWidth: heroSection ? heroSection.offsetWidth : window.innerWidth,
    heroHeight: heroSection ? heroSection.offsetHeight : window.innerHeight,
    sectionOffsets: []
};

function refreshLayoutCache() {
    layout.winWidth = window.innerWidth;
    layout.winHeight = window.innerHeight;
    layout.docHeight = Math.max(0, document.documentElement.scrollHeight - layout.winHeight);
    layout.headerHeight = topBar ? topBar.offsetHeight : 72;

    if (heroSection) {
        layout.heroWidth = heroSection.offsetWidth;
        layout.heroHeight = heroSection.offsetHeight;
    }

    layout.sectionOffsets = sections.map((section) => ({
        id: section.getAttribute('id'),
        top: section.offsetTop
    }));
}

// =========================================================
// 1. COPY EMAIL FUNCTIONALITY (With In-App Browser Fallback)
// =========================================================
const copyBtn = document.getElementById('copy-email-btn');
const emailText = document.getElementById('email-text');
let copyTimeout;

function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.opacity = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            resolve();
        } catch (err) {
            reject(err);
        } finally {
            document.body.removeChild(textArea);
        }
    });
}

if (copyBtn && emailText) {
    copyBtn.addEventListener('click', () => {
        const email = emailText.textContent.trim();
        copyToClipboard(email).then(() => {
            copyBtn.classList.add('copied');
            clearTimeout(copyTimeout);
            copyTimeout = setTimeout(() => {
                copyBtn.classList.remove('copied');
            }, 2000);
        });
    });
}

// =========================================================
// 2. CASE STUDY DROPDOWN / DROPUP ACCORDION
// =========================================================
document.querySelectorAll('.work-card').forEach((card) => {
    const toggleBtn = card.querySelector('.case-toggle-btn');
    const closeBtn = card.querySelector('.case-close-btn');
    const dropdown = card.querySelector('.case-dropdown');
    const toggleLabel = toggleBtn?.querySelector('.toggle-text');

    if (!toggleBtn || !dropdown) return;

    function setCaseState(isOpen) {
        card.classList.toggle('is-open', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        dropdown.setAttribute('aria-hidden', String(!isOpen));

        if (toggleLabel) {
            toggleLabel.textContent = isOpen ? 'Hide Case Study' : 'View Case Study';
        }

        // Refresh cached document/section heights after accordion animation settles
        clearTimeout(card._layoutSyncTimer);
        card._layoutSyncTimer = setTimeout(() => {
            refreshLayoutCache();
            scheduleScrollUpdate();
        }, 520);
    }

    toggleBtn.addEventListener('click', () => {
        const willOpen = !card.classList.contains('is-open');
        setCaseState(willOpen);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            setCaseState(false);

            const cardTop = card.getBoundingClientRect().top;
            const headerOffset = layout.headerHeight + 20;
            if (cardTop < headerOffset) {
                const destination = window.scrollY + cardTop - headerOffset;
                scrollToPosition(destination);
            }
        });
    }
});

// =========================================================
// 3. DYNAMIC LAYOUT MEASUREMENT & SLIDING NAV PILL
// =========================================================
let navPill = null;

if (bottomNav) {
    navPill = document.createElement('span');
    navPill.className = 'nav-sliding-pill';
    navPill.setAttribute('aria-hidden', 'true');
    bottomNav.prepend(navPill);
}

function positionNavPill(activeItem) {
    if (!navPill || !bottomNav || !activeItem) return;
    navPill.style.width = `${activeItem.offsetWidth}px`;
    navPill.style.height = `${activeItem.offsetHeight}px`;
    navPill.style.transform = `translate3d(${activeItem.offsetLeft}px, ${activeItem.offsetTop}px, 0)`;
    navPill.style.opacity = '1';
}

function syncLayoutMetrics() {
    refreshLayoutCache();
    if (topBar) {
        document.documentElement.style.setProperty('--header-h', `${layout.headerHeight}px`);
    }
    if (bottomNav) {
        document.documentElement.style.setProperty('--bottom-nav-h', `${bottomNav.offsetHeight}px`);
        const activeNav = bottomNav.querySelector('.nav-item.active');
        if (activeNav) positionNavPill(activeNav);
    }
}

if ('ResizeObserver' in window) {
    const layoutObserver = new ResizeObserver(syncLayoutMetrics);
    if (topBar) layoutObserver.observe(topBar);
    if (bottomNav) layoutObserver.observe(bottomNav);
    if (document.body) layoutObserver.observe(document.body);
}

window.addEventListener('resize', syncLayoutMetrics, { passive: true });
window.addEventListener('orientationchange', () => {
    setTimeout(syncLayoutMetrics, 120);
}, { passive: true });
window.addEventListener('load', syncLayoutMetrics, { passive: true });
syncLayoutMetrics();

// =========================================================
// 4. ON-DEMAND SMOOTH INERTIA SCROLLING (Zero Idle CPU)
// =========================================================
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

const SCROLL_SPEED = 0.85;
const SCROLL_SMOOTHNESS = 0.105;

let targetScroll = window.scrollY;
let currentScroll = window.scrollY;
let lastProgrammaticY = null;
let scrollRafId = null;

function shouldUseInertiaScroll() {
    return !reducedMotionQuery.matches && finePointerQuery.matches;
}

function startSmoothScrollLoop() {
    if (scrollRafId !== null) return;
    scrollRafId = requestAnimationFrame(stepSmoothScroll);
}

function stepSmoothScroll() {
    if (!shouldUseInertiaScroll()) {
        scrollRafId = null;
        return;
    }

    targetScroll = Math.max(0, Math.min(targetScroll, layout.docHeight));
    const diff = targetScroll - currentScroll;

    if (Math.abs(diff) > 0.35) {
        currentScroll += diff * SCROLL_SMOOTHNESS;
        lastProgrammaticY = Math.round(currentScroll);
        window.scrollTo(0, currentScroll);
        scrollRafId = requestAnimationFrame(stepSmoothScroll);
    } else {
        currentScroll = targetScroll;
        window.scrollTo(0, currentScroll);
        lastProgrammaticY = null;
        scrollRafId = null;
    }
}

function scrollToPosition(destination) {
    targetScroll = Math.max(0, Math.min(destination, layout.docHeight));
    if (shouldUseInertiaScroll()) {
        startSmoothScrollLoop();
    } else {
        window.scrollTo({
            top: targetScroll,
            behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
        });
    }
}

window.addEventListener('wheel', (e) => {
    if (!shouldUseInertiaScroll() || e.ctrlKey) return;
    e.preventDefault();

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 40;
    else if (e.deltaMode === 2) delta *= layout.winHeight;

    targetScroll += delta * SCROLL_SPEED;
    targetScroll = Math.max(0, Math.min(targetScroll, layout.docHeight));
    startSmoothScrollLoop();
}, { passive: false });

window.addEventListener('keydown', (e) => {
    if (!shouldUseInertiaScroll()) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;

    const step = 140;
    const pageStep = layout.winHeight * 0.85;
    let handled = true;

    switch (e.key) {
        case 'ArrowDown':
            targetScroll += step;
            break;
        case 'ArrowUp':
            targetScroll -= step;
            break;
        case 'PageDown':
        case ' ':
            targetScroll += e.shiftKey ? -pageStep : pageStep;
            break;
        case 'PageUp':
            targetScroll -= pageStep;
            break;
        case 'Home':
            targetScroll = 0;
            break;
        case 'End':
            targetScroll = layout.docHeight;
            break;
        default:
            handled = false;
    }

    if (handled) {
        e.preventDefault();
        targetScroll = Math.max(0, Math.min(targetScroll, layout.docHeight));
        startSmoothScrollLoop();
    }
});

// Anchor Navigation
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetSection = layout.sectionOffsets.find((s) => `#${s.id}` === targetId);
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
            e.preventDefault();
            const dynamicHeaderHeight = layout.headerHeight + 12;
            const headerOffset = targetId === '#hero' ? 0 : dynamicHeaderHeight;
            const sectionTop = targetSection ? targetSection.top : (targetEl.getBoundingClientRect().top + window.scrollY);
            scrollToPosition(sectionTop - headerOffset);
        }
    });
});

// =========================================================
// 5. HERO-ONLY DELAYED CURSOR SPOTLIGHT (Zero-Reflow RAF)
// =========================================================
const cursorGlow = document.getElementById('cursor-glow');

if (heroSection && cursorGlow) {
    let targetX = layout.heroWidth * 0.5;
    let targetY = layout.heroHeight * 0.45;
    let currentX = targetX;
    let currentY = targetY;
    let lastClientX = null;
    let lastClientY = null;
    let glowRafId = null;
    const ease = 0.095;

    function stepHeroGlow() {
        if (!finePointerQuery.matches) {
            glowRafId = null;
            return;
        }

        const dx = targetX - currentX;
        const dy = targetY - currentY;

        if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
            currentX += dx * ease;
            currentY += dy * ease;
            cursorGlow.style.setProperty('--x', `${currentX.toFixed(1)}px`);
            cursorGlow.style.setProperty('--y', `${currentY.toFixed(1)}px`);
            glowRafId = requestAnimationFrame(stepHeroGlow);
        } else {
            currentX = targetX;
            currentY = targetY;
            cursorGlow.style.setProperty('--x', `${currentX.toFixed(1)}px`);
            cursorGlow.style.setProperty('--y', `${currentY.toFixed(1)}px`);
            glowRafId = null;
        }
    }

    function updateHeroGlowPosition(clientX, clientY, scrollY = window.scrollY) {
        if (!finePointerQuery.matches) {
            cursorGlow.classList.remove('is-active');
            return;
        }

        // Compute hero-relative coordinates using cached hero height + scrollY (no reflow)
        const docY = clientY + scrollY;
        const isInsideHero = docY >= 0 && docY <= layout.heroHeight && clientX >= 0 && clientX <= layout.heroWidth;

        if (isInsideHero) {
            targetX = clientX;
            targetY = docY;
            cursorGlow.classList.add('is-active');
            if (glowRafId === null) {
                glowRafId = requestAnimationFrame(stepHeroGlow);
            }
        } else {
            cursorGlow.classList.remove('is-active');
        }
    }

    window.addEventListener('mousemove', (e) => {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        updateHeroGlowPosition(lastClientX, lastClientY);
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('is-active');
    });

    window._updateHeroGlowOnScroll = (scrollY) => {
        if (lastClientX !== null && lastClientY !== null) {
            updateHeroGlowPosition(lastClientX, lastClientY, scrollY);
        }
    };
}

// =========================================================
// 6. CARD SPOTLIGHT, SUBTLE 3D TILT & MAGNETIC BUTTONS (RAF)
// =========================================================
const interactiveRects = new WeakMap();

function invalidateRectsOnScroll() {
    // Clearing cached rects on scroll guarantees fresh bounds on next pointer move
    document.querySelectorAll('article, .btn-outline, .top-badge, .theme-toggle').forEach((el) => {
        interactiveRects.delete(el);
    });
}

function getCachedRect(el) {
    let rect = interactiveRects.get(el);
    if (!rect) {
        rect = el.getBoundingClientRect();
        interactiveRects.set(el, rect);
    }
    return rect;
}

document.querySelectorAll('article').forEach((card) => {
    const maxTilt = card.classList.contains('service-card') ? 1.1 : 1.7;
    let rafPending = false;
    let pointerX = 0;
    let pointerY = 0;

    card.addEventListener('mouseenter', () => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        interactiveRects.set(card, card.getBoundingClientRect());
    }, { passive: true });

    card.addEventListener('mousemove', (e) => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        pointerX = e.clientX;
        pointerY = e.clientY;

        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                const rect = getCachedRect(card);
                if (!rect.width || !rect.height) return;

                const x = pointerX - rect.left;
                const y = pointerY - rect.top;

                card.style.setProperty('--card-x', `${x.toFixed(1)}px`);
                card.style.setProperty('--card-y', `${y.toFixed(1)}px`);

                const normX = (x / rect.width) - 0.5;
                const normY = (y / rect.height) - 0.5;
                card.style.setProperty('--tilt-x', `${(-normY * maxTilt).toFixed(2)}deg`);
                card.style.setProperty('--tilt-y', `${(normX * maxTilt).toFixed(2)}deg`);
            });
        }
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
        rafPending = false;
        interactiveRects.delete(card);
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
    }, { passive: true });
});

// Subtle magnetic pull on primary buttons, status badge and theme toggle
document.querySelectorAll('.btn-outline, .top-badge, .theme-toggle').forEach((el) => {
    let rafPending = false;
    let pointerX = 0;
    let pointerY = 0;

    el.addEventListener('mouseenter', () => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        interactiveRects.set(el, el.getBoundingClientRect());
    }, { passive: true });

    el.addEventListener('mousemove', (e) => {
        if (!finePointerQuery.matches || reducedMotionQuery.matches) return;
        pointerX = e.clientX;
        pointerY = e.clientY;

        if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
                rafPending = false;
                const rect = getCachedRect(el);
                if (!rect.width || !rect.height) return;

                const relX = pointerX - (rect.left + rect.width * 0.5);
                const relY = pointerY - (rect.top + rect.height * 0.5);
                el.style.setProperty('--mag-x', `${(relX * 0.16).toFixed(1)}px`);
                el.style.setProperty('--mag-y', `${(relY * 0.22).toFixed(1)}px`);
            });
        }
    }, { passive: true });

    el.addEventListener('mouseleave', () => {
        rafPending = false;
        interactiveRects.delete(el);
        el.style.setProperty('--mag-x', '0px');
        el.style.setProperty('--mag-y', '0px');
    }, { passive: true });
});

// =========================================================
// 7. BIDIRECTIONAL SCROLL REVEAL
// =========================================================
const revealElements = document.querySelectorAll('.reveal');

document.querySelectorAll('.services-stack .reveal, .works-grid .reveal').forEach((card, index) => {
    const delay = `${index * 95}ms`;
    card.dataset.staggerDelay = delay;
    card.style.setProperty('--reveal-delay', delay);
});

document.querySelectorAll('.skills-list li').forEach((skill, index) => {
    const delay = `${index * 45}ms`;
    skill.dataset.staggerDelay = delay;
    skill.style.transitionDelay = delay;
});

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const el = entry.target;

        if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
            el.classList.add('is-visible');

            clearTimeout(el._hoverResetTimer);
            el._hoverResetTimer = setTimeout(() => {
                el.style.setProperty('--reveal-delay', '0ms');
                if (el.classList.contains('skills-list')) {
                    el.querySelectorAll('li').forEach((li) => {
                        li.style.transitionDelay = '0ms';
                    });
                }
            }, 720);
        } else if (!entry.isIntersecting) {
            clearTimeout(el._hoverResetTimer);
            el.classList.remove('is-visible');
            el.classList.toggle('from-top', entry.boundingClientRect.top < 0);

            el.style.setProperty('--reveal-delay', el.dataset.staggerDelay || '0ms');
            if (el.classList.contains('skills-list')) {
                el.querySelectorAll('li').forEach((li) => {
                    li.style.transitionDelay = li.dataset.staggerDelay || '0ms';
                });
            }
        }
    });
}, {
    threshold: [0, 0.08],
    rootMargin: '0px 0px -25px 0px'
});

revealElements.forEach((el) => revealObserver.observe(el));

// =========================================================
// 8. SCROLL PROGRESS, SCROLL SPY & HERO PARALLAX
// =========================================================
const progressBar = document.getElementById('scroll-progress');
const navItems = document.querySelectorAll('.bottom-nav .nav-item');
const heroContent = document.querySelector('.hero-content');

let isScrolling = false;
let lastActiveSectionId = null;
let lastTopBarScrolled = null;

function handleScroll() {
    isScrolling = false;
    const scrollY = window.scrollY;

    invalidateRectsOnScroll();

    if (typeof window._updateHeroGlowOnScroll === 'function') {
        window._updateHeroGlowOnScroll(scrollY);
    }

    const isTopScrolled = scrollY > 24;
    if (topBar && isTopScrolled !== lastTopBarScrolled) {
        lastTopBarScrolled = isTopScrolled;
        topBar.classList.toggle('is-scrolled', isTopScrolled);
    }

    if (lastProgrammaticY === null || Math.abs(scrollY - lastProgrammaticY) > 2) {
        targetScroll = scrollY;
        currentScroll = scrollY;
        lastProgrammaticY = null;
    }

    if (progressBar && layout.docHeight > 0) {
        const progress = Math.min(scrollY / layout.docHeight, 1);
        progressBar.style.transform = `scale3d(${progress.toFixed(4)}, 1, 1)`;
    }

    if (heroContent && !reducedMotionQuery.matches) {
        if (scrollY < layout.winHeight) {
            const parallaxFactor = layout.winWidth < 768 ? 0.12 : 0.22;
            const opacity = Math.max(1 - scrollY / (layout.winHeight * 0.75), 0);
            const translateY = scrollY * parallaxFactor;
            const scale = Math.max(1 - scrollY / (layout.winHeight * 6), 0.94);
            heroContent.style.opacity = opacity.toFixed(3);
            heroContent.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        } else if (heroContent.style.opacity !== '0') {
            heroContent.style.opacity = '0';
        }
    }

    let currentSectionId = 'hero';
    const triggerPoint = scrollY + layout.winHeight * 0.42;

    for (let i = 0; i < layout.sectionOffsets.length; i++) {
        if (triggerPoint >= layout.sectionOffsets[i].top) {
            currentSectionId = layout.sectionOffsets[i].id;
        }
    }

    if (layout.sectionOffsets.length > 0 && layout.winHeight + scrollY >= layout.docHeight + layout.winHeight - 20) {
        currentSectionId = layout.sectionOffsets[layout.sectionOffsets.length - 1].id;
    }

    if (currentSectionId !== lastActiveSectionId) {
        lastActiveSectionId = currentSectionId;
        navItems.forEach((item) => {
            const isActive = item.dataset.section === currentSectionId;
            item.classList.toggle('active', isActive);
            if (isActive) {
                item.setAttribute('aria-current', 'true');
                positionNavPill(item);
            } else {
                item.removeAttribute('aria-current');
            }
        });
    }
}

function scheduleScrollUpdate() {
    if (!isScrolling) {
        isScrolling = true;
        requestAnimationFrame(handleScroll);
    }
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', scheduleScrollUpdate, { passive: true });
handleScroll();
