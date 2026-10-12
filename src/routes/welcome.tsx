import { createFileRoute } from '@tanstack/react-router'

import { WelcomePage } from '@/pages/welcome'

// Open to guests: a buyer who paid without an account lands here and signs in to claim it.
export const Route = createFileRoute('/welcome')({ component: WelcomePage })
