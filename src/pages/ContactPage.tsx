import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQS_DATA } from '../data/faqData';
import { useNotification } from '../context/NotificationContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building2,
  BookOpen,
  Briefcase,
  HelpCircle,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  ShieldCheck,
  Headphones
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useNotification();

  // General Contact Form state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Question',
    message: '',
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Bulk Enquiry Form state
  const [bulkState, setBulkState] = useState({
    institutionName: '',
    contactPerson: '',
    officialEmail: '',
    categoryInterest: 'Books & Academic Curations',
    estimatedVolume: '100-500 Units',
    details: '',
  });
  const [bulkSubmitted, setBulkSubmitted] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  // FAQ accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleGeneralSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormSubmitted(true);
      showToast('Enquiry Dispatched', 'Our concierge team will respond within 24 business hours.', 'brass');
      setFormState({ name: '', email: '', phone: '', subject: 'General Question', message: '' });
    }
  };

  const handleBulkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (bulkState.institutionName && bulkState.officialEmail) {
      setBulkSubmitted(true);
      showToast('Bulk Enquiry Staged', 'An Institutional Relationship Manager will contact you with a formal quote.', 'success');
      setBulkState({
        institutionName: '',
        contactPerson: '',
        officialEmail: '',
        categoryInterest: 'Books & Academic Curations',
        estimatedVolume: '100-500 Units',
        details: '',
      });
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail && newsletterEmail.includes('@')) {
      setNewsletterDone(true);
      showToast('Subscription Confirmed', 'You are enrolled in The RK Gazette updates.', 'brass');
      setNewsletterEmail('');
    }
  };

  return (
    <div className="bg-paper min-h-screen">
      {/* Top Breadcrumbs */}
      <div className="border-b border-warm-parchment bg-paper-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact & Institutional Desk' }]} />
        </div>
      </div>

      {/* SECTION 1: Contact Hero */}
      <section className="py-16 sm:py-20 bg-paper-light border-b border-warm-parchment text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="editorial-tag text-forest block">
            &bull; Institutional Concierge &bull; Reader Support
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ink leading-tight">
            Connect with the RK Sanctuary
          </h1>
          <p className="text-sm sm:text-base text-ink-muted leading-relaxed font-sans max-w-2xl mx-auto">
            Whether inquiring regarding rare book sourcing, placing academic institutional tenders, 
            tracking an archival parcel, or seeking bespoke corporate gifting advice, our specialists are at your service.
          </p>
        </div>
      </section>

      {/* SECTION 2: Contact Information */}
      <section className="py-12 bg-paper border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="editorial-tag text-brass-dark block mb-1">&bull; Direct Touchpoints</span>
            <h2 className="font-serif text-2xl font-bold text-ink">Sanctuary &amp; Office Coordinates</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-5 rounded bg-paper-light border border-warm-parchment shadow-sm">
              <MapPin className="w-6 h-6 text-forest mb-3" />
              <h3 className="font-serif text-sm font-bold text-ink mb-1">Central Repository</h3>
              <p className="text-xs text-ink-muted font-sans leading-relaxed">
                RK Books &amp; Stationery Galleria<br />
                Suite 400, Connaught Literary Crescent<br />
                New Delhi 110001, India
              </p>
            </div>

            <div className="p-5 rounded bg-paper-light border border-warm-parchment shadow-sm">
              <Phone className="w-6 h-6 text-brass-dark mb-3" />
              <h3 className="font-serif text-sm font-bold text-ink mb-1">Telephone Desks</h3>
              <p className="text-xs text-ink-muted font-sans leading-relaxed">
                General: +91 9153832633<br />
                Institutional: +91 9153832633<br />
                Toll-Free: 1800-RK-BOOKS (Demo)
              </p>
            </div>

            <div className="p-5 rounded bg-paper-light border border-warm-parchment shadow-sm">
              <Mail className="w-6 h-6 text-terracotta mb-3" />
              <h3 className="font-serif text-sm font-bold text-ink mb-1">Electronic Enquiries</h3>
              <p className="text-xs text-ink-muted font-sans leading-relaxed">
                General: concierge@rkmarketplace.demo<br />
                Institutions: institutional@rkmarketplace.demo<br />
                Press: gazette@rkmarketplace.demo
              </p>
            </div>

            <div className="p-5 rounded bg-paper-light border border-warm-parchment shadow-sm">
              <Clock className="w-6 h-6 text-ink mb-3" />
              <h3 className="font-serif text-sm font-bold text-ink mb-1">Advisory Hours</h3>
              <p className="text-xs text-ink-muted font-sans leading-relaxed">
                Monday to Saturday:<br />
                09:00 to 20:00 IST<br />
                Sunday: Closed for Curatorial Reading
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Contact Form & SECTION 4: Customer Support (Dual Layout) */}
      <section className="py-16 bg-paper-light border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Section 3: General Contact Form (Col 1-7) */}
            <div className="lg:col-span-7 bg-paper p-6 sm:p-8 rounded border border-warm-parchment shadow-book">
              <span className="editorial-tag text-forest block mb-1">
                &bull; Send an Enquiry
              </span>
              <h2 className="font-serif text-2xl font-bold text-ink mb-2">
                Bibliographic &amp; General Messaging
              </h2>
              <p className="text-xs text-ink-muted mb-6 font-sans">
                Fill out the dispatch dispatch docket below and a curator will review your note.
              </p>

              {formSubmitted ? (
                <div className="p-6 rounded bg-paper-light border border-forest text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-forest mx-auto" />
                  <h3 className="font-serif text-lg font-bold text-ink">Message Received</h3>
                  <p className="text-xs text-ink-muted max-w-sm mx-auto">
                    Your message has been assigned to our senior curatorial team. We typically respond within 24 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="px-4 py-2 bg-ink text-paper rounded text-xs font-semibold"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleGeneralSubmit} className="space-y-4 text-xs font-sans">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-ink font-semibold mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full p-2.5 rounded bg-paper-light border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                      />
                    </div>
                    <div>
                      <label className="block text-ink font-semibold mb-1">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full p-2.5 rounded bg-paper-light border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-ink font-semibold mb-1">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91..."
                        className="w-full p-2.5 rounded bg-paper-light border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                      />
                    </div>
                    <div>
                      <label className="block text-ink font-semibold mb-1">Enquiry Domain *</label>
                      <select
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full p-2.5 rounded bg-paper-light border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                      >
                        <option value="General Question">General Curatorial Question</option>
                        <option value="Book Recommendation">Book Recommendation Advice</option>
                        <option value="Stationery Specs">Stationery &amp; Writing Specs</option>
                        <option value="Artist Materials">Fine Art Material Guidance</option>
                        <option value="Order Status">Order Tracking Assistance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-ink font-semibold mb-1">Your Detailed Query *</label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Please articulate the specific titles, authors, or tool specifications you are seeking..."
                      className="w-full p-2.5 rounded bg-paper-light border border-warm-parchment text-ink focus:outline-none focus:border-forest"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-ink text-paper rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-forest transition-colors shadow-sm flex items-center justify-center gap-2"
                  >
                    <span>Transmit Enquiry</span>
                    <Send className="w-3.5 h-3.5 text-brass" />
                  </button>
                </form>
              )}
            </div>

            {/* Section 4: Customer Support (Col 8-12) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded bg-forest text-paper-warm shadow-book space-y-4">
                <div className="w-10 h-10 rounded-full bg-forest-surface border border-brass/40 flex items-center justify-center text-brass">
                  <Headphones className="w-5 h-5" />
                </div>
                <span className="editorial-tag text-brass block">&bull; Concierge Assistance</span>
                <h3 className="font-serif text-xl font-bold text-paper">
                  Dedicated Bibliophile Concierge Desk
                </h3>
                <p className="text-xs text-paper/80 font-sans leading-relaxed">
                  Our customer support team is not an automated call center. You will speak with 
                  experienced literature graduates, former educators, and fine art practitioners 
                  who know the exact tooth of Arches paper and the binder specs of Oxford University Press.
                </p>
                <div className="pt-2 border-t border-paper/15 text-xs text-paper/90 space-y-1">
                  <p>&bull; Average Response Time: Under 2 Hours (Business Days)</p>
                  <p>&bull; Direct Escalation to Department Leads</p>
                  <p>&bull; Out-of-print title search assistance</p>
                </div>
              </div>

              {/* Section 5: Order Enquiries */}
              <div className="p-6 rounded bg-paper border border-warm-parchment space-y-3">
                <span className="editorial-tag text-terracotta block">
                  &bull; Order Enquiries &amp; Dispatches
                </span>
                <h3 className="font-serif text-base font-bold text-ink">
                  Existing Parcel Tracking &amp; Replacement
                </h3>
                <p className="text-xs text-ink-muted leading-relaxed font-sans">
                  Have an active order? Every parcel from RK is equipped with a real-time airway bill. 
                  If a spine arrives damaged or ink leaks in transit, email us with your order number 
                  and photographs for immediate same-day re-dispatch.
                </p>
                <div className="pt-1 text-xs font-mono text-forest font-semibold">
                  tracking@rkmarketplace.demo
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 6: Bulk & Institutional Enquiries */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-paper-light rounded border border-warm-parchment p-8 sm:p-10 shadow-book">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-5 space-y-4">
                <div className="w-10 h-10 rounded-full bg-forest text-brass flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <span className="editorial-tag text-forest block">
                  &bull; Institutional &amp; Bulk Desk
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                  Bulk Procurement for Schools, Colleges &amp; Corporate Sanctuaries
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed font-sans">
                  We service accredited educational institutions, universities, state boards, and corporate offices. 
                  Benefit from volume pricing tiers, custom printed notebooks, consolidated shipping, and formal GST invoicing.
                </p>
                <div className="pt-2 text-xs space-y-1 font-semibold text-ink">
                  <p>&bull; Minimum bulk order: 50+ units or ₹15,000 equivalent</p>
                  <p>&bull; Institutional credit facilities available</p>
                  <p>&bull; Stamped quotations issued within 24 hours</p>
                </div>
              </div>

              {/* Bulk Form */}
              <div className="lg:col-span-7 bg-paper p-6 rounded border border-warm-parchment">
                {bulkSubmitted ? (
                  <div className="p-6 text-center space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-forest mx-auto" />
                    <h4 className="font-serif text-base font-bold text-ink">Institutional Docket Registered</h4>
                    <p className="text-xs text-ink-muted">
                      An Institutional Relationship Manager will email you formal quotation documents within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBulkSubmit} className="space-y-3 text-xs font-sans">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-ink font-semibold mb-1">Institution / Enterprise Name *</label>
                        <input
                          type="text"
                          required
                          value={bulkState.institutionName}
                          onChange={(e) => setBulkState({ ...bulkState, institutionName: e.target.value })}
                          placeholder="e.g. St. Xavier’s Academy / Apex Corp"
                          className="w-full p-2 rounded bg-paper-light border border-warm-parchment text-ink"
                        />
                      </div>
                      <div>
                        <label className="block text-ink font-semibold mb-1">Contact Officer Name *</label>
                        <input
                          type="text"
                          required
                          value={bulkState.contactPerson}
                          onChange={(e) => setBulkState({ ...bulkState, contactPerson: e.target.value })}
                          placeholder="Dean / Procurement Officer"
                          className="w-full p-2 rounded bg-paper-light border border-warm-parchment text-ink"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-ink font-semibold mb-1">Official Institutional Email *</label>
                        <input
                          type="email"
                          required
                          value={bulkState.officialEmail}
                          onChange={(e) => setBulkState({ ...bulkState, officialEmail: e.target.value })}
                          placeholder="procurement@school.edu"
                          className="w-full p-2 rounded bg-paper-light border border-warm-parchment text-ink"
                        />
                      </div>
                      <div>
                        <label className="block text-ink font-semibold mb-1">Category Interest *</label>
                        <select
                          value={bulkState.categoryInterest}
                          onChange={(e) => setBulkState({ ...bulkState, categoryInterest: e.target.value })}
                          className="w-full p-2 rounded bg-paper-light border border-warm-parchment text-ink"
                        >
                          <option value="Books & Academic Curations">Books &amp; Library Sets</option>
                          <option value="School Notebooks & Kits">School Notebooks &amp; Student Kits</option>
                          <option value="Corporate Office Supplies">Corporate Office &amp; Paper Supplies</option>
                          <option value="Fine Art Academy Supplies">Art &amp; Design Studio Supplies</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-ink font-semibold mb-1">Scope &amp; Required Quantities</label>
                      <textarea
                        rows={3}
                        value={bulkState.details}
                        onChange={(e) => setBulkState({ ...bulkState, details: e.target.value })}
                        placeholder="List specific brands (e.g. Classmate notebooks 500 pcs, Camlin geometry sets 200 pcs)..."
                        className="w-full p-2 rounded bg-paper-light border border-warm-parchment text-ink"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-forest text-paper rounded font-serif text-xs font-bold hover:bg-forest-dark transition-colors"
                    >
                      Request Formal Institutional Quotation
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Business Enquiries */}
      <section className="py-12 bg-paper-light border-b border-warm-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <span className="editorial-tag text-ink-muted block">
            &bull; Publishing Partnerships &amp; Vendor Relations
          </span>
          <h3 className="font-serif text-xl font-bold text-ink">
            Are You an Authorized Publisher or Fine Art Maker?
          </h3>
          <p className="text-xs text-ink-muted leading-relaxed font-sans max-w-xl mx-auto">
            RK Books &amp; Stationery Marketplace constantly evaluates new verified publishers, 
            academic imprints, and fine stationery houses for catalog inclusion.
          </p>
          <div className="pt-2">
            <span className="text-xs font-mono text-forest font-semibold">
              partnerships@rkmarketplace.demo
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 8: Frequently Asked Questions */}
      <section className="py-16 bg-paper border-b border-warm-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="editorial-tag text-forest block mb-1">
              &bull; Clarity &amp; Reassurance
            </span>
            <h2 className="font-serif text-3xl font-bold text-ink">Frequently Asked Questions</h2>
            <p className="text-xs text-ink-muted font-sans mt-1">
              Everything you need to know about our sourcing, archival packaging, and institutional orders.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS_DATA.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded border border-warm-parchment bg-paper-light overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between gap-4 font-serif text-sm font-bold text-ink hover:text-forest transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-brass transition-transform duration-200 flex-shrink-0 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-xs text-ink-muted leading-relaxed font-sans border-t border-warm-parchment/60 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 9: Newsletter Subscription */}
      <section className="py-16 bg-forest text-paper-warm border-b border-warm-parchment">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
          <span className="editorial-tag text-brass block">&bull; Gazette Subscription</span>
          <h2 className="font-serif text-3xl font-bold text-paper">
            Subscribe to Private Releases &amp; Catalog Updates
          </h2>
          <p className="text-xs text-paper/80 font-sans max-w-lg mx-auto">
            Stay informed with our bi-weekly dispatches covering new academic monographs, 
            exclusive fountain pen releases, and fine art workshops.
          </p>

          {newsletterDone ? (
            <div className="p-4 rounded bg-forest-surface border border-brass/40 max-w-md mx-auto text-xs text-paper flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-brass" /> You are subscribed to The RK Gazette.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex gap-2 pt-2">
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-3.5 py-2.5 rounded bg-forest-surface border border-brass/30 text-paper text-xs placeholder:text-paper/40 focus:outline-none focus:border-brass"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-brass text-ink rounded font-serif text-xs font-bold hover:bg-brass-light transition-colors shadow-sm"
              >
                Join
              </button>
            </form>
          )}
        </div>
      </section>

      {/* SECTION 10: Final CTA */}
      <section className="py-16 bg-ink text-paper-warm text-center relative">
        <div className="max-w-3xl mx-auto px-4 space-y-5">
          <span className="editorial-tag text-brass block">&bull; Immediate Exploration</span>
          <h2 className="font-serif text-3xl font-bold text-paper">
            Ready to Discover Exceptional Titles &amp; Instruments?
          </h2>
          <p className="text-xs text-paper/80 font-sans max-w-md mx-auto leading-relaxed">
            Browse our 5,000 items catalog across Books, Education, Office Supplies, School Gear, and Art Mediums.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/explore"
              className="px-8 py-3 bg-brass text-ink rounded font-serif text-xs font-bold uppercase tracking-wider hover:bg-brass-light transition-colors shadow-sm"
            >
              Explore Unified Catalog
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 bg-ink-light border border-brass/40 text-paper rounded font-serif text-xs font-semibold hover:bg-forest transition-colors"
            >
              Review All Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
