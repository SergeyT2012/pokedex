import type { State } from "./state.ts"

export async function CommandPokedex(state: State, ...args: string[])  {
    const pokemons = state.caughtPokemon
    let names = []
    console.log("Your Pokedex:")
    for (let pokemon in pokemons){
        console.log(`- ${pokemon}`)
    }
}