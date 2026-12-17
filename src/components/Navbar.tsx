import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X, Download } from 'lucide-react';

const links = [
  ['inicio', 'Início'],
  ['sobre', 'Sobre'],
  ['experiencia', 'Experiência'],
  ['projetos', 'Projetos'],
  ['ia-tools', 'IA & Ferramentas'],
  ['skills', 'Tecnologias'],
  ['formacao', 'Formação'],
  ['contato', 'Contato'],
];
export function Navbar({ onOpenResumeModal }: { onOpenResumeModal: () => void }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('inicio');
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    // Observe the reading line without measuring every section on every scroll event.
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      if (!('IntersectionObserver' in window)) return;
      observer?.disconnect();
      const y = Math.max(90, Math.round(innerHeight * 0.32));
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setActive(entry.target.id);
          }
        },
        { rootMargin: '-' + y + 'px 0px -' + Math.max(0, innerHeight - y - 1) + 'px 0px' },
      );
      sections.forEach((section) => observer?.observe(section));
    };
    observe();
    window.addEventListener('resize', observe);
    const desktop = matchMedia('(min-width: 73rem)');
    const close = () => setOpen(false);
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Element && !e.target.closest('.mast')) close();
    };
    document.addEventListener('pointerdown', outside);
    desktop.addEventListener('change', close);

    return () => {
      document.removeEventListener('pointerdown', outside);
      window.removeEventListener('resize', observe);
      observer?.disconnect();
      desktop.removeEventListener('change', close);
    };
  }, []);
  function resume() {
    setOpen(false);
    toggle.current?.focus();
    onOpenResumeModal();
  }
  return (
    <header
      className="mast"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap navbar">
        <a
          className="brand"
          href="#inicio"
          aria-label="Marcos Sousa — Início"
          onClick={() => setOpen(false)}
        >
          <img width="52" height="27" src="/ms.svg" alt="MS" />
        </a>
        <button className="compact nav-cv" onClick={onOpenResumeModal} title="Ver Currículo">
          Currículo <Download />
        </button>
        <button
          className="compact toggle"
          ref={toggle}
          onClick={(e) => {
            e.currentTarget.focus();
            setOpen(!open);
          }}
          aria-label={open ? 'Fechar Menu' : 'Abrir Menu'}
          aria-expanded={open}
          aria-controls="menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="menu" aria-label="Principal" className={open ? 'expanded' : ''}>
          {links.map(([id, name]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
          <button className="compact" onClick={resume}>
            Visualizar Currículo Oficial <Download />
          </button>
          <a className="compact" href="#contato" onClick={() => setOpen(false)}>
            Entrar em Contato <ArrowUpRight />
          </a>
        </nav>
        <button className="wide nav-cv" onClick={onOpenResumeModal}>
          Currículo <Download />
        </button>
        <a className="wide contact-cta" href="#contato">
          Falar Comigo <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}
