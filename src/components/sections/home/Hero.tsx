'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Target, Zap, Shield } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Focused Solutions for Your Success',
  subtitle:
    'We deliver purposeful, streamlined solutions tailored to your specific needs. Clear objectives, reliable results.',
  ctaText: 'Get Started',
  ctaHref: '/contact',
  secondaryCtaText: 'Learn More',
  secondaryCtaHref: '/about',
  logoUrl:
    'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=120&fit=crop&crop=center',
  logoAlt: 'Company Logo',
  features: [
    {
      title: 'Focused Approach',
      description:
        'Every solution is purposefully designed to address your specific challenges with clarity and precision.',
    },
    {
      title: 'Streamlined Process',
      description:
        'We eliminate complexity and deliver straightforward, effective results that drive your success forward.',
    },
    {
      title: 'Reliable Partnership',
      description:
        "Your achievements are our measure of success. We're dedicated to delivering consistent, dependable outcomes.",
    },
  ],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="hero" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20">
            <Image
              src={config.logoUrl}
              alt={config.logoAlt}
              data-editable-src="logoUrl"
              fill
              className="object-contain rounded-lg"
              priority
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-3 text-lg"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6 md:gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      {idx === 0 && <Target className="h-8 w-8" />}
                      {idx === 1 && <Zap className="h-8 w-8" />}
                      {idx === 2 && <Shield className="h-8 w-8" />}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-3">
                    <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    <span data-editable={`features[${idx}].description`}>
                      {feature.description}
                    </span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
