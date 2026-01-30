import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

export default async function DashboardPage() {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: memberships } = await supabase
    .from('workspace_members')
    .select('workspace_id')
    .eq('user_id', user.id)

  if (!memberships || memberships.length === 0) {
    redirect('/app/onboarding')
  }

  const workspaceId = memberships[0].workspace_id

  // Fetch Stats
  const { count: datasetCount } = await supabase.from('datasets').select('*', { count: 'exact', head: true }).eq('workspace_id', workspaceId)
  const { count: testRunCount } = await supabase.from('test_runs').select('*', { count: 'exact', head: true }).eq('workspace_id', workspaceId)

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Datasets Generated</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{datasetCount || 0}</div></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Test Runs</CardTitle></CardHeader>
          <CardContent><div className="text-2xl font-bold">{testRunCount || 0}</div></CardContent>
        </Card>
        <Card>
           <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Plan</CardTitle></CardHeader>
           <CardContent><div className="text-2xl font-bold">Free Trial</div></CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
        <Link href="/app/sources">
          <Button>Connect Data Source</Button>
        </Link>
        <Link href="/app/generate">
          <Button variant="secondary">Generate Dataset</Button>
        </Link>
      </div>
    </div>
  )
}
