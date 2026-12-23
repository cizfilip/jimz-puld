(function (JIMZ) {
  'use strict';

  JIMZ.bonusQuest = {
    draw: function (s) {
      const r = JIMZ.renderer;

      if (s.VykrBonSpirala) {
        r.blt('bon_spirala', 420, 200, 65, 31);
      }
      if (s.VykrBonLomikamen) {
        r.blt('bon_lomikamen', 750, 400, 76, 33);
      }
      if (s.VykrBonHnedObdel) {
        r.blt('bon_hnedobdel', 550, 350, 54, 75);
      }
      if (s.VykrBonTyrTrojuhel) {
        r.blt('bon_trojuhel', 900, 550, 47, 56);
      }
      if (s.VykrBonHvezda) {
        r.blt('bon_hvezda', 760, 150, 122, 122);
      }

      if (s.ZobrInventsPredmety) {
        if (s.Predmety_ZobrVSE) {
          r.setDrawWidth(8);
          r.setFontOptions(10, '#000000');
          r.setFillColor('rgb(223,223,222)');
          r.drawRoundedBox(550, 10, 780, 107, 50, 30);
          r.setFontOptions(16, 'rgb(98,180,133)');
          r.drawText(570, 15, 'Předměty:');
          r.setFontOptions(10, '#000000');
          r.blt('bon_vsechno', 680, 20, 85, 69);
        } else {
          r.setDrawWidth(8);
          r.setFontOptions(10, '#000000');
          r.setFillColor('rgb(223,223,222)');
          r.drawRoundedBox(320, 10, 780, 107, 50, 30);
          r.setFontOptions(16, 'rgb(98,180,133)');
          r.drawText(340, 15, 'Předměty:');
          r.setFontOptions(10, '#000000');
          if (!s.VykrBonSpirala) {
            r.blt('bon_spirala', 445, 40, 65, 31);
          }
          if (!s.VykrBonHnedObdel) {
            r.blt('bon_hnedobdel', 530, 20, 54, 75);
          }
          if (!s.VykrBonLomikamen) {
            r.blt('bon_lomikamen', 604, 40, 76, 33);
          }
          if (!s.VykrBonTyrTrojuhel) {
            r.blt('bon_trojuhel', 700, 30, 47, 56);
          }
        }
      }
    },

    drawPanNervozni: function (s) {
      const r = JIMZ.renderer;
      s.AnimTimNervozni++;
      if (s.AnimTimNervozni >= 1 && s.AnimTimNervozni <= 250) {
        r.blt('pan_11', 51, 247, 210, 381);
      } else if (s.AnimTimNervozni >= 251 && s.AnimTimNervozni <= 350) {
        r.blt('pan_07', 53, 247, 178, 381);
      } else if (s.AnimTimNervozni >= 351 && s.AnimTimNervozni <= 450) {
        r.blt('pan_08', 53, 247, 178, 381);
        if (s.AnimTimNervozni === 450) s.AnimTimNervozni = 0;
      }
    },

    updatePickups: function (s) {
      if (!s.VykresliBonusPredmety) return;

      if (s.SprX > 340 && s.SprX < 490 && s.SprY > 190 && s.SprY < 210 && s.VykrBonSpirala) {
        s.ZobrInventsPredmety = true;
        s.VykrBonSpirala = false;
      }
      if (s.SprX > 670 && s.SprX < 831 && s.SprY > 390 && s.SprY < 410 && s.VykrBonLomikamen) {
        s.ZobrInventsPredmety = true;
        s.VykrBonLomikamen = false;
      }
      if (s.SprX > 470 && s.SprX < 609 && s.SprY > 340 && s.SprY < 360 && s.VykrBonHnedObdel) {
        s.ZobrInventsPredmety = true;
        s.VykrBonHnedObdel = false;
      }
      if (s.SprX > 820 && s.SprX < 952 && s.SprY > 470 && s.SprY < 600 && s.VykrBonTyrTrojuhel) {
        s.ZobrInventsPredmety = true;
        s.VykrBonTyrTrojuhel = false;
      }

      if (
        !s.VykrBonSpirala &&
        !s.VykrBonLomikamen &&
        !s.VykrBonHnedObdel &&
        !s.VykrBonTyrTrojuhel &&
        !s.ZobrHvezduJenJednou
      ) {
        s.VykrBonHvezda = true;
        s.ZobrHvezduJenJednou = true;
      }

      if (s.SprX > 700 && s.SprX < 887 && s.SprY > 150 && s.SprY < 200 && !s.mSkok_vyskok) {
        if (s.VykrBonHvezda) {
          s.pom_Rozhov = 115;
          s.JakaOdpoved = 1;
          s.Rozhovor = true;
          s.vypni_Klavesy = true;
          s.Neni_Je_Noha = false;
          s.Predmety_ZobrVSE = true;
          s.VykrBonHvezda = false;
        }
      }

      this.draw(s);
    }
  };
})(window.JIMZ = window.JIMZ || {});
