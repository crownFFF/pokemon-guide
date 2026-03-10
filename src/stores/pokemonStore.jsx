import { create } from "zustand"

const getData = async url => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to load list")
  const data = await res.json()
  return data
}
const getDetailData = async data => {
  const detailRequests = data.results.map(d =>
    fetch(d.url).then(r => {
      if (!r.ok) throw new Error("Failed to load list")
      return r.json()
    })
  )
  const detailData = await Promise.all(detailRequests)
  return detailData
}

const BASE_URL =
  import.meta.env.VITE_POKEAPI_BASE_URL || "https://pokeapi.co/api/v2/pokemon"

export const usePokemonStore = create((set, get) => ({
  pokemons: [],
  loading: false,
  error: null,
  // next
  nextUrl: BASE_URL,
  hasMore: true,

  // page
  page: 1,
  pageSize: 21,
  total: 0,
  totalPages: 0,

  pokemonId: 0,
  selectPokemon: id => set({ pokemonId: id }),

  // 分頁
  fetchPage: async (targetPage = 1) => {
    const { pageSize, pokemonId } = get()
    const safePage = Math.max(targetPage, 1)

    const offset = (safePage - 1) * pageSize
    const url = `${BASE_URL}?offset=${offset}&limit=${pageSize}`

    try {
      set({
        loading: true,
        error: null,
      })
      const data = await getData(url)
      const detailData = await getDetailData(data)

      const total = data.count
      const totalPages = Math.ceil(total / pageSize)

      set({
        pokemons: detailData,
        page: safePage,
        loading: false,
        error: null,
        total: total,
        totalPages: totalPages,
        pokemonId: 0,
      })
    } catch (error) {
      set({
        loading: false,
        error: error.message ?? "Unknown error",
      })
    }
  },
  // 初始
  fetchInitial: async () => {
    // 滾動
    // try {
    //   set({
    //     loading: true,
    //     error: null,
    //     pokemons: [],
    //     nextUrl: BASE_URL,
    //     hasMore: true,
    //   })
    //   const data = await getData(BASE_URL)
    //   const detailRequests = data.results.map(d =>
    //     fetch(d.url).then(r => {
    //       if (!r.ok) throw new Error("Failed to load list")
    //       return r.json()
    //     })
    //   )

    //   const detailData = await Promise.all(detailRequests)
    //   set({
    //     pokemons: detailData,
    //     loading: false,
    //     nextUrl: data.next,
    //     hasMore: Boolean(data.next),
    //   })
    // } catch (error) {
    //   console.error(error)
    //   set({
    //     error: error.message ?? "Unknow error",
    //     loading: false,
    //     hasMore: false,
    //   })
    // }
    // 分頁
    await get().fetchPage(1)
  },
  // 更多(滾動)
  fetchMore: async () => {
    const { nextUrl, loading, hasMore } = get()
    if (!nextUrl || loading || !hasMore) return
    try {
      set({
        loading: true,
        error: null,
      })
      const data = await getData(nextUrl)

      const detailData = await getDetailData(data)
      set(state => {
        return {
          pokemons: [...state.pokemons, ...detailData],
          loading: false,
          nextUrl: data.next,
          hasMore: Boolean(data.next),
        }
      })
    } catch (error) {
      set({
        error: error.message ?? "Unknown error",
        loading: false,
        hasMore: false,
      })
    }
  },
  // 下頁
  nextPage: async () => {
    const { page, fetchPage, loading, totalPages } = get()
    if (loading) return
    if (page >= totalPages) return
    await fetchPage(page + 1)
  },
  // 上頁
  prevPage: async () => {
    const { page, fetchPage, loading } = get()
    if (loading) return
    if (page <= 1) return
    await fetchPage(page - 1)
  },
  // 指定頁
  goToPage: async targetPage => {
    const { totalPages, fetchPage, loading } = get()
    if (loading) return
    const p = Math.min(Math.max(targetPage, 1), totalPages || targetPage)
    await fetchPage(p)
  },
}))
