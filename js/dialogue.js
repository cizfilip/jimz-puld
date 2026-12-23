(function (JIMZ) {
  'use strict';

  function mluv(kdo, co, krici, line) {
    const r = JIMZ.renderer;
    const dy = (line - 1) * 15;
    r.setFontOptions(10, '#000000');
    if (kdo === 'jimmy') {
      r.drawText(320, 450 + dy, co);
    } else if (kdo === 'pan') {
      r.drawText(krici ? 280 : 35, 180 + dy, co);
    }
  }

  function drawChoiceBox(s, opt1, opt2, title, bx1, by1, bx2, by2, tx, ty) {
    const r = JIMZ.renderer;
    r.setFontOptions(10, '#000000');
    r.drawText(bx1, by1 - 20, title);
    r.setDrawWidth(7);
    r.setFillColor('rgb(223,223,222)');
    r.drawRoundedBox(bx1, by1, bx2, by2, 10, 10);

    r.setFontOptions(10, s.JakaOdpoved === 1 ? '#ffff00' : '#000000');
    r.drawText(tx, ty, opt1);
    r.setFontOptions(10, s.JakaOdpoved === 2 ? '#ffff00' : '#000000');
    r.drawText(tx, ty + 20, opt2);
    r.setFontOptions(10, '#000000');
  }

  function drawPan01(r) {
    r.blt('pan_01', 53, 247, 208, 464);
  }
  function drawPan001(r) {
    r.blt('pan_001', 53, 247, 208, 464);
  }
  function drawPan02(r) {
    r.blt('pan_02', 53, 5, 274, 593);
  }
  function drawSpr(r, s, name, w, h) {
    r.blt(name || 'spr', s.SprX - 48, s.SprY, w || 113, h || 114);
  }

  JIMZ.dialogue = {
    draw: function (s) {
      const r = JIMZ.renderer;
      const isP2 = s.secondPlaythrough;
      const snd = JIMZ.audio;

      switch (s.pom_Rozhov) {
        case 1:
          mluv('pan', 'Vítej žáku!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 2:
          mluv('jimmy', 'V cas neurcity na miste neznamem, dle rozkazu pane', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 3:
          mluv('pan', 'Zřetelně, vojíne Josephe! Zde nejste na sezónní dovolené!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          s.Zvuky_khds = true;
          break;
        case 4:
          mluv('jimmy', 'V čas neurčitý, na místě neznámém, dle rozkazů, páné!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          if (s.Zvuky_khds) {
            snd.play(5);
            s.Zvuky_khds = false;
          }
          break;
        case 5:
          mluv('pan', 'Hmmf..ghhrr..chrch!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 6:
          mluv('pan', 'Tak ty máš být ten zázrak?! Ta naděje seslaná pro nápravu věcí lidských?! Huh?!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          s.Zvuky_kjj = true;
          break;
        case 7:
          mluv('jimmy', 'Páné!', true, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          if (s.Zvuky_kjj) {
            snd.play(6);
            s.Zvuky_kjj = false;
          }
          break;
        case 8:
          mluv('pan', 'Ti zelenáči z CIMG6 o tobě hovořili v megalativech, ale ti by chvalořečili i housenku v koprový omáčce!', true, 1);
          mluv('pan', 'Vyjádřil jsem se jasně, vojíne?!', true, 2);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 9:
          mluv('jimmy', '...', true, 1);
          mluv('jimmy', 'Zcela jasně, páné!', true, 2);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          s.Zvuky_raj_om = true;
          break;
        case 10:
          if (s.Zvuky_raj_om) {
            snd.play(2);
            s.Zvuky_raj_om = false;
          }
          mluv('pan', 'Dost řečí! Chceš-li přežít v džungli, musíš bejt zvíře, stroj, kterýmu všecka pérka šrotujou!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 11:
          mluv('jimmy', 'Páné, jsem rád, že jste se mne ujal právě Vy, páné, je mi čest, páné!', true, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 12:
          mluv('pan', '...', false, 1);
          mluv('pan', 'Dobře chlapče. Teď mi prosím ukaž, co už všechno umíš.', false, 2);
          r.blt('pan_03', 53, 247, 178, 376);
          drawSpr(r, s, 'spr');
          break;
        case 13:
          mluv('jimmy', 'v akademii sem byl nejrychlejsim agentem v pravosmernym behu pane', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 14:
          mluv('pan', 'Slyšel jsem. Ale nevěřím ničemu, co sám nezřím! Běž a přines mi tři Desky vědění!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 15:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 16;
          s.Kniha = 1;
          s.Zobraz_knihu = true;
          break;
        case 16:
          mluv('pan', 'Nějaké otázky, vojíne? Z otvírání huby si soudím, že je něco, co byste mi chtěl říci! Týká se to zadaného úkolu?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 17:
          drawPan01(r);
          drawSpr(r, s, 'spr');
          s.VyberOdpovedi = true;
          drawChoiceBox(s, 'Vše jasné, páné!', '...Smim mluvit pootevrene, pane?', 'Vyberte odpověď:', 320, 420, 610, 480, 330, 430);
          break;
        case 18:
          mluv('jimmy', 'Vše jasné, páné!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 19:
          mluv('pan', 'Tedy vykonejte rozkaz!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 20:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 16;
          break;
        case 21:
          mluv('jimmy', '..smim mluvit pootevrene, pane?', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 22:
          mluv('pan', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr');
          if (isP2) {
            r.blt('kolaloka', 400, 100, 72, 96);
            r.blt('langer', 600, 100, 126, 130);
            r.blt('lunetic', 500, 450, 150, 200);
            r.blt('srdce', 300, 250, 150, 112);
            r.blt('jimz_rek', 800, 470, 212, 253);
            r.blt('always', 800, 50, 173, 167);
            r.blt('almi', 70, 70, 101, 35);
          }
          break;
        case 23:
          mluv('jimmy', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr');
          break;
        case 24:
          mluv('pan', '..Cože?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 25:
          mluv('jimmy', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr');
          break;
        case 26:
          mluv('pan', '..Proč?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 27:
          mluv('jimmy', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr4');
          break;
        case 28:
          mluv('pan', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr4');
          break;
        case 29:
          if (s.Kniha > 3) {
            mluv('jimmy', '..Tak ja bych asi...tu plosinu..', false, 1);
          } else {
            mluv('jimmy', '.. Tak ja asi... ty knihy...pokud dovolite..', false, 1);
          }
          drawPan01(r);
          drawSpr(r, s, 'spr4');
          break;
        case 30:
          mluv('pan', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr');
          break;
        case 31:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 16;
          break;
        case 32:
          s.Inventar_Zobr = false;
          mluv('pan', 'Dobrá, dobrá. Ale úprk jistě není páteří tvých superschopností! Nebo se mýlím?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 33:
          mluv('jimmy', 'Jsem drzitelem cestneho diplomu za 2. místo v pravohornim skoku, pane! Nekde bych ho tu..', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 34:
          mluv('pan', 'To stačí, vojíne! Být druhý znamená vždy smrt, to si zapište za uši!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 35:
          mluv('jimmy', 'Fňuk, brek, brek, brek, fňuk..', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr4_breci', 174, 140);
          break;
        case 36:
          mluv('pan', 'HLAVU VZHŮRU!', false, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr4');
          break;
        case 37:
          mluv('jimmy', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr');
          break;
        case 38:
          mluv('pan', 'Vidíš  tu plošinu..?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          s.Zvuky_bubny = true;
          break;
        case 39:
          mluv('jimmy', 'Ale pane to me chcipni, vzdyt ani sam nas vrchni skokar by nikdy..', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          if (s.Zvuky_bubny) {
            snd.play(1);
            s.Zvuky_bubny = false;
          }
          s.Zvuky_vojine = true;
          break;
        case 40:
          if (s.Zvuky_vojine) {
            snd.play(3);
            s.Zvuky_vojine = false;
          }
          mluv('pan', 'Vojííínééé!!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 41:
          s.rozhovor_AnoNe = false;
          s.pomXUloz = s.SprX;
          JIMZ.jump.animSkok(s);
          break;
        case 42:
          mluv('jimmy', 'Páné, tó býló néúvjéřítélný! Je mi taková čest, že smím s vámi-', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 43:
          mluv('pan', '-to by stačilo.', false, 1);
          mluv('pan', 'Až budeš připraven, budeš při skoku kroutit taková salta, že ti zrudne srágor!', false, 2);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 44:
          mluv('jimmy', 'Puf!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 45:
          mluv('pan', 'Tak a teď vojíne, splň svůj úkol!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 46:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.UzVelkySkok = true;
          if (isP2) {
            s.pom_Rozhov = 100;
            s.PanJeNervozni = true;
            s.Zvuky_piskot = true;
          } else {
            s.pom_Rozhov = 16;
          }
          break;
        case 47:
          s.PanJeNervozni = false;
          s.VykresliBonusPredmety = false;
          s.ZobrInventsPredmety = false;
          s.VykrBonSpirala = false;
          s.VykrBonLomikamen = false;
          s.VykrBonHnedObdel = false;
          s.VykrBonTyrTrojuhel = false;
          s.VykrBonHvezda = false;
          mluv('pan', 'No.. To by celkem šlo... Jenže svaly a mrštnost nejsou VŠE! Jestli chceš obstát ve světě lží, léček a intrik, musíš být vybaven ', false, 1);
          mluv('pan', 'dostatečnými vědomostmi. Nebude to snadné, nebude to hned. Ale až se octneš mezi hyenami, vzpomeneš si na starého kozla..', false, 2);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          s.Zvuky_usi = true;
          break;
        case 48:
          s.Inventar_Zobr = true;
          mluv('pan', 'Zde je VŠE. A Já CHCI, abys to VŠE dostal...', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          if (isP2) {
            r.blt('kral', 650, 450, 300, 225);
          }
          if (s.Zvuky_usi) {
            snd.play(9);
            s.Zvuky_usi = false;
          }
          break;
        case 49:
          mluv('pan', 'SEM', false, 1);
          r.blt('pan_04', 53, 247, 288, 351);
          drawSpr(r, s, 'hlava', 168, 144);
          break;
        case 50:
          mluv('jimmy', 'Ale pane, nestacilo by... vzdyt to se neda..', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 51:
          mluv('pan', 'Vojíne..', false, 1);
          mluv('pan', 'Co myslíš, že je ta čtvercokulatá věc v mé ruce..?', false, 2);
          r.blt('pan_03', 53, 247, 178, 376);
          drawSpr(r, s, 'spr');
          break;
        case 52:
          mluv('jimmy', '...', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr4');
          s.Zvuky_delvita = true;
          break;
        case 53:
          mluv('pan', 'Přesně tak! A jestli okamžitě nesplníš můj rozkaz, tak s tou věcí máchnu, a věř mi,že tu bude přede mnou stát ', true, 1);
          mluv('pan', 'víc, jak jeden Jimmíček!!!', true, 2);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          if (isP2) {
            r.blt('neruda', 650, 400, 211, 300);
          }
          if (s.Zvuky_delvita) {
            snd.play(0);
            s.Zvuky_delvita = false;
          }
          break;
        case 54:
          mluv('pan', 'Až se budeš cítit připraven, přijď za mnou a já si tvé znalosti prověřím.', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 55:
          s.Uz_Muzu_Do_Inv = true;
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 56;
          break;
        case 56:
          mluv('jimmy', '..!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 57:
          mluv('pan', 'Dokud nepročtete celé vědění obsažené ve VŠEM, odmítám s vámi ztrácet čas.', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 58:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 59;
          break;
        case 59:
          mluv('jimmy', '..!!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          s.Zvuky_kral_you = true;
          break;
        case 60:
          mluv('pan', 'A NO   VO JÍ NE..  JEN   PO VÍ DEJ TE. . ', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          if (s.Zvuky_kral_you) {
            snd.play(10);
            s.Zvuky_kral_you = false;
          }
          break;
        case 61:
          mluv('jimmy', '...j-ja.. n-nic... Odpustte..', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 62:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 63;
          break;
        case 63:
          mluv('jimmy', '..!!!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 64:
          mluv('pan', '!!!!!!!!!!!!!!!!!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 65:
          mluv('jimmy', '..!.', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 66:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 67;
          break;
        case 67:
          mluv('jimmy', '..!!!!', false, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 68:
          mluv('pan', 'Ještě jednou se zde objevíte s tou parodií na obličej, co máte na hlavě, a přísahám, že mi zrudne sítnice tak, že se ', true, 1);
          mluv('pan', 'vám to nebude líbit!!!', true, 2);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 69:
          mluv('jimmy', 'A DOST! Je mi jedno, jestli mě rozpůlíte, nebo rozčtvrtíte, páné! Bolí mě ruka, mám poškrábanou nohu ', false, 1);
          mluv('jimmy', 'od toho věčnýho běhání a teď ještě chcete, abych tolik četl! Já už vám na to SERU! Stejně mi to bude v ', false, 2);
          mluv('jimmy', 'plný verzi platný, jako vám ten klacek, když si utíráte PRDEL! A ještě jednu věc vám řeknu…', false, 3);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 70:
          mluv('pan', '?!...!?', false, 1);
          r.blt('pan_05', 53, 247, 355, 509);
          drawSpr(r, s, 'spr');
          break;
        case 71:
          mluv('jimmy', 'KOZÍ KSICHTE!', true, 1);
          r.blt('pan_05', 53, 247, 355, 509);
          drawSpr(r, s, 'spr3');
          break;
        case 72:
          s.rozhovor_AnoNe = false;
          JIMZ.jump.animRozpad(s);
          break;
        case 74:
          s.KONEC = true;
          break;
        case 75:
          s.Uz_Muzu_Do_Inv = false;
          mluv('pan', 'Ano vojíne?', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 76:
          drawPan01(r);
          drawSpr(r, s, 'spr');
          s.VyberOdpovedi = true;
          drawChoiceBox(s, 'Myslím, že už VŠE vím, páné!', 'Trebaze vim mnohe, vim, ze nevim dost..', 'Vyberte odpověď:', 320, 420, 610, 480, 330, 430);
          break;
        case 77:
          mluv('jimmy', 'Trebaze vim mnohe, vim ze nevim dost..', true, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 78:
          mluv('pan', 'Tedy vrať se, až si budeš jist, že víš VŠE!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 79:
          s.Uz_Muzu_Do_Inv = true;
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 75;
          break;
        case 80:
          s.Inventar_Zobr = false;
          mluv('jimmy', 'Myslím, že už VŠE vím, páné!', true, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr3');
          break;
        case 81:
          mluv('pan', 'Uvidíme!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 82:
          drawPan01(r);
          drawSpr(r, s, 'spr');
          s.Test_Vykreslen = true;
          s.vypni_Klavesy = true;
          JIMZ.quiz.draw(s);
          break;
        case 83:
          mluv('pan', 'Brilliant. Nyní jsi připraven vstoupit do skutečného Kraje dobrodružství a záhad! Blahopřeji Ti, Agente Josephe!!', false, 1);
          drawPan001(r);
          drawSpr(r, s, 'spr');
          break;
        case 84:
          s.KONEC = true;
          break;
        case 86:
          mluv('pan', 'Sobí hlavo! Nevím, proč s tebou ztrácím čas! Běž si zpátky k CIMG6 střílet do černochů a skutečnou práci přenech těm, co', true, 1);
          mluv('pan', 'vědí, na jakou stranu se dívat na přechodu! Ty nulo! Ven! VEN!!', true, 2);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 87:
          mluv('jimmy', 'Ti picu lyze kun..', true, 1);
          drawPan01(r);
          drawSpr(r, s, 'spr2');
          break;
        case 88:
          s.KONEC = true;
          break;

        // Playthrough 2 bonus quest branch
        case 100:
          mluv('pan', 'Ah, Jimmy..rád tě vidím.. eh', false, 1);
          r.blt('pan_12', 51, 247, 210, 381);
          drawSpr(r, s, 'spr');
          if (s.Zvuky_piskot) {
            snd.play(8);
            s.Zvuky_piskot = false;
          }
          break;
        case 101:
          mluv('jimmy', 'Je vam dobre, pane..?', true, 1);
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr2');
          break;
        case 102:
          mluv('pan', 'Dobře..děkuju, ehm... nedívá se nikdo, viď?- nedívá, ovšemže nedívá, proč se vlastně ptám, hihi!-No..myslíš, že bys pro mne mohl něco udělat, Jimmy??', false, 1);
          r.blt('pan_12', 51, 247, 210, 381);
          drawSpr(r, s, 'spr');
          break;
        case 103:
          mluv('pan', 'Navíc víš..řekněme.. takový malý bonusový kvestíček...', false, 1);
          r.blt('pan_12', 51, 247, 210, 381);
          drawSpr(r, s, 'spr');
          break;
        case 104:
          mluv('jimmy', 'pane?', true, 1);
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr2');
          break;
        case 105:
          s.VykresliBonusPredmety = true;
          s.SplnilBon_Kvestik = true;
          mluv('pan', 'Myslíš, že bys mi mohl přinést čtyřcípou hvězdu, vykoupanou v hnědých obdélnících, natažených na mahagonovém pérku z tyrkysového jehlanu a zavolat z plošiny: ', false, 1);
          mluv('pan', 'Hlluhrá svého drruhra Brrum!!!     ?', false, 2);
          r.blt('pan_13', 53, 247, 178, 381);
          drawSpr(r, s, 'spr');
          break;
        case 106:
          mluv('jimmy', '...', true, 1);
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr3');
          break;
        case 107:
          mluv('pan', '....', false, 1);
          r.blt('pan_06', 53, 247, 178, 381);
          drawSpr(r, s, 'spr');
          break;
        case 108:
          mluv('jimmy', '..odpustte pane, ale...to nedava smysl..', true, 1);
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr2');
          break;
        case 109:
          mluv('pan', 'A podle tebe tahle hra dává smysl, vojíne?!!', true, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 110:
          mluv('jimmy', 'To né, páné! Odpusťté, páné! Provedú, páné!', true, 1);
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr3');
          break;
        case 111:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 150;
          break;
        case 115:
          drawSpr(r, s, 'spr3_bezN');
          r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
          s.VyberOdpovedi = true;
          drawChoiceBox(s, 'Hlluhrá svého drruhra Brrum!!!', 'Páné, cóžé tó mám zvólát?', 'Vyberte, co zařvat:', 500, 150, 725, 210, 510, 160);
          break;
        case 116:
          r.setFontOptions(10, '#000000');
          r.drawText(700, 150, 'Hlluhrá svého drruhra Brrum!!!');
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr3_bezN');
          r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
          break;
        case 117:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SplnilBon_Kvestik = true;
          s.Neni_Je_Noha = true;
          s.pom_Rozhov = 130;
          break;
        case 120:
          r.setFontOptions(10, '#000000');
          r.drawText(700, 150, 'Páné, cóžé tó mám zvólát?');
          JIMZ.bonusQuest.drawPanNervozni(s);
          drawSpr(r, s, 'spr3_bezN');
          r.blt('noha', s.pomXUloz + 26, 585, 18, 31);
          break;
        case 121:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.Neni_Je_Noha = true;
          s.ZobrInventsPredmety = false;
          s.SplnilBon_Kvestik = false;
          s.pom_Rozhov = 47;
          break;
        case 130:
          s.ZobrInventsPredmety = false;
          mluv('pan', '..hnědé obdélníky, tyrkysový jehlan, pérko..k čemu rudý lomikámen?-to si nech… Hvězda  Žlutobarvá! Konečně!! Jak Já se tě, holka, nahledal!..no ty seš krásná, pojď ', false, 1);
          mluv('pan', 'k Pánovi..', false, 2);
          r.blt('pan_10', 53, 247, 210, 381);
          drawSpr(r, s, 'spr');
          s.Zvuky_piskot = true;
          break;
        case 131:
          mluv('pan', 'Ah..tys tu ještě, Jimmy?', false, 1);
          r.blt('pan_09', 53, 247, 178, 381);
          drawSpr(r, s, 'spr');
          if (s.Zvuky_piskot) {
            snd.play(8);
            s.Zvuky_piskot = false;
          }
          break;
        case 132:
          mluv('jimmy', 'Čekám na další úkol, páné!', true, 1);
          r.blt('pan_10', 53, 247, 210, 381);
          drawSpr(r, s, 'spr3');
          break;
        case 133:
          mluv('pan', 'Dobrá,hmm..to už bude asi vše... Můžeš jít!', false, 1);
          r.blt('pan_09', 53, 247, 178, 381);
          drawSpr(r, s, 'spr');
          break;
        case 134:
          mluv('jimmy', '! Skutečně? Mohu odejít? Odejít do skutečného Světa dobrodružství a záhad?!', true, 1);
          r.blt('pan_10', 53, 247, 210, 381);
          drawSpr(r, s, 'spr3');
          break;
        case 135:
          mluv('pan', 'Jistě, jistě.. A měj se tam..hezky!', false, 1);
          r.blt('pan_09', 53, 247, 178, 381);
          drawSpr(r, s, 'spr');
          break;
        case 136:
          mluv('pan', 'Velmi zajímavé..', false, 1);
          r.blt('pan_10', 53, 247, 210, 381);
          drawSpr(r, s, 'spr');
          break;
        case 137:
          s.KONEC = true;
          break;
        case 150:
          mluv('pan', 'Hvězdu!!!', false, 1);
          drawPan02(r);
          drawSpr(r, s, 'spr');
          break;
        case 151:
          s.Rozhovor = false;
          s.vypni_Klavesy = false;
          s.SprX = 400;
          s.pom_Rozhov = 150;
          break;
        default:
          break;
      }
    }
  };
})(window.JIMZ = window.JIMZ || {});
