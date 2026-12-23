(function (JIMZ) {
  'use strict';

  function drawWrapped(r, x, y, text, maxWidth, lineHeight) {
    const words = String(text).split(' ');
    let line = '';
    let curY = y;
    const canvas = r.getCanvas();
    const ctx = canvas ? canvas.getContext('2d') : null;

    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx && ctx.measureText(test).width > maxWidth && line) {
        r.drawText(x, curY, line);
        line = words[i];
        curY += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) {
      r.drawText(x, curY, line);
    }
  }

  JIMZ.quiz = {
    pickQuestions: function (s) {
      const total = JIMZ.DATA.quiz.length;
      const picks = [];
      while (picks.length < 3) {
        const idx = Math.floor(Math.random() * total);
        if (picks.indexOf(idx) === -1) {
          picks.push(idx);
        }
      }
      s.OtazOdp1 = picks[0];
      s.OtazOdp2 = picks[1];
      s.OtazOdp3 = picks[2];
    },

    handleInput: function (s, k) {
      // Previous question (ArrowUp)
      if (k('ArrowUp')) s.pomTestPredchoziOta = true;
      if (!k('ArrowUp') && s.pomTestPredchoziOta) {
        s.OtazkaVTestu = Math.max(1, s.OtazkaVTestu - 1);
        s.OdpovedVTestu = s['Odpoved_ULOZ_ota' + s.OtazkaVTestu];
        s.pomTestPredchoziOta = false;
      }

      // Next question (ArrowDown)
      if (k('ArrowDown')) s.pomTestDalsiOta = true;
      if (!k('ArrowDown') && s.pomTestDalsiOta) {
        s.OtazkaVTestu = Math.min(3, s.OtazkaVTestu + 1);
        s.OdpovedVTestu = s['Odpoved_ULOZ_ota' + s.OtazkaVTestu];
        s.pomTestDalsiOta = false;
      }

      // Previous answer (ArrowLeft)
      if (k('ArrowLeft')) s.pomTestPredchoziOdp = true;
      if (!k('ArrowLeft') && s.pomTestPredchoziOdp) {
        s.OdpovedVTestu = Math.max(1, s.OdpovedVTestu - 1);
        s['Odpoved_ULOZ_ota' + s.OtazkaVTestu] = s.OdpovedVTestu;
        s.pomTestPredchoziOdp = false;
      }

      // Next answer (ArrowRight)
      if (k('ArrowRight')) s.pomTestDalsiOdp = true;
      if (!k('ArrowRight') && s.pomTestDalsiOdp) {
        s.OdpovedVTestu = Math.min(3, s.OdpovedVTestu + 1);
        s['Odpoved_ULOZ_ota' + s.OtazkaVTestu] = s.OdpovedVTestu;
        s.pomTestDalsiOdp = false;
      }

      // Submit test (Enter)
      if (k('Enter')) s.pomEnter = true;
      if (!k('Enter') && s.pomEnter) {
        s.pomEnter = false;
        const map = { 1: 'a', 2: 'b', 3: 'c' };
        s.TEST_ODP_1 = map[s.Odpoved_ULOZ_ota1];
        s.TEST_ODP_2 = map[s.Odpoved_ULOZ_ota2];
        s.TEST_ODP_3 = map[s.Odpoved_ULOZ_ota3];

        const qList = JIMZ.DATA.quiz;
        const ok1 = s.TEST_ODP_1 === qList[s.OtazOdp1].correct;
        const ok2 = s.TEST_ODP_2 === qList[s.OtazOdp2].correct;
        const ok3 = s.TEST_ODP_3 === qList[s.OtazOdp3].correct;

        s.pom_Rozhov = (ok1 && ok2 && ok3) ? 83 : 86;
        s.Test_Vykreslen = false;
        s.vypni_Klavesy = false;
      }
    },

    draw: function (s) {
      const r = JIMZ.renderer;
      const qIndex = s.OtazkaVTestu === 1 ? s.OtazOdp1 : (s.OtazkaVTestu === 2 ? s.OtazOdp2 : s.OtazOdp3);
      const item = JIMZ.DATA.quiz[qIndex];

      r.setDrawWidth(7);
      r.setFontOptions(10, '#000000');
      r.setFillColor('rgb(115,161,99)');
      r.drawRoundedBox(145, 100, 900, 650, 10, 10);

      r.setFontOptions(30, 'rgb(127,127,127)');
      r.drawText(282, 114, 'T E S T  ze  V Š E H O !!!');
      r.setFontOptions(30, 'rgb(221,72,39)');
      r.drawText(280, 112, 'T E S T  ze  V Š E H O !!!');

      r.setFontOptions(10, '#000000');
      r.setFillColor('rgb(223,223,222)');
      r.drawRoundedBox(200, 170, 845, 500, 10, 10);

      r.setFontOptions(16, '#000000');
      r.drawText(210, 180, 'Otázka ' + s.OtazkaVTestu + '/3:');

      r.setFontOptions(13, '#000000');
      const ctx = r.getCanvas().getContext('2d');
      ctx.font = Math.round(13 * (96 / 72)) + 'px Arial, sans-serif';
      drawWrapped(r, 230, 250, item.question, 585, 26);

      const answers = [
        { idx: 1, label: 'Odpověď A:', text: item.a, x1: 200, x2: 401 },
        { idx: 2, label: 'Odpověď B:', text: item.b, x1: 421, x2: 623 },
        { idx: 3, label: 'Odpověď C:', text: item.c, x1: 643, x2: 845 }
      ];

      for (let i = 0; i < answers.length; i++) {
        const ans = answers[i];
        r.setFontOptions(10, '#000000');
        r.setFillColor(s.OdpovedVTestu === ans.idx ? '#ffff00' : 'rgb(223,223,222)');
        r.drawRoundedBox(ans.x1, 520, ans.x2, 620, 10, 10);
        r.setFontOptions(12, '#000000');
        r.drawText(ans.x1 + 5, 525, ans.label);
        r.setFontOptions(10, '#000000');
        ctx.font = Math.round(10 * (96 / 72)) + 'px Arial, sans-serif';
        drawWrapped(r, ans.x1 + 15, 550, ans.text, (ans.x2 - ans.x1) - 24, 18);
      }

      r.setFontOptions(8.5, '#ff0000');
      r.drawText(155, 628, '!!! Další otázka-Šipka Dolů :: Předchozí otázka-Šipka Nahoru :: Výběr odpovědi-Šipky Vlevo/Vpravo :: Odevzdat test - Enter !!!');
      r.setFontOptions(10, '#000000');
    }
  };
})(window.JIMZ = window.JIMZ || {});
