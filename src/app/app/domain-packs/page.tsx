import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function DomainPacksPage() {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const { data: { user } } = await supabase.auth.getUser()
  const { data: members } = await supabase.from('workspace_members').select('workspace_id').eq('user_id', user?.id).single()
  const workspaceId = members?.workspace_id

  const { data: packs } = await supabase.from('domain_packs').select('*').eq('workspace_id', workspaceId)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Domain Packs</h1>
        <Button>Create New Pack</Button> 
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packs?.map(pack => (
          <Link key={pack.id} href={`/app/domain-packs/${pack.id}`}>
            <Card className="hover:bg-gray-50 cursor-pointer transition">
              <CardHeader>
                <CardTitle>{pack.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{pack.description || 'No description'}</p>
                <div className="mt-4 flex gap-2 text-xs">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {Array.isArray(pack.intents_json) ? pack.intents_json.length : 0} Intents
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
