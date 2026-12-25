
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'visitorVisa',
  title: 'Visitor Visa Page',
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
      initialValue: 'UK Visitor Visa Services',
    }),

    defineField({
      name: 'breadcrumbTitle',
      title: 'Breadcrumb Title',
      type: 'string',
      group: 'basic',
      initialValue: 'Visitor Visa',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Standard Visitor Visa',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Explore the UK with Confidence',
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
      initialValue:
        'UK Standard Visitor Visa guidance from Roots Immigration and Education Services',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Roots Immigration and Education Services helps individuals understand and prepare their UK Standard Visitor Visa applications. Whether you are planning a holiday, visiting family and friends, attending a business meeting or undertaking another permitted activity, we guide you through the application process.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who It Is For',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'People who want to visit the UK temporarily for tourism, holidays, visiting family or friends, certain business activities, short courses, permitted events or eligible medical treatment. Applicants must meet the visitor eligibility requirements.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'We review your travel plans, personal circumstances and financial evidence. Our team helps you understand the visitor requirements, organise supporting documents, prepare your application and get ready for your visa application centre appointment.',
    }),

    defineField({
      name: 'introTagline',
      title: 'Tagline',
      type: 'string',
      group: 'intro',
      initialValue:
        'Your Journey. Our Support. Get clear guidance and prepare your UK Visitor Visa application with confidence.',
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
      initialValue: 'Complete UK Visitor Visa Support',
    }),

    defineField({
      name: 'offersDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'offers',
      initialValue:
        'Personalised guidance to help you prepare your UK visit visa application, from planning your trip to submitting your documents.',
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
              description: 'Example: fas fa-plane',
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
          icon: 'fas fa-plane',
          title: 'Tourism & Holidays',
          description:
            'Guidance for visitors planning holidays, sightseeing and exploring destinations across the United Kingdom.',
        },
        {
          icon: 'fas fa-users',
          title: 'Family & Friends Visits',
          description:
            'Support for people who want to visit relatives and friends living in the UK for a temporary stay.',
        },
        {
          icon: 'fas fa-briefcase',
          title: 'Business Visits',
          description:
            'Guidance for permitted business activities such as attending meetings, conferences and eligible business events.',
        },
        {
          icon: 'fas fa-book-open',
          title: 'Study & Medical Visits',
          description:
            'Assistance for eligible visitors undertaking short courses, examinations or permitted medical activities.',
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
              description: 'Example: fas fa-passport',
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
          icon: 'fas fa-users',
          title: 'Visitors Supported',
          number: 300,
          suffix: '+',
        },
        {
          icon: 'fas fa-passport',
          title: 'Visa Applications',
          number: 500,
          suffix: '+',
        },
        {
          icon: 'fas fa-plane-departure',
          title: 'Travel Plans Assisted',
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
      initialValue: 'How We Support Your Visitor Visa',
    }),

    defineField({
      name: 'processDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'process',
      initialValue:
        'A simple, step-by-step approach to help you prepare your UK Visitor Visa application.',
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
          title: '1. Initial Consultation',
          description:
            'We discuss your reason for visiting the UK, planned travel dates, personal circumstances and travel arrangements.',
        },
        {
          icon: 'fas fa-search',
          title: '2. Eligibility Assessment',
          description:
            'We review your visit purpose and circumstances to help you understand the Standard Visitor Visa requirements.',
        },
        {
          icon: 'fas fa-calendar-alt',
          title: '3. Travel Planning',
          description:
            'We help you organise information about your intended travel dates, accommodation, visit duration and estimated expenses.',
        },
        {
          icon: 'fas fa-folder-open',
          title: '4. Document Preparation',
          description:
            'We help organise your passport, financial evidence, employment or business details, travel history and supporting documents.',
        },
        {
          icon: 'fas fa-paper-plane',
          title: '5. Application & Biometrics',
          description:
            'We guide you through the online application and visa application centre appointment, including identity checks and biometrics.',
        },
        {
          icon: 'fas fa-plane-arrival',
          title: '6. Decision & Travel',
          description:
            'After receiving your decision, we explain the next steps and help you understand the conditions of your visitor permission.',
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
      initialValue: 'Documents You May Need',
    }),

    defineField({
      name: 'documentsDescription',
      title: 'Section Description',
      type: 'text',
      rows: 4,
      group: 'documents',
      initialValue:
        'The documents required depend on your nationality, travel purpose and personal circumstances. The following are examples of evidence that may support a UK Standard Visitor Visa application.',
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
          title: 'Valid Passport',
          description:
            'A valid passport or travel document covering the whole period of your intended stay in the UK.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Travel Plans',
          description:
            'Details of your planned travel dates, intended visit purpose and activities in the UK.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Accommodation Details',
          description:
            'Information about where you plan to stay during your visit, including relevant host or booking details.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Financial Evidence',
          description:
            'Bank statements or other evidence showing access to sufficient funds for your visit and return journey.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Employment or Business Evidence',
          description:
            'Employment letter, salary details, leave approval, business registration or other evidence of your circumstances at home, where relevant.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Invitation Letter',
          description:
            'If visiting family, friends or attending an event, relevant invitation details and information from the host or inviting organisation.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Previous Travel History',
          description:
            'Copies of previous passports or other evidence of travel history, where available and relevant.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Sponsor Financial Documents',
          description:
            'If another person is paying for your trip, evidence of their support, financial circumstances and relationship to you.',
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
        'You must demonstrate that you are a genuine visitor, intend to leave the UK at the end of your visit and can meet the costs of your trip. The exact supporting evidence depends on your circumstances. Documents not in English or Welsh generally require a certified translation.',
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
      initialValue: 'UK Visitor Visa FAQs',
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
          question: 'How long can I stay in the UK on a Standard Visitor Visa?',
          answer:
            'A Standard Visitor can usually stay in the UK for up to 6 months per visit. Different arrangements may apply for certain permitted medical or academic visits.',
        },
        {
          question: 'Can I visit my family or friends in the UK?',
          answer:
            'Yes. Visiting family and friends is a permitted Standard Visitor activity, provided you meet the relevant visitor eligibility requirements.',
        },
        {
          question: 'Can I work in the UK on a Visitor Visa?',
          answer:
            'Generally, you cannot take employment or work for a UK company as a Standard Visitor. Certain specific permitted activities and engagements are allowed under the visitor rules.',
        },
        {
          question: 'Can I study in the UK on a Visitor Visa?',
          answer:
            'You may be able to study a course of up to 6 months or undertake other permitted study activities, subject to the relevant visitor rules and requirements.',
        },
        {
          question: 'When can I apply for a UK Visitor Visa?',
          answer:
            'If you need a Standard Visitor Visa, you can usually apply online up to 3 months before your planned travel date.',
        },
        {
          question: 'Can I get a long-term UK Visitor Visa?',
          answer:
            'If you visit the UK regularly, you may apply for a 2-year, 5-year or 10-year long-term Standard Visitor Visa. Each visit is usually limited to a maximum of 6 months.',
        },
        {
          question: 'Can I extend my Visitor Visa in the UK?',
          answer:
            'Most visitors cannot extend their stay beyond 6 months. Limited exceptions exist for specific circumstances, such as certain medical or academic visits.',
        },
        {
          question: 'Does a Visitor Visa guarantee entry into the UK?',
          answer:
            'No. A visa does not guarantee entry. You must still satisfy the relevant requirements when you arrive at the UK border.',
        },
      ],
    }),

    // CTA BANNER SECTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'YOUR JOURNEY. OUR SUPPORT.',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Plan Your UK Visit?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Book a one-to-one consultation and get guidance on your UK Visitor Visa application and travel plans.',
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
        title: title || 'Visitor Visa Page',
        subtitle: 'UK Visitor Visa Content',
        media,
      }
    },
  },
})
