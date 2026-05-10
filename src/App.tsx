import { useRef, useState } from 'react';

const content = {
  title: 'Minha mãe',
  subtitle:
    'Simplesmente minha mãe, a pessoa que me eleva como ser humano, sempre buscando o melhor para mim. E hoje, eu quero tentar retribuir um pouquinho do muito do que a senhora representa pra mim.',
  startButton: 'Começar',
  firstPhotoCaption:
    'Uma das poucas fotos que eu tenho só com a senhora, porém sem sombra de dúvidas uma das mais importantes fotos que eu já tirei na vida.',
  quote:
    '"Eu já te falei mil vezes isso Higor, mas parece que entra por um ouvido e sai pelo outro."',
  familyPhotoCaption:
    'Sem você aqui, a união da nossa família seria mais frágil, a senhora sempre foi forte pra segurar muita coisa e sustentar essa casa.',
  letterTitle: 'Um pouquinho sobre você, mãe ❤',
  letterButton: 'Abrir carta',
  letter: `Mãe,

Eu queria poder te dar um presente mais elaborado, mais caro, do jeitinho que você merece. Aquele tipo de presente que a gente nem olha o preço, pois sabemos que a pessoa merece aquilo e muito mais do fundo do nosso coração. Mas, como eu não consigo fazer isso agora, tentei fazer de outro jeito, talvez um pouco mais em conta.

Eu fiz isso aqui para te dizer uma coisa simples: eu te amo, muito mais do que as palavras podem dizer.

Vejo o quanto você se esforça por nós. Vejo que você trabalha, rala, se cansa, se estressa, reclama, bufa, fala que já me explicou mil vezes... e mesmo assim continua sendo minha mãe.

Às vezes eu não agradeço. Às vezes eu não faço as coisas como deveria. Às vezes parece mesmo que entra por um ouvido e sai pelo outro. Mas não, algumas coisas, as mais importantes ficam.

Fica o exemplo.
Fica o cuidado.
Fica o jeito de insistir.
Fica a força.
Fica você.

Eu talvez não tenha o melhor presente do mundo hoje. Mas queria que você tivesse pelo menos uma certeza: você é importante para mim de um jeito que eu nem sempre sei demonstrar.

Feliz Dia das Mães, mãe.

Com amor,
Higor`,
  closing: 'Eu te amo, mãe. Feliz Dia das Mães.',
};

const photos = {
  mother: {
    src: '/assets/foto-so-com-mae.jpeg',
    alt: 'Foto de Higor com sua mãe',
    caption: content.firstPhotoCaption,
  },
  family: {
    src: '/assets/foto-com-familia.jpeg',
    alt: 'Foto de família',
    caption: content.familyPhotoCaption,
  },
};

function DecorativeField() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute left-[8%] top-[11%] h-24 w-24 rounded-full border border-rosewarm-200/70" />
      <div className="absolute right-[9%] top-[16%] h-2 w-2 rounded-full bg-goldsoft/70 shadow-[0_0_22px_rgba(214,169,74,0.8)]" />
      <div className="absolute left-[14%] top-[62%] h-2 w-2 rounded-full bg-rosewarm-500/45 shadow-[0_0_22px_rgba(228,95,120,0.7)]" />
      <div className="absolute right-[18%] top-[66%] h-20 w-20 rounded-full border border-goldsoft/30" />
      <div className="heart left-[20%] top-[28%]" />
      <div className="heart right-[23%] top-[48%] scale-75 opacity-45" />
      <div className="sparkle left-[72%] top-[29%]" />
      <div className="sparkle left-[27%] top-[72%] scale-75" />
    </div>
  );
}

function StickerField({
  variant = 'soft',
  density = 'calm',
}: {
  variant?: 'soft' | 'photo' | 'letter' | 'closing';
  density?: 'calm' | 'alive';
}) {
  const extra = density === 'alive';

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`mini-heart ${
          variant === 'photo' ? 'left-[7%] top-[18%]' : 'right-[10%] top-[17%]'
        }`}
      />
      <div
        className={`soft-flower ${
          variant === 'letter' ? 'left-[5%] top-[22%]' : 'right-[8%] bottom-[16%]'
        }`}
      />
      <div
        className={`paper-dot ${
          variant === 'closing' ? 'left-[16%] top-[32%]' : 'left-[11%] bottom-[20%]'
        }`}
      />
      <div
        className={`sparkle tiny ${
          variant === 'photo' ? 'right-[14%] top-[10%]' : 'left-[22%] top-[12%]'
        }`}
      />
      {extra && (
        <>
          <div className="mini-heart right-[22%] bottom-[28%] scale-[0.72] opacity-45" />
          <div className="soft-flower left-[18%] top-[72%] scale-[0.72] opacity-45" />
          <div className="paper-ribbon right-[16%] top-[58%]" />
        </>
      )}
    </div>
  );
}

function PhotoMoment({
  src,
  alt,
  caption,
  align = 'left',
}: {
  src: string;
  alt: string;
  caption: string;
  align?: 'left' | 'right';
}) {
  const [visible, setVisible] = useState(true);

  return (
    <section
      className={`relative mx-auto grid min-h-[78svh] w-full max-w-6xl items-center gap-9 px-6 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24 ${
        align === 'right' ? 'lg:grid-flow-col-dense' : ''
      }`}
    >
      <StickerField variant="photo" density="alive" />
      <div className={`relative ${align === 'right' ? 'lg:col-start-2' : ''}`}>
        <div className="absolute -inset-3 rotate-[-2deg] rounded-[2rem] bg-rosewarm-100/70 blur-sm" />
        <figure className="relative rotate-[-1.5deg] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/55 p-3 shadow-photo backdrop-blur">
          <div className="aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-paper-100/50">
            {visible && (
              <img
                src={src}
                alt={alt}
                className="h-full w-full object-cover"
                onError={() => setVisible(false)}
              />
            )}
          </div>
        </figure>
      </div>

      <div className="relative z-10">
        <p className="max-w-xl font-display text-[clamp(1.65rem,5vw,3.3rem)] leading-[1.08] text-paper-900">
          {caption}
        </p>
      </div>
    </section>
  );
}

function QuoteMoment() {
  return (
    <div className="relative mx-auto flex min-h-[48svh] max-w-5xl items-center px-6 py-12 sm:px-8">
      <StickerField variant="soft" />
      <div className="absolute left-4 top-10 h-24 w-24 rounded-full bg-goldsoft/10 blur-2xl" />
      <blockquote className="relative border-l border-goldsoft/60 pl-6 font-display text-[clamp(1.7rem,7vw,4.8rem)] leading-[1.02] text-rosewarm-700 sm:pl-10">
        {content.quote}
      </blockquote>
    </div>
  );
}

function LetterMoment() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-5 py-20 sm:px-8">
      <StickerField variant="letter" density="alive" />
      <div className="absolute inset-x-8 top-24 h-28 rounded-full bg-goldsoft/10 blur-3xl" />
      <h2 className="relative max-w-3xl text-center font-display text-[clamp(2.25rem,9vw,5.4rem)] leading-[0.95] text-paper-900">
        {content.letterTitle}
      </h2>

      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative mt-9 rounded-full bg-paper-900 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-paper-50 shadow-xl shadow-paper-900/20 transition duration-300 hover:-translate-y-0.5 hover:bg-paper-700 focus:outline-none focus:ring-4 focus:ring-goldsoft/30"
      >
        {content.letterButton}
      </button>

      <div
        className={`grid transition-all duration-700 ease-out ${
          open ? 'mt-12 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0'
        }`}
      >
        <article className="overflow-hidden">
          <div className="paper-sheet relative mx-auto max-w-3xl rounded-[1.4rem] border border-paper-200 bg-paper-50 bg-papergrain px-6 py-8 shadow-paper sm:px-12 sm:py-12">
            {content.letter.split('\n\n').map((paragraph) => (
              <p
                key={paragraph}
                className="mb-5 whitespace-pre-line font-display text-[1.18rem] leading-[1.85] text-paper-900 sm:text-[1.35rem]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function App() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);

  const getFadeVolume = (elapsed: number) => {
    if (elapsed <= 500) {
      return (elapsed / 500) * 0.02;
    }

    if (elapsed <= 1000) {
      return 0.02 + ((elapsed - 500) / 500) * 0.01;
    }

    if (elapsed <= 3000) {
      return 0.03 + ((elapsed - 1000) / 2000) * 0.02;
    }

    return 0.05;
  };

  const startAudioFadeIn = () => {
    if (!audioRef.current) {
      return;
    }

    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
    }

    const audio = audioRef.current;
    const startTime = performance.now();

    audio.volume = 0;
    void audio.play();

    const fade = (now: number) => {
      const elapsed = now - startTime;
      audio.volume = Math.min(getFadeVolume(elapsed), 0.05);

      if (elapsed < 3000) {
        fadeFrameRef.current = requestAnimationFrame(fade);
      } else {
        audio.volume = 0.05;
        fadeFrameRef.current = null;
      }
    };

    fadeFrameRef.current = requestAnimationFrame(fade);
  };

  const goToExperience = () => {
    startAudioFadeIn();

    document.getElementById('experiencia')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#fff8ee_0%,#ffe8e7_37%,#fffaf1_68%,#f4dfc7_100%)] text-paper-900">
      <audio
        ref={audioRef}
        src="/assets/bombinsound-the-motherx27s-day-105-second-491967.mp3"
        loop
        preload="auto"
      />
      <section className="relative flex min-h-screen items-center px-6 py-16 sm:px-8">
        <DecorativeField />
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
          <h1 className="font-display text-[clamp(4rem,19vw,11rem)] leading-[0.82] text-paper-900 drop-shadow-sm">
            {content.title}
          </h1>
          <p className="mt-8 w-full max-w-[20.5rem] break-words px-1 text-base leading-8 text-paper-700 sm:max-w-3xl sm:text-2xl sm:leading-10">
            {content.subtitle}
          </p>
          <button
            type="button"
            onClick={goToExperience}
            className="mt-10 rounded-full bg-rosewarm-700 px-9 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white shadow-2xl shadow-rosewarm-700/25 transition duration-300 hover:-translate-y-0.5 hover:bg-paper-900 focus:outline-none focus:ring-4 focus:ring-rosewarm-200"
          >
            {content.startButton}
          </button>
        </div>
      </section>

      <div id="experiencia">
        <PhotoMoment {...photos.mother} />
        <QuoteMoment />
        <PhotoMoment {...photos.family} align="right" />
        <LetterMoment />
        <section className="relative flex min-h-[56svh] items-center justify-center px-6 py-20 text-center">
          <StickerField variant="closing" density="alive" />
          <div aria-hidden="true" className="absolute h-56 w-56 rounded-full bg-rosewarm-100/70 blur-3xl" />
          <p className="relative max-w-4xl font-display text-[clamp(2.6rem,11vw,7rem)] leading-[0.95] text-paper-900">
            {content.closing}
          </p>
        </section>
      </div>
    </main>
  );
}

export default App;
