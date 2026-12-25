import type { Release } from '../../config/releaseData'
import { defineLoader } from 'vitepress'
import { getReleaseData } from '../../config/releaseData'

export interface AppRelease {
  stable: Release | null
  nightly: Release
}

declare const data: AppRelease
export { data }

export default defineLoader({
  async load(): Promise<AppRelease> {
    const { stableLatest, nightlyLatest } = await getReleaseData()

    return { stable: stableLatest, nightly: nightlyLatest }
  },
})
