import type { SnippetCategory } from './types';

export const defaultSnippets: SnippetCategory[] = [
  {
    id: 'links',
    title: 'Links',
    items: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        value: 'yourLinkedin'
      },
      {
        id: 'github',
        label: 'GitHub',
        value: 'yourGitHub'
      },
      {
        id: 'portfolio',
        label: 'Portfolio',
        value: 'yourPortfolio'
      }
    ]
  },
  {
    id: 'personal',
    title: 'Personal',
    items: [
      {
        id: 'email',
        label: 'Email',
        value: 'yourEmail'
      },
      {
        id: 'phone',
        label: 'Phone',
        value: 'yourPhone'
      }
    ]
  },
  {
    id: 'job-answers',
    title: 'Job Answers',
    items: [
      {
        id: 'work-authorization',
        label: 'Work Authorization',
        value: 'Authorized to work in the United States for any employer.'
      },
      {
        id: 'sponsorship-status',
        label: 'Sponsorship Status',
        value: 'Do not require sponsorship now or in the future.'
      }
    ]
  }
];

export const cloneDefaultSnippets = (): SnippetCategory[] =>
  defaultSnippets.map((category) => ({
    ...category,
    items: category.items.map((item) => ({ ...item }))
  }));

