(function (JIMZ) {
  'use strict';

  const STORAGE_KEY = 'jimz_puld_playthrough2';

  JIMZ.SCREEN_W = 1024;
  JIMZ.SCREEN_H = 768;
  JIMZ.STEP = 3;

  JIMZ.isSecondPlaythrough = function () {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === '1';
    } catch (_) {
      return Boolean(JIMZ._memoryPlaythrough2);
    }
  };

  JIMZ.setSecondPlaythrough = function (enabled) {
    JIMZ._memoryPlaythrough2 = Boolean(enabled);
    try {
      if (enabled) {
        window.localStorage.setItem(STORAGE_KEY, '1');
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {
      // Ignore storage errors (e.g., restricted file:// contexts)
    }
  };

  JIMZ.createInitialState = function () {
    return {
      running: false,
      exitprogram: false,

      // Timers
      AnimationTimer: 0,
      AnimationTimer2: -1,
      AnimationTimer3: -1,
      AnimTimOtoc: 0,
      AnimTimOtoc2: 0,
      AnimTimUVOD: 0,
      AnimTimKONEC: 0,
      AnimTimSkok_odraz: 0,
      AnimTimAnim_skok: 0,
      AnimTimAnim_rozpad: 0,
      AnimTimAnim_rozpad2: 0,
      AnimTimNervozni: 0,

      // Positions & world geometry
      SprX: 500,
      SprY: 500,
      SprX_Pan: 53,
      pomSprY_Mec: 500,
      pomXUloz: 0,
      pomY1: 175,
      pomX1: 680,
      pomX2: 1200,
      pomYzem: 500,
      pomYPlosina: 0,
      SkokPom: 0,

      // Intro / Ending
      UVOD: true,
      ESC_preskocUvod: true,
      pom_PrejdiTextX: 0,
      pomZbytek: 0,
      pomJakyObrChozeni: 1,
      KONEC: false,
      Konec_obrazovka: 1,
      Konec_Dotaz: false,
      Konec_AnoNe: 1,
      pomKonec_L: false,
      pomKonec_P: false,
      pomKonec_Enter: false,
      pom_ESC: false,

      // Movement & jumping
      mGoLeft: false,
      mGoRight: false,
      mSkok: false,
      mSkok_odraz: false,
      mSkok_vyskok: false,
      Neni_Je_Noha: false,
      pomMezernik: false,
      UzVelkySkok: false,
      UzVyskocilNaPlos: false,

      // Dialogue
      rozhovor_AnoNe: false,
      Rozhovor: false,
      vypni_Klavesy: true,
      pom_Rozhov: 1,
      pom_roz_dalsi: false,
      VyberOdpovedi: false,
      pomVyberOdp_NAH: false,
      pomVyberOdp_DOL: false,
      JakaOdpoved: 1,

      // Books & Inventory
      Kniha: 0,
      Zobraz_knihu: false,
      knihy_Sebrany: false,
      Inventar_Zobr: false,
      Inventar_Aktiv: false,
      Inventar_Vyber: 1,
      Uz_Muzu_Do_Inv: false,
      pomInventar_Vyber_L: false,
      pomInventar_Vyber_P: false,
      Kniha1: false,
      Kniha2: false,
      Kniha3: false,
      Kniha_Stranka: 1,
      pomKniha_str_P: false,
      pomKniha_str_L: false,
      Kniha1_Prectena: false,
      Kniha2_Prectena: false,
      Kniha3_Prectena: false,

      // Quiz
      Test_Vykreslen: false,
      pomTestDalsiOta: false,
      pomTestPredchoziOta: false,
      pomTestDalsiOdp: false,
      pomTestPredchoziOdp: false,
      OtazkaVTestu: 1,
      OdpovedVTestu: 1,
      Odpoved_ULOZ_ota1: 1,
      Odpoved_ULOZ_ota2: 1,
      Odpoved_ULOZ_ota3: 1,
      TEST_ODP_1: '',
      TEST_ODP_2: '',
      TEST_ODP_3: '',
      pomEnter: false,
      OtazOdp1: 0,
      OtazOdp2: 0,
      OtazOdp3: 0,

      // Disintegration props
      pomRozpadRuka1: 20,
      pomRozpadRuka2: 20,
      pomRozpadNohy: 20,
      pomRozpadHrebinek: 20,

      // Bonus quest
      VykresliBonusPredmety: false,
      VykrBonSpirala: true,
      VykrBonLomikamen: true,
      VykrBonHnedObdel: true,
      VykrBonTyrTrojuhel: true,
      VykrBonHvezda: false,
      SplnilBon_Kvestik: false,
      ZobrHvezduJenJednou: false,
      Predmety_ZobrVSE: false,
      ZobrInventsPredmety: false,
      PanJeNervozni: false,

      // Secrets / Easter eggs
      ZobrazMysku: false,
      Zobraz_Kachna_Ctvrtnicek: false,
      Zobraz_Kachna_Pernik: false,

      // Sound one-shot flags (Option A: all 11 sounds enabled in both playthroughs!)
      Zvuky_jimzpuld: false,
      Zvuky_bubny: false,
      Zvuky_end: true,
      Zvuky_raj_om: false,
      Zvuky_vojine: false,
      Zvuky_delvita: false,
      Zvuky_khds: false,
      Zvuky_kjj: false,
      Zvuky_pani_ch: true,
      Zvuky_piskot: false,
      Zvuky_usi: false,
      Zvuky_kral_you: false,

      // Novelty text-typing control sequences
      RIGHT_R: false,
      RIGHT_I: false,
      RIGHT_G: false,
      RIGHT_H: false,
      RIGHT_T: false,
      HALT_H: false,
      HALT_A: false,
      HALT_L: false,
      HALT_T: false,
      CHOD_C: false,
      CHOD_H: false,
      CHOD_O: false,
      CHOD_D: false,
      SKOC_S: false,
      SKOC_K: false,
      SKOC_O: false,
      SKOC_C: false,
      SPACE_S: false,
      SPACE_P: false,
      SPACE_A: false,
      SPACE_C: false,
      SPACE_E: false,
      RIGHT_HALT_pom: false,
      Pomoc_Ovladani: '',

      // Snapshot of playthrough mode for current session
      secondPlaythrough: JIMZ.isSecondPlaythrough()
    };
  };

  JIMZ.state = JIMZ.createInitialState();

  JIMZ.resetControlsExcept = function (s, keep) {
    if (keep !== 'halt') {
      s.HALT_H = false;
      s.HALT_A = false;
      s.HALT_L = false;
      s.HALT_T = false;
    }
    if (keep !== 'right2') {
      s.RIGHT_R = false;
      s.RIGHT_I = false;
      s.RIGHT_G = false;
      s.RIGHT_H = false;
      s.RIGHT_T = false;
    }
    if (keep !== 'chod') {
      s.CHOD_C = false;
      s.CHOD_H = false;
      s.CHOD_O = false;
      s.CHOD_D = false;
    }
    if (keep !== 'skoc') {
      s.SKOC_S = false;
      s.SKOC_K = false;
      s.SKOC_O = false;
      s.SKOC_C = false;
    }
    if (keep !== 'space2') {
      s.SPACE_S = false;
      s.SPACE_P = false;
      s.SPACE_A = false;
      s.SPACE_C = false;
      s.SPACE_E = false;
    }
  };
})(window.JIMZ = window.JIMZ || {});
