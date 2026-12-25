
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'extensionSettlement',
  title: 'Extension & Settlement Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction Section' },
    { name: 'offers', title: 'Our Services' },
    { name: 'counters', title: 'Statistics Section' },
    { name: 'process', title: 'Application Process' },
    { name: 'documents', title: 'Required Documents' },
    { name: 'faqs', title: 'FAQs' },
    { name: 'cta', title: 'Call to Action' },
    { name: 'settings', title: 'Settings' },
  ],

  fields: [
    // BASIC INFORMATION
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      group: 'basic',
      initialValue: 'UK Visa Extension & Settlement',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb Text',
      type: 'string',
      group: 'basic',
      initialValue: 'Extension & Settlement',
    }),

    // INTRODUCTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Extension & Settlement Services',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Continue Your Journey and Build Your Future in the UK',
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
      initialValue: 'UK visa extension and settlement guidance',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 5,
      group: 'intro',
      initialValue:
        'If you are already living in the UK and wish to continue your stay, extend your current visa, switch to another eligible immigration route, or apply for settlement, understanding the requirements is essential. Our team provides guidance throughout the process.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who Is It For?',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Our extension and settlement services are for individuals who wish to extend their existing UK visa, switch to an eligible immigration category, or apply for Indefinite Leave to Remain after meeting the relevant residence and immigration requirements.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'We help you understand the relevant immigration route, review your circumstances, prepare supporting documents, and navigate the application process for visa extensions, route switching, and settlement.',
    }),

    defineField({
      name: 'introTagline',
      title: 'Introduction Tagline',
      type: 'string',
      group: 'intro',
      initialValue: 'Plan Your Next Step Towards a Secure UK Future',
    }),

    // SERVICES / OFFERS
    defineField({
      name: 'offersHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'offers',
      initialValue: 'Our Extension & Settlement Services',
    }),

    defineField({
      name: 'offersSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'offers',
      initialValue:
        'Professional guidance for continuing your stay and understanding your UK settlement options.',
    }),

    defineField({
      name: 'offers',
      title: 'Services',
      type: 'array',
      group: 'offers',
      of: [
        {
          type: 'object',
          name: 'extensionSettlementOffer',
          title: 'Service',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
            }),
            defineField({
              name: 'title',
              title: 'Service Title',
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
              title: 'Service Image',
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
          _key: 'visa-extension',
          icon: 'calendar-clock',
          title: 'Visa Extensions',
          description:
            'Guidance for eligible applicants who wish to extend their existing UK visa before their current permission expires.',
        },
        {
          _key: 'switching',
          icon: 'repeat',
          title: 'Switching Visa Routes',
          description:
            'Understand the requirements and application process for switching from your current immigration category to another eligible UK visa route.',
        },
        {
          _key: 'ilr',
          icon: 'file-check',
          title: 'Indefinite Leave to Remain',
          description:
            'Guidance on ILR eligibility, qualifying residence periods, continuous residence, and supporting evidence.',
        },
        {
          _key: 'settlement',
          icon: 'home',
          title: 'Settlement Applications',
          description:
            'Support with understanding settlement requirements and preparing an application based on your immigration circumstances.',
        },
      ],
    }),

    // COUNTERS
    defineField({
      name: 'countersHeading',
      title: 'Counters Heading',
      type: 'string',
      group: 'counters',
      initialValue: 'Guiding Applicants Towards Their UK Future',
    }),

    defineField({
      name: 'counters',
      title: 'Statistics',
      type: 'array',
      group: 'counters',
      of: [
        {
          type: 'object',
          name: 'extensionSettlementCounter',
          title: 'Counter',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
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
            }),
          ],
          preview: {
            select: {
              title: 'title',
              number: 'number',
              suffix: 'suffix',
            },
            prepare({ title, number, suffix }) {
              return {
                title,
                subtitle: `${number || 0}${suffix || ''}`,
              }
            },
          },
        },
      ],
      initialValue: [
        {
          _key: 'applicants',
          icon: 'users',
          title: 'Applicants Guided',
          number: 300,
          suffix: '+',
        },
        {
          _key: 'applications',
          icon: 'file-check',
          title: 'Applications Assisted',
          number: 500,
          suffix: '+',
        },
        {
          _key: 'visa-routes',
          icon: 'globe',
          title: 'Visa Routes Covered',
          number: 10,
          suffix: '+',
        },
        {
          _key: 'experience',
          icon: 'calendar-check',
          title: 'Years of Experience',
          number: 10,
          suffix: '+',
        },
      ],
    }),

    // APPLICATION PROCESS
    defineField({
      name: 'processHeading',
      title: 'Process Heading',
      type: 'string',
      group: 'process',
      initialValue: 'Our Extension & Settlement Application Process',
    }),

    defineField({
      name: 'processSubtitle',
      title: 'Process Subtitle',
      type: 'text',
      rows: 2,
      group: 'process',
      initialValue:
        'We guide you through the important stages of preparing and submitting your UK immigration application.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Process Steps',
      type: 'array',
      group: 'process',
      of: [
        {
          type: 'object',
          name: 'extensionSettlementProcessStep',
          title: 'Process Step',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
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
            },
          },
        },
      ],
      initialValue: [
        {
          _key: 'step1',
          icon: 'messages-square',
          title: 'Initial Consultation',
          description:
            'Discuss your current visa, immigration history, future plans, and the type of application you wish to make.',
        },
        {
          _key: 'step2',
          icon: 'clipboard-check',
          title: 'Eligibility Assessment',
          description:
            'Review the requirements for your intended extension, visa route switch, or settlement application.',
        },
        {
          _key: 'step3',
          icon: 'file-search',
          title: 'Immigration History Review',
          description:
            'Review your previous permissions, residence history, absences, and relevant immigration records.',
        },
        {
          _key: 'step4',
          icon: 'folder-check',
          title: 'Document Preparation',
          description:
            'Identify and prepare the supporting documents and evidence relevant to your application.',
        },
        {
          _key: 'step5',
          icon: 'file-text',
          title: 'Application Submission',
          description:
            'Complete the relevant online application, pay applicable charges, and follow the identity verification instructions.',
        },
        {
          _key: 'step6',
          icon: 'check-circle',
          title: 'Decision & Next Steps',
          description:
            'Understand the application outcome and the next steps relating to your UK immigration permission.',
        },
      ],
    }),

    // REQUIRED DOCUMENTS
    defineField({
      name: 'documentsHeading',
      title: 'Documents Heading',
      type: 'string',
      group: 'documents',
      initialValue: 'Documents Required for Extension & Settlement',
    }),

    defineField({
      name: 'documentsSubtitle',
      title: 'Documents Subtitle',
      type: 'text',
      rows: 2,
      group: 'documents',
      initialValue:
        'The documents required depend on your current visa category, intended immigration route, and personal circumstances.',
    }),

    defineField({
      name: 'documents',
      title: 'Document Checklist',
      type: 'array',
      group: 'documents',
      of: [
        {
          type: 'object',
          name: 'requiredDocument',
          title: 'Required Document',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
            }),
            defineField({
              name: 'title',
              title: 'Document Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 2,
            }),
          ],
          preview: {
            select: {
              title: 'title',
            },
          },
        },
      ],
      initialValue: [
        {
          _key: 'passport',
          icon: 'passport',
          title: 'Valid Passport',
          description:
            'A valid passport or other acceptable identity and nationality document.',
        },
        {
          _key: 'visa',
          icon: 'id-card',
          title: 'Current Visa Details',
          description:
            'Details of your existing UK immigration permission and visa expiry date.',
        },
        {
          _key: 'residence',
          icon: 'calendar-days',
          title: 'Residence History',
          description:
            'Information about your UK residence, travel history, and absences where relevant.',
        },
        {
          _key: 'employment',
          icon: 'briefcase',
          title: 'Employment or Sponsorship Evidence',
          description:
            'Employment details, Certificate of Sponsorship, or other route-specific evidence where applicable.',
        },
        {
          _key: 'financial',
          icon: 'wallet',
          title: 'Financial Evidence',
          description:
            'Bank statements, income information, or other financial evidence required for your immigration route.',
        },
        {
          _key: 'english',
          icon: 'languages',
          title: 'English Language Evidence',
          description:
            'Evidence of English language ability where required for the relevant application.',
        },
        {
          _key: 'lifeuk',
          icon: 'book-open',
          title: 'Life in the UK Test',
          description:
            'Evidence of passing the Life in the UK Test where required for a settlement application.',
        },
        {
          _key: 'additional',
          icon: 'file-check',
          title: 'Additional Supporting Documents',
          description:
            'Other documents relevant to your circumstances, such as relationship, accommodation, or continuous residence evidence.',
        },
      ],
    }),

    defineField({
      name: 'documentsNote',
      title: 'Documents Note',
      type: 'text',
      rows: 3,
      group: 'documents',
      initialValue:
        'This is a general checklist only. Requirements differ between immigration routes and individual applications. Always check the latest official UK government guidance before applying.',
    }),

    // FAQS
    defineField({
      name: 'faqHeading',
      title: 'FAQ Heading',
      type: 'string',
      group: 'faqs',
      initialValue: 'Frequently Asked Questions',
    }),

    defineField({
      name: 'faqSubtitle',
      title: 'FAQ Subtitle',
      type: 'string',
      group: 'faqs',
      initialValue:
        'Common questions about UK visa extensions, switching routes, and settlement.',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      of: [
        {
          type: 'object',
          name: 'extensionSettlementFaq',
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
          },
        },
      ],
      initialValue: [
        {
          _key: 'faq1',
          question: 'Can I extend my UK visa?',
          answer:
            'Some UK visa categories allow applicants to apply for an extension if they meet the relevant eligibility requirements. The rules and application deadlines depend on your current visa route.',
        },
        {
          _key: 'faq2',
          question: 'Can I switch from one UK visa to another?',
          answer:
            'You may be able to switch to another eligible immigration route from within the UK. Whether you can switch depends on your current visa category and the requirements of the route you wish to apply for.',
        },
        {
          _key: 'faq3',
          question: 'What is Indefinite Leave to Remain (ILR)?',
          answer:
            'Indefinite Leave to Remain is a form of settlement that allows eligible individuals to live, work, and study in the UK without time restrictions on their stay, subject to applicable immigration rules.',
        },
        {
          _key: 'faq4',
          question: 'How long do I need to live in the UK before applying for ILR?',
          answer:
            'The qualifying residence period depends on your immigration route. Some routes have a five-year qualifying period, while others have different requirements. You should check the rules that apply to your specific route.',
        },
        {
          _key: 'faq5',
          question: 'Do I need to pass the Life in the UK Test for settlement?',
          answer:
            'Many applicants need to pass the Life in the UK Test when applying for settlement. There are exemptions and exceptions depending on age and individual circumstances.',
        },
        {
          _key: 'faq6',
          question: 'Do I need to meet an English language requirement for ILR?',
          answer:
            'Many settlement routes require applicants to meet an English language requirement. The exact requirement and any available exemptions depend on the route and your circumstances.',
        },
        {
          _key: 'faq7',
          question: 'Can I apply for ILR if I have spent time outside the UK?',
          answer:
            'Absences from the UK may affect your qualifying residence period. The permitted absence limits and rules depend on your immigration route and the dates of your absences.',
        },
        {
          _key: 'faq8',
          question: 'Can I apply for British citizenship after ILR?',
          answer:
            'Some people may be eligible to apply for British citizenship after obtaining ILR, provided they meet the applicable residence, immigration, and other naturalisation requirements.',
        },
        {
          _key: 'faq9',
          question: 'When should I apply for a visa extension?',
          answer:
            'Application timing depends on your visa category. You should check the official rules for your route and submit your application before your current immigration permission expires.',
        },
        {
          _key: 'faq10',
          question: 'Can I travel outside the UK while my application is pending?',
          answer:
            'For many in-country immigration applications, travelling outside the Common Travel Area while the application is pending can cause the application to be treated as withdrawn. Check the rules for your application before travelling.',
        },
      ],
    }),

    // CALL TO ACTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'Your Future in the UK Matters',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Extend Your Stay or Apply for Settlement?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Get professional guidance on your UK visa extension, immigration route switch, or settlement application. Contact our team to discuss your circumstances and understand your options.',
    }),

    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      group: 'cta',
      initialValue: 'Get Expert Guidance',
    }),

    defineField({
      name: 'ctaButtonLink',
      title: 'CTA Button Link',
      type: 'string',
      group: 'cta',
      initialValue: '/contact',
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
        title: title || 'Extension & Settlement Page',
        subtitle: 'UK Extension & Settlement',
        media,
      }
    },
  },
})
