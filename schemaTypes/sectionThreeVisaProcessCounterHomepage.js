
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'sectionThreeVisaProcessCounterHomepage',
  title: 'Section Three - Visa Counters Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'counters',
      title: 'Counter Cards',
      type: 'array',
      initialValue: [
        {
          _key: 'visaCategories',
          title: 'Visa Categories',
          value: 31,
          suffix: '+',
          icon: 'fas fa-passport',
          displayOrder: 1,
          animationDelay: '0.1s',
        },
        {
          _key: 'teamMembers',
          title: 'Team Members',
          value: 377,
          suffix: '+',
          icon: 'fas fa-users',
          displayOrder: 2,
          animationDelay: '0.3s',
        },
        {
          _key: 'visaProcess',
          title: 'Visa Process',
          value: 4.9,
          suffix: 'K',
          icon: 'fas fa-user-check',
          displayOrder: 3,
          animationDelay: '0.5s',
        },
        {
          _key: 'successRates',
          title: 'Success Rates',
          value: 98,
          suffix: '%',
          icon: 'fas fa-handshake',
          displayOrder: 4,
          animationDelay: '0.7s',
        },
      ],
      validation: (Rule) => Rule.max(4),
      of: [
        defineField({
          name: 'counter',
          title: 'Counter',
          type: 'object',

          fields: [

            defineField({
              name: 'title',
              title: 'Counter Title',
              type: 'string',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'value',
              title: 'Counter Number',
              type: 'number',
              validation: (Rule) => Rule.required(),
            }),

            defineField({
              name: 'suffix',
              title: 'Number Suffix',
              type: 'string',
              description: 'Examples: +, K, %',
            }),

            defineField({
              name: 'icon',
              title: 'Font Awesome Icon Class',
              type: 'string',
              initialValue: 'fas fa-passport',
              description: 'Example: fas fa-passport',
            }),

            defineField({
              name: 'displayOrder',
              title: 'Display Order',
              type: 'number',
            }),

            defineField({
              name: 'animationDelay',
              title: 'Animation Delay',
              type: 'string',
              initialValue: '0.1s',
            }),

          ],

          preview: {
            select: {
              title: 'title',
              subtitle: 'value',
            },
            prepare({title, subtitle}) {
              return {
                title: title || 'Untitled Counter',
                subtitle: `Value: ${subtitle ?? 0}`,
              }
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'isActive',
      title: 'Show Counter Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Three - Visa  Counters Homepage',
        subtitle: 'Manage homepage counter cards',
      }
    },
  },
})
