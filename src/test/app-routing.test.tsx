import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { getYearsOfExperience } from "@/components/portfolio/data";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});

describe("Career statistics", () => {
  it("counts completed years from October 2020", () => {
    expect(getYearsOfExperience(new Date(2026, 8, 30))).toBe(5);
    expect(getYearsOfExperience(new Date(2026, 9, 1))).toBe(6);
    expect(getYearsOfExperience(new Date(2027, 8, 30))).toBe(6);
  });
});
