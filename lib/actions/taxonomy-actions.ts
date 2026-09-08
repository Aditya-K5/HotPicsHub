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
    
    const trimmedName = name.trim()
    const slug = trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    
    // Check if tag already exists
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
      .insert({ name: trimmedName, slug })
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
