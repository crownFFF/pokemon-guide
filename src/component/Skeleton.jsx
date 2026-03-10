export const PokemonCardSkeletion = ({ count }) => {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <article className="skeleton" key={i}>
          <section className="name">Loading</section>
          <section className="id" />
          <section className="img" />
          <section className="info" />
        </article>
      ))}
    </>
  )
}

export const PokemonDetailSkeletion = () => {
  return (
    <>
      <article className="skeleton">
        <section className="id" />
        <div>
          <section className="name">
            <p>loading</p>
          </section>
          <section className="img" />
        </div>
        <section className="info" />
      </article>
    </>
  )
}
