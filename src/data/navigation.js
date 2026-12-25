export const navigationLinks = [
  'About', 'Skills', 'Education', 'Experience', 'Projects', 'Achievements', 'Contact',
].map(label => ({
  id: label.toLowerCase(),
  label,
  href: '#' + label.toLowerCase(),
}))
