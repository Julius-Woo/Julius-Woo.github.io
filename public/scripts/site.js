/**
 * Progressive enhancement runtime for Jiaao Wu's academic homepage & blog.
 * Strict Trusted Types compliance: uses DOM APIs and textContent only (zero innerHTML/eval).
 */

const STORAGE_KEY = 'color-scheme';
const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

/* ---------------------------------------------------------------------------
 * 1. Two-state dark mode toggle (modern-web-guidance: dark-mode-toggle)
 * --------------------------------------------------------------------------- */
function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function getSystemScheme() {
  return darkQuery.matches ? 'dark' : 'light';
}

function applyScheme(stored) {
  if (colorSchemeMeta) {
    colorSchemeMeta.content = stored ?? 'light dark';
  }
}

function initThemeToggle() {
  const toggleBtn = document.querySelector('[data-theme-toggle]');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const current = getStoredScheme() ?? getSystemScheme();
    const target = current === 'dark' ? 'light' : 'dark';
    const system = getSystemScheme();

    let nextStored = null;
    if (target !== system) {
      nextStored = target;
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Storage blocked; still apply for current session.
      }
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors.
      }
    }
    applyScheme(nextStored);
  });

  // Sync overrides across open tabs without retroactively clearing on OS change.
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applyScheme(getStoredScheme());
    }
  });
}

/* ---------------------------------------------------------------------------
 * 2. Responsive single-tree navbar (modern-web-guidance: navbar)
 * --------------------------------------------------------------------------- */
function initResponsiveNavbar() {
  const header = document.querySelector('[data-site-header]');
  const inner = document.querySelector('[data-header-inner]');
  const menu = document.querySelector('[data-site-menu]');
  if (!header || !inner || !menu) return;

  let lastCollapsedWidth = 0;

  function syncLayout() {
    const wasWide = header.classList.contains('is-wide');
    const wasOpen = !wasWide && menu.matches(':popover-open');

    if (!wasWide && header.clientWidth <= lastCollapsedWidth && lastCollapsedWidth > 0) {
      return;
    }

    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    menu.removeAttribute('popover');

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove('is-wide');
      menu.setAttribute('popover', 'auto');
      lastCollapsedWidth = header.clientWidth;
      if (wasOpen && typeof menu.showPopover === 'function') {
        try {
          menu.showPopover();
        } catch {
          // Ignore if popover API is unsupported.
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove('is-measuring');
    });
  }

  // Close mobile popover menu after selecting an in-page anchor link.
  menu.addEventListener('click', (event) => {
    if (
      !header.classList.contains('is-wide') &&
      event.target instanceof Element &&
      event.target.closest('a') &&
      typeof menu.hidePopover === 'function'
    ) {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if already closed.
      }
    }
  });

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(syncLayout);
    ro.observe(header);
    ro.observe(menu);
  }
  syncLayout();
}

/* ---------------------------------------------------------------------------
 * 3. Figure Lightbox Modal (dialog + light-dismiss + animate-to-from-top-layer)
 * --------------------------------------------------------------------------- */
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayerDialog(dialog) {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((anim) => anim.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function initFigureLightbox() {
  const dialog = document.getElementById('figure-lightbox');
  if (!(dialog instanceof HTMLDialogElement)) return;

  const img = document.getElementById('lightbox-image');
  const titleEl = document.getElementById('lightbox-title');
  const captionEl = document.getElementById('lightbox-caption');

  document.addEventListener('click', (event) => {
    const trigger =
      event.target instanceof Element ? event.target.closest('[data-lightbox-trigger]') : null;
    if (!(trigger instanceof HTMLElement)) return;

    const src = trigger.dataset.lightboxSrc ?? '';
    const alt = trigger.dataset.lightboxAlt ?? '';
    const title = trigger.dataset.lightboxTitle ?? 'Figure preview';
    const caption = trigger.dataset.lightboxCaption ?? alt;

    if (img instanceof HTMLImageElement) {
      img.src = src;
      img.alt = alt;
    }
    if (titleEl) titleEl.textContent = title;
    if (captionEl) captionEl.textContent = caption;

    dialog.removeAttribute('data-closing');
    dialog.showModal();
  });

  // Fallback exit animation when native overlay + discrete display transition is unavailable.
  dialog.addEventListener('cancel', (event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      closeTopLayerDialog(dialog);
    }
  });

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g. Safari).
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        closeTopLayerDialog(dialog);
      }
      pressedOutside = false;
    });
  }
}

/* ---------------------------------------------------------------------------
 * 4. Accessible Copy Buttons (copy-button guide: Invoker Commands + fallback)
 * --------------------------------------------------------------------------- */
const copyTimers = new WeakMap();
let lastAnnouncement = '';

function legacyCopy(text) {
  const previousFocus = document.activeElement;
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus({ preventScroll: true });
    }
  }
}

function reportCopy(button, ok) {
  const tip = button.nextElementSibling;
  if (!(tip instanceof HTMLElement)) return;

  clearTimeout(copyTimers.get(button));
  button.removeAttribute('data-copied');
  button.removeAttribute('data-failed');

  let message = ok ? 'Copied' : 'Copy failed';
  // VoiceOver skips repeated identical announcements in a live region.
  if (message === lastAnnouncement) message += '\u00A0';
  lastAnnouncement = message;

  tip.textContent = '';
  void button.offsetWidth;
  button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
  requestAnimationFrame(() => {
    tip.textContent = message;
  });

  copyTimers.set(
    button,
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000),
  );
}

async function runCopy(button, target) {
  const explicitValue = button.dataset.copyValue;
  let text = '';
  if (explicitValue) {
    text = explicitValue;
  } else if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
    text = target.value;
  } else if (target instanceof HTMLElement) {
    text = target.innerText.trim();
  }
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    reportCopy(button, true);
  } catch {
    reportCopy(button, legacyCopy(text));
  }
}

function initCopyButtons() {
  if ('CommandEvent' in window) {
    document.addEventListener(
      'command',
      (event) => {
        if (event.command === '--copy' && event.source instanceof HTMLButtonElement) {
          runCopy(event.source, event.target);
        }
      },
      true,
    );
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button =
        event.target instanceof Element ? event.target.closest('button[command="--copy"]') : null;
      if (!(button instanceof HTMLButtonElement)) return;
      const targetId = button.getAttribute('commandfor');
      const target = targetId ? document.getElementById(targetId) : null;
      if (target || button.dataset.copyValue) {
        runCopy(button, target);
      }
    });
  }
}

/* ---------------------------------------------------------------------------
 * 5. Enhance Markdown code blocks in blog prose with keyboard region + Copy UI
 * --------------------------------------------------------------------------- */
function createSvgIcon(paths, className) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', className);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  for (const spec of paths) {
    const node = document.createElementNS(ns, spec.tag);
    for (const [k, v] of Object.entries(spec.attrs)) {
      node.setAttribute(k, v);
    }
    svg.appendChild(node);
  }
  return svg;
}

function initProseCodeBlocks() {
  const blocks = document.querySelectorAll('.prose pre');
  blocks.forEach((pre, index) => {
    if (pre.closest('.copyable')) return;
    const code = pre.querySelector('code');
    if (!code) return;

    const codeId = code.id || `prose-code-${index + 1}`;
    code.id = codeId;
    pre.setAttribute('role', 'region');
    pre.setAttribute('tabindex', '0');
    if (!pre.hasAttribute('aria-label')) {
      pre.setAttribute('aria-label', `Code block ${index + 1}`);
    }

    const wrapper = document.createElement('div');
    wrapper.className = 'copyable';
    pre.parentNode?.insertBefore(wrapper, pre);

    const control = document.createElement('span');
    control.className = 'copy-control';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.setAttribute('command', '--copy');
    button.setAttribute('commandfor', codeId);
    button.setAttribute('aria-label', `Copy code block ${index + 1}`);

    button.appendChild(
      createSvgIcon(
        [
          { tag: 'rect', attrs: { width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' } },
          { tag: 'path', attrs: { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' } },
        ],
        'icon-copy',
      ),
    );
    button.appendChild(
      createSvgIcon([{ tag: 'path', attrs: { d: 'M20 6 9 17l-5-5' } }], 'icon-check'),
    );

    const tip = document.createElement('span');
    tip.className = 'copy-tip';
    tip.setAttribute('role', 'status');

    control.append(button, tip);
    wrapper.append(control, pre);
  });
}

/* ---------------------------------------------------------------------------
 * 6. Blog Tag Filter
 * --------------------------------------------------------------------------- */
function initBlogTagFilter() {
  const filterBar = document.querySelector('[data-tag-filter]');
  const postItems = Array.from(document.querySelectorAll('[data-post-tags]'));
  const statusEl = document.querySelector('[data-filter-status]');
  if (!filterBar || postItems.length === 0) return;

  const buttons = Array.from(filterBar.querySelectorAll('button[data-tag]'));

  filterBar.addEventListener('click', (event) => {
    const btn = event.target instanceof Element ? event.target.closest('button[data-tag]') : null;
    if (!(btn instanceof HTMLButtonElement)) return;

    const selectedTag = btn.dataset.tag ?? 'all';
    for (const item of buttons) {
      const active = item === btn;
      item.setAttribute('aria-pressed', String(active));
      item.classList.toggle('is-active', active);
    }

    let visibleCount = 0;
    for (const post of postItems) {
      const tags = (post.getAttribute('data-post-tags') ?? '').split(',').filter(Boolean);
      const show = selectedTag === 'all' || tags.includes(selectedTag);
      post.hidden = !show;
      if (show) visibleCount += 1;
    }

    if (statusEl) {
      statusEl.textContent =
        selectedTag === 'all'
          ? `Showing all ${visibleCount} posts.`
          : `Showing ${visibleCount} post${visibleCount === 1 ? '' : 's'} tagged "${selectedTag}".`;
    }
  });
}

/* ---------------------------------------------------------------------------
 * 7. Scroll-Position-Aware Back-to-Top Fallback + Focus Recovery
 * --------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  const sentinel = document.querySelector('.scroll-sentinel');
  const main = document.getElementById('main-content');
  if (!(backToTop instanceof HTMLElement)) return;

  // Recover focus to main if the floating button becomes hidden while focused.
  backToTop.addEventListener('focusout', (event) => {
    if (!event.relatedTarget && main && getComputedStyle(backToTop).visibility === 'hidden') {
      main.focus({ preventScroll: true });
    }
  });

  if (!CSS.supports('container-type', 'scroll-state') && sentinel && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          backToTop.classList.toggle('is-visible', !entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );
    observer.observe(sentinel);
  }
}

initThemeToggle();
initResponsiveNavbar();
initFigureLightbox();
initCopyButtons();
initProseCodeBlocks();
initBlogTagFilter();
initBackToTop();
