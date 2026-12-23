(function (JIMZ) {
  'use strict';

  JIMZ.inventory = {
    draw: function (s) {
      const r = JIMZ.renderer;
      r.blt('inventar', 786, 5, 234, 98);

      if (s.Inventar_Aktiv) {
        r.blt('inventar_s', 780, 0, 244, 109);
        r.setFontOptions(7, '#000000');
        r.drawText(786, 110, 'Šipkami vyberte knihu vědění :: Entrem potvrďte výběr');
        r.setFontOptions(10, '#000000');

        if (s.Inventar_Vyber === 1) {
          r.blt('vse_s', 837, 42, 29, 42);
        } else if (s.Inventar_Vyber === 2) {
          r.blt('vse_s', 887, 42, 29, 42);
        } else if (s.Inventar_Vyber === 3) {
          r.blt('vse_s', 937, 42, 29, 42);
        }
      }

      if (s.Kniha === 2) {
        r.blt('vse1_in', 840, 45, 23, 36);
      } else if (s.Kniha === 3) {
        r.blt('vse1_in', 840, 45, 23, 36);
        r.blt('vse2_in', 890, 45, 23, 36);
      } else {
        r.blt('vse1_in', 840, 45, 23, 36);
        r.blt('vse2_in', 890, 45, 23, 36);
        r.blt('vse3_in', 940, 45, 24, 36);
      }
    },

    drawQuitDialog: function (s) {
      const r = JIMZ.renderer;
      r.setDrawWidth(7);
      r.setFontOptions(10, '#000000');
      r.setFillColor('rgb(221,72,39)');
      r.drawRoundedBox(250, 220, 810, 520, 10, 10);

      r.setFontOptions(30, 'rgb(127,127,127)');
      r.drawText(282, 252, 'Opravdu chcete ukončit hru?');
      r.setFontOptions(30, '#000000');
      r.drawText(280, 250, 'Opravdu chcete ukončit hru?');

      if (s.Konec_AnoNe === 1) {
        r.setFontOptions(10, '#000000');
        r.setFillColor('#ffff00');
        r.drawRoundedBox(330, 380, 485, 480, 10, 10);
      } else {
        r.setFontOptions(10, '#000000');
        r.setFillColor('#ffff00');
        r.drawRoundedBox(580, 380, 695, 480, 10, 10);
      }

      r.setFontOptions(40, '#000000');
      r.drawText(350, 400, 'ANO');
      r.drawText(600, 400, 'NE');
      r.setFontOptions(10, '#000000');
    }
  };
})(window.JIMZ = window.JIMZ || {});
