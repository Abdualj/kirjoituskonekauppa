import type { GlobalConfig } from 'payload'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Etusivu',
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'Hero-osio',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
          defaultValue: 'Tervetuloa Kirjoituskonekauppaan',
          label: 'Otsikko',
        },
        {
          name: 'subtitle',
          type: 'textarea',
          defaultValue:
            'Paikkaan, jossa perinteinen kirjoittaminen herää eloon! Olemme erikoistuneet kirjoituskoneiden huoltoon, myyntiin ja entisöintiin.',
          label: 'Alaotsikko',
        },
        {
          name: 'backgroundImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Taustakuva',
        },
      ],
    },
    {
      name: 'servicesPreview',
      type: 'group',
      label: 'Palveluiden esikatselu',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Palvelumme',
          label: 'Osion otsikko',
        },
        {
          name: 'description',
          type: 'textarea',
          defaultValue:
            'Kirjoituskonekauppa, Pärnänen & Pojat tarjoaa asiantuntevaa palvelua kaikenlaisiin kirjoituskoneisiin.',
          label: 'Kuvaus',
        },
      ],
    },
    {
      name: 'tradition',
      type: 'group',
      label: 'Perinteet ja laatu',
      fields: [
        {
          name: 'title',
          type: 'text',
          defaultValue: 'Perinteitä ja laatua jo vuodesta 1957',
          label: 'Otsikko',
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Kuvaus',
        },
      ],
    },
  ],
}
