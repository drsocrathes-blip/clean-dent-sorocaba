import { useEffect, useState } from "react";

export const HERO_VIDEO_CAPA = "https://i.ytimg.com/vi/nP6xHnbZyaU/hqdefault.jpg";

export function HeroVideo() {
  const [carregar, setCarregar] = useState(false);
  const [reduzirMovimento, setReduzirMovimento] = useState(false);

  useEffect(() => {
    const preferencia = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => {
      setReduzirMovimento(preferencia.matches);
      setCarregar(!preferencia.matches);
    };
    const iniciar = () => atualizar();
    preferencia.addEventListener("change", atualizar);
    if (document.readyState === "complete") iniciar();
    else window.addEventListener("load", iniciar, { once: true });
    return () => {
      preferencia.removeEventListener("change", atualizar);
      window.removeEventListener("load", iniciar);
    };
  }, []);

  return (
    <div className="hero-video" data-testid="hero-video">
      {carregar ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/nP6xHnbZyaU?autoplay=${reduzirMovimento ? "0" : "1"}&mute=1&loop=1&playlist=nP6xHnbZyaU&playsinline=1&rel=0&modestbranding=1&controls=1`}
          title="Vídeo de apresentação da Clean Dent"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <>
          <img src={HERO_VIDEO_CAPA} alt="Capa do vídeo de apresentação da Clean Dent" width={480} height={360} fetchPriority="high" />
          <button type="button" className="hero-video-play" aria-label="Reproduzir vídeo de apresentação da Clean Dent" onClick={() => setCarregar(true)}>
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
          </button>
        </>
      )}
    </div>
  );
}