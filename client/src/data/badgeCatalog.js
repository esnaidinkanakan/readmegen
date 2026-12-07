/** Header badges the user can toggle. `needsRepo` badges need a GitHub repository. */
export const BADGE_OPTIONS = [
  { id: 'license', label: 'License', needsRepo: false },
  { id: 'version', label: 'Version', needsRepo: false },
  { id: 'prs', label: 'PRs welcome', needsRepo: false },
  { id: 'stars', label: 'GitHub stars', needsRepo: true },
  { id: 'forks', label: 'Forks', needsRepo: true },
  { id: 'issues', label: 'Open issues', needsRepo: true },
  { id: 'lastCommit', label: 'Last commit', needsRepo: true },
  { id: 'contributors', label: 'Contributors', needsRepo: true },
  { id: 'repoSize', label: 'Repo size', needsRepo: true },
];

export const BADGE_STYLES = [
  { value: 'flat', label: 'Flat' },
  { value: 'flat-square', label: 'Flat square' },
  { value: 'for-the-badge', label: 'For the badge' },
  { value: 'plastic', label: 'Plastic' },
];
