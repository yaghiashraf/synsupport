import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export default async function DomainPackEditor({ params }: { params: { id: string } }) {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const { data: pack } = await supabase.from('domain_packs').select('*').eq('id', params.id).single()

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Edit: {pack.name}</h1>
        <Button>Save Changes</Button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <div>
          <Label>Intents (JSON)</Label>
          <Textarea className="h-40 font-mono" defaultValue={JSON.stringify(pack.intents_json, null, 2)} />
        </div>
        <div>
          <Label>Policies (JSON)</Label>
          <Textarea className="h-40 font-mono" defaultValue={JSON.stringify(pack.policy_rules_json, null, 2)} />
        </div>
        <div>
          <Label>Personas (JSON)</Label>
          <Textarea className="h-40 font-mono" defaultValue={JSON.stringify(pack.personas_json, null, 2)} />
        </div>
      </div>
    </div>
  )
}
