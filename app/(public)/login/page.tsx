import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login to GoonerHub',
  description: 'Sign in to your Gooner Hub account.',
  alternates: {
    canonical: '/login',
  },
}

export default function LoginPage() {
  return <AuthForm />
}
