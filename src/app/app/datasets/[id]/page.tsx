import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function DatasetPage({ params }: { params: { id: string } }) {
  const cookieStore = cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll() { return cookieStore.getAll() }, setAll() {} } }
  )

  const { data: dataset } = await supabase.from('datasets').select('*').eq('id', params.id).single()
  const { data: conversations } = await supabase.from('dataset_conversations').select('*').eq('dataset_id', params.id).limit(50)

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">{dataset.name}</h1>
        <Badge variant="outline">{conversations?.length} conversations</Badge>
      </div>

      <div className="space-y-4">
        {conversations?.map((convo: any) => (
          <Card key={convo.id}>
            <CardHeader className="py-3 bg-gray-50 border-b">
              <div className="flex justify-between">
                <span className="font-mono text-xs text-gray-500">{convo.id}</span>
                <Badge>{convo.labels_json?.sentiment || 'Neutral'}</Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-2">
              {convo.conversation_json.map((msg: any, idx: number) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}>
                    <p className="text-sm">{msg.content}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
