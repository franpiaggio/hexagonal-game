const paths = {
  dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><g fill="currentColor" stroke="none"><circle cx="7.5" cy="7.5" r="1.55"/><circle cx="7.5" cy="16.5" r="1.55"/><circle cx="12" cy="12" r="1.55"/><circle cx="16.5" cy="7.5" r="1.55"/><circle cx="16.5" cy="16.5" r="1.55"/></g>',
  undo: '<path d="M9 4 3 10l6 6M4 10h10a6 6 0 1 1 0 12h-2"/>',
  turn: '<path d="M20.5 9A9 9 0 1 0 20 16M21 3v6h-6"/><path d="m12 8 3.5 2v4L12 16l-3.5-2v-4z" stroke-width="1.55"/>',
  orbit:
    '<path d="M8 11V6l4-2 4 2v5l-4 2-4-2Zm0-5 4 2 4-2m-4 2v5M5 10c-1.8.7-3 2-3 3.5 0 2.5 4 4.5 10 4.5s10-2 10-4.5c0-1.5-1.2-2.7-3-3.5M9 15l3 3-3 3"/>',
  fit: '<path d="M9 4H5Q4 4 4 5v4m11-5h4q1 0 1 1v4M4 15v4q0 1 1 1h4m6 0h4q1 0 1-1v-4"/><circle cx="12" cy="12" r="3"/>',
  check: '<path d="m4 12 5.5 5.5L20 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  menu: '<path d="M5 6h14M5 12h14M5 18h14"/>',
  audio: '<path d="M3 9h4l5-4v14l-5-4H3zM16 8.75c1.8 1.7 1.8 4.8 0 6.5M18.7 5.6c3.8 3.8 3.8 9 0 12.8"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3zM16 10l5 5m-5 0 5-5"/>',
  tiles:
    '<g stroke="#ffecbf" stroke-width="1.6"><path d="m2 15 10 5 10-5M2 11.7l10 5 10-5" fill="none"/><path d="M2 8 12 3l10 5-10 5Z" fill="#ffecbf"/></g>',
  star: '<path d="m12 2.5 3.2 6.1 6.7.9-4.87 4.74 1.16 6.76-6.19-3.2-6.19 3.2 1.16-6.76L2.1 9.5l6.7-.9Z" fill="#ffce61" stroke="#ffe2a0" stroke-width="1.2"/>',
  help: '<circle cx="12" cy="12" r="9.25"/><path d="M9.2 9a2.8 2.8 0 1 1 4.1 2.5c-1 .6-1.3.9-1.3 1.9M12 16.7v.1"/>',
  bosque:
    '<g stroke="none"><path fill="#83b772" d="M15 2 8 13h3l-3 5h14l-3.5-5H21Z"/><path fill="#efa954" d="M7 6 2 14h2l-3 5h12l-3-5h2Z"/><path d="M10 3 4.5 12h2.4L3 18h14l-3.6-6H16Z" fill="#a4d583"/><path fill="#568d54" d="m10 3 6 9h-2.6l3.6 6h-7Z"/><path fill="#f2c480" d="M9 17h2v4H9zm7 0h2v3h-2Z"/></g>',
  agua: '<g stroke="none"><path d="M12 1c-1 4-8 9-8 14a8 8 0 0 0 16 0c0-5-7-10-8-14Z" fill="#70d4ed"/><path d="M12 1c3 7 6 18-5 19a8 8 0 0 0 13-5c0-5-7-10-8-14Z" fill="#409aca"/></g><path d="M8 15c0-1.3.3-2 1-3" stroke="#defaff"/>',
  pueblo:
    '<g stroke="none"><path d="M16 5h3v6h-3z" fill="#ffe4b9"/><path d="m4 11 8-8 8 8v9H4Z" fill="#fff0c9"/><path d="m12 5 8 6v9h-8Z" fill="#e6ae7a"/><path d="M9 13h4v7H9Zm6 0h3v3h-3Z" fill="#784337"/><path d="M1 11 11.8 1l11 10-2.5 2L12 6l-8.5 7Z" fill="#f27c4a"/></g>',
}
export type Icon = keyof typeof paths
export const icon = (name: Icon) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
