// The small list on the first page. Nothing is saved or sent.
const list = document.querySelector('.try'), title = list?.querySelector('h2');
list?.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const isDone = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', isDone);
  const all = [...list.querySelectorAll('button')].every(b => b.getAttribute('aria-pressed') === 'true');
  title.textContent = all ? title.dataset.done : title.dataset.left;
  if (!isDone || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mark = button.querySelector('.mark').getBoundingClientRect(), box = list.getBoundingClientRect();
  for (let i = 0; i < (all ? 36 : 12); i++) {
    const bit = document.createElement('i'), angle = Math.random() * 2 * Math.PI, far = 50 + Math.random() * (all ? 170 : 60);
    bit.className = 'bit';
    bit.style.cssText = `left:${mark.x - box.x + mark.width / 2}px;top:${mark.y - box.y + mark.height / 2}px;` +
      `background:var(--${['coral', 'mint', 'sky', 'pink', 'sun'][i % 5]})`;
    list.append(bit);
    bit.animate([{ transform: 'translate(-50%,-50%)' }, { transform: `translate(${Math.cos(angle) * far}px,${Math.sin(angle) * far}px)`, opacity: 0 }],
      { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => bit.remove();
  }
});
