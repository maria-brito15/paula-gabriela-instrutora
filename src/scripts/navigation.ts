const header = document.getElementById('site-header');
const toggle = document.getElementById('menu-toggle') as HTMLButtonElement | null;
const menu = document.getElementById('mobile-menu');

// Header: estado ao rolar
const onScroll = () => header?.setAttribute('data-state', window.scrollY > 24 ? 'scrolled' : 'top');
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menu mobile
function setMenu(open: boolean) {
  if (!toggle || !menu || !header) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.hidden = !open;
  document.documentElement.style.overflow = open ? 'hidden' : '';
  if (open) header.setAttribute('data-menu', 'open');
  else header.removeAttribute('data-menu');
}
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 66rem)').addEventListener('change', (e) => e.matches && setMenu(false));

// Seção ativa
const links = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
const map: Record<string, string> = {};
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = map[en.target.id] ?? en.target.id;
    links.forEach((l) => l.setAttribute('aria-current', String(l.dataset.nav === id)));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
['inicio', 'busca', 'aulas', 'sobre', 'medo', 'precos', 'cnh', 'contato'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });

// Barra de agendamento (mobile, só existe com WhatsApp configurado): aparece após o hero, some no contato
const bar = document.querySelector<HTMLElement>('[data-bar]');
const hero = document.getElementById('inicio');
const contact = document.getElementById('contato');
if (bar && hero) {
  let heroOut = false, contactIn = false;
  const upd = () => bar.setAttribute('data-visible', String(heroOut && !contactIn));
  new IntersectionObserver(([e]) => { heroOut = !e.isIntersecting; upd(); }, { threshold: 0.2 }).observe(hero);
  if (contact) new IntersectionObserver(([e]) => { contactIn = e.isIntersecting; upd(); }, { threshold: 0.1 }).observe(contact);
}
