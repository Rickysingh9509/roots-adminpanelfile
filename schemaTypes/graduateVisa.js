
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'graduateVisa',
  title: 'Graduate Visa Page',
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
      initialValue: 'UK Graduate Visa',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb Text',
      type: 'string',
      group: 'basic',
      initialValue: 'Graduate Visa',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Graduate Visa',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Build Your Future in the UK After Graduation',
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
      initialValue: 'International graduate students in the UK',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 5,
      group: 'intro',
      initialValue:
        'The UK Graduate Visa allows eligible international students to stay in the UK after successfully completing an eligible course. It provides an opportunity to work, look for employment, or gain professional experience without requiring employer sponsorship.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who Is It For?',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'This route is for eligible international students who have successfully completed a qualifying UK bachelor’s degree, postgraduate degree, doctoral qualification, or another eligible course while holding Student visa permission.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Our team helps graduates understand the eligibility requirements, review their supporting documents, prepare their application, and understand the steps involved in applying for a UK Graduate Visa.',
    }),

    defineField({
      name: 'introTagline',
      title: 'Introduction Tagline',
      type: 'string',
      group: 'intro',
      initialValue: 'Turn Your UK Education Into Your Next Opportunity',
    }),

    // SERVICES / OFFERS SECTION
    defineField({
      name: 'offersHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'offers',
      initialValue: 'How We Support Your Graduate Visa Journey',
    }),

    defineField({
      name: 'offersSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'offers',
      initialValue:
        'Professional guidance to help you understand and prepare your Graduate Visa application.',
    }),

    defineField({
      name: 'offers',
      title: 'Services',
      type: 'array',
      group: 'offers',
      of: [
        {
          type: 'object',
          name: 'graduateVisaOffer',
          title: 'Graduate Visa Service',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              initialValue: 'graduation-cap',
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
          _key: 'eligibility',
          icon: 'clipboard-check',
          title: 'Eligibility Assessment',
          description:
            'Review your Student visa status, completed qualification, course details, and education provider requirements.',
        },
        {
          _key: 'completion',
          icon: 'graduation-cap',
          title: 'Course Completion Guidance',
          description:
            'Understand the course completion requirements and the importance of your university notifying the Home Office.',
        },
        {
          _key: 'documents',
          icon: 'file-check',
          title: 'Document Preparation',
          description:
            'Get guidance on preparing your passport, identity information, and other supporting documents required for your application.',
        },
        {
          _key: 'application',
          icon: 'file-text',
          title: 'Application Assistance',
          description:
            'Receive support with the online application process, identity verification, and application submission.',
        },
      ],
    }),

    // COUNTERS SECTION
    defineField({
      name: 'countersHeading',
      title: 'Counters Heading',
      type: 'string',
      group: 'counters',
      initialValue: 'Supporting Graduates With Confidence',
    }),

    defineField({
      name: 'counters',
      title: 'Statistics',
      type: 'array',
      group: 'counters',
      of: [
        {
          type: 'object',
          name: 'graduateVisaCounter',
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
                title: title,
                subtitle: `${number || 0}${suffix || ''}`,
              }
            },
          },
        },
      ],
      initialValue: [
        {
          _key: 'graduates',
          icon: 'graduation-cap',
          title: 'Graduates Supported',
          number: 300,
          suffix: '+',
        },
        {
          _key: 'applications',
          icon: 'file-check',
          title: 'Visa Applications Assisted',
          number: 500,
          suffix: '+',
        },
        {
          _key: 'students',
          icon: 'users',
          title: 'Students Guided',
          number: 600,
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
      initialValue: 'Our Graduate Visa Application Process',
    }),

    defineField({
      name: 'processSubtitle',
      title: 'Process Subtitle',
      type: 'text',
      rows: 2,
      group: 'process',
      initialValue:
        'We guide you through each stage of preparing and submitting your UK Graduate Visa application.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Process Steps',
      type: 'array',
      group: 'process',
      of: [
        {
          type: 'object',
          name: 'graduateVisaProcessStep',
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
            'Discuss your course, current Student visa status, graduation details, and plans after completing your studies.',
        },
        {
          _key: 'step2',
          icon: 'clipboard-check',
          title: 'Eligibility Assessment',
          description:
            'Review your qualification, education provider, study period, and other Graduate Visa eligibility requirements.',
        },
        {
          _key: 'step3',
          icon: 'graduation-cap',
          title: 'Course Completion Confirmation',
          description:
            'Check that your education provider has confirmed your successful course completion to the Home Office.',
        },
        {
          _key: 'step4',
          icon: 'folder-check',
          title: 'Document Preparation',
          description:
            'Prepare your passport, identity details, application information, and any additional supporting documents required.',
        },
        {
          _key: 'step5',
          icon: 'file-text',
          title: 'Online Application',
          description:
            'Complete the online Graduate Visa application, pay the applicable charges, and follow the identity verification instructions.',
        },
        {
          _key: 'step6',
          icon: 'check-circle',
          title: 'Decision and Next Steps',
          description:
            'Receive your application decision and understand how to access your eVisa and comply with your visa conditions.',
        },
      ],
    }),

    // REQUIRED DOCUMENTS
    defineField({
      name: 'documentsHeading',
      title: 'Documents Heading',
      type: 'string',
      group: 'documents',
      initialValue: 'Documents Required for a UK Graduate Visa',
    }),

    defineField({
      name: 'documentsSubtitle',
      title: 'Documents Subtitle',
      type: 'text',
      rows: 2,
      group: 'documents',
      initialValue:
        'The documents and information you need may vary depending on your circumstances and the application instructions.',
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
            'Your valid passport or another document that establishes your identity and nationality.',
        },
        {
          _key: 'studentvisa',
          icon: 'id-card',
          title: 'Student Visa Details',
          description:
            'Details of your current or most recent Student visa or Tier 4 (General) permission.',
        },
        {
          _key: 'university',
          icon: 'graduation-cap',
          title: 'Course Completion Details',
          description:
            'Information about your completed course and confirmation that your education provider has notified the Home Office.',
        },
        {
          _key: 'qualification',
          icon: 'award',
          title: 'Qualification Information',
          description:
            'Details of your UK bachelor’s degree, postgraduate degree, doctoral qualification, or another eligible qualification.',
        },
        {
          _key: 'cas',
          icon: 'file-text',
          title: 'CAS and Course Information',
          description:
            'Your Confirmation of Acceptance for Studies (CAS) and relevant course information, if required.',
        },
        {
          _key: 'identity',
          icon: 'user-check',
          title: 'Identity Verification',
          description:
            'Information or documents needed to prove your identity using the UK Immigration ID Check app or biometric appointment.',
        },
        {
          _key: 'dependants',
          icon: 'users',
          title: 'Dependant Information',
          description:
            'Relevant details and documents for eligible dependants applying separately, where applicable.',
        },
        {
          _key: 'sponsorship',
          icon: 'file-check',
          title: 'Scholarship or Sponsorship Consent',
          description:
            'Written consent from the relevant government or international scholarship agency, if this requirement applies to you.',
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
        'This is a general checklist, not a complete list for every applicant. UK Visas and Immigration will confirm the identity checks and supporting evidence required for your individual application.',
    }),

    // FAQ SECTION
    defineField({
      name: 'faqHeading',
      title: 'FAQ Heading',
      type: 'string',
      group: 'faqs',
      initialValue: 'Frequently Asked Questions About the Graduate Visa',
    }),

    defineField({
      name: 'faqSubtitle',
      title: 'FAQ Subtitle',
      type: 'string',
      group: 'faqs',
      initialValue:
        'Find answers to common questions about staying and working in the UK after graduation.',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      of: [
        {
          type: 'object',
          name: 'graduateVisaFaq',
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
          question: 'What is the UK Graduate Visa?',
          answer:
            'The Graduate Visa is a UK immigration route that allows eligible international students to stay in the UK after successfully completing an eligible course. It allows graduates to work or look for work without needing employer sponsorship.',
        },
        {
          _key: 'faq2',
          question: 'Who is eligible for a Graduate Visa?',
          answer:
            'You generally need to be in the UK, hold or have last held Student visa permission, successfully complete an eligible qualification, meet the UK study requirements, and have your education provider notify the Home Office of your successful course completion.',
        },
        {
          _key: 'faq3',
          question: 'How long can I stay in the UK on a Graduate Visa?',
          answer:
            'For bachelor’s and master’s graduates, the duration is 2 years for applications made before 1 January 2027 and 18 months for applications made on or after that date. Graduates with a PhD or another doctoral qualification can receive 3 years.',
        },
        {
          _key: 'faq4',
          question: 'Can I work in the UK on a Graduate Visa?',
          answer:
            'Yes. Graduate Visa holders can generally work, look for work, be self-employed, or undertake voluntary work. Professional sportsperson work is not permitted.',
        },
        {
          _key: 'faq5',
          question: 'Do I need a job offer to apply?',
          answer:
            'No. You do not need a job offer or employer sponsorship to apply for the UK Graduate Visa.',
        },
        {
          _key: 'faq6',
          question: 'Can I apply from outside the UK?',
          answer:
            'No. You must be in the UK when you submit your Graduate Visa application and must apply before your current Student visa permission expires.',
        },
        {
          _key: 'faq7',
          question: 'Can I extend my Graduate Visa?',
          answer:
            'No. The Graduate Visa cannot be extended. However, you may be able to switch to another eligible immigration route, such as the Skilled Worker route, if you meet its requirements.',
        },
        {
          _key: 'faq8',
          question: 'Can my family members apply with me?',
          answer:
            'Eligible dependants who already have permission as dependants of a Student may be able to apply as dependants on the Graduate route. New dependants generally cannot join you through this route. Each dependant must meet the relevant requirements.',
        },
        {
          _key: 'faq9',
          question: 'Can a Graduate Visa lead to settlement?',
          answer:
            'The Graduate route itself is not a route to settlement. You may be able to switch to another immigration route that can lead to settlement if you meet its requirements.',
        },
        {
          _key: 'faq10',
          question: 'How long does a Graduate Visa application take?',
          answer:
            'After you apply online, prove your identity, and provide the required documents, you will usually receive a decision within 8 weeks. Some applications may take longer.',
        },
      ],
    }),

    // CALL TO ACTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'Your Next Chapter Starts Here',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Take the Next Step After Graduation?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Speak with our team for guidance on your UK Graduate Visa eligibility, documents, and application process. Let us help you understand your options after completing your studies.',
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
        title: title || 'Graduate Visa Page',
        subtitle: 'UK Graduate Visa',
        media,
      }
    },
  },
})
