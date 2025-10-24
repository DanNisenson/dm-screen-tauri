import { BattlesListPage } from "@/battles/pages/BattlesListPage";
import CharactersPage from "@/characters/2_infra/ui/pages/CharactersPage";
import MonstersPage from "@/monsters/ui/pages/MonstersPage";
import { Angry, Smile, Swords } from "lucide-react";

export const PAGES = {
    characters: {
        title: "Characters",
        component: <CharactersPage />,
        icon: Smile,
    },
    monsters: {
        title: "Monsters",
        component: <MonstersPage />,
        icon: Angry,
    },
    fights: {
        title: "Fights",
        component: <BattlesListPage />,
        icon: Swords,
    },
};
export type Page = keyof typeof PAGES;
