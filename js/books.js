(function (JIMZ) {
  'use strict';

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  JIMZ.books = {
    draw: function (s) {
      const r = JIMZ.renderer;

      if (s.Kniha1 && s.Kniha_Stranka >= 1 && s.Kniha_Stranka <= 8) {
        r.blt('kniha1_str' + pad2(s.Kniha_Stranka), 145, 100, 747, 556);
        if (s.Kniha_Stranka === 8) s.Kniha1_Prectena = true;
      }

      if (s.Kniha2 && s.Kniha_Stranka >= 1 && s.Kniha_Stranka <= 5) {
        r.blt('kniha2_str' + pad2(s.Kniha_Stranka), 145, 100, 747, 556);
        if (s.Kniha_Stranka === 5) s.Kniha2_Prectena = true;
      }

      if (s.Kniha3 && s.Kniha_Stranka >= 1 && s.Kniha_Stranka <= 8) {
        r.blt('kniha3_str' + pad2(s.Kniha_Stranka), 145, 100, 747, 556);
        if (s.Kniha_Stranka === 8) s.Kniha3_Prectena = true;
      }

      if (s.Kniha1_Prectena && s.Kniha2_Prectena && s.Kniha3_Prectena) {
        s.pom_Rozhov = 75;
      }
    }
  };
})(window.JIMZ = window.JIMZ || {});
