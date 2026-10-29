import { NextResponse } from 'next/server'
import { getAdminUser } from '@/lib/admin-guard'
import { searchIafd, fetchPerformerBio, searchAndFetchPerformerBio } from '@/lib/services/iafd-service'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

export async function GET(request: Request) {
  const adminUser = await getAdminUser()
  if (!adminUser) {
    return NextResponse.json({ error: 'Unauthorized. Admin session required.' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query') || searchParams.get('q') || ''
  const urlOrId = searchParams.get('url') || searchParams.get('id') || ''
  const mode = searchParams.get('mode') || 'fetch' // 'fetch' | 'search'

  if (!query && !urlOrId) {
    return NextResponse.json(
      { error: 'Missing parameter: "query" or "url" required' },
      { status: 400 }
    )
  }

  try {
    // Direct URL/ID fetch
    if (urlOrId) {
      const bio = await fetchPerformerBio(urlOrId)
      if (!bio) {
        return NextResponse.json({ error: 'Performer bio could not be retrieved from IAFD' }, { status: 404 })
      }
      return NextResponse.json({ success: true, data: bio })
    }

    // Search only mode
    if (mode === 'search') {
      const results = await searchIafd(query)
      return NextResponse.json({ success: true, results })
    }

    // Fetch mode: search and fetch top match + include candidates
    const results = await searchIafd(query)
    if (results.length === 0) {
      return NextResponse.json(
        { error: `No performers found on IAFD matching "${query}"`, results: [] },
        { status: 404 }
      )
    }

    const topMatch = results[0]
    const bio = await fetchPerformerBio(topMatch.url)

    if (!bio) {
      return NextResponse.json(
        { error: `Found "${topMatch.name}" on IAFD but failed to parse bio details`, results },
        { status: 502 }
      )
    }

    return NextResponse.json({
      success: true,
      data: bio,
      selectedResult: topMatch,
      searchResults: results.slice(0, 8),
    })
  } catch (error: any) {
    console.error('[IAFD Route Error]', error)
    return NextResponse.json(
      { error: error.message || 'Internal error while contacting IAFD' },
      { status: 500 }
    )
  }
}
