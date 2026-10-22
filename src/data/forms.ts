export interface FormConfig {
  slug: string;
  title: string;
  subtitle: string;
  fields: FormField[];
  consentText: string;
}

export type FormField =
  | { name: string; label: string; type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'date' | 'number'; required?: boolean; placeholder?: string; options?: string[]; helpText?: string; half?: boolean; maxLength?: number; min?: number; max?: number }
  | { name: string; label: string; type: 'checkbox'; required?: boolean; helpText?: string };

export const FORM_CONFIGS: Record<string, FormConfig> = {
  'farmer-registration': {
    slug: 'farmer-registration',
    title: 'Farmer & Livestock Enterprise Registration',
    subtitle: 'Register your farm or livestock enterprise to participate in the Performance Passport and county programmes.',
    consentText:
      'I consent to the information provided being used by Kenyan Farmers & Exhibition to contact me about relevant programme activities. My farm-level information will not be shared publicly without separate consent.',
    fields: [
      { name: 'fullName', label: 'Full name', type: 'text', required: true, placeholder: 'Jane Wanjiru', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, placeholder: '+254 700 000 000', half: true },
      { name: 'email', label: 'Email address', type: 'email', placeholder: 'jane@example.com', half: true },
      { name: 'county', label: 'County', type: 'text', required: true, placeholder: 'Embu', half: true },
      { name: 'farmName', label: 'Farm or enterprise name', type: 'text', placeholder: 'Green Valley Farm', half: true },
      { name: 'livestockType', label: 'Primary livestock system', type: 'select', required: true, options: ['Dairy cattle', 'Beef cattle', 'Dairy goats', 'Poultry', 'Pigs', 'Mixed'], half: true },
      { name: 'herdSize', label: 'Approximate herd / flock size', type: 'text', placeholder: 'e.g. 12 cows, 50 layers', half: true },
      { name: 'priority', label: 'Main area you want to improve', type: 'select', options: ['Breeding & genetics', 'Feeding & nutrition', 'Animal health', 'Milk production', 'Market access', 'Enterprise planning', 'Other'], half: true },
      { name: 'message', label: 'Tell us briefly about your farm and goals', type: 'textarea', placeholder: 'What are your main production challenges and what would you like to achieve?' },
    ],
  },
  'youth-application': {
    slug: 'youth-application',
    title: 'Youth Livestock Enterprise Launchpad — Application',
    subtitle: 'Apply to join the Youth Enterprise Launchpad. Applications are reviewed against actual programme capacity.',
    consentText:
      'I confirm the information provided is accurate. I understand that applying does not guarantee a place, financing, or business success, and that my information will be used only for programme review and follow-up.',
    fields: [
      { name: 'fullName', label: 'Full name', type: 'text', required: true, placeholder: 'Brian Otieno', half: true },
      { name: 'age', label: 'Age', type: 'number', required: true, placeholder: '24', min: 16, max: 70, maxLength: 2, half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, placeholder: '+254 700 000 000', half: true },
      { name: 'email', label: 'Email address', type: 'email', placeholder: 'brian@example.com', half: true },
      { name: 'county', label: 'County', type: 'text', required: true, placeholder: 'Embu', half: true },
      { name: 'opportunity', label: 'Enterprise area of interest', type: 'select', required: true, options: ['Fodder & silage', 'Feed distribution', 'Poultry production', 'Breeding & AI', 'Dairy collection', 'Equipment services', 'Digital records', 'Goat enterprise', 'Pig enterprise', 'Beef enterprise', 'Processing & markets', 'Other'], half: true },
      { name: 'experience', label: 'Briefly describe any experience in livestock or business', type: 'textarea', placeholder: 'Have you kept livestock, run a business, or completed relevant training?' },
      { name: 'concept', label: 'What business would you like to build?', type: 'textarea', required: true, placeholder: 'Describe the enterprise idea, who your customer is, and what need it meets.' },
    ],
  },
  'solution-submission': {
    slug: 'solution-submission',
    title: 'Solution & Technology Provider Submission',
    subtitle: 'Submit a product, technology or method for consideration in the Demonstration Lab.',
    consentText:
      'I confirm that any claims about this solution are accurate to the best of my knowledge. I understand the programme distinguishes supplier claims from independently verified findings, and that submission does not guarantee demonstration.',
    fields: [
      { name: 'company', label: 'Company or organisation name', type: 'text', required: true, placeholder: 'AgriTech Solutions Ltd', half: true },
      { name: 'contactName', label: 'Contact name', type: 'text', required: true, placeholder: 'Full name', half: true },
      { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'info@company.com', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, placeholder: '+254 700 000 000', half: true },
      { name: 'category', label: 'Solution category', type: 'select', required: true, options: ['Feed & fodder', 'Breeding & genetics', 'Animal health', 'Equipment & technology', 'Housing', 'Milking & cooling', 'Automation', 'Biosecurity', 'Records & data', 'Other'], half: true },
      { name: 'livestockType', label: 'Relevant livestock system', type: 'select', required: true, options: ['Dairy cattle', 'Beef cattle', 'Dairy goats', 'Poultry', 'Pigs', 'Multiple'], half: true },
      { name: 'solution', label: 'Describe the solution being submitted', type: 'textarea', required: true, placeholder: 'What does it do, what problem does it solve, and for which farmer?' },
      { name: 'evidence', label: 'What evidence is available?', type: 'textarea', placeholder: 'Trials, testimonials, independent verification \u2014 be honest about what exists and what does not.' },
      { name: 'cost', label: 'Indicative price and operating requirements', type: 'text', placeholder: 'e.g. KES 45,000 per unit, requires 240V power' },
    ],
  },
  'opportunity-listing': {
    slug: 'opportunity-listing',
    title: 'List an Opportunity',
    subtitle: 'Post a livestock-sector need or offer on the Deals & Opportunities Exchange.',
    consentText:
      'I confirm the information provided is accurate. I understand listings are reviewed and verified before publication, and that commercial status will be shown transparently.',
    fields: [
      { name: 'contactName', label: 'Contact name', type: 'text', required: true, placeholder: 'Full name', half: true },
      { name: 'organisation', label: 'Organisation', type: 'text', placeholder: 'Cooperative, company or individual', half: true },
      { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@example.com', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, placeholder: '+254 700 000 000', half: true },
      { name: 'listingType', label: 'This is a', type: 'select', required: true, options: ['Need \u2014 I am looking for a solution', 'Offer \u2014 I am providing a solution'], half: true },
      { name: 'category', label: 'Category', type: 'select', required: true, options: ['Livestock products', 'Breeding & genetics', 'Feed & fodder', 'Equipment & technology', 'Animal health', 'Processing & distribution', 'Finance & investment', 'Youth enterprise'], half: true },
      { name: 'location', label: 'Location', type: 'text', required: true, placeholder: 'County or region', half: true },
      { name: 'title', label: 'Listing title', type: 'text', required: true, placeholder: 'Short, clear summary', half: true },
      { name: 'details', label: 'Full details', type: 'textarea', required: true, placeholder: 'Describe the need or offer, quantities, specifications and any requirements.' },
    ],
  },
  'exhibitor-registration': {
    slug: 'exhibitor-registration',
    title: 'Exhibitor Registration',
    subtitle: 'Register to exhibit at an upcoming Kenyan Farmers & Exhibition county edition.',
    consentText:
      'I consent to being contacted about exhibition participation. I understand exhibition space is subject to availability and programme review.',
    fields: [
      { name: 'company', label: 'Company or organisation name', type: 'text', required: true, placeholder: 'Organisation name', half: true },
      { name: 'contactName', label: 'Contact name', type: 'text', required: true, placeholder: 'Full name', half: true },
      { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@example.com', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', required: true, placeholder: '+254 700 000 000', half: true },
      { name: 'category', label: 'Exhibit category', type: 'select', required: true, options: ['Feed & fodder', 'Breeding & genetics', 'Animal health', 'Equipment & technology', 'Processing & markets', 'Finance & insurance', 'Education & training', 'Other'], half: true },
      { name: 'event', label: 'Event of interest', type: 'select', required: true, options: ['Embu 2026', 'Future editions \u2014 notify me'], half: true },
      { name: 'exhibit', label: 'What will you exhibit?', type: 'textarea', required: true, placeholder: 'Products, services or demonstrations you plan to showcase.' },
    ],
  },
  'partner-enquiry': {
    slug: 'partner-enquiry',
    title: 'Partner & Sponsor Enquiry',
    subtitle: 'Explore partnering with or sponsoring the Kenyan Farmers & Exhibition programme.',
    consentText:
      'I consent to being contacted about partnership opportunities. I understand partnership arrangements are confirmed only through a separate written agreement.',
    fields: [
      { name: 'organisation', label: 'Organisation name', type: 'text', required: true, placeholder: 'Organisation', half: true },
      { name: 'contactName', label: 'Contact name', type: 'text', required: true, placeholder: 'Full name', half: true },
      { name: 'role', label: 'Your role', type: 'text', placeholder: 'e.g. Programmes Manager', half: true },
      { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@example.com', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '+254 700 000 000', half: true },
      { name: 'partnerType', label: 'Partner category', type: 'select', required: true, options: ['County government', 'Research & genetics', 'University / training', 'Veterinary & health', 'Feed & nutrition', 'Technology & equipment', 'Processor / buyer', 'Finance / investor', 'Development organisation', 'Youth / cooperative', 'Other'], half: true },
      { name: 'interest', label: 'What kind of partnership are you interested in?', type: 'textarea', required: true, placeholder: 'Co-hosting an edition, sponsoring a programme, providing services, etc.' },
    ],
  },
  'general-contact': {
    slug: 'general-contact',
    title: 'General Enquiry',
    subtitle: 'Have a question or want to learn more about the programme? Send us a message.',
    consentText:
      'I consent to being contacted in response to my enquiry. My information will not be shared with third parties.',
    fields: [
      { name: 'fullName', label: 'Full name', type: 'text', required: true, placeholder: 'Full name', half: true },
      { name: 'email', label: 'Email address', type: 'email', required: true, placeholder: 'you@example.com', half: true },
      { name: 'phone', label: 'Phone number', type: 'tel', placeholder: '+254 700 000 000', half: true },
      { name: 'subject', label: 'Subject', type: 'text', required: true, placeholder: 'How can we help?', half: true },
      { name: 'message', label: 'Your message', type: 'textarea', required: true, placeholder: 'Tell us what you would like to know.' },
    ],
  },
};

export type FormSlug = keyof typeof FORM_CONFIGS;
