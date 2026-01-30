import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="px-6 py-4 flex items-center justify-between border-b">
        <div className="text-xl font-bold">SynSupport</div>
        <nav className="space-x-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/login">
            <Button>Get Started</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="py-20 text-center px-4">
          <h1 className="text-5xl font-extrabold tracking-tight mb-6">
            Synthetic Customer Support Data
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Generate privacy-safe, realistic support conversations. 
            Evaluate your chatbots with deterministic scenario testing.
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/login">
              <Button size="lg">Start Free Trial</Button>
            </Link>
            <Link href="#features">
              <Button variant="outline" size="lg">Learn More</Button>
            </Link>
          </div>
        </section>

        <section id="features" className="py-20 bg-gray-50 px-6">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold mb-2">Private by Design</h3>
              <p className="text-muted-foreground">
                Automatic PII redaction. We generate synthetic data based on your policies, 
                not your customer's raw PII.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold mb-2">Scenario DSL</h3>
              <p className="text-muted-foreground">
                Define deterministic test scenarios. Compile them into hundreds of 
                conversation variations.
              </p>
            </div>
            <div className="p-6 bg-white rounded-lg shadow-sm border">
              <h3 className="text-lg font-bold mb-2">Bot Evaluation</h3>
              <p className="text-muted-foreground">
                Run regression tests against your support bot. Track pass rates, 
                hallucinations, and policy adherence.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground border-t">
        &copy; 2026 SynSupport. All rights reserved.
      </footer>
    </div>
  )
}