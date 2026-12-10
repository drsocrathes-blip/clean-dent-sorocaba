import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Cuidado } from "@/lib/clinic-content";

export function CuidadoCard({ cuidado }: { cuidado: Cuidado }) {
  const [aberto, setAberto] = useState(false);
  const painel = `cuidado-${cuidado.id}`;
  const toggle = () => setAberto((valor) => !valor);

  return (
    <article className={`trat${aberto ? " expandido" : ""}`} onClick={toggle}>
      <h3 id={`${painel}-titulo`}>{cuidado.titulo}</h3>
      <span className="simples">{cuidado.linha}</span>
      <Button
        variant="ghost"
        className="trat-controle"
        type="button"
        aria-expanded={aberto}
        aria-controls={painel}
        aria-label={`${aberto ? "Fechar" : "Saiba mais"}: ${cuidado.titulo}`}
        onClick={(event) => { event.stopPropagation(); toggle(); }}
      >
        {aberto ? "Fechar" : "Saiba mais"}
        {aberto ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
      </Button>
      <div id={painel} className="trat-painel" aria-hidden={!aberto} aria-labelledby={`${painel}-titulo`}>
        <div><p>{cuidado.texto}</p></div>
      </div>
    </article>
  );
}