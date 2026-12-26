// One soft circle per object in the 3:2 illustration's coordinate system.
// Keep the surrounding picture, including the lamp and window, unchanged.
const halos = [
  ['music', 247, 684, 232, '#ffb272'],
  ['book',  692, 828, 239, '#ffcf80'],
  ['film', 1276, 610, 203, '#90d4ff'],
  ['cup',   656, 487, 159, '#ffba65'],
];
export const deskLight = `<svg class="desk-light" viewBox="0 0 1536 1024" aria-hidden="true" focusable="false">
  <defs>${halos.map(([key,,,,tint])=>`<radialGradient id="halo-${key}">
    <stop stop-color="#fff6db" stop-opacity=".48"/>
    <stop offset=".37" stop-color="${tint}" stop-opacity=".40"/>
    <stop offset=".73" stop-color="${tint}" stop-opacity=".13"/>
    <stop offset="1" stop-color="${tint}" stop-opacity="0"/>
  </radialGradient>`).join('')}</defs>
  ${halos.map(([key,x,y,r])=>`<circle class="illumination light-${key}" cx="${x}" cy="${y}" r="${r}" fill="url(#halo-${key})"/>`).join('')}
</svg>`;
