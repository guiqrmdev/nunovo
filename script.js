/**
 * ============================================================================
 * EXPERIÊNCIA NARRATIVA — ANO NOVO (2026 -> 2027)
 * 100% Vanilla JS, Mobile-First e otimizado para Android e iOS
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // 1. MOTOR DO CÉU ESTRELADO E PARTÍCULAS LUMINOSAS
  // ==========================================================================
  const skyCanvas = document.getElementById('sky-canvas');
  const skyCtx = skyCanvas.getContext('2d');

  let skyWidth = 0;
  let skyHeight = 0;
  let stars = [];
  let motes = [];
  let shootingStar = null;

  function resizeSkyCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    skyWidth = window.innerWidth;
    skyHeight = window.innerHeight;

    skyCanvas.width = Math.floor(skyWidth * dpr);
    skyCanvas.height = Math.floor(skyHeight * dpr);
    skyCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    initCelestialBodies();
  }

  function initCelestialBodies() {
    const isMobile = skyWidth < 640;
    const starCount = isMobile ? 80 : 145;
    const moteCount = isMobile ? 15 : 26;

    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * skyWidth,
      y: Math.random() * skyHeight,
      radius: Math.random() * 1.5 + 0.35,
      baseAlpha: Math.random() * 0.65 + 0.22,
      twinkleSpeed: Math.random() * 0.025 + 0.008,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.76
    }));

    motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * skyWidth,
      y: Math.random() * skyHeight,
      radius: Math.random() * 2.4 + 1.1,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -(Math.random() * 0.22 + 0.08),
      alpha: Math.random() * 0.35 + 0.12,
      color: Math.random() > 0.45 ? '229, 193, 123' : '179, 146, 245'
    }));
  }

  function spawnShootingStar() {
    if (prefersReducedMotion || shootingStar) return;
    shootingStar = {
      x: Math.random() * skyWidth * 0.75,
      y: Math.random() * skyHeight * 0.35,
      vx: 7.5,
      vy: 3.4,
      life: 0,
      maxLife: 42
    };
  }

  function renderSky() {
    skyCtx.clearRect(0, 0, skyWidth, skyHeight);

    for (const star of stars) {
      if (!prefersReducedMotion) {
        star.phase += star.twinkleSpeed;
      }
      const alpha = star.baseAlpha + Math.sin(star.phase) * 0.22;
      skyCtx.beginPath();
      skyCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      skyCtx.fillStyle = star.isGold
        ? `rgba(229, 193, 123, ${Math.max(0.08, alpha)})`
        : `rgba(247, 243, 236, ${Math.max(0.08, alpha)})`;
      skyCtx.fill();
    }

    for (const mote of motes) {
      if (!prefersReducedMotion) {
        mote.x += mote.vx;
        mote.y += mote.vy;

        if (mote.y < -10) mote.y = skyHeight + 10;
        if (mote.x < -10) mote.x = skyWidth + 10;
        if (mote.x > skyWidth + 10) mote.x = -10;
      }

      const gradient = skyCtx.createRadialGradient(
        mote.x, mote.y, 0,
        mote.x, mote.y, mote.radius * 3.2
      );
      gradient.addColorStop(0, `rgba(${mote.color}, ${mote.alpha})`);
      gradient.addColorStop(1, `rgba(${mote.color}, 0)`);

      skyCtx.beginPath();
      skyCtx.arc(mote.x, mote.y, mote.radius * 3.2, 0, Math.PI * 2);
      skyCtx.fillStyle = gradient;
      skyCtx.fill();
    }

    if (shootingStar) {
      shootingStar.x += shootingStar.vx;
      shootingStar.y += shootingStar.vy;
      shootingStar.life += 1;

      const progress = shootingStar.life / shootingStar.maxLife;
      const opacity = Math.sin(progress * Math.PI) * 0.78;

      const tailX = shootingStar.x - shootingStar.vx * 8;
      const tailY = shootingStar.y - shootingStar.vy * 8;

      const grad = skyCtx.createLinearGradient(shootingStar.x, shootingStar.y, tailX, tailY);
      grad.addColorStop(0, `rgba(255, 226, 154, ${opacity})`);
      grad.addColorStop(1, 'rgba(255, 226, 154, 0)');

      skyCtx.beginPath();
      skyCtx.moveTo(shootingStar.x, shootingStar.y);
      skyCtx.lineTo(tailX, tailY);
      skyCtx.strokeStyle = grad;
      skyCtx.lineWidth = 1.6;
      skyCtx.stroke();

      if (shootingStar.life >= shootingStar.maxLife) {
        shootingStar = null;
      }
    } else if (!prefersReducedMotion && Math.random() < 0.0025) {
      spawnShootingStar();
    }

    requestAnimationFrame(renderSky);
  }

  resizeSkyCanvas();
  window.addEventListener('resize', resizeSkyCanvas);
  requestAnimationFrame(renderSky);

  // ==========================================================================
  // 2. EFEITO DE DIGITAÇÃO E FRASE FINAL (PÁGINA 2 — O BENDITO DISCORD)
  // ==========================================================================
  const typingElement = document.getElementById('typing-text');
  const ch2Paragraphs = document.getElementById('ch2-paragraphs');
  const ch2Card = document.getElementById('ch2-card');
  const ch2Punchline = document.getElementById('ch2-punchline');
  const btnCh2Next = document.getElementById('btn-ch2-next');
  const btnCh2Label = document.getElementById('btn-ch2-label');

  let typingTimer = null;
  let typingCompleted = false;
  let ch2PunchlineRevealed = false;

  function finishTypingImmediately() {
    if (!typingElement) return;
    clearTimeout(typingTimer);
    typingElement.textContent = typingElement.dataset.text || '';
    typingElement.classList.remove('is-typing');
    ch2Paragraphs.classList.add('is-revealed');
    typingCompleted = true;
  }

  function startTypewriter() {
    if (!typingElement) return;
    const fullText = typingElement.dataset.text || '';

    if (prefersReducedMotion || typingCompleted) {
      finishTypingImmediately();
      return;
    }

    clearTimeout(typingTimer);
    typingElement.textContent = '';
    typingElement.classList.add('is-typing');
    ch2Paragraphs.classList.remove('is-revealed');

    let index = 0;

    function typeNextChar() {
      if (index < fullText.length) {
        typingElement.textContent += fullText.charAt(index);
        index += 1;
        const delay = fullText.charAt(index - 1) === ',' ? 140 : 34;
        typingTimer = setTimeout(typeNextChar, delay);
      } else {
        typingElement.classList.remove('is-typing');
        ch2Paragraphs.classList.add('is-revealed');
        typingCompleted = true;
      }
    }

    typingTimer = setTimeout(typeNextChar, 320);
  }

  if (ch2Card) {
    ch2Card.addEventListener('click', (e) => {
      if (!typingCompleted && !e.target.closest('button')) {
        finishTypingImmediately();
      }
    });
  }

  if (btnCh2Next && ch2Punchline && btnCh2Label) {
    btnCh2Next.addEventListener('click', () => {
      if (!typingCompleted) {
        finishTypingImmediately();
      }

      if (!ch2PunchlineRevealed) {
        ch2Punchline.hidden = false;
        void ch2Punchline.offsetWidth;
        ch2Punchline.classList.add('is-visible');
        btnCh2Label.textContent = 'Seguir';
        ch2PunchlineRevealed = true;
      } else {
        goToChapter(3);
      }
    });
  }

  // ==========================================================================
  // 3. ANIMAÇÃO DO AVIÃO NO MAPA-MÚNDI (BRASIL ↔ EUROPA / IRLANDA)
  // ==========================================================================
  const planeActor = document.getElementById('plane-actor');
  const flightTrail = document.getElementById('flight-trail');

  let flightFrameId = null;
  let flightStartTime = null;
  let trailTotalLength = 0;

  if (flightTrail) {
    trailTotalLength = flightTrail.getTotalLength();
    flightTrail.style.strokeDasharray = `${trailTotalLength}`;
    flightTrail.style.strokeDashoffset = `${trailTotalLength}`;
  }

  function getQuadraticPointAndAngle(t) {
    const p0 = { x: 146, y: 168 };
    const p1 = { x: 172, y: 76 };
    const p2 = { x: 244, y: 58 };

    const invT = 1 - t;
    const x = invT * invT * p0.x + 2 * invT * t * p1.x + t * t * p2.x;
    const y = invT * invT * p0.y + 2 * invT * t * p1.y + t * t * p2.y;

    const dx = 2 * invT * (p1.x - p0.x) + 2 * t * (p2.x - p1.x);
    const dy = 2 * invT * (p1.y - p0.y) + 2 * t * (p2.y - p1.y);
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    return { x, y, angle };
  }

  function animateFlight(timestamp) {
    if (!planeActor || !flightTrail) return;

    if (prefersReducedMotion) {
      const mid = getQuadraticPointAndAngle(0.55);
      planeActor.setAttribute('transform', `translate(${mid.x}, ${mid.y}) rotate(${mid.angle})`);
      flightTrail.style.strokeDashoffset = '0';
      return;
    }

    if (!flightStartTime) flightStartTime = timestamp;
    const cycleDuration = 5200;
    const elapsed = (timestamp - flightStartTime) % cycleDuration;
    const rawProgress = Math.min(elapsed / 4000, 1);

    const eased = rawProgress < 0.5
      ? 2 * rawProgress * rawProgress
      : 1 - Math.pow(-2 * rawProgress + 2, 2) / 2;

    const { x, y, angle } = getQuadraticPointAndAngle(eased);
    planeActor.setAttribute('transform', `translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${angle.toFixed(2)})`);
    flightTrail.style.strokeDashoffset = `${trailTotalLength * (1 - eased)}`;

    flightFrameId = requestAnimationFrame(animateFlight);
  }

  function startFlightAnimation() {
    stopFlightAnimation();
    flightStartTime = null;
    flightFrameId = requestAnimationFrame(animateFlight);
  }

  function stopFlightAnimation() {
    if (flightFrameId) {
      cancelAnimationFrame(flightFrameId);
      flightFrameId = null;
    }
  }

  // ==========================================================================
  // 4. FOGOS DE ARTIFÍCIO APRIMORADOS + ÁUDIO fogos.mp3 (PÁGINA 5)
  // ==========================================================================
  const fwCanvas = document.getElementById('fireworks-canvas');
  const fwCtx = fwCanvas.getContext('2d');
  const fwAudio = document.getElementById('fireworks-audio');
  const btnAudio = document.getElementById('btn-audio');

  let fwWidth = 0;
  let fwHeight = 0;
  let fwActive = false;
  let fwFrameId = null;
  let fwStartTimeout = null;
  let rockets = [];
  let sparks = [];
  let lastLaunchTime = 0;
  let audioUnlocked = false;

  const FIREWORK_PALETTES = [
    ['#ffe29a', '#e5c17b', '#ffffff'],
    ['#b392f5', '#8b5cf6', '#ffe29a'],
    ['#60a5fa', '#38bdf8', '#ddd6fe'],
    ['#c084fc', '#7c3aed', '#fde68a']
  ];

  function unlockAudioOnGesture() {
    if (audioUnlocked || !fwAudio) return;
    fwAudio.muted = true;
    const playAttempt = fwAudio.play();
    if (playAttempt !== undefined) {
      playAttempt
        .then(() => {
          fwAudio.pause();
          fwAudio.currentTime = 0;
          fwAudio.muted = false;
          audioUnlocked = true;
        })
        .catch(() => {
          fwAudio.muted = false;
        });
    }
  }

  function playFireworksAudio() {
    if (!fwAudio) return;
    fwAudio.muted = false;
    fwAudio.currentTime = 0;
    fwAudio.volume = 0.85;
    fwAudio.play()
      .then(() => {
        if (btnAudio) {
          btnAudio.classList.add('is-playing');
          btnAudio.setAttribute('aria-pressed', 'true');
        }
      })
      .catch((err) => {
        console.warn('Aguardando interação ou arquivo fogos.mp3:', err);
      });
  }

  function stopFireworksAudio() {
    if (!fwAudio) return;
    fwAudio.pause();
    fwAudio.currentTime = 0;
    if (btnAudio) {
      btnAudio.classList.remove('is-playing');
      btnAudio.setAttribute('aria-pressed', 'false');
    }
  }

  function resizeFireworksCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fwWidth = window.innerWidth;
    fwHeight = window.innerHeight;
    fwCanvas.width = Math.floor(fwWidth * dpr);
    fwCanvas.height = Math.floor(fwHeight * dpr);
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchRocket(customX, customTargetY) {
    const startX = customX ?? (fwWidth * 0.16 + Math.random() * fwWidth * 0.68);
    const targetY = customTargetY ?? (fwHeight * (0.14 + Math.random() * 0.26));
    const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];

    rockets.push({
      x: startX,
      y: fwHeight + 10,
      prevX: startX,
      prevY: fwHeight + 10,
      targetY,
      vy: -(Math.random() * 3.2 + 7.4),
      vx: (Math.random() - 0.5) * 1.5,
      color: palette[0],
      palette
    });
  }

  function explodeRocket(rocket) {
    const isMobile = fwWidth < 640;
    const outerCount = isMobile ? 46 : 70;
    const innerCount = isMobile ? 18 : 28;

    for (let i = 0; i < outerCount; i++) {
      const angle = (Math.PI * 2 * i) / outerCount + (Math.random() - 0.5) * 0.12;
      const speed = Math.random() * 3.8 + 1.6;
      const color = rocket.palette[Math.floor(Math.random() * rocket.palette.length)];

      sparks.push({
        x: rocket.x,
        y: rocket.y,
        prevX: rocket.x,
        prevY: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.013 + 0.01,
        size: Math.random() * 2 + 1.2,
        twinkle: Math.random() > 0.55,
        color
      });
    }

    for (let i = 0; i < innerCount; i++) {
      const angle = (Math.PI * 2 * i) / innerCount;
      const speed = Math.random() * 1.6 + 0.6;

      sparks.push({
        x: rocket.x,
        y: rocket.y,
        prevX: rocket.x,
        prevY: rocket.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.018,
        size: 1.5,
        twinkle: true,
        color: '#ffe29a'
      });
    }
  }

  function renderFireworks(timestamp) {
    if (!fwActive) return;

    fwCtx.clearRect(0, 0, fwWidth, fwHeight);

    if (!prefersReducedMotion && timestamp - lastLaunchTime > 950) {
      launchRocket();
      lastLaunchTime = timestamp;
    }

    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.prevX = r.x;
      r.prevY = r.y;
      r.x += r.vx;
      r.y += r.vy;
      r.vy *= 0.985;

      fwCtx.beginPath();
      fwCtx.moveTo(r.prevX, r.prevY);
      fwCtx.lineTo(r.x, r.y);
      fwCtx.strokeStyle = r.color;
      fwCtx.lineWidth = 2.4;
      fwCtx.stroke();

      if (r.y <= r.targetY || r.vy >= -1.2) {
        explodeRocket(r);
        rockets.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.prevX = s.x;
      s.prevY = s.y;
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.045;
      s.vx *= 0.975;
      s.alpha -= s.decay;

      if (s.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = s.twinkle ? (0.65 + Math.random() * 0.35) : 1;

      fwCtx.save();
      fwCtx.globalAlpha = Math.max(0, s.alpha * flicker);
      fwCtx.beginPath();
      fwCtx.moveTo(s.prevX, s.prevY);
      fwCtx.lineTo(s.x, s.y);
      fwCtx.strokeStyle = s.color;
      fwCtx.lineWidth = s.size;
      fwCtx.lineCap = 'round';
      fwCtx.stroke();
      fwCtx.restore();
    }

    fwFrameId = requestAnimationFrame(renderFireworks);
  }

  function startFireworksWithDelay() {
    stopFireworks();
    resizeFireworksCanvas();

    fwStartTimeout = setTimeout(() => {
      fwActive = true;
      fwCanvas.classList.add('is-visible');
      lastLaunchTime = performance.now();

      playFireworksAudio();

      if (!prefersReducedMotion) {
        launchRocket(fwWidth * 0.28, fwHeight * 0.22);
        setTimeout(() => {
          if (fwActive) launchRocket(fwWidth * 0.72, fwHeight * 0.19);
        }, 280);
        setTimeout(() => {
          if (fwActive) launchRocket(fwWidth * 0.5, fwHeight * 0.16);
        }, 560);
        fwFrameId = requestAnimationFrame(renderFireworks);
      }
    }, 850);
  }

  function stopFireworks() {
    clearTimeout(fwStartTimeout);
    fwActive = false;
    fwCanvas.classList.remove('is-visible');
    if (fwFrameId) {
      cancelAnimationFrame(fwFrameId);
      fwFrameId = null;
    }
    rockets = [];
    sparks = [];
    fwCtx.clearRect(0, 0, fwWidth, fwHeight);
    stopFireworksAudio();
  }

  window.addEventListener('resize', () => {
    if (fwActive) resizeFireworksCanvas();
  });

  // ==========================================================================
  // 5. CONTADOR INFINITO "VOCÊ É 101% MINHA" (PÁGINA 5)
  // ==========================================================================
  const loveCounterEl = document.getElementById('love-counter');
  let lovePercentage = 101;
  let loveInterval = null;

  function startLoveCounter() {
    stopLoveCounter();
    lovePercentage = 101;
    if (loveCounterEl) {
      loveCounterEl.textContent = `${lovePercentage}%`;
    }

    loveInterval = setInterval(() => {
      lovePercentage += 1;
      if (loveCounterEl) {
        loveCounterEl.textContent = `${lovePercentage}%`;
        loveCounterEl.classList.add('is-ticking');
        setTimeout(() => {
          loveCounterEl.classList.remove('is-ticking');
        }, 180);
      }
    }, 650);
  }

  function stopLoveCounter() {
    if (loveInterval) {
      clearInterval(loveInterval);
      loveInterval = null;
    }
  }

  // ==========================================================================
  // 6. NAVEGAÇÃO ENTRE AS 5 TELAS
  // ==========================================================================
  const progressDots = Array.from(document.querySelectorAll('.progress-dot'));
  const btnPrev = document.getElementById('btn-prev');
  const btnReplay = document.getElementById('btn-replay');
  const ch4Paragraphs = document.getElementById('ch4-paragraphs');

  let currentChapter = 1;
  let isTransitioning = false;

  function updateProgressHUD(targetStep) {
    progressDots.forEach((dot) => {
      const step = Number(dot.dataset.step);
      dot.classList.toggle('is-active', step === targetStep);
      dot.classList.toggle('is-completed', step < targetStep);
    });

    if (btnPrev) {
      btnPrev.classList.toggle('is-hidden', targetStep <= 1);
    }

    if (btnAudio) {
      btnAudio.classList.toggle('is-hidden', targetStep !== 5);
    }
  }

  function goToChapter(targetStep) {
    if (isTransitioning || targetStep === currentChapter) return;
    const currentEl = document.getElementById(`chapter-${currentChapter}`);
    const nextEl = document.getElementById(`chapter-${targetStep}`);
    if (!currentEl || !nextEl) return;

    unlockAudioOnGesture();

    isTransitioning = true;
    const isAdvancing = targetStep > currentChapter;

    document.body.classList.toggle('mode-intimate', targetStep === 4);

    if (targetStep === 3) {
      startFlightAnimation();
    } else {
      stopFlightAnimation();
    }

    if (targetStep === 5) {
      startFireworksWithDelay();
      startLoveCounter();
    } else {
      stopFireworks();
      stopLoveCounter();
    }

    if (isAdvancing) {
      currentEl.classList.add('is-exiting');
    }
    currentEl.classList.remove('is-active');

    nextEl.hidden = false;
    nextEl.scrollTop = 0;

    void nextEl.offsetWidth;
    nextEl.classList.add('is-active');

    if (targetStep === 2) {
      startTypewriter();
    }

    if (targetStep === 4 && ch4Paragraphs) {
      ch4Paragraphs.classList.remove('is-revealed');
      requestAnimationFrame(() => {
        ch4Paragraphs.classList.add('is-revealed');
      });
    }

    currentChapter = targetStep;
    updateProgressHUD(targetStep);

    setTimeout(() => {
      currentEl.hidden = true;
      currentEl.classList.remove('is-exiting');
      isTransitioning = false;
    }, prefersReducedMotion ? 50 : 750);
  }

  document.querySelectorAll('[data-next]').forEach((button) => {
    button.addEventListener('click', () => {
      const nextStep = Number(button.dataset.next);
      goToChapter(nextStep);
    });
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (currentChapter > 1) {
        goToChapter(currentChapter - 1);
      }
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener('click', () => {
      typingCompleted = false;
      ch2PunchlineRevealed = false;
      if (ch2Punchline && btnCh2Label) {
        ch2Punchline.classList.remove('is-visible');
        ch2Punchline.hidden = true;
        btnCh2Label.textContent = 'Continuar';
      }
      goToChapter(1);
    });
  }

  // Botão manual de som na Página 5
  if (fwAudio && btnAudio) {
    btnAudio.addEventListener('click', () => {
      if (fwAudio.paused) {
        playFireworksAudio();
      } else {
        fwAudio.pause();
        btnAudio.classList.remove('is-playing');
        btnAudio.setAttribute('aria-pressed', 'false');
      }
    });
  }
});