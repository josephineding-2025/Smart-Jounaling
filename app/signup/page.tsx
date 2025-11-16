import { SignupForm } from '@/components/signup-form'

export default function SignupPage() {
  return (
    <main className="magical-gradient min-h-screen flex flex-col items-center justify-center px-4 py-8 bg-background">
      <div className="mb-8 text-center">
        <h2 className="font-bold mb-2 text-primary-foreground leading-7 text-3xl tracking-wide">Smart Journal</h2>
        <p className="text-secondary-foreground font-serif tracking-widest">Your personal journaling companion</p>
      </div>
      <SignupForm />
    </main>
  )
}
