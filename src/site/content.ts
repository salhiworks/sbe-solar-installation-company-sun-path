// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any solar
// installer: no business name, no town, no figure, no scheme membership, no
// registration number (the demo's Noonmark-and-Reading words are in demo.ts).
// No default states a generation figure, a saving, a payback period, a grant
// or an efficiency or lifespan claim. Bounded on purpose: the owner changes
// content, never the layout. Field ids are permanent — rename a label, never
// an id. See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Solar installation', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Solar panels, batteries and charge points', maxLength: 60, help: 'For example your trade and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Solar, planned around *your* roof.', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in the accent colour.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Rooftop panels, batteries, charge points and checks on systems you already have — the roof surveyed first, the design and the paperwork explained in plain words.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: 'square', help: 'Square or landscape, at least 1400 px wide: your own work. It is shown in a circle. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Which way does your roof face?', maxLength: 40 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#sun-path', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'dial',
      label: 'Sun-path dial',
      description: 'The compass on the home page: the visitor picks which way their roof faces, sees when the sun reaches that side of the house, and starts the request form with the direction filled in. It describes the sun’s path only — never output or savings.',
      fields: [
        { id: 'dial.show', type: 'toggle', label: 'Show the sun-path dial', default: true },
        { id: 'dial.title', type: 'text', label: 'Title', default: 'Which way does your roof face?', maxLength: 60 },
        { id: 'dial.intro', type: 'longText', label: 'Introduction', default: 'In Britain the sun rises in the east, crosses the southern sky at midday and sets in the west — higher in summer, lower in winter. Pick the direction your roof slopes down towards to see which part of the day reaches it. A survey then measures the roof and its shading properly.', maxLength: 400 },
      ],
    },
    {
      id: 'safety',
      label: 'Safety notice',
      description: 'The notice on the home page, the request page and the contact page. A request form is not an emergency line: keep it honest. 999 and 105 are the numbers for Great Britain.',
      fields: [
        { id: 'safety.show', type: 'toggle', label: 'Show the safety notice', default: true },
        { id: 'safety.title', type: 'text', label: 'Title', default: 'Not an emergency line', maxLength: 50 },
        { id: 'safety.danger', type: 'longText', label: 'Danger', default: 'Something burning, sparking or smelling of burning? Keep away from the panels, the cables and the inverter, and call 999.', maxLength: 300 },
        { id: 'safety.supply', type: 'longText', label: 'Power lines and supply', default: 'Damaged power lines, a damaged meter or a power cut: call 105, the free number for your electricity network operator in Great Britain.', maxLength: 300, help: 'In Northern Ireland call NIE Networks on 03457 643 643; elsewhere, use your country’s number.' },
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'What we install', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of work, from a first system on a house roof to a check on one fitted years ago.', maxLength: 300 },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Roofs and systems', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Pitched roofs, flat roofs, batteries and charge points.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'From enquiry to switch-on: title', default: 'From first question to switch-on', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'From enquiry to switch-on: steps',
          itemLabel: 'Step',
          maxItems: 6,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us about the roof', body: 'Which way it faces, what it is made of, what shades it — as far as you know. A few minutes, and it commits you to nothing.' },
            { title: 'We survey', body: 'We look at the roof, its structure and shading, the electrics and where the equipment could go. Some answers need a visit; we say so.' },
            { title: 'You get a written design and quotation', body: 'The layout, the equipment, the permissions and notifications involved, and the price — to read in your own time.' },
            { title: 'You decide', body: 'Work is booked only when you accept the quotation. Until then nothing is agreed and nothing is owed.' },
            { title: 'Installation and handover', body: 'Scaffolding, fitting, connection and testing; then we show you how to read the inverter and the monitoring.' },
          ],
        },
        { id: 'paperwork.title', type: 'text', label: 'The paperwork: title', default: 'The paperwork, in plain words', maxLength: 60 },
        {
          id: 'paperwork.items',
          type: 'list',
          label: 'The paperwork: items',
          itemLabel: 'Item',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 400 },
          ],
          default: [
            { title: 'Planning', body: 'Panels on a house roof are often permitted development in England, within limits. Listed buildings need planning permission and listed building consent, and conservation areas, flats and some streets have extra rules. We check before we quote.' },
            { title: 'The grid connection', body: 'A system that connects to the grid involves your local distribution network operator. Smaller systems are notified after connection; larger ones, or ones with a battery that adds capacity, need the operator’s agreement first. We tell you which applies and handle it.' },
            { title: 'Electrical safety', body: 'The electrical work is notifiable under the Building Regulations. It is either certified by an installer registered with a competent person scheme or notified to building control — you receive the certificate.' },
            { title: 'Consent', body: 'Leaseholders and tenants need the freeholder’s or landlord’s written consent before anything goes on the roof. Ask early; it can take a while.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us about your roof.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation; the survey and the written quotation come before anything is decided.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Installers who start with the roof.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We design and install solar panels, batteries and charge points for homes, and look after systems already on the roof. We would rather tell you a roof doesn’t suit than sell you a system it can’t carry.', maxLength: 400 },
        { id: 'about.body', type: 'longText', label: 'Text', default: 'A good system starts with the roof under it: the structure, the covering, the direction it faces and what shades it through the year. We look at all of that before we design anything, and we show you the design before you decide.\n\nWe explain the permissions and notifications a job involves, keep the scaffolding up only as long as it is needed, and leave you with the paperwork and an inverter you know how to read.', maxLength: 2000 },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Survey before design', body: 'No layout and no price until someone has looked at the roof, the shading and the electrics.' },
            { title: 'No figures we can’t stand behind', body: 'We don’t promise outputs or savings from a website. What a system does depends on the roof, the weather and how you use electricity.' },
            { title: 'Paperwork explained', body: 'Planning, the network operator and the electrical certificate: you hear what applies in the quotation, not afterwards.' },
          ],
        },
        {
          id: 'about.registrations',
          type: 'longText',
          label: 'Registrations and memberships',
          default: '',
          maxLength: 600,
          help: 'Optional, and only what you really hold — for example your installer certification, your competent person scheme registration or a consumer code membership, with numbers. Leave it empty to hide it.',
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your town is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a survey and a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it. Never promise hours you don’t keep.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a survey and a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'How much will panels save me?', answer: 'We don’t put a figure on a website. What a system produces and what that is worth depends on your roof, its shading, the weather, the equipment and how you use electricity. The quotation sets out what we can say about your roof, and why.' },
            { question: 'My roof faces east or west. Is that a problem?', answer: 'Not necessarily — east and west roofs get the morning or the afternoon sun. North-facing roofs get the least direct sun. The survey looks at your roof and its shading before anyone recommends anything.' },
            { question: 'Do I need planning permission?', answer: 'Often not for a house roof in England, within limits — but listed buildings always need consent, and conservation areas, flats and some streets have extra rules. We check for your address before we quote.' },
            { question: 'Can I use the form if something looks dangerous?', answer: 'No — nobody watches it around the clock. If anything is burning, sparking or smells of burning, keep away and call 999. For damaged power lines or a power cut, call 105.' },
            { question: 'Can I send photos?', answer: 'The form does not take attachments. If photos would help, we ask in our reply, and you can email them.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the roof and the work, and any description. We use them only to reply to you, to arrange a survey and to prepare a quotation.\n\nThe form never asks for energy-account or meter numbers, bank details or access codes; please don’t include them. If a job later needs details for the network operator, we ask for them then and explain why.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Solar panels, batteries and charge points for homes.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Solar panels for homes, battery storage, EV charge points, flat-roof and garden arrays, and checks on existing systems. Request a survey and a written quotation online.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
