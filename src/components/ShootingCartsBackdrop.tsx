interface MeteorCartConfig {
  id: string;
  top: string;
  angle: string;
  duration: string;
  delay: string;
  scale: string;
  colorClass: string;
  tailGradient: string;
}

const SHOOTING_CARTS: MeteorCartConfig[] = [
  {
    id: 'cart-1',
    top: '8%',
    angle: '16deg',
    duration: '8.5s',
    delay: '-1.8s',
    scale: 'scale-100',
    colorClass: 'text-pink-500 dark:text-pink-300',
    tailGradient: 'from-transparent via-pink-400/50 to-pink-500 dark:via-pink-400/60 dark:to-white',
  },
  {
    id: 'cart-2',
    top: '20%',
    angle: '19deg',
    duration: '11s',
    delay: '-5.4s',
    scale: 'scale-90',
    colorClass: 'text-purple-600 dark:text-purple-300',
    tailGradient: 'from-transparent via-purple-400/50 to-purple-500 dark:via-purple-400/60 dark:to-pink-200',
  },
  {
    id: 'cart-3',
    top: '34%',
    angle: '15deg',
    duration: '9.2s',
    delay: '-3.1s',
    scale: 'scale-110',
    colorClass: 'text-fuchsia-500 dark:text-fuchsia-300',
    tailGradient: 'from-transparent via-fuchsia-400/50 to-fuchsia-500 dark:via-fuchsia-400/60 dark:to-white',
  },
  {
    id: 'cart-4',
    top: '48%',
    angle: '18deg',
    duration: '12.5s',
    delay: '-8.2s',
    scale: 'scale-75',
    colorClass: 'text-pink-600 dark:text-pink-200',
    tailGradient: 'from-transparent via-pink-400/45 to-pink-500 dark:via-pink-300/55 dark:to-white',
  },
  {
    id: 'cart-5',
    top: '62%',
    angle: '17deg',
    duration: '9.8s',
    delay: '-6.5s',
    scale: 'scale-95',
    colorClass: 'text-purple-500 dark:text-purple-200',
    tailGradient: 'from-transparent via-purple-400/50 to-pink-500 dark:via-purple-300/60 dark:to-pink-100',
  },
  {
    id: 'cart-6',
    top: '76%',
    angle: '20deg',
    duration: '10.6s',
    delay: '-2.4s',
    scale: 'scale-100',
    colorClass: 'text-fuchsia-600 dark:text-pink-300',
    tailGradient: 'from-transparent via-fuchsia-400/45 to-pink-500 dark:via-fuchsia-400/60 dark:to-white',
  },
  {
    id: 'cart-7',
    top: '86%',
    angle: '15deg',
    duration: '11.8s',
    delay: '-9.6s',
    scale: 'scale-90',
    colorClass: 'text-pink-500 dark:text-purple-300',
    tailGradient: 'from-transparent via-pink-400/45 to-purple-500 dark:via-pink-400/55 dark:to-white',
  },
];

export function ShootingCartsBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Auroras suaves en morado y rosado */}
      <div className="marketlab-glint absolute -top-24 -left-20 h-[28rem] w-[28rem] rounded-full bg-purple-400/30 dark:bg-purple-600/35 blur-3xl" />
      <div className="marketlab-glint absolute top-16 -right-24 h-[26rem] w-[26rem] rounded-full bg-pink-400/28 dark:bg-pink-600/32 blur-3xl [animation-delay:1.8s]" />
      <div className="marketlab-glint absolute top-1/2 left-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-400/20 dark:bg-fuchsia-600/24 blur-3xl [animation-delay:3.1s]" />
      <div className="marketlab-glint absolute -bottom-24 right-1/4 h-[26rem] w-[26rem] rounded-full bg-purple-500/25 dark:bg-purple-700/30 blur-3xl [animation-delay:2.4s]" />

      {/* Haz diagonal sutil de luz */}
      <div className="absolute -top-32 left-1/4 h-[140%] w-64 -rotate-12 bg-gradient-to-b from-pink-400/10 via-fuchsia-400/12 to-transparent dark:from-pink-500/10 dark:via-purple-500/12 dark:to-transparent blur-2xl" />

      {/* Carritos de mercado volando como estrellas fugaces */}
      {SHOOTING_CARTS.map((cart) => (
        <div
          key={cart.id}
          className="absolute -left-[22vw] w-[145vw]"
          style={{
            top: cart.top,
            transform: `rotate(${cart.angle})`,
          }}
        >
          <div
            className={`shooting-cart-meteor inline-flex items-center gap-1.5 ${cart.scale} ${cart.colorClass}`}
            style={{
              animationDuration: cart.duration,
              animationDelay: cart.delay,
            }}
          >
            {/* Estela luminosa de estrella fugaz detrás del carrito */}
            <div className="relative flex items-center">
              <div
                className={`h-[3px] w-28 sm:w-44 rounded-full bg-gradient-to-r ${cart.tailGradient} opacity-85 blur-[0.5px]`}
              />
              <div
                className={`absolute right-0 h-2.5 w-20 sm:w-32 rounded-full bg-gradient-to-r ${cart.tailGradient} opacity-45 blur-sm`}
              />
              <span className="absolute left-6 -top-1.5 h-1 w-1 rounded-full bg-pink-400/80 dark:bg-pink-200/90" />
              <span className="absolute left-14 top-1.5 h-1.5 w-1.5 rounded-full bg-purple-400/75 dark:bg-purple-200/85" />
            </div>

            {/* Carrito de mercado luminoso */}
            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-pink-400/35 dark:bg-pink-300/40 blur-md" />
              <svg
                viewBox="0 0 28 24"
                fill="none"
                className="relative h-6 w-7 sm:h-7 sm:w-8 -rotate-6 drop-shadow-[0_0_8px_rgba(236,72,153,0.65)] dark:drop-shadow-[0_0_10px_rgba(244,114,182,0.85)]"
              >
                <path
                  d="M2.5 3.5H6.2L8.9 15.2C9.1 16.1 9.9 16.7 10.8 16.7H21.2C22.1 16.7 22.9 16.1 23.1 15.2L25 7.5H7.2"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M10.5 11.2H23.6M13.6 7.6L14.2 16.4M18.6 7.6L18.2 16.4"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  opacity="0.78"
                />
                <circle cx="11.2" cy="20.4" r="1.8" fill="currentColor" />
                <circle cx="20.6" cy="20.4" r="1.8" fill="currentColor" />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
