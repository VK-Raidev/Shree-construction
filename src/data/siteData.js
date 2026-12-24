const businessPhone = import.meta.env.VITE_BUSINESS_PHONE?.replace(/[^\d+]/g, '')
const phoneDisplay = import.meta.env.VITE_PHONE_DISPLAY
const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')
const officeAddress = import.meta.env.VITE_OFFICE_ADDRESS
const gmailAddress = import.meta.env.VITE_CONTACT_GMAIL?.trim()
const contactLinks = {
  instagram: import.meta.env.VITE_CONTACT_INSTAGRAM_URL?.trim(),
  twitter: import.meta.env.VITE_CONTACT_TWITTER_URL?.trim(),
  facebook: import.meta.env.VITE_CONTACT_FACEBOOK_URL?.trim(),
}

if (!/^\+\d{8,15}$/.test(businessPhone ?? '')) {
  throw new Error('Set VITE_BUSINESS_PHONE in the project .env file.')
}

if (!phoneDisplay || !/^\d{8,15}$/.test(whatsappNumber ?? '')) {
  throw new Error('Set VITE_PHONE_DISPLAY and VITE_WHATSAPP_NUMBER in the project .env file.')
}

if (!officeAddress) {
  throw new Error('Set VITE_OFFICE_ADDRESS in the project .env file.')
}

export const business = {
  name: 'Shree Ji Engineering & Construction',
  phone: businessPhone,
  phoneDisplay,
  whatsappNumber,
  address: officeAddress,
  gmail: gmailAddress,
  contactLinks,
  city: 'Lucknow, Uttar Pradesh',
  serviceArea: 'Lucknow and nearby cities',
}

export const navigationLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Construction', href: '#construction-types' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export const serviceItems = [
  {
    title: 'Architectural Planning & Designing',
    description: 'Thoughtful planning and design support to shape functional spaces.',
    image: '/images/architectural-plans.webp',
    imageAlt: 'Architectural residential floor plan used as a design reference',
  },
  {
    title: 'Interior & Finishing Work',
    description: 'Interior and finishing solutions that bring the completed space together.',
    image: '/images/interior-finishing.webp',
    imageAlt: 'Modern interior finishing used as a reference image',
  },
  {
    title: 'Building Map & 3D Elevation',
    description: 'Building layout and 3D elevation concepts to help visualise your project.',
    image: '/images/architectural-plans.webp',
    imageAlt: 'Residential floor plan used as an architectural reference',
  },
  {
    title: 'Complete Turnkey Construction',
    description: 'A coordinated construction solution covering the agreed project scope from start to finish.',
    image: '/images/construction-site.webp',
    imageAlt: 'Building under construction shown as a reference image',
  },
  {
    title: 'Civil Construction',
    description: 'Core civil construction work for residential and commercial building projects.',
    image: '/images/construction-site.webp',
    imageAlt: 'Civil construction site shown as a reference image',
  },
  {
    title: 'Structural Work',
    description: 'Building structure work planned around the project design and engineering requirements.',
    image: '/images/construction-site.webp',
    imageAlt: 'Building structure work shown as a reference image',
  },
  {
    title: 'RCC Work',
    description: 'Reinforced cement concrete work for key structural elements of a building.',
    image: '/images/construction-site.webp',
    imageAlt: 'Concrete building work shown as a reference image',
  },
  {
    title: 'Renovation & Repair Work',
    description: 'Property upgrades, repair work and renovation for existing homes and buildings.',
    image: '/images/interior-finishing.webp',
    imageAlt: 'Finished interior shown as a renovation reference image',
  },
]

export const projectTypes = [
  'Residential House Construction',
  'Residential Building / Apartment',
  'Commercial Building',
  'Renovation & Repair',
  'Architectural Planning / 3D Elevation',
  'Interior & Finishing',
  'Other Construction Work',
]

export const projectFaqs = [
  {
    question: 'Which areas do you serve?',
    answer: 'The company is based in Lucknow and serves Lucknow and nearby cities. Share your project location to discuss coverage.',
  },
  {
    question: 'Do you take residential and commercial projects?',
    answer: 'Yes. The service focus includes residential and commercial construction projects.',
  },
  {
    question: 'Can I request only selected construction services?',
    answer: 'You can discuss individual services such as civil work, RCC, structural work, renovation, planning or finishing, subject to the project scope.',
  },
  {
    question: 'How do I request a site visit and estimate?',
    answer: 'Call or WhatsApp the business number, or submit the enquiry form on this page. The form will open WhatsApp with your enquiry details ready to review and send.',
  },
  {
    question: 'Are the pictures in the project gallery actual company projects?',
    answer: 'The initial gallery uses illustrative stock/reference images. Actual Shree Ji project photos will be added separately when supplied.',
  },
]

export const projectSteps = [
  {
    title: 'Initial Discussion',
    description: 'Tell us about the property, the work you have in mind, the location and your preferred timeline.',
  },
  {
    title: 'Free Site Visit',
    description: 'Arrange a site visit to understand the site conditions and broad project requirements.',
  },
  {
    title: 'Scope & Planning',
    description: 'Discuss the service scope, drawings or design inputs needed and project priorities.',
  },
  {
    title: 'Estimate & Agreement',
    description: 'Review the estimate and clarify work items, inclusions, exclusions and responsibilities before proceeding.',
  },
  {
    title: 'Work Coordination',
    description: 'Coordinate the agreed construction or renovation activities according to the project scope.',
  },
  {
    title: 'Finishing & Review',
    description: 'Review the work included in the agreement and discuss any remaining finishing items.',
  },
]
