'use client'

import { useState, useEffect } from 'react'
import { Pencil } from 'lucide-react'
import { UserEditImageModal, type EditableImage, type CategoryOption } from '@/components/user-edit-image-modal'
import { createClient } from '@/lib/supabase/client'

interface PhotoOwnerEditButtonProps {
  image: EditableImage
  categories?: CategoryOption[]
  creatorId?: string | null
}

export function PhotoOwnerEditButton({ image, categories = [], creatorId }: PhotoOwnerEditButtonProps) {
  const [open, setOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState<EditableImage>(image)
  const [canEdit, setCanEdit] = useState(false)

  useEffect(() => {
    let isMounted = true
    const supabase = createClient()
    async function checkOwnership() {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (!isMounted || !session?.user) return
        if (creatorId && session.user.id === creatorId) {
          setCanEdit(true)
          return
        }
        const role = session.user.user_metadata?.role || session.user.app_metadata?.role
        if (role === 'admin') {
          setCanEdit(true)
          return
        }
        const { data } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', session.user.id)
          .single()
        if (isMounted && data?.role === 'admin') {
          setCanEdit(true)
        }
      } catch {}
    }
    checkOwnership()
    return () => {
      isMounted = false
    }
  }, [creatorId])

  if (!canEdit) return null

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/20 hover:border-primary/50 shadow-sm"
        title="Edit photo details (Owner only)"
        aria-label="Edit photo details"
      >
        <Pencil className="size-3.5" />
        <span>Edit Photo</span>
      </button>

      <UserEditImageModal
        open={open}
        image={currentImage}
        categories={categories}
        onClose={() => setOpen(false)}
        onSuccess={(updated) => {
          setCurrentImage(updated)
        }}
      />
    </>
  )
}
