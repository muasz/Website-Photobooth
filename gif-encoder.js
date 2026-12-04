/**
 * Minimal, zero-dependency GIF89a LZW encoder for HUGO Photobooth.
 * Uses a 6x6x6 RGB cube + 40 grayscale shades (256-color global palette)
 * for fast client-side animated GIF generation.
 */
(function (global) {
  function buildPalette() {
    const palette = new Uint8Array(256 * 3);
    let idx = 0;
    const levels = [0, 51, 102, 153, 204, 255];
    for (let r = 0; r < 6; r++) {
      for (let g = 0; g < 6; g++) {
        for (let b = 0; b < 6; b++) {
          palette[idx++] = levels[r];
          palette[idx++] = levels[g];
          palette[idx++] = levels[b];
        }
      }
    }
    for (let i = 0; i < 40; i++) {
      const v = Math.round((i / 39) * 255);
      palette[idx++] = v;
      palette[idx++] = v;
      palette[idx++] = v;
    }
    return palette;
  }

  function mapRgbaToIndices(rgba) {
    const len = rgba.length / 4;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      const o = i * 4;
      const r = rgba[o];
      const g = rgba[o + 1];
      const b = rgba[o + 2];
      // Check near-grayscale for smoother monochrome/skin tones
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (max - min < 10) {
        const gray = Math.round(((r + g + b) / 3 / 255) * 39);
        out[i] = 216 + gray;
      } else {
        const ri = Math.round((r / 255) * 5);
        const gi = Math.round((g / 255) * 5);
        const bi = Math.round((b / 255) * 5);
        out[i] = ri * 36 + gi * 6 + bi;
      }
    }
    return out;
  }

  function lzwEncode(indices, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const eoiCode = clearCode + 1;
    const bytes = [];
    let curByte = 0;
    let curBits = 0;

    function writeBits(code, size) {
      curByte |= code << curBits;
      curBits += size;
      while (curBits >= 8) {
        bytes.push(curByte & 0xff);
        curByte >>= 8;
        curBits -= 8;
      }
    }

    let codeSize = minCodeSize + 1;
    let nextCode = eoiCode + 1;
    let dict = new Map();

    function resetDict() {
      dict.clear();
      codeSize = minCodeSize + 1;
      nextCode = eoiCode + 1;
    }

    writeBits(clearCode, codeSize);
    let prefix = indices[0];

    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      if (dict.has(key)) {
        prefix = dict.get(key);
      } else {
        writeBits(prefix, codeSize);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > (1 << codeSize) && codeSize < 12) {
            codeSize++;
          }
        } else {
          writeBits(clearCode, codeSize);
          resetDict();
        }
        prefix = k;
      }
    }

    writeBits(prefix, codeSize);
    writeBits(eoiCode, codeSize);
    if (curBits > 0) bytes.push(curByte & 0xff);
    return bytes;
  }

  function encodeGif(framesCanvasList, delayMs) {
    const w = framesCanvasList[0].width;
    const h = framesCanvasList[0].height;
    const palette = buildPalette();
    const out = [];

    function pushStr(s) {
      for (let i = 0; i < s.length; i++) out.push(s.charCodeAt(i));
    }
    function pushU16(v) {
      out.push(v & 0xff, (v >> 8) & 0xff);
    }

    // Header & Logical Screen Descriptor
    pushStr("GIF89a");
    pushU16(w);
    pushU16(h);
    out.push(0xf7, 0, 0); // Global color table (256 colors)
    for (let i = 0; i < palette.length; i++) out.push(palette[i]);

    // Netscape 2.0 Looping Extension (infinite loop)
    out.push(0x21, 0xff, 0x0b);
    pushStr("NETSCAPE2.0");
    out.push(0x03, 0x01, 0x00, 0x00, 0x00);

    const delayCs = Math.max(2, Math.round((delayMs || 150) / 10));

    for (const canvas of framesCanvasList) {
      const ctx = canvas.getContext("2d");
      const rgba = ctx.getImageData(0, 0, w, h).data;
      const indices = mapRgbaToIndices(rgba);

      // Graphic Control Extension
      out.push(0x21, 0xf9, 0x04, 0x00);
      pushU16(delayCs);
      out.push(0x00, 0x00);

      // Image Descriptor
      out.push(0x2c);
      pushU16(0);
      pushU16(0);
      pushU16(w);
      pushU16(h);
      out.push(0x00);

      // LZW Image Data
      const minCodeSize = 8;
      out.push(minCodeSize);
      const lzwBytes = lzwEncode(indices, minCodeSize);
      for (let i = 0; i < lzwBytes.length; i += 255) {
        const chunk = lzwBytes.slice(i, i + 255);
        out.push(chunk.length);
        for (let j = 0; j < chunk.length; j++) out.push(chunk[j]);
      }
      out.push(0x00);
    }

    out.push(0x3b); // Trailer
    return new Blob([new Uint8Array(out)], { type: "image/gif" });
  }

  global.HugoGifEncoder = { encodeGif };
})(window);
