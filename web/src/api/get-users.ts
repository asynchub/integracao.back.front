import { api } from "../lib/axios"

export interface CreateUserResponse {
  id: string
  name: string
  email: string
  phone: string
}[]

export async function getUsers() {
  const response = await api.get<CreateUserResponse[]>('/users')

  return response.data
}