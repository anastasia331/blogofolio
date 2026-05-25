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

export type LoadArticlesArgs = {
  limit?: number
  start?: number
  order?: string
  category?: string
}

export type NewsPeriod = 'all' | 'day' | 'week' | 'month' | 'range'
export type NewsCategory = 'space' | 'general' | 'technology' | 'business' | 'sports'

export type SortingProps = {
  sortOrder: string
  onSortChange: (value: string) => void
  period: string
  onPeriodChange: (value: string) => void
  fromDate: string
  toDate: string
  onFromDateChange: (value: string) => void
  onToDateChange: (value: string) => void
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
export type PaginationProps = {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export type SignUpData = {
  username: string
  email: string
  password: string
  re_password: string
}
export type ActivationData = {
  uid: string
  token: string
}
export type SignInData = {
  email: string
  password: string
}
export type FormFieldProps = {
  id: string
  label: string
  type: string
  value: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export type NewsCardProps = {
  article: Article
}
export type GNewsArticle = {
  title?: string
  description?: string
  content?: string
  image?: string
  publishedAt?: string
  url?: string
  source?: { name?: string }
}