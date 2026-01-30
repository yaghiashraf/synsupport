import * as cheerio from 'cheerio'
import { redactText } from './redaction'
import { createClient } from './supabase'

export async function ingestUrl(url: string, workspaceId: string, sourceId: string, supabase: any) {
  try {
    const res = await fetch(url)
    const html = await res.text()
    const $ = cheerio.load(html)
    
    // Remove scripts, styles
    $('script').remove()
    $('style').remove()
    $('nav').remove()
    $('footer').remove()

    const title = $('title').text() || url
    const rawText = $('body').text().replace(/\s+/g, ' ').trim()
    const redactedText = redactText(rawText)

    await supabase.from('kb_documents').insert({
      workspace_id: workspaceId,
      source_id: sourceId,
      title,
      url,
      raw_text: null, // Privacy by default
      redacted_text: redactedText
    })

    await supabase.from('sources').update({ status: 'active' }).eq('id', sourceId)

  } catch (error) {
    console.error('Ingestion failed', error)
    await supabase.from('sources').update({ status: 'error' }).eq('id', sourceId)
  }
}
