import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Sivuston asetukset',
  fields: [
    {
      name: 'companyName',
      type: 'text',
      required: true,
      defaultValue: 'Kirjoituskonekauppa, Pärnänen & Pojat',
      label: 'Yrityksen nimi',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Perinteistä kirjoittamista vuodesta 1957',
      label: 'Iskulause',
    },
    {
      name: 'contact',
      type: 'group',
      label: 'Yhteystiedot',
      fields: [
        {
          name: 'address',
          type: 'text',
          defaultValue: 'Jääkärinkatu 9, 00150 Helsinki',
          label: 'Osoite',
        },
        {
          name: 'phone',
          type: 'text',
          defaultValue: '09 323431267',
          label: 'Puhelin',
        },
        {
          name: 'email',
          type: 'email',
          defaultValue: 'info@kirjoituskonekauppa.fi',
          label: 'Sähköposti',
        },
      ],
    },
    {
      name: 'socialMedia',
      type: 'group',
      label: 'Sosiaalinen media',
      fields: [
        {
          name: 'facebook',
          type: 'text',
          label: 'Facebook',
        },
        {
          name: 'instagram',
          type: 'text',
          label: 'Instagram',
        },
        {
          name: 'twitter',
          type: 'text',
          label: 'Twitter',
        },
      ],
    },
    {
      name: 'aboutUs',
      type: 'richText',
      label: 'Meistä',
      defaultValue: [
        {
          type: 'paragraph',
          children: [
            {
              text: 'Kirjoituskonekauppa, Pärnänen & Pojat sai alkunsa vuonna 1957, kun Arvo Pärnänen perusti pienen verstaan vanhojen kirjoituskoneiden huoltamiseen. Vuosien saatossa yritys kasvoi ja siirtyi seuraaville sukupolville, mutta rakkaus mekaanisiin kirjoituskoneisiin on pysynyt muuttumattomana.',
            },
          ],
        },
      ],
    },
  ],
}
