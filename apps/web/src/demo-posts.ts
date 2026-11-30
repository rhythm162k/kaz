import type { BlogPost } from './api';

export const demoPosts: BlogPost[] = [
  {
    slug: 'planning-a-custom-software-project',
    title: 'What to decide before a custom software project starts',
    summary: 'Start with the problem, who experiences it, and what a better workflow would look like.',
    paragraphs: [
      'Before choosing a stack or estimating features, ask the people who will use the software to walk through their current workflow. Where does work get handed off? Which steps require manual checks or duplicate entry?',
      'Pick one workflow that matters and write down how you will measure improvement. That gives the team a clear starting point and a way to check whether the first release helps.',
    ],
  },
  {
    slug: 'designing-for-field-teams',
    title: 'Designing software for teams in the field',
    summary: 'Plan around unreliable connectivity, shared devices, and the time people actually have to enter data.',
    paragraphs: [
      'Field teams often work with intermittent connectivity. A form that assumes a constant connection can fail at the moment someone needs it most.',
      'Decide what people must be able to capture offline, show which records have synced, and give users a clear way to retry. Test the flow under the same conditions that field teams face.',
    ],
  },
  {
    slug: 'making-legacy-integrations-work',
    title: 'Connecting to the systems your business already uses',
    summary: 'Map ownership, identifiers, and failure handling before connecting existing tools.',
    paragraphs: [
      'Start by identifying which system owns each record. If two systems can edit the same data, decide how conflicts will be resolved before building the connection.',
      'Build a small integration around one real workflow. Test retries and partial failures early so that temporary outages cannot quietly duplicate orders or lose updates.',
    ],
  },
];
