// Small pins over the famous places of a city. A click opens the place on Google Maps in a new tab; nothing is asked from Google before that.
//   places: [{ name: 'Tokyo Tower', at: [x, y, z], far, find }]   at: just above its top; far: drawn in the backdrop; find: what to search for, when the name and the city are not enough
import { Vector3 } from 'three';
export const mapLink = (place, city) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: place.find ?? `${place.name}, ${city}` })}`;
export function pins(host, theme, cam, eye, onPoint) {      // host: the box around the city; eye: the camera of the backdrop; onPoint: the mouse or the keyboard is on a pin
  const box = document.createElement('nav'), v = new Vector3(); box.className = 'pins'; box.setAttribute('aria-label', 'Places on Google Maps');
  const all = (theme.places ?? []).map((place) => {
    const a = document.createElement('a'); Object.assign(a, { href: mapLink(place, theme.city), target: '_blank', rel: 'noopener', hidden: true, onpointerenter: onPoint, onfocus: onPoint });
    a.dataset.track = 'open_map'; a.innerHTML = '<svg viewBox="0 0 24 30" width="20" height="25" aria-hidden="true"><path d="M12 28.500C12 28.500 22 17.500 22 11A10 10 0 0 0 2 11C2 17.500 12 28.500 12 28.500z"/><circle cx="12" cy="11" r="3.600"/></svg><span></span>'; a.lastChild.textContent = place.name;
    box.append(a); return [a, place];
  });
  host.querySelector('#city').after(box);
  function move() {                                         // runs after every drawing
    const { w, h } = cam.userData;
    for (const [a, { at, far }] of all) {
      v.set(...at).project(far ? eye : cam); const x = ((v.x + 1) / 2) * w, y = ((1 - v.y) / 2) * h, out = v.z > 1 || x < 12 || x > w - 12 || y < 26 || y > h;
      if (a.hidden !== out) a.hidden = out; if (out) continue;
      a.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; a.style.zIndex = Math.round((1 - v.z) * 1e5); a.classList.toggle('left', x > w * 0.6);
    }
  }
  return { move, remove: () => box.remove() };
}
