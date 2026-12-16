import type { MarkdownInstance } from 'astro';

interface PolicyMetadata {
  slug: 'parents-and-guardians' | 'terms';
  title: string;
  heading?: string;
  description: string;
  status: 'pending' | 'approved';
  approvedOn: string | null;
  effectiveDate: string | null;
}

// Only the two missing documents live here; existing policy/support URLs stay intact.
const documents = import.meta.glob<MarkdownInstance<PolicyMetadata>>(
  '../content/policies/*.md', { eager: true },
);
export const policyPages = Object.values(documents).map(document => {
  const meta = document.frontmatter;
  if (!['parents-and-guardians', 'terms'].includes(meta.slug))
    throw new Error('Unknown policy route');
  const approved = meta.status === 'approved'
    && Boolean(meta.approvedOn?.match(/^\d{4}-\d{2}-\d{2}$/))
    && Boolean(meta.effectiveDate?.match(/^\d{4}-\d{2}-\d{2}$/))
    && !document.rawContent().includes('POLICY_PENDING');
  return { ...meta, approved, route: meta.slug + '/', Content: document.Content };
});
export const visiblePolicyPages = (includeReview: boolean) =>
  policyPages.filter(page => includeReview || page.approved);

export const existingHelpLinks = [
  ['support/', 'Support'],
  ['support/#purchases', 'Purchase help'],
  ['account-help/', 'Account help'],
  ['account-deletion/', 'Account deletion'],
  ['privacy/', 'Privacy'],
] as const;
