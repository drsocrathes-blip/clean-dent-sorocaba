import { useState } from "react";
import { fireEvent, render, screen, cleanup, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EquipamentoCard, type Equipamento } from "@/components/EquipamentoCard";
import { VisorEquipamento } from "@/components/VisorEquipamento";

const EQUIPAMENTO = {
  src: "img/tec-scanner-intraoral.webp",
  alt: "Dentista usando o scanner intraoral",
  legenda: "Scanner intraoral",
  linha: "Moldagem digital, sem massa",
  texto: "Um scanner registra os dentes em 3D.",
};

const CENTRIFUGA: Equipamento = {
  src: "img/tec-centrifuga-prf.webp",
  alt: "Centrífuga aberta recebendo um tubo de coleta para preparo de PRF",
  legenda: "Centrífuga para PRF",
  linha: "Recurso do próprio paciente",
  texto: "Processa uma pequena amostra de sangue do próprio paciente.",
};

function semHover() {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

function Cenario({ equipamento }: { equipamento: Equipamento }) {
  const [selecionado, setSelecionado] = useState<Equipamento | null>(null);
  return (
    <>
      <EquipamentoCard equipamento={equipamento} onAmpliar={() => setSelecionado(equipamento)} />
      {selecionado && <VisorEquipamento equipamento={selecionado} onFechar={() => setSelecionado(null)} />}
    </>
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Equipment cards", () => {
  it("keeps the paragraph collapsed on touch and opens the viewer without toggling it", () => {
    semHover();
    const ampliar = vi.fn();
    const { container } = render(<EquipamentoCard equipamento={EQUIPAMENTO} onAmpliar={ampliar} />);
    const cartao = container.querySelector("article");
    const foto = screen.getByRole("button", { name: "Ampliar foto: Scanner intraoral" });
    const controle = screen.getByRole("button", { name: "Saiba mais: Scanner intraoral" });
    if (!cartao) throw new Error("Missing equipment card");

    expect(controle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.mouseEnter(cartao);
    expect(controle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(foto);
    expect(ampliar).toHaveBeenCalledTimes(1);
    expect(controle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(controle);
    expect(controle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(controle);
    expect(controle.getAttribute("aria-expanded")).toBe("false");
  });

  it("opens the correct video only after the click and removes the iframe on close", () => {
    semHover();
    const { container } = render(<Cenario equipamento={{ ...EQUIPAMENTO, videoId: "znZwpuyMSRo" }} />);
    expect(container.querySelector("iframe")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Assistir vídeo: Scanner intraoral" }));
    const iframe = screen.getByTitle("Vídeo: Scanner intraoral");
    const url = new URL(iframe.getAttribute("src") ?? "");
    expect(url.origin).toBe("https://www.youtube-nocookie.com");
    expect(url.pathname).toBe("/embed/znZwpuyMSRo");
    expect(Object.fromEntries(url.searchParams)).toEqual({ autoplay: "1", playsinline: "1", rel: "0", modestbranding: "1" });
    expect(iframe).toHaveAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
    expect(iframe).toHaveAttribute("allowfullscreen");
    expect(screen.getByRole("dialog", { name: "Scanner intraoral" })).toHaveTextContent("Scanner intraoral");

    fireEvent.click(screen.getByRole("button", { name: "Fechar" }));
    expect(container.querySelector("iframe")).toBeNull();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps opening the centrifuge photo when the equipment has no videoId", () => {
    semHover();
    render(<Cenario equipamento={CENTRIFUGA} />);

    fireEvent.click(screen.getByRole("button", { name: "Ampliar foto: Centrífuga para PRF" }));
    const dialog = screen.getByRole("dialog", { name: "Centrífuga para PRF" });
    expect(within(dialog).getByRole("img", { name: CENTRIFUGA.alt })).toHaveAttribute("src", CENTRIFUGA.src);
    expect(dialog.querySelector("iframe")).toBeNull();
  });
});
