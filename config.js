/* =====================================================================
   LG C6 interactive TV — settings
   Edit this file to change prices, offers, sizes and content.
   On GitHub: open this file, click the pencil, edit, then "Commit changes".
   The live site updates about a minute later; refresh the TV page.
   Keep the punctuation as it is: quotes around text, commas between items.
   ===================================================================== */
window.TV_CONFIG = {
  product: { name: 'LG C6 OLED evo AI 4K Smart TV', url: 'https://www.currys.co.uk/products/lg-c6-77-oled-ai-4k-hdr-smart-tv-2026-oled77c64la-10302008.html' },
  fixtureSize: 77,     // physical size of the TV this runs on. Override with ?fixture=65 in the URL
  defaultSize: 77,
  // SAMPLE prices. "was" = launch RRP (What Hi-Fi), "now" = invented for the demo. Energy classes other than 77" are placeholders.
  sizes: [
    { in: 42, model: 'OLED42C64LA', was: 1299, now: 1099, energy: 'F' },
    { in: 48, model: 'OLED48C64LA', was: 1399, now: 1199, energy: 'F' },
    { in: 55, model: 'OLED55C64LA', was: 1699, now: 1399, energy: 'F' },
    { in: 65, model: 'OLED65C64LA', was: 2499, now: 2099, energy: 'E' },
    { in: 77, model: 'OLED77C64LA', was: 3499, now: 2799, energy: 'E' },
    { in: 83, model: 'OLED83C64LA', was: 4799, now: 3999, energy: 'F' }
  ],
  features: [
    { t: 'Primary RGB Tandem OLED panel', only: [77, 83] },
    { t: 'Self-lit pixels for perfect black' },
    { t: 'α11 AI Processor 4K Gen3' },
    { t: '4K up to 165Hz for gaming' },
    { t: 'Dolby Vision & Dolby Atmos' }
  ],
  finance: { months: 24, apr: 0 },
  ctaLines: ['See it from 42" to 83"', 'Choose what\'s playing', 'Turn up the sound', 'Compare the OLED range'],
  promos: [
    { k: 'Limited time', h: 'Save £{save} today', p: 'Was £{was}. Now £{now} on the {in}" model.' },
    { k: 'Spread the cost', h: '£{monthly} a month', p: '0% APR over {months} months. Subject to status.' },
    { k: 'Complete the cinema', h: 'Add a soundbar, save £100', p: 'When bought together with this TV.' },
    { k: 'Delivered and set up', h: 'Free delivery & installation', p: 'Wall-mounting and set-up by our experts.' }
  ],
  compare: [
    { id: 'B6', name: 'LG B6', price: 3000, tag: 'Entry OLED', d: 'Perfect blacks and Dolby Vision at the lowest OLED price.' },
    { id: 'C6', name: 'LG C6', price: 3500, tag: 'Best all-rounder', d: 'Primary RGB Tandem panel at 77", 165Hz gaming and α11 Gen3.' },
    { id: 'G6', name: 'LG G6', price: 4000, tag: 'Brightest, gallery design', d: 'Flush wall-mount design for rooms with lots of daylight.' }
  ],
  categories: [
    { id: 'nature', name: 'Nature', sub: 'Fjords, rivers and reefs', grad: 'linear-gradient(135deg,#0d6e7a,#063040)' },
    { id: 'cinema', name: 'Cinema', sub: 'Deep space and city nights', grad: 'linear-gradient(135deg,#1b2b6b,#05070f)' },
    { id: 'sport', name: 'Sport', sub: 'Fast motion, fine detail', grad: 'linear-gradient(135deg,#d8402a,#4a0d0d)' },
    { id: 'colour', name: 'Colour', sub: 'Vivid, true-to-life colour', grad: 'linear-gradient(135deg,#f2a516,#c2185b)' },
    { id: 'gaming', name: 'Gaming', sub: '165Hz synthwave run', grad: 'linear-gradient(135deg,#ff2bd6,#3b0a7a)', synth: true }
  ],
  // Attract loop timing (seconds). Overlays are only ever on screen part of the time, and swap corners each cycle.
  attract: { clean: 7, cta: 16, info: 9, contentEvery: 32 },
  idleSeconds: 90,
  brokers: ['wss://broker.hivemq.com:8884/mqtt', 'wss://test.mosquitto.org:8081/mqtt'],
  mqttLib: 'https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js'
};
