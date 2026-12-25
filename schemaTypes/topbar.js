
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'topbar',
  title: 'Topbar Settings',
  type: 'document',

  fields: [
    // EMAIL
    defineField({
      name: 'email',
      title: 'Email Address',
      type: 'string',
      initialValue: 'Example@gmail.com',
    }),

    // PHONE
    defineField({
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      initialValue: '+01234567890',
    }),

    // SOCIAL MEDIA LINKS
    defineField({
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        defineField({
          name: 'socialLink',
          title: 'Social Link',
          type: 'object',
          fields: [
            defineField({
              name: 'platform',
              title: 'Platform',
              type: 'string',
              options: {
                list: [
                  { title: 'Twitter / X', value: 'twitter' },
                  { title: 'Facebook', value: 'facebook' },
                  { title: 'LinkedIn', value: 'linkedin' },
                  { title: 'Instagram', value: 'instagram' },
                  { title: 'YouTube', value: 'youtube' },
                ],
              },
            }),
            defineField({
              name: 'url',
              title: 'Social Media URL',
              type: 'url',
            }),
            defineField({
              name: 'isActive',
              title: 'Show This Link',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: 'platform',
              subtitle: 'url',
            },
            prepare({ title, subtitle }) {
              return {
                title: title || 'Social Link',
                subtitle,
              }
            },
          },
        }),
      ],
    }),

    // RIGHT SIDE NAVIGATION LINKS
    defineField({
      name: 'navigationLinks',
      title: 'Right Navigation Links',
      type: 'array',
      of: [
        defineField({
          name: 'navigationLink',
          title: 'Navigation Link',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Link Title',
              type: 'string',
            }),
            defineField({
              name: 'url',
              title: 'Link URL',
              type: 'string',
            }),
            defineField({
              name: 'isActive',
              title: 'Show This Link',
              type: 'boolean',
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'url',
            },
          },
        }),
      ],
    }),

    // VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show Topbar',
      type: 'boolean',
      initialValue: true,
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Topbar Settings',
        subtitle: 'Email, Phone, Social Media & Navigation',
      }
    },
  },
})
