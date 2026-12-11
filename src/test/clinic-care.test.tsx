import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CuidadoCard } from "@/components/CuidadoCard";
import { ANO_FUNDACAO, CUIDADOS, OUTROS_CUIDADOS } from "@/lib/clinic-content";

function simularHover(ativo: boolean) {
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({
    matches: ativo,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("Clinic rules", () => {
  it("uses 1983 as the founding year", () => {
    expect(ANO_FUNDACAO).toBe(1983);
  });

  it("allows multiple care cards to stay open independently", () => {
    const cuidados = [...CUIDADOS, ...OUTROS_CUIDADOS];
    expect(CUIDADOS).toHaveLength(5);
    expect(OUTROS_CUIDADOS).toHaveLength(3);
    expect(cuidados).toHaveLength(8);
    render(<>{cuidados.map((cuidado) => <CuidadoCard key={cuidado.id} cuidado={cuidado} />)}</>);
    const controles = screen.getAllByRole("button");
    const primeiro = controles[0];
    const segundo = controles[1];
    if (!primeiro || !segundo) throw new Error("Missing care controls");
    expect(primeiro.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(primeiro);
    fireEvent.click(segundo);
    expect(primeiro.getAttribute("aria-expanded")).toBe("true");
    expect(segundo.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(primeiro);
    expect(primeiro.getAttribute("aria-expanded")).toBe("false");
    expect(segundo.getAttribute("aria-expanded")).toBe("true");
    const id = segundo.getAttribute("aria-controls");
    if (!id) throw new Error("Missing panel ID");
    expect(document.getElementById(id)?.getAttribute("aria-hidden")).toBe("false");
  });

  it("opens after 120 ms on hover and closes immediately when the mouse leaves", () => {
    vi.useFakeTimers();
    simularHover(true);
    const { container } = render(<CuidadoCard cuidado={CUIDADOS[0]!} />);
    const cartao = container.querySelector("article");
    const controle = screen.getByRole("button");
    if (!cartao) throw new Error("Missing care card");

    fireEvent.mouseEnter(cartao);
    act(() => vi.advanceTimersByTime(60));
    fireEvent.mouseLeave(cartao);
    act(() => vi.advanceTimersByTime(120));
    expect(controle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.mouseEnter(cartao);
    expect(controle.getAttribute("aria-expanded")).toBe("false");
    act(() => vi.advanceTimersByTime(119));
    expect(controle.getAttribute("aria-expanded")).toBe("false");
    act(() => vi.advanceTimersByTime(1));
    expect(controle.getAttribute("aria-expanded")).toBe("true");

    fireEvent.mouseLeave(cartao);
    expect(controle.getAttribute("aria-expanded")).toBe("false");

    fireEvent.focus(controle);
    expect(controle.getAttribute("aria-expanded")).toBe("true");
  });

  it("keeps tap-to-toggle behavior and ignores hover on touch devices", () => {
    vi.useFakeTimers();
    simularHover(false);
    const { container } = render(<CuidadoCard cuidado={CUIDADOS[0]!} />);
    const cartao = container.querySelector("article");
    const controle = screen.getByRole("button");
    if (!cartao) throw new Error("Missing care card");

    fireEvent.mouseEnter(cartao);
    act(() => vi.advanceTimersByTime(120));
    expect(controle.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(controle);
    expect(controle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.mouseLeave(cartao);
    expect(controle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(controle);
    expect(controle.getAttribute("aria-expanded")).toBe("false");
  });
});
