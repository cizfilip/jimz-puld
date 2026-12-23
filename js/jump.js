(function (JIMZ) {
  'use strict';

  function frameIndex80(t) {
    // Maps ticks 1..80 -> animation frame pattern 1,2,3,2,1,4,5,4
    if (t <= 10) return 1;
    if (t <= 20) return 2;
    if (t <= 30) return 3;
    if (t <= 40) return 2;
    if (t <= 50) return 1;
    if (t <= 60) return 4;
    if (t <= 70) return 5;
    return 4;
  }

  JIMZ.jump = {
    animRozpad: function (s) {
      const r = JIMZ.renderer;
      s.AnimTimAnim_rozpad++;
      s.SprX_Pan += 2;

      if (s.SprX_Pan > 220 && s.SprX_Pan < 226) s.pomRozpadRuka1 = s.SprX_Pan;
      if (s.SprX_Pan > 391 && s.SprX_Pan < 397) s.pomRozpadRuka2 = s.SprX_Pan;
      if (s.SprX_Pan > 562 && s.SprX_Pan < 568) s.pomRozpadNohy = s.SprX_Pan;
      if (s.SprX_Pan > 777 && s.SprX_Pan < 783) s.pomRozpadHrebinek = s.SprX_Pan;

      const f = frameIndex80(s.AnimTimAnim_rozpad);
      const px = s.SprX_Pan;

      if (px >= 53 && px <= 885) {
        let speech = 'Kozí ksicht...';
        let panSprite = '';
        let showR1 = false;
        let showR2 = false;
        let showNohy = false;
        let showHreb = false;

        if (px <= 223) {
          speech = 'DOST...';
          panSprite = 'pan_r_vse0' + f;
        } else if (px <= 394) {
          speech = 'SERU...';
          panSprite = (f === 1 ? 'pan_r_vse01' : 'pan_r_bezr0' + f);
          showR1 = true;
        } else if (px <= 565) {
          speech = 'SERU...';
          panSprite = 'pan_r_bezrr0' + f;
          showR1 = true;
          showR2 = true;
        } else if (px <= 780) {
          speech = 'Kozí ksicht...';
          const nFrame = (f === 3 || f === 5 || (s.AnimTimAnim_rozpad > 30 && s.AnimTimAnim_rozpad <= 40) || (s.AnimTimAnim_rozpad > 70)) ? '02' : '01';
          panSprite = 'pan_r_bezrrn' + nFrame;
          showR1 = true;
          showR2 = true;
          showNohy = true;
        } else {
          speech = 'Kozí ksicht...';
          const hFrame = (f === 3 || f === 5 || (s.AnimTimAnim_rozpad > 30 && s.AnimTimAnim_rozpad <= 40) || (s.AnimTimAnim_rozpad > 70)) ? '02' : '01';
          panSprite = 'pan_r_bezrrnh' + hFrame;
          showR1 = true;
          showR2 = true;
          showNohy = true;
          showHreb = true;
        }

        r.setFontOptions(10, '#000000');
        r.drawText(px, 220, speech);
        r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
        r.blt(panSprite, px, 247, 137, 357);
        if (showR1) r.blt('ruka1', s.pomRozpadRuka1, 650, 141, 85);
        if (showR2) r.blt('ruka2', s.pomRozpadRuka2, 650, 135, 95);
        if (showNohy) r.blt('nohy', s.pomRozpadNohy, 600, 210, 129);
        if (showHreb) r.blt('hrebinek', s.pomRozpadHrebinek, 680, 24, 28);
        r.blt('mec', 80, 640, 233, 57);
      }

      if (s.AnimTimAnim_rozpad >= 80) {
        s.AnimTimAnim_rozpad = 0;
      }

      if (px > 885) {
        s.AnimTimAnim_rozpad2++;
        const t2 = s.AnimTimAnim_rozpad2;

        if (t2 <= 99) {
          s.pomSprY_Mec -= 5;
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_bezrrnh01', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('mec2', 95, s.pomSprY_Mec, 57, 233);
        } else if (t2 <= 108) {
          s.pomSprY_Mec += 5;
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_bezrrnh01', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('mec3', 95, s.pomSprY_Mec, 57, 233);
        } else if (t2 <= 160) {
          r.blt('mec3', 95, s.pomSprY_Mec, 57, 233);
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_rozsekbok01', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('oko', 120, 680, 10, 22);
        } else if (t2 <= 230) {
          r.blt('mec3', 95, s.pomSprY_Mec, 57, 233);
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_rozsekpred01', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('oko', 120, 680, 10, 22);
        } else if (t2 <= 500) {
          r.blt('mec3', 95, s.pomSprY_Mec, 57, 233);
          r.setFontOptions(10, '#000000');
          r.drawText(50, s.pomSprY_Mec - 20, 'Už tě nemám, co naučit, vojíne. Od teď už jsi připraven na vstup do skutečného světa záhad.');
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_rozsekpred02', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('oko', 120, 680, 10, 22);
        } else if (t2 <= 580) {
          r.blt('spr', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_rozsekjentelo', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('oko', 120, 680, 10, 22);
          r.blt('pan_r_rozsekhlavasmec', 130, 600, 291, 144);
        } else if (t2 <= 830) {
          r.setFontOptions(10, '#000000');
          r.drawText(320, 450, 'Jé, páné, děkuju, páné! Děkuji za všechno a nashledanou!');
          r.blt('spr3', s.SprX - 48, s.SprY, 113, 114);
          r.blt('pan_r_rozsekjentelo', 53, 247, 137, 357);
          drawParts(r, s);
          r.blt('oko', 120, 680, 10, 22);
          r.blt('pan_r_rozsekhlavasmec', 130, 600, 291, 144);
        } else {
          s.rozhovor_AnoNe = true;
          s.pom_Rozhov = 74;
        }
      }
    },

    animSkok: function (s) {
      const r = JIMZ.renderer;
      s.AnimTimAnim_skok++;
      const t = s.AnimTimAnim_skok;

      if (t <= 10) {
        r.blt('spr_p3', s.SprX, s.SprY, 74, 116);
      } else if (t <= 20) {
        r.blt('spr_so_01', s.SprX, s.SprY, 74, 116);
      } else if (t <= 30) {
        r.blt('spr_so_02', s.SprX, s.SprY, 74, 116);
      } else if (t <= 40) {
        r.blt('spr_so_03', s.SprX, s.SprY, 74, 116);
      } else if (t <= 49) {
        r.blt('spr_so_04', s.SprX, s.SprY, 74, 116);
      } else if (t <= 95) {
        s.SprY -= 8;
        r.blt('telo', s.SprX, s.SprY, 70, 87);
        r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
      } else if (t <= 104) {
        r.blt('telo', s.SprX, s.SprY, 70, 87);
        r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
      } else {
        s.SprY += 8;
        r.blt('telo', s.SprX, s.SprY, 70, 87);
        r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
        if (s.SprY >= 500) {
          s.SprY = 500;
          s.rozhovor_AnoNe = true;
          s.pom_Rozhov = 42;
        }
      }
      r.blt('pan_01', 53, 247, 208, 464);
    },

    skokOdraz: function (s) {
      const r = JIMZ.renderer;
      s.AnimTimSkok_odraz++;
      const t = s.AnimTimSkok_odraz;

      if (t <= 10) {
        r.blt('spr_p3', s.SprX, s.SprY, 74, 116);
      } else if (t <= 20) {
        r.blt('spr_so_01', s.SprX, s.SprY, 74, 116);
      } else if (t <= 30) {
        r.blt('spr_so_02', s.SprX, s.SprY, 74, 116);
      } else if (t <= 40) {
        r.blt('spr_so_03', s.SprX, s.SprY, 74, 116);
      } else if (t <= 50) {
        r.blt('spr_so_04', s.SprX, s.SprY, 74, 116);
      } else {
        s.mSkok_vyskok = true;
        s.AnimationTimer2 = -1;
        s.AnimationTimer3 = -1;
        s.SkokPom = 1000;
        s.Neni_Je_Noha = true;
        s.pomXUloz = s.SprX;
        s.mSkok_odraz = false;
        s.AnimTimSkok_odraz = 0;
      }
    },

    skok1: function (s) {
      s.AnimationTimer2++;
      const t = s.AnimationTimer2;
      if (t >= 0 && t <= 45) {
        s.SprY -= 4;
      } else if (t >= 55 && t <= 300) {
        s.SprY += 4;
      }
    },

    skok2: function (s) {
      s.AnimationTimer3++;
      const t = s.AnimationTimer3;
      if (t >= 0 && t <= 45) {
        s.SprY -= 8;
      } else if (t >= 55 && t <= 300) {
        s.SprY += 8;
      }
    }
  };

  function drawParts(r, s) {
    r.blt('ruka1', s.pomRozpadRuka1, 650, 141, 85);
    r.blt('ruka2', s.pomRozpadRuka2, 650, 135, 95);
    r.blt('nohy', s.pomRozpadNohy, 600, 210, 129);
    r.blt('hrebinek', s.pomRozpadHrebinek, 680, 24, 28);
  }
})(window.JIMZ = window.JIMZ || {});
