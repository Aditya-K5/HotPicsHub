'use server'

import { createClient, createAdminClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { isUserAdmin } from '@/lib/auth-admin'

async function checkAdmin() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!isUserAdmin(user)) {
    throw new Error('Unauthorized')
  }
}

export async function createCategory(name: string, slug: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    const trimmedName = name.trim()

    // Check if category already exists (by slug) to avoid unique constraint errors
    const { data: existing, error: existingError } = await supabaseAdmin
      .from('categories')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()

    if (existingError) throw new Error(existingError.message)
    if (existing) {
      return { error: `Category “${existing.name}” already exists` }
    }

    const { data: category, error } = await supabaseAdmin
      .from('categories')
      .insert({ name: trimmedName, slug })
      .select()
      .single()

    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')
    return { success: true, category }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function deleteCategory(id: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()
    const { error } = await supabaseAdmin.from('categories').delete().eq('id', id)
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function createTag(name: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()

    // Tags are internal search metadata, so every tag is stored in one
    // canonical form: lowercase, trimmed, with internal whitespace collapsed
    // to single spaces. This keeps searches reliable ("Naruto" and "naruto"
    // are the same tag) and prevents duplicates.
    const normalizedName = name.trim().toLowerCase().replace(/\s+/g, ' ')
    if (!normalizedName) return { error: 'Tag name cannot be empty' }

    const slug = normalizedName.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    if (!slug) return { error: 'Tag must contain letters or numbers' }

    // Check if tag already exists (by slug — the canonical form, so
    // case/format variants of the same word resolve to the existing tag)
    const { data: existingTag, error: existingError } = await supabaseAdmin
      .from('tags')
      .select('*')
      .eq('slug', slug)
      .maybeSingle()
      
    if (existingError) throw new Error(existingError.message)
    
    if (existingTag) {
      return { success: true, tag: existingTag }
    }
    
    const { data: newTag, error } = await supabaseAdmin
      .from('tags')
      .insert({ name: normalizedName, slug })
      .select()
      .single()
      
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')
    return { success: true, tag: newTag }
  } catch (error: any) {
    return { error: error.message }
  }
}

export async function deleteTag(id: string) {
  try {
    await checkAdmin()
    const supabaseAdmin = await createAdminClient()
    const { error } = await supabaseAdmin.from('tags').delete().eq('id', id)
    if (error) throw new Error(error.message)
    revalidatePath('/admin/tags')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error.message }
  }
}
