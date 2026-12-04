// 右键菜单里的「复制链接地址」「复制成 Markdown」:不靠 clipboardWrite 权限(manifest 里没有),
// 鼠标点、键盘回车都是用户操作,Clipboard API 就能写进剪贴板

import { e2e, sleep } from './harness.js';

e2e(async (t) => {
  const p = await t.start();
  await p.open(['C1', 'C2']);
  await p.settle();
  t.check('manifest 里没有 clipboardWrite', !(await p.ev(`return chrome.runtime.getManifest().permissions.includes('clipboardWrite')`)));

  // 读剪贴板:在本地网页里读(只给那个网页读剪贴板的权限,扩展的权限不变)
  await p.b.send('Browser.grantPermissions', { permissions: ['clipboardReadWrite', 'clipboardSanitizedWrite'], origin: new URL(t.url('C1')).origin });
  const { targetInfos } = await p.b.send('Target.getTargets');
  const page = targetInfos.find((x) => x.type === 'page' && x.title === 'C1');
  const { sessionId } = await p.b.send('Target.attachToTarget', { targetId: page.targetId, flatten: true });
  await p.b.send('Emulation.setFocusEmulationEnabled', { enabled: true }, sessionId);
  const inPage = async (expression) => (await p.b.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true }, sessionId)).result.value;
  const read = () => inPage('navigator.clipboard.readText()');
  const reset = () => inPage('navigator.clipboard.writeText("-")');
  // 走的是 Clipboard API 还是退回的老办法
  await p.ev(`const w = navigator.clipboard.writeText.bind(navigator.clipboard); window.__api = []; navigator.clipboard.writeText = (s) => w(s).then(() => __api.push('ok'), (e) => { __api.push(e.name); throw e; })`);
  const api = () => p.ev(`return __api.splice(0).join()`);

  // 鼠标:右键 → 复制链接地址
  await reset();
  await p.mouse('C1');
  await p.clickLabel(await p.text('copyLink'));
  await sleep(500);
  t.check('鼠标点「复制链接地址」:写进了剪贴板', (await read()) === t.url('C1'), await read());
  t.check('用的是 Clipboard API', (await api()) === 'ok');

  // 鼠标:右上角三个点 → 复制成 Markdown(整个空间的标签页)
  await reset();
  await p.clickAt('#space-menu');
  await p.clickLabel(await p.text('copyMarkdown'));
  await sleep(500);
  t.check('鼠标点「复制成 Markdown」', (await read()).includes(`- [C2](${t.url('C2')})`), await read());
  t.check('也是 Clipboard API', (await api()) === 'ok');
  await p.closeMenu();

  // 键盘:选中框 → 菜单键 → ↓ 走到「复制链接地址」→ 回车
  await reset();
  await p.b.send('Emulation.setFocusEmulationEnabled', { enabled: true }, p.sessionId);
  const key = async (k, text) => {
    const vk = { ArrowDown: 40, ContextMenu: 93, Enter: 13 }[k];
    await p.b.send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: k, code: k, windowsVirtualKeyCode: vk, text }, p.sessionId);
    await p.b.send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code: k, windowsVirtualKeyCode: vk }, p.sessionId);
    await sleep(150);
  };
  const cursorAt = () => p.ev(`return document.querySelector('.kb-focus .title')?.textContent ?? null`);
  await key('ArrowDown');
  for (let i = 0; i < 8 && (await cursorAt()) !== 'C2'; i++) await key('ArrowDown');
  await key('ContextMenu');
  const COPY = await p.text('copyLink');
  for (let i = 0; i < 8 && (await p.ev(`return document.activeElement.textContent`)) !== COPY; i++) await key('ArrowDown');
  await key('Enter', '\r');
  await sleep(500);
  t.check('键盘回车「复制链接地址」:写进了剪贴板', (await read()) === t.url('C2'), await read());
  t.check('用的是 Clipboard API', (await api()) === 'ok');

  t.check('没有报错', t.errors.length === 0, t.errors);
});
