'use client'

import { createWorkspace } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function OnboardingPage() {
  return (
    <div className="max-w-xl mx-auto mt-20">
      <Card>
        <CardHeader>
          <CardTitle>Welcome! Create your workspace</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createWorkspace} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Workspace Name</label>
              <Input name="name" placeholder="My Company Support" required />
            </div>
            <Button type="submit">Create Workspace</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
