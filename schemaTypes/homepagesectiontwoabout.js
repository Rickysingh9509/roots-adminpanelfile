
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homepagesectiontwoabout',
  title: 'Homepage Section Two - About',
  type: 'document',

  fields: [

    // SECTION VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show About Section',
      type: 'boolean',
      initialValue: true,
    }),

    // LEFT SIDE IMAGES
    defineField({
      name: 'images',
      title: 'About Section Images',
      description: 'Upload and manage the two About section images.',
      type: 'object',
      fields: [

        defineField({
          name: 'firstImage',
          title: 'First About Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        }),

        defineField({
          name: 'firstImageAlt',
          title: 'First Image Alt Text (SEO)',
          type: 'string',
          initialValue:
            'Roots Immigration and Education Services team',
        }),

        defineField({
          name: 'secondImage',
          title: 'Second About Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        }),

        defineField({
          name: 'secondImageAlt',
          title: 'Second Image Alt Text (SEO)',
          type: 'string',
          initialValue:
            'UK visa and study abroad guidance',
        }),

      ],
    }),

    // SECTION SUBTITLE
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'About Roots Immigration',
    }),

    // MAIN HEADING
    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue:
        'Trusted UK Immigration and Education Consultants.',
    }),

    // INTRODUCTION
    defineField({
      name: 'description',
      title: 'Introduction Description',
      type: 'text',
      initialValue:
        'Roots Immigration and Education Services helps students, workers and families with UK visas and study abroad plans. We explain every option clearly, check your documents carefully and support you from your first consultation to your final application. Your Dream. Our Support.',
    }),

    // FEATURE ITEMS
    defineField({
      name: 'features',
      title: 'About Feature Items',
      description: 'Add, edit or remove the feature items with icons and titles.',
      type: 'array',
      of: [
        defineField({
          name: 'feature',
          title: 'Feature',
          type: 'object',
          fields: [

            defineField({
              name: 'icon',
              title: 'Font Awesome Icon Class',
              type: 'string',
              initialValue: 'fas fa-map-marked-alt',
              description:
                'Example: fas fa-map-marked-alt or fas fa-passport',
            }),

            defineField({
              name: 'title',
              title: 'Feature Title',
              type: 'string',
            }),

          ],

          preview: {
            select: {
              title: 'title',
              subtitle: 'icon',
            },
            prepare({ title, subtitle }) {
              return {
                title: title || 'Feature Item',
                subtitle: subtitle || 'Feature Icon',
              }
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'feature-1',
          icon: 'fas fa-map-marked-alt',
          title: 'Expert Immigration Guidance',
        },
        {
          _key: 'feature-2',
          icon: 'fas fa-passport',
          title: 'Student, Work and Family Visas',
        },
      ],
    }),

    // EXPERIENCE STATISTICS
    defineField({
      name: 'experience',
      title: 'Experience Statistics',
      type: 'object',
      fields: [

        defineField({
          name: 'icon',
          title: 'Experience Icon Class',
          type: 'string',
          initialValue: 'fas fa-ticket-alt',
        }),

        defineField({
          name: 'number',
          title: 'Experience Number',
          type: 'string',
          initialValue: '10+',
        }),

        defineField({
          name: 'label',
          title: 'Experience Label',
          type: 'string',
          initialValue: 'Years of Experience',
        }),

      ],
    }),

    // CHECKLIST ITEMS
    defineField({
      name: 'checklist',
      title: 'About Checklist Items',
      description: 'Add, edit or remove the checklist points.',
      type: 'array',
      of: [
        defineField({
          name: 'item',
          title: 'Checklist Item',
          type: 'object',
          fields: [

            defineField({
              name: 'text',
              title: 'Checklist Text',
              type: 'string',
            }),

            defineField({
              name: 'isActive',
              title: 'Show This Item',
              type: 'boolean',
              initialValue: true,
            }),

          ],

          preview: {
            select: {
              title: 'text',
            },
            prepare({ title }) {
              return {
                title: title || 'Checklist Item',
              }
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'check-1',
          text: 'Honest and Genuine Assistance',
          isActive: true,
        },
        {
          _key: 'check-2',
          text: 'Fast and Reliable Support',
          isActive: true,
        },
        {
          _key: 'check-3',
          text: 'Accurate and Expert Advice',
          isActive: true,
        },
      ],
    }),

    // PHONE / CONTACT DETAILS
    defineField({
      name: 'contact',
      title: 'About Section Contact Details',
      type: 'object',
      fields: [

        defineField({
          name: 'icon',
          title: 'Phone Icon Class',
          type: 'string',
          initialValue: 'fa fa-phone-alt',
        }),

        defineField({
          name: 'questionText',
          title: 'Question Text',
          type: 'string',
          initialValue: 'Have any questions?',
        }),

        defineField({
          name: 'phoneNumber',
          title: 'Phone Number',
          type: 'string',
          initialValue: '+44 0000 000000',
          description: 'Example: +44 7123 456789',
        }),

        defineField({
          name: 'phoneLink',
          title: 'Phone Link',
          type: 'string',
          initialValue: '+440000000000',
          description:
            'Enter phone number with country code, without spaces.',
        }),

      ],
    }),

  ],

  // DOCUMENT PREVIEW
  preview: {
    select: {
      title: 'heading',
      media: 'images.firstImage',
      subtitle: 'subtitle',
    },
    prepare({ title, media, subtitle }) {
      return {
        title: title || 'Homepage Section Two - About',
        subtitle: subtitle || 'Manage Homepage About Section',
        media,
      }
    },
  },
})
