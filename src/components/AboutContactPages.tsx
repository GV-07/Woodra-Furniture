import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Hammer,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Trees,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  HERO_SHOWCASE_IMAGE,
  SHOWROOM_ADDRESS,
  SHOWROOM_EMAIL,
  SHOWROOM_GMAIL_URL,
  SHOWROOM_MAPS_URL,
} from '../data/catalog';
import { FurnitureVisual } from './FurnitureVisual';

interface AboutUsPageProps {
  onBackHome: () => void;
  onExploreCatalog: () => void;
  onGoToContact: () => void;
}

export function AboutUsPage({
  onBackHome,
  onExploreCatalog,
  onGoToContact,
}: AboutUsPageProps) {
  return (
    <section className="bg-[#E7E8D1] py-10 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] hover:border-[#3B6E6C] text-xs sm:text-sm font-semibold text-[#262422] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#3B6E6C]" />
            <span>Back to Storefront</span>
          </button>

          <button
            type="button"
            onClick={onGoToContact}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#B85042] hover:bg-[#9D4236] text-xs sm:text-sm font-semibold text-[#F7F7F0] transition-colors"
          >
            <span>Visit or Contact Us</span>
          </button>
        </div>

        {/* Hero Card */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center space-y-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#B85042]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About Woodra Furniture · Madurai</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#262422] leading-tight">
              Rooted in Madurai Woodworking. Built for Modern Indian Homes.
            </h1>
            <p className="text-sm sm:text-base text-[#262422]/80 leading-relaxed">
              Crafted in Madurai, Woodra Furniture bridges generational Chettinad timber joinery with contemporary residential, office, and smart-storage living. Every wooden piece is built directly at our Madurai workshops—eliminating middlemen while letting families customize dimensions, wood tones, and upholstery in 10 days.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="h-11 px-6 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-semibold transition-colors"
              >
                Explore 46-Piece Catalog
              </button>
              <a
                href={SHOWROOM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-5 rounded-xl border border-[#D5D7BE] bg-[#E7E8D1]/50 hover:border-[#B85042] text-[#262422] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#B85042]" />
                <span>View Showroom Map</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto min-h-[280px]">
            <FurnitureVisual
              imageUrl={HERO_SHOWCASE_IMAGE}
              illustration="vaigai-sofa"
              alt="Woodra Furniture Madurai craft showcase"
              className="h-full w-full"
            />
          </div>
        </div>

        {/* Four Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Trees,
              title: 'Seasoned Timber & Tested Materials',
              desc: 'From Grade-A Nilambur teak & Sheesham to 16-gauge CRCA steel, orthopedic memory foam, and UV-stabilized fiber.',
            },
            {
              icon: Hammer,
              title: '10-Day Bespoke Madurai Craft',
              desc: 'Master carpenters tailor lengths, widths, polish grades, and upholstery fabrics right at our Madurai workshop.',
            },
            {
              icon: ShieldCheck,
              title: '5-Year Structural Warranty',
              desc: 'Guaranteed mortise-and-tenon joinery, soft-close hardware, and termite-resistant seasoning across Tamil Nadu.',
            },
            {
              icon: Award,
              title: '2,400+ Happy TN Homes',
              desc: 'Direct showroom pricing near MGR Bus Stand Madurai with complimentary white-glove doorstep assembly.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 space-y-3"
            >
              <div className="h-10 w-10 rounded-xl bg-[#DCE5DD] text-[#3B6E6C] flex items-center justify-center">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-lg font-bold text-[#262422]">{pillar.title}</h2>
              <p className="text-xs sm:text-sm text-[#262422]/75 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Heritage, Multi-City Showrooms & Extensive Product Range */}
        <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-7 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#B85042]">
                Our Legacy &amp; Madurai Presence
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#262422]">
                Leading Steel &amp; Wood Furniture Manufacturer in Madurai
              </h2>
              <p className="text-sm sm:text-base text-[#262422]/85 leading-relaxed">
                We proudly operate showrooms in Madurai. We are a leading manufacturer and supplier of steel and wood furniture for both residential and commercial applications.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DCE5DD] text-[#3B6E6C] text-xs font-semibold">
                  <MapPin className="w-3 h-3" />
                  <span>Madurai</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#E7E8D1]/55 border border-[#D5D7BE] rounded-2xl p-6 space-y-3">
              <h3 className="font-serif text-xl font-bold text-[#262422]">
                Our Extensive Product Range Includes
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  'Steel and Wooden Cots',
                  'Wardrobes',
                  'Wooden Dining Tables',
                  'Wooden Kitchen Cabinets',
                  'Designer Beds',
                  'Wooden Tables',
                  'Designer TV Units',
                  'Modular Office Furniture',
                  'Wooden Office Furniture',
                  'Stylish Office Furniture',
                  'Conference Room Furniture',
                  'Kitchen Trolleys',
                  'Modern Kitchen Countertop Designs',
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F7F0] border border-[#D5D7BE] text-xs font-medium text-[#262422]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3B6E6C] shrink-0" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#D5D7BE] pt-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#262422]/85 leading-relaxed">
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#262422]">
                State-of-the-Art Facility
              </h3>
              <p>
                We are equipped with a state-of-the-art facility, enabling us to incorporate the latest technology into our production processes.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#262422]">
                Precision &amp; International Standards
              </h3>
              <p>
                Our highly skilled and dedicated team ensures precision in meeting client specifications, maintaining quality standards aligned with international benchmarks. We operate through specialized units led by experts with years of industry experience.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-lg font-bold text-[#262422]">
                100% Customer Satisfaction
              </h3>
              <p>
                We have earned the trust of our clients by consistently delivering high-quality products and ensuring safe, on-time delivery. Our organizational goal is to achieve 100% customer satisfaction, and we never compromise on quality.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision & Commitment */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Our Mission */}
          <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#B85042]">
              Our Mission
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#262422]">Deliver:</h3>
            <ul className="space-y-2.5 text-sm font-medium text-[#262422]">
              {['The Right Products', 'At the Right Price', 'At the Right Time'].map((line) => (
                <li key={line} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B85042] shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Vision */}
          <div className="bg-[#3B6E6C] text-[#F7F7F0] rounded-2xl p-6 sm:p-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#DCE5DD]">
              Our Vision
            </span>
            <h3 className="font-serif text-2xl font-bold leading-snug">
              To Become a Leader In Furniture Manufacturing, Specializing in Innovation and Design.
            </h3>
          </div>

          {/* Our Commitment */}
          <div className="bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-7 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#3B6E6C]">
              Our Commitment
            </span>
            <ul className="space-y-2.5 text-sm font-medium text-[#262422]">
              {[
                'Quality',
                'Job Satisfaction',
                'Productivity',
                'Continuous Improvement',
                'Growth and Prosperity',
              ].map((value) => (
                <li key={value} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3B6E6C] shrink-0" />
                  <span>{value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ContactUsPageProps {
  onBackHome: () => void;
  onGoToAbout: () => void;
}

export function ContactUsPage({ onBackHome, onGoToAbout }: ContactUsPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Custom Furniture Quote');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10 || !message.trim()) {
      setError('Please enter your name, a valid 10-digit phone number, and your message.');
      return;
    }
    setError('');
    setSubmittedRef('WDR-MSG-' + Math.floor(1000 + Math.random() * 9000));
  };

  return (
    <section className="bg-[#E7E8D1] py-10 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] hover:border-[#3B6E6C] text-xs sm:text-sm font-semibold text-[#262422] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#3B6E6C]" />
            <span>Back to Storefront</span>
          </button>

          <button
            type="button"
            onClick={onGoToAbout}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#F7F7F0] border border-[#D5D7BE] hover:border-[#B85042] text-xs sm:text-sm font-semibold text-[#262422] transition-colors"
          >
            <span>Read About Us</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Columns: Direct Madurai Showroom Details */}
          <div className="lg:col-span-5 bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B85042] mb-1.5">
                Contact Woodra Madurai
              </p>
              <h1 className="font-serif text-3xl font-bold text-[#262422]">
                Visit Our Showroom or Reach Us Directly
              </h1>
              <p className="text-sm text-[#262422]/75 mt-2">
                Walk in to feel our teakwood finishes, leatherette swatches, and orthopedic mattresses—or message our workshop team anytime.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-[#D5D7BE]">
              <a
                href={SHOWROOM_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE] hover:border-[#B85042] transition-colors"
              >
                <MapPin className="w-5 h-5 text-[#B85042] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#262422]/60">
                    Showroom Location (Open in Google Maps)
                  </p>
                  <p className="text-sm font-semibold text-[#262422] mt-0.5">
                    {SHOWROOM_ADDRESS}
                  </p>
                </div>
              </a>

              <a
                href={SHOWROOM_GMAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE] hover:border-[#3B6E6C] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#3B6E6C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#262422]/60">
                    Email Support (Compose in Gmail)
                  </p>
                  <p className="text-sm font-semibold text-[#262422] mt-0.5">{SHOWROOM_EMAIL}</p>
                </div>
              </a>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE]">
                <Phone className="w-5 h-5 text-[#3B6E6C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#262422]/60">
                    Phone &amp; WhatsApp Orders
                  </p>
                  <p className="text-sm font-semibold text-[#262422] tabular-nums mt-0.5">
                    <a
                      href="tel:+914522584910"
                      className="hover:text-[#B85042] underline-offset-2 hover:underline transition-colors"
                    >
                      +91 452 258 4910
                    </a>
                    {' · '}
                    <a
                      href="tel:+919842177420"
                      className="hover:text-[#B85042] underline-offset-2 hover:underline transition-colors"
                    >
                      +91 98421 77420
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#E7E8D1]/55 border border-[#D5D7BE]">
                <Clock className="w-5 h-5 text-[#B85042] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#262422]/60">
                    Showroom Hours
                  </p>
                  <p className="text-sm font-semibold text-[#262422] tabular-nums mt-0.5">
                    Open Daily: 10:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F7F0] border border-[#D5D7BE] rounded-2xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-bold text-[#262422] mb-1">
              Send Us a Message or Custom Requirement
            </h2>
            <p className="text-sm text-[#262422]/75 mb-6">
              Looking for bulk office setups, custom room dimensions, or Madurai home delivery dates? Write to us below.
            </p>

            {submittedRef ? (
              <div className="rounded-xl bg-[#A7BEAE]/25 border border-[#3B6E6C] p-6 space-y-3">
                <div className="flex items-center gap-2.5 text-[#3B6E6C]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-serif text-xl font-bold text-[#262422]">
                    Inquiry Received by Woodra Madurai
                  </h3>
                </div>
                <p className="text-sm text-[#262422]/85">
                  Thank you, <span className="font-semibold">{name}</span>. Our showroom specialist will reach out to{' '}
                  <span className="font-semibold tabular-nums">{phone}</span> within 2 business hours.
                </p>
                <p className="text-xs font-semibold text-[#3B6E6C] tabular-nums">
                  Ticket Reference: {submittedRef}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setMessage('');
                  }}
                  className="text-xs font-semibold text-[#B85042] underline pt-1"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Full Name</span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Meenakshi Sundaram"
                      className="mt-1 w-full h-11 px-3.5 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Mobile Number</span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="mt-1 w-full h-11 px-3.5 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm tabular-nums text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Email (Optional)</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1 w-full h-11 px-3.5 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-[#262422]">Inquiry Topic</span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1 w-full h-11 px-3.5 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                    >
                      <option>Custom Furniture Quote</option>
                      <option>Existing Order &amp; Delivery Status</option>
                      <option>Bulk Office / Hostel Order</option>
                      <option>Showroom Visit &amp; Swatch Request</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-[#262422]">Your Message</span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the furniture item, room measurements, or delivery pincode..."
                    className="mt-1 w-full p-3.5 rounded-lg bg-[#E7E8D1]/50 border border-[#D5D7BE] text-sm text-[#262422] focus:outline-none focus:border-[#3B6E6C]"
                  />
                </label>

                {error && <p className="text-xs font-medium text-[#B85042]">{error}</p>}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <a
                    href={SHOWROOM_GMAIL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#3B6E6C] hover:text-[#B85042] underline underline-offset-2"
                  >
                    Or compose directly in Gmail →
                  </a>
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-xl bg-[#3B6E6C] hover:bg-[#2F5957] text-[#F7F7F0] text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
