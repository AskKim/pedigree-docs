/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Placeholder catalog for everyday workflow and species guides.
 * PART 2 — FOR AI / DEVELOPERS: Domain guide entries consumed by `@askkim/pwa-docs`.
 */

export interface GuideEntry {
  readonly id: string;
  readonly category: 'workflow' | 'species' | 'reference';
  readonly title: string;
  readonly summary: string;
  readonly status: 'planned' | 'draft' | 'published';
}

export const PEDIGREE_GUIDES_CATALOG: readonly GuideEntry[] = Object.freeze([]);
