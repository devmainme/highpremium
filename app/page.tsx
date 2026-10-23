import { SiteHeader } from '@/components/landing/site-header'
import { Hero } from '@/components/landing/hero'
import { ServicesMarquee } from '@/components/landing/services-marquee'
import { ServicesSection } from '@/components/landing/services-section'
import { DifferentialsSection } from '@/components/landing/differentials-section'
import { StructureSection } from '@/components/landing/structure-section'
import { ReviewsSection } from '@/components/landing/reviews-section'
import { StepsSection } from '@/components/landing/steps-section'
import { ContactSection } from '@/components/landing/contact-section'
import { SiteFooter } from '@/components/landing/site-footer'
import { WhatsappFloat } from '@/components/landing/whatsapp-float'

export const metadata = {
  other: {
    'facebook-domain-verification': '8uj4pb32urzwx9el5umfv4bxteb2y8',
  },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ServicesMarquee />
        <ServicesSection />
        <DifferentialsSection />
        <StructureSection />
        <ReviewsSection />
        <StepsSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
