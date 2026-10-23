'use client'

import { useState } from 'react'
import { Pencil } from 'lucide-react'
import { UserEditImageModal, type EditableImage, type CategoryOption } from '@/components/user-edit-image-modal'

interface PhotoOwnerEditButtonProps {
  image: EditableImage
  categories?: CategoryOption[]
}

export function PhotoOwnerEditButton({ image, categories = [] }: PhotoOwnerEditButtonProps) {
  const [open, setOpen] = useState(false)
  const [currentImage, setCurrentImage] = useState<EditableImage>(image)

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
