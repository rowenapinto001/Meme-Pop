import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync } from "node:zlib";

const projectRoot = fileURLToPath(new URL("..", import.meta.url));

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const sourceStart = y * width * 4;
    const rowStart = y * (width * 4 + 1);
    raw[rowStart] = 0;
    rgba.copy(raw, rowStart + 1, sourceStart, sourceStart + width * 4);
  }

  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

class TinyCanvas {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.pixels = Buffer.alloc(width * height * 4);
  }

  blendPixel(x, y, color) {
    const px = Math.round(x);
    const py = Math.round(y);

    if (px < 0 || px >= this.width || py < 0 || py >= this.height) {
      return;
    }

    const index = (py * this.width + px) * 4;
    const sourceA = color[3] / 255;
    const targetA = this.pixels[index + 3] / 255;
    const outA = sourceA + targetA * (1 - sourceA);

    if (outA <= 0) {
      return;
    }

    this.pixels[index] = Math.round((color[0] * sourceA + this.pixels[index] * targetA * (1 - sourceA)) / outA);
    this.pixels[index + 1] = Math.round((color[1] * sourceA + this.pixels[index + 1] * targetA * (1 - sourceA)) / outA);
    this.pixels[index + 2] = Math.round((color[2] * sourceA + this.pixels[index + 2] * targetA * (1 - sourceA)) / outA);
    this.pixels[index + 3] = Math.round(outA * 255);
  }

  fillRect(x, y, width, height, color) {
    const startX = Math.max(0, Math.floor(x));
    const endX = Math.min(this.width, Math.ceil(x + width));
    const startY = Math.max(0, Math.floor(y));
    const endY = Math.min(this.height, Math.ceil(y + height));

    for (let py = startY; py < endY; py += 1) {
      for (let px = startX; px < endX; px += 1) {
        this.blendPixel(px, py, color);
      }
    }
  }

  fillCircle(cx, cy, radius, color) {
    const radiusSquared = radius * radius;
    for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y += 1) {
      for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x += 1) {
        const dx = x - cx;
        const dy = y - cy;
        if (dx * dx + dy * dy <= radiusSquared) {
          this.blendPixel(x, y, color);
        }
      }
    }
  }

  fillEllipse(cx, cy, rx, ry, color) {
    for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y += 1) {
      for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x += 1) {
        const dx = (x - cx) / rx;
        const dy = (y - cy) / ry;
        if (dx * dx + dy * dy <= 1) {
          this.blendPixel(x, y, color);
        }
      }
    }
  }

  fillRoundRect(x, y, width, height, radius, color) {
    this.fillRect(x + radius, y, width - radius * 2, height, color);
    this.fillRect(x, y + radius, width, height - radius * 2, color);
    this.fillCircle(x + radius, y + radius, radius, color);
    this.fillCircle(x + width - radius, y + radius, radius, color);
    this.fillCircle(x + radius, y + height - radius, radius, color);
    this.fillCircle(x + width - radius, y + height - radius, radius, color);
  }

  fillPolygon(points, color) {
    const xs = points.map((point) => point[0]);
    const ys = points.map((point) => point[1]);
    const minX = Math.floor(Math.min(...xs));
    const maxX = Math.ceil(Math.max(...xs));
    const minY = Math.floor(Math.min(...ys));
    const maxY = Math.ceil(Math.max(...ys));

    for (let y = minY; y <= maxY; y += 1) {
      for (let x = minX; x <= maxX; x += 1) {
        let inside = false;
        for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
          const xi = points[i][0];
          const yi = points[i][1];
          const xj = points[j][0];
          const yj = points[j][1];
          const intersects = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
          if (intersects) {
            inside = !inside;
          }
        }

        if (inside) {
          this.blendPixel(x, y, color);
        }
      }
    }
  }

  strokeLine(x1, y1, x2, y2, width, color) {
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let step = 0; step <= steps; step += 1) {
      const t = steps === 0 ? 0 : step / steps;
      this.fillCircle(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, width / 2, color);
    }
  }

  strokeArc(cx, cy, radius, start, end, width, color) {
    const steps = 64;
    for (let i = 0; i <= steps; i += 1) {
      const t = start + ((end - start) * i) / steps;
      this.fillCircle(cx + Math.cos(t) * radius, cy + Math.sin(t) * radius, width / 2, color);
    }
  }

  save(path) {
    writeFileSync(path, encodePng(this.width, this.height, this.pixels));
  }
}

function drawIcon(size) {
  const canvas = new TinyCanvas(size, size);
  const scale = size / 128;
  canvas.fillRoundRect(6 * scale, 8 * scale, 116 * scale, 112 * scale, 30 * scale, [255, 204, 77, 255]);
  canvas.fillCircle(35 * scale, 38 * scale, 22 * scale, [93, 214, 189, 255]);
  canvas.fillCircle(93 * scale, 40 * scale, 20 * scale, [255, 111, 97, 255]);
  canvas.fillRoundRect(25 * scale, 35 * scale, 78 * scale, 58 * scale, 18 * scale, [255, 255, 255, 255]);
  canvas.fillPolygon(
    [
      [58 * scale, 88 * scale],
      [72 * scale, 88 * scale],
      [62 * scale, 105 * scale]
    ],
    [255, 255, 255, 255]
  );
  canvas.fillCircle(52 * scale, 61 * scale, 8 * scale, [36, 48, 68, 255]);
  canvas.fillCircle(78 * scale, 61 * scale, 8 * scale, [36, 48, 68, 255]);
  canvas.strokeArc(65 * scale, 70 * scale, 15 * scale, 0.2, Math.PI - 0.2, 4 * scale, [36, 48, 68, 255]);
  return canvas;
}

// Active character art is maintained separately as `.webp` files in assets/character/.
// This script only encodes PNG extension icons.
const outputs = [
  ["assets/icons/icon16.png", drawIcon(16)],
  ["assets/icons/icon48.png", drawIcon(48)],
  ["assets/icons/icon128.png", drawIcon(128)]
];

for (const [relativePath, canvas] of outputs) {
  const outputPath = join(projectRoot, relativePath);
  mkdirSync(join(outputPath, ".."), { recursive: true });
  canvas.save(outputPath);
}

console.log(`Generated ${outputs.length} MemePop PNG icon assets.`);
