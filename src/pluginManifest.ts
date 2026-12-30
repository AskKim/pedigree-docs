/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Pedigree Documentation & Species Guides Pack package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-docs`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-docs',
  version: '0.1.0-alpha.1',
  moduleId: 'documentation',
  kind: 'panel',
  title: 'Pedigree Documentation & Species Guides Pack',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([]),
  sourceFileCount: 2,
  sourceFiles: Object.freeze([
    'src/docs/guidesCatalog.ts',
    'src/docs/keeperHelpDocs.ts',
  ]),
});
