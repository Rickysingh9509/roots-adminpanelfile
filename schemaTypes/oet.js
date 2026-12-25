
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'oet',
  title: 'OET Coaching Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction Section' },
    { name: 'skills', title: 'OET Skills Section' },
    { name: 'counters', title: 'Statistics Section' },
    { name: 'process', title: 'Preparation Process' },
    { name: 'highlights', title: 'Why Choose Us' },
    { name: 'faqs', title: 'Frequently Asked Questions' },
    { name: 'cta', title: 'Call To Action' },
    { name: 'settings', title: 'SEO & Settings' },
  ],

  fields: [
    // BASIC INFORMATION
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      group: 'basic',
      initialValue: 'OET Coaching',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb',
      type: 'string',
      group: 'basic',
      initialValue: 'OET Coaching',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Introduction Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'Occupational English Test Preparation',
    }),

    defineField({
      name: 'introHeading',
      title: 'Introduction Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Prepare for OET with Healthcare-Focused English Coaching',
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
      initialValue: 'Healthcare professionals preparing for the OET English test',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Prepare for the Occupational English Test (OET) with structured coaching designed for healthcare professionals. Develop the English communication skills needed for healthcare-related situations through focused lessons and practical exercises.',
    }),

    defineField({
      name: 'introDescriptionTwo',
      title: 'Second Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Practise speaking and writing tasks based on real-world healthcare communication, including patient consultations, role plays and referral or discharge letters. Receive personalised feedback to understand your strengths and improve your performance.',
    }),

    defineField({
      name: 'introDescriptionThree',
      title: 'Third Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Whether you are a doctor, nurse or another healthcare professional, our OET preparation programme helps you become familiar with the exam format and build confidence in professional English communication.',
    }),

    defineField({
      name: 'introButtonText',
      title: 'Button Text',
      type: 'string',
      group: 'intro',
      initialValue: 'Book a Free Consultation',
    }),

    defineField({
      name: 'introButtonLink',
      title: 'Button Link',
      type: 'string',
      group: 'intro',
      initialValue: '/contact',
    }),

    // OET SKILLS SECTION
    defineField({
      name: 'skillsSubtitle',
      title: 'Skills Subtitle',
      type: 'string',
      group: 'skills',
      initialValue: 'OET Exam Preparation',
    }),

    defineField({
      name: 'skillsHeading',
      title: 'Skills Heading',
      type: 'string',
      group: 'skills',
      initialValue: 'Build Confidence in All Four OET Sub-Tests',
    }),

    defineField({
      name: 'skillsDescription',
      title: 'Skills Description',
      type: 'text',
      rows: 3,
      group: 'skills',
      initialValue:
        'Develop the language skills required for OET through healthcare-focused exercises, realistic practice tasks and individual trainer feedback.',
    }),

    defineField({
      name: 'skills',
      title: 'OET Skills',
      type: 'array',
      group: 'skills',
      initialValue: [
        {
          title: 'Listening',
          icon: 'headphones',
          description:
            'Practise understanding healthcare conversations, patient consultations and professional discussions through OET-style listening exercises.',
        },
        {
          title: 'Reading',
          icon: 'book-open',
          description:
            'Improve your ability to understand healthcare-related texts, identify key information and answer different reading question types.',
        },
        {
          title: 'Writing',
          icon: 'pen-tool',
          description:
            'Learn to organise and write professional healthcare letters, including referral and discharge letters, based on relevant case notes.',
        },
        {
          title: 'Speaking',
          icon: 'message-circle',
          description:
            'Build confidence through healthcare role plays, patient communication practice and feedback on language, clarity and interaction.',
        },
      ],
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Skill Title',
              type: 'string',
            }),
            defineField({
              name: 'icon',
              title: 'Icon Name',
              type: 'string',
              description: 'Example: headphones, book-open, pen-tool, message-circle',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'image',
              title: 'Skill Image',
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
        },
      ],
    }),

    // STATISTICS SECTION
    defineField({
      name: 'countersHeading',
      title: 'Counters Heading',
      type: 'string',
      group: 'counters',
      initialValue: 'Supporting Your OET Preparation Journey',
    }),

    defineField({
      name: 'counters',
      title: 'Statistics Counters',
      type: 'array',
      group: 'counters',
      initialValue: [
        {
          number: '1000+',
          label: 'Students Guided',
          icon: 'users',
        },
        {
          number: '50+',
          label: 'Practice Tests',
          icon: 'clipboard-check',
        },
        {
          number: '10+',
          label: 'Expert Trainers',
          icon: 'graduation-cap',
        },
        {
          number: '10+',
          label: 'Years of Experience',
          icon: 'calendar-check',
        },
      ],
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'number',
              title: 'Number',
              type: 'string',
            }),
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
            }),
            defineField({
              name: 'icon',
              title: 'Icon Name',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'number',
              subtitle: 'label',
            },
          },
        },
      ],
    }),

    // PREPARATION PROCESS
    defineField({
      name: 'processSubtitle',
      title: 'Process Subtitle',
      type: 'string',
      group: 'process',
      initialValue: 'Our OET Preparation Approach',
    }),

    defineField({
      name: 'processHeading',
      title: 'Process Heading',
      type: 'string',
      group: 'process',
      initialValue: 'Your Step-by-Step OET Preparation Journey',
    }),

    defineField({
      name: 'processDescription',
      title: 'Process Description',
      type: 'text',
      rows: 3,
      group: 'process',
      initialValue:
        'Follow a structured learning journey that combines healthcare English practice, exam-focused lessons, realistic role plays and regular performance feedback.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Preparation Steps',
      type: 'array',
      group: 'process',
      initialValue: [
        {
          stepNumber: '01',
          title: 'Free Demo & Counselling',
          description:
            'Discuss your professional background, OET requirements and preparation goals with our team.',
          icon: 'message-circle',
        },
        {
          stepNumber: '02',
          title: 'English Level Assessment',
          description:
            'Evaluate your current English communication skills and identify areas that need improvement.',
          icon: 'clipboard-list',
        },
        {
          stepNumber: '03',
          title: 'Personalised Study Plan',
          description:
            'Receive a preparation plan based on your healthcare profession, current skills and target grades.',
          icon: 'calendar-days',
        },
        {
          stepNumber: '04',
          title: 'Healthcare English Training',
          description:
            'Practise healthcare vocabulary, professional communication and all four OET sub-tests through structured lessons.',
          icon: 'book-open',
        },
        {
          stepNumber: '05',
          title: 'Role Plays & Mock Tests',
          description:
            'Take part in speaking role plays, writing exercises and timed mock tests with personalised feedback.',
          icon: 'clipboard-check',
        },
        {
          stepNumber: '06',
          title: 'Exam Preparation Guidance',
          description:
            'Review your progress, understand the test-day process and receive guidance before your OET examination.',
          icon: 'check-circle',
        },
      ],
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'stepNumber',
              title: 'Step Number',
              type: 'string',
            }),
            defineField({
              name: 'title',
              title: 'Step Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'icon',
              title: 'Icon Name',
              type: 'string',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'stepNumber',
            },
          },
        },
      ],
    }),

    // WHY CHOOSE US
    defineField({
      name: 'highlightsSubtitle',
      title: 'Highlights Subtitle',
      type: 'string',
      group: 'highlights',
      initialValue: 'Why Choose Our OET Coaching',
    }),

    defineField({
      name: 'highlightsHeading',
      title: 'Highlights Heading',
      type: 'string',
      group: 'highlights',
      initialValue: 'Practical Healthcare English Training with Personalised Support',
    }),

    defineField({
      name: 'highlightsDescription',
      title: 'Highlights Description',
      type: 'text',
      rows: 3,
      group: 'highlights',
      initialValue:
        'Prepare with healthcare-focused learning, practical communication exercises and individual guidance to help you approach the OET examination with confidence.',
    }),

    defineField({
      name: 'highlights',
      title: 'Why Choose Us Features',
      type: 'array',
      group: 'highlights',
      initialValue: [
        {
          title: 'Healthcare-Focused English',
          description:
            'Practise English communication using situations and terminology relevant to healthcare professionals.',
          icon: 'heart-pulse',
        },
        {
          title: 'Speaking Role Plays',
          description:
            'Develop patient communication skills through realistic role plays and structured trainer feedback.',
          icon: 'message-circle',
        },
        {
          title: 'Writing Letter Practice',
          description:
            'Improve your ability to prepare clear and relevant healthcare letters using case notes.',
          icon: 'file-text',
        },
        {
          title: 'All Four Sub-Tests',
          description:
            'Receive structured preparation for Listening, Reading, Writing and Speaking.',
          icon: 'book-open',
        },
        {
          title: 'Personalised Feedback',
          description:
            'Identify your strengths and improvement areas through individual guidance and regular reviews.',
          icon: 'messages-square',
        },
        {
          title: 'Mock Tests & Practice',
          description:
            'Become familiar with exam tasks and time management through OET-style practice assessments.',
          icon: 'clipboard-check',
        },
        {
          title: 'Flexible Learning Support',
          description:
            'Follow a preparation schedule suited to your professional commitments and learning requirements.',
          icon: 'calendar-clock',
        },
      ],
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Feature Title',
              type: 'string',
            }),
            defineField({
              name: 'description',
              title: 'Description',
              type: 'text',
              rows: 3,
            }),
            defineField({
              name: 'icon',
              title: 'Icon Name',
              type: 'string',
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
    }),

    // FAQ SECTION
    defineField({
      name: 'faqSubtitle',
      title: 'FAQ Subtitle',
      type: 'string',
      group: 'faqs',
      initialValue: 'OET Coaching FAQs',
    }),

    defineField({
      name: 'faqHeading',
      title: 'FAQ Heading',
      type: 'string',
      group: 'faqs',
      initialValue: 'Frequently Asked Questions About OET',
    }),

    defineField({
      name: 'faqSubtitleDescription',
      title: 'FAQ Description',
      type: 'text',
      rows: 2,
      group: 'faqs',
      initialValue:
        'Find answers to common questions about OET, healthcare English preparation and our coaching programme.',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      initialValue: [
        {
          question: 'What is the OET exam?',
          answer:
            'The Occupational English Test (OET) is an English language test designed for healthcare professionals. It assesses communication skills through healthcare-related tasks in Listening, Reading, Writing and Speaking.',
        },
        {
          question: 'Who can take the OET exam?',
          answer:
            'OET is designed for healthcare professionals who need to demonstrate their English language communication skills. The relevant profession-specific test and requirements should be checked before booking.',
        },
        {
          question: 'What are the four sections of OET?',
          answer:
            'OET assesses four language skills: Listening, Reading, Writing and Speaking. The tasks use healthcare-related contexts to reflect professional communication situations.',
        },
        {
          question: 'How is the OET Speaking test conducted?',
          answer:
            'The Speaking sub-test uses role plays based on healthcare situations. Candidates take the role of a healthcare professional and communicate with an interlocutor acting as a patient or another relevant person.',
        },
        {
          question: 'What type of writing is required in OET?',
          answer:
            'The Writing sub-test requires candidates to produce a profession-specific letter using information from case notes. Common examples include referral and discharge letters.',
        },
        {
          question: 'How long does OET preparation take?',
          answer:
            'Preparation time depends on your current English level, professional background, target grades and available study time. An initial assessment can help establish a suitable learning plan.',
        },
        {
          question: 'Do you provide OET mock tests and role plays?',
          answer:
            'Our coaching programme includes OET-style practice, speaking role plays, writing exercises and feedback to help students become familiar with the examination format.',
        },
        {
          question: 'Is OET accepted for healthcare registration?',
          answer:
            'OET is accepted by various healthcare regulators and organisations, but acceptance and required grades vary by profession and destination. Always verify the latest requirements with the relevant regulator or organisation.',
        },
        {
          question: 'How can I enrol in OET coaching?',
          answer:
            'Contact our team to discuss your healthcare profession, preparation goals and available coaching options. You can arrange a consultation to understand the next steps.',
        },
      ],
      of: [
        {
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
              rows: 4,
            }),
          ],
          preview: {
            select: {
              title: 'question',
              subtitle: 'answer',
            },
          },
        },
      ],
    }),

    // CALL TO ACTION
    defineField({
      name: 'ctaTagline',
      title: 'CTA Tagline',
      type: 'string',
      group: 'cta',
      initialValue: 'Start Your OET Preparation Today',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Take the Next Step Towards Your Healthcare Career?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Build confidence in healthcare English communication with structured OET preparation. Connect with our team to discuss your goals and find a learning plan suited to your needs.',
    }),

    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      group: 'cta',
      initialValue: 'Get Started Today',
    }),

    defineField({
      name: 'ctaButtonLink',
      title: 'CTA Button Link',
      type: 'string',
      group: 'cta',
      initialValue: '/contact',
    }),

    // SEO & SETTINGS
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      group: 'settings',
      initialValue: 'OET Coaching | Healthcare English Test Preparation',
      validation: (Rule) => Rule.max(60),
    }),

    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      group: 'settings',
      initialValue:
        'Prepare for OET with healthcare-focused English coaching, speaking role plays, writing practice, mock tests and personalised feedback.',
      validation: (Rule) => Rule.max(160),
    }),

    defineField({
      name: 'metaKeywords',
      title: 'Meta Keywords',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'settings',
      initialValue: [
        'OET coaching',
        'OET preparation',
        'OET speaking practice',
        'OET writing preparation',
        'Healthcare English coaching',
        'OET mock tests',
      ],
    }),

    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'settings',
      initialValue: 'https://www.rootsimmigration.co.uk/oet-coaching',
    }),

    defineField({
      name: 'isActive',
      title: 'Publish Page',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      title: 'pageTitle',
      subtitle: 'introHeading',
      media: 'introImage',
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'OET Coaching',
        subtitle: subtitle || 'OET Coaching Page',
        media,
      }
    },
  },
})
