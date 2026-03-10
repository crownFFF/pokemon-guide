import { usePokemonStore } from "../stores/pokemonStore"

const PAGE_SIZE = 5
const Pagination = () => {
  const { loading, page, totalPages, nextPage, prevPage, goToPage } =
    usePokemonStore()
  const half = Math.floor(PAGE_SIZE / 2)
  let startPage = page - half
  let endPage = page + half
  if (startPage < 1) {
    endPage += 1 - startPage
    startPage = 1
  }
  if (endPage > totalPages) {
    startPage -= endPage - totalPages
    endPage = totalPages
  }
  startPage = Math.max(startPage, 1)
  const pages = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  )

  return (
    <>
      <section className="pagination">
        <button
          className="page"
          onClick={() => {
            goToPage(1)
          }}
          disabled={page === 1 || loading}
        >
          first
        </button>
        <button
          className="page"
          onClick={prevPage}
          disabled={page === 1 || loading}
        >
          prev
        </button>
        <div>
          {pages.map((p, i) => (
            <button
              key={p}
              onClick={() => {
                goToPage(p)
              }}
              disabled={p === page || loading}
              className={`number ${p === page ? "active" : ""} ${
                loading ? "loading" : ""
              }`}
            >
              {p}
            </button>
          ))}
        </div>
        <button
          className="page"
          onClick={nextPage}
          disabled={page === totalPages || loading}
        >
          next
        </button>
        <button
          className="page"
          onClick={() => {
            goToPage(totalPages)
          }}
          disabled={page === totalPages || loading}
        >
          last
        </button>
      </section>
    </>
  )
}

export default Pagination
