import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'updatedAt'],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Palvelun nimi',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      label: 'Kategoria',
      options: [
        {
          label: 'Huolto',
          value: 'huolto',
        },
        {
          label: 'Myynti',
          value: 'myynti',
        },
        {
          label: 'Entisöinti',
          value: 'entisointi',
        },
      ],
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      label: 'Lyhyt kuvaus',
      admin: {
        description: 'Näytetään palvelukorteissa',
      },
    },
    {
      name: 'description',
      type: 'richText',
      required: false,
      label: 'Yksityiskohtainen kuvaus',
    },
    {
      name: 'thumbnail',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Esikatselukuva',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
      label: 'Pääkuva',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Ominaisuudet',
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      label: 'URL-tunniste',
      admin: {
        description: 'Käytetään URL-osoitteessa',
      },
    },
  ],
}
