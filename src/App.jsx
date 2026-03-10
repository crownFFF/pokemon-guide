import { useEffect } from "react"
import { usePokemonStore } from "./stores/pokemonStore"
import PokemonCard from "./component/PokemonCard"
import {
  PokemonCardSkeletion,
  PokemonDetailSkeletion,
} from "./component/Skeleton"
import PokemonDetail from "./component/PokemonDetail"
import Pagination from "./component/Pagination"

const App = () => {
  const { pokemons, loading, error, fetchInitial, pokemonId, selectPokemon } =
    usePokemonStore()
  useEffect(() => {
    fetchInitial()
  }, [fetchInitial])

  return (
    <>
      <main>
        {error && <p className="error">ERROR:{error}</p>}
        {loading && !pokemons[0] && <PokemonCardSkeletion count={21} />}
        {pokemons[0] &&
          pokemons.map((pokemon, index) => (
            <PokemonCard
              pokemon={pokemon}
              key={pokemon.id}
              selectPokemon={selectPokemon}
              index={index}
            />
          ))}
        <Pagination/>
      </main>
      <aside>
        {error && (
          <article className="error">
            <p>ERROR:{error}</p>
          </article>
        )}
        {loading && !pokemons[0] && <PokemonDetailSkeletion />}
        {pokemons[0] && (
          <PokemonDetail pokemonId={pokemonId} pokemons={pokemons} />
        )}
      </aside>
    </>
  )
}

export default App
