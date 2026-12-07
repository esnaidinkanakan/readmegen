export const LICENSES = [
  { id: 'MIT', name: 'MIT License' },
  { id: 'Apache-2.0', name: 'Apache License 2.0' },
  { id: 'GPL-3.0', name: 'GNU GPL v3' },
  { id: 'AGPL-3.0', name: 'GNU AGPL v3' },
  { id: 'LGPL-3.0', name: 'GNU LGPL v3' },
  { id: 'BSD-3-Clause', name: 'BSD 3-Clause License' },
  { id: 'BSD-2-Clause', name: 'BSD 2-Clause License' },
  { id: 'ISC', name: 'ISC License' },
  { id: 'MPL-2.0', name: 'Mozilla Public License 2.0' },
  { id: 'Unlicense', name: 'The Unlicense' },
  { id: 'Proprietary', name: 'Proprietary' },
];

export const findLicense = (id) => LICENSES.find((l) => l.id.toLowerCase() === String(id || '').toLowerCase());
