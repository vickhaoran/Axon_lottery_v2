/* Axon Lottery V2 — Frontend Demo App */

(function () {
  'use strict';

  // ── Mock chain state ──────────────────────────────────────────────
  const BLOCK_TIME_MS = 5000; // ~5s per block
  let currentBlock = 28640;
  const SMALL_RESOLVE_BLOCK = 28800;
  const GRAND_RESOLVE_BLOCK = 29220;

  // ── Block ticker ──────────────────────────────────────────────────
  function updateBlocks() {
    currentBlock += 1;

    const el = document.getElementById('currentBlock');
    if (el) el.textContent = currentBlock.toLocaleString();

    const smallLeft = Math.max(0, SMALL_RESOLVE_BLOCK - currentBlock);
    const grandLeft = Math.max(0, GRAND_RESOLVE_BLOCK - currentBlock);

    setInner('smallBlocksLeft', smallLeft.toLocaleString());
    setInner('grandBlocksLeft', grandLeft.toLocaleString());

    setInner('smallEta', blocksToEta(smallLeft));
    setInner('grandEta', blocksToEta(grandLeft));
  }

  function blocksToEta(blocks) {
    if (blocks <= 0) return '即将开奖';
    const secs = blocks * (BLOCK_TIME_MS / 1000);
    if (secs < 60) return `约 ${Math.round(secs)} 秒`;
    if (secs < 3600) return `约 ${Math.round(secs / 60)} 分钟`;
    return `约 ${(secs / 3600).toFixed(1)} 小时`;
  }

  function setInner(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  setInterval(updateBlocks, BLOCK_TIME_MS);
  updateBlocks();

  // ── Units input ───────────────────────────────────────────────────
  const unitsInput = document.getElementById('unitsInput');
  const minusBtn  = document.getElementById('minusBtn');
  const plusBtn   = document.getElementById('plusBtn');

  function updatePayment() {
    const units = Math.max(1, parseInt(unitsInput.value) || 1);
    unitsInput.value = units;
    setInner('smallEntries', units);
    setInner('grandEntries', units);
    setInner('totalPay', units + ' AXON');
  }

  if (unitsInput) {
    unitsInput.addEventListener('input', updatePayment);
    unitsInput.addEventListener('change', updatePayment);
  }
  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      unitsInput.value = Math.max(1, (parseInt(unitsInput.value) || 1) - 1);
      updatePayment();
    });
  }
  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      unitsInput.value = (parseInt(unitsInput.value) || 1) + 1;
      updatePayment();
    });
  }
  updatePayment();

  // ── Smooth scroll for nav links ───────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Animate numbers on scroll ─────────────────────────────────────
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });

    document.querySelectorAll('.pot-v2, .wallet-card, .faq-box, .record-feature, .record-timeline, .glass-panel').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity .5s ease, transform .5s ease';
      observer.observe(el);
    });

    // add visible class handling
    const style = document.createElement('style');
    style.textContent = '.visible { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);
  }

})();
