import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'mock-key',
})

export async function generateConversation(scenario: any, domainPack: any) {
  if (!process.env.OPENAI_API_KEY) {
    // Return mock data if no key
    return {
      messages: [
        { role: 'user', content: 'Hi, I need help.' },
        { role: 'assistant', content: 'Sure, what is the issue?' }
      ],
      labels: { sentiment: 'neutral', resolution: 'unresolved' }
    }
  }

  const systemPrompt = `
    You are a customer support simulation engine.
    Generate a conversation between a Customer and an Agent based on the following scenario:
    ${JSON.stringify(scenario)}
    
    Adhere to these policies:
    ${JSON.stringify(domainPack.policy_rules_json)}

    Customer Persona: ${JSON.stringify(domainPack.personas_json[0] || 'neutral')}
    
    Output JSON format: { "messages": [], "labels": {} }
  `

  const completion = await openai.chat.completions.create({
    messages: [{ role: 'system', content: systemPrompt }],
    model: 'gpt-4o', // or gpt-3.5-turbo
    response_format: { type: 'json_object' }
  })

  return JSON.parse(completion.choices[0].message.content || '{}')
}
