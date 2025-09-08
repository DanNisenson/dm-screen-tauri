import CharactersPage from "@/characters/2_infra/ui/pages/CharactersPage";
import { Angry, Smile, Swords } from "lucide-react";

export const PAGES = {
    characters: {
        title: "Characters",
        component: <CharactersPage />,
        icon: Smile,
    },
    monsters: {
        title: "Monsters",
        component: <div>Monsters</div>,
        icon: Angry,
    },
    fights: {
        title: "Fights",
        component: <div>Fights</div>,
        icon: Swords,
    },
};
export type Page = keyof typeof PAGES;
