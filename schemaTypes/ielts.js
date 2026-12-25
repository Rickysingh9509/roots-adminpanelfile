
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'ielts',
  title: 'IELTS Coaching Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction Section' },
    { name: 'skills', title: 'IELTS Skills / What We Teach' },
    { name: 'counters', title: 'Statistics Section' },
    { name: 'process', title: 'Preparation Process' },
    { name: 'highlights', title: 'Course Highlights' },
    { name: 'faqs', title: 'FAQs' },
    { name: 'cta', title: 'Call to Action' },
    { name: 'settings', title: 'SEO & Settings' },
  ],

  fields: [

    // BASIC INFORMATION
    defineField({
      name: 'pageTitle',
      title: 'Page Title',
      type: 'string',
      group: 'basic',
      initialValue: 'IELTS Coaching',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb Text',
      type: 'string',
      group: 'basic',
      initialValue: 'IELTS Coaching',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'IELTS Coaching',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Prepare for IELTS with Confidence',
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
      initialValue: 'IELTS coaching at Roots Immigration and Education Services',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'The International English Language Testing System (IELTS) is one of the most widely accepted English tests in the world. Universities, employers and immigration authorities use it to check that you can read, write, listen and speak English at the level you need.',
    }),

    defineField({
      name: 'introDescriptionTwo',
      title: 'Second Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'At Roots Immigration and Education Services, our IELTS coaching helps you understand the test format, build the four core skills of Listening, Reading, Writing and Speaking, and practise under real exam conditions. Our trainers give you clear feedback and a study plan that suits your current level and your target band score.',
    }),

    defineField({
      name: 'introDescriptionThree',
      title: 'Third Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Whether you are applying to study abroad, planning a UK visa application or building your career, we help you walk into the test room prepared and confident. Your Dream. Our Support.',
    }),

    defineField({
      name: 'introButtonText',
      title: 'Introduction Button Text',
      type: 'string',
      group: 'intro',
      initialValue: 'Book a Free Demo Class',
    }),

    defineField({
      name: 'introButtonLink',
      title: 'Introduction Button Link',
      type: 'string',
      group: 'intro',
      initialValue: '/contact',
    }),

    // IELTS SKILLS / WHAT WE TEACH
    defineField({
      name: 'skillsSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'skills',
      initialValue: 'WHAT WE TEACH',
    }),

    defineField({
      name: 'skillsHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'skills',
      initialValue: 'Training for All Four IELTS Skills',
    }),

    defineField({
      name: 'skillsDescription',
      title: 'Section Description',
      type: 'text',
      rows: 2,
      group: 'skills',
      initialValue:
        'Focused practice for each part of the test, with tips and techniques that save time on exam day.',
    }),

    defineField({
      name: 'skills',
      title: 'IELTS Skills',
      type: 'array',
      group: 'skills',
      of: [
        {
          type: 'object',
          name: 'ieltsSkill',
          title: 'IELTS Skill',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
            }),
            defineField({
              name: 'title',
              title: 'Skill Title',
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
              title: 'Skill Image',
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
          _key: 'listening',
          icon: 'headphones',
          title: 'Listening',
          description:
            'Practise with different accents and question types, and learn how to follow and note key details.',
        },
        {
          _key: 'reading',
          icon: 'book-open',
          title: 'Reading',
          description:
            'Build speed and accuracy with skimming, scanning and strategies for every question type.',
        },
        {
          _key: 'writing',
          icon: 'pen-line',
          title: 'Writing',
          description:
            'Learn to plan and write clear essays, reports and letters, with feedback on structure, grammar and vocabulary.',
        },
        {
          _key: 'speaking',
          icon: 'mic',
          title: 'Speaking',
          description:
            'Build fluency and confidence with one-to-one speaking practice and mock interviews.',
        },
      ],
    }),

    // COUNTERS SECTION
    defineField({
      name: 'counters',
      title: 'Statistics',
      type: 'array',
      group: 'counters',
      of: [
        {
          type: 'object',
          name: 'ieltsCounter',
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
          _key: 'students',
          icon: 'graduation-cap',
          title: 'Students Coached',
          number: 1000,
          suffix: '+',
        },
        {
          _key: 'mocktests',
          icon: 'file-text',
          title: 'Mock Tests',
          number: 50,
          suffix: '+',
        },
        {
          _key: 'trainers',
          icon: 'presentation',
          title: 'Expert Trainers',
          number: 10,
          suffix: '+',
        },
        {
          _key: 'experience',
          icon: 'calendar-check',
          title: 'Years Experience',
          number: 10,
          suffix: '+',
        },
      ],
    }),

    // PREPARATION PROCESS
    defineField({
      name: 'processSubtitle',
      title: 'Section Subtitle',
      type: 'string',
      group: 'process',
      initialValue: 'HOW IT WORKS',
    }),

    defineField({
      name: 'processHeading',
      title: 'Process Heading',
      type: 'string',
      group: 'process',
      initialValue: 'Your IELTS Preparation Journey',
    }),

    defineField({
      name: 'processDescription',
      title: 'Process Description',
      type: 'text',
      rows: 2,
      group: 'process',
      initialValue:
        'A simple, step-by-step plan from your first assessment to test day.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Preparation Steps',
      type: 'array',
      group: 'process',
      of: [
        {
          type: 'object',
          name: 'ieltsProcessStep',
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
          title: 'Free Demo & Counselling',
          description:
            'We learn about your goals, the test you need and your deadline, and explain how our coaching works.',
        },
        {
          _key: 'step2',
          icon: 'clipboard-check',
          title: 'Level Assessment',
          description:
            'A diagnostic test shows your current level in each skill and where you can improve fastest.',
        },
        {
          _key: 'step3',
          icon: 'target',
          title: 'Personal Study Plan',
          description:
            'We set a target band score and build a plan that fits your schedule and your needs.',
        },
        {
          _key: 'step4',
          icon: 'presentation',
          title: 'Classes & Practice',
          description:
            'Expert trainers teach strategies for each skill, with regular practice tasks and homework.',
        },
        {
          _key: 'step5',
          icon: 'timer',
          title: 'Mock Tests & Feedback',
          description:
            'Timed mock tests in exam conditions, followed by detailed feedback on your writing and speaking.',
        },
        {
          _key: 'step6',
          icon: 'calendar-check',
          title: 'Test Booking Guidance',
          description:
            'We explain how to book your official test and which version you need, then support you until test day.',
        },
      ],
    }),

    // COURSE HIGHLIGHTS
    defineField({
      name: 'highlightsSubtitle',
      title: 'Highlights Subtitle',
      type: 'string',
      group: 'highlights',
      initialValue: 'COURSE HIGHLIGHTS',
    }),

    defineField({
      name: 'highlightsHeading',
      title: 'Highlights Heading',
      type: 'string',
      group: 'highlights',
      initialValue: 'What You Get with Our Coaching',
    }),

    defineField({
      name: 'highlightsDescription',
      title: 'Highlights Description',
      type: 'text',
      rows: 3,
      group: 'highlights',
      initialValue:
        'Our programme is built around practice and feedback, so you improve in every part of the test.',
    }),

    defineField({
      name: 'highlights',
      title: 'Course Highlights',
      type: 'array',
      group: 'highlights',
      of: [
        {
          type: 'object',
          name: 'ieltsHighlight',
          title: 'Course Highlight',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              initialValue: 'check-circle',
            }),
            defineField({
              name: 'title',
              title: 'Highlight Title',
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
          _key: 'highlight1',
          icon: 'check-circle',
          title: 'IELTS Academic and General Training',
          description: 'Coaching for both IELTS test formats.',
        },
        {
          _key: 'highlight2',
          icon: 'check-circle',
          title: 'Level Assessment',
          description: 'Assessment and a personal study plan.',
        },
        {
          _key: 'highlight3',
          icon: 'check-circle',
          title: 'Expert Trainers',
          description: 'Strategies for every IELTS question type.',
        },
        {
          _key: 'highlight4',
          icon: 'check-circle',
          title: 'Full-Length Mock Tests',
          description: 'Practice tests in real exam conditions.',
        },
        {
          _key: 'highlight5',
          icon: 'check-circle',
          title: 'Writing and Speaking Feedback',
          description: 'Detailed feedback to improve your performance.',
        },
        {
          _key: 'highlight6',
          icon: 'check-circle',
          title: 'Study Material',
          description: 'Study resources and vocabulary practice.',
        },
        {
          _key: 'highlight7',
          icon: 'check-circle',
          title: 'Test Booking Guidance',
          description: 'Guidance on test booking and visa English requirements.',
        },
      ],
    }),

    defineField({
      name: 'highlightsNote',
      title: 'Additional Note',
      type: 'text',
      rows: 3,
      group: 'highlights',
      initialValue:
        'We also offer TOEFL, PTE and OET coaching. We are a coaching provider and do not run the official IELTS test. Your test is booked and taken at an authorised test centre.',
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
      initialValue: 'IELTS Coaching FAQs',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      of: [
        {
          type: 'object',
          name: 'ieltsFaq',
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
          question: 'What is the difference between Academic and General Training?',
          answer:
            'Academic is usually for university study and some professional registration. General Training is usually for work experience, training programmes and migration. Listening and Speaking are the same, while Reading and Writing differ. We help you confirm which one you need.',
        },
        {
          _key: 'faq2',
          question: 'Do I need IELTS for a UK visa?',
          answer:
            'Some UK visas need proof of English, and certain routes require a secure English language test taken at an approved centre, such as IELTS for UKVI. The accepted tests and levels depend on your visa, so check GOV.UK or ask our team before you book.',
        },
        {
          _key: 'faq3',
          question: 'What band score will I get?',
          answer:
            'Scores are reported on a band scale from 1 to 9, and your result depends on your own level and effort on the day. We cannot guarantee a score, but we do help you set a realistic target and prepare thoroughly for it.',
        },
        {
          _key: 'faq4',
          question: 'How long should I prepare?',
          answer:
            'It depends on your starting level and target score. After your level assessment, we suggest a realistic timeline and adjust it as you progress through mock tests.',
        },
      ],
    }),

    // CALL TO ACTION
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
      initialValue: 'Ready to Start Your IELTS Preparation?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Book a free demo class and get a clear plan for reaching your target band score.',
    }),

    defineField({
      name: 'ctaButtonText',
      title: 'CTA Button Text',
      type: 'string',
      group: 'cta',
      initialValue: 'Book a Free Demo Class',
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
      title: 'SEO Meta Title',
      type: 'string',
      group: 'settings',
      initialValue:
        'IELTS Coaching | Roots Immigration and Education Services',
    }),

    defineField({
      name: 'metaDescription',
      title: 'SEO Meta Description',
      type: 'text',
      rows: 3,
      group: 'settings',
      initialValue:
        'IELTS coaching from Roots Immigration and Education Services: Listening, Reading, Writing and Speaking training, mock tests and personal feedback for study, work and visa applications.',
    }),

    defineField({
      name: 'metaKeywords',
      title: 'SEO Keywords',
      type: 'string',
      group: 'settings',
      initialValue:
        'IELTS coaching, IELTS preparation, IELTS classes, IELTS mock test, IELTS for UKVI, English test coaching, Roots Immigration',
    }),

    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'settings',
      initialValue:
        'https://www.rootsimmigration.co.uk/ielts-coaching.html',
    }),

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
        title: title || 'IELTS Coaching Page',
        subtitle: 'IELTS Coaching',
        media,
      }
    },
  },
})
