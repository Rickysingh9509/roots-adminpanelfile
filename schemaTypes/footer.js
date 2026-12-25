
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'footer',
  title: 'Footer',
  type: 'document',

  fields: [

    // CONTACT INFORMATION
    defineField({
      name: 'contactInfo',
      title: 'Contact Information',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Section Heading',
          type: 'string',
          initialValue: 'Contact Info',
        }),
        defineField({
          name: 'addresses',
          title: 'Office Addresses',
          type: 'array',
          of: [
            defineField({
              name: 'address',
              title: 'Address',
              type: 'object',
              fields: [
                defineField({
                  name: 'location',
                  title: 'Location',
                  type: 'text',
                }),
                defineField({
                  name: 'isComingSoon',
                  title: 'Coming Soon',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
            }),
          ],
        }),
        defineField({
          name: 'email',
          title: 'Email Address',
          type: 'string',
        }),
        defineField({
          name: 'phone',
          title: 'Phone Number',
          type: 'string',
        }),
        defineField({
          name: 'whatsapp',
          title: 'WhatsApp Number',
          type: 'string',
        }),
      ],
    }),

    // OPENING HOURS
    defineField({
      name: 'openingTime',
      title: 'Opening Time',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Section Heading',
          type: 'string',
          initialValue: 'Opening Time',
        }),
        defineField({
          name: 'schedule',
          title: 'Weekly Schedule',
          type: 'array',
          of: [
            defineField({
              name: 'daySchedule',
              title: 'Day Schedule',
              type: 'object',
              fields: [
                defineField({
                  name: 'day',
                  title: 'Day',
                  type: 'string',
                }),
                defineField({
                  name: 'time',
                  title: 'Opening Hours',
                  type: 'string',
                }),
                defineField({
                  name: 'isClosed',
                  title: 'Closed',
                  type: 'boolean',
                  initialValue: false,
                }),
              ],
            }),
          ],
        }),
      ],
    }),

    // SERVICES
    defineField({
      name: 'services',
      title: 'Our Services',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Section Heading',
          type: 'string',
          initialValue: 'Our Services',
        }),
        defineField({
          name: 'items',
          title: 'Service List',
          type: 'array',
          of: [
            defineField({
              name: 'service',
              title: 'Service',
              type: 'object',
              fields: [
                defineField({
                  name: 'name',
                  title: 'Service Name',
                  type: 'string',
                }),
                defineField({
                  name: 'link',
                  title: 'Service Page URL',
                  type: 'string',
                }),
              ],
            }),
          ],
        }),
      ],
    }),

    // NEWSLETTER
    defineField({
      name: 'newsletter',
      title: 'Newsletter',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Section Heading',
          type: 'string',
          initialValue: 'Newsletter',
        }),
        defineField({
          name: 'description',
          title: 'Description',
          type: 'text',
        }),
        defineField({
          name: 'placeholder',
          title: 'Input Placeholder',
          type: 'string',
          initialValue: 'Enter your email',
        }),
        defineField({
          name: 'buttonText',
          title: 'Button Text',
          type: 'string',
          initialValue: 'Sign Up',
        }),
      ],
    }),

    // SOCIAL MEDIA
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        defineField({
          name: 'social',
          title: 'Social Link',
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  {title: 'Facebook', value: 'facebook'},
                  {title: 'Twitter', value: 'twitter'},
                  {title: 'Instagram', value: 'instagram'},
                  {title: 'LinkedIn', value: 'linkedin'},
                ],
              },
            }),
            defineField({
              name: 'url',
              title: 'Profile URL',
              type: 'url',
            }),
          ],
        }),
      ],
    }),

    // FOOTER STATUS
    defineField({
      name: 'isActive',
      title: 'Show Footer',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Website Footer',
        subtitle: 'Manage contact, hours, services and social links',
      }
    },
  },
})
