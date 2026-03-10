import { useMemo } from "react"

export default ({ pokemonId, pokemons }) => {
  // const pokemon = pokemons.find(p => p.id === pokemonId)
  const pokemon = pokemons[pokemonId]
  const colors = useMemo(
    () => pokemon.types.map(t => t.type.name),
    [pokemon.types]
  )
  return (
    <article className="pokemonDetail" data-type1={colors[0]} data-type2={colors[1] ?? colors[0]}>
      <section className="id">
        <p>{pokemon.id}</p>
      </section>
      <div>
      <section className="name">
        <p>{pokemon.name}</p>
      </section>
      <section className="img">
        {pokemon.sprites.other["official-artwork"].front_default ? (
          <img
            src={pokemon.sprites.other["official-artwork"].front_default}
            alt=""
          />
        ) : (
          <p>???</p>
        )}
      </section>
      <section className="types">
        {pokemon.types.map((t, i) => (
          <p className={t.type.name} key={i}>
            <i className={`${t.type.name}_ic`} />
            {t.type.name}
          </p>
        ))}
      </section>
      </div>
      <div>
      <section className="abilities">
        <span className="title">Abilities</span>
        {pokemon.abilities.length ? (
          pokemon.abilities.map((a, i) => <p key={i}>{a.ability.name}</p>)
        ) : (
          <p>???</p>
        )}
      </section>
      <section className="bodyInfo">
        <span className="title">Weight & Height</span>
        {pokemon.weight ? <p>{pokemon.weight / 10} kg</p> : <p>???</p>}
        {pokemon.height ? <p>{pokemon.height / 10} m</p> : <p>???</p>}
      </section>
      <section className="stats">
        <span className="title">Stats</span>
        {pokemon.stats.map((s, i) => (
          <div
            className={s.stat.name}
            data-stats={s.stat.name}
            data-value={s.base_stat}
            key={i}
          >
            <span className="background" />
            <span
              className="value"
              style={{ "--v": `${((s.base_stat / 255) * 100).toFixed(2)}%` }}
            />
          </div>
        ))}
      </section>
      </div>
    </article>
  )
}
