
import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'about',
  title: 'About Page',
  type: 'document',

  fields: [

    // SECTION SUBTITLE
    defineField({
      name: 'subtitle',
      title: 'Section Subtitle',
      type: 'string',
      initialValue: 'ABOUT ROOTS IMMIGRATION',
    }),

    // MAIN HEADING
    defineField({
      name: 'heading',
      title: 'Main Heading',
      type: 'string',
      initialValue: 'Your Dream. Our Support.',
    }),

    // ABOUT IMAGE
    defineField({
      name: 'image',
      title: 'About Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),

    defineField({
      name: 'imageAlt',
      title: 'Image Alt Text (SEO)',
      type: 'string',
      initialValue: 'Roots Immigration visa and passport assistance',
    }),

    // INTRODUCTION
    defineField({
      name: 'description',
      title: 'Introduction',
      type: 'text',
      initialValue: 'Roots Immigration and Education Services is a consultancy that helps students, skilled workers and families move to the UK and plan their studies abroad with confidence. Moving to another country is a big step, and the rules can feel confusing. We make that journey clear, organised and stress-free.',
    }),

    // CONTENT PARAGRAPHS
    defineField({
      name: 'contentSections',
      title: 'About Content Sections',
      description: 'Add, edit or remove paragraphs such as Immigration, Education and How we work.',
      type: 'array',
      of: [
        defineField({
          name: 'contentSection',
          title: 'Content Section',
          type: 'object',
          fields: [

            defineField({
              name: 'title',
              title: 'Section Title',
              type: 'string',
              description: 'Example: Immigration, Education, How we work',
            }),

            defineField({
              name: 'description',
              title: 'Section Description',
              type: 'text',
            }),

          ],
          preview: {
            select: {
              title: 'title',
              subtitle: 'description',
            },
          },
        }),
      ],

      initialValue: [
        {
          _key: 'immigration',
          title: 'Immigration.',
          description: 'We guide clients through UK visa routes including Student, Skilled Worker, Family, Visitor and Graduate visas, as well as extensions and settlement. We explain which route may suit you, what evidence is needed, and then help you prepare, check and submit a complete application.',
        },
        {
          _key: 'education',
          title: 'Education.',
          description: 'We help students choose the right country, university and course for their goals and budget, and support them with admissions, scholarship information and offer letters. We also provide IELTS, TOEFL, PTE and OET coaching so you are ready for the English tests that study and visa applications require.',
        },
        {
          _key: 'how-we-work',
          title: 'How we work.',
          description: 'Every client starts with a one-to-one consultation. We listen to your goals, tell you honestly what is realistic, and stay with you through every stage, from choosing a course to your arrival and settling in.',
        },
      ],
    }),

    // CLOSING PARAGRAPH
    defineField({
      name: 'closingDescription',
      title: 'Closing Description',
      type: 'text',
      initialValue: 'Our name says who we are. Roots stands for the strong foundation every successful move needs: accurate information, careful preparation and a team that supports you until the end.',
    }),

    // FINAL TAGLINE
    defineField({
      name: 'tagline',
      title: 'Closing Tagline',
      type: 'string',
      initialValue: 'Your Dream. Our Support.',
    }),

    // SECTION VISIBILITY
    defineField({
      name: 'isActive',
      title: 'Show About Section',
      type: 'boolean',
      initialValue: true,
    }),

  ],

  preview: {
    select: {
      title: 'heading',
      media: 'image',
      subtitle: 'subtitle',
    },
    prepare({title, media, subtitle}) {
      return {
        title: title || 'About Section',
        subtitle: subtitle || 'Manage About Section',
        media,
      }
    },
  },
})
