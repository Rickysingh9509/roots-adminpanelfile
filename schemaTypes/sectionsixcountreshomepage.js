
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'sectionSixCountriesHomepage',
  title: 'Section Six - Countries Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'COUNTRIES WE OFFER',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Immigration and Study Abroad Support in the UK and India',
    }),

    defineField({
      name: 'description',
      title: 'Section Description',
      type: 'text',
      initialValue: 'Our consultants guide you through the visa routes, study options and documents you need, with our UK office in Kingston upon Hull and our India office in Gurdaspur, Punjab, coming soon.',
    }),

    defineField({
      name: 'countries',
      title: 'Country Cards',
      type: 'array',

      initialValue: [
        {
          _key: 'uk',
          countryName: 'UK',
          link: '/uk-immigration-services',
          displayOrder: 1,
        },
        {
          _key: 'india',
          countryName: 'India',
          link: '/india-office',
          displayOrder: 2,
        },
      ],

      of: [
        defineField({
          name: 'country',
          title: 'Country',
          type: 'object',

          fields: [

            defineField({
              name: 'countryName',
              title: 'Country Name',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'flagImage',
              title: 'Country Flag Image',
              type: 'image',
              options: {
                hotspot: true,
              },
            }),

            defineField({
              name: 'backgroundImage',
              title: 'Country Background Image',
              type: 'image',
              options: {
                hotspot: true,
              },
            }),

            defineField({
              name: 'link',
              title: 'Country Page URL',
              type: 'string',
              description: 'Example: /uk-immigration-services',
            }),

            defineField({
              name: 'displayOrder',
              title: 'Display Order',
              type: 'number',
            }),

            defineField({
              name: 'isActive',
              title: 'Show This Country',
              type: 'boolean',
              initialValue: true,
            }),

          ],

          preview: {
            select: {
              title: 'countryName',
              media: 'backgroundImage',
            },
            prepare({title, media}) {
              return {
                title: title || 'Untitled Country',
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
      initialValue: 'Contact Us',
    }),

    defineField({
      name: 'bottomButtonLink',
      title: 'Bottom Button URL',
      type: 'string',
      initialValue: '/contact-us',
    }),

    defineField({
      name: 'isActive',
      title: 'Show Countries Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Six - Countries Homepage',
        subtitle: 'Manage UK and India country cards',
      }
    },
  },
})
