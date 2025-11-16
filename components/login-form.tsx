'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { useRouter } from 'next/navigation'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch('http://localhost:8080/user/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email,
          password,
        }),
      })

      const message = await response.text()

      if (message.includes('Login successful')) {
        setSuccess(message)
        setTimeout(() => router.push('/dashboard'), 1500)
      } else if (message.includes('Email does not exist')) {
        setError('Email does not exist!')
      } else if (message.includes('Incorrect password')) {
        setError('Incorrect password!')
      } else {
        setError(message)
      }
    } catch (err) {
      setError('Connection error. Please try again.')
      console.error('[v0] Login error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-0 shadow-lg bg-input space-y-0">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold my-5 mb-1.5 text-popover-foreground">Welcome Back !</h1>
        <p className="text-sm text-card-foreground opacity-80">Sign in to your journal</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 px-5">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-full text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-full text-sm">
            {success}
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium text-card-foreground">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-background placeholder:text-muted-foreground text-card-foreground border-0 rounded-full py-2 px-5"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium text-card-foreground">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-background placeholder:text-muted-foreground text-card-foreground rounded-full py-2 px-5"
          />
        </div>

        <div className="flex justify-center pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="w-full text-primary-foreground hover:bg-popover-foreground/90 font-medium bg-card-foreground rounded-full py-2"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </div>
      </form>

      <div className="text-center text-sm pb-5">
        <span className="text-muted-foreground">Don't have an account? </span>
        <Link
          href="/user/signup"
          className="font-medium text-primary hover:underline hover:text-popover-foreground"
        >
          Sign up
        </Link>
      </div>
    </Card>
  )
}
