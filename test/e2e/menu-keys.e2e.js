// 右键菜单的键盘操作(原生 popover + focusgroup,见 ui.js 的 showMenu):
// 菜单键打开时焦点在第一项,↑↓、Home、End 在菜单里走,Esc 关上、键盘选中框还在原来那一行,Tab 关上;
// 鼠标右键打开后按 ↓ 进入菜单;设置按钮用键盘打开、选项是单选项、Esc 后焦点回到按钮;
// 菜单开着时 Esc 只关菜单、不取消多选。顺带:提示条在鼠标停在上面时不收起、读屏播报,对话框和色块有名字

import { e2e, sleep } from './harness.js';

const KEYS = {
  ArrowDown: 40,
  ArrowUp: 38,
  Home: 36,
  End: 35,
  Escape: 27,
  Tab: 9,
  ContextMenu: 93,
  Enter: 13,
  ' ': 32,
};

e2e(async (t) => {
  const p = await t.start();
  await p.open(['K1', 'K2', 'K3']);
  await p.settle();
  // 页面在后台标签页里也当作有焦点(选中框在没焦点时会收起)
  await p.b.send('Emulation.setFocusEmulationEnabled', { enabled: true }, p.sessionId);
  const send = (params) => p.b.send('Input.dispatchKeyEvent', params, p.sessionId);
  const key = async (k, mods = 0) => {
    const text = k === 'Enter' ? '\r' : k === ' ' ? ' ' : undefined;
    const code = k === ' ' ? 'Space' : k;
    await send({ type: text ? 'keyDown' : 'rawKeyDown', key: k, code, windowsVirtualKeyCode: KEYS[k], text, modifiers: mods });
    await send({ type: 'keyUp', key: k, code, windowsVirtualKeyCode: KEYS[k], modifiers: mods });
    await sleep(150);
  };
  const open = () => p.ev(`return document.querySelector('#menu').matches(':popover-open')`);
  // 焦点在哪:菜单里的项写它的文字,别处写元素的 id 或类名
  const focused = () => p.ev(`const a = document.activeElement; return a.closest('#menu') ? a.textContent : a.id || a.className || a.tagName`);
  const cursorAt = () => p.ev(`return document.querySelector('.kb-focus .title')?.textContent ?? null`);
  const [SET_ALIAS, PIN, CLOSE_BELOW] = await Promise.all(['setAlias', 'pinTab', 'closeBelow'].map((k) => p.text(k)));

  // 键盘选中框走到 K2
  await key('ArrowDown');
  for (let i = 0; i < 8 && (await cursorAt()) !== 'K2'; i++) await key('ArrowDown');
  t.check('键盘选中框在 K2 上', (await cursorAt()) === 'K2', await cursorAt());

  await key('ContextMenu');
  t.check('菜单键:打开菜单,焦点在第一项', (await open()) && (await focused()) === SET_ALIAS, await focused());
  t.check('焦点框看得见(:focus-visible)', await p.ev(`return document.activeElement.matches(':focus-visible')`));
  t.check('读屏:菜单和菜单项的角色', await p.ev(`const g = document.querySelector('#menu [focusgroup]'); return 'focusGroup' in HTMLElement.prototype ? g.getAttribute('focusgroup').startsWith('menu') : g.role === 'menu'`));
  await key('ArrowDown');
  t.check('↓:到下一项(分隔线跳过)', (await focused()) === PIN, await focused());
  t.check('菜单里按方向键,列表里的选中框不动', (await cursorAt()) === 'K2', await cursorAt());
  await key('End');
  t.check('End:到最后一项', (await focused()) === CLOSE_BELOW, await focused());
  await key('Home');
  t.check('Home:回到第一项', (await focused()) === SET_ALIAS, await focused());
  await key('ArrowUp');
  t.check('↑:从第一项绕到最后一项', (await focused()) === CLOSE_BELOW, await focused());

  await key('Escape');
  await sleep(200);
  t.check('Esc:菜单关上', !(await open()));
  t.check('焦点不留在菜单里', !(await p.ev(`return !!document.activeElement.closest('#menu')`)), await focused());
  t.check('Esc 后键盘选中框还在 K2', (await cursorAt()) === 'K2', await cursorAt());
  t.check('不再标出菜单是给谁的', await p.ev(`return !document.querySelector('.menu-target')`));
  await key('ArrowDown');
  t.check('接着按 ↓:选中框走到 K3', (await cursorAt()) === 'K3', await cursorAt());

  await key('ContextMenu');
  t.check('再打开', await open());
  await key('Tab');
  await sleep(200);
  t.check('Tab:菜单关上', !(await open()));

  // 鼠标右键打开:焦点不动,按 ↓ 才进菜单
  await p.mouse('K1');
  t.check('右键打开,焦点不在菜单里', (await open()) && !(await p.ev(`return !!document.activeElement.closest('#menu')`)), await focused());
  await key('ArrowDown');
  t.check('按 ↓ 进入菜单的第一项', (await focused()) === SET_ALIAS, await focused());
  await key('Escape');
  await sleep(200);
  t.check('Esc 关上', !(await open()));

  // 右键另一行(菜单挂在 K2 下面,不盖住上面的 K1):换成那一行的菜单
  await p.mouse('K2');
  await p.mouse('K1');
  t.check('菜单开着时右键另一行:菜单换成那一行的', (await open()) && (await p.ev(`return [...document.querySelectorAll('.menu-target .title')].map((x) => x.textContent).join()`)) === 'K1');
  await p.closeMenu();
  await sleep(200);

  // 设置按钮:鼠标点一下开、再点一下关(commandfor)
  await p.clickAt('#spaces .space-dot.settings');
  t.check('点设置按钮:菜单打开,按钮 aria-expanded', (await open()) && (await p.ev(`return document.querySelector('#spaces .settings').getAttribute('aria-expanded')`)) === 'true');
  await p.clickAt('#spaces .space-dot.settings');
  t.check('再点一下:关上', !(await open()) && (await p.ev(`return document.querySelector('#spaces .settings').getAttribute('aria-expanded')`)) === 'false');
  // 别的菜单开着时点设置按钮:一下就换成设置菜单,不是只把开着的关上
  await p.mouse('K1');
  t.check('右键菜单开着', await open());
  await p.clickAt('#spaces .space-dot.settings');
  await sleep(200);
  t.check('点设置按钮:直接换成设置菜单', (await open()) && (await p.ev(`return document.querySelector('#spaces .settings').getAttribute('aria-expanded') === 'true' && !!document.querySelector('#menu .picks') && !document.querySelector('.menu-target')`)));
  await p.clickAt('#spaces .space-dot.settings');
  await sleep(200);
  t.check('再点设置按钮:关上', !(await open()));
  // 上面在 Chrome 里还靠「焦点落到菜单外面就关上」;点按钮不给按钮焦点的平台(macOS 的 Safari、Firefox)只剩 command 事件,
  // 用不移动焦点的 click() 模拟
  await p.mouse('K1');
  await p.ev(`document.querySelector('#spaces .space-dot.settings').click()`);
  await sleep(200);
  t.check('点按钮时焦点不动:也直接换成设置菜单', (await open()) && (await p.ev(`return !!document.querySelector('#menu .picks') && !document.querySelector('.menu-target')`)));
  await p.closeMenu();
  await sleep(200);

  // 设置按钮:键盘打开,选项是单选项
  await p.ev(`document.querySelector('#spaces .space-dot.settings').focus()`);
  await key('Enter');
  t.check('回车打开设置菜单,焦点在第一项', (await open()) && (await p.ev(`return document.activeElement.closest('#menu') && document.activeElement.getAttribute('role')`)) === 'menuitemradio', await focused());
  t.check('语言是一组单选项,选中的标着 aria-checked', await p.ev(`const g = document.querySelector('#menu [role=group]'); return !!g.getAttribute('aria-label') && [...g.querySelectorAll('[role=menuitemradio]')].filter((b) => b.getAttribute('aria-checked') === 'true').length === 1`));
  t.check('外观、字体、足迹、落叶的选项都是按钮,不是 <i>', await p.ev(`return !document.querySelector('#menu .picks i') && document.querySelectorAll('#menu .picks button[role=menuitemradio]').length > 10`));
  // ↓ 走到外观的「深色」,空格选它:菜单不关,选中的换成它
  const DARK = await p.text('themeDark');
  for (let i = 0; i < 12 && (await focused()) !== DARK; i++) await key('ArrowDown');
  t.check('方向键走得到设置里的选项', (await focused()) === DARK, await focused());
  await key(' ');
  await sleep(300);
  t.check('空格选「深色」:换上,菜单没关,aria-checked 跟着换', (await open()) && (await p.ev(`return document.documentElement.dataset.theme`)) === 'dark' && (await p.ev(`return document.activeElement.getAttribute('aria-checked')`)) === 'true');
  await key('Escape');
  await sleep(200);
  t.check('Esc:关上,焦点回到设置按钮', !(await open()) && (await p.ev(`return document.activeElement.matches('#spaces .settings')`)), await focused());
  await p.ev(`(await import('./src/theme.js')).applyTheme('auto'); await chrome.storage.local.set({ theme: 'auto' })`);

  // 多选时菜单开着按 Esc:只关菜单,多选留着
  const me = await p.ev(`return (await chrome.tabs.query({ url: location.href }))[0].id`);
  const ids = { K1: await p.id('K1'), K2: await p.id('K2') };
  await p.ev(`const all = await chrome.tabs.query({ currentWindow: true }); const idx = (id) => all.find((x) => x.id === id).index; await chrome.tabs.highlight({ tabs: [idx(${me}), idx(${ids.K1}), idx(${ids.K2})] })`);
  await sleep(600);
  const picked = () => p.ev(`return document.querySelectorAll('#tabs .row.selected').length`);
  await p.mouse('K1');
  t.check('多选后右键:菜单打开', (await open()) && (await picked()) >= 2, await picked());
  await key('Escape');
  await sleep(300);
  t.check('Esc 只关菜单,多选还在', !(await open()) && (await picked()) >= 2, await picked());
  await key('Escape');
  await sleep(300);
  t.check('再按 Esc 才取消多选', (await picked()) <= 1, await picked());

  // 提示条:读屏播报;鼠标停在上面时不收起
  await p.ev(`window.__said = []; document.ariaNotify = (s) => __said.push(s); const ui = await import('./src/ui.js'); ui.toast('T1'); ui.toast('T2', 'Undo', () => {})`);
  const said = await p.ev(`return __said`);
  t.check('提示条的文字交给 ariaNotify,有按钮时加一句', said[0] === 'T1' && said[1] === (await p.ev(`return (await import('./src/i18n.js')).t('toastWithAction', { text: 'T2' })`)), said);
  await p.ev(`(await import('./src/ui.js')).toast('hover me')`);
  const r = await p.rect('#toast');
  await p.b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: r.left + 20, y: r.top + r.h / 2 }, p.sessionId);
  await sleep(2600);
  t.check('鼠标停在提示条上:2 秒后还在', !(await p.ev(`return document.querySelector('#toast').hidden`)));
  await p.b.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: 20, y: 200 }, p.sessionId);
  await sleep(2600);
  t.check('移开后重新计时,到时间收起', await p.ev(`return document.querySelector('#toast').hidden`));

  // 对话框和色块的名字
  await p.ev(`(await import('./src/spaces.js')).editSpace((await import('./src/store.js')).state.activeSpaceId); return 1`);
  await sleep(400);
  const dlg = await p.ev(`const d = document.querySelector('#dlg'); return { name: document.getElementById(d.getAttribute('aria-labelledby'))?.textContent, sw: [...d.querySelectorAll('.swatch')].map((s) => s.getAttribute('aria-label') + ':' + s.getAttribute('aria-pressed')) }`);
  t.check('对话框用标题当名字', dlg.name === (await p.text('editSpaceTitle')), dlg);
  t.check('色块有颜色名,选中的 aria-pressed', dlg.sw.length === 8 && dlg.sw.every((s) => !s.startsWith('null')) && dlg.sw.filter((s) => s.endsWith(':true')).length === 1, dlg.sw);
  await p.ev(`document.querySelector('#dlg').close()`);

  t.check('没有报错', t.errors.length === 0, t.errors);
});
