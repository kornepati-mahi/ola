export function pathForSection(sectionId) {
  return !sectionId || sectionId === 'home' ? '/' : `/${sectionId}`;
}

export function sectionFromLocation() {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (hash) return hash;
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').trim();
  return path || 'home';
}

export function navigateToSection(sectionId, event) {
  if (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button === 1) {
      return;
    }
    event.preventDefault();
  }

  const targetId = sectionId || 'home';
  const nextPath = pathForSection(targetId);

  if (window.location.pathname !== nextPath || window.location.hash) {
    window.history.pushState(null, '', nextPath);
  }

  if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(targetId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}
