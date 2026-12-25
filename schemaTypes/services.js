import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * Services Page (service.html)
 * Every text, image, link and button on the page is editable here.
 * Order of items in each list = order shown on the website (drag to reorder in Studio).
 * Defaults (initialValue) are applied when a NEW document is created.
 */

const ICON_OPTIONS = [
  {title: 'Passport', value: 'fas fa-passport'},
  {title: 'Globe', value: 'fas fa-globe-europe'},
  {title: 'Graduation Cap', value: 'fas fa-graduation-cap'},
  {title: 'Building', value: 'fas fa-building'},
  {title: 'Users', value: 'fas fa-users'},
  {title: 'User Check', value: 'fas fa-user-check'},
  {title: 'Check Circle', value: 'fas fa-check-circle'},
  {title: 'Award', value: 'fas fa-award'},
  {title: 'Plane', value: 'fas fa-plane'},
  {title: 'Book', value: 'fas fa-book'},
  {title: 'Handshake', value: 'fas fa-handshake'},
  {title: 'Star', value: 'fas fa-star'},
]

// ---------------------------------------------------------------------
// DEFAULT CONTENT (same text as the website). Images cannot be preset:
// upload them in Studio.
// ---------------------------------------------------------------------
const DEFAULT_SERVICES = [
  {
    _key: 'svc-student',
    _type: 'service',
    serviceName: 'Student Visa',
    description:
      'University and course selection, CAS and application support, and financial and document checks for UK study.',
    alt: 'UK Student Visa guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
  {
    _key: 'svc-skilled',
    _type: 'service',
    serviceName: 'Skilled Worker Visa',
    description:
      'Eligibility checks and application support for people with a UK job offer from a licensed sponsor.',
    alt: 'UK Skilled Worker Visa guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
  {
    _key: 'svc-family',
    _type: 'service',
    serviceName: 'Family Visa',
    description:
      'Help for spouses, partners and children joining family in the UK, with clear guidance on the evidence needed.',
    alt: 'UK Family Visa guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
  {
    _key: 'svc-visitor',
    _type: 'service',
    serviceName: 'Visitor Visa',
    description: 'Application support for tourism, family visits and short business trips to the UK.',
    alt: 'UK Visitor Visa guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
  {
    _key: 'svc-graduate',
    _type: 'service',
    serviceName: 'Graduate Visa',
    description:
      'Support for international students who want to stay and work in the UK after finishing their degree.',
    alt: 'UK Graduate Visa guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
  {
    _key: 'svc-settlement',
    _type: 'service',
    serviceName: 'Extension & Settlement',
    description:
      'Visa extensions, switching routes and applications for indefinite leave to remain or settlement.',
    alt: 'UK settlement and visa extension guidance',
    link: 'contact.html',
    buttonText: 'Explore More',
  },
]

const DEFAULT_STATS = [
  {_key: 'stat-1', _type: 'statistic', title: 'Visa Categories', count: '31', showPlus: true, icon: 'fas fa-passport'},
  {_key: 'stat-2', _type: 'statistic', title: 'Team Members', count: '377', showPlus: true, icon: 'fas fa-users'},
  {_key: 'stat-3', _type: 'statistic', title: 'Visa Process', count: '4.9', showPlus: false, icon: 'fas fa-user-check'},
  {_key: 'stat-4', _type: 'statistic', title: 'Success Rates', count: '98', showPlus: false, icon: 'fas fa-handshake'},
]

const DEFAULT_COUNTRIES = [
  {
    _key: 'country-uk',
    _type: 'country',
    countryName: 'United Kingdom',
    alt: 'UK immigration and student visa services',
    flagUrl: 'https://flagcdn.com/w160/gb.png',
    link: 'contact.html',
  },
  {
    _key: 'country-india',
    _type: 'country',
    countryName: 'India',
    alt: 'India immigration and visa services',
    link: 'contact.html',
  },
]

const DEFAULT_COURSES = [
  {
    _key: 'course-ielts',
    _type: 'course',
    courseName: 'IELTS Coaching',
    shortName: 'IELTS',
    description: 'Listening, reading, writing and speaking practice with mock tests and personal feedback.',
    alt: 'IELTS coaching',
    link: 'contact.html',
    linkText: 'Read More',
  },
  {
    _key: 'course-toefl',
    _type: 'course',
    courseName: 'TOEFL Coaching',
    shortName: 'TOEFL',
    description: 'Test strategies and timed practice to build your academic English skills.',
    alt: 'TOEFL coaching',
    link: 'contact.html',
    linkText: 'Read More',
  },
  {
    _key: 'course-pte',
    _type: 'course',
    courseName: 'PTE Coaching',
    shortName: 'PTE',
    description: 'Computer-based practice and clear guidance on every PTE question type.',
    alt: 'PTE coaching',
    link: 'contact.html',
    linkText: 'Read More',
  },
  {
    _key: 'course-oet',
    _type: 'course',
    courseName: 'OET Coaching',
    shortName: 'OET',
    description: 'English training for nurses, doctors and other healthcare professionals.',
    alt: 'OET coaching',
    link: 'contact.html',
    linkText: 'Read More',
  },
]

export default defineType({
  name: 'servicesPage',
  title: 'Services Page',
  type: 'document',

  groups: [
    {name: 'visa', title: '1. UK Visa Services', default: true},
    {name: 'stats', title: '2. Statistics'},
    {name: 'countries', title: '3. Countries We Offer'},
    {name: 'training', title: '4. Training'},
    {name: 'settings', title: 'Settings'},
  ],

  fields: [
    // ------------------------------------------------------------------
    // Page header (big title in the blue banner)
    // ------------------------------------------------------------------
    defineField({
      name: 'pageTitle',
      title: 'Page Banner Title',
      type: 'string',
      group: 'settings',
      initialValue: 'Our Services',
    }),

    // ------------------------------------------------------------------
    // 1. UK VISA SERVICES
    // ------------------------------------------------------------------
    defineField({
      name: 'visaServicesSection',
      title: 'UK Visa Services',
      type: 'object',
      group: 'visa',
      options: {collapsible: true, collapsed: false},
      initialValue: {
        subtitle: 'UK Visa Services',
        heading: 'Expert Help With Every UK Visa Type',
        description:
          'Whether you want to study, work, join family or visit the UK, our consultants guide you through each step and check your documents before you apply.',
        services: DEFAULT_SERVICES,
      },
      fields: [
        defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
        defineField({
          name: 'services',
          title: 'Visa Services',
          type: 'array',
          of: [
            defineArrayMember({
              name: 'service',
              title: 'Service',
              type: 'object',
              fields: [
                defineField({
                  name: 'serviceName',
                  title: 'Service Name',
                  type: 'string',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'description',
                  title: 'Short Description (shown on hover)',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'image',
                  title: 'Service Image',
                  type: 'image',
                  options: {hotspot: true},
                }),
                defineField({name: 'alt', title: 'Image Alt Text (SEO)', type: 'string'}),
                defineField({
                  name: 'link',
                  title: 'Service Page Link',
                  type: 'string',
                  description: 'Example: contact.html or a full URL',
                  initialValue: 'contact.html',
                }),
                defineField({
                  name: 'buttonText',
                  title: 'Button Text',
                  type: 'string',
                  initialValue: 'Explore More',
                }),
              ],
              preview: {
                select: {title: 'serviceName', subtitle: 'description', media: 'image'},
              },
            }),
          ],
        }),
      ],
    }),

    // ------------------------------------------------------------------
    // 2. STATISTICS (counter facts)
    // ------------------------------------------------------------------
    defineField({
      name: 'statistics',
      title: 'Statistics',
      type: 'array',
      group: 'stats',
      initialValue: DEFAULT_STATS,
      of: [
        defineArrayMember({
          name: 'statistic',
          title: 'Statistic',
          type: 'object',
          fields: [
            defineField({
              name: 'title',
              title: 'Title',
              type: 'string',
              description: 'Example: Visa Categories, Team Members',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'count',
              title: 'Count',
              type: 'string',
              description: 'Number shown, example: 31',
            }),
            defineField({
              name: 'showPlus',
              title: 'Show "+" after the number',
              type: 'boolean',
              initialValue: false,
            }),
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {list: ICON_OPTIONS},
              description: 'Pick an icon, or type a Font Awesome class like "fas fa-star"',
            }),
          ],
          preview: {
            select: {title: 'title', subtitle: 'count'},
          },
        }),
      ],
    }),

    // ------------------------------------------------------------------
    // 3. COUNTRIES WE OFFER
    // ------------------------------------------------------------------
    defineField({
      name: 'countriesSection',
      title: 'Countries We Offer',
      type: 'object',
      group: 'countries',
      options: {collapsible: true, collapsed: false},
      initialValue: {
        subtitle: 'COUNTRIES WE OFFER',
        heading: 'Immigration and Study Abroad Support in the UK and India',
        description:
          'Our consultants guide you through the visa routes, study options and documents you need, with our UK office in Kingston upon Hull and our India office in Gurdaspur, Punjab, coming soon.',
        countries: DEFAULT_COUNTRIES,
        buttonText: 'Contact Us',
        buttonLink: 'contact.html',
      },
      fields: [
        defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
        defineField({
          name: 'countries',
          title: 'Countries',
          type: 'array',
          of: [
            defineArrayMember({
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
                  name: 'image',
                  title: 'Country Image',
                  type: 'image',
                  options: {hotspot: true},
                }),
                defineField({name: 'alt', title: 'Country Image Alt Text (SEO)', type: 'string'}),
                defineField({
                  name: 'flag',
                  title: 'Country Flag (upload)',
                  type: 'image',
                  options: {hotspot: true},
                }),
                defineField({
                  name: 'flagUrl',
                  title: 'Country Flag URL (optional)',
                  type: 'url',
                  description:
                    'Used only if no flag image is uploaded. Example: https://flagcdn.com/w160/gb.png',
                }),
                defineField({
                  name: 'link',
                  title: 'Country Page Link',
                  type: 'string',
                  initialValue: 'contact.html',
                }),
              ],
              preview: {
                select: {title: 'countryName', media: 'image'},
              },
            }),
          ],
        }),
        defineField({name: 'buttonText', title: 'Button Text', type: 'string'}),
        defineField({name: 'buttonLink', title: 'Button Link', type: 'string'}),
      ],
    }),

    // ------------------------------------------------------------------
    // 4. TRAINING
    // ------------------------------------------------------------------
    defineField({
      name: 'trainingSection',
      title: 'Check Our Training',
      type: 'object',
      group: 'training',
      options: {collapsible: true, collapsed: false},
      initialValue: {
        subtitle: 'CHECK OUR TRAINING',
        heading: 'English Test Coaching with Roots Immigration and Education Services',
        description:
          'Prepare for the English tests needed for UK study and visa applications. Our trainers help you build your skills, practise with mock tests and walk into the exam with confidence.',
        courses: DEFAULT_COURSES,
        buttonText: 'Book a Free Demo Class',
        buttonLink: 'contact.html',
      },
      fields: [
        defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
        defineField({name: 'heading', title: 'Heading', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
        defineField({
          name: 'courses',
          title: 'Training Courses',
          type: 'array',
          of: [
            defineArrayMember({
              name: 'course',
              title: 'Course',
              type: 'object',
              fields: [
                defineField({
                  name: 'courseName',
                  title: 'Course Name',
                  type: 'string',
                  description: 'Example: IELTS Coaching',
                  validation: (Rule) => Rule.required(),
                }),
                defineField({
                  name: 'shortName',
                  title: 'Short Name (image label)',
                  type: 'string',
                  description: 'Example: IELTS. Shown over the image above the word "Coaching".',
                }),
                defineField({
                  name: 'description',
                  title: 'Short Description',
                  type: 'text',
                  rows: 3,
                }),
                defineField({
                  name: 'image',
                  title: 'Course Image',
                  type: 'image',
                  options: {hotspot: true},
                }),
                defineField({name: 'alt', title: 'Image Alt Text (SEO)', type: 'string'}),
                defineField({
                  name: 'link',
                  title: 'Course Page Link',
                  type: 'string',
                  initialValue: 'contact.html',
                }),
                defineField({
                  name: 'linkText',
                  title: 'Link Text',
                  type: 'string',
                  initialValue: 'Read More',
                }),
              ],
              preview: {
                select: {title: 'courseName', subtitle: 'description', media: 'image'},
              },
            }),
          ],
        }),
        defineField({name: 'buttonText', title: 'Button Text', type: 'string'}),
        defineField({name: 'buttonLink', title: 'Button Link', type: 'string'}),
      ],
    }),

    // ------------------------------------------------------------------
    // Settings
    // ------------------------------------------------------------------
    defineField({
      name: 'isActive',
      title: 'Show Services Page Content',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
    }),
  ],

  preview: {
    prepare() {
      return {
        title: 'Services Page',
        subtitle: 'Visa services, statistics, countries and training',
      }
    },
  },
})