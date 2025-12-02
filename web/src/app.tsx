import { useEffect, useState, type FormEvent } from 'react'
import './App.css'
import { createUser } from './api/create-users'
import type { CreateUserResponse } from './api/get-users'

export function App() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [users, setUsers] = useState<CreateUserResponse[]>([])

  async function handleCreateUser(event: FormEvent) {
    event.preventDefault()

    await createUser({
      name, email, phone
    })

    getUsers()
    setName('')
    setEmail('')
    setPhone('')
  }

  async function getUsers() {
    const response = await fetch('http://localhost:3333/api/users')
    const data = await response.json()

    setUsers(data)
  }

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <div className='app'>
      <h1>Criar Usuário</h1>

      <form onSubmit={handleCreateUser} className='form'>
        <input onChange={e => setName(e.target.value)} value={name} type="text" placeholder='Nome' />
        <input onChange={e => setEmail(e.target.value)} value={email} type="email" placeholder='E-mail' />
        <input onChange={e => setPhone(e.target.value)} value={phone} type="tel" placeholder='Telefone' />
        <button type='submit'>Cadastrar</button>
      </form>


      <div className='table'>
        <table border={1}>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
              <th>Telefone</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
