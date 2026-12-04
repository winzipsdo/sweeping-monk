// 界面的颜色全由空间主题色 --accent 调出来(sidepanel.css 开头的 :root),8 个空间色、浅色深色各算一遍,
// 看主题色当文字、图标、焦点环(--accent-ink)和当白字底色(--accent-strong)时够不够清楚。
// 直接读 CSS 里写的公式来算,改了比例或底色这里就会跟着变;算法照 CSS Color 4/5(color-mix、light-dark、oklab/oklch),
// 和 Chrome 算出来的对比度差不到 0.05

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { COLORS } from '../src/store.js';

const css = readFileSync(new URL('../sidepanel.css', import.meta.url), 'utf8');
const root = css.match(/^:root \{([\s\S]*?)^\}/m)[1];
const VARS = Object.fromEntries([...root.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gm)].map(([, k, v]) => [k, v.trim()]));

// ---- 颜色:内部都用 { r, g, b, alpha },r/g/b 是 0~1 的 sRGB ----
const lin = (c) => (Math.abs(c) <= 0.04045 ? c / 12.92 : Math.sign(c) * ((Math.abs(c) + 0.055) / 1.055) ** 2.4);
const gam = (c) => (Math.abs(c) <= 0.0031308 ? c * 12.92 : Math.sign(c) * (1.055 * Math.abs(c) ** (1 / 2.4) - 0.055));
function toOklab({ r, g, b }) {
  [r, g, b] = [r, g, b].map(lin);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function fromOklab([L, A, B], alpha) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const [r, g, b] = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(gam);
  return { r, g, b, alpha };
}
// 只用到 sRGB、oklab、oklch 三种混合;alpha 按规范先预乘再混。oklch 的色相走短的那边,灰色(色度为 0)没有色相,用另一个的
function mix(space, c1, p1, c2, p2) {
  if (p1 == null && p2 == null) p1 = p2 = 0.5;
  else if (p1 == null) p1 = 1 - p2;
  else if (p2 == null) p2 = 1 - p1;
  const sum = p1 + p2;
  [p1, p2] = [p1 / sum, p2 / sum];
  const alpha = c1.alpha * p1 + c2.alpha * p2;
  const coords = (c) => (space === 'srgb' ? [c.r, c.g, c.b] : toOklab(c));
  let [x, y] = [coords(c1), coords(c2)];
  if (space === 'oklch') {
    const polar = ([L, A, B]) => [L, Math.hypot(A, B), Math.hypot(A, B) < 1e-4 ? NaN : (Math.atan2(B, A) * 180) / Math.PI];
    [x, y] = [polar(x), polar(y)];
    if (Number.isNaN(x[2])) x[2] = y[2];
    if (Number.isNaN(y[2])) y[2] = x[2];
    if (y[2] - x[2] > 180) x[2] += 360;
    else if (x[2] - y[2] > 180) y[2] += 360;
  }
  const out = [0, 1, 2].map((i) =>
    space === 'oklch' && i === 2 ? x[2] * p1 + y[2] * p2 : alpha ? (x[i] * c1.alpha * p1 + y[i] * c2.alpha * p2) / alpha : 0
  );
  let lab = out;
  if (space === 'oklch') {
    const h = ((Number.isNaN(out[2]) ? 0 : out[2]) * Math.PI) / 180;
    lab = [out[0], out[1] * Math.cos(h), out[1] * Math.sin(h)];
  }
  const res = space === 'srgb' ? { r: out[0], g: out[1], b: out[2], alpha } : fromOklab(lab, alpha);
  return { ...res, alpha: alpha * Math.min(1, sum) };
}

// ---- 把 CSS 里的值算成颜色:只认 sidepanel.css 开头用到的几种写法 ----
function split(s) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') depth++;
    else if (s[i] === ')') depth--;
    else if (s[i] === ',' && !depth) out.push(s.slice(start, i).trim()), (start = i + 1);
  }
  return [...out, s.slice(start).trim()];
}
function color(src, env) {
  src = src.trim();
  if (src === 'transparent') return { r: 0, g: 0, b: 0, alpha: 0 };
  if (src[0] === '#') {
    const h = src.length === 4 ? [...src.slice(1)].map((c) => c + c).join('') : src.slice(1);
    return { r: parseInt(h.slice(0, 2), 16) / 255, g: parseInt(h.slice(2, 4), 16) / 255, b: parseInt(h.slice(4, 6), 16) / 255, alpha: 1 };
  }
  const [, fn, body] = src.match(/^([\w-]+)\(([\s\S]*)\)$/) ?? [];
  const args = body == null ? [] : split(body);
  if (fn === 'var') return color(env[args[0]] ?? VARS[args[0]], env);
  if (fn === 'light-dark') return color(args[env.dark ? 1 : 0], env);
  if (fn === 'rgba' || fn === 'rgb') {
    const [r, g, b, a = 1] = args.map(Number);
    return { r: r / 255, g: g / 255, b: b / 255, alpha: a };
  }
  if (fn === 'color-mix') {
    const space = args[0].replace(/^in\s+/, '');
    const part = (s) => {
      const m = s.match(/^([\s\S]*?)\s+([\d.]+)%$/);
      return m ? [color(m[1], env), m[2] / 100] : [color(s, env), null];
    };
    return mix(space, ...part(args[1]), ...part(args[2]));
  }
  throw new Error(`不认识的颜色写法:${src}`);
}
const token = (name, accent, dark) => color(`var(${name})`, { '--accent': accent, dark });
// 半透明的颜色叠在不透明的底上(浏览器在 sRGB 里直接按 alpha 叠)
const over = (top, ...rest) => {
  const bottom = rest.length > 1 ? over(...rest) : rest[0];
  const k = (c) => top[c] * top.alpha + bottom[c] * (1 - top.alpha);
  return { r: k('r'), g: k('g'), b: k('b'), alpha: 1 };
};
const luminance = (c) => {
  const [r, g, b] = ['r', 'g', 'b'].map((k) => lin(Math.min(1, Math.max(0, c[k]))));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const WHITE = { r: 1, g: 1, b: 1, alpha: 1 };
const rows = [];
for (const dark of [false, true])
  for (const accent of COLORS) {
    const t = (name) => token(name, accent, dark);
    // 底色是 --bg1 到 --bg2 的渐变,两头都算;卡片(当前标签页、收藏上的小圆钮)、弹出层(菜单、提示条)是半透明的,叠在 --bg1 上算
    const bg1 = t('--bg1');
    const bg2 = t('--bg2');
    const card = over(t('--card'), bg1);
    const tileButton = over(t('--card'), t('--card-soft'), bg1);
    const pop = over(t('--pop'), bg1);
    const menuOn = over(color(`color-mix(in srgb, ${accent} 16%, transparent)`, {}), pop);
    const ink = t('--accent-ink');
    rows.push({
      scheme: dark ? 'dark' : 'light',
      accent,
      old: Math.min(contrast(color(accent, {}), bg1), contrast(color(accent, {}), bg2)),
      text: Math.min(...[bg1, bg2, pop, menuOn].map((bg) => contrast(ink, bg))),
      icon: Math.min(contrast(ink, card), contrast(ink, tileButton)),
      oldWhite: contrast(WHITE, color(accent, {})),
      white: contrast(WHITE, t('--accent-strong')),
    });
  }

test('浅色、深色只写一份:没有深色的媒体查询,data-theme 只改 color-scheme', () => {
  assert.doesNotMatch(css, /prefers-color-scheme/, '深色的值写进开头 :root 里的 light-dark(),不要再加一份媒体查询:设置里固定的浅色深色听的是 color-scheme');
  for (const [, body] of css.matchAll(/:root\[data-theme="(?:light|dark)"\] \{([^}]*)\}/g)) assert.match(body.trim(), /^color-scheme: (light|dark);$/);
  assert.match(root, /color-scheme: light dark;/);
  for (const [k, v] of Object.entries(VARS)) for (const [, args] of v.matchAll(/light-dark\(((?:[^()]|\((?:[^()]|\([^()]*\))*\))*)\)/g)) assert.equal(split(args).length, 2, `${k} 的 light-dark() 要正好两个值`);
});

test('主题色当文字(--accent-ink):8 个空间色、浅色深色,在底色、弹出层和选中项上都到 4.5:1', () => {
  for (const r of rows) assert.ok(r.text >= 4.5, `${r.scheme} ${r.accent}: ${r.text.toFixed(2)}`);
});

test('主题色当图标和焦点环(--accent-ink):在卡片和收藏的小圆钮上也到 3:1', () => {
  for (const r of rows) assert.ok(r.icon >= 3, `${r.scheme} ${r.accent}: ${r.icon.toFixed(2)}`);
});

test('主题色当底、上面是白字(--accent-strong):到 4.5:1', () => {
  for (const r of rows) assert.ok(r.white >= 4.5, `${r.scheme} ${r.accent}: ${r.white.toFixed(2)}`);
});

// 想看具体数字:THEME_TABLE=1 npm test
if (process.env.THEME_TABLE) console.table(rows.map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, typeof v === 'number' ? +v.toFixed(2) : v]))));
