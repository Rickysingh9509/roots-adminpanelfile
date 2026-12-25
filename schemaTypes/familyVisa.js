
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'familyVisa',
  title: 'Family Visa Page',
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
      initialValue: 'UK Family Visa Services',
    }),

    defineField({
      name: 'breadcrumbTitle',
      title: 'Breadcrumb Title',
      type: 'string',
      group: 'basic',
      initialValue: 'Family Visa',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'UK Family Visa',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Join Your Loved Ones in the UK',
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
      initialValue: 'UK Family Visa guidance from Roots Immigration and Education Services',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'Roots Immigration and Education Services helps individuals and families understand the UK Family Visa process. Whether you want to join your spouse, partner, child or another eligible family member, we guide you through the requirements and help you prepare your application.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who It Is For',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'People who want to join or remain with an eligible family member in the UK. Family routes may include applications as a spouse or partner, fiancé or fiancée, child, parent, or an adult who needs long-term care from a relative.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'We review your family circumstances, explain the relevant visa route, help you understand relationship and financial evidence requirements, check your documents and guide you through the application process.',
    }),

    defineField({
      name: 'introTagline',
      title: 'Tagline',
      type: 'string',
      group: 'intro',
      initialValue:
        'Your Family. Your Future. Our Support. Get clear guidance for your UK Family Visa journey.',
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
      initialValue: 'Complete UK Family Visa Support',
    }),

    defineField({
      name: 'offersDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'offers',
      initialValue:
        'Personalised guidance to help families understand their visa options and prepare their applications.',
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
              description: 'Example: fas fa-heart',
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
          icon: 'fas fa-heart',
          title: 'Spouse & Partner Visa',
          description:
            'Guidance for married couples and eligible partners who want to live together in the UK.',
        },
        {
          icon: 'fas fa-ring',
          title: 'Fiancé & Fiancée Visa',
          description:
            'Support for eligible couples planning to marry or enter a civil partnership in the UK.',
        },
        {
          icon: 'fas fa-child',
          title: 'Child & Parent Visa',
          description:
            'Guidance for eligible children and parents who want to join their family in the UK.',
        },
        {
          icon: 'fas fa-users',
          title: 'Family Visa Extensions',
          description:
            'Support with eligible family visa extensions, switching routes and understanding settlement options.',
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
              description: 'Example: fas fa-users',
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
          title: 'Families Supported',
          number: 300,
          suffix: '+',
        },
        {
          icon: 'fas fa-heart',
          title: 'Family Applications',
          number: 500,
          suffix: '+',
        },
        {
          icon: 'fas fa-passport',
          title: 'Visa Applications',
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
      initialValue: 'How We Support Your Family Visa',
    }),

    defineField({
      name: 'processDescription',
      title: 'Section Description',
      type: 'text',
      rows: 3,
      group: 'process',
      initialValue:
        'A simple, step-by-step approach to help you prepare your UK Family Visa application.',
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
            'We discuss your family circumstances, your relationship and the family member you want to join in the UK.',
        },
        {
          icon: 'fas fa-search',
          title: '2. Eligibility Assessment',
          description:
            'We review your circumstances and help identify the relevant family visa route and its requirements.',
        },
        {
          icon: 'fas fa-heart',
          title: '3. Relationship Evidence',
          description:
            'We explain the relationship evidence needed for your application, such as marriage records or proof of an ongoing relationship.',
        },
        {
          icon: 'fas fa-folder-open',
          title: '4. Document Preparation',
          description:
            'We help organise your identity documents, financial evidence, accommodation details and other supporting documents.',
        },
        {
          icon: 'fas fa-paper-plane',
          title: '5. Application & Biometrics',
          description:
            'We guide you through the online application, supporting evidence, applicable fees and biometrics process.',
        },
        {
          icon: 'fas fa-passport',
          title: '6. Decision & Next Steps',
          description:
            'After the decision, we explain the next steps and provide guidance on extensions and future settlement options.',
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
        'The documents required depend on your family visa category and personal circumstances. The following are examples of evidence that may be needed for your application.',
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
            'A valid passport or other accepted travel document for the applicant.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Relationship Evidence',
          description:
            'Marriage or civil partnership certificate, or other evidence relevant to your family relationship.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Sponsor Details',
          description:
            'Details and evidence of the family member you intend to join in the UK and their immigration status.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Financial Evidence',
          description:
            'Relevant income, employment, savings or other financial evidence depending on your visa route.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'English Language Evidence',
          description:
            'Proof of English language ability where required, such as an accepted test or eligible qualification.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Accommodation Details',
          description:
            'Information or evidence about where you and your family intend to live in the UK.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Childrens Documents',
          description:
            'Birth certificates, passport details and relevant parental responsibility evidence where applicable.',
          icon: 'fa fa-check-circle',
        },
        {
          title: 'Previous Marriage Documents',
          description:
            'Divorce certificates or other evidence showing that previous marriages or civil partnerships have ended, where applicable.',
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
        'Family visa requirements, financial thresholds, fees and application procedures can change. The exact evidence depends on your route and circumstances. Always check the latest GOV.UK guidance before applying.',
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
      initialValue: 'UK Family Visa FAQs',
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
          question: 'Who can apply for a UK Family Visa?',
          answer:
            'Depending on the relevant route, you may be able to apply to join a spouse or partner, fiancé or fiancée, child, parent or an eligible relative who will provide long-term care.',
        },
        {
          question: 'Can I apply for a visa to join my spouse in the UK?',
          answer:
            'You may be eligible if you meet the partner or spouse route requirements. These include relationship, sponsor eligibility, financial and English language requirements, where applicable.',
        },
        {
          question: 'Do I need to prove my relationship?',
          answer:
            'Yes, applicants on partner routes generally need to provide evidence that their relationship meets the relevant requirements. The type of evidence depends on your circumstances.',
        },
        {
          question: 'Do I need to meet a financial requirement?',
          answer:
            'Many partner and family applications have financial requirements. The rules and evidence depend on the category and your circumstances. Some exceptions may apply.',
        },
        {
          question: 'Can I extend my UK Family Visa?',
          answer:
            'You may be able to extend your stay if you continue to meet the requirements of your family visa route. You should apply before your current permission expires.',
        },
        {
          question: 'Can I settle permanently in the UK through a Family Visa?',
          answer:
            'Some family visa routes can lead to settlement if you meet the relevant residence and eligibility requirements. The qualifying period and rules depend on your route.',
        },
      ],
    }),

    // CTA BANNER SECTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'YOUR FAMILY. YOUR FUTURE. OUR SUPPORT.',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Reunite with Your Family?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Book a one-to-one consultation and get guidance on your UK Family Visa options and application process.',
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
        title: title || 'Family Visa Page',
        subtitle: 'Family Visa Content',
        media,
      }
    },
  },
})
