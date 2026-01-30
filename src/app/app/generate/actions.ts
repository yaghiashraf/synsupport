'use server'

import { createClient } from '@/lib/supabase' // Use server client logic
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { generateConversation } from '@/lib/generator'
import { redirect } from 'next/navigation'

function getClient() {
  const cookieStore = cookies()
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )
}

export async function startGeneration(formData: FormData) {
  const domainPackId = formData.get('domainPackId') as string
  const count = parseInt(formData.get('count') as string) || 10
  const workspaceId = formData.get('workspaceId') as string

  const supabase = getClient()

  // Create Dataset
  const { data: dataset, error } = await supabase.from('datasets').insert({
    workspace_id: workspaceId,
    domain_pack_id: domainPackId,
    name: `Generated Dataset - ${new Date().toLocaleString()}`,
    stats_json: { target_count: count }
  }).select().single()

  if (error) throw new Error(error.message)

  // Fetch Domain Pack
  const { data: pack } = await supabase.from('domain_packs').select('*').eq('id', domainPackId).single()

  // Generate Loop (Sync for MVP, should be Queue)
  // We'll do 1 just to prove it works, then async the rest? 
  // For the demo, we'll do 3 sync.
  
  const limit = Math.min(count, 3) 
  for (let i = 0; i < limit; i++) {
    // Pick a random intent/scenario
    const scenario = { intent: 'refund', reason: 'late_delivery' } // Mock selection
    const convo = await generateConversation(scenario, pack)
    
    await supabase.from('dataset_conversations').insert({
      dataset_id: dataset.id,
      conversation_json: convo.messages,
      labels_json: convo.labels
    })
  }

  redirect(`/app/datasets/${dataset.id}`)
}
