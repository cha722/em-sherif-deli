/* DELI slams into place, then opens like a sandwich. The jars roll as you scroll. */
(() => {
  const { $, all, calm, clamp, ease, follow } = M; if (calm) return;
  const halves = all('.half'), pic = $('.pic img'), hint = $('.hint'), jars = $('.jars'), shelf = $('.shelf');
  M.track(shelf); let roll = 0, room = 0;
  const size = () => { room = Math.max(0, jars.scrollWidth - M.w) * .9; }; M.resize.push(size); size(); addEventListener('load', size);
  M.each((now, dt) => {
    if (M.near($('.open'))) { const k = ease(clamp((M.p - .05) / .62)); halves.forEach((h, i) => { h.style.transform = `translate3d(0, ${(i ? 1 : -1) * k * 52}%, 0) rotate(${(i ? 1 : -1) * Math.sin(k * Math.PI) * 2.2}deg)`; }); pic.style.transform = `scale(${1.3 - k * .25})`; hint.style.opacity = 1 - clamp(M.p * 12); }
    if (M.near(shelf, 80)) { roll = follow(roll, M.pass(shelf), dt, 120); jars.style.transform = `translate3d(${-roll * room}px, 0, 0)`; }
  });
})();
