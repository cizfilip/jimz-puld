(function (JIMZ) {
  'use strict';

  const images = {};

  JIMZ.assets = {
    images: images,
    loaded: false,

    loadAll: function (onProgress) {
      const manifest = JIMZ.DATA.sprites;
      const keys = Object.keys(manifest);
      const total = keys.length;
      let done = 0;

      return new Promise(function (resolve) {
        if (total === 0) {
          JIMZ.assets.loaded = true;
          resolve();
          return;
        }

        function finishOne(key, img) {
          if (img) {
            images[key] = img;
          }
          done++;
          if (onProgress) {
            onProgress(done, total, key);
          }
          if (done === total) {
            JIMZ.assets.loaded = true;
            resolve();
          }
        }

        for (let i = 0; i < keys.length; i++) {
          const key = keys[i];
          const entry = manifest[key];
          const img = new Image();
          img.onload = function () {
            finishOne(key, img);
          };
          img.onerror = function () {
            console.warn('Failed to load sprite:', key, entry.file);
            finishOne(key, null);
          };
          img.src = entry.file;
        }
      });
    },

    get: function (name) {
      return images[String(name).toLowerCase()] || null;
    }
  };
})(window.JIMZ = window.JIMZ || {});
