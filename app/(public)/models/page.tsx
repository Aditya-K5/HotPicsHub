import { redirect, RedirectType } from 'next/navigation'

export default function ModelsPage() {
  redirect('/pornstar', RedirectType.replace)
}
