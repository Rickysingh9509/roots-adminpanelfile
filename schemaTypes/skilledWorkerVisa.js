
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'skilledWorkerVisa',
  title: 'Skilled Worker Visa Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction' },
    { name: 'offers', title: 'What We Offer' },
    { name: 'counters', title: 'Counter Facts' },
    { name: 'process', title: 'Our Process' },
    { name: 'documents', title: 'Document Checklist' },
    { name: 'faqs', title: 'FAQs' },
    { name: 'cta', title: 'CTA Banner' },
    { name: 'settings', title: 'Settings' },
  ],

  fields: [
    // BASIC INFORMATION
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      group: 'basic',
      initialValue: 'Skilled Worker Visa Services',
    }),

    defineField({
      name: 'breadcrumbTitle',
      title: 'Breadcrumb Title',
      type: 'string',
      group: 'basic',
      initialValue: 'Skilled Worker Visa',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Skilled Worker Visa',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Build Your Career in the UK',
    }),

    defineField({
      name: 'introImage',
      title: 'Introduction Image',
      type: 'image',
      options: { hotspot: true },
      group: 'intro',
    }),

    defineField({
      name: 'introImageAlt',
      title: 'Image Alt Text',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Skilled Worker visa support from Roots Immigration and Education Services',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Roots Immigration and Education Services guides skilled professionals through the UK Skilled Worker route. We explain the rules in plain language, check your evidence and help you prepare a complete, accurate application.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who It Is For',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Professionals who have a job offer from a UK employer that holds a sponsor licence, in an occupation that is eligible for sponsorship, and who meet the salary and English language requirements.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'We check your eligibility, explain what your employer and you each need to provide, review your documents and support you through the application, from the first consultation to the final decision.',
    }),

    defineField({
      name: 'introTagline',
      title: 'Tagline',
      type: 'string',
      group: 'intro',
      initialValue:
        'Your Dream. Our Support. Every client starts with a one-to-one consultation where we tell you honestly what is realistic for your situation.',
    }),

    // WHAT WE OFFER SECTION
    defineField({
      name: 'offersSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'offers',
      initialValue: 'WHAT WE OFFER',
    }),

    defineField({
      name: 'offersHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'offers',
      initialValue: 'Complete Skilled Worker Visa Support',
    }),

    defineField({
      name: 'offersDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'offers',
      initialValue:
        'Clear guidance at every stage of your work visa, from eligibility to arrival.',
    }),

    defineField({
      name: 'offers',
      title: 'Offer Cards',
      type: 'array',
      group: 'offers',
      of: [
        {
          type: 'object',
          name: 'offer',
          title: 'Offer',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
              description: 'Example: fas fa-clipboard-check',
            }),
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: { hotspot: true },
            }),
          ],
          preview: {
            select: {
              title: 'title',
              media: 'image',
            },
          },
        },
      ],
      initialValue: [
        {
          icon: 'fas fa-clipboard-check',
          title: 'Eligibility Assessment',
          description:
            'We review your job offer, occupation, salary and English level against the current Skilled Worker requirements.',
        },
        {
          icon: 'fas fa-building',
          title: 'Sponsor & CoS Guidance',
          description:
            'We explain how sponsor licences and the Certificate of Sponsorship work, and what to check before you apply.',
        },
        {
          icon: 'fas fa-passport',
          title: 'Application Support',
          description:
            'Document checks, form preparation and submission guidance so your application is complete and consistent.',
        },
        {
          icon: 'fas fa-sync-alt',
          title: 'Extensions & Settlement',
          description:
            'Support with visa extensions, changes of employer and planning your long-term stay in the UK.',
        },
      ],
    }),

    // COUNTER FACTS SECTION
    defineField({
      name: 'counters',
      title: 'Counter Items',
      type: 'array',
      group: 'counters',
      of: [
        {
          type: 'object',
          name: 'counter',
          title: 'Counter',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
              description: 'Example: fas fa-user-tie',
            }),
            defineField({
              name: 'title',
              title: 'Counter Title',
              type: 'string',
            }),
            defineField({
              name: 'number',
              title: 'Number',
              type: 'number',
            }),
            defineField({
              name: 'suffix',
              title: 'Suffix',
              type: 'string',
              initialValue: '+',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              number: 'number',
            },
            prepare({ title, number }) {
              return {
                title: title || 'Counter',
                subtitle: number !== undefined ? String(number) : '',
              }
            },
          },
        },
      ],
      initialValue: [
        {
          icon: 'fas fa-user-tie',
          title: 'Professionals Guided',
          number: 300,
          suffix: '+',
        },
        {
          icon: 'fas fa-briefcase',
          title: 'Occupations Covered',
          number: 40,
          suffix: '+',
        },
        {
          icon: 'fas fa-passport',
          title: 'Applications',
          number: 600,
          suffix: '+',
        },
        {
          icon: 'fas fa-calendar-alt',
          title: 'Years Experience',
          number: 10,
          suffix: '+',
        },
      ],
    }),

    // PROCESS SECTION
    defineField({
      name: 'processSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'process',
      initialValue: 'OUR PROCESS',
    }),

    defineField({
      name: 'processHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'process',
      initialValue: 'How We Support Your Work Visa',
    }),

    defineField({
      name: 'processDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'process',
      initialValue:
        'A simple, step-by-step route from your first conversation to starting work in the UK.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Process Steps',
      type: 'array',
      group: 'process',
      of: [
        {
          type: 'object',
          name: 'processStep',
          title: 'Process Step',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
              description: 'Example: fas fa-comments',
            }),
            defineField({
              name: 'title',
              title: 'Step Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Step Description',
              type: 'text',
              rows: 3,
            }),
          ],
          preview: {
            select: {
              title: 'title',
              icon: 'icon',
            },
            prepare({ title, icon }) {
              return {
                title: title || 'Process Step',
                subtitle: icon || '',
              }
            },
          },
        },
      ],
      initialValue: [
        {
          icon: 'fas fa-comments',
          title: '1. Consultation',
          description:
            'We learn about your experience, job offer and plans, then explain whether the Skilled Worker route suits you.',
        },
        {
          icon: 'fas fa-search',
          title: '2. Eligibility Check',
          description:
            'We check the occupation, salary, sponsor and English language requirements against your circumstances.',
        },
        {
          icon: 'fas fa-file-contract',
          title: '3. Certificate of Sponsorship',
          description:
            'Your employer assigns your Certificate of Sponsorship. We explain what details to check on it before you apply.',
        },
        {
          icon: 'fas fa-folder-open',
          title: '4. Document Preparation',
          description:
            'We review your passport, qualifications, English evidence and other documents for accuracy and consistency.',
        },
        {
          icon: 'fas fa-paper-plane',
          title: '5. Application & Biometrics',
          description:
            'We guide you through the online form, fees, biometrics and uploading your evidence.',
        },
        {
          icon: 'fas fa-plane-arrival',
          title: '6. Decision & Arrival',
          description:
            'Once you receive your decision, we help you plan travel, arrival and what to do in your first weeks.',
        },
      ],
    }),

    // DOCUMENT CHECKLIST SECTION
    defineField({
      name: 'documentsSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'documents',
      initialValue: 'DOCUMENT CHECKLIST',
    }),

    defineField({
      name: 'documentsHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'documents',
      initialValue: 'What You May Need to Apply',
    }),

    defineField({
      name: 'documentsDescription',
      title: 'Section Description',
      type: 'text',
      rows: 4,
      group: 'documents',
      initialValue:
        'Requirements depend on your occupation, nationality and circumstances, so we confirm your exact list during your consultation. Most applicants need the following.',
    }),

    defineField({
      name: 'documents',
      title: 'Required Documents',
      type: 'array',
      group: 'documents',
      of: [
        {
          type: 'object',
          name: 'requiredDocument',
          title: 'Required Document',
          fields: [
            defineField({
              name: 'title',
              title: 'Document Name',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
              initialValue: 'fa fa-check-circle',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        },
      ],
      initialValue: [
        {
          title: 'Valid passport or travel document',
          description: 'A valid passport or other accepted travel document.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Certificate of Sponsorship reference number',
          description: 'The reference number assigned by your sponsoring employer.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Proof of English language ability',
          description: 'Evidence of English language ability, where required.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Qualification evidence',
          description: 'Qualification evidence linked to your role, where required.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Evidence of personal savings',
          description:
            'Evidence of personal savings, if your employer does not certify maintenance.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Tuberculosis test certificate',
          description: 'A TB test certificate, if required for your country.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Criminal record certificate',
          description: 'A criminal record certificate, for certain occupations.',
          icon: 'fa fa-check-circle',
        },
      ],
    }),

    defineField({
      name: 'documentsNote',
      title: 'Important Note',
      type: 'text',
      rows: 3,
      group: 'documents',
      initialValue:
        'Immigration rules, salary thresholds and fees change often. Always check the latest guidance on GOV.UK or speak to our team before you apply.',
    }),

    // FAQ SECTION
    defineField({
      name: 'faqSubtitle',
      title: 'FAQ Subtitle',
      type: 'string',
      group: 'faqs',
      initialValue: 'COMMON QUESTIONS',
    }),

    defineField({
      name: 'faqHeading',
      title: 'FAQ Heading',
      type: 'string',
      group: 'faqs',
      initialValue: 'Skilled Worker Visa FAQs',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      of: [
        {
          type: 'object',
          name: 'faq',
          title: 'FAQ',
          fields: [
            defineField({
              name: 'question',
              title: 'Question',
              type: 'string',
            }),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 4,
            }),
          ],
          preview: {
            select: {
              title: 'question',
            },
            prepare({ title }) {
              return {
                title: title || 'FAQ Question',
              }
            },
          },
        },
      ],
      initialValue: [
        {
          question: 'Do I need a job offer first?',
          answer:
            'Yes. You need a job offer from a UK employer with a sponsor licence, who then assigns you a Certificate of Sponsorship before you can apply.',
        },
        {
          question: 'Is my job eligible for sponsorship?',
          answer:
            'Only certain occupations qualify, and each has its own salary requirement. We check your job code and pay against the current rules during your consultation.',
        },
        {
          question: 'Can my family join me?',
          answer:
            'Eligible partners and children can usually apply as dependants, but the rules and costs depend on your role and circumstances. We check these with you before you plan.',
        },
        {
          question: 'Can I extend or settle in the UK later?',
          answer:
            'You can usually extend your visa while you continue to meet the requirements, and the rules for settlement are set by the Home Office and can change. We support extensions and explain the latest settlement position.',
        },
      ],
    }),

    // CTA BANNER SECTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'YOUR DREAM. OUR SUPPORT.',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Start Your UK Career?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Book a one-to-one consultation and get a clear plan for your Skilled Worker visa application.',
    }),

    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      group: 'cta',
      initialValue: 'Book a Consultation',
    }),

    defineField({
      name: 'ctaButtonLink',
      title: 'CTA Button Link',
      type: 'string',
      group: 'cta',
      initialValue: '/contact.html',
    }),

    // SETTINGS
    defineField({
      name: 'isActive',
      title: 'Show This Page',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      title: 'pageTitle',
      media: 'introImage',
    },
    prepare({ title, media }) {
      return {
        title: title || 'Skilled Worker Visa Page',
        subtitle: 'Skilled Worker Visa Content',
        media,
      }
    },
  },
})
