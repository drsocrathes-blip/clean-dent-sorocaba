import { useEffect, useRef, useState, type MouseEvent } from "react";

const CONSULTA_HOVER = "(hover: hover) and (pointer: fine)";
const ATRASO_ABERTURA = 120;

export function useCartaoExpansivel() {
  const [aberto, setAberto] = useState(false);
  const [abreNoHover, setAbreNoHover] = useState(false);
  const atrasoAbertura = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focoDoPonteiro = useRef(false);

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
    if (!abreNoHover || focoDoPonteiro.current) return;
    cancelarAbertura();
    setAberto(true);
  };

  const aoClicarControle = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    alternar();
  };

  return {
    aberto,
    propsCartao: {
      onClick: alternar,
      onMouseEnter: abrirComAtraso,
      onMouseLeave: fecharAoSair,
    },
    propsControle: {
      onPointerDown: () => { focoDoPonteiro.current = true; },
      onPointerUp: () => { focoDoPonteiro.current = false; },
      onPointerCancel: () => { focoDoPonteiro.current = false; },
      onFocus: abrirPeloTeclado,
      onClick: aoClicarControle,
    },
  };
}
