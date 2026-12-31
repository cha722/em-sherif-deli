/* DELI slams into place, then opens like a sandwich. The receipt prints and the jars roll as you scroll. */
(() => {
  const { $, all, calm, clamp, ease, follow } = M; if (calm) return;
  const halves = all('.half'), pic = $('.pic img'), hint = $('.hint'), paper = $('.paper'), slot = $('.slot'), jars = $('.jars'), shelf = $('.shelf');
  [slot, shelf].forEach(M.track); let printed = 0, roll = 0;
  M.each((now, dt) => {
    if (M.near($('.open'))) { const k = ease(clamp((M.p - .05) / .62)); halves.forEach((h, i) => { h.style.transform = `translate3d(0, ${(i ? 1 : -1) * k * 52}%, 0) rotate(${(i ? 1 : -1) * Math.sin(k * Math.PI) * 2.2}deg)`; }); pic.style.transform = `scale(${1.3 - k * .25})`; hint.style.opacity = 1 - clamp(M.p * 12); }
    if (M.near(slot, 80)) { printed = follow(printed, clamp((M.pass(slot) - .16) / .4), dt, 130); const line = Math.floor(printed * 26) / 26, soft = printed * 26 % 1; paper.style.transform = `translate3d(0, ${-(1 - (line + ease(soft) / 26)) * 97}%, 0)`; }
    if (M.near(shelf, 80)) { roll = follow(roll, M.pass(shelf), dt, 120); jars.style.transform = `translate3d(${-roll * Math.max(0, jars.scrollWidth - M.w) * .9}px, 0, 0)`; }
  });
})();
