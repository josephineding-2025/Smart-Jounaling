import { LoginForm } from '@/components/login-form'

export default function LoginPage() {
  return (
    <main className="magical-gradient min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-background">
      <div className="mb-8 text-center">
        <h2 className="font-bold mb-2 text-background text-3xl">Smart Journal</h2>
        <p className="text-secondary-foreground font-serif tracking-widest">Reflect. Write. Grow.</p>
      </div>
      <LoginForm />
    </main>
  )
}
