import { getCharactersInvoke } from "../2_infra/http/characters.adapter";

export const getCharacters = async () => {
    return await getCharactersInvoke();
};
