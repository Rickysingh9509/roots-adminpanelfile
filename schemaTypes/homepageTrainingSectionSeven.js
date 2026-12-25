
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'homepageTrainingSectionSeven',
  title: 'Section Seven - Training Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'English Test Coaching with Roots Immigration and Education Services',
    }),

    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      initialValue: 'Prepare for the English tests needed for UK study and visa applications. Our trainers help you build your skills, practise with mock tests and walk into the exam with confidence.',
    }),

    defineField({
      name: 'trainings',
      title: 'English Training Cards',
      type: 'array',

      initialValue: [
        {
          _key: 'ielts',
          title: 'IELTS Coaching',
          description: 'Listening, reading, writing and speaking practice with mock tests and personal feedback.',
          buttonText: 'Read More',
          link: '/ielts-coaching',
          displayOrder: 1,
        },
        {
          _key: 'toefl',
          title: 'TOEFL Coaching',
          description: 'Test strategies and timed practice to build your academic English skills.',
          buttonText: 'Read More',
          link: '/toefl-coaching',
          displayOrder: 2,
        },
        {
          _key: 'pte',
          title: 'PTE Coaching',
          description: 'Practice speaking, writing, reading and listening with exam-focused preparation and personalised feedback.',
          buttonText: 'Read More',
          link: '/pte-coaching',
          displayOrder: 3,
        },
        {
          _key: 'oet',
          title: 'OET Coaching',
          description: 'Prepare for OET with healthcare-focused English practice, role plays and exam preparation guidance.',
          buttonText: 'Read More',
          link: '/oet-coaching',
          displayOrder: 4,
        },
      ],

      of: [
        defineField({
          name: 'training',
          title: 'Training Card',
          type: 'object',

          fields: [

            defineField({
              name: 'image',
              title: 'Training Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              description: 'Upload the training card background image.',
            }),

            defineField({
              name: 'title',
              title: 'Training Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'description',
              title: 'Hover Description',
              type: 'text',
              rows: 4,
              description: 'This description appears when visitors hover over the card.',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'buttonText',
              title: 'Button Text',
              type: 'string',
              initialValue: 'Read More',
            }),

            defineField({
              name: 'link',
              title: 'Training Page URL',
              type: 'string',
              description: 'Example: /ielts-coaching',
            }),

            defineField({
              name: 'displayOrder',
              title: 'Display Order',
              type: 'number',
            }),

            defineField({
              name: 'isActive',
              title: 'Show This Training Card',
              type: 'boolean',
              initialValue: true,
            }),

          ],

          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
              media: 'image',
            },
            prepare({title, subtitle, media}) {
              return {
                title: title || 'Untitled Training',
                subtitle: subtitle || 'No description added',
                media,
              }
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'bottomButtonText',
      title: 'Bottom Button Text',
      type: 'string',
      initialValue: 'Book a Free Demo Class',
    }),

    defineField({
      name: 'bottomButtonLink',
      title: 'Bottom Button URL',
      type: 'string',
      initialValue: '/contact-us',
    }),

    defineField({
      name: 'isActive',
      title: 'Show Training Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Seven - Training Homepage',
        subtitle: 'Manage IELTS, TOEFL, PTE and OET coaching cards',
      }
    },
  },
})
