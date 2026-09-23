import { AuthForm } from '@/components/auth-form'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Register to HotPicsHub',
  description: 'Create a new HotPicsHub account.',
  alternates: {
    canonical: '/register',
  },
}

export default function RegisterPage() {
  return <AuthForm register />
}
