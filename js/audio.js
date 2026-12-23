(function (JIMZ) {
  'use strict';

  const buffers = [];
  let muted = false;

  JIMZ.audio = {
    init: function () {
      const list = JIMZ.DATA.sounds || [];
      buffers.length = 0;
      for (let i = 0; i < list.length; i++) {
        const entry = list[i];
        const a = new Audio(entry.file);
        a.preload = 'auto';
        buffers[entry.index] = a;
      }
    },

    unlock: function () {
      // Nothing to reset here: HTMLAudioElements already preload via preload='auto'.
      // Calling load() mid-preload aborts active requests with ERR_ABORTED.
    },

    play: function (index) {
      if (muted) return;
      const a = buffers[index];
      if (!a) return;
      try {
        a.pause();
        a.currentTime = 0;
        const p = a.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            // Browser autoplay restriction ignored safely
          });
        }
      } catch (_) {
        // ignore
      }
    },

    stopAll: function () {
      for (let i = 0; i < buffers.length; i++) {
        const a = buffers[i];
        if (!a) continue;
        try {
          a.pause();
          a.currentTime = 0;
        } catch (_) {
          // ignore
        }
      }
    },

    isMuted: function () {
      return muted;
    },

    setMuted: function (value) {
      muted = Boolean(value);
      if (muted) {
        this.stopAll();
      }
    },

    toggleMute: function () {
      this.setMuted(!muted);
      return muted;
    }
  };
})(window.JIMZ = window.JIMZ || {});
