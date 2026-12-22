import type { Metadata } from 'next'
import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { DifferentialsBar } from '@/components/landing/differentials-bar'
import { ServicesMarquee } from '@/components/landing/services-marquee'
import { ServicesSection } from '@/components/landing/services-section'
import { BeforeAfterSection } from '@/components/landing/before-after'
import { StepsSection } from '@/components/landing/steps-section'
import { DifferentialsSection } from '@/components/landing/differentials-section'
import { StructureSection } from '@/components/landing/structure-section'
import { ReviewsSection } from '@/components/landing/reviews-section'
import { ContactSection } from '@/components/landing/contact-section'
import { FaqSection } from '@/components/landing/faq-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { WhatsappFloat } from '@/components/landing/whatsapp-float'
import { MobileCta } from '@/components/landing/mobile-cta'

export const metadata: Metadata = {
  other: {
    'facebook-domain-verification': '8uj4pb32urzwx9el5umfv4bxteb2y8',
  },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="pb-14 md:pb-0">
        <Hero />
        <DifferentialsBar />
        <ServicesMarquee />
        <ServicesSection />
        <BeforeAfterSection />
        <StepsSection />
        <DifferentialsSection />
        <StructureSection />
        <ReviewsSection />
        <ContactSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <WhatsappFloat />
      <MobileCta />
    </>
  )
}
