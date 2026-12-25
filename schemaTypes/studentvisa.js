
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'studentVisa',
  title: 'Student Visa Details',
  type: 'document',

  fields: [

    // INTRO SECTION
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'UK Student Visa',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Study in the UK with Confidence',
    }),

    defineField({
      name: 'image',
      title: 'Student Visa Image',
      type: 'image',
      options: { hotspot: true },
    }),

    defineField({
      name: 'imageAlt',
      title: 'Image Alt Text',
      type: 'string',
      initialValue: 'UK student visa support from Roots Immigration and Education Services',
    }),

    defineField({
      name: 'description',
      title: 'Introduction',
      type: 'text',
      initialValue: 'Roots Immigration and Education Services helps international students plan, apply and prepare for study in the UK. From choosing the right course to submitting a complete Student visa application, we keep every step clear, organised and honest.',
    }),

    defineField({
      name: 'whoItIsFor',
      title: 'Who It Is For',
      type: 'text',
      initialValue: 'Students aged 16 and over who have an offer from a UK university or college that is a licensed Student sponsor, including undergraduate, postgraduate and pathway or foundation courses.',
    }),

    defineField({
      name: 'howWeHelp',
      title: 'How We Help',
      type: 'text',
      initialValue: 'We explain what the Student route requires, check that your evidence is complete and consistent, and support you until your application is submitted and beyond, including travel and arrival planning.',
    }),

    defineField({
      name: 'tagline',
      title: 'Closing Tagline',
      type: 'string',
      initialValue: 'Your Dream. Our Support. Every client starts with a one-to-one consultation where we tell you honestly what is realistic for your profile.',
    }),

    // WHAT WE OFFER SECTION
    defineField({
      name: 'offerSubtitle',
      title: 'Offer Section Subtitle',
      type: 'string',
      initialValue: 'WHAT WE OFFER',
    }),

    defineField({
      name: 'offerHeading',
      title: 'Offer Section Heading',
      type: 'string',
      initialValue: 'Complete Student Visa Support',
    }),

    defineField({
      name: 'offerDescription',
      title: 'Offer Section Description',
      type: 'text',
      initialValue: 'Everything you need to move from choosing a course to arriving in the UK, in one place.',
    }),

    defineField({
      name: 'offers',
      title: 'Student Visa Services',
      description: 'Add, edit or remove the services displayed in this section.',
      type: 'array',
      of: [
        defineField({
          name: 'offer',
          title: 'Service',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
              initialValue: 'fas fa-university',
            }),

            defineField({
              name: 'title',
              title: 'Service Title',
              type: 'string',
            }),

            defineField({
              name: 'description',
              title: 'Service Description',
              type: 'text',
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
              subtitle: 'description',
              media: 'image',
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'course-selection',
          icon: 'fas fa-university',
          title: 'Course & University Selection',
          description: 'We help you shortlist courses and universities that match your goals, academic profile and budget.',
        },
        {
          _key: 'admissions',
          icon: 'fas fa-file-signature',
          title: 'Admissions & Offer Letters',
          description: 'Support with applications, personal statements, scholarship information and your offer letter.',
        },
        {
          _key: 'visa-application',
          icon: 'fas fa-passport',
          title: 'Visa Application Support',
          description: 'Document checks, financial evidence review, form preparation and submission guidance.',
        },
        {
          _key: 'english-coaching',
          icon: 'fas fa-language',
          title: 'English Test Coaching',
          description: 'IELTS, TOEFL, PTE and OET coaching to help you meet your course and visa English requirements.',
        },
      ],
    }),

    // COUNTER SECTION
    defineField({
      name: 'counters',
      title: 'Student Visa Counters',
      type: 'array',
      of: [
        defineField({
          name: 'counter',
          title: 'Counter',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
              type: 'string',
            }),

            defineField({
              name: 'title',
              title: 'Counter Title',
              type: 'string',
            }),

            defineField({
              name: 'number',
              title: 'Counter Number',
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
              subtitle: 'number',
            },
            prepare({ title, subtitle }) {
              return {
                title: title || 'Counter',
                subtitle: `${subtitle || 0}+`,
              }
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'students',
          icon: 'fas fa-user-graduate',
          title: 'Students Guided',
          number: 500,
          suffix: '+',
        },
        {
          _key: 'universities',
          icon: 'fas fa-university',
          title: 'UK Universities',
          number: 50,
          suffix: '+',
        },
        {
          _key: 'applications',
          icon: 'fas fa-passport',
          title: 'Applications',
          number: 800,
          suffix: '+',
        },
        {
          _key: 'experience',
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
      title: 'Process Section Subtitle',
      type: 'string',
      initialValue: 'OUR PROCESS',
    }),

    defineField({
      name: 'processHeading',
      title: 'Process Section Heading',
      type: 'string',
      initialValue: 'How We Support Your Student Visa',
    }),

    defineField({
      name: 'processDescription',
      title: 'Process Section Description',
      type: 'text',
      initialValue: 'A simple, step-by-step route from your first conversation to your arrival in the UK.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Student Visa Process Steps',
      type: 'array',
      of: [
        defineField({
          name: 'step',
          title: 'Process Step',
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon Class',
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
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'consultation',
          icon: 'fas fa-comments',
          title: '1. Free Consultation',
          description: 'We learn about your education, goals and budget, then explain which courses and routes are realistic for you.',
        },
        {
          _key: 'shortlist',
          icon: 'fas fa-search',
          title: '2. Course & University Shortlist',
          description: 'We compare options by course content, location, fees and entry requirements, and recommend the best fits.',
        },
        {
          _key: 'admission',
          icon: 'fas fa-paper-plane',
          title: '3. Admission Application',
          description: 'We help you prepare and submit your university application and respond to any requests for more information.',
        },
        {
          _key: 'cas',
          icon: 'fas fa-file-alt',
          title: '4. Offer & CAS',
          description: 'After you accept your offer and meet its conditions, the university issues a Confirmation of Acceptance for Studies (CAS).',
        },
        {
          _key: 'documents',
          icon: 'fas fa-folder-open',
          title: '5. Visa File Preparation',
          description: 'We check your documents and financial evidence carefully so your application is complete, accurate and consistent.',
        },
        {
          _key: 'submission',
          icon: 'fas fa-plane-arrival',
          title: '6. Submission & Arrival',
          description: 'We guide you through submission, biometrics and decision, then help you plan travel, arrival and settling in.',
        },
      ],
    }),

    // DOCUMENT CHECKLIST SECTION
    defineField({
      name: 'documentSubtitle',
      title: 'Document Section Subtitle',
      type: 'string',
      initialValue: 'DOCUMENT CHECKLIST',
    }),

    defineField({
      name: 'documentHeading',
      title: 'Document Section Heading',
      type: 'string',
      initialValue: 'What You May Need to Apply',
    }),

    defineField({
      name: 'documentDescription',
      title: 'Document Section Description',
      type: 'text',
      initialValue: 'Requirements depend on your course, nationality and circumstances, so we confirm your exact list during your consultation. Most applicants need the following.',
    }),

    defineField({
      name: 'documents',
      title: 'Required Documents',
      type: 'array',
      of: [
        defineField({
          name: 'requiredDocument',
          title: 'Required Document',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Document Name',
              type: 'string',
            }),

            defineField({
              name: 'description',
              title: 'Document Description',
              type: 'text',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'passport',
          title: 'Valid passport or travel document',
        },
        {
          _key: 'cas',
          title: 'Confirmation of Acceptance for Studies (CAS) from your university',
        },
        {
          _key: 'funds',
          title: 'Evidence of funds for course fees and living costs',
        },
        {
          _key: 'academic',
          title: 'Academic qualifications used for your offer',
        },
        {
          _key: 'english',
          title: 'English language evidence, where required',
        },
        {
          _key: 'tb',
          title: 'Tuberculosis test certificate, if required for your country',
        },
        {
          _key: 'atas',
          title: 'ATAS certificate, if your course requires it',
        },
      ],
    }),

    defineField({
      name: 'documentNote',
      title: 'Document Section Note',
      type: 'text',
      initialValue: 'Immigration rules change often. Always check the latest guidance on GOV.UK or speak to our team before you apply.',
    }),

    // FAQ SECTION
    defineField({
      name: 'faqSubtitle',
      title: 'FAQ Section Subtitle',
      type: 'string',
      initialValue: 'COMMON QUESTIONS',
    }),

    defineField({
      name: 'faqHeading',
      title: 'FAQ Section Heading',
      type: 'string',
      initialValue: 'Student Visa FAQs',
    }),

    defineField({
      name: 'faqs',
      title: 'Student Visa FAQs',
      type: 'array',
      of: [
        defineField({
          name: 'faq',
          title: 'FAQ',
          type: 'object',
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
            }),
          ],
          preview: {
            select: {
              title: 'question',
              subtitle: 'answer',
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'when-apply',
          question: 'When should I apply?',
          answer: 'You can usually apply up to six months before your course starts, once you have your CAS. We recommend starting your university application early so there is plenty of time.',
        },
        {
          _key: 'work-study',
          question: 'Can I work while studying?',
          answer: 'Work rights depend on your course level and the conditions on your visa. We explain the limits that apply to you so you can plan safely.',
        },
        {
          _key: 'dependants',
          question: 'Can I bring family with me?',
          answer: 'Dependant rules are limited and depend on your course. We check the current rules for your situation before you make any plans.',
        },
        {
          _key: 'after-graduation',
          question: 'What can I do after I graduate?',
          answer: 'Many graduates move to the Graduate visa or the Skilled Worker route. We also support these applications, so you have one team from study to work.',
        },
      ],
    }),

    // CTA SECTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      initialValue: 'YOUR DREAM. OUR SUPPORT.',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      initialValue: 'Ready to Start Your UK Study Journey?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      initialValue: 'Book a one-to-one consultation and get a clear plan for your course, your application and your move to the UK.',
    }),

    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      initialValue: 'Book a Consultation',
    }),

    // SECTION VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show Student Visa Page',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    select: {
      title: 'heading',
      media: 'image',
      subtitle: 'subtitle',
    },
    prepare({ title, media, subtitle }) {
      return {
        title: title || 'Student Visa Details',
        subtitle: subtitle || 'Manage Student Visa Page',
        media,
      }
    },
  },
})
