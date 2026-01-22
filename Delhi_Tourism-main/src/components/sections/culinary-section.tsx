import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { culinaryDelights } from '@/lib/delhi-data';
import { UtensilsCrossed } from 'lucide-react';

export default function CulinarySection() {
  return (
    <section id="cuisine" className="w-full py-12 md:py-24 lg:py-32 bg-black/5">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm font-medium">Culinary Journey</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">A Taste of Delhi</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From aromatic Mughlai kitchens to bustling street food stalls, embark on a flavorful adventure.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {culinaryDelights.map((dish) => (
            <Card key={dish.id} className="overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl bg-card/80 backdrop-blur-sm border-white/20">
              <CardHeader className="p-0">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={dish.image.imageUrl}
                    alt={dish.image.description}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                    data-ai-hint={dish.image.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <UtensilsCrossed className="h-6 w-6 text-primary" />
                  {dish.title}
                </CardTitle>
                <CardDescription className="mt-2 text-base">{dish.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
