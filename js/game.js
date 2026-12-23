(function (JIMZ) {
  'use strict';

  // Fixed timestep matching ~60 Hz CRT vsync from original DirectDraw DDFLIP_WAIT loop
  const TICK_MS = 1000 / 60;
  let rafId = 0;
  let lastTime = 0;
  let accumulator = 0;

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateAndDrawFrame() {
    const s = JIMZ.state;
    const r = JIMZ.renderer;

    JIMZ.input.update(s, {
      onExitToMenu: returnToMenu
    });
    if (!s.running) return;

    r.beginFrame();

    s.AnimationTimer++;
    if (s.AnimationTimer >= 30) s.AnimationTimer = 0;
    if (s.AnimTimOtoc >= 70) s.AnimTimOtoc = 0;
    s.AnimTimOtoc++;
    if (s.AnimTimOtoc2 >= 40) s.AnimTimOtoc2 = 0;
    s.AnimTimOtoc2++;

    if (s.UVOD) {
      JIMZ.introEnding.drawIntro(s);
      return;
    }

    if (s.KONEC) {
      JIMZ.introEnding.drawEnding(s);
      return;
    }

    // Background (normal or F12 secret)
    if (s.ZobrazMysku) {
      r.createBG('bg_04');
      r.setFontOptions(16, '#ffffff');
      r.drawText(860, 720, "Bob's honey...");
      r.setFontOptions(10, '#000000');
    } else {
      r.createBG('bg_01');
      r.setFontOptions(10, '#000000');
    }

    // Duck easter eggs
    if (s.Zobraz_Kachna_Ctvrtnicek) {
      r.blt('ctvrtnicek', 650, 510, 300, 199);
    }
    if (s.Zobraz_Kachna_Pernik) {
      r.blt('pernicky', 650, 450, 300, 225);
      if (s.Zvuky_pani_ch) {
        JIMZ.audio.play(7);
        s.Zvuky_pani_ch = false;
      }
    }

    // Talk prompt near Pán
    if (s.SprX < 400) {
      s.rozhovor_AnoNe = true;
      if (!s.Rozhovor && !s.Neni_Je_Noha) {
        r.setFontOptions(10, 'rgb(127,127,127)');
        r.drawText(250, 390, s.secondPlaythrough ? 'Vrhnout řeč? ENTER.' : 'Pro rozhovor stiskni Enter.');
        r.setFontOptions(10, '#000000');
      }
      if (s.Neni_Je_Noha) {
        r.setFontOptions(10, 'rgb(127,127,127)');
        r.drawText(250, 390, 'Přece bys nechtěl hovořit bez nohy!!!');
        r.setFontOptions(10, '#000000');
      }
    } else if (
      s.pom_Rozhov === 115 ||
      s.pom_Rozhov === 116 ||
      s.pom_Rozhov === 117 ||
      s.pom_Rozhov === 120 ||
      s.pom_Rozhov === 121
    ) {
      s.rozhovor_AnoNe = true;
    } else {
      s.rozhovor_AnoNe = false;
    }

    // Active dialogue
    if (s.Rozhovor) {
      s.vypni_Klavesy = true;
      JIMZ.dialogue.draw(s);
    }

    // World books pickup
    if (s.Zobraz_knihu) {
      if (s.Kniha === 1) r.blt('vse1', 800, 550, 33, 52);
      else if (s.Kniha === 2) r.blt('vse2', 800, 550, 33, 52);
      else if (s.Kniha === 3) r.blt('vse3', 800, 550, 34, 52);
    }

    if (s.SprX > 780 && s.SprX < 790 && s.SprY > 440 && s.Zobraz_knihu) {
      s.Inventar_Zobr = true;
      s.Zobraz_knihu = false;
      s.Kniha++;
      if (s.Kniha > 3) s.pom_Rozhov = 32;
    }

    // Bonus quest items & star trigger
    JIMZ.bonusQuest.updatePickups(s);
    if (s.pom_Rozhov === 115) {
      JIMZ.bonusQuest.drawPanNervozni(s);
    }

    // Inventory bar
    if (s.Inventar_Zobr) {
      JIMZ.inventory.draw(s);
    }

    // Free-roaming layer when not in dialogue
    if (!s.Rozhovor) {
      if (s.Pomoc_Ovladani) {
        r.setFontOptions(11, '#000000');
        r.drawText(8, 8, s.Pomoc_Ovladani);
      }

      if (s.PanJeNervozni) {
        JIMZ.bonusQuest.drawPanNervozni(s);
      } else {
        r.blt('pan_01', 53, 247, 208, 464);
      }

      if (s.UzVelkySkok) {
        if (s.mSkok_odraz) JIMZ.jump.skokOdraz(s);
        if (s.mSkok_vyskok) JIMZ.jump.skok2(s);
      } else {
        if (s.mSkok_odraz) JIMZ.jump.skokOdraz(s);
        if (s.mSkok_vyskok) JIMZ.jump.skok1(s);
      }

      if (s.SprY >= s.SkokPom) {
        if (s.SprY < 400 && !s.UzVyskocilNaPlos) {
          s.pomYPlosina = s.SprY;
        } else {
          s.pomYPlosina = 0;
        }
        s.mSkok_vyskok = false;
      }

      if (s.SprY < s.pomY1 && s.SprX > s.pomX1 && s.SprX < s.pomX2) {
        s.SkokPom = s.pomY1;
      } else {
        s.SkokPom = s.pomYzem;
      }

      if (s.SprX > s.pomXUloz - 5 && s.SprX < s.pomXUloz + 5 && s.SprY >= 500) {
        s.Neni_Je_Noha = false;
      }

      // Draw Jimmy (airborne/legless, walking, or idle)
      if (s.Neni_Je_Noha) {
        if (s.mGoRight) {
          if (s.UzVelkySkok) {
            const idx = Math.floor((s.AnimTimOtoc - 1) / 5);
            const name = idx === 0 ? 'telo2' : 'spr_st_' + pad2(Math.min(13, idx));
            r.blt(name, s.SprX, s.SprY, 92, 92);
          } else {
            const t2 = s.AnimTimOtoc2;
            const name = t2 <= 10 ? 'spr_st_01' : (t2 <= 20 ? 'telo2' : (t2 <= 30 ? 'spr_st_13' : 'telo2'));
            r.blt(name, s.SprX, s.SprY, 92, 92);
          }
        } else {
          r.blt('telo', s.SprX, s.SprY, 70, 87);
        }
        r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
      } else if (!s.mSkok_vyskok && !s.mSkok_odraz) {
        if (s.mGoRight && !s.mGoLeft) {
          const walkIdx = s.AnimationTimer <= 10 ? 1 : (s.AnimationTimer <= 20 ? 2 : 3);
          r.blt('spr_p' + walkIdx, s.SprX, s.SprY, 74, 116);
        } else if (!s.mGoRight && !s.mGoLeft) {
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
        }
      }
    }

    // Book viewer overlay
    if (s.Kniha1 || s.Kniha2 || s.Kniha3) {
      JIMZ.books.draw(s);
    }
    if (s.pomKniha_str_P) {
      r.blt('sipka_p', 847, 623, 39, 27);
    }
    if (s.pomKniha_str_L) {
      r.blt('sipka_l', 150, 623, 39, 27);
    }

    // Quit confirmation dialog
    if (s.Konec_Dotaz) {
      JIMZ.inventory.drawQuitDialog(s);
    }
  }

  function loop(now) {
    if (!JIMZ.state.running) return;
    if (!lastTime) lastTime = now;
    const elapsed = Math.min(100, now - lastTime);
    lastTime = now;
    accumulator += elapsed;

    while (accumulator >= TICK_MS) {
      updateAndDrawFrame();
      accumulator -= TICK_MS;
      if (!JIMZ.state.running) return;
    }

    rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTime = 0;
    accumulator = 0;
  }

  function controlsHtmlForMode(isP2) {
    if (!isP2) {
      return (
        '<strong>CHŮZE DOPRAVA</strong> – C+H+O+D (klávesy tisknout po sobě, držet dle instrukcí, nebo Šipka vpravo)<br>' +
        '<strong>SKOK</strong> – S+K+O+C (po sobě dle instrukcí, nebo Mezerník)<br>' +
        '<strong>ZASTAVENÍ</strong> – H+A+L+T<br>' +
        '<strong>Enter</strong> – rozhovor / další věta rozhovoru'
      );
    }
    return (
      '<strong>CHŮZE DOPRAVA</strong> – R+I+G+H+T (nebo Šipka vpravo)<br>' +
      '<strong>SKOK</strong> – S+P+A+C+E (nebo Mezerník)<br>' +
      '<strong>ZASTAVENÍ</strong> – H+A+L+T<br>' +
      '<strong>Enter</strong> – rozhovor / další věta rozhovoru'
    );
  }

  function refreshLauncherModeUI() {
    const isP2 = JIMZ.isSecondPlaythrough();
    document.getElementById('btn-mode-1').classList.toggle('active', !isP2);
    document.getElementById('btn-mode-2').classList.toggle('active', isP2);
    document.getElementById('ctrl-jimmy').innerHTML = controlsHtmlForMode(isP2);
    document.getElementById('help-content').innerHTML =
      '<p><strong>Režim:</strong> ' + (isP2 ? '2. průchod (JIMMY.jmz)' : '1. průchod (JIMMY000.jmz)') + '</p>' +
      '<p>' + controlsHtmlForMode(isP2) + '</p>' +
      '<p><strong>Inventář:</strong> Levý Shift (držet) + Šipky + Enter</p>' +
      '<p><strong>Knihy:</strong> Šipky vlevo/vpravo listování, Esc zavřít</p>' +
      '<p><strong>Test:</strong> Šipky nahoru/dolů otázka, vlevo/vpravo odpověď, Enter odevzdat</p>' +
      '<p><strong>Kachna:</strong> P + Šipka vpravo / P + Page Down &nbsp;|&nbsp; <strong>Tajné pozadí:</strong> F12</p>';
  }

  function startGame() {
    JIMZ.audio.unlock();
    JIMZ.input.clear();

    const s = JIMZ.createInitialState();
    JIMZ.state = s;
    JIMZ.quiz.pickQuestions(s);
    s.running = true;

    document.getElementById('start-screen').classList.add('hidden');
    document.getElementById('game-viewport').classList.remove('hidden');

    const canvas = document.getElementById('game-canvas');
    JIMZ.renderer.init(canvas);
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    canvas.focus();

    stopLoop();
    rafId = window.requestAnimationFrame(loop);
  }

  function returnToMenu() {
    JIMZ.state.running = false;
    stopLoop();
    JIMZ.input.clear();
    JIMZ.audio.stopAll();
    document.getElementById('help-modal').classList.add('hidden');
    document.getElementById('game-viewport').classList.add('hidden');
    document.getElementById('start-screen').classList.remove('hidden');
    refreshLauncherModeUI();
  }

  function showApologyModalIfP2(force) {
    if (!force && !JIMZ.isSecondPlaythrough()) return;
    document.getElementById('apology-body').textContent = JIMZ.DATA.apologyText;
    document.getElementById('apology-modal').classList.remove('hidden');
  }

  function boot() {
    JIMZ.audio.init();
    JIMZ.input.init();
    refreshLauncherModeUI();

    const btnStart = document.getElementById('btn-start');
    const loadBar = document.getElementById('load-bar');
    const loadStatus = document.getElementById('load-status');

    // Mode toggle buttons
    document.getElementById('btn-mode-1').addEventListener('click', function () {
      JIMZ.setSecondPlaythrough(false);
      refreshLauncherModeUI();
    });
    document.getElementById('btn-mode-2').addEventListener('click', function () {
      const wasP2 = JIMZ.isSecondPlaythrough();
      JIMZ.setSecondPlaythrough(true);
      refreshLauncherModeUI();
      if (!wasP2) {
        showApologyModalIfP2(true);
      }
    });

    // Modals
    document.getElementById('btn-apology-ok').addEventListener('click', function () {
      document.getElementById('apology-modal').classList.add('hidden');
    });
    document.getElementById('btn-help').addEventListener('click', function () {
      refreshLauncherModeUI();
      document.getElementById('help-modal').classList.remove('hidden');
    });
    document.getElementById('btn-help-close').addEventListener('click', function () {
      document.getElementById('help-modal').classList.add('hidden');
      document.getElementById('game-canvas').focus();
    });

    // Toolbar buttons
    const btnMute = document.getElementById('btn-mute');
    btnMute.addEventListener('click', function () {
      const isMuted = JIMZ.audio.toggleMute();
      btnMute.textContent = isMuted ? '🔇 Ztlumeno' : '🔊 Zvuk';
      document.getElementById('game-canvas').focus();
    });
    document.getElementById('btn-fullscreen').addEventListener('click', function () {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function () {});
      } else {
        document.exitFullscreen().catch(function () {});
      }
      document.getElementById('game-canvas').focus();
    });
    document.getElementById('btn-menu').addEventListener('click', returnToMenu);

    // Start button
    btnStart.addEventListener('click', startGame);

    // Show apology popup on boot if player previously unlocked Playthrough 2
    showApologyModalIfP2(false);

    // Preload all 131 PNG sprites
    JIMZ.assets.loadAll(function (done, total) {
      const pct = Math.round((done / total) * 100);
      loadBar.style.width = pct + '%';
      loadStatus.textContent = 'Načítám grafiku: ' + done + ' / ' + total + ' (' + pct + ' %)';
    }).then(function () {
      loadStatus.textContent = 'Připraveno! Všech 131 obrázků a 11 zvuků je připraveno.';
      btnStart.disabled = false;
      btnStart.textContent = 'Spustit Jimmyho';
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})(window.JIMZ = window.JIMZ || {});
