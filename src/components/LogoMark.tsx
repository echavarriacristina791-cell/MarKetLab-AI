export function LogoMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <img
      src="/assets/aistudio/image_5d33ca46.png"
      alt="Logo MARKETLAB AI - María José & Cristina"
      className={`${className} rounded-xl bg-white p-0.5 object-contain shadow-xs ring-1 ring-purple-300/70 dark:ring-purple-400/40`}
    />
  );
}
