import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink('Hello Scalvini, I would like to know more about your furniture.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Scalvini on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-foreground md:right-8 md:bottom-8"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  )
}
