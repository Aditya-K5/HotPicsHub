import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const SOURCE_IMAGE_PATH = 'C:/Users/ap106/.gemini/antigravity-ide/brain/b2eb037f-8227-4395-9ec6-f30b8e8c1c9e/.user_uploaded/media_1790098843131.png';
const ROOT_DIR = process.cwd();

async function generate() {
  console.log('Loading source image from:', SOURCE_IMAGE_PATH);
  const sourceBuffer = fs.readFileSync(SOURCE_IMAGE_PATH);
  const base64Data = sourceBuffer.toString('base64');
  const dataUri = `data:image/png;base64,${base64Data}`;

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setContent(`<!DOCTYPE html><html><body><img id="src" src="${dataUri}" /></body></html>`);
  await page.waitForSelector('#src');

  async function resize(size) {
    return await page.evaluate(async (targetSize) => {
      const img = document.getElementById('src');
      const canvas = document.createElement('canvas');
      canvas.width = targetSize;
      canvas.height = targetSize;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetSize, targetSize);
      const dataUrl = canvas.toDataURL('image/png');
      return dataUrl.split(',')[1];
    }, size);
  }

  console.log('Generating resized PNGs...');
  const png16 = Buffer.from(await resize(16), 'base64');
  const png32 = Buffer.from(await resize(32), 'base64');
  const png48 = Buffer.from(await resize(48), 'base64');
  const png180 = Buffer.from(await resize(180), 'base64');
  const png192 = Buffer.from(await resize(192), 'base64');
  const png512 = sourceBuffer; // Exact original 512x512

  await browser.close();

  // Helper to create ICO buffer from PNG frames
  function createIco(frames) {
    // frames: array of { width, height, buffer }
    const numFrames = frames.length;
    const headerSize = 6 + numFrames * 16;
    let totalSize = headerSize;
    for (const frame of frames) {
      totalSize += frame.buffer.length;
    }

    const ico = Buffer.alloc(totalSize);
    // Header
    ico.writeUInt16LE(0, 0); // Reserved
    ico.writeUInt16LE(1, 2); // 1 = ICO
    ico.writeUInt16LE(numFrames, 4); // Count

    let offset = headerSize;
    for (let i = 0; i < numFrames; i++) {
      const frame = frames[i];
      const entryOffset = 6 + i * 16;
      ico.writeUInt8(frame.width >= 256 ? 0 : frame.width, entryOffset);
      ico.writeUInt8(frame.height >= 256 ? 0 : frame.height, entryOffset + 1);
      ico.writeUInt8(0, entryOffset + 2); // Color palette
      ico.writeUInt8(0, entryOffset + 3); // Reserved
      ico.writeUInt16LE(1, entryOffset + 4); // Color planes
      ico.writeUInt16LE(32, entryOffset + 6); // Bits per pixel
      ico.writeUInt32LE(frame.buffer.length, entryOffset + 8); // Size of image data
      ico.writeUInt32LE(offset, entryOffset + 12); // Offset of image data

      frame.buffer.copy(ico, offset);
      offset += frame.buffer.length;
    }
    return ico;
  }

  const icoBuffer = createIco([
    { width: 16, height: 16, buffer: png16 },
    { width: 32, height: 32, buffer: png32 },
    { width: 48, height: 48, buffer: png48 },
  ]);

  // Write files
  const filesToWrite = [
    // App router metadata icons
    { path: path.join(ROOT_DIR, 'app', 'favicon.ico'), buffer: icoBuffer },
    { path: path.join(ROOT_DIR, 'app', 'icon.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'app', 'apple-icon.png'), buffer: png180 },

    // Public directory icons
    { path: path.join(ROOT_DIR, 'public', 'favicon.ico'), buffer: icoBuffer },
    { path: path.join(ROOT_DIR, 'public', 'icon.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'public', 'icon-512x512.png'), buffer: png512 },
    { path: path.join(ROOT_DIR, 'public', 'icon-192x192.png'), buffer: png192 },
    { path: path.join(ROOT_DIR, 'public', 'icon-48x48.png'), buffer: png48 },
    { path: path.join(ROOT_DIR, 'public', 'icon-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-dark-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-light-32x32.png'), buffer: png32 },
    { path: path.join(ROOT_DIR, 'public', 'icon-16x16.png'), buffer: png16 },
    { path: path.join(ROOT_DIR, 'public', 'apple-icon.png'), buffer: png180 },
  ];

  for (const item of filesToWrite) {
    fs.writeFileSync(item.path, item.buffer);
    console.log(`Saved: ${item.path} (${item.buffer.length} bytes)`);
  }

  // Also create public/icon.svg and public/gh-logo.svg
  const svgContent = `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
  <image href="${dataUri}" width="512" height="512"/>
</svg>\n`;

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'icon.svg'), svgContent);
  console.log('Saved: public/icon.svg');

  fs.writeFileSync(path.join(ROOT_DIR, 'public', 'gh-logo.svg'), svgContent);
  console.log('Saved: public/gh-logo.svg (updated to new PH brand logo)');

  console.log('All icons and favicons successfully updated!');
}

generate().catch(console.error);
