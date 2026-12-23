(function (JIMZ) {
  'use strict';

  function grayColor(step) {
    const clamped = Math.max(0, Math.min(255, Math.round(step)));
    return 'rgb(' + clamped + ',' + clamped + ',' + clamped + ')';
  }

  function fadeInDark(t, start, end) {
    // Fades from 229 (light) down to 0 (black) across [start..end]
    const ratio = Math.max(0, Math.min(1, (t - start) / (end - start)));
    const step = Math.floor(ratio * 10);
    return grayColor(Math.max(0, 229 - step * 25.4));
  }

  function fadeOutLight(t, start, end) {
    // Fades from 25 (dark) up to 229 (light) across [start..end]
    const ratio = Math.max(0, Math.min(1, (t - start) / (end - start)));
    const step = Math.floor(ratio * 9);
    return grayColor(Math.min(255, 25 + step * 25.4));
  }

  JIMZ.introEnding = {
    drawIntro: function (s) {
      const r = JIMZ.renderer;
      s.AnimTimUVOD++;
      const t = s.AnimTimUVOD;

      r.createBG('bg_03');

      if (t <= 100) {
        r.setFontOptions(50, fadeInDark(t, 1, 100));
        r.drawText(290, 200, 'Bob Fightmore');
      } else if (t <= 200) {
        r.setFontOptions(50, '#000000');
        r.drawText(290, 200, 'Bob Fightmore');
        r.setFontOptions(20, fadeInDark(t, 101, 200));
        r.drawText(480, 330, 'and');
      } else if (t <= 300) {
        r.setFontOptions(50, '#000000');
        r.drawText(290, 200, 'Bob Fightmore');
        r.setFontOptions(20, '#000000');
        r.drawText(480, 330, 'and');
        r.setFontOptions(50, fadeInDark(t, 201, 300));
        r.drawText(310, 430, 'Val Rozmbar');
      } else if (t <= 390) {
        const c = fadeOutLight(t, 301, 390);
        r.setFontOptions(50, c);
        r.drawText(290, 200, 'Bob Fightmore');
        r.setFontOptions(20, c);
        r.drawText(480, 330, 'and');
        r.setFontOptions(50, c);
        r.drawText(310, 430, 'Val Rozmbar');
      } else if (t <= 400) {
        // blank white beat
      } else if (t <= 500) {
        r.setFontOptions(50, fadeInDark(t, 401, 500));
        r.drawText(410, 330, 'uvádí');
      } else if (t <= 590) {
        r.setFontOptions(50, fadeOutLight(t, 501, 590));
        r.drawText(410, 330, 'uvádí');
      } else if (t <= 600) {
        // blank white beat
      } else if (t <= 700) {
        r.setFontOptions(70, fadeInDark(t, 601, 700));
        r.drawText(300, 320, 'JIMZ  pulD');
        if (t === 700) s.pomJakyObrChozeni = 1;
      } else {
        r.setFontOptions(70, '#000000');
        r.drawText(300, 320, 'JIMZ  pulD');
        this.prejdiText(s);

        if (t >= 1040) {
          r.setFontOptions(10, '#000000');
          s.vypni_Klavesy = false;
          s.ESC_preskocUvod = false;
          s.UVOD = false;
        }
      }

      // Subtle skip hint at bottom
      r.setFontOptions(10, 'rgba(0,0,0,0.45)');
      r.drawText(420, 738, 'Esc – přeskočit úvod');
    },

    prejdiText: function (s) {
      const r = JIMZ.renderer;
      s.pom_PrejdiTextX += 3;
      if (s.AnimTimUVOD % 10 === 1) {
        s.pomJakyObrChozeni++;
        if (s.pomJakyObrChozeni >= 4) s.pomJakyObrChozeni = 1;
      }
      r.setFillColor('#ffffff');
      if (s.pom_PrejdiTextX > 290) {
        r.drawBox(174, 310, s.pom_PrejdiTextX + 40, 430);
      }
      r.blt('spr_p' + s.pomJakyObrChozeni, s.pom_PrejdiTextX, 318, 74, 116);
    },

    drawEnding: function (s) {
      const r = JIMZ.renderer;
      const isP2 = s.secondPlaythrough;

      if (s.Konec_obrazovka === 1) {
        r.createBG('bg_02');

        let t1, t2, t3, x1, y1, x2, y2, x3, y3;
        if (!isP2) {
          t1 = 'This is';
          t2 = 'THE END';
          t3 = '';
          x1 = 230; y1 = 300;
          x2 = 410; y2 = 200;
          x3 = 0; y3 = 0;
        } else {
          t1 = 'of Everything That Stands';
          t2 = 'THE END';
          t3 = '(Jim)';
          x1 = 230; y1 = 200;
          x2 = 125; y2 = 380;
          x3 = 500; y3 = 500;
        }

        if (s.AnimTimKONEC < 111) s.AnimTimKONEC++;
        const tk = s.AnimTimKONEC;
        let shade = 255;
        if (tk <= 20) shade = 0;
        else if (tk <= 110) {
          shade = Math.min(255, Math.floor((tk - 11) / 10) * 25.5);
        }
        const col = grayColor(shade);

        r.setFontOptions(100, col);
        r.drawText(x1, y1, t2);
        r.setFontOptions(50, col);
        r.drawText(x2, y2, t1);
        if (t3) {
          r.setFontOptions(10, col);
          r.drawText(x3, y3, t3);
        }

        if (tk > 110 && !isP2) {
          r.setFontOptions(16, '#ffffff');
          r.drawText(310, 550, 'Jimmy: " Někdo do mě hacknul, páné !" (vydesenej)');
          r.drawText(240, 580, 'Pan: " Tedy spust hru znovu a zkontroluj stav, vojíne!" (krici)');
        }

        r.setFontOptions(10, '#ffffff');
        r.drawText(890, 700, '© 2007');
        r.drawText(890, 715, '    Bob Fightmore');
        r.drawText(890, 730, '    Val Rozmbar');
        r.drawText(890, 745, 'All rights reserved');
        r.setFontOptions(10, 'rgba(255,255,255,0.55)');
        r.drawText(24, 738, 'Esc – pokračovat');
      } else {
        // Konec_obrazovka === 2 (mirrors mMain.bas:1137-1157)
        if (s.Zvuky_end) {
          JIMZ.audio.play(4);
          s.Zvuky_end = false;
        }
        // Completing the game unlocks Playthrough 2 (equivalent to renaming JIMMY000.jmz -> JIMMY.jmz)
        if (!JIMZ.isSecondPlaythrough()) {
          JIMZ.setSecondPlaythrough(true);
        }

        r.createBG('bg_02');
        r.blt('scr1', 650, 10, 320, 240);
        r.blt('scr2', 650, 260, 320, 240);
        r.blt('scr3', 650, 510, 320, 240);
        r.setFontOptions(20, '#ffffff');
        r.drawText(100, 200, 'Vydejte se společně s Josephem na jeho ');
        r.drawText(100, 240, 'pouť plnou dobrodružství a záhad...');
        r.setFontOptions(16, '#ffffff');
        r.drawText(100, 500, 'To vše a mnohem víc v plné verzi...');
        r.drawText(100, 700, 'Již brzy na http://jpkpdz.wz.cz');
        r.setFontOptions(11, 'rgba(255,255,255,0.65)');
        r.drawText(100, 738, 'Esc – návrat do menu (2. průchod odemčen!)');
      }
    }
  };
})(window.JIMZ = window.JIMZ || {});
