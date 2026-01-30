import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { startGeneration } from './actions'

export default async function GeneratePage() {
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
    <div className="max-w-xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Generate Synthetic Dataset</h1>

      <Card>
        <CardHeader>
          <CardTitle>Configuration</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={startGeneration} className="space-y-4">
            <input type="hidden" name="workspaceId" value={workspaceId} />
            
            <div className="space-y-2">
              <Label>Domain Pack</Label>
              <Select name="domainPackId" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select a pack" />
                </SelectTrigger>
                <SelectContent>
                  {packs?.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Number of Conversations</Label>
              <Input type="number" name="count" defaultValue="10" min="1" max="100" />
            </div>

            <Button type="submit" className="w-full">Start Generation</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
