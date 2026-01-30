import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {},
      },
    }
  )

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Check for workspace
  const { data: memberships } = await supabase
    .from('workspace_members')
    .select('workspace_id, workspaces(name)')
    .eq('user_id', user.id)

  const hasWorkspace = memberships && memberships.length > 0

  // If no workspace and not on onboarding, redirect
  // We can't check pathname easily in layout server component without headers hack, 
  // but we can pass a prop or just let the page handle it.
  // Actually, Middleware handles auth, but not "has workspace" logic. 
  // We'll let the children render, but the Sidebar might be empty.
  
  return (
    <div className="flex min-h-screen">
      {hasWorkspace && (
        <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col">
          <div className="font-bold text-lg mb-8">SynSupport</div>
          <nav className="space-y-2 flex-1">
            <Link href="/app"><Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800">Dashboard</Button></Link>
            <Link href="/app/sources"><Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800">Sources</Button></Link>
            <Link href="/app/domain-packs"><Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800">Domain Packs</Button></Link>
            <Link href="/app/generate"><Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800">Generate</Button></Link>
            <Link href="/app/bottest"><Button variant="ghost" className="w-full justify-start text-white hover:text-white hover:bg-gray-800">Bot Evaluation</Button></Link>
          </nav>
          <div className="text-sm text-gray-400">
            {user.email}
          </div>
        </aside>
      )}
      <main className="flex-1 bg-gray-50 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}
