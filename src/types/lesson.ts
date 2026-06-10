/** Lesson registry types — the manifest is the single source of truth. */

export interface TierInfo {
  id: string // 'tier0' … 'tier4'
  num: number
  title: string
  subtitle: string
}

export interface LessonMeta {
  /** Unique id, also the folder name: e.g. 'tier2/08-discriminated-unions'. */
  id: string
  slug: string // '08-discriminated-unions'
  tierId: string // 'tier2'
  title: string
  minutes: number // estimated reading+doing time
  /** Short real-world hooks shown on cards, e.g. ['API states', 'Redux actions']. */
  realWorldTags: string[]
}
