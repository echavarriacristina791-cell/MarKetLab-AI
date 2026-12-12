import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { SectionId } from '../types/marketlab';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const TOP_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'portada', label: 'Portada' },
  { id: 'ciencia', label: 'Ciencia' },
  { id: 'investigacion', label: 'Investigación' },
  { id: 'simulador', label: 'Simulador' },
  { id: 'ia', label: 'Asistente IA' },
];

export function Navbar({ activeSection, onSelectSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (id: SectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-purple-200/80 dark:border-purple-900/50 bg-white/85 dark:bg-[#0D071B]/90 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleNavigate('portada')}
          className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-purple-600 whitespace-nowrap shrink-0"
        >
          <LogoMark className="h-11 w-11 shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0">
            MARKETLAB AI
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium" aria-label="Navegación principal">
          {TOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavigate(link.id)}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'border-pink-600 dark:border-pink-400 text-purple-950 dark:text-white'
                    : 'border-transparent text-slate-600 dark:text-purple-200/70 hover:text-purple-950 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('conocimiento')}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:from-purple-500 hover:to-pink-500 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-pink-500"
          >
            Panel de Conocimiento
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-purple-200 dark:border-purple-900/60 bg-purple-50/70 dark:bg-[#160D2A] p-2.5 text-purple-900 dark:text-purple-100 hover:bg-purple-100 dark:hover:bg-[#1E1238]"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-purple-200 dark:border-purple-900/50 bg-white dark:bg-[#110923] px-4 py-3 md:hidden space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'portada' as SectionId, label: 'Portada' },
              { id: 'ciencia' as SectionId, label: 'Ciencia y Tecnología' },
              { id: 'investigacion' as SectionId, label: 'Investigación y Encuestas' },
              { id: 'radar' as SectionId, label: 'Radar de Noticias' },
              { id: 'ia' as SectionId, label: 'Analizador y Asistente IA' },
              { id: 'simulador' as SectionId, label: 'Simulador Comercial' },
              { id: 'innovacion' as SectionId, label: 'Laboratorio Innovación' },
              { id: 'desafios' as SectionId, label: 'Desafíos Interactivos' },
              { id: 'conocimiento' as SectionId, label: 'Panel de Conocimiento' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`rounded-lg px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                    : 'bg-purple-50/80 dark:bg-[#1A0F30] text-slate-700 dark:text-purple-100/80 hover:bg-purple-100 dark:hover:bg-[#241542]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-purple-200 dark:border-purple-900/50 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-600 dark:text-purple-200/70">Apariencia visual</span>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center gap-2 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-[#180E2E] px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-white"
            >
              {theme === 'dark' ? <Sun className="h-3.5 w-3.5 text-pink-400" /> : <Moon className="h-3.5 w-3.5 text-purple-600" />}
              {theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
