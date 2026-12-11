import { useEffect, useRef, useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Cuidado } from "@/lib/clinic-content";

const CONSULTA_HOVER = "(hover: hover) and (pointer: fine)";
const ATRASO_ABERTURA = 120;

export function CuidadoCard({ cuidado }: { cuidado: Cuidado }) {
  const [aberto, setAberto] = useState(false);
  const [abreNoHover, setAbreNoHover] = useState(false);
  const atrasoAbertura = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focoDoPonteiro = useRef(false);
  const painel = `cuidado-${cuidado.id}`;

  const cancelarAbertura = () => {
    if (atrasoAbertura.current !== null) {
      clearTimeout(atrasoAbertura.current);
      atrasoAbertura.current = null;
    }
  };

  useEffect(() => {
    const consulta = window.matchMedia(CONSULTA_HOVER);
    const atualizar = () => setAbreNoHover(consulta.matches);
    atualizar();
    consulta.addEventListener("change", atualizar);
    return () => {
      consulta.removeEventListener("change", atualizar);
      cancelarAbertura();
    };
  }, []);

  const alternar = () => {
    cancelarAbertura();
    setAberto((valor) => !valor);
  };

  const abrirComAtraso = () => {
    if (!abreNoHover) return;
    cancelarAbertura();
    atrasoAbertura.current = setTimeout(() => {
      setAberto(true);
      atrasoAbertura.current = null;
    }, ATRASO_ABERTURA);
  };

  const fecharAoSair = () => {
    if (!abreNoHover) return;
    cancelarAbertura();
    setAberto(false);
  };

  const abrirPeloTeclado = () => {
    if (!abreNoHover) return;
    if (focoDoPonteiro.current) return;
    cancelarAbertura();
    setAberto(true);
  };

  return (
    <article
      className={`trat${aberto ? " expandido" : ""}`}
      onClick={alternar}
      onMouseEnter={abrirComAtraso}
      onMouseLeave={fecharAoSair}
    >
      <h3 id={`${painel}-titulo`}>{cuidado.titulo}</h3>
      <span className="simples">{cuidado.linha}</span>
      <Button
        variant="ghost"
        className="trat-controle"
        type="button"
        aria-expanded={aberto}
        aria-controls={painel}
        aria-label={`${aberto ? "Fechar" : "Saiba mais"}: ${cuidado.titulo}`}
        onPointerDown={() => { focoDoPonteiro.current = true; }}
        onPointerUp={() => { focoDoPonteiro.current = false; }}
        onPointerCancel={() => { focoDoPonteiro.current = false; }}
        onFocus={abrirPeloTeclado}
        onClick={(event) => { event.stopPropagation(); alternar(); }}
      >
        <span className="trat-controle-texto">{aberto ? "Fechar" : "Saiba mais"}</span>
        {aberto ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
      </Button>
      <div id={painel} className="trat-painel" aria-hidden={!aberto} aria-labelledby={`${painel}-titulo`}>
        <div><p>{cuidado.texto}</p></div>
      </div>
    </article>
  );
}
