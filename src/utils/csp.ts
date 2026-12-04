import { createHash } from 'node:crypto';

/**
 * Minimal synchronous FOUC-prevention script placed immediately after
 * <meta name="color-scheme" content="light dark">.
 * Follows modern-web-guidance `dark-mode-toggle`: keep tiny, wrap storage
 * access in try/catch, and fall back to "light dark".
 */
export const THEME_INIT_SCRIPT = `(()=>{try{const s=localStorage.getItem("color-scheme");if(s==="light"||s==="dark"){const m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch{}})();`;

export const THEME_INIT_HASH = `sha256-${createHash('sha256')
  .update(THEME_INIT_SCRIPT, 'utf8')
  .digest('base64')}`;

/**
 * Meta-tag CSP (omits directives only honored in HTTP headers such as
 * frame-ancestors and report-to; those are configured in public/_headers).
 */
export const CSP_META_CONTENT = [
  "default-src 'self'",
  `script-src 'self' '${THEME_INIT_HASH}'`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self'",
  "require-trusted-types-for 'script'",
].join('; ');
