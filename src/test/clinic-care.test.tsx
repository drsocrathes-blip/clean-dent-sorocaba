import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CuidadoCard } from "@/components/CuidadoCard";
import { ANO_FUNDACAO, CUIDADOS, OUTROS_CUIDADOS } from "@/lib/clinic-content";

afterEach(cleanup);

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
});