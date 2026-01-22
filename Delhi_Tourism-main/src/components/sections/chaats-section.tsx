import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { chaatsOfDelhi } from '@/lib/delhi-data';
import { Flame } from 'lucide-react';

export default function ChaatsSection() {
  return (
    <section id="chaats" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Street Food Stars</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">The Famous Chaats of Delhi</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              No trip to Delhi is complete without indulging in its legendary street food. Here are the must-try chaats.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {chaatsOfDelhi.map((chaat) => (
            <Card key={chaat.id} className="overflow-hidden flex flex-col transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl bg-card/80 backdrop-blur-sm border-white/20">
              <CardHeader className="p-0">
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={chaat.image.imageUrl}
                    alt={chaat.image.description}
                    width={600}
                    height={450}
                    className="object-cover w-full h-full"
                    data-ai-hint={chaat.image.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-1 flex flex-col">
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <Flame className="h-5 w-5 text-primary" />
                  {chaat.title}
                </CardTitle>
                <CardDescription className="mt-2 text-sm flex-1">{chaat.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
