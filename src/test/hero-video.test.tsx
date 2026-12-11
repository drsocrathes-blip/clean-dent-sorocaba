import { cleanup, fireEvent, render, screen, act } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroVideo } from "@/components/HeroVideo";

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

function preferencia(reduzir: boolean) {
  vi.spyOn(window, "matchMedia").mockReturnValue({ matches: reduzir, addEventListener: vi.fn(), removeEventListener: vi.fn() } as unknown as MediaQueryList);
}

describe("Hero video loading", () => {
  it("prerenders only the poster, not an iframe", () => {
    const html = renderToString(<HeroVideo />);
    expect(html).toContain("hqdefault.jpg");
    expect(html).not.toContain("<iframe");
    expect(html).not.toContain("hero-familia-v3.webp");
  });

  it("loads the muted looping iframe after page load", () => {
    preferencia(false);
    vi.spyOn(document, "readyState", "get").mockReturnValue("loading");
    const { container } = render(<HeroVideo />);
    expect(container.querySelector("iframe")).toBeNull();
    act(() => window.dispatchEvent(new Event("load")));
    const url = new URL(container.querySelector("iframe")!.src);
    expect(url.origin).toBe("https://www.youtube-nocookie.com");
    expect(url.searchParams.get("autoplay")).toBe("1");
    expect(url.searchParams.get("mute")).toBe("1");
    expect(url.searchParams.get("loop")).toBe("1");
    expect(url.searchParams.get("playlist")).toBe("nP6xHnbZyaU");
  });

  it("keeps the poster for reduced motion until Play, without autoplay", () => {
    preferencia(true);
    const { container } = render(<HeroVideo />);
    act(() => window.dispatchEvent(new Event("load")));
    expect(container.querySelector("iframe")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reproduzir vídeo de apresentação da Clean Dent" }));
    expect(new URL(container.querySelector("iframe")!.src).searchParams.get("autoplay")).toBe("0");
  });
});