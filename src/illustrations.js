// Ilustraciones SVG originales: funcionan sin servicios de imagen externos.
export function illustration(kind) {
  const shapes = {
    room: '<rect x="65" y="65" width="170" height="70" rx="28" fill="#d5a44f"/><path d="M85 45h30m25 0h30m25 0h30M85 155h30m25 0h30m25 0h30"/>',
    auditorium: '<rect x="70" y="25" width="160" height="45" rx="4" fill="#d5a44f"/><path d="M60 105h25m25 0h25m25 0h25m25 0h25M50 145h25m25 0h25m25 0h25m25 0h25m25 0h25"/>',
    presentation: '<rect x="70" y="25" width="160" height="100" rx="4" fill="white"/><path d="M100 95l35-25 25 15 35-35M150 125v40m-30 0h60"/>',
    projector: '<rect x="70" y="60" width="160" height="80" rx="14" fill="white"/><circle cx="185" cy="100" r="23" fill="#d5a44f"/><path d="M90 85h35m-35 25h35"/>',
    speaker: '<rect x="105" y="25" width="90" height="145" rx="12" fill="white"/><circle cx="150" cy="65" r="15" fill="#d5a44f"/><circle cx="150" cy="125" r="28"/>',
    microphone: '<rect x="130" y="25" width="40" height="85" rx="20" fill="#d5a44f"/><path d="M115 80v15a35 35 0 0070 0V80m-35 50v35m-25 0h50"/>',
    whiteboard: '<rect x="65" y="30" width="170" height="115" rx="5" fill="white"/><path d="M95 65h110m-110 30h70m-80 50-15 25m130-25 15 25"/>',
    signage: '<path d="M150 20v155"/><path d="M90 40h100l25 22-25 22H90z" fill="#d5a44f"/><path d="M210 105H110l-25 22 25 22h100z" fill="white"/>',
  };
  return 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 195"><rect width="300" height="195" fill="#edf1f4"/><circle cx="150" cy="98" r="88" fill="#e3e9ee"/><g stroke="#243c56" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none">${shapes[kind] || shapes.room}</g></svg>`);
}
