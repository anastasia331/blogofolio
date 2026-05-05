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