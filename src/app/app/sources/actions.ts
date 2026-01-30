'use server'

import { createClient } from '@/lib/supabase'
import { ingestUrl } from '@/lib/ingestion'
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'

function getClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )
}

export async function addUrlSource(formData: FormData) {
  const url = formData.get('url') as string
  const workspaceId = formData.get('workspaceId') as string
  
  const supabase = getClient()

  const { data: source, error } = await supabase.from('sources').insert({
    workspace_id: workspaceId,
    type: 'url',
    config_json: { url },
    status: 'pending'
  }).select().single()

  if (error) throw new Error(error.message)

  // Trigger Ingestion (awaiting for MVP simplicity, usually background job)
  // We need a Service Role client for ingestion if RLS blocks or we pass the user client?
  // The user client (getClient()) has RLS rights to insert kb_documents if they are member.
  await ingestUrl(url, workspaceId, source.id, supabase)
  
  redirect('/app/sources')
}
