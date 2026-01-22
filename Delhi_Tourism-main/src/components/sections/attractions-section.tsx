import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { attractions } from '@/lib/delhi-data';
import { MapPin } from 'lucide-react';

export default function AttractionsSection() {
  return (
    <section id="attractions" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Top Attractions</div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">
              Monuments of Majesty
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Discover the iconic landmarks that tell the story of Delhi's rich and layered history.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {attractions.map((attraction) => (
            <Card key={attraction.id} className="overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl bg-card/80 backdrop-blur-sm border-white/20">
              <CardHeader className="p-0">
                <div className="aspect-video overflow-hidden">
                  <Image
                    src={attraction.image.imageUrl}
                    alt={attraction.image.description}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                    data-ai-hint={attraction.image.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  {attraction.title}
                </CardTitle>
                <CardDescription className="mt-2 text-base">{attraction.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
