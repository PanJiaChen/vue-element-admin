export function isChunkError(error) {
  return error && (error.name === 'ChunkLoadError' ||
    error.code === 'CSS_CHUNK_LOAD_FAILED' ||
    /^Loading (?:CSS )?chunk .+ failed/i.test(error.message))
}

// Wrap the lazy imports once, before Vue Router builds its route records.
// Retrying the import keeps the original navigation and the current page alive.
export function withChunkRetry(routes) {
  return routes.map(route => {
    const copy = { ...route }
    const load = route.component
    if (typeof load === 'function' && load.cid === undefined && load.length === 0) {
      copy.component = (...args) => {
        const result = load(...args)
        if (!result || typeof result.catch !== 'function') return result
        return result.catch(error => {
          if (!isChunkError(error)) throw error
          return load(...args)
        })
      }
    }
    if (route.children) copy.children = withChunkRetry(route.children)
    return copy
  })
}
