
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'toefl',
  title: 'TOEFL Coaching Page',
  type: 'document',

  groups: [
    { name: 'basic', title: 'Basic Information' },
    { name: 'intro', title: 'Introduction Section' },
    { name: 'skills', title: 'TOEFL Skills / What We Teach' },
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
      initialValue: 'TOEFL Coaching',
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: 'breadcrumb',
      title: 'Breadcrumb Text',
      type: 'string',
      group: 'basic',
      initialValue: 'TOEFL Coaching',
    }),

    // INTRODUCTION SECTION
    defineField({
      name: 'introSubtitle',
      title: 'Subtitle',
      type: 'string',
      group: 'intro',
      initialValue: 'TOEFL Coaching',
    }),

    defineField({
      name: 'introHeading',
      title: 'Main Heading',
      type: 'string',
      group: 'intro',
      initialValue: 'Prepare for TOEFL with Confidence',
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
      initialValue: 'TOEFL coaching and English language preparation',
    }),

    defineField({
      name: 'introDescription',
      title: 'Introduction Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'The Test of English as a Foreign Language (TOEFL) is an internationally recognised English proficiency test used by universities and institutions to assess academic English language skills. It evaluates your ability to communicate effectively in an academic environment.',
    }),

    defineField({
      name: 'introDescriptionTwo',
      title: 'Second Description',
      type: 'text',
      rows: 4,
      group: 'intro',
      initialValue:
        'At Roots Immigration and Education Services, our TOEFL coaching focuses on developing your Reading, Listening, Speaking and Writing skills. Through structured lessons, test strategies, timed practice and personalised feedback, we help you understand the exam format and prepare effectively.',
    }),

    defineField({
      name: 'introDescriptionThree',
      title: 'Third Description',
      type: 'text',
      rows: 3,
      group: 'intro',
      initialValue:
        'Whether you are planning to study abroad or need to demonstrate your English proficiency for academic opportunities, our trainers help you prepare with confidence. Your Dream. Our Support.',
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

    // TOEFL SKILLS / WHAT WE TEACH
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
      initialValue: 'Training for All Four TOEFL Skills',
    }),

    defineField({
      name: 'skillsDescription',
      title: 'Section Description',
      type: 'text',
      rows: 2,
      group: 'skills',
      initialValue:
        'Focused academic English practice, effective test strategies and timed exercises to help you perform confidently in every section.',
    }),

    defineField({
      name: 'skills',
      title: 'TOEFL Skills',
      type: 'array',
      group: 'skills',
      of: [
        {
          type: 'object',
          name: 'toeflSkill',
          title: 'TOEFL Skill',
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
          _key: 'reading',
          icon: 'book-open',
          title: 'Reading',
          description:
            'Improve academic reading comprehension, vocabulary and the ability to understand passages, identify key ideas and answer questions accurately.',
        },
        {
          _key: 'listening',
          icon: 'headphones',
          title: 'Listening',
          description:
            'Practise understanding academic lectures and conversations, identifying important information and taking effective notes.',
        },
        {
          _key: 'speaking',
          icon: 'mic',
          title: 'Speaking',
          description:
            'Develop clear pronunciation, fluency and organised responses through structured speaking exercises and timed practice.',
        },
        {
          _key: 'writing',
          icon: 'pen-line',
          title: 'Writing',
          description:
            'Build academic writing skills, organise ideas effectively and practise producing clear, well-structured written responses.',
        },
      ],
    }),

    // COUNTERS SECTION
    defineField({
      name: 'countersHeading',
      title: 'Counters Heading',
      type: 'string',
      group: 'counters',
      initialValue: 'Supporting Students Towards TOEFL Success',
    }),

    defineField({
      name: 'counters',
      title: 'Statistics',
      type: 'array',
      group: 'counters',
      of: [
        {
          type: 'object',
          name: 'toeflCounter',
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
      initialValue: 'Your TOEFL Preparation Journey',
    }),

    defineField({
      name: 'processDescription',
      title: 'Process Description',
      type: 'text',
      rows: 2,
      group: 'process',
      initialValue:
        'A structured, step-by-step preparation plan from your first assessment to test day.',
    }),

    defineField({
      name: 'processSteps',
      title: 'Preparation Steps',
      type: 'array',
      group: 'process',
      of: [
        {
          type: 'object',
          name: 'toeflProcessStep',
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
            'Discuss your academic goals, target score, application requirements and TOEFL preparation expectations with our team.',
        },
        {
          _key: 'step2',
          icon: 'clipboard-check',
          title: 'English Level Assessment',
          description:
            'Evaluate your current Reading, Listening, Speaking and Writing skills to identify strengths and areas for improvement.',
        },
        {
          _key: 'step3',
          icon: 'target',
          title: 'Personal Study Plan',
          description:
            'Set a realistic target score and develop a personalised preparation schedule based on your current English proficiency.',
        },
        {
          _key: 'step4',
          icon: 'presentation',
          title: 'Classes & Skill Development',
          description:
            'Learn academic English techniques, section-specific strategies and effective methods through guided lessons and regular exercises.',
        },
        {
          _key: 'step5',
          icon: 'timer',
          title: 'Timed Mock Tests & Feedback',
          description:
            'Practise with timed mock tests and receive feedback to improve accuracy, time management and overall performance.',
        },
        {
          _key: 'step6',
          icon: 'calendar-check',
          title: 'Test Booking Guidance',
          description:
            'Understand the official TOEFL registration process, test requirements and preparation tips before your examination.',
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
      initialValue: 'What You Get with Our TOEFL Coaching',
    }),

    defineField({
      name: 'highlightsDescription',
      title: 'Highlights Description',
      type: 'text',
      rows: 3,
      group: 'highlights',
      initialValue:
        'Our TOEFL preparation programme combines academic English development, practical exercises and personalised guidance to help you prepare effectively.',
    }),

    defineField({
      name: 'highlights',
      title: 'Course Highlights',
      type: 'array',
      group: 'highlights',
      of: [
        {
          type: 'object',
          name: 'toeflHighlight',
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
          title: 'All Four TOEFL Skills',
          description: 'Structured training for Reading, Listening, Speaking and Writing.',
        },
        {
          _key: 'highlight2',
          icon: 'check-circle',
          title: 'English Level Assessment',
          description: 'Understand your current proficiency and areas that need improvement.',
        },
        {
          _key: 'highlight3',
          icon: 'check-circle',
          title: 'Personal Study Plan',
          description: 'A preparation schedule based on your goals and target score.',
        },
        {
          _key: 'highlight4',
          icon: 'check-circle',
          title: 'Expert Test Strategies',
          description: 'Learn practical approaches for different question types and test sections.',
        },
        {
          _key: 'highlight5',
          icon: 'check-circle',
          title: 'Timed Mock Tests',
          description: 'Practise under timed conditions to improve speed and accuracy.',
        },
        {
          _key: 'highlight6',
          icon: 'check-circle',
          title: 'Personalised Feedback',
          description: 'Receive guidance to improve speaking, writing and overall performance.',
        },
        {
          _key: 'highlight7',
          icon: 'check-circle',
          title: 'Academic Vocabulary',
          description: 'Develop vocabulary, comprehension and communication skills for academic environments.',
        },
      ],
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
      initialValue: 'TOEFL Coaching FAQs',
    }),

    defineField({
      name: 'faqSubtitleDescription',
      title: 'FAQ Description',
      type: 'text',
      rows: 2,
      group: 'faqs',
      initialValue:
        'Find answers to common questions about TOEFL preparation, test format and coaching.',
    }),

    defineField({
      name: 'faqs',
      title: 'Frequently Asked Questions',
      type: 'array',
      group: 'faqs',
      of: [
        {
          type: 'object',
          name: 'toeflFaq',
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
          question: 'What is the TOEFL test?',
          answer:
            'TOEFL stands for Test of English as a Foreign Language. It is an English proficiency test that evaluates your ability to use and understand English in academic environments.',
        },
        {
          _key: 'faq2',
          question: 'What are the four sections of TOEFL?',
          answer:
            'The TOEFL iBT assesses Reading, Listening, Speaking and Writing skills. These sections evaluate your ability to understand and communicate effectively in academic settings.',
        },
        {
          _key: 'faq3',
          question: 'Who should take the TOEFL test?',
          answer:
            'Students planning to apply to universities and academic institutions that accept TOEFL scores may need to take this test to demonstrate their English language proficiency.',
        },
        {
          _key: 'faq4',
          question: 'How long should I prepare for TOEFL?',
          answer:
            'Your preparation time depends on your current English proficiency, target score and study schedule. Our trainers assess your level and suggest a suitable preparation plan.',
        },
        {
          _key: 'faq5',
          question: 'Can I prepare for TOEFL without prior experience?',
          answer:
            'Yes. You can begin preparation without previous TOEFL experience. Our coaching introduces you to the test format, question types and strategies for all four sections.',
        },
        {
          _key: 'faq6',
          question: 'Does TOEFL have mock tests?',
          answer:
            'Yes. Practising with mock tests helps you understand the test format, manage time effectively and identify areas that need improvement.',
        },
        {
          _key: 'faq7',
          question: 'Is TOEFL accepted by universities abroad?',
          answer:
            'Many universities and educational institutions worldwide accept TOEFL scores. Acceptance requirements and minimum scores vary by institution and programme, so always check the official admission requirements.',
        },
        {
          _key: 'faq8',
          question: 'Do you conduct the official TOEFL examination?',
          answer:
            'No. Roots Immigration and Education Services provides TOEFL coaching and preparation. The official examination is conducted through authorised TOEFL test arrangements.',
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
      initialValue: 'Ready to Start Your TOEFL Preparation?',
    }),

    defineField({
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text',
      rows: 3,
      group: 'cta',
      initialValue:
        'Book a free demo class and get a personalised preparation plan to work towards your target TOEFL score.',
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
        'TOEFL Coaching | Roots Immigration and Education Services',
    }),

    defineField({
      name: 'metaDescription',
      title: 'SEO Meta Description',
      type: 'text',
      rows: 3,
      group: 'settings',
      initialValue:
        'TOEFL coaching from Roots Immigration and Education Services. Develop academic English skills with Reading, Listening, Speaking and Writing training, test strategies, timed practice and mock tests.',
    }),

    defineField({
      name: 'metaKeywords',
      title: 'SEO Keywords',
      type: 'string',
      group: 'settings',
      initialValue:
        'TOEFL coaching, TOEFL preparation, TOEFL classes, TOEFL mock tests, TOEFL exam preparation, academic English training',
    }),

    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      group: 'settings',
      initialValue:
        'https://www.rootsimmigration.co.uk/toefl-coaching',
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
        title: title || 'TOEFL Coaching Page',
        subtitle: 'TOEFL Coaching',
        media,
      }
    },
  },
})
