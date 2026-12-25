
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'homepageCtaSectionEight',
  title: 'Section Eight - CTA Banner Homepage',
  type: 'document',

  fields: [

    defineField({
      name: 'subtitle',
      title: 'CTA Subtitle',
      type: 'string',
      initialValue: 'Your Dream. Our Support.',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Ready to Start Your UK Immigration or Study Journey?',
    }),

    defineField({
      name: 'description',
      title: 'CTA Description',
      type: 'text',
      initialValue: 'Talk to a Roots consultant today. We will listen to your goals, explain your options clearly and guide you through every step.',
    }),

    defineField({
      name: 'consultationButton',
      title: 'Consultation Button',
      type: 'object',

      initialValue: {
        text: 'Book a Consultation',
        icon: 'fas fa-calendar-check',
        link: '/contact-us',
      },

      fields: [

        defineField({
          name: 'text',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Book a Consultation',
        }),

        defineField({
          name: 'icon',
          title: 'Font Awesome Icon Class',
          type: 'string',
          initialValue: 'fas fa-calendar-check',
        }),

        defineField({
          name: 'link',
          title: 'Button URL',
          type: 'string',
          initialValue: '/contact-us',
        }),

      ],
    }),

    defineField({
      name: 'callButton',
      title: 'Phone Call Button',
      type: 'object',

      initialValue: {
        text: 'Call +44 0000 000000',
        icon: 'fas fa-phone',
        phoneNumber: '+440000000000',
      },

      fields: [

        defineField({
          name: 'text',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Call +44 0000 000000',
        }),

        defineField({
          name: 'icon',
          title: 'Font Awesome Icon Class',
          type: 'string',
          initialValue: 'fas fa-phone',
        }),

        defineField({
          name: 'phoneNumber',
          title: 'Phone Number',
          type: 'string',
          initialValue: '+440000000000',
          description: 'Include country code. Example: +441234567890',
        }),

      ],
    }),

    defineField({
      name: 'isActive',
      title: 'Show CTA Banner Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Section Eight - CTA Banner Homepage',
        subtitle: 'Manage homepage CTA banner, consultation and call buttons',
      }
    },
  },
})
