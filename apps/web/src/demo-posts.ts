import type { BlogPost } from './api';

export const demoPosts: BlogPost[] = [
  {
    slug: 'planning-a-custom-software-project',
    title: 'What to decide before a custom software project starts',
    summary: 'Start with the problem, who experiences it, and what a better workflow would look like.',
    category: 'Product planning',
    cover: { src: 'original/services-06.webp', alt: 'A person explaining a diagram on a whiteboard' },
    paragraphs: [
      'Before choosing a stack or estimating features, ask the people who will use the software to walk through their current workflow. Where does work get handed off? Which steps require manual checks or duplicate entry?',
      'Pick one workflow that matters and write down how you will measure improvement. That gives the team a clear starting point and a way to check whether the first release helps.',
    ],
    sections: [
      {
        title: 'Follow one request from start to finish',
        paragraphs: ['Imagine a service request that begins as an email, moves into a spreadsheet, and ends with a supervisor’s approval. Ask the people at each step to show you a recent request. You might discover that staff retype the same details twice or wait because nobody can see who owns the next step.'],
      },
      {
        title: 'Define a release your team can learn from',
        paragraphs: ['Choose the smallest version that takes a real request from submission to approval. Record how long the current process takes and how often requests come back for missing information. Review those same measures after the pilot and use what you learn to decide which workflow to tackle next.'],
      },
    ],
  },
  {
    slug: 'designing-for-field-teams',
    title: 'Designing software for teams in the field',
    summary: 'Plan around unreliable connectivity, shared devices, and the time people actually have to enter data.',
    category: 'Field operations',
    cover: { src: 'original/industries-02.webp', alt: 'A team working outdoors among rows of plants' },
    paragraphs: [
      'Field teams often work with intermittent connectivity. A form that assumes a constant connection can fail at the moment someone needs it most.',
      'Decide what people must be able to capture offline, show which records have synced, and give users a clear way to retry. Test the flow under the same conditions that field teams face.',
    ],
    sections: [
      {
        title: 'Show what is saved and what is synced',
        paragraphs: ['A worker should be able to leave a visit knowing the form is saved on their device. Give each record a visible status. If a form has synced but its photos are still uploading, show that difference so the worker knows what still needs attention.'],
      },
      {
        title: 'Test an entire shift on a real device',
        paragraphs: ['Try completing a visit with the connection off, then restore it halfway through an upload. Close and reopen the app, and sign in as a second user if devices are shared. Check that the first worker can resume their upload and the second worker can only see the records they have permission to access.'],
      },
    ],
  },
  {
    slug: 'making-legacy-integrations-work',
    title: 'Connecting to the systems your business already uses',
    summary: 'Map ownership, identifiers, and failure handling before connecting existing tools.',
    category: 'Software engineering',
    cover: { src: 'original/services-01.webp', alt: 'An aisle between rows of server racks' },
    paragraphs: [
      'Start by identifying which system owns each record. If two systems can edit the same data, decide how conflicts will be resolved before building the connection.',
      'Build a small integration around one real workflow. Test retries and partial failures early so that temporary outages cannot quietly duplicate orders or lose updates.',
    ],
    sections: [
      {
        title: 'Agree on which system owns each change',
        paragraphs: ['An order can start in a storefront while stock quantities live in a warehouse system. Document where a cancellation starts, which identifier follows the order through both systems, and how long it can take for each system to reflect the change. Give your support team an example they can look up in both places.'],
      },
      {
        title: 'Give operators a way to recover',
        paragraphs: ['Test what happens when an update reaches the destination but the sender times out before receiving confirmation. A retry should update the same record. Put failed updates where an operator can see what happened, fix a mapping if necessary, and retry just the affected record.'],
      },
    ],
  },
];
