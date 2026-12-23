(function (JIMZ) {
  'use strict';

  const keys = Object.create(null);

  const PREVENT_DEFAULT_CODES = new Set([
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Space',
    'PageDown',
    'F12'
  ]);

  function onKeyDown(e) {
    if (!JIMZ.state.running) return;
    // Allow modal buttons to work when a DOM modal is visible
    const helpModal = document.getElementById('help-modal');
    if (helpModal && !helpModal.classList.contains('hidden')) {
      if (e.code === 'Escape') {
        helpModal.classList.add('hidden');
      }
      return;
    }

    if (PREVENT_DEFAULT_CODES.has(e.code)) {
      e.preventDefault();
    }
    keys[e.code] = true;
  }

  function onKeyUp(e) {
    keys[e.code] = false;
  }

  function onBlur() {
    clearAll();
  }

  function clearAll() {
    const names = Object.keys(keys);
    for (let i = 0; i < names.length; i++) {
      keys[names[i]] = false;
    }
  }

  JIMZ.input = {
    init: function () {
      window.addEventListener('keydown', onKeyDown, { passive: false });
      window.addEventListener('keyup', onKeyUp);
      window.addEventListener('blur', onBlur);
    },

    isDown: function (code) {
      return Boolean(keys[code]);
    },

    clear: clearAll,

    // Mirrors mMain.bas KeySub() faithfully
    update: function (s, callbacks) {
      const k = this.isDown;
      const isP2 = s.secondPlaythrough;

      // ESC handling
      if (k('Escape')) {
        s.pom_ESC = true;
      }
      if (!k('Escape') && s.pom_ESC) {
        if (s.Kniha1 || s.Kniha2 || s.Kniha3) {
          s.Kniha1 = false;
          s.Kniha2 = false;
          s.Kniha3 = false;
          s.vypni_Klavesy = false;
          s.pom_ESC = false;
        } else if (s.ESC_preskocUvod) {
          s.vypni_Klavesy = false;
          s.UVOD = false;
          s.ESC_preskocUvod = false;
          s.pom_ESC = false;
        } else if (s.KONEC && s.Konec_obrazovka === 1) {
          s.Konec_obrazovka = 2;
          s.pom_ESC = false;
        } else if (s.KONEC && s.Konec_obrazovka === 2) {
          s.pom_ESC = false;
          if (callbacks && callbacks.onExitToMenu) callbacks.onExitToMenu();
          return;
        } else {
          s.Konec_AnoNe = 2;
          s.Konec_Dotaz = true;
          s.pom_ESC = false;
        }
      }

      // F12 secret background (Bob's honey...)
      if (k('F12')) {
        s.ZobrazMysku = true;
        s.vypni_Klavesy = true;
      } else if (s.ZobrazMysku) {
        s.ZobrazMysku = false;
        s.vypni_Klavesy = false;
      }

      // Quit confirmation dialog controls
      if (s.Konec_Dotaz) {
        if (k('ArrowLeft')) s.pomKonec_L = true;
        if (!k('ArrowLeft') && s.pomKonec_L) {
          s.Konec_AnoNe = Math.max(1, s.Konec_AnoNe - 1);
          s.pomKonec_L = false;
        }

        if (k('ArrowRight')) s.pomKonec_P = true;
        if (!k('ArrowRight') && s.pomKonec_P) {
          s.Konec_AnoNe = Math.min(2, s.Konec_AnoNe + 1);
          s.pomKonec_P = false;
        }

        if (k('Enter')) s.pomKonec_Enter = true;
        if (!k('Enter') && s.pomKonec_Enter) {
          s.pomKonec_Enter = false;
          if (s.Konec_AnoNe === 1) {
            if (callbacks && callbacks.onExitToMenu) callbacks.onExitToMenu();
            return;
          }
          if (s.Konec_AnoNe === 2) {
            s.Konec_Dotaz = false;
          }
        }
        return;
      }

      if (s.KONEC) return;

      // Inventory activation & browsing (Left Shift + Arrows)
      if (!s.Kniha1 && !s.Kniha2 && !s.Kniha3 && s.Inventar_Zobr && s.Uz_Muzu_Do_Inv && !s.Test_Vykreslen) {
        if (k('ShiftLeft')) {
          s.Inventar_Aktiv = true;
          s.vypni_Klavesy = true;
          s.mGoRight = false;
        } else {
          s.Inventar_Aktiv = false;
          if (!s.Kniha1 && !s.Kniha2 && !s.Kniha3) s.vypni_Klavesy = false;
        }

        if (k('ArrowLeft') && s.Inventar_Aktiv) s.pomInventar_Vyber_L = true;
        if (!k('ArrowLeft') && s.pomInventar_Vyber_L) {
          s.Inventar_Vyber = Math.max(1, s.Inventar_Vyber - 1);
          s.pomInventar_Vyber_L = false;
        }

        if (k('ArrowRight') && s.Inventar_Aktiv) s.pomInventar_Vyber_P = true;
        if (!k('ArrowRight') && s.pomInventar_Vyber_P) {
          s.Inventar_Vyber = Math.min(3, s.Inventar_Vyber + 1);
          s.pomInventar_Vyber_P = false;
        }
      }

      // Turning book pages
      if (k('ArrowRight') && (s.Kniha1 || s.Kniha2 || s.Kniha3)) s.pomKniha_str_P = true;
      if (!k('ArrowRight') && s.pomKniha_str_P) {
        s.Kniha_Stranka++;
        if (s.Kniha1 && s.Kniha_Stranka > 8) s.Kniha_Stranka = 8;
        if (s.Kniha2 && s.Kniha_Stranka > 5) s.Kniha_Stranka = 5;
        if (s.Kniha3 && s.Kniha_Stranka > 8) s.Kniha_Stranka = 8;
        s.pomKniha_str_P = false;
      }

      if (k('ArrowLeft') && (s.Kniha1 || s.Kniha2 || s.Kniha3)) s.pomKniha_str_L = true;
      if (!k('ArrowLeft') && s.pomKniha_str_L) {
        s.Kniha_Stranka = Math.max(1, s.Kniha_Stranka - 1);
        s.pomKniha_str_L = false;
      }

      // Dialogue choice selection
      if (s.VyberOdpovedi) {
        if (k('ArrowUp')) s.pomVyberOdp_NAH = true;
        if (!k('ArrowUp') && s.pomVyberOdp_NAH) {
          s.JakaOdpoved = Math.max(1, s.JakaOdpoved - 1);
          s.pomVyberOdp_NAH = false;
        }

        if (k('ArrowDown')) s.pomVyberOdp_DOL = true;
        if (!k('ArrowDown') && s.pomVyberOdp_DOL) {
          s.JakaOdpoved = Math.min(2, s.JakaOdpoved + 1);
          s.pomVyberOdp_DOL = false;
        }
      }

      // Quiz controls
      if (s.Test_Vykreslen) {
        JIMZ.quiz.handleInput(s, k);
      }

      // Open selected book from inventory
      if (k('Enter') && s.Inventar_Aktiv && s.Uz_Muzu_Do_Inv) {
        if (s.Inventar_Vyber === 1) {
          s.Kniha1 = true;
          s.Kniha2 = false;
          s.Kniha3 = false;
          s.Kniha_Stranka = 1;
        } else if (s.Inventar_Vyber === 2) {
          s.Kniha1 = false;
          s.Kniha2 = true;
          s.Kniha3 = false;
          s.Kniha_Stranka = 1;
        } else if (s.Inventar_Vyber === 3) {
          s.Kniha1 = false;
          s.Kniha2 = false;
          s.Kniha3 = true;
          s.Kniha_Stranka = 1;
        }
      }

      // Advance / start dialogue
      if (s.rozhovor_AnoNe && !s.Neni_Je_Noha && !s.Kniha1 && !s.Kniha2 && !s.Kniha3 && !s.Test_Vykreslen) {
        if (k('Enter')) {
          s.pom_roz_dalsi = true;
          s.RIGHT_R = false;
          s.RIGHT_I = false;
          s.RIGHT_G = false;
          s.RIGHT_H = false;
          s.RIGHT_T = false;
          s.CHOD_C = false;
          s.CHOD_H = false;
          s.CHOD_O = false;
          s.CHOD_D = false;
        }
        if (!k('Enter') && s.pom_roz_dalsi) {
          s.pom_roz_dalsi = false;
          s.VyberOdpovedi = false;
          if (s.Rozhovor) {
            if (s.pom_Rozhov === 76) {
              s.pom_Rozhov = s.JakaOdpoved === 1 ? 80 : 77;
            } else if (s.pom_Rozhov === 17) {
              s.pom_Rozhov = s.JakaOdpoved === 1 ? 18 : 21;
            } else if (s.pom_Rozhov === 115) {
              s.pom_Rozhov = s.JakaOdpoved === 1 ? 116 : 120;
            } else {
              s.pom_Rozhov++;
            }
          } else {
            s.Rozhovor = true;
            s.vypni_Klavesy = true;
          }
        }
      }

      if (s.vypni_Klavesy || s.Rozhovor) return;

      // Duck easter eggs ("Pěchování kachny")
      s.Zobraz_Kachna_Ctvrtnicek = k('ArrowRight') && k('KeyP');
      if (k('PageDown') && k('KeyP')) {
        s.Zobraz_Kachna_Pernik = true;
      } else {
        s.Zobraz_Kachna_Pernik = false;
        s.Zvuky_pani_ch = true;
      }

      // Jumping (both direct Space AND funny typed SKOC / SPACE sequences!)
      if (!s.Neni_Je_Noha) {
        if (k('Space')) {
          s.pomMezernik = true;
          s.mSkok_odraz = true;
        }
        if (!k('Space') && s.pomMezernik) {
          s.mSkok_vyskok = false;
          s.pomMezernik = false;
        }

        // Playthrough 1: S -> K -> O -> C
        if (!isP2) {
          if (k('KeyS')) {
            s.SKOC_S = true;
            s.Pomoc_Ovladani = 'Teď ukazováček na K..(a drž S!)';
            JIMZ.resetControlsExcept(s, 'skoc');
          }
          if (k('KeyK') && s.SKOC_S) {
            s.SKOC_S = false;
            s.SKOC_K = true;
            s.Pomoc_Ovladani = 'Teď prostředníček na O..( pusť S a drž K!)';
          }
          if (k('KeyO') && s.SKOC_K) {
            s.SKOC_K = false;
            s.SKOC_O = true;
            s.Pomoc_Ovladani = 'A nakonec palec na C..( pusť K a drž O!)';
          }
          if (k('KeyC') && s.SKOC_O) {
            s.SKOC_O = false;
            s.SKOC_C = true;
            s.Pomoc_Ovladani = '';
            JIMZ.resetControlsExcept(s, 'skoc');
          }
          if (s.SKOC_C) {
            s.SKOC_S = false;
            s.SKOC_K = false;
            s.SKOC_O = false;
            s.SKOC_C = false;
            s.mSkok_odraz = true;
          }
        } else {
          // Playthrough 2: S -> P -> A -> C -> E
          if (k('KeyS')) {
            s.SPACE_S = true;
            JIMZ.resetControlsExcept(s, 'space2');
            s.Pomoc_Ovladani = 'And now press P..(and hold S!)';
          }
          if (k('KeyP') && s.SPACE_S) {
            s.SPACE_S = false;
            s.SPACE_P = true;
            s.Pomoc_Ovladani = 'And now press A..(unpress S and hold P!)';
          }
          if (k('KeyA') && s.SPACE_P) {
            s.SPACE_P = false;
            s.SPACE_A = true;
            s.Pomoc_Ovladani = 'And now press C..(unpress P and hold A!)';
          }
          if (k('KeyC') && s.SPACE_A) {
            s.SPACE_A = false;
            s.SPACE_C = true;
            s.Pomoc_Ovladani = 'And now press E..(unpress A and hold C!)';
          }
          if (k('KeyE') && s.SPACE_C) {
            s.SPACE_C = false;
            s.SPACE_E = true;
            JIMZ.resetControlsExcept(s, 'space2');
            s.Pomoc_Ovladani = '';
          }
          if (s.SPACE_E) {
            s.SPACE_S = false;
            s.SPACE_P = false;
            s.SPACE_A = false;
            s.SPACE_C = false;
            s.SPACE_E = false;
            s.mSkok_odraz = true;
          }
        }
      }

      // Walking right (direct ArrowRight OR typed CHOD / RIGHT, stopped with HALT)
      if (!s.mSkok_odraz) {
        if (k('ArrowRight')) {
          s.RIGHT_R = false;
          s.RIGHT_I = false;
          s.RIGHT_G = false;
          s.RIGHT_H = false;
          s.RIGHT_T = false;
          s.CHOD_C = false;
          s.CHOD_H = false;
          s.CHOD_O = false;
          s.CHOD_D = false;
          advanceRight(s);
          s.mGoRight = true;
        } else {
          s.mGoRight = false;
        }

        if (isP2) {
          // Playthrough 2: R -> I -> G -> H -> T
          if (k('KeyR')) {
            s.RIGHT_R = true;
            s.Pomoc_Ovladani = 'And now press I..(and hold R!)';
            JIMZ.resetControlsExcept(s, 'right2');
          }
          if (k('KeyI') && s.RIGHT_R) {
            s.RIGHT_R = false;
            s.RIGHT_I = true;
            s.Pomoc_Ovladani = 'And now press G..(unpress R and hold I!)';
          }
          if (k('KeyG') && s.RIGHT_I) {
            s.RIGHT_I = false;
            s.RIGHT_G = true;
            s.Pomoc_Ovladani = 'And now press H..(unpress I and hold G!)';
          }
          if (k('KeyH') && s.RIGHT_G) {
            s.RIGHT_G = false;
            s.RIGHT_H = true;
            s.RIGHT_HALT_pom = true;
            s.Pomoc_Ovladani = 'And now press T..(unpress G and hold H!)';
          }
          if (k('KeyT') && s.RIGHT_H) {
            s.RIGHT_T = true;
            s.RIGHT_H = false;
            s.Pomoc_Ovladani = '';
            JIMZ.resetControlsExcept(s, 'right2');
          }
          if (!k('KeyH')) {
            s.RIGHT_HALT_pom = false;
          }
          if (s.RIGHT_T) {
            advanceRight(s);
            s.mGoRight = true;
          }
        } else {
          // Playthrough 1: C -> H -> O -> D
          if (k('KeyC')) {
            s.CHOD_C = true;
            s.Pomoc_Ovladani = 'Teď prsteníček na H..(a drž C!)';
            JIMZ.resetControlsExcept(s, 'chod');
          }
          if (k('KeyH') && s.CHOD_C) {
            s.CHOD_C = false;
            s.CHOD_H = true;
            s.Pomoc_Ovladani = 'Teď malíček na O..( pusť C a drž H!)';
          }
          if (k('KeyO') && s.CHOD_H) {
            s.CHOD_H = false;
            s.CHOD_O = true;
            s.Pomoc_Ovladani = 'A nakonec ukazováček na D..( pusť H a drž O!)';
          }
          if (k('KeyD') && s.CHOD_O) {
            s.CHOD_O = false;
            s.CHOD_D = true;
            s.Pomoc_Ovladani = '';
            JIMZ.resetControlsExcept(s, 'chod');
          }
          if (s.CHOD_D) {
            advanceRight(s);
            s.mGoRight = true;
          }
        }

        // H -> A -> L -> T stops auto-walking
        if (s.CHOD_D || s.RIGHT_T) {
          if (k('KeyH') && !s.RIGHT_HALT_pom) {
            s.HALT_H = true;
            s.Pomoc_Ovladani = 'Teď palec na A..(a drž H!)';
          }
          if (k('KeyA') && s.HALT_H) {
            s.HALT_H = false;
            s.HALT_A = true;
            s.Pomoc_Ovladani = 'Teď malíček na L..(pusť H a drž A!)';
          }
          if (k('KeyL') && s.HALT_A) {
            s.HALT_A = false;
            s.HALT_L = true;
            s.Pomoc_Ovladani = 'Teď ukazovářek na T..(pusť A a drž L!)';
          }
          if (k('KeyT') && s.HALT_L) {
            s.HALT_L = false;
            s.HALT_T = true;
            s.Pomoc_Ovladani = '';
          }
          if (s.HALT_T) {
            JIMZ.resetControlsExcept(s, '');
            s.mGoRight = false;
          }
        }
      }
    }
  };

  function advanceRight(s) {
    s.SprX += JIMZ.STEP;
    if (s.SprX > 925) {
      if (s.SprY === s.pomYPlosina && !s.SplnilBon_Kvestik) {
        s.pom_Rozhov = 47;
        s.UzVyskocilNaPlos = true;
      }
      s.SprX = 350;
      s.SprY = 500;
      if (s.Kniha === 1 || s.Kniha === 2 || s.Kniha === 3) {
        s.Zobraz_knihu = true;
      }
    }
  }
})(window.JIMZ = window.JIMZ || {});
