
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'pte',
  title: 'PTE Coaching Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction Section' },
    { name: 'skills', title: 'PTE Skills Section' },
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
      initialValue: 'PTE Coaching',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb',
      type: 'string',
      group: 'basic',
      initialValue: 'PTE Coaching',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Introduction Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'PTE Academic Preparation',
    }),

    defineField({
      name: 'introHeading',
      title: 'Introduction Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Achieve Your Target PTE Score with Expert Coaching',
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
      initialValue: 'Students preparing for the PTE Academic English test',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Prepare for the Pearson Test of English (PTE Academic) with structured lessons, expert guidance and exam-focused practice. Our coaching helps you develop the English skills and test strategies needed to work towards your target score.',
    }),

    defineField({
      name: 'introDescriptionTwo',
      title: 'Second Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Practice speaking, writing, reading and listening through targeted exercises, realistic mock tests and personalised feedback. Understand the exam format and improve your performance with regular practice.',
    }),

    defineField({
      name: 'introDescriptionThree',
      title: 'Third Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Whether you are taking PTE for study, work or migration purposes, our preparation programme is designed around your current English level, learning needs and score goals.',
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

    // PTE SKILLS SECTION
    defineField({
      name: 'skillsSubtitle',
      title: 'Skills Subtitle',
      type: 'string',
      group: 'skills',
      initialValue: 'PTE Exam Preparation',
    }),

    defineField({
      name: 'skillsHeading',
      title: 'Skills Heading',
      type: 'string',
      group: 'skills',
      initialValue: 'Develop All Four English Language Skills',
    }),

    defineField({
      name: 'skillsDescription',
      title: 'Skills Description',
      type: 'text',
      rows: 3,
      group: 'skills',
      initialValue:
        'Build confidence across all four PTE test skills with focused lessons, practical exercises and personalised trainer feedback.',
    }),

    defineField({
      name: 'skills',
      title: 'PTE Skills',
      type: 'array',
      group: 'skills',
      initialValue: [
        {
          title: 'Speaking',
          icon: 'mic',
          description:
            'Improve pronunciation, fluency and oral communication through speaking tasks, recorded practice and individual feedback.',
        },
        {
          title: 'Writing',
          icon: 'pen-tool',
          description:
            'Develop clear and organised writing skills with practice in summarising written text and writing essays within the given time.',
        },
        {
          title: 'Reading',
          icon: 'book-open',
          description:
            'Strengthen reading comprehension, vocabulary and grammar through exam-style reading exercises and timed practice.',
        },
        {
          title: 'Listening',
          icon: 'headphones',
          description:
            'Improve listening accuracy, note-taking and understanding of spoken English through realistic audio-based exercises.',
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
              description: 'Example: mic, pen-tool, book-open, headphones',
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
      initialValue: 'Supporting Your PTE Preparation Journey',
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
      initialValue: 'Our Preparation Approach',
    }),

    defineField({
      name: 'processHeading',
      title: 'Process Heading',
      type: 'string',
      group: 'process',
      initialValue: 'Your Step-by-Step PTE Preparation Journey',
    }),

    defineField({
      name: 'processDescription',
      title: 'Process Description',
      type: 'text',
      rows: 3,
      group: 'process',
      initialValue:
        'Follow a structured preparation plan that helps you understand the test, practise each skill and work towards your desired PTE score.',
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
            'Discuss your study, work or migration goals and understand how our PTE preparation programme can support you.',
          icon: 'message-circle',
        },
        {
          stepNumber: '02',
          title: 'English Level Assessment',
          description:
            'Evaluate your current English language abilities to identify strengths and areas that need improvement.',
          icon: 'clipboard-list',
        },
        {
          stepNumber: '03',
          title: 'Personalised Study Plan',
          description:
            'Get a preparation plan based on your current level, target score and available study time.',
          icon: 'calendar-days',
        },
        {
          stepNumber: '04',
          title: 'Classes & Skill Development',
          description:
            'Practise speaking, writing, reading and listening with structured lessons and exam-focused exercises.',
          icon: 'book-open',
        },
        {
          stepNumber: '05',
          title: 'Mock Tests & Feedback',
          description:
            'Attempt timed practice tests, review your performance and work on areas that need further improvement.',
          icon: 'chart-line',
        },
        {
          stepNumber: '06',
          title: 'Test Booking Guidance',
          description:
            'Understand the test-day process and receive guidance on preparing for your PTE examination.',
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
      initialValue: 'Why Choose Our PTE Coaching',
    }),

    defineField({
      name: 'highlightsHeading',
      title: 'Highlights Heading',
      type: 'string',
      group: 'highlights',
      initialValue: 'Focused Preparation with Personalised Support',
    }),

    defineField({
      name: 'highlightsDescription',
      title: 'Highlights Description',
      type: 'text',
      rows: 3,
      group: 'highlights',
      initialValue:
        'Get structured learning, practical exam preparation and individual guidance to help you approach your PTE test with confidence.',
    }),

    defineField({
      name: 'highlights',
      title: 'Why Choose Us Features',
      type: 'array',
      group: 'highlights',
      initialValue: [
        {
          title: 'Personalised Learning Plans',
          description:
            'Preparation plans designed around your English level, target score and learning requirements.',
          icon: 'target',
        },
        {
          title: 'Expert Trainer Guidance',
          description:
            'Learn with experienced trainers who guide you through the PTE test format and preparation strategies.',
          icon: 'graduation-cap',
        },
        {
          title: 'Exam-Focused Practice',
          description:
            'Work through practice activities that reflect the structure and task types of the PTE Academic test.',
          icon: 'book-check',
        },
        {
          title: 'Regular Mock Tests',
          description:
            'Build familiarity with timed test conditions and review your progress through regular mock assessments.',
          icon: 'clipboard-check',
        },
        {
          title: 'Individual Feedback',
          description:
            'Understand your strengths and improvement areas with personalised feedback on your practice.',
          icon: 'message-square',
        },
        {
          title: 'Flexible Learning Support',
          description:
            'Get guidance and learning support to help you stay consistent throughout your preparation.',
          icon: 'calendar-clock',
        },
        {
          title: 'Test-Day Preparation',
          description:
            'Understand test procedures and learn how to manage your time and approach different question types.',
          icon: 'check-circle',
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
      initialValue: 'PTE Coaching FAQs',
    }),

    defineField({
      name: 'faqHeading',
      title: 'FAQ Heading',
      type: 'string',
      group: 'faqs',
      initialValue: 'Frequently Asked Questions About PTE',
    }),

    defineField({
      name: 'faqSubtitleDescription',
      title: 'FAQ Description',
      type: 'text',
      rows: 2,
      group: 'faqs',
      initialValue:
        'Find answers to common questions about PTE Academic, our coaching programme and exam preparation.',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      initialValue: [
        {
          question: 'What is the PTE Academic test?',
          answer:
            'PTE Academic is an English language proficiency test that assesses speaking, writing, reading and listening skills. It is taken on a computer and is used by various institutions and organisations for study, work and migration purposes.',
        },
        {
          question: 'What are the four skills tested in PTE?',
          answer:
            'PTE Academic assesses speaking, writing, reading and listening. Some test tasks integrate more than one skill, so preparation should cover the complete test format.',
        },
        {
          question: 'How can I prepare for the PTE exam?',
          answer:
            'You can prepare by understanding the test format, practising each question type, improving your English language skills, taking timed mock tests and reviewing feedback on your performance.',
        },
        {
          question: 'How long does PTE preparation take?',
          answer:
            'Preparation time depends on your current English level, target score and study schedule. An assessment can help identify a suitable preparation plan.',
        },
        {
          question: 'Do you provide PTE mock tests?',
          answer:
            'Our preparation programme includes exam-style practice and mock assessments to help students become familiar with timed tasks and review their progress.',
        },
        {
          question: 'Can beginners join PTE coaching?',
          answer:
            'Yes. Students can begin with an assessment of their English language level. Their preparation plan can then focus on building foundational skills and developing test-specific techniques.',
        },
        {
          question: 'Is PTE accepted for study and migration?',
          answer:
            'PTE Academic is accepted by many institutions and organisations, but requirements vary by university, employer and immigration authority. Always check the specific requirements of the organisation you are applying to.',
        },
        {
          question: 'How can I enrol in PTE coaching?',
          answer:
            'Contact our team to discuss your goals, understand the available preparation options and arrange a consultation or demo session.',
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
      initialValue: 'Start Your PTE Preparation Today',
    }),

    defineField({
      name: 'ctaHeading',
      title: 'CTA Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Work Towards Your Target PTE Score?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Take the next step towards your English language goals. Connect with our team for guidance on PTE preparation and a learning plan suited to your needs.',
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
      initialValue: 'PTE Coaching | PTE Academic Preparation',
      validation: (Rule) => Rule.max(60),
    }),

    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      group: 'settings',
      initialValue:
        'Prepare for PTE Academic with exam-focused coaching, speaking, writing, reading and listening practice, mock tests and personalised feedback.',
      validation: (Rule) => Rule.max(160),
    }),

    defineField({
      name: 'metaKeywords',
      title: 'Meta Keywords',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'settings',
      initialValue: [
        'PTE coaching',
        'PTE Academic preparation',
        'PTE classes',
        'PTE exam preparation',
        'PTE mock tests',
      ],
    }),

    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'settings',
      initialValue: 'https://www.rootsimmigration.co.uk/pte-coaching',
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
        title: title || 'PTE Coaching',
        subtitle: subtitle || 'PTE Coaching Page',
        media,
      }
    },
  },
})
