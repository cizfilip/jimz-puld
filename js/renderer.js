(function (JIMZ) {
  'use strict';

  const LOGICAL_W = JIMZ.SCREEN_W;
  const LOGICAL_H = JIMZ.SCREEN_H;

  let canvas = null;
  let ctx = null;
  let currentScale = 1;
  let currentDpr = 1;

  let fontSizePt = 10;
  let fontColor = '#000000';
  let fontFamily = 'Arial, sans-serif';
  let fillColor = '#000000';
  let drawWidth = 1;

  function resize() {
    if (!canvas || !ctx) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / LOGICAL_W, vh / LOGICAL_H);
    const cssW = Math.max(1, Math.floor(LOGICAL_W * scale));
    const cssH = Math.max(1, Math.floor(LOGICAL_H * scale));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';

    const targetW = Math.max(1, Math.round(cssW * dpr));
    const targetH = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    currentScale = targetW / LOGICAL_W;
    currentDpr = dpr;
    ctx.setTransform(currentScale, 0, 0, targetH / LOGICAL_H, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
  }

  function roundedRectPath(x1, y1, x2, y2, rw, rh) {
    const x = Math.min(x1, x2);
    const y = Math.min(y1, y2);
    const w = Math.abs(x2 - x1);
    const h = Math.abs(y2 - y1);
    // DirectDraw DrawRoundedBox takes ellipse width/height for corners
    const rx = Math.min(w / 2, Math.max(0, (rw || 0) / 2));
    const ry = Math.min(h / 2, Math.max(0, (rh || 0) / 2));
    const r = Math.min(rx, ry);

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  JIMZ.renderer = {
    init: function (canvasEl) {
      canvas = canvasEl;
      ctx = canvas.getContext('2d');
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('orientationchange', resize);
      document.addEventListener('fullscreenchange', resize);
    },

    resize: resize,

    getCanvas: function () {
      return canvas;
    },

    beginFrame: function () {
      if (!ctx) return;
      ctx.setTransform(canvas.width / LOGICAL_W, 0, 0, canvas.height / LOGICAL_H, 0, 0);
      ctx.textBaseline = 'top';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    },

    createBG: function (spriteName) {
      const img = JIMZ.assets.get(spriteName);
      if (img) {
        ctx.drawImage(img, 0, 0, LOGICAL_W, LOGICAL_H);
      } else {
        ctx.fillStyle = spriteName === 'bg_03' ? '#ffffff' : '#000000';
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      }
    },

    blt: function (spriteName, x, y, w, h) {
      const img = JIMZ.assets.get(spriteName);
      if (!img) return;
      const dw = w || img.naturalWidth;
      const dh = h || img.naturalHeight;
      ctx.drawImage(img, x, y, dw, dh);
    },

    setFontOptions: function (sizePt, color, family) {
      fontSizePt = sizePt;
      fontColor = color;
      if (family) {
        fontFamily = family + ', Arial, sans-serif';
      } else {
        fontFamily = 'Arial, sans-serif';
      }
    },

    setDrawWidth: function (w) {
      drawWidth = w;
    },

    setFillColor: function (color) {
      fillColor = color;
    },

    drawText: function (x, y, text) {
      // VB6/GDI point size at 96 DPI -> CSS px
      const px = Math.round(fontSizePt * (96 / 72));
      ctx.font = px + 'px ' + fontFamily;
      ctx.fillStyle = fontColor;
      ctx.fillText(String(text), x, y);
    },

    drawBox: function (x1, y1, x2, y2) {
      const x = Math.min(x1, x2);
      const y = Math.min(y1, y2);
      const w = Math.abs(x2 - x1);
      const h = Math.abs(y2 - y1);
      ctx.fillStyle = fillColor;
      ctx.fillRect(x, y, w, h);
    },

    drawRoundedBox: function (x1, y1, x2, y2, rw, rh) {
      roundedRectPath(x1, y1, x2, y2, rw, rh);
      ctx.fillStyle = fillColor;
      ctx.fill();
      if (drawWidth > 0) {
        ctx.lineWidth = Math.max(1, drawWidth * 0.65);
        ctx.strokeStyle = fontColor;
        ctx.stroke();
      }
    },

    rgb: function (r, g, b) {
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    },

    getScaleInfo: function () {
      return { scale: currentScale, dpr: currentDpr };
    }
  };
})(window.JIMZ = window.JIMZ || {});
