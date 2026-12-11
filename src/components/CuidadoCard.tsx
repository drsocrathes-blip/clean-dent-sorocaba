import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCartaoExpansivel } from "@/hooks/use-cartao-expansivel";
import type { Cuidado } from "@/lib/clinic-content";

export function CuidadoCard({ cuidado }: { cuidado: Cuidado }) {
  const { aberto, propsCartao, propsControle } = useCartaoExpansivel();
  const painel = `cuidado-${cuidado.id}`;

  return (
    <article className={`trat${aberto ? " expandido" : ""}`} {...propsCartao}>
      <h3 id={`${painel}-titulo`}>{cuidado.titulo}</h3>
      <span className="simples">{cuidado.linha}</span>
      <Button
        variant="ghost"
        className="trat-controle cartao-controle"
        type="button"
        aria-expanded={aberto}
        aria-controls={painel}
        aria-label={`${aberto ? "Fechar" : "Saiba mais"}: ${cuidado.titulo}`}
        {...propsControle}
      >
        <span className="trat-controle-texto cartao-controle-texto">{aberto ? "Fechar" : "Saiba mais"}</span>
        {aberto ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
      </Button>
      <div id={painel} className="trat-painel cartao-painel" aria-hidden={!aberto} aria-labelledby={`${painel}-titulo`}>
        <div><p>{cuidado.texto}</p></div>
      </div>
    </article>
  );
}
