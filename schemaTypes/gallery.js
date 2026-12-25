
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'gallery',
  title: 'Gallery',
  type: 'document',

  fields: [

    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'OUR GALLERY',
    }),

    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Moments From Roots Immigration',
    }),

    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),

    defineField({
      name: 'categories',
      title: 'Gallery Categories',
      type: 'array',
      of: [
        defineField({
          name: 'category',
          title: 'Category',
          type: 'string',
          options: {
            list: [
              {title: 'Our Office', value: 'office'},
              {title: 'Countries', value: 'countries'},
              {title: 'Services', value: 'services'},
              {title: 'Training', value: 'training'},
              {title: 'Clients', value: 'clients'},
            ],
          },
        }),
      ],
    }),

    defineField({
      name: 'images',
      title: 'Gallery Images',
      type: 'array',
      of: [
        defineField({
          name: 'galleryImage',
          title: 'Gallery Image',
          type: 'object',
          fields: [
            defineField({
              name: 'image',
              title: 'Image',
              type: 'image',
              options: {
                hotspot: true,
              },
            }),

            defineField({
              name: 'title',
              title: 'Image Title',
              type: 'string',
            }),

            defineField({
              name: 'category',
              title: 'Image Category',
              type: 'string',
              options: {
                list: [
                  {title: 'Our Office', value: 'office'},
                  {title: 'Countries', value: 'countries'},
                  {title: 'Services', value: 'services'},
                  {title: 'Training', value: 'training'},
                  {title: 'Clients', value: 'clients'},
                ],
              },
            }),

            defineField({
              name: 'alt',
              title: 'Alt Text (SEO)',
              type: 'string',
            }),

            defineField({
              name: 'displayOrder',
              title: 'Display Order',
              type: 'number',
            }),
          ],
          preview: {
            select: {
              title: 'title',
              media: 'image',
              subtitle: 'category',
            },
          },
        }),
      ],
    }),

    defineField({
      name: 'isActive',
      title: 'Show Gallery',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    prepare() {
      return {
        title: 'Gallery',
        subtitle: 'Manage gallery images and categories',
      }
    },
  },
})
