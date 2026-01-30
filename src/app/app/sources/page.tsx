import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { addUrlSource } from './actions'
import Link from 'next/link'

export default async function SourcesPage() {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const { data: { user } } = await supabase.auth.getUser()
  // Assuming user has workspace (Layout handles this mostly, but good to be safe)
  // We need workspaceId. We can get it from member query again or pass via context/url.
  // For MVP, re-fetching.
  const { data: members } = await supabase.from('workspace_members').select('workspace_id').eq('user_id', user?.id).single()
  const workspaceId = members?.workspace_id

  const { data: sources } = await supabase.from('sources').select('*').eq('workspace_id', workspaceId)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Knowledge Sources</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
            <CardHeader><CardTitle>Add New Source</CardTitle></CardHeader>
            <CardContent>
                <form action={addUrlSource} className="flex gap-2">
                    <input type="hidden" name="workspaceId" value={workspaceId} />
                    <Input name="url" placeholder="https://docs.example.com" required />
                    <Button type="submit">Crawl URL</Button>
                </form>
                <div className="mt-4 text-sm text-muted-foreground">
                    Supports public documentation pages.
                </div>
            </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>Existing Sources</CardTitle></CardHeader>
            <CardContent>
                {sources && sources.length > 0 ? (
                    <ul className="space-y-2">
                        {sources.map(s => (
                            <li key={s.id} className="border p-2 rounded flex justify-between items-center">
                                <span className="font-medium">{s.type.toUpperCase()}</span>
                                <span className="text-sm text-gray-500">{s.status}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted-foreground">No sources connected.</p>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  )
}
