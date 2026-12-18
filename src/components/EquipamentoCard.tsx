import { useId } from "react";
import { Minus, Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartaoExpansivel } from "@/hooks/use-cartao-expansivel";

export type Equipamento = {
  src: string;
  alt: string;
  legenda: string;
  videoId?: string;
  linha: string;
  texto: string;
};

export function EquipamentoCard({ equipamento, onAmpliar }: { equipamento: Equipamento; onAmpliar: () => void }) {
  const { aberto, propsCartao, propsControle } = useCartaoExpansivel();
  const painel = useId();
  const temVideo = equipamento.videoId !== undefined;

  return (
    <article className={`equipamento${aberto ? " expandido" : ""}`} {...propsCartao}>
      <button
        className={`equipamento-foto${temVideo ? " tem-video" : ""}`}
        type="button"
        aria-label={temVideo ? `Assistir vídeo: ${equipamento.legenda}` : `Ampliar foto: ${equipamento.legenda}`}
        onClick={(event) => { event.stopPropagation(); onAmpliar(); }}
      >
        <img src={equipamento.src} alt={equipamento.alt} loading="lazy" />
        {temVideo && (
          <span className="equipamento-video-selo">
            <span className="equipamento-video-icone"><Play aria-hidden="true" fill="currentColor" /></span>
            <span>Ver vídeo</span>
          </span>
        )}
      </button>
      <h3 id={`${painel}-titulo`}>{equipamento.legenda}</h3>
      <span className="simples">{equipamento.linha}</span>
      <Button
        variant="ghost"
        className="cartao-controle"
        type="button"
        aria-expanded={aberto}
        aria-controls={painel}
        aria-label={`${aberto ? "Fechar" : "Saiba mais"}: ${equipamento.legenda}`}
        {...propsControle}
      >
        <span className="cartao-controle-texto">{aberto ? "Fechar" : "Saiba mais"}</span>
        {aberto ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
      </Button>
      <div id={painel} className="cartao-painel" aria-hidden={!aberto} aria-labelledby={`${painel}-titulo`}>
        <div><p>{equipamento.texto}</p></div>
      </div>
    </article>
  );
}
