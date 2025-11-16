'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { useRouter } from 'next/navigation'

export function SignupForm() {
  const [email, setEmail] = useState('')
  const [displayName, setDisplayName] = useState('')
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
      const response = await fetch('http://localhost:8080/user/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email,
          displayName,
          password,
        }),
      })

      const message = await response.text()

      if (message.includes('Sign up successful')) {
        setSuccess(message)
        setTimeout(() => router.push('/user/login'), 1500)
      } else if (message.includes('Email already exists')) {
        setError('Email already exists!')
      } else {
        setError(message)
      }
    } catch (err) {
      setError('Connection error. Please try again.')
      console.error('[v0] Signup error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md border-0 shadow-lg bg-input space-y-0">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold text-popover-foreground mt-5 mb-1.5">Get Started</h1>
        <p className="text-sm text-card-foreground opacity-65">Create your journal account</p>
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
            placeholder="youremail@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full placeholder:text-muted-foreground leading-7 opacity-100 text-foreground bg-white rounded-full px-5"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="displayName" className="text-sm font-medium text-card-foreground">
            Display Name
          </Label>
          <Input
            id="displayName"
            type="text"
            placeholder="Your name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            className="w-full text-foreground placeholder:text-muted-foreground bg-white rounded-full px-5"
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
            className="w-full text-foreground placeholder:text-muted-foreground bg-white rounded-full px-5"
          />
        </div>

        <div className="flex justify-center pt-2">
          <Button
            type="submit"
            disabled={loading}
            className="w-full text-accent-foreground hover:bg-popover-foreground/90 font-medium bg-card-foreground rounded-full py-2"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>
        </div>
      </form>

      <div className="text-center text-sm pb-5">
        <span className="text-muted-foreground">Already have an account? </span>
        <Link
          href="/user/login"
          className="font-medium text-primary hover:underline hover:text-popover-foreground"
        >
          Sign in
        </Link>
      </div>
    </Card>
  )
}
