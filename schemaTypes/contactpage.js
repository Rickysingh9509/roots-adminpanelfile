
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',

  fields: [

    // SECTION HEADER
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'QUICK CONTACT',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Have Questions? Talk to Roots Immigration',
    }),

    defineField({
      name: 'description',
      title: 'Introduction Description',
      type: 'text',
      initialValue: 'Roots Immigration and Education Services supports clients with UK visas, immigration and study abroad plans, with our UK office in Kingston upon Hull and an India office in Gurdaspur, Punjab, coming soon. Call, email or visit us, and we will explain your options clearly.',
    }),

    // OFFICE LOCATIONS
    defineField({
      name: 'offices',
      title: 'Office Locations',
      type: 'array',
      of: [
        defineField({
          name: 'office',
          title: 'Office',
          type: 'object',
          fields: [
            defineField({
              name: 'officeName',
              title: 'Office Name',
              type: 'string',
            }),

            defineField({
              name: 'location',
              title: 'Office Location',
              type: 'string',
            }),

            defineField({
              name: 'status',
              title: 'Status Badge',
              type: 'string',
              description: 'Example: Coming Soon. Leave empty to hide.',
            }),

            defineField({
              name: 'icon',
              title: 'Office Icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Map Location', value: 'map' },
                  { title: 'Building', value: 'building' },
                ],
              },
              initialValue: 'map',
            }),

            defineField({
              name: 'isActive',
              title: 'Show Office',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: 'officeName',
              subtitle: 'location',
            },
          },
        }),
      ],
      initialValue: [
        {
          _key: 'uk-office',
          officeName: 'UK Office',
          location: 'Kingston upon Hull, United Kingdom.',
          icon: 'map',
          isActive: true,
        },
        {
          _key: 'india-office',
          officeName: 'India Office',
          location: 'Gurdaspur, Punjab, India.',
          status: 'Coming Soon',
          icon: 'building',
          isActive: true,
        },
      ],
    }),

    // QUICK CONTACT DETAILS
    defineField({
      name: 'quickContactTitle',
      title: 'Quick Contact Heading',
      type: 'string',
      initialValue: 'Quick Contact',
    }),

    defineField({
      name: 'ukPhone',
      title: 'UK Phone Number',
      type: 'string',
      initialValue: '+44 0000 000000',
    }),

    defineField({
      name: 'indiaPhone',
      title: 'India Phone Number',
      type: 'string',
      initialValue: '+91 00000 00000',
    }),

    defineField({
      name: 'email',
      title: 'Contact Email Address',
      type: 'string',
      initialValue: 'info@rootsimmigration.co.uk',
      validation: Rule => Rule.email(),
    }),

    // VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show Contact Page Section',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  preview: {
    select: {
      title: 'heading',
      subtitle: 'subtitle',
    },
    prepare({ title, subtitle }) {
      return {
        title: title || 'Contact Page',
        subtitle: subtitle || 'Contact Page Settings',
      }
    },
  },
})
