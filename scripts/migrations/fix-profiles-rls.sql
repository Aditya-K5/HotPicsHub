-- ==========================================================
-- FIX: Drop Insecure RLS Self-Update Policy on Profiles
-- Run this in your Supabase SQL Editor immediately
-- ==========================================================

-- 1. Drop any policy allowing users to update public.profiles directly.
-- Direct client updates bypass column restrictions and allow users
-- to escalate themselves to role = 'admin'.
DROP POLICY IF EXISTS "Users can update their own profile fields" ON public.profiles;
DROP POLICY IF EXISTS "Users can update their own profile" ON public.profiles;

-- 2. Confirm RLS is enabled on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Confirm only SELECT policies remain for users
-- (Users can view their own profile, Admins can view all)
-- Profile updates are handled securely by server-side actions.
