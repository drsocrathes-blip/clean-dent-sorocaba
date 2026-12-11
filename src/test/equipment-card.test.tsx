import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EquipamentoCard } from "@/components/EquipamentoCard";

const EQUIPAMENTO = {
  src: "img/tec-scanner-intraoral.webp",
  alt: "Dentista usando o scanner intraoral",
  legenda: "Scanner intraoral",
  linha: "Moldagem digital, sem massa",
  texto: "Um scanner registra os dentes em 3D.",
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Equipment cards", () => {
  it("keeps the paragraph collapsed on touch and opens the viewer without toggling it", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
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
});
