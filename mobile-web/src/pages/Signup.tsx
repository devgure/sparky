import React, { useState } from 'react'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    alert('Signed up (stub)')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="w-80">
        <h2 className="text-lg font-bold mb-4">Create account</h2>
        <Input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <div className="mt-3">
          <Input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <div className="mt-4">
          <Button type="submit">Create account</Button>
        </div>
      </form>
    </div>
  )
}
