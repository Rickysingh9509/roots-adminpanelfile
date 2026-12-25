
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'sectionFiveWhyChooseUsHomepage',
  title: 'Section Five - Why Choose Us Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'WHY CHOOSE US',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Personal Support for Your UK Visa and Study Plans',
    }),

    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      initialValue: 'At Roots Immigration and Education Services, every client gets clear advice, careful document checks and friendly support from the first call to the final application.',
    }),

    defineField({
      name: 'features',
      title: 'Why Choose Us Cards',
      type: 'array',

      initialValue: [
        {
          _key: 'clearFairFees',
          title: 'Clear, Fair Fees',
          icon: 'fas fa-pound-sign',
          description: 'You know the cost of our service before we start, with no hidden charges.',
          buttonText: 'Read More',
          link: '/about-us',
          displayOrder: 1,
        },
        {
          _key: 'visaAssistance',
          title: 'Visa Assistance',
          icon: 'fas fa-id-card',
          description: 'Step-by-step help with forms, evidence and applications for UK visas.',
          buttonText: 'Read More',
          link: '/uk-visa-services',
          displayOrder: 2,
        },
        {
          _key: 'studyAbroadGuidance',
          title: 'Study Abroad Guidance',
          icon: 'fas fa-passport',
          description: 'Help choosing the right UK course and university for your goals and budget.',
          buttonText: 'Read More',
          link: '/study-in-uk',
          displayOrder: 3,
        },
        {
          _key: 'oneToOneConsultation',
          title: 'One-to-One Consultation',
          icon: 'fas fa-users',
          description: 'Talk directly with an adviser who listens and explains every option clearly.',
          buttonText: 'Read More',
          link: '/contact-us',
          displayOrder: 4,
        },
      ],

      of: [
        defineField({
          name: 'feature',
          title: 'Why Choose Us Card',
          type: 'object',

          fields: [

            defineField({
              name: 'icon',
              title: 'Font Awesome Icon Class',
              type: 'string',
              initialValue: 'fas fa-passport',
              description: 'Example: fas fa-pound-sign',
            }),

            defineField({
              name: 'title',
              title: 'Card Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'description',
              title: 'Card Description',
              type: 'text',
              rows: 3,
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
              title: 'Button URL',
              type: 'string',
              description: 'Example: /about-us',
            }),

            defineField({
              name: 'displayOrder',
              title: 'Display Order',
              type: 'number',
            }),

            defineField({
              name: 'isActive',
              title: 'Show This Card',
              type: 'boolean',
              initialValue: true,
            }),

          ],

          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
            prepare({title, subtitle}) {
              return {
                title: title || 'Untitled Feature',
                subtitle: subtitle || 'No description added',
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
      initialValue: 'Book a Consultation',
    }),

    defineField({
      name: 'bottomButtonLink',
      title: 'Bottom Button URL',
      type: 'string',
      initialValue: '/contact-us',
    }),

    defineField({
      name: 'isActive',
      title: 'Show Why Choose Us Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Five - Why Choose Us Homepage',
        subtitle: 'Manage homepage Why Choose Us cards and content',
      }
    },
  },
})
