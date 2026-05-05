import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'price', 'status', 'updatedAt'],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Tuotteen nimi',
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      label: 'Kategoria',
      options: [
        {
          label: 'Myynnissä',
          value: 'for-sale',
        },
        {
          label: 'Entisöity',
          value: 'restored',
        },
        {
          label: 'Keräilykappale',
          value: 'collectors-item',
        },
      ],
    },
    {
      name: 'manufacturer',
      type: 'text',
      label: 'Valmistaja',
    },
    {
      name: 'model',
      type: 'text',
      label: 'Malli',
    },
    {
      name: 'year',
      type: 'number',
      label: 'Vuosimalli',
    },
    {
      name: 'price',
      type: 'number',
      label: 'Hinta (€)',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      label: 'Tila',
      defaultValue: 'available',
      options: [
        {
          label: 'Saatavilla',
          value: 'available',
        },
        {
          label: 'Varattu',
          value: 'reserved',
        },
        {
          label: 'Myyty',
          value: 'sold',
        },
      ],
    },
    {
      name: 'shortDescription',
      type: 'textarea',
      required: true,
      label: 'Lyhyt kuvaus',
      admin: {
        description: 'Näytetään tuotekorteissa',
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
      name: 'images',
      type: 'array',
      label: 'Kuvat',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'condition',
      type: 'richText',
      label: 'Kunto',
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
