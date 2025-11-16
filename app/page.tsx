'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { motion, useInView } from "framer-motion"
import { useRef } from 'react'

export default function Home() {
  const contentRef = useRef(null)
  const isInView = useInView(contentRef, { once: true, margin: '-100px' })

  return (
    <main className="min-h-screen flex flex-col items-center justify-start magical-gradient relative overflow-x-hidden">

      <div className="text-center space-y-8 mb-20">
        <div className="space-y-3">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}

          className="font-bold text-center text-background font-sans mt-60 text-6xl tracking-wider leading-9"
          >Smart Journal
        </motion.div>

        <div className="h-screen" />


        <div className="fixed bottom-10 animate-bounce text-background text-sm opacity-70 z-50">
        ↓ Scroll to explore
        </div>

          
          <div ref={contentRef} className="mt-60 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="text-xl font-serif text-background opacity-80 tracking-widest my-0 mb-0"
        >
          Your personal journaling companion for mindfulness and self-reflection
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className="flex gap-4 justify-center">
          <Button asChild className="text-primary-foreground hover:bg-accent/90 bg-primary border-0 border-solid border-b border-r border-card-foreground shadow-lg my-20">
            <Link href="/login">Sign In</Link>
          </Button>
          <Button asChild variant="default" className="hover:bg-border/90 shadow-lg bg-background text-primary border-b border-r border-card-foreground my-0 py-0 mb-20 mt-20">
            <Link href="/signup">Sign Up</Link>
          </Button>
        </motion.div>
        </div>
      </div>
      </div>
    </main>
  )
}
