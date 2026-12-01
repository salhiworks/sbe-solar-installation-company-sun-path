// Noonmark's services and the questions the request form asks for each.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning.
//
// What a solar installer needs before a survey or a quotation (DESIGN.md,
// "The business"): the roof as the visitor understands it (which way it faces,
// what it is made of, what shades it), the property and whether the visitor
// may decide about it (owner, landlord, leaseholder), whether it is listed or
// in a conservation area (planning), a rough idea of electricity use only if
// they want to share it, interest in a battery or a charge point, and timing.
// Never: energy-account or meter numbers, bank details, access codes, or when
// the home is empty. Nothing here estimates output, savings or payback.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

/** The eight compass directions a roof can face — shared with the sun-path dial (?facing=). */
export const FACING_OPTIONS: Array<[string, string]> = [
  ['n', 'North'],
  ['ne', 'North-east'],
  ['e', 'East'],
  ['se', 'South-east'],
  ['s', 'South'],
  ['sw', 'South-west'],
  ['w', 'West'],
  ['nw', 'North-west'],
];

export const niche = defineServiceNiche({
  id: 'solar-installation',
  label: 'Solar Installation Company',
  contact: { mode: 'email_or_phone', preferred: ['email', 'phone', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  // Shown with the business's phone number when "a fault that looks dangerous" is answered yes.
  // Never a response-time promise: the form is not an emergency line. (300 characters at most.)
  urgentNotice:
    'This form is not an emergency line. If anything is burning, sparking or smells of burning, keep away and call 999. For damaged power lines or your electricity supply, call 105. Do not touch panels, cables or the inverter.',
  questions: {
    roof_facing: {
      kind: 'select',
      label: 'Which way does the roof you’re thinking of face?',
      help: 'Your best guess is fine — the side the roof slopes down towards. A phone compass helps. We check on the survey.',
      options: options(...FACING_OPTIONS, ['several', 'More than one roof slope'], ['unsure', 'Not sure']),
    },
    roof_type: {
      kind: 'select',
      label: 'What is the roof covered with?',
      required: true,
      options: options(
        ['tiles-concrete', 'Concrete tiles'],
        ['tiles-clay', 'Clay tiles'],
        ['slate', 'Slate'],
        ['flat', 'A flat roof (felt, rubber or similar)'],
        ['metal', 'Metal sheet'],
        ['other', 'Something else'],
        ['unsure', 'Not sure'],
      ),
    },
    shading: {
      kind: 'multiSelect',
      label: 'What could shade that roof during the day?',
      help: 'Shade changes what a system can do — we look at it properly on the survey.',
      options: options(
        ['trees', 'Trees'],
        ['chimney', 'A chimney, dormer or vent'],
        ['buildings', 'Neighbouring buildings'],
        ['none', 'Nothing that I know of'],
        ['unsure', 'Not sure'],
      ),
    },
    property_type: {
      kind: 'select',
      label: 'What kind of property?',
      required: true,
      options: options(
        ['detached', 'Detached house'],
        ['semi', 'Semi-detached house'],
        ['terraced', 'Terraced house'],
        ['bungalow', 'Bungalow'],
        ['flat', 'Flat or maisonette'],
        ['other', 'Something else (farm, business premises…)'],
      ),
    },
    ownership: {
      kind: 'select',
      label: 'Is the property yours to decide about?',
      required: true,
      help: 'Leaseholders and tenants usually need the freeholder’s or landlord’s written consent before anything goes on the roof.',
      options: options(['own', 'I own it (freehold)'], ['leasehold', 'I own it on a lease'], ['rent', 'I rent it'], ['for-someone', 'I’m asking for someone else']),
    },
    protected: {
      kind: 'select',
      label: 'Is the building listed, or in a conservation area?',
      help: 'Listed buildings need planning permission and listed building consent; conservation areas can add limits. If you don’t know, your council can tell you.',
      options: options(['listed', 'It is listed'], ['conservation', 'It is in a conservation area'], ['neither', 'Neither'], ['unsure', 'I don’t know']),
    },
    usage: {
      kind: 'select',
      label: 'Roughly how much electricity does the home use in a year?',
      help: 'Only if you’d like to share it — it’s printed on an annual bill. No account numbers, please.',
      options: options(
        ['under-2500', 'Under 2,500 kWh'],
        ['2500-4000', '2,500 to 4,000 kWh'],
        ['4000-6000', '4,000 to 6,000 kWh'],
        ['over-6000', 'Over 6,000 kWh'],
        ['unknown', 'I don’t know'],
      ),
    },
    battery_interest: {
      kind: 'select',
      label: 'Are you interested in a home battery too?',
      options: options(['yes', 'Yes'], ['maybe', 'Maybe — I’d like to talk it through'], ['no', 'No']),
    },
    ev_plans: {
      kind: 'select',
      label: 'Do you have, or plan to have, an electric car?',
      options: options(['have', 'I have one'], ['planning', 'Planning to'], ['no', 'No']),
    },
    existing_solar: {
      kind: 'select',
      label: 'Do you already have solar panels?',
      required: true,
      options: options(['yes', 'Yes'], ['no', 'No'], ['being-quoted', 'Not yet — I’m getting quotes for them']),
    },
    battery_space: {
      kind: 'multiSelect',
      label: 'Where could a battery go?',
      help: 'Batteries are usually wall- or floor-mounted indoors, in a garage, utility room or loft, or outside in a suitable enclosure. We confirm the place on the survey.',
      options: options(['garage', 'A garage'], ['utility', 'A utility room or cupboard'], ['loft', 'The loft'], ['outside', 'An outside wall'], ['unsure', 'Not sure']),
    },
    parking: {
      kind: 'select',
      label: 'Where would the car be charged?',
      required: true,
      options: options(['driveway', 'On my driveway'], ['garage', 'In a garage'], ['street', 'On the street — no off-street parking'], ['other', 'Somewhere else']),
    },
    charger_distance: {
      kind: 'select',
      label: 'Roughly how far is that from your fuse box (consumer unit)?',
      options: options(['near', 'Under 5 metres'], ['middle', '5 to 15 metres'], ['far', 'Further than 15 metres'], ['unsure', 'Not sure']),
    },
    roof_space: {
      kind: 'select',
      label: 'Which roof or space?',
      required: true,
      options: options(
        ['flat-house', 'A flat roof on the house or an extension'],
        ['garage', 'A garage roof'],
        ['outbuilding', 'A shed, workshop or garden room'],
        ['ground', 'Open ground in the garden or on land'],
        ['carport', 'A carport or canopy'],
      ),
    },
    cable_route: {
      kind: 'yesNo',
      label: 'Is the space more than about 20 metres from the house?',
      help: 'The cable back to the house is part of the job; distance and what it crosses (lawn, paving, a drive) matter.',
    },
    fault_danger: {
      kind: 'yesNo',
      label: 'Is anything burning, sparking, smoking or smelling of burning?',
      help: 'If it is, keep away and call 999 — this form is not an emergency line.',
      urgentWhen: 'yes',
    },
    fault_signs: {
      kind: 'multiSelect',
      label: 'What have you noticed?',
      required: true,
      options: options(
        ['inverter-light', 'A warning light or error code on the inverter'],
        ['inverter-off', 'The inverter display is blank'],
        ['monitoring', 'The monitoring app has stopped updating'],
        ['less', 'It seems to be producing less than it used to'],
        ['damage', 'A panel, cable or fixing looks damaged'],
        ['check', 'Nothing wrong — I’d like it checked'],
      ),
    },
    system_age: {
      kind: 'select',
      label: 'Roughly how old is the system?',
      options: options(['under-5', 'Under 5 years'], ['5-10', '5 to 10 years'], ['over-10', 'Over 10 years'], ['unknown', 'I don’t know']),
    },
    original_installer: {
      kind: 'yesNo',
      label: 'Do you have the paperwork from the original installation?',
      help: 'The handover pack or certificate helps us see what was fitted. Please don’t send it now — we ask if it helps.',
    },
    birds_signs: {
      kind: 'multiSelect',
      label: 'What is happening?',
      required: true,
      options: options(
        ['nesting', 'Birds nesting or roosting under the panels'],
        ['noise', 'Scratching or cooing noises'],
        ['mess', 'Mess on the panels, roof or gutters'],
        ['dirty', 'The panels look dirty'],
        ['prevent', 'Nothing yet — I want to prevent it'],
      ),
    },
    storeys: {
      kind: 'select',
      label: 'How many storeys up are the panels?',
      required: true,
      help: 'It decides how we reach the roof safely (a ladder system, a tower or scaffolding).',
      options: options(['one', 'One storey (a bungalow or extension)'], ['two', 'Two storeys'], ['three', 'Three or more']),
    },
    access: {
      kind: 'multiSelect',
      label: 'Anything that affects getting to the roof?',
      help: 'Scaffolding is usually needed for roof work; it helps to know what is around the house.',
      options: options(
        ['conservatory', 'A conservatory or glass roof below'],
        ['narrow', 'A narrow side passage'],
        ['shared', 'A shared driveway or wall'],
        ['parking', 'No space to park or unload'],
        ['none', 'Nothing that I know of'],
      ),
    },
    timing: {
      kind: 'select',
      label: 'When are you hoping to go ahead?',
      help: 'A preference to plan around — not a booking. Surveys come first.',
      options: options(['soon', 'In the next month or two'], ['this-year', 'Later this year'], ['researching', 'Just researching for now'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'solar-panels',
      name: 'Rooftop solar panels',
      summary: 'A solar panel system designed for your roof — surveyed, explained and installed.',
      description:
        'Every roof is different: which way it faces, how steep it is, what shades it and what it is made of. We survey it first, then design a system around what we find and explain the layout, the equipment and the paperwork before you decide.\n\nOn the day, scaffolding goes up, the mounting rails are fixed to the roof structure, the panels are fitted and wired to an inverter, and the system is connected through its own protection to your consumer unit. Connecting to the grid involves the local distribution network operator: depending on the system, it is notified after connection or agreed beforehand — we tell you which applies.\n\n- A survey of the roof, the shading and the electrics\n- A written design and quotation\n- Scaffolding, mounting, panels and inverter\n- Electrical connection and the notifications it needs\n- A handover: how to read your inverter and monitoring',
      priceNote: 'Quoted after a survey',
      questions: ['roof_facing', 'roof_type', 'shading', 'property_type', 'ownership', 'protected', 'usage', 'battery_interest', 'ev_plans', 'timing'],
    },
    {
      slug: 'battery-storage',
      name: 'Battery storage',
      summary: 'A home battery added to new solar panels or to a system you already have.',
      description:
        'A battery stores electricity to use later. Whether one suits you depends on the system you have (or are planning), the space for it and how your home uses electricity — we talk it through honestly, and say so when it doesn’t suit.\n\nBatteries are fitted on a wall or floor in a garage, utility room or similar space with the clearances the manufacturer requires, and connected to your system. Adding one can change how the system is registered with the network operator; we handle that.\n\n- Batteries for new and existing systems\n- Advice on where it can go\n- Installation and connection\n- Updating the network operator where needed',
      priceNote: 'Quoted after a survey',
      questions: ['existing_solar', 'battery_space', 'property_type', 'ownership', 'usage', 'timing'],
    },
    {
      slug: 'ev-charge-points',
      name: 'EV charge points',
      summary: 'A home charge point on the drive or in the garage, wired safely from your fuse box.',
      description:
        'A dedicated charge point needs its own circuit and protection from your consumer unit, and a check that your supply can take it. Some can work alongside solar panels; we explain what the options do and don’t do.\n\nCharge points are fitted where the car is parked off the street — a driveway or a garage. Charging across a public pavement is not something we can install.\n\n- A check of your supply and consumer unit\n- The charge point, its circuit and protection\n- Notifying the network operator where needed\n- A walk-through of the charger and its app',
      priceNote: 'Quoted after photos or a visit',
      questions: ['parking', 'charger_distance', 'existing_solar', 'property_type', 'ownership', 'timing'],
    },
    {
      slug: 'flat-roofs-outbuildings',
      name: 'Flat roofs, garages and garden arrays',
      summary: 'Panels on a flat roof, a garage, a workshop or open ground — where the house roof won’t do.',
      description:
        'When the main roof faces the wrong way, is too shaded or is listed, there may be another place: a flat roof on an extension, a garage, a garden building or a frame on open ground. Each brings its own questions — the structure, the fixings, the planning rules and the cable back to the house.\n\n- Flat-roof frames that suit the roof covering\n- Garages, workshops and garden rooms\n- Ground-mounted frames\n- The cable route back to the house',
      priceNote: 'Quoted after a survey',
      questions: ['roof_space', 'roof_facing', 'shading', 'cable_route', 'ownership', 'protected', 'timing'],
    },
    {
      slug: 'system-checks',
      name: 'Checks, faults and inverters',
      summary: 'An existing system checked, a fault traced or an old inverter replaced — whoever installed it.',
      description:
        'A blank inverter screen, an error code, monitoring that stopped updating, or simply a system nobody has looked at for years. We check the panels, the wiring, the inverter and the protection, tell you what we found, and quote for anything that needs doing.\n\n- Inspections and health checks\n- Fault finding\n- Inverter replacement\n- Monitoring reconnected',
      priceNote: 'Quoted once we know the job',
      questions: ['fault_danger', 'fault_signs', 'system_age', 'original_installer', 'storeys', 'timing'],
    },
    {
      slug: 'bird-protection',
      name: 'Bird protection and cleaning',
      summary: 'Mesh fitted round the panels to keep pigeons out, and panels cleaned.',
      description:
        'The gap under a panel array is a sheltered place for pigeons to nest. A mesh guard clipped around the edge closes it without drilling the panels. Cleaning is done with purified water and soft brushes from a safe position.\n\n- Mesh guards around the array\n- Clearing nesting material\n- Panel cleaning\n- A look at the fixings while we are up there',
      priceNote: 'Quoted from photos or a visit',
      questions: ['birds_signs', 'storeys', 'access', 'property_type', 'timing'],
    },
  ],
});

export default niche;
