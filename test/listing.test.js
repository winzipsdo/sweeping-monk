// 上架资料(store/listing.md)、README 和 manifest 对得上:权限理由一项不多一项不少,商店的字数限制,最低 Chrome 版本。
// 主页(gh-pages 分支)的权限列表不在这个仓库里,改权限时要一起改。
// 改了 manifest 忘了改上架资料,审核会因为「声明和实际不符」拒掉
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const manifest = JSON.parse(read('manifest.json'));
const listing = read('store/listing.md');
const locales = readdirSync(new URL('../_locales/', import.meta.url));
const messages = Object.fromEntries(locales.map((l) => [l, JSON.parse(read(`_locales/${l}/messages.json`))]));

test('上架资料:权限理由表里的权限和 manifest 的一模一样', () => {
  const section = listing.slice(listing.indexOf('**权限理由**'), listing.indexOf('**是否使用远程代码**'));
  const listed = [...section.matchAll(/^\| `([^`]+)` \|/gm)].map((m) => m[1]);
  assert.ok(listed.length, '没找到权限理由表');
  assert.equal(new Set(listed).size, listed.length, '有权限写了两行');
  assert.deepEqual([...listed].sort(), [...manifest.permissions].sort());
  // 申请了网站权限也得写理由;现在一个都没有
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(manifest.optional_permissions, undefined);
  // 往网页里注入脚本同样要申请网站权限、写理由
  assert.equal(manifest.content_scripts, undefined);
});

test('README 的权限表和 manifest 的一模一样', () => {
  for (const file of ['README.md', 'README.zh-CN.md']) {
    const text = read(file);
    const start = text.search(/^## (Permissions|权限)/m);
    assert.ok(start >= 0, `${file} 里没找到权限一节`);
    const section = text.slice(start, text.indexOf('\n## ', start + 1));
    const listed = [...section.matchAll(/^\| `([^`]+)` \|/gm)].map((m) => m[1]);
    assert.ok(listed.length, `${file} 里没找到权限表`);
    assert.equal(new Set(listed).size, listed.length, `${file} 的权限表有权限写了两行`);
    assert.deepEqual([...listed].sort(), [...manifest.permissions].sort(), `${file} 的权限表和 manifest 不一样`);
  }
});

test('上架资料:名称不超过 75 个字符,简短说明不超过 132 个字符,和 _locales 里的一致', () => {
  for (const [locale, m] of Object.entries(messages)) {
    assert.ok([...m.appName.message].length <= 75, `${locale} 的名称太长`);
    assert.ok([...m.description.message].length <= 132, `${locale} 的简短说明太长`);
    assert.ok(listing.includes(`> ${m.description.message}`), `listing.md 里引用的 ${locale} 简短说明和 messages.json 不一样`);
  }
});

test('README 写的最低 Chrome 版本和 manifest 一致', () => {
  const v = manifest.minimum_chrome_version;
  for (const file of ['README.md', 'README.zh-CN.md']) {
    const text = read(file);
    assert.ok(text.includes(`badge/Chrome-${v}%2B`), `${file} 的徽章不是 Chrome ${v}+`);
    assert.ok(text.includes(`Chrome ${v} `), `${file} 的安装说明不是 Chrome ${v}`);
    assert.deepEqual([...text.matchAll(/Chrome[- ](\d{3})(?:\+|%2B| or later| 或更高)/g)].map((m) => m[1]).filter((x) => x !== v), [], `${file} 里还有别的最低版本`);
  }
});
