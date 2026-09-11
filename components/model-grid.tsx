'use client'

import { ModelCard, type ModelCardData } from '@/components/model-card'
import { User } from 'lucide-react'

export function ModelGrid({ models }: { models: ModelCardData[] }) {
  if (models.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-background py-20 text-center">
        <span className="grid size-12 place-items-center rounded-lg bg-muted">
          <User className="size-5 text-muted-foreground" />
        </span>
        <div>
          <p className="font-medium">No models yet</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Models will appear here once they're created in the admin panel.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      className="grid gap-3 md:gap-4"
      style={{
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
      }}
    >
      {models.map((model) => (
        <ModelCard key={model.id} model={model} />
      ))}
    </div>
  )
}
