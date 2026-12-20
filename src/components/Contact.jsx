import { CONTACT_SECTION_HEADER } from '../data/contact'
import SectionHeader from './SectionHeader'
import ContactForm from './contact/ContactForm'
import ContactSidebar from './contact/ContactSidebar'

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-x-clip py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle section-scoped ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/4 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-0 -z-10 h-80 w-80 rounded-full bg-violet-600/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={CONTACT_SECTION_HEADER.eyebrow}
          titleLead={CONTACT_SECTION_HEADER.titleLead}
          titleAccent={CONTACT_SECTION_HEADER.titleAccent}
          description={CONTACT_SECTION_HEADER.subtitle}
          headingId="contact-heading"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-5">
            <ContactSidebar />
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
