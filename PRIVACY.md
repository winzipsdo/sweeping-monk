# 赭 Sweeping Monk 隐私政策 / Privacy Policy

最后更新 / Last updated: 2026-12-04

## 中文

「赭」不收集、不上传、不出售任何用户数据,也不包含统计或第三方脚本。

为了实现功能,「赭」会在**你的浏览器本地**读取和保存以下信息:

- **标签页信息**(标题、网址、图标、所在窗口和位置):用于在侧边栏里显示和管理标签页。
- **你创建的内容**(空间、收藏夹、固定标签、别名):保存在 `chrome.storage.local`。
- **标签页状态快照**(每个标签页的网址、所属空间、别名、父子关系):保存在 `chrome.storage.local`,仅用于浏览器重启后恢复这些状态。
- **最近关闭的标签页**:在你撤销(点「撤销」或按 Ctrl/Cmd+Z)、或打开左下角「最近关闭」时读取,用来列出并重新打开关闭的标签页。
- **浏览历史**:在搜索栏输入关键词时,读取最近 30 天里匹配的网页列在结果里;点某一条的 × 时删掉它。在「不记录历史」的空间和文件夹里,刚访问的网址一被记进历史就删掉;把一个空间或文件夹设成「不记录历史」时,里面正开着的网页也马上从历史里删掉。删除是按网址删的,会删掉这个网址的全部访问记录(包括打开这个设置之前的)。只在本机读,不上传。
- **导航地址**:新标签页载入时读取它的地址,用来判断它是不是从某个页面里的链接打开的(显示成子标签),以及这个地址是否已经开着(相同地址只开一份)。只在本机比对,不上传。
- **剪贴板**:仅在你选择「复制链接地址」或「复制成 Markdown」时写入网址(复制成 Markdown 时还有网页标题),不读取剪贴板。

以上数据全部留在你的设备上,不会发送给开发者或任何第三方。卸载扩展即会删除这些数据。

网站图标由 Chrome 自身提供或直接从对应网站加载,与你正常浏览该网站时相同。

除了上面说的网站图标,扩展只有一处会联网,而且要你自己点:在设置里把字体换成「今楷」时,它从项目主页(`winzipsdo.github.io`,由 GitHub Pages 托管)下载一次字体文件,存在浏览器本地,之后不再联网。这次请求不带你的任何数据;和访问任何网站一样,GitHub 会看到你的 IP 地址。下载完会核对文件的哈希,对不上就不用、不存。不换字体,除了网站图标就没有别的网络请求。

**政策变更**:这份政策如有改动,会更新本页顶部的日期,并写进[更新日志](CHANGELOG.md)。

**联系方式**:如有问题,请在 https://github.com/winzipsdo/sweeping-monk/issues 提交。

## English

Sweeping Monk does not collect, transmit or sell any user data, and contains no analytics or third-party scripts.

To provide its features, Sweeping Monk reads and stores the following **locally in your browser**:

- **Tab information** (title, URL, favicon, window and position): to display and manage tabs in the side panel.
- **Content you create** (spaces, favorites, pinned tabs, aliases): stored in `chrome.storage.local`.
- **A snapshot of tab state** (each tab's URL, space, alias and parent tab): stored in `chrome.storage.local`, used only to restore that state after a browser restart.
- **Recently closed tabs**: read when you undo (click "Undo" or press Ctrl/Cmd+Z) or open "Recently closed" at the bottom left, to list and reopen closed tabs.
- **Browsing history**: when you type in the search box, pages from the last 30 days that match are read and listed in the results; clicking × on one deletes it. In no-history spaces and folders, a page you visit is deleted from history as soon as it is recorded; turning no-history on for a space or folder also deletes the pages currently open in it right away. Deletion is by URL, so every visit to that URL is removed, including visits from before the setting was turned on. Read locally, never sent anywhere.
- **Navigation addresses**: when a new tab loads, its address is read to tell whether it was opened from a link on a page (shown as a child tab) and whether that address is already open (no duplicate tabs). Compared locally, never sent anywhere.
- **Clipboard**: written only when you choose "Copy link address" or "Copy as Markdown"; the clipboard is never read.

All of this stays on your device and is never sent to the developer or any third party. Uninstalling the extension deletes it.

Favicons are provided by Chrome itself or loaded directly from the corresponding website, the same as when you browse that site.

Apart from the favicons above, the extension goes online in exactly one case, and only when you ask: if you switch the font to JinKai in settings, it downloads the font file once from the project homepage (`winzipsdo.github.io`, hosted on GitHub Pages) and keeps it in the browser; nothing is fetched after that. The request carries none of your data; as with any website, GitHub sees your IP address. The file's hash is checked after download; if it doesn't match, the file is neither used nor kept. If you never change the font, the extension makes no network requests other than favicons.

**Changes to this policy**: if this policy changes, the date at the top of this page is updated and the change is noted in the [changelog](CHANGELOG.md).

**Contact**: for questions, open an issue at https://github.com/winzipsdo/sweeping-monk/issues.
