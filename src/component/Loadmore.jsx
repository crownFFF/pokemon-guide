import { useEffect, useRef } from "react"
import { usePokemonStore } from "../stores/pokemonStore"
import {PokemonCardSkeletion} from "./Skeleton"

export default () => {
  const { loading, hasMore, fetchMore } = usePokemonStore()
  const bottomRef = useRef(null)

  useEffect(() => {
    const target = bottomRef.current
    if (!target) return
    const observer = new IntersectionObserver(
      entries => {
        const [entry] = entries
        if (entry.isIntersecting) {
          fetchMore()
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 1.0,
      }
    )
    observer.observe(target)
    return () => {
      observer.unobserve(target)
      observer.disconnect()
    }
  }, [fetchMore])
  return (
    <article className="loadmore">
      {loading && <p>LOADING......</p>}
      <section className="loading">
        {loading && <PokemonCardSkeletion count={7} />}
        {!hasMore && !loading && <p>You've reached the end</p>}
      </section>
      {/* IntersectionObserver target */}
      <section ref={bottomRef} style={{ height: 1 }} />
    </article>
  )
}
