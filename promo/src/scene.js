import { buildCSS } from './styles.js';
import { FONT_URL } from './design.js';
import { createFilm } from './film.js';

export default function ({ root }) {
  const style = document.createElement('style');
  style.textContent = buildCSS(FONT_URL);
  root.append(style);
  root.style.cssText = 'position:relative;width:100%;height:100%;margin:0;padding:0;overflow:hidden;background:#eef6ff;';
  const film = createFilm();
  root.append(film.el);
  film.update(0);

  // Make sure the bundled display face and every full-resolution capture
  // are ready before any frame is exported. The lazy image elements are all
  // mounted already; decode them in parallel once, then seek deterministically.
  const imageReady = Promise.all(Array.from(root.querySelectorAll('img')).map((img) => {
    if (img.complete) return img.decode ? img.decode().catch(() => undefined) : Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener('load', () => resolve(undefined), { once: true });
      img.addEventListener('error', () => resolve(undefined), { once: true });
    });
  }));
  const fontReady = document.fonts && document.fonts.load ? document.fonts.load('700 100px Saira').catch(() => undefined) : Promise.resolve();
  const ready = Promise.all([imageReady, fontReady, document.fonts ? document.fonts.ready.catch(() => undefined) : Promise.resolve()]);

  return {
    async prepareFrame(time) {
      await ready;
      film.update(time);
    },
    dispose() {
      film.el.remove();
    },
  };
}
