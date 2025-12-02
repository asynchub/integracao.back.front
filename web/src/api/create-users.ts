import { api } from "../lib/axios"

interface CreateUserRequest {
  name: string
  email: string
  phone: string
}

export async function createUser({ name, email, phone }: CreateUserRequest) {
  await api.post('/users', {
    name,
    email,
    phone
  })
}