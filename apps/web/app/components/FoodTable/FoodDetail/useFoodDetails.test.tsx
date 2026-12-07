// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { useFoodDetails } from "./useFoodDetails";

const DETAILS_URL = "http://localhost/api/foods/:slug/details";
const server = setupServer();

// Node's fetch can't resolve the hook's relative "/api/..." URL, so give it the origin the mock server answers on.
// The wrapper must go around the fetch the mock server installs, so it is saved after listen().
const originalFetch = globalThis.fetch;
let mockedFetch: typeof fetch;

beforeAll(() => {
  server.listen({ onUnhandledFrame: "error" });
  mockedFetch = globalThis.fetch;
  globalThis.fetch = (input, init) => mockedFetch(new URL(String(input), "http://localhost"), init);
});

afterEach(() => server.resetHandlers());

afterAll(() => {
  server.close();
  globalThis.fetch = originalFetch;
});

// No retries, so a failing response shows up as an error straight away.
function renderDetailsHook(slug: string) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={client}>{children}</QueryClientProvider>
  );

  return renderHook(() => useFoodDetails(slug), { wrapper });
}

describe("useFoodDetails", () => {
  it("returns the details the API sends", async () => {
    server.use(http.get(DETAILS_URL, () => HttpResponse.json({ notes: "Grown in Spain", sources: [] })));
    const { result } = renderDetailsHook("tomato");

    await waitFor(() => expect(result.current.details).not.toBeNull());
    expect(result.current.details?.notes).toBe("Grown in Spain");
    expect(result.current.loadError).toBeNull();
  });

  it("reports the failure when the API answers with an error", async () => {
    server.use(http.get(DETAILS_URL, () => new HttpResponse(null, { status: 500 })));
    const { result } = renderDetailsHook("tomato");

    await waitFor(() => expect(result.current.loadError).toContain("HTTP 500"));
    expect(result.current.details).toBeNull();
  });
});
