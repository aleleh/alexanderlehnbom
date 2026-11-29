import { RESUME_URL } from './profile';

// Every section of the page is a "channel" on the TV. The number keys
// flip between them, and the on-screen display shows which one you're on.
export const CHANNELS = [
  { ch: 1, id: 'top', label: 'Home' },
  { ch: 2, id: 'about', label: 'About', icon: 'person', color: 'orange' },
  { ch: 3, id: 'builds', label: 'Builds', icon: 'robot', color: 'ink' },
  { ch: 4, id: 'side-quest', label: 'Side quest', icon: 'joystick', color: 'blue' },
  { ch: 5, id: 'experience', label: 'Experience', icon: 'briefcase', color: 'brown' },
  { ch: 6, id: 'skills', label: 'Skills', icon: 'star', color: 'gold' },
  { ch: 7, id: 'projects', label: 'Projects', icon: 'cartridge', color: 'green' },
  { ch: 8, id: 'contact', label: 'Contact', icon: 'envelope', color: 'red' },
];

export const channelById = (id) => CHANNELS.find((c) => c.id === id);

// Menu tiles: the channels with an icon, plus the résumé.
export const MENU = [
  ...CHANNELS.filter((c) => c.icon && c.id !== 'contact'),
  ...(RESUME_URL ? [{ id: 'resume', label: 'Résumé', icon: 'document', color: 'red', href: RESUME_URL }] : []),
  { ...channelById('contact'), color: 'green' },
];

export const pad = (n) => String(n).padStart(2, '0');
