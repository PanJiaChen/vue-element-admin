import { withChunkRetry } from '@/router/chunk-retry'

describe('route chunk retry', () => {
  it('recovers a nested route without mutating its definition', async() => {
    const page = {}
    const load = jest.fn()
      .mockRejectedValueOnce(new Error('Loading chunk 1 failed.'))
      .mockResolvedValueOnce(page)
    const child = { path: 'child', component: load }
    const routes = withChunkRetry([{ path: '/', children: [child] }])
    expect(load).not.toHaveBeenCalled()
    await expect(routes[0].children[0].component()).resolves.toBe(page)
    expect(load).toHaveBeenCalledTimes(2)
    expect(child.component).toBe(load)
  })

  it('propagates persistent failures after one retry', async() => {
    const error = Object.assign(new Error(), { code: 'CSS_CHUNK_LOAD_FAILED' })
    const load = jest.fn().mockRejectedValue(error)
    const [route] = withChunkRetry([{ component: load }])
    await expect(route.component()).rejects.toBe(error)
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('does not retry an application error', async() => {
    const error = new Error('module initialization failed')
    const load = jest.fn().mockRejectedValue(error)
    const [route] = withChunkRetry([{ component: load }])
    await expect(route.component()).rejects.toBe(error)
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('preserves Vue constructors and callback factories', () => {
    const constructor = Object.assign(() => {}, { cid: 0 })
    const factory = resolve => resolve({})
    const routes = withChunkRetry([{ component: constructor }, { component: factory }])
    expect(routes[0].component).toBe(constructor)
    expect(routes[1].component).toBe(factory)
  })
})
