/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Placeholder catalog for everyday workflow and species guides.
 * These entries map to the drafted placeholder text in \`keeperHelpDocs.ts\`; they are
 * not final reusable guides and should be replaced when the real guides are written.
 * PART 2 — FOR AI / DEVELOPERS: Domain guide entries consumed by \`@askkim/pwa-docs\`.
 */

export interface GuideEntry {
  readonly id: string;
  readonly category: 'workflow' | 'species' | 'reference';
  readonly title: string;
  readonly summary: string;
  readonly status: 'planned' | 'draft' | 'published';
  readonly placeholder: true;
}

export const PEDIGREE_GUIDES_CATALOG: readonly GuideEntry[] = Object.freeze([
  Object.freeze({
    id: 'active-archived-retired',
    category: 'workflow',
    title: 'Active, Archived, and Retired',
    summary: 'Placeholder draft covering animal status states.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'backups-restore-and-snapshots',
    category: 'workflow',
    title: 'Backups, Restore and Backup Copies',
    summary: 'Placeholder draft covering backup and restore workflows.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'weights-and-weigh-ins',
    category: 'workflow',
    title: 'Weights and Weigh-ins',
    summary: 'Placeholder draft covering weight logging.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'breeding-and-kindling',
    category: 'species',
    title: 'Breeding and Kindling',
    summary: 'Placeholder draft covering breeding and kindling records.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'litters-and-kits',
    category: 'species',
    title: 'Litters and Kits',
    summary: 'Placeholder draft covering litter and kit tracking.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'tasks-and-master-task-list',
    category: 'workflow',
    title: 'Tasks and the Master Task List',
    summary: 'Placeholder draft covering task lists and overdue cleanup.',
    status: 'draft',
    placeholder: true,
  }),
  Object.freeze({
    id: 'care-journal-entries',
    category: 'workflow',
    title: 'Care Journal Entries',
    summary: 'Placeholder draft covering care journal notes and withdrawal warnings.',
    status: 'draft',
    placeholder: true,
  }),
]);
