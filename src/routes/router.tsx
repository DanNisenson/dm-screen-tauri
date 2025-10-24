import React from "react";
import { BattlesListPage } from "@/battles/pages/BattlesListPage";
import CharactersPage from "@/characters/2_infra/ui/pages/CharactersPage";
import MonstersPage from "@/monsters/ui/pages/MonstersPage";
import { BattlePage } from "@/battles/pages/BattlePage";

export type Route = {
  pattern: string; // e.g. "/battles/:id"
  render: (params: Record<string, string>) => React.ReactNode;
};

export const ROUTES: Route[] = [
  { pattern: "/characters", render: () => <CharactersPage /> },
  { pattern: "/monsters", render: () => <MonstersPage /> },
  { pattern: "/battles", render: () => <BattlesListPage /> },
  { pattern: "/battles/:id", render: ({ id }) => <BattlePage id={Number(id)} /> },
];

export function matchRoute(path: string): {
  render: (params: Record<string, string>) => React.ReactNode;
  params: Record<string, string>;
} {
  for (const r of ROUTES) {
    const keys: string[] = [];
    const rx = new RegExp(
      "^" +
        r.pattern.replace(/:([^/]+)/g, (_: string, k: string) => {
          keys.push(k);
          return "([^/]+)";
        }) +
        "$"
    );
    const m = path.match(rx);
    if (m) {
      const params = Object.fromEntries(keys.map((k, i) => [k, m[i + 1]]));
      return { render: r.render, params };
    }
  }
  return { render: () => <div>Not found</div>, params: {} };
}
