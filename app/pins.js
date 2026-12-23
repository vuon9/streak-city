// Small pins over the famous places of a city. A tap on a pin, or the mouse over it, shows the name; the name is the link, which opens the place on Google Maps in a new tab. Nothing is asked from Google before that.
//   places: [{ name: 'Tokyo Tower', is, at: [x, y, z], far, find }]   is: what it is, for the person who walks past (sights.js); at: just above its top; far: drawn in the backdrop; find: what to search for, when the name and the city are not enough
import { Vector3 } from 'three';
export const mapLink = (place, city) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: place.find ?? `${place.name}, ${city}` })}`;
export function pins(host, theme, cam, eye, onPoint) {      // host: the box around the city; eye: the camera of the backdrop; onPoint: the mouse or the keyboard is on a pin
  const box = document.createElement('nav'), v = new Vector3(); let open; box.className = 'pins'; box.setAttribute('aria-label', 'Places on Google Maps');
  const all = (theme.places ?? []).map((place) => {
    const pin = document.createElement('div'); Object.assign(pin, { hidden: true, onpointerenter: onPoint });
    pin.innerHTML = '<button type="button"><svg viewBox="0 0 24 30" width="20" height="25" aria-hidden="true"><path d="M12 28.500C12 28.500 22 17.500 22 11A10 10 0 0 0 2 11C2 17.500 12 28.500 12 28.500z"/><circle cx="12" cy="11" r="3.600"/></svg></button><a target="_blank" rel="noopener" data-track="open_map"></a>';
    const [icon, name] = pin.children; icon.ariaLabel = name.textContent = place.name; name.href = mapLink(place, theme.city); icon.onfocus = onPoint; icon.onclick = () => show(open === pin ? null : pin);
    box.append(pin); return [pin, place];
  });
  const show = (pin) => { open?.classList.remove('open'); open = pin; pin?.classList.add('open'); }, away = (e) => { if (!box.contains(e.target)) show(null); };
  const tools = host.querySelector('#tools'); host.querySelector('#city').after(box); addEventListener('click', away);
  function move() {                                         // runs after every drawing
    const { w, h } = cam.userData, seen = [], left = tools ? tools.offsetLeft - 10 : w, low = tools ? tools.offsetTop + tools.offsetHeight + 31 : 0;
    for (const [pin, { at, far }] of all) {
      v.set(...at).project(far ? eye : cam); const x = ((v.x + 1) / 2) * w, top = ((1 - v.y) / 2) * h, y = x > left && top >= 26 ? Math.max(top, low) : top, room = pin.hidden ? 24 : 17, out = v.z > 1 || x < 12 || x > w - 12 || y < 26 || y > h || seen.some(([X, Y]) => Math.hypot(X - x, Y - y) < room);   // pins that would cover each other: the first of the list stays, the others come when you zoom in. A pin behind the buttons at the top right stands just below them
      if (pin.hidden !== out) pin.hidden = out; if (out) continue; seen.push([x, y]);
      pin.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; pin.style.zIndex = Math.round((1 - v.z) * 1e5); pin.classList.toggle('left', x > w / 2);
    }
  }
  return { move, remove() { box.remove(); removeEventListener('click', away); } };
}
