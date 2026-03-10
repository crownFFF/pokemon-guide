import { useCallback, useMemo } from "react"

export default ({ pokemon, selectPokemon, index }) => {
  const colors = useMemo(
    () => pokemon.types.map(t => t.type.name),
    [pokemon.types]
  )
  const handleMove = useCallback(e => {
    const card = e.currentTarget.getBoundingClientRect()
    const pos = (e.clientX - card.left) / card.width
    const x = ((pos - 0.5) * 20).toFixed(2)
    e.currentTarget.style = `--per:${x}%;`
  }, [])
  return (
    <article
      className="pokemonCard"
      data-type1={colors[0]}
      data-type2={colors[1] ?? colors[0]}
      onClick={() => {
        selectPokemon(index)
      }}
      onMouseMove={handleMove}
    >
      <section className="name">
        <p>{pokemon?.name}</p>
      </section>
      <section className="id">
        <p>{pokemon?.id}</p>
      </section>
      <section className="img">
        {pokemon.sprites.front_default ? (
          <img src={pokemon.sprites.front_default} alt="" />
        ) : (
          <p>???</p>
        )}
      </section>
      <section className="info">
        <span className="types">
          {pokemon?.types.map((type, index) => (
            <p key={index} className={type.type.name}>
              {type.type.name}
            </p>
          ))}
        </span>
        <span className="body">
          {pokemon?.weight ? <p>{pokemon.weight / 10} kg</p> : <p>???</p>}
          {pokemon?.height ? <p>{pokemon.height / 10} m</p> : <p>???</p>}
        </span>
      </section>
      <section className="shiny" />
    </article>
  )
}
