import React, { useState, useEffect } from 'react';
import portraitImg from './image/WhatsApp Image 2026-12-06 at 11.38.39 PM (1).jpeg';
import chambersImg from './image/WhatsApp Image 2026-12-06 at 11.38.39 PM.jpeg';
import courtImg2 from './image/WhatsApp Image 2026-12-06 at 11.38.45 PM.jpeg';
import {
  Scale,
  Shield,
  Briefcase,
  Globe,
  Building2,
  FileCheck,
  Landmark,
  Phone,
  Mail,
  Clock,
  MapPin,
  ArrowRight,
  Menu,
  X,
  SlidersHorizontal,
  Copy,
  Check,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  BookOpen,
} from 'lucide-react';

// ============================================================================
// CENTRALIZED EDITABLE CONFIGURATION (INITIAL_CHAMBERS_DATA)
// All personal, professional, practice-area, and contact particulars are stored
// here so Advocate Divyostav Singh can review and update every field cleanly.
// ============================================================================
const INITIAL_CHAMBERS_DATA = {
  brand: {
    monogram: 'DS',
    shortName: 'Divyostav Singh | Advocate, Supreme Court of India',
    heroTitle: ' Divyostav Singh | Advocate, Supreme Court of India',
    heroSubtitle: 'A Professional Legal Practice Built on Principle and Preparation.',
    heroEyebrow: 'Chambers & Legal Practice',
  },
  introduction: {
    eyebrow: 'About the Chambers',
    heading: 'Measured Representation Rooted in Law and Diligence',
    paragraphs: [
      'The Office of Advocate Divyostav Singh is an independent legal practice grounded in thorough statutory research, disciplined preparation, and adherence to the highest standards of professional conduct.',
      'Matters before courts, tribunals, and statutory authorities are approached with analytical clarity, procedural rigour, and an unwavering commitment to the rule of law. All engagements are conducted in strict accordance with the norms prescribed by the Bar Council of India.',
    ],
    pillars: [
      {
        title: 'Preparation',
        detail: 'Methodical examination of facts, pleadings, and applicable statutory frameworks.',
      },
      {
        title: 'Integrity',
        detail: 'Strict adherence to professional ethics, confidentiality, and candour before the Court.',
      },
      {
        title: 'Clarity',
        detail: 'Structured legal analysis and clear communication at every stage of proceedings.',
      },
    ],
  },
  practiceAreas: [
    {
      id: 'civil-litigation',
      title: 'Civil Litigation',
      icon: 'Scale',
      description: 'Regular bail, anticipatory bail, suspension of sentence, criminal appeals, FIR quashing and criminal revisions.',
      enabled: true,
    },
     {
      id: 'matrimonial disputes',
      title: 'Matrimonial & Family Disputes',
      icon: 'Shield',
      description: 'Divorce, maintenance, alimony, domestic violence, matrimonial cruelty, child custody, visitation rights and matrimonial settlement matters.',
      enabled: true,
    },
    {
      id: 'criminal-defense',
      title: 'Criminal Defense',
      icon: 'Shield',
      description: 'Defense representation, bail matters, quashing petitions, and criminal appellate proceedings.',
      enabled: true,
    },
    {
      id: 'service-law',
      title: 'Service Law',
      icon: 'Briefcase',
      description: 'Matters concerning public employment, departmental proceedings, and service tribunals.',
      enabled: true,
    },
    {
      id: 'customs-trade',
      title: 'Customs & Trade',
      icon: 'Globe',
      description: 'Advisory and adjudication proceedings relating to customs regulations and trade statutes.',
      enabled: true,
    },
    {
      id: 'commercial-law',
      title: 'Commercial Law',
      icon: 'Building2',
      description: 'Contractual disputes, commercial litigation, and statutory compliance matters.',
      enabled: true,
    },
    {
      id: 'consumer-protection',
      title: 'Consumer Protection',
      icon: 'FileCheck',
      description: 'Representation before District, State, and National Consumer Disputes Redressal Commissions.',
      enabled: true,
    },
  ],
  profile: {
    fullName: 'Advocate Divyostav Singh',
    academicQualifications: 'To be updated upon verification',
    professionalQualifications: 'To be updated upon verification',
    stateBarCouncil: 'To be updated upon verification',
    barAssociationMembership: 'To be updated upon verification',
  },
  contact: {
    officeAddress: '4061/ Parx Laureate/ Sector 108/ Noida - 20103',
    contactNumber: '8810281456',
    emailAddress: 'ddurgvanshi9@gmail.com',
    chambersHours: 'Court Working Days — Prior Confirmation Recommended',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Parx%20Laureate%2C%20Sector%20108%2C%20Noida%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  media: {
    portraitUrl: portraitImg,
    chambersUrl: chambersImg,
    gallery: [
      { src: portraitImg, alt: 'Advocate Divyostav Singh at the Supreme Court of India' },
      { src: chambersImg, alt: 'Advocate Divyostav Singh at Chambers Desk' },
      { src: courtImg2, alt: 'Advocate Divyostav Singh in Court Attire' },
    ],
  },
  social: {
    instagramUrl: 'https://www.instagram.com/advocatesc_07/',
    whatsappUrl: 'https://wa.me/918287430784',
    linkedinUrl: 'https://www.linkedin.com/in/adv-divyotsav-singh-2a5961208/',
  },
  topPhones: ['+91 8287430784', '+91 8810218456'],
};

// Icon registry for practice area cards
const PRACTICE_ICON_MAP = {
  Scale,
  Shield,
  Briefcase,
  Globe,
  Building2,
  FileCheck,
  Landmark,
  BookOpen,
};

// Helper to determine if a field still holds a placeholder value
const isPlaceholderValue = (val) => {
  if (!val || typeof val !== 'string') return true;
  const trimmed = val.trim().toLowerCase();
  return trimmed === '' || trimmed.includes('to be updated');
};

// ============================================================================
// ARCHITECTURAL SVG PLACEHOLDERS (No stock photos of random individuals)
// ============================================================================
const ChambersLibraryPlaceholderSVG = () => (
  <svg
    viewBox="0 0 480 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
    aria-hidden="true"
  >
    {/* Background */}
    <rect width="480" height="360" fill="#112236" />
    {/* Subtle Architectural Grid Lines */}
    <rect x="20" y="20" width="440" height="320" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />
    <rect x="28" y="28" width="424" height="304" stroke="#B8975A" strokeOpacity="0.18" strokeWidth="1" />

    {/* Classical Columns & Entablature */}
    <line x1="64" y1="76" x2="416" y2="76" stroke="#D4B982" strokeOpacity="0.55" strokeWidth="1" />
    <line x1="64" y1="84" x2="416" y2="84" stroke="#B8975A" strokeOpacity="0.3" strokeWidth="1" />
    <line x1="64" y1="284" x2="416" y2="284" stroke="#D4B982" strokeOpacity="0.55" strokeWidth="1" />

    {/* Left Column */}
    <rect x="86" y="84" width="24" height="200" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="94" y1="84" x2="94" y2="284" stroke="#B8975A" strokeOpacity="0.2" strokeWidth="1" />
    <line x1="102" y1="84" x2="102" y2="284" stroke="#B8975A" strokeOpacity="0.2" strokeWidth="1" />

    {/* Right Column */}
    <rect x="370" y="84" width="24" height="200" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="378" y1="84" x2="378" y2="284" stroke="#B8975A" strokeOpacity="0.2" strokeWidth="1" />
    <line x1="386" y1="84" x2="386" y2="284" stroke="#B8975A" strokeOpacity="0.2" strokeWidth="1" />

    {/* Center Law Library Bookshelves (Minimalist Line Art) */}
    <rect x="138" y="100" width="204" height="184" stroke="#B8975A" strokeOpacity="0.3" strokeWidth="1" />
    {/* Shelf dividers */}
    <line x1="138" y1="146" x2="342" y2="146" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="138" y1="192" x2="342" y2="192" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />
    <line x1="138" y1="238" x2="342" y2="238" stroke="#B8975A" strokeOpacity="0.35" strokeWidth="1" />

    {/* Stylized Law Reporter Volumes on Shelves */}
    {[152, 164, 176, 188, 200, 218, 230, 242, 260, 272, 284, 296, 314, 326].map((x, i) => (
      <rect
        key={`s1-${i}`}
        x={x}
        y={114 + (i % 3) * 3}
        width="8"
        height={32 - (i % 3) * 3}
        stroke="#D4B982"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
    ))}
    {[150, 162, 174, 192, 204, 216, 228, 246, 258, 270, 288, 300, 312, 324].map((x, i) => (
      <rect
        key={`s2-${i}`}
        x={x}
        y={160 + ((i + 1) % 3) * 3}
        width="8"
        height={32 - ((i + 1) % 3) * 3}
        stroke="#D4B982"
        strokeOpacity="0.3"
        strokeWidth="0.9"
      />
    ))}
    {[154, 166, 178, 190, 208, 220, 232, 250, 262, 274, 286, 304, 316, 328].map((x, i) => (
      <rect
        key={`s3-${i}`}
        x={x}
        y={206 + (i % 2) * 4}
        width="8"
        height={32 - (i % 2) * 4}
        stroke="#D4B982"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
    ))}
    {[152, 164, 176, 194, 206, 218, 236, 248, 260, 272, 290, 302, 314, 326].map((x, i) => (
      <rect
        key={`s4-${i}`}
        x={x}
        y={252 + ((i + 1) % 2) * 3}
        width="8"
        height={32 - ((i + 1) % 2) * 3}
        stroke="#D4B982"
        strokeOpacity="0.25"
        strokeWidth="0.9"
      />
    ))}

    {/* Subtle Architectural Center Crest */}
    <circle cx="240" cy="54" r="10" stroke="#B8975A" strokeOpacity="0.45" strokeWidth="1" />
    <circle cx="240" cy="54" r="3" fill="#B8975A" fillOpacity="0.55" />
  </svg>
);

// Social Icons (Instagram, WhatsApp, LinkedIn)
const InstagramIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const WhatsAppIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const LinkedInIcon = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// 1. NAVBAR COMPONENT
// ============================================================================
const Navbar = ({ brand, social, topPhones, activeSection, isScrolled }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'practice-areas', label: 'Practice Areas' },
    { id: 'contact', label: 'Contact' },
  ];

  const socialLinks = [
    { name: 'Instagram', href: social?.instagramUrl || '', Icon: InstagramIcon },
    { name: 'WhatsApp', href: social?.whatsappUrl || '', Icon: WhatsAppIcon },
    { name: 'LinkedIn', href: social?.linkedinUrl || '', Icon: LinkedInIcon },
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0D1B2A]/95 backdrop-blur-md border-b border-[#B8975A]/30 shadow-sm'
          : 'bg-[#0D1B2A] border-b border-transparent'
      }`}
    >
      {/* Top Contact Bar */}
      {topPhones && topPhones.length > 0 && (
        <div className="bg-[#091420] border-b border-[#B8975A]/20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-1.5 flex flex-wrap items-center justify-end gap-x-5 gap-y-1 text-[11px] sm:text-xs font-sans text-[#F7F5F0]/85">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              {topPhones.map((phone, idx) => (
                <React.Fragment key={phone}>
                  {idx > 0 && <span className="text-[#B8975A]/50" aria-hidden="true">|</span>}
                  <a
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#D4B982] transition-colors"
                  >
                    <Phone className="w-3 h-3 text-[#D4B982]" />
                    <span>{phone}</span>
                  </a>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}

      <div
        className={`max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'py-3' : 'py-4'
        }`}
      >
        {/* Brand Monogram & Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-3.5 group focus:outline-none"
          aria-label="Office of Adv. Divyostav Singh - Home"
        >
          <span className="w-10 h-10 flex items-center justify-center border border-[#B8975A]/75 text-[#D4B982] font-serif text-base tracking-[0.14em] transition-colors duration-300 group-hover:border-[#D4B982] group-hover:bg-[#B8975A]/10">
            {brand.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl text-[#F7F5F0] tracking-wide leading-tight">
              {brand.shortName}
            </span>
          </div>
        </a>

        {/* Desktop Navigation & Social Icons */}
        <div className="hidden md:flex items-center gap-8">
          <nav aria-label="Primary Navigation" className="flex items-center gap-9">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative text-xs uppercase tracking-[0.18em] font-sans transition-colors duration-200 py-1 ${
                    isActive ? 'text-[#D4B982]' : 'text-[#F7F5F0]/80 hover:text-[#FFFFFF]'
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#B8975A] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 pl-6 border-l border-[#B8975A]/30">
            {socialLinks.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href || '#'}
                target={href ? '_blank' : undefined}
                rel={href ? 'noopener noreferrer' : undefined}
                onClick={(e) => {
                  if (!href) e.preventDefault();
                }}
                aria-label={name}
                title={name}
                className="w-8 h-8 flex items-center justify-center border border-[#B8975A]/40 text-[#F7F5F0]/80 hover:text-[#D4B982] hover:border-[#D4B982] transition-colors duration-200"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Social Icons & Menu Toggle */}
        <div className="md:hidden flex items-center gap-2">
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href || '#'}
              target={href ? '_blank' : undefined}
              rel={href ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (!href) e.preventDefault();
              }}
              aria-label={name}
              title={name}
              className="w-8 h-8 flex items-center justify-center border border-[#B8975A]/40 text-[#F7F5F0]/80 hover:text-[#D4B982] transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-[#F7F5F0] hover:text-[#D4B982] transition-colors focus:outline-none"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0D1B2A] border-t border-[#B8975A]/20 ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="px-6 py-4 flex flex-col divide-y divide-[#B8975A]/15">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`py-3.5 text-xs uppercase tracking-[0.2em] font-sans transition-colors ${
                  isActive ? 'text-[#D4B982]' : 'text-[#F7F5F0]/85 hover:text-[#D4B982]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

// ============================================================================
// 2. HERO SECTION (#home)
// ============================================================================
const HeroSection = ({ brand, portraitUrl }) => {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative bg-[#0D1B2A] text-[#F7F5F0] pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32 overflow-hidden"
    >
      {/* Subtle Architectural Hairline Framing */}
      <div
        className="pointer-events-none absolute inset-x-0 top-24 bottom-12 max-w-7xl mx-auto border-x border-[#B8975A]/10"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Typography */}
          <div className="lg:col-span-7 animate-fade-up">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#D4B982] font-sans font-medium mb-5">
              {brand.heroEyebrow}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] text-[#FFFFFF] font-normal leading-[1.14] tracking-tight">
              {brand.heroTitle}
            </h1>

            {/* Thin Antique-Gold Rule */}
            <div className="w-20 h-[1px] bg-[#B8975A] my-7" />

            <p className="font-serif text-xl sm:text-2xl text-[#F7F5F0]/85 font-light leading-relaxed max-w-xl">
              {brand.heroSubtitle}
            </p>

            {/* Neutral Informational Links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#B8975A]/75 text-[#F7F5F0] text-xs uppercase tracking-[0.18em] font-sans hover:bg-[#B8975A]/15 hover:border-[#D4B982] transition-all duration-200 group"
              >
                <span>Contact Information</span>
                <ArrowRight className="w-4 h-4 text-[#D4B982] transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#profile"
                onClick={(e) => scrollToSection(e, 'profile')}
                className="text-xs uppercase tracking-[0.18em] font-sans text-[#F7F5F0]/75 hover:text-[#D4B982] border-b border-transparent hover:border-[#B8975A]/60 pb-1 transition-colors duration-200"
              >
                Advocate Profile
              </a>
            </div>
          </div>

          {/* Right Column: Museum-Grade Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end animate-fade-up-delayed">
            <div className="w-full max-w-[360px]">
              {/* Double-Framed Architectural Border */}
              <div className="p-3 border border-[#B8975A]/45 bg-[#0F2033]">
                <div className="relative aspect-[4/5] w-full border border-[#B8975A]/25 bg-[#12263A] overflow-hidden flex flex-col items-center justify-center">
                  {portraitUrl ? (
                    <img
                      src={portraitUrl}
                      alt="Advocate Divyostav Singh"
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                      {/* Subtle Corner Accents */}
                      <div className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#B8975A]/40" />
                      <div className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#B8975A]/40" />
                      <div className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#B8975A]/40" />
                      <div className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#B8975A]/40" />

                      {/* Monogram Crest */}
                      <div className="w-24 h-24 rounded-full border border-[#B8975A]/45 flex items-center justify-center mb-6">
                        <div className="w-20 h-20 rounded-full border border-[#B8975A]/25 flex items-center justify-center">
                          <span className="font-serif text-2xl tracking-[0.16em] text-[#D4B982]">
                            {brand.monogram}
                          </span>
                        </div>
                      </div>

                      <p className="text-[11px] uppercase tracking-[0.26em] text-[#D4B982] font-sans mb-2">
                        Adv. D.S.
                      </p>
                      <div className="w-10 h-[1px] bg-[#B8975A]/50 mb-3" />
                      <p className="font-serif text-sm text-[#F7F5F0]/70 italic">
                        Office of Adv. Divyostav Singh
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] tracking-[0.12em] uppercase text-[#F7F5F0]/55 font-sans">
                {portraitUrl
                  ? 'Advocate Divyostav Singh'
                  : 'Advocate Portrait — Photograph to be Provided'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 4. INTRODUCTION SECTION (#about)
// ============================================================================
const IntroSection = ({ introduction, chambersUrl, gallery }) => {
  return (
    <section id="about" className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Chambers / Law Library Image Frame */}
          <div className="lg:col-span-5">
            <div className="bg-[#FFFFFF] p-3 border border-[#E6E1D6] shadow-sm">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#112236]">
                {chambersUrl ? (
                  <img
                    src={chambersUrl}
                    alt="Chambers and Law Library"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <ChambersLibraryPlaceholderSVG />
                )}
              </div>
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-[#52606D] font-sans">
              {chambersUrl
                ? 'Office of Adv. Divyostav Singh — Chambers'
                : 'Chambers & Law Library — Photograph to be Provided'}
            </p>
          </div>

          {/* Right Column: Factual Editorial Introduction */}
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#B8975A] font-sans font-medium mb-3">
              {introduction.eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#1C232B] font-medium leading-tight">
              {introduction.heading}
            </h2>
            <div className="w-16 h-[1px] bg-[#B8975A] my-6" />

            <div className="space-y-5 text-[15px] sm:text-base text-[#52606D] leading-relaxed font-sans font-light">
              {introduction.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Three-Point Factual Pillars */}
            <div className="mt-10 pt-8 border-t border-[#DFD9CC] grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {introduction.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className={idx > 0 ? 'sm:border-l sm:border-[#DFD9CC] sm:pl-6' : ''}
                >
                  <h3 className="font-serif text-lg text-[#1C232B] font-medium mb-1.5">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#52606D] leading-relaxed font-sans">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Uploaded Chambers & Practice Photographs Gallery */}
        {gallery && gallery.length > 0 && (
          <div className="mt-16 pt-14 border-t border-[#DFD9CC]">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#B8975A] font-sans font-medium mb-2">
                  Gallery
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#1C232B] font-medium">
                  Chambers &amp; Court Appearances
                </h3>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFFFF] p-2.5 border border-[#E6E1D6] shadow-sm"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#112236]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// ============================================================================
// 5. AREAS OF PRACTICE SECTION (#practice-areas)
// ============================================================================
const PracticeAreasSection = ({ practiceAreas }) => {
  const activeAreas = practiceAreas.filter((area) => area.enabled);

  return (
    <section id="practice-areas" className="bg-[#FFFFFF] py-20 sm:py-28 border-b border-[#E6E1D6]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Centered Editorial Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B8975A] font-sans font-medium mb-3">
            Areas of Practice
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C232B] font-medium">
            Practice Areas
          </h2>
          <div className="w-14 h-[1px] bg-[#B8975A] mx-auto my-5" />
          <p className="text-sm sm:text-[15px] text-[#52606D] leading-relaxed font-sans font-light">
            The chambers handle matters across select branches of litigation and statutory practice,
            subject to confirmation of published areas by Advocate Divyostav Singh.
          </p>
        </div>

        {/* 6 Uniform Premium Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {activeAreas.map((area) => {
            const IconComponent = PRACTICE_ICON_MAP[area.icon] || Scale;
            return (
              <article
                key={area.id}
                className="group relative bg-[#FFFFFF] border border-[#E6E1D6] p-8 flex flex-col justify-between min-h-[220px] transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-[#D4B982]/70"
              >
                {/* Top Antique-Gold Accent Bar on Hover */}
                <span
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[#B8975A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  aria-hidden="true"
                />

                <div>
                  <div className="w-11 h-11 flex items-center justify-center bg-[#F7F5F0] border border-[#E6E1D6] text-[#0D1B2A] group-hover:text-[#B8975A] group-hover:border-[#B8975A]/50 transition-colors duration-300 mb-6">
                    <IconComponent className="w-5 h-5 stroke-[1.5]" />
                  </div>

                  <h3 className="font-serif text-2xl text-[#1C232B] font-medium mb-3">
                    {area.title}
                  </h3>

                  <p className="text-sm text-[#52606D] leading-relaxed font-sans font-light">
                    {area.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Discreet Factual Footnote */}
        <p className="mt-10 text-center text-xs text-[#52606D]/85 font-sans italic">
          Note: The practice areas listed above are provisional placeholders and are to be published
          strictly as confirmed by Advocate Divyostav Singh.
        </p>
      </div>
    </section>
  );
};

// ============================================================================
// 6. ADVOCATE PROFILE SECTION (#profile)
// ============================================================================
const ProfileSection = ({ profile, practiceAreas }) => {
  const activePracticeTitles = practiceAreas
    .filter((a) => a.enabled)
    .map((a) => a.title)
    .join('  •  ');

  const ledgerRows = [
    { label: "Advocate's Full Name", value: profile.fullName },
    { label: 'Academic Qualifications', value: profile.academicQualifications },
    { label: 'Professional Qualifications', value: profile.professionalQualifications },
    { label: 'State Bar Council', value: profile.stateBarCouncil },
    { label: 'Bar Association Membership', value: profile.barAssociationMembership },
    {
      label: 'Areas of Practice',
      value: activePracticeTitles || 'To be updated upon verification',
    },
  ];

  return (
    <section id="profile" className="bg-[#F7F5F0] py-20 sm:py-28 border-b border-[#E6E1D6]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B8975A] font-sans font-medium mb-3">
            Advocate Profile
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C232B] font-medium">
            Professional Particulars
          </h2>
          <div className="w-14 h-[1px] bg-[#B8975A] mx-auto mt-5" />
        </div>

        {/* Document-Style Credential Ledger Card */}
        <div className="bg-[#FFFFFF] border border-[#E6E1D6] shadow-sm">
          <div className="h-[3px] w-full bg-[#B8975A]" />
          <div className="p-6 sm:p-10 lg:p-12">
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 divide-y divide-[#EFECE4] md:divide-y-0">
              {ledgerRows.map((row, idx) => {
                const isPlaceholder = isPlaceholderValue(row.value);
                return (
                  <div
                    key={row.label}
                    className={`py-5 md:border-b md:border-[#EFECE4] ${
                      idx >= ledgerRows.length - 2 ? 'md:border-b-0' : ''
                    }`}
                  >
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B8975A] font-sans font-medium mb-1.5">
                      {row.label}
                    </dt>
                    <dd
                      className={`font-serif text-lg leading-snug ${
                        isPlaceholder ? 'text-[#52606D]/75 italic' : 'text-[#1C232B]'
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>

        {/* Governance Footnote */}
        <p className="mt-6 text-center text-xs text-[#52606D]/85 font-sans leading-relaxed">
          All professional particulars above are subject to verification and confirmation by
          Advocate Divyostav Singh prior to final publication, in compliance with Bar Council of
          India norms.
        </p>
      </div>
    </section>
  );
};

// ============================================================================
// 7. CONTACT SECTION (#contact)
// ============================================================================
const ContactSection = ({ contact }) => {
  const hasRealPhone = !isPlaceholderValue(contact.contactNumber);
  const hasRealEmail = !isPlaceholderValue(contact.emailAddress);
  const hasValidMap =
    contact.googleMapsEmbedUrl &&
    contact.googleMapsEmbedUrl.trim().startsWith('https://');

  const contactItems = [
    {
      icon: Building2,
      label: 'Office Address',
      value: contact.officeAddress,
      type: 'text',
    },
    {
      icon: Phone,
      label: 'Contact Number',
      value: contact.contactNumber,
      type: hasRealPhone ? 'tel' : 'text',
    },
    {
      icon: Mail,
      label: 'Professional Email Address',
      value: contact.emailAddress,
      type: hasRealEmail ? 'mailto' : 'text',
    },
    {
      icon: Clock,
      label: 'Chambers Hours',
      value: contact.chambersHours,
      type: 'text',
    },
  ];

  return (
    <section id="contact" className="bg-[#FFFFFF] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#B8975A] font-sans font-medium mb-3">
            Contact Information
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1C232B] font-medium">
            Chambers &amp; Office Details
          </h2>
          <div className="w-16 h-[1px] bg-[#B8975A] my-5" />
          <p className="text-sm sm:text-[15px] text-[#52606D] leading-relaxed font-sans font-light">
            The particulars below are provided strictly for informational and correspondence
            purposes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Structured Contact Details */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#F7F5F0] border border-[#E6E1D6] p-7 sm:p-10">
            <div className="divide-y divide-[#E4DEC9]/80">
              {contactItems.map((item) => {
                const Icon = item.icon;
                const isPlaceholder = isPlaceholderValue(item.value);
                return (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0 flex items-start gap-4">
                    <div className="mt-0.5 w-9 h-9 shrink-0 flex items-center justify-center bg-[#FFFFFF] border border-[#E6E1D6] text-[#B8975A]">
                      <Icon className="w-4 h-4 stroke-[1.6]" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#52606D] font-sans font-medium mb-1">
                        {item.label}
                      </p>
                      {item.type === 'tel' ? (
                        <a
                          href={`tel:${item.value.replace(/\s+/g, '')}`}
                          className="font-serif text-lg text-[#1C232B] hover:text-[#B8975A] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : item.type === 'mailto' ? (
                        <a
                          href={`mailto:${item.value}`}
                          className="font-serif text-lg text-[#1C232B] hover:text-[#B8975A] transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p
                          className={`font-serif text-lg leading-snug ${
                            isPlaceholder ? 'text-[#52606D]/75 italic' : 'text-[#1C232B]'
                          }`}
                        >
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Office Location / Google Maps Embed */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[340px] border border-[#E6E1D6] bg-[#F7F5F0] p-3 flex flex-col">
              {hasValidMap ? (
                <iframe
                  title="Office Location Map - Office of Adv. Divyostav Singh"
                  src={contact.googleMapsEmbedUrl}
                  className="w-full h-full min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  className="relative flex-1 w-full bg-[#112236] border border-[#B8975A]/30 flex flex-col items-center justify-center p-8 text-center overflow-hidden"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(184,151,90,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,151,90,0.08) 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                >
                  <div className="w-12 h-12 rounded-full border border-[#B8975A]/55 bg-[#0D1B2A] flex items-center justify-center text-[#D4B982] mb-4">
                    <MapPin className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <p className="font-serif text-xl text-[#F7F5F0] mb-2">
                    Office Location Map
                  </p>
                  <div className="w-10 h-[1px] bg-[#B8975A]/50 mb-3" />
                  <p className="text-xs uppercase tracking-[0.14em] text-[#F7F5F0]/65 font-sans max-w-xs leading-relaxed">
                    Verified Google Maps Embed to be Linked
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 8. FOOTER COMPONENT
// ============================================================================
const Footer = ({ brand, contact, onOpenEditor }) => {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#0D1B2A] text-[#F7F5F0] border-t border-[#B8975A]/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand & BCI Notice */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 flex items-center justify-center border border-[#B8975A]/70 text-[#D4B982] font-serif text-sm tracking-[0.14em]">
                {brand.monogram}
              </span>
              <span className="font-serif text-xl text-[#FFFFFF] tracking-wide">
                {brand.shortName}
              </span>
            </div>
            <p className="font-serif text-sm text-[#D4B982]/90 italic mb-4">
              {brand.heroSubtitle}
            </p>
            <p className="text-xs text-[#F7F5F0]/60 leading-relaxed font-sans max-w-md">
              This website is strictly informational in nature and is maintained in accordance with
              Rule 36 of the Bar Council of India Rules. Nothing herein constitutes solicitation,
              advertisement, or legal advice.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#D4B982] font-sans font-medium mb-5">
              Navigation
            </h3>
            <ul className="space-y-3 text-sm font-sans text-[#F7F5F0]/75">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'practice-areas', label: 'Practice Areas' },
                { id: 'profile', label: 'Advocate Profile' },
                { id: 'contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => scrollTo(e, link.id)}
                    className="hover:text-[#D4B982] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verified Contact Details */}
          <div className="md:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#D4B982] font-sans font-medium mb-5">
              Chambers Contact
            </h3>
            <ul className="space-y-3 text-sm font-sans text-[#F7F5F0]/75">
              <li>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#F7F5F0]/45 mb-0.5">
                  Office Address
                </span>
                <span className={isPlaceholderValue(contact.officeAddress) ? 'italic text-[#F7F5F0]/55' : ''}>
                  {contact.officeAddress}
                </span>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#F7F5F0]/45 mb-0.5">
                  Contact Number
                </span>
                <span className={isPlaceholderValue(contact.contactNumber) ? 'italic text-[#F7F5F0]/55' : ''}>
                  {contact.contactNumber}
                </span>
              </li>
              <li>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#F7F5F0]/45 mb-0.5">
                  Email
                </span>
                <span className={isPlaceholderValue(contact.emailAddress) ? 'italic text-[#F7F5F0]/55' : 'break-all'}>
                  {contact.emailAddress}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#F7F5F0]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F5F0]/60 font-sans">
          <p>&copy; 2026 {brand.shortName}. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex items-center gap-1.5 text-[#F7F5F0]/55 hover:text-[#D4B982] transition-colors"
              title="Open discreet Draft Editor to customize chambers particulars"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit Draft Particulars</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// 9. DISCREET DRAFT EDITOR DRAWER
// Allows Advocate Divyostav Singh to edit all fields, upload local preview
// images, and copy the updated JSON configuration for deployment.
// ============================================================================
const DraftEditorDrawer = ({ isOpen, onClose, data, setData, onReset }) => {
  const [activeTab, setActiveTab] = useState('general');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const updateSection = (section, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleImageUpload = (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateSection('media', field, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const updatePracticeArea = (id, field, value) => {
    setData((prev) => ({
      ...prev,
      practiceAreas: prev.practiceAreas.map((area) =>
        area.id === id ? { ...area, [field]: value } : area
      ),
    }));
  };

  const addPracticeArea = () => {
    const newId = `area-${Date.now()}`;
    setData((prev) => ({
      ...prev,
      practiceAreas: [
        ...prev.practiceAreas,
        {
          id: newId,
          title: 'New Practice Area',
          icon: 'Scale',
          description: 'Factual description to be updated upon verification.',
          enabled: true,
        },
      ],
    }));
  };

  const removePracticeArea = (id) => {
    setData((prev) => ({
      ...prev,
      practiceAreas: prev.practiceAreas.filter((area) => area.id !== id),
    }));
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General' },
    { id: 'profile', label: 'Profile' },
    { id: 'practice', label: 'Practice Areas' },
    { id: 'contact', label: 'Contact & Media' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0D1B2A]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Draft Particulars Editor"
    >
      <div className="w-full max-w-xl bg-[#FFFFFF] h-full shadow-2xl flex flex-col border-l border-[#E6E1D6]">
        {/* Header */}
        <div className="px-6 py-5 bg-[#0D1B2A] text-[#F7F5F0] flex items-center justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#D4B982] font-sans">
              Chambers Configuration
            </p>
            <h2 className="font-serif text-xl">Draft Particulars Editor</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#F7F5F0]/75 hover:text-[#FFFFFF] transition-colors"
            aria-label="Close Draft Editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex overflow-x-auto border-b border-[#E6E1D6] bg-[#F7F5F0] px-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-3 text-[11px] uppercase tracking-[0.14em] font-sans whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-[#B8975A] text-[#1C232B] font-medium'
                  : 'border-transparent text-[#52606D] hover:text-[#1C232B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-sm font-sans">
          {activeTab === 'general' && (
            <>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52606D] mb-1.5">
                  Hero Supporting Heading
                </label>
                <input
                  type="text"
                  value={data.brand.heroSubtitle}
                  onChange={(e) => updateSection('brand', 'heroSubtitle', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#D9D3C7] text-[#1C232B] focus:outline-none focus:border-[#B8975A]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52606D] mb-1.5">
                  Introduction Heading
                </label>
                <input
                  type="text"
                  value={data.introduction.heading}
                  onChange={(e) => updateSection('introduction', 'heading', e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[#D9D3C7] text-[#1C232B] focus:outline-none focus:border-[#B8975A]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52606D] mb-1.5">
                  Introduction Paragraphs (one per line)
                </label>
                <textarea
                  rows={6}
                  value={data.introduction.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    updateSection(
                      'introduction',
                      'paragraphs',
                      e.target.value.split(/\n\s*\n/).filter((p) => p.trim() !== '')
                    )
                  }
                  className="w-full px-3.5 py-2.5 border border-[#D9D3C7] text-[#1C232B] focus:outline-none focus:border-[#B8975A] leading-relaxed"
                />
              </div>
            </>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-4">
              {[
                { key: 'fullName', label: "Advocate's Full Name" },
                { key: 'academicQualifications', label: 'Academic Qualifications' },
                { key: 'professionalQualifications', label: 'Professional Qualifications' },
                { key: 'stateBarCouncil', label: 'State Bar Council' },
                { key: 'barAssociationMembership', label: 'Bar Association Membership' },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs uppercase tracking-wider text-[#52606D] mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={data.profile[field.key]}
                    onChange={(e) => updateSection('profile', field.key, e.target.value)}
                    className="w-full px-3.5 py-2 border border-[#D9D3C7] text-[#1C232B] focus:outline-none focus:border-[#B8975A]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'practice' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-xs text-[#52606D]">
                  Toggle visibility or edit provisional practice areas.
                </p>
                <button
                  type="button"
                  onClick={addPracticeArea}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0D1B2A] text-[#F7F5F0] text-xs uppercase tracking-wider hover:bg-[#162B42]"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Area
                </button>
              </div>

              {data.practiceAreas.map((area) => (
                <div
                  key={area.id}
                  className="p-4 border border-[#E6E1D6] bg-[#F7F5F0]/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={area.title}
                      onChange={(e) => updatePracticeArea(area.id, 'title', e.target.value)}
                      className="flex-1 px-3 py-1.5 bg-[#FFFFFF] border border-[#D9D3C7] text-[#1C232B] font-medium focus:outline-none focus:border-[#B8975A]"
                    />
                    <button
                      type="button"
                      onClick={() => updatePracticeArea(area.id, 'enabled', !area.enabled)}
                      className="p-2 border border-[#D9D3C7] bg-[#FFFFFF] text-[#52606D] hover:text-[#1C232B]"
                      title={area.enabled ? 'Hide from public view' : 'Show in public view'}
                    >
                      {area.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => removePracticeArea(area.id)}
                      className="p-2 border border-[#D9D3C7] bg-[#FFFFFF] text-[#52606D] hover:text-red-700"
                      title="Remove practice area"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={area.description}
                    onChange={(e) => updatePracticeArea(area.id, 'description', e.target.value)}
                    className="w-full px-3 py-1.5 bg-[#FFFFFF] border border-[#D9D3C7] text-xs text-[#52606D] focus:outline-none focus:border-[#B8975A]"
                  />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              {[
                { key: 'officeAddress', label: 'Office Address' },
                { key: 'contactNumber', label: 'Contact Number' },
                { key: 'emailAddress', label: 'Professional Email Address' },
                { key: 'chambersHours', label: 'Chambers Hours' },
                {
                  key: 'googleMapsEmbedUrl',
                  label: 'Google Maps Embed URL (https://www.google.com/maps/embed?...)',
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs uppercase tracking-wider text-[#52606D] mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={data.contact[field.key]}
                    onChange={(e) => updateSection('contact', field.key, e.target.value)}
                    className="w-full px-3.5 py-2 border border-[#D9D3C7] text-[#1C232B] focus:outline-none focus:border-[#B8975A]"
                  />
                </div>
              ))}

              {/* Local Preview Image Uploads */}
              <div className="pt-4 border-t border-[#E6E1D6] space-y-4">
                <p className="text-xs uppercase tracking-wider text-[#B8975A] font-medium">
                  Local Preview Photographs
                </p>

                <div className="flex items-center justify-between gap-3 p-3.5 bg-[#F7F5F0] border border-[#E6E1D6]">
                  <div>
                    <p className="text-xs font-medium text-[#1C232B]">Advocate Portrait</p>
                    <p className="text-[11px] text-[#52606D]">
                      {data.media.portraitUrl ? 'Custom image loaded' : 'Using architectural placeholder'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] border border-[#D9D3C7] text-xs text-[#1C232B] hover:border-[#B8975A]">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload('portraitUrl', e)}
                      />
                    </label>
                    {data.media.portraitUrl && (
                      <button
                        type="button"
                        onClick={() => updateSection('media', 'portraitUrl', '')}
                        className="p-1.5 border border-[#D9D3C7] bg-[#FFFFFF] text-[#52606D] hover:text-[#1C232B]"
                        title="Revert to placeholder"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 p-3.5 bg-[#F7F5F0] border border-[#E6E1D6]">
                  <div>
                    <p className="text-xs font-medium text-[#1C232B]">Chambers / Law Library</p>
                    <p className="text-[11px] text-[#52606D]">
                      {data.media.chambersUrl ? 'Custom image loaded' : 'Using architectural placeholder'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFFFF] border border-[#D9D3C7] text-xs text-[#1C232B] hover:border-[#B8975A]">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload('chambersUrl', e)}
                      />
                    </label>
                    {data.media.chambersUrl && (
                      <button
                        type="button"
                        onClick={() => updateSection('media', 'chambersUrl', '')}
                        className="p-1.5 border border-[#D9D3C7] bg-[#FFFFFF] text-[#52606D] hover:text-[#1C232B]"
                        title="Revert to placeholder"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-[#F7F5F0] border-t border-[#E6E1D6] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs text-[#52606D] hover:text-[#1C232B] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleCopyJson}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0D1B2A] text-[#F7F5F0] text-xs uppercase tracking-[0.14em] hover:bg-[#162B42] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#D4B982]" />
                <span>JSON Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#D4B982]" />
                <span>Copy JSON Config</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [chambersData, setChambersData] = useState(INITIAL_CHAMBERS_DATA);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [editorOpen, setEditorOpen] = useState(false);

  // Scroll listener for navbar elevation & active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sectionIds = ['home', 'about', 'practice-areas', 'profile', 'contact'];
      const scrollPos = window.scrollY + 140;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          const current = sectionIds[i] === 'profile' ? 'about' : sectionIds[i];
          setActiveSection(current);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1C232B] antialiased selection:bg-[#B8975A]/25 selection:text-[#0D1B2A]">
      {/* Typography & Subtle Entrance Animations */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Inter:wght@300;400;500&display=swap');

        html {
          scroll-behavior: smooth;
        }
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
        }
        .font-sans {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-up {
          animation: fadeUp 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-fade-up-delayed {
          opacity: 0;
          animation: fadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards;
        }
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out forwards;
        }
      `}</style>

      {/* Navigation Bar */}
      <Navbar
        brand={chambersData.brand}
        social={chambersData.social}
        topPhones={chambersData.topPhones}
        activeSection={activeSection}
        isScrolled={isScrolled}
      />

      {/* Main Content Landmarks */}
      <main>
        <HeroSection
          brand={chambersData.brand}
          portraitUrl={chambersData.media.portraitUrl}
        />

        <IntroSection
          introduction={chambersData.introduction}
          chambersUrl={chambersData.media.chambersUrl}
          gallery={chambersData.media.gallery}
        />

        <PracticeAreasSection practiceAreas={chambersData.practiceAreas} />

        <ProfileSection
          profile={chambersData.profile}
          practiceAreas={chambersData.practiceAreas}
        />

        <ContactSection contact={chambersData.contact} />
      </main>

      {/* Footer */}
      <Footer
        brand={chambersData.brand}
        contact={chambersData.contact}
        onOpenEditor={() => setEditorOpen(true)}
      />

      {/* Discreet Draft Particulars Editor Drawer */}
      <DraftEditorDrawer
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        data={chambersData}
        setData={setChambersData}
        onReset={() => setChambersData(INITIAL_CHAMBERS_DATA)}
      />
    </div>
  );
}