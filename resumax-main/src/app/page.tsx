import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, FileJson, Gauge, WandSparkles, Trophy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const features = [
  {
    icon: <FileJson className="h-8 w-8 text-primary" />,
    title: 'Automated Data Extraction',
    description: 'Effortlessly extract skills, experience, and education from any PDF resume.',
  },
  {
    icon: <Gauge className="h-8 w-8 text-primary" />,
    title: 'Intelligent Match Scoring',
    description: 'Get an instant, weighted match score (0-100) for every candidate.',
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: 'Instant Candidate Ranking',
    description: 'See your top candidates ranked by relevance, saving you hours of manual review.',
  },
  {
    icon: <WandSparkles className="h-8 w-8 text-primary" />,
    title: 'Explainable AI Reports',
    description: 'Understand the "why" behind each score with detailed strength and gap analysis.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-image');

  return (
    <div className="flex flex-col">
      <section className="relative w-full overflow-hidden bg-card pt-16 md:pt-24 lg:pt-32 pb-20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-4">
                <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl xl:text-6xl/none">
                  Hire Smarter, Not Harder with{' '}
                  <span className="text-primary">ResuMax</span>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Our AI-powered platform automates resume screening, providing instant match
                  scores and in-depth analysis to help you find the perfect candidate, faster.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link href="/analyze">Start Analysis</Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt="ResuMax dashboard preview"
                  width={1200}
                  height={800}
                  data-ai-hint={heroImage.imageHint}
                  className="mx-auto aspect-[3/2] overflow-hidden rounded-xl object-cover"
                />
              )}
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                Key Features
              </div>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
                Streamline Your Hiring Workflow
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From upload to decision, ResuMax provides the tools you need to make confident hiring choices.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-2 lg:gap-16 mt-12">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center gap-2">
                {feature.icon}
                <h3 className="text-xl font-bold font-headline">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tighter md:text-4xl/tight">
              Ready to find your next great hire?
            </h2>
            <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Start your first analysis for free. No credit card required.
            </p>
          </div>
          <div className="mx-auto w-full max-w-sm space-y-2">
            <Button asChild size="lg" className="w-full">
              <Link href="/analyze">Get Started Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
