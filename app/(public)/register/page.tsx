import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Register to GoonerHub',
  description: 'Create a new Gooner Hub account.',
  alternates: {
    canonical: '/register',
  },
}

export default function RegisterPage() {
  return <AuthForm register />
}
