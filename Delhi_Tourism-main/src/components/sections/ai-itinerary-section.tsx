'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Sparkles, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { getAiItinerary } from '@/app/actions';
import { LoadingSpinner } from '../ui/loading-spinner';

const formSchema = z.object({
  duration: z.coerce.number().min(1, 'At least 1 day').max(7, 'Up to 7 days'),
});

export default function AiItinerarySection() {
  const [isLoading, setIsLoading] = useState(false);
  const [itinerary, setItinerary] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      duration: 3,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setItinerary(null);
    const result = await getAiItinerary(values.duration);
    setIsLoading(false);

    if (result.success) {
      setItinerary(result.itinerary!);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }

  return (
    <section id="ai-planner" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">
              <Sparkles className="inline-block w-4 h-4 mr-1 text-primary" />
              AI Itinerary Planner
            </div>
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Craft Your Perfect Trip</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Tell us how many days you're staying, and our AI will generate a personalized itinerary just for you.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <Card className="bg-card/80 backdrop-blur-sm border-white/20">
            <CardHeader>
              <CardTitle>Plan Your Visit</CardTitle>
              <CardDescription>Enter the duration of your trip in days (1-7).</CardDescription>
            </CardHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Trip Duration (in days)</FormLabel>
                        <FormControl>
                          <Input type="number" placeholder="e.g., 3" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
                <CardFooter>
                  <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? (
                      <>
                        <LoadingSpinner className="mr-2 h-4 w-4" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-4 w-4" />
                        Generate Itinerary
                      </>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Form>
          </Card>

          {itinerary && (
            <Card className="mt-8 animate-in fade-in-50 duration-500 bg-card/80 backdrop-blur-sm border-white/20">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Your Personalized Itinerary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm sm:prose-base max-w-none whitespace-pre-wrap font-body text-foreground">
                    {itinerary}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
