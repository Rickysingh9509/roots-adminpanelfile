
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'sectionFourUkVisaServicesSectionHomepage',
  title: 'Section Four - UK Visa Services Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'UK VISA SERVICES',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Expert Help With Every UK Visa Type',
    }),

    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      initialValue: 'Whether you want to study, work, join family or visit the UK, our consultants guide you through each step and check your documents before you apply.',
    }),

    defineField({
      name: 'services',
      title: 'UK Visa Service Cards',
      type: 'array',

      initialValue: [
        {
          _key: 'studentVisa',
          title: 'Student Visa',
          description: 'University and course selection, CAS and application support, and financial and document checks for UK study.',
          buttonText: 'Explore More',
          link: '/uk-student-visa',
          displayOrder: 1,
        },
        {
          _key: 'skilledWorkerVisa',
          title: 'Skilled Worker Visa',
          description: 'Guidance on eligible UK jobs, licensed sponsors, Certificates of Sponsorship and visa application requirements.',
          buttonText: 'Explore More',
          link: '/uk-skilled-worker-visa',
          displayOrder: 2,
        },
        {
          _key: 'familyVisa',
          title: 'Family Visa',
          description: 'Support with spouse, partner, child and family reunion visa applications, including eligibility and supporting documents.',
          buttonText: 'Explore More',
          link: '/uk-family-visa',
          displayOrder: 3,
        },
        {
          _key: 'visitorVisa',
          title: 'Visitor Visa',
          description: 'Assistance with UK tourist, family visit and business visitor applications, including financial evidence and travel documents.',
          buttonText: 'Explore More',
          link: '/uk-visitor-visa',
          displayOrder: 4,
        },
        {
          _key: 'graduateVisa',
          title: 'Graduate Visa',
          description: 'Guidance for eligible international graduates who want to stay in the UK after successfully completing their studies.',
          buttonText: 'Explore More',
          link: '/uk-graduate-visa',
          displayOrder: 5,
        },
        {
          _key: 'extensionSettlement',
          title: 'Extension & Settlement',
          description: 'Visa extensions, switching routes and applications for indefinite leave to remain or settlement.',
          buttonText: 'Explore More',
          link: '/uk-visa-extension-settlement',
          displayOrder: 6,
        },
      ],

      of: [
        defineField({
          name: 'service',
          title: 'Visa Service Card',
          type: 'object',

          fields: [

            defineField({
              name: 'image',
              title: 'Service Image',
              type: 'image',
              options: {
                hotspot: true,
              },
              description: 'Upload the image displayed on the visa service card.',
            }),

            defineField({
              name: 'title',
              title: 'Service Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'description',
              title: 'Hover Description',
              type: 'text',
              rows: 3,
              description: 'Description displayed when visitors hover over the card.',
            }),

            defineField({
              name: 'buttonText',
              title: 'Button Text',
              type: 'string',
              initialValue: 'Explore More',
            }),

            defineField({
              name: 'link',
              title: 'Service Page URL',
              type: 'string',
              description: 'Example: /uk-student-visa',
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
              media: 'image',
            },
            prepare({title, subtitle, media}) {
              return {
                title: title || 'Untitled Visa Service',
                subtitle: subtitle || 'No description added',
                media,
              }
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'isActive',
      title: 'Show UK Visa Services Homepage Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Four - UK Visa Services Homepage',
        subtitle: 'Manage homepage UK visa service cards and hover descriptions',
      }
    },
  },
})
