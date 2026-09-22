# Security Guidelines & Policies

## 1. Environment Variables & Secret Sandboxing

### Critical Rules
- **Rule 1**: `SUPABASE_SERVICE_ROLE_KEY` must never be sent to the client.
- **Rule 2**: `CLOUDINARY_API_SECRET` must never be sent to the client.
- **Rule 3**: `ADMIN_USER_ID` must never be sent to the client.
- **Rule 4**: Never create `NEXT_PUBLIC_ADMIN_USER_ID`.
- **Rule 5**: Always use `import 'server-only'` in any server utility managing secrets.

### Environment Variable Separation
| Variable Name | Environment | Purpose | Visibility |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Client & Server | Supabase API endpoint | Public |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client & Server | Public Supabase anon key | Public |
| `SUPABASE_SERVICE_ROLE_KEY` | Server Only | High-privilege database operations | Private (Server only) |
| `ADMIN_USER_ID` | Server Only | Supabase user UUID authorized for admin access | Private (Server only) |
| `UPSTASH_REDIS_REST_URL` | Server Only | Upstash Redis REST endpoint | Private (Server only) |
| `UPSTASH_REDIS_REST_TOKEN` | Server Only | Upstash Redis Auth Token | Private (Server only) |
| `CLOUDINARY_CLOUD_NAME` | Client & Server | Cloudinary account name | Public |
| `CLOUDINARY_API_KEY` | Server Only | Cloudinary access key | Private (Server only) |
| `CLOUDINARY_API_SECRET` | Server Only | Cloudinary signing secret | Private (Server only) |

---

## 2. Admin Route Protection
Admin access is guarded at the network boundary and verified at the handler level:

```typescript
// lib/auth-admin.ts
import 'server-only'
import { createClient } from '@/lib/supabase/server'

export async function verifyAdminUser(): Promise<boolean> {
  const supabase = await createClient()
  const { data: { user }, error } = await supabase.auth.getUser()

  if (error || !user) {
    return false
  }

  return user.id === process.env.ADMIN_USER_ID
}
```

Never trust a client-sent role flag, header, or query param. Always verify `auth.uid()` against `ADMIN_USER_ID` using the cryptographic session cookie.
