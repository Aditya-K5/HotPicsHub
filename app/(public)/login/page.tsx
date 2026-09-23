import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Login to HotPicsHub',
  description: 'Sign in to your HotPicsHub account.',
  alternates: {
    canonical: '/login',
  },
}

export default function LoginPage() {
  return <AuthForm />
}
