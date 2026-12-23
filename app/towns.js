// "Where to next?": the globe and the pictures of all cities, over the view. It opens at any time, also during a walk.
import { $, S, find, postcards, set } from './page.js';
import { CITIES } from './themes/index.js';
let earth;
export async function towns(on) {
  $('towns').hidden = !on; S.city.run(!on); if (!on) return $('swap').focus();
  const list = $('towns-list'); postcards(list, $('find').value); list.querySelector('[aria-pressed=true]').scrollIntoView({ block: 'center' }); if (matchMedia('(pointer: fine)').matches) $('find').focus();
  earth ??= import('./globe.js').then((m) => m.globe($('globe'), CITIES, async (id) => { (await earth).go(id); await set('city', id); towns(false); }));
  const e = await earth; if ($('towns').hidden) return; e.size(); e.go(S.now.city, true);
}
$('towns-close').onclick = () => towns(false); $('find').oninput = () => find($('towns-list'), $('find').value);
$('towns-list').onclick = (e) => e.target.closest('[data-set]') && towns(false);
$('towns-list').onpointerover = async (e) => e.pointerType === 'mouse' && (await earth)?.point(e.target.closest('[data-set]')?.dataset.set.slice(5));   // the globe shows where the city under the mouse is
$('towns').onwheel = (e) => e.stopPropagation();             // the wheel scrolls the cards here and does not zoom the city behind them
