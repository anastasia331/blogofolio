export type User = {
  id: number
  name: string
  avatarUrl?: string
  info?: string
  status?: string
}

export type UserState = {
  currentUser: User | null
}
export type Article = {
  id: number
  title: string
  summary: string
  imageUrl: string
  publishedAt: string
  newsSite: string
  url: string
}

export type ArticleState = {
  items: Article[]
  loading: boolean
  error: string | null

}

export type SpaceArticle = {
  id: number
  title: string
  summary: string
  image_url: string
  published_at: string
  news_site: string
  url: string
}

