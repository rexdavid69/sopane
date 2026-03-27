import React from 'react';
import FeaturedProducts from '@/components/frontend/featuredproducts';
import Features from '@/components/frontend/features';
import HeroSection from '@/components/frontend/herosection';
import ScrollFade from '@/components/frontend/scrollfade';
import Testimonials from '@/components/frontend/testimonials';
import PublicLayout from '@/layouts/frontend/publiclayout';

export default function Welcome() {
  return (
    <PublicLayout>
      <HeroSection />

      <section className="relative z-10 pt-7 pb-10 py-20 bg-parchment dark:bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollFade>
            <Features />
          </ScrollFade>
        </div>
      </section>

      <section className="relative z-10 pt-7 pb-10py-20 bg-skyBlueLight dark:bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollFade>
            <FeaturedProducts />
          </ScrollFade>
        </div>
      </section>

      <section className="relative z-10 pt-7 pb-10 py-20 bg-parchment dark:bg-background">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollFade>
            <Testimonials />
          </ScrollFade>
        </div>
      </section>
    </PublicLayout>
  );
}