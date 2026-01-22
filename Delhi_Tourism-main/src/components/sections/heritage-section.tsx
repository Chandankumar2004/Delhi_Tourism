import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { heritageInfo } from '@/lib/delhi-data';
import { Building2 } from 'lucide-react';

export default function HeritageSection() {
  return (
    <section id="heritage" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 lg:gap-10">
        <div className="space-y-3 mb-8">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Culture &amp; Heritage</div>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Delhi's Dual Legacy</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Explore the captivating blend of Mughal grandeur and Colonial elegance that shapes the city's identity.
          </p>
        </div>
        <div className="mx-auto max-w-3xl w-full rounded-lg bg-card/80 backdrop-blur-sm border border-white/20 p-4">
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl font-headline">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-accent" />
                  {heritageInfo.mughal.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-left text-base text-muted-foreground p-2">
                {heritageInfo.mughal.content}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl font-headline">
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-accent" />
                  {heritageInfo.colonial.title}
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-left text-base text-muted-foreground p-2">
                {heritageInfo.colonial.content}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </section>
  );
}
