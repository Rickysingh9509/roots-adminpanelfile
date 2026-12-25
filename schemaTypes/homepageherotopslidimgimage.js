
import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homepageherotopslidimgimage',
  title: 'Homepage Hero Top Sliding Images',
  type: 'document',

  fields: [

    // SECTION VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show Hero Carousel',
      type: 'boolean',
      initialValue: true,
    }),

    // CAROUSEL SLIDES
    defineField({
      name: 'slides',
      title: 'Hero Carousel Slides',
      description: 'Add, edit, remove or reorder homepage hero slides.',
      type: 'array',
      of: [
        defineField({
          name: 'slide',
          title: 'Carousel Slide',
          type: 'object',

          fields: [

            // SLIDE SUBTITLE
            defineField({
              name: 'subtitle',
              title: 'Slide Subtitle',
              type: 'string',
              initialValue: 'Your Dream. Our Support.',
            }),

            // MAIN HEADING
            defineField({
              name: 'heading',
              title: 'Main Heading',
              type: 'string',
              initialValue: 'Your UK Immigration Journey Starts Here!',
            }),

            // SLIDE DESCRIPTION
            defineField({
              name: 'description',
              title: 'Slide Description',
              type: 'text',
              initialValue:
                'Roots Immigration and Education Services gives you clear, honest guidance on UK visas, from first consultation to final application.',
            }),

            // SLIDE BACKGROUND IMAGE
            defineField({
              name: 'image',
              title: 'Slide Background Image',
              type: 'image',
              options: {
                hotspot: true,
              },
            }),

            // IMAGE ALT TEXT
            defineField({
              name: 'imageAlt',
              title: 'Image Alt Text (SEO)',
              type: 'string',
              initialValue:
                'Roots Immigration and Education Services - UK visa and passport assistance',
            }),

            // BUTTON TEXT
            defineField({
              name: 'buttonText',
              title: 'Button Text',
              type: 'string',
              initialValue: 'Book a Consultation',
            }),

            // BUTTON LINK
            defineField({
              name: 'buttonLink',
              title: 'Button Link',
              type: 'string',
              initialValue: 'contact.html',
              description:
                'Enter a page URL, for example: contact.html or /contact',
            }),

            // SLIDE VISIBILITY
            defineField({
              name: 'isActive',
              title: 'Show This Slide',
              type: 'boolean',
              initialValue: true,
            }),

          ],

          preview: {
            select: {
              title: 'heading',
              subtitle: 'subtitle',
              media: 'image',
            },
            prepare({ title, subtitle, media }) {
              return {
                title: title || 'Carousel Slide',
                subtitle: subtitle || 'Hero Slide',
                media,
              }
            },
          },
        }),
      ],

      // DEFAULT SLIDE CONTENT
      initialValue: [
        {
          _key: 'slide-1',
          subtitle: 'Your Dream. Our Support.',
          heading: 'Your UK Immigration Journey Starts Here!',
          description:
            'Roots Immigration and Education Services gives you clear, honest guidance on UK visas, from first consultation to final application.',
          imageAlt:
            'Roots Immigration and Education Services - UK visa and immigration consultants',
          buttonText: 'Book a Consultation',
          buttonLink: 'contact.html',
          isActive: true,
        },

        {
          _key: 'slide-2',
          subtitle: 'Immigration & Education Services',
          heading: 'Best Visa & Study Abroad Support',
          description:
            'Student visas, work visas, family visas and IELTS, TOEFL and PTE coaching, with expert help at every step.',
          imageAlt:
            'Study abroad and student visa support from Roots Immigration and Education Services',
          buttonText: 'Our Services',
          buttonLink: 'service.html',
          isActive: true,
        },
      ],
    }),

  ],

  // DOCUMENT PREVIEW
  preview: {
    select: {
      title: 'slides.0.heading',
      media: 'slides.0.image',
    },
    prepare({ title, media }) {
      return {
        title: title || 'Homepage Hero Top Sliding Images',
        subtitle: 'Manage Homepage Hero Carousel',
        media,
      }
    },
  },
})
