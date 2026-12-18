import type { Equipamento } from "@/components/EquipamentoCard";

export function VisorEquipamento({ equipamento, onFechar }: { equipamento: Equipamento; onFechar: () => void }) {
  const videoId = equipamento.videoId;

  return (
    <div
      className={`visor${videoId ? " visor-video" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={equipamento.legenda}
      onClick={(event) => {
        if (event.target === event.currentTarget) onFechar();
      }}
    >
      <button type="button" aria-label="Fechar" onClick={onFechar} autoFocus>
        ×
      </button>
      <figure onClick={(event) => event.target === event.currentTarget && onFechar()}>
        {videoId ? (
          <div className="visor-video-player">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
              title={`Vídeo: ${equipamento.legenda}`}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          </div>
        ) : (
          <img src={equipamento.src} alt={equipamento.alt} />
        )}
        <p>{equipamento.legenda}</p>
      </figure>
    </div>
  );
}
