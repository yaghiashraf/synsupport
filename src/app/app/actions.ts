'use server'

import { createClient } from '@/lib/supabase' // This should be server-client aware or I use createServerClient inside
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

function getClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
           // Mutations handled by middleware/actions mostly, but needed for refresh
        }
      }
    }
  )
}

export async function createWorkspace(formData: FormData) {
  const name = formData.get('name') as string
  const supabase = getClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) throw new Error('Not authenticated')

  // Create Workspace
  const { data: workspace, error } = await supabase
    .from('workspaces')
    .insert({ name, owner_id: user.id })
    .select()
    .single()

  if (error) throw new Error(error.message)

  // Add Member
  const { error: memberError } = await supabase
    .from('workspace_members')
    .insert({ workspace_id: workspace.id, user_id: user.id, role: 'admin' })

  if (memberError) throw new Error(memberError.message)

  // Redirect to dashboard
  redirect('/app')
}

export async function seedDemoData(workspaceId: string) {
  const supabase = getClient()
  // Seed Logic Here (Mocking for now)
  // Create Domain Pack
  const { data: dp, error } = await supabase.from('domain_packs').insert({
    workspace_id: workspaceId,
    name: 'E-commerce Demo',
    intents_json: [
      { id: 'refund', description: 'Customer wants a refund' },
      { id: 'status', description: 'Customer checks order status' }
    ]
  }).select().single()
  
  if (error) throw new Error(error.message)
  
  return dp
}
