import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FAQS } from '@/lib/site-data'

export function FaqList({ limit }: { limit?: number }) {
  const items = limit ? FAQS.slice(0, limit) : FAQS
  return (
    <Accordion type="single" collapsible className="w-full border-t border-border">
      {items.map(([q, a], i) => (
        <AccordionItem key={q} value={`faq-${i}`}>
          <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">{q}</AccordionTrigger>
          <AccordionContent className="text-base leading-relaxed text-muted-foreground">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
