'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Calendar, ShieldCheck, TramFront, Search, Landmark, TrainFront } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { travelGuide } from '@/lib/delhi-data';
import { Button } from '../ui/button';
import { getMonthlyAdvice, getTravelCost } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { LoadingSpinner } from '../ui/loading-spinner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import type { CalculateTravelCostOutput } from '@/ai/flows/calculate-travel-cost';
import { Separator } from '../ui/separator';

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const transportFormSchema = z.object({
    start: z.string().min(3, 'Please enter a valid location'),
    end: z.string().min(3, 'Please enter a valid location'),
});


export default function TravelGuideSection() {
  const [selectedMonth, setSelectedMonth] = useState<string>('October');
  const [advice, setAdvice] = useState<string | null>(travelGuide.bestTime.content);
  const [isAdviceLoading, setIsAdviceLoading] = useState<boolean>(false);
  const [isTransportLoading, setIsTransportLoading] = useState<boolean>(false);
  const [transportResult, setTransportResult] = useState<CalculateTravelCostOutput | null>(null);
  const { toast } = useToast();

  const handleMonthClick = async (month: string) => {
    setSelectedMonth(month);
    setIsAdviceLoading(true);
    setAdvice(null);
    const result = await getMonthlyAdvice(month);
    setIsAdviceLoading(false);

    if (result.success) {
      setAdvice(result.advice!);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      setAdvice(travelGuide.bestTime.content);
    }
  };

  const transportForm = useForm<z.infer<typeof transportFormSchema>>({
    resolver: zodResolver(transportFormSchema),
    defaultValues: {
      start: '',
      end: '',
    },
  });

  async function onTransportSubmit(values: z.infer<typeof transportFormSchema>) {
    setIsTransportLoading(true);
    setTransportResult(null);
    const result = await getTravelCost(values.start, values.end);
    setIsTransportLoading(false);
    if (result.success) {
      setTransportResult(result.costs!);
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    }
  }


  return (
    <section id="guide" className="w-full py-12 md:py-24 lg:py-32 bg-black/5">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 lg:gap-10">
        <div className="space-y-3 mb-8">
          <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm font-medium">Travel Essentials</div>
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-5xl">Your Delhi Travel Guide</h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Everything you need to know for a smooth and enjoyable trip to India's capital.
          </p>
        </div>
        <div className="mx-auto w-full max-w-3xl">
          <Tabs defaultValue="best-time" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-card/80 backdrop-blur-sm border border-white/20">
              <TabsTrigger value="best-time">
                <Calendar className="mr-2 h-4 w-4" />
                Visit
              </TabsTrigger>
              <TabsTrigger value="transport">
                <TramFront className="mr-2 h-4 w-4" />
                Transport
              </TabsTrigger>
              <TabsTrigger value="safety">
                <ShieldCheck className="mr-2 h-4 w-4" />
                Safety
              </TabsTrigger>
            </TabsList>
            <TabsContent value="best-time" className="mt-6 text-left p-0">
               <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-lg">{travelGuide.bestTime.title}</CardTitle>
                  <CardDescription>Select a month to get AI-powered travel tips.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {months.map((month) => (
                      <Button
                        key={month}
                        variant={selectedMonth === month ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleMonthClick(month)}
                        className="transition-all duration-200"
                      >
                        {month}
                      </Button>
                    ))}
                  </div>

                  {isAdviceLoading ? (
                    <div className="flex items-center justify-center p-8">
                      <LoadingSpinner />
                    </div>
                  ) : (
                    <div className="prose prose-sm sm:prose-base max-w-none whitespace-pre-wrap font-body text-foreground animate-in fade-in-50 duration-500">
                      {advice}
                    </div>
                  )}

                </CardContent>
               </Card>
            </TabsContent>
            <TabsContent value="transport" className="mt-6 text-left p-0">
               <Card className="bg-card/80 backdrop-blur-sm border border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline text-lg">Transport Cost Calculator</CardTitle>
                  <CardDescription>Estimate travel costs between two points in Delhi.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...transportForm}>
                        <form onSubmit={transportForm.handleSubmit(onTransportSubmit)} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <FormField
                                control={transportForm.control}
                                name="start"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Start Destination</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Delhi Airport" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={transportForm.control}
                                name="end"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>End Destination</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., India Gate" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                            </div>
                            <Button type="submit" disabled={isTransportLoading} className="w-full">
                                {isTransportLoading ? (
                                    <><LoadingSpinner className="mr-2 h-4 w-4" /> Calculating...</>
                                ) : (
                                    <><Search className="mr-2 h-4 w-4" /> Calculate</>
                                )}
                            </Button>
                        </form>
                    </Form>
                    
                    {transportResult && (
                        <div className="mt-6 animate-in fade-in-50 duration-500">
                            <Separator className="my-4" />
                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-headline text-lg mb-2">Estimated Fares</h4>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                                        <div className="bg-muted/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold">Metro</p>
                                            <p className="text-lg font-bold text-primary">{transportResult.metroFare}</p>
                                        </div>
                                        <div className="bg-muted/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold">Bus</p>
                                            <p className="text-lg font-bold text-primary">{transportResult.busFare}</p>
                                        </div>
                                        <div className="bg-muted/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold">Ola</p>
                                            <p className="text-lg font-bold text-primary">{transportResult.olaFare}</p>
                                        </div>
                                        <div className="bg-muted/50 p-3 rounded-lg">
                                            <p className="text-sm font-semibold">Uber</p>
                                            <p className="text-lg font-bold text-primary">{transportResult.uberFare}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                {transportResult.metroLine && (
                                     <div>
                                        <h4 className="font-headline text-lg mb-2">Metro Route</h4>
                                        <div className="flex items-center text-muted-foreground bg-muted/50 p-3 rounded-md">
                                            <TrainFront className="h-5 w-5 mr-3 shrink-0 text-accent" />
                                            <span>{transportResult.metroLine}</span>
                                        </div>
                                    </div>
                                )}

                                {transportResult.nearbyAttractions.length > 0 && (
                                     <div>
                                        <h4 className="font-headline text-lg mb-2">Attractions Near Your Destination</h4>
                                        <ul className="space-y-2">
                                            {transportResult.nearbyAttractions.map((place, index) => (
                                                <li key={index} className="flex items-center text-muted-foreground bg-muted/50 p-2 rounded-md">
                                                    <Landmark className="h-5 w-5 mr-3 shrink-0 text-accent" />
                                                    <span>{place}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </CardContent>
               </Card>
            </TabsContent>
            <TabsContent value="safety" className="mt-6 text-left p-6 bg-card/80 backdrop-blur-sm border border-white/20 rounded-lg shadow-lg">
              <h3 className="text-lg font-bold font-headline">{travelGuide.safety.title}</h3>
              <ul className="mt-4 space-y-3 text-base text-muted-foreground">
                {travelGuide.safety.points.map((point, index) => (
                    <li key={index} className="flex items-start">
                    <ShieldCheck className="h-5 w-5 mr-3 mt-1 shrink-0 text-primary" />
                    <span>{point}</span>
                    </li>
                ))}
                </ul>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
