# Chrome 应用商店上架资料

在 [开发者信息中心](https://chrome.google.com/webstore/devconsole) 新建项目后,把下面的内容对应填进去。

## 上传的文件

- 扩展包:`dist/sweeping-monk-<版本号>.zip`,用 `npm run pack` 生成(不在 git 里)
- 商店图标:`icons/128.png`
- 截图(1280×800):`store/screenshot-1-tabs.jpg`、`screenshot-2-child-tabs.jpg`、`screenshot-3-spaces-dark.jpg`
- 小型宣传图(440×280):`store/promo-small-440x280.jpg`
- 英文版截图和小型宣传图在 `store/en/` 下,文件名相同。在开发者信息中心给英文(English)语言单独上传,商店会按用户的语言显示对应的图
- 以上图片都用 `npm run screenshots` 重新生成

## 商品详情(Store listing)

**名称**:赭(取自 manifest,英文界面为 Sweeping Monk)

**简短说明**(取自 `_locales/*/messages.json` 的 description,132 字符以内,商店按语言显示):

> 扫地扫地扫心地,心地不扫空扫地。标签页竖着排进 Chrome 侧边栏,各安其位;久不去看的落了叶,一扫即净。
>
> Sweep the floor, sweep the mind. Vertical tabs in Chrome's side panel, each in its place; idle ones gather leaves to sweep away.

**详细说明**(两种语言各填一份:英文填在默认语言 English 下,中文填在「中文(简体)」下):

中文:

```
标签页开多了,心也跟着乱。扫地,也扫心地。

「赭」把标签页搬到浏览器侧边栏,竖着排开,各安其位,用更适合宽屏的方式管理它们。

【垂直标签栏】
· 标签页纵向排列,标题不再被挤成一小截
· 拖拽排序,中键关闭,正在发声的标签一键静音
· Ctrl/Cmd、Shift 点击多选,一起拖动、移走、关闭
· 方向键移动选中框,回车打开、Delete 关闭
· 顶部搜索栏:输入即过滤标签页,还会列出最近 30 天里匹配的历史网页;回车直接打开网址或搜索
· 一键按域名整理,同一个网站的标签页排在一起

【和顶部标签栏同步】
· 顶部原生标签栏的顺序始终和侧边栏一致,在哪边拖动都会同步
· 每个空间是顶部的一个标签页分组,切换空间时其他空间自动折叠
· Chrome 的拆分视图在侧边栏里也挨在一起,拖动时不会被拆开;也可以在侧边栏里把两个标签页拼成拆分视图

【子标签】
· 从某个页面里打开的链接,自动缩进归到它下面
· 把标签页拖到另一个标签页上即可归组,拖出来即可移出
· 关闭父标签时,子标签一并关闭

【收藏夹与固定标签】
· 收藏夹:顶部的图标网格,常用网站一点即达,所有空间共用
· 固定标签:关闭后仍保留入口,再点重新打开
· 固定标签可以分文件夹,折叠起来更清爽
· 固定标签点进别的页面后,一键回到原来的地址

【空间】
· 用空间把工作、学习、生活分开,每个空间有自己的主题色、固定标签和标签页
· 底部圆点一键切换
· 可以把空间或文件夹设成「不记录历史」:在里面访问的网页立刻从浏览历史里删掉

【足迹与落叶】
· 足迹:最近离开的几个标签页左边有一道主题色竖条,慢慢淡去,方便找回去
· 落叶:很久没去看的标签页,行尾慢慢落上叶子,一眼看出哪些可以关了;鼠标来回一扫就扫掉

【少开重复的标签页】
· 打开已经开着的网址时,直接切到那个标签页
· 打开收藏或固定过的网址时,直接用那个收藏或固定标签打开

【别名】
· 给标签页起个自己的名字,显示在标题左侧,搜索也能匹配

【省内存】
· 休眠:把暂时不看的标签页从内存里卸下,标签页还在,点回去重新加载
· 保持唤醒:音乐、聊天这类要一直在后台的标签页,不让 Chrome 的「节省内存」回收

【不怕误操作】
· 关闭标签页、按域名整理、取消固定都可以撤销,支持 Ctrl/Cmd+Z 连续撤销,在顶部标签栏关掉的也能恢复
· 底部一键查看最近关闭的标签页,点一下就恢复
· 浏览器重启后,空间、子标签、别名自动恢复

【其他】
· 把整个空间的标签页复制成 Markdown 列表,直接贴进笔记或 AI 对话
· 浅色、深色跟随系统,也可以手动选
· 字体可以换成仓耳今楷
· 中文、English 两种界面

【隐私】
· 不收集任何数据,所有内容只保存在本机
· 除了加载网站图标,唯一会联网的地方:在设置里把字体换成今楷时,从项目主页下载一次字体文件
· 开源:https://github.com/winzipsdo/sweeping-monk

使用方法:点击工具栏上的「赭」图标,或按 Alt+S 打开侧边栏。

说明:顶部原生标签栏仍然保留,「赭」会让它的顺序和侧边栏保持一致,并把其他空间的标签页折叠起来。
```

English:

```
Too many tabs, and the mind gets cluttered with them. Sweep the floor, sweep the mind.

Sweeping Monk moves your tabs into Chrome's side panel as a vertical list, each in its place, a better fit for wide screens.

VERTICAL TABS
· Tabs stacked top to bottom, so titles are no longer squeezed to a few letters
· Drag to reorder, middle-click to close, one click to mute a tab playing sound
· Ctrl/Cmd- and Shift-click to select several, then drag, move or close them together
· Arrow keys move a cursor; Enter opens, Delete closes
· Search box: type to filter tabs, with matching pages from the last 30 days of history below; Enter opens a URL or searches
· Tidy by domain in one click: tabs from the same site sit together

SYNCED WITH CHROME'S TAB STRIP
· The native tab strip always keeps the sidebar's order; drag in either one and the other follows
· Each space is a tab group in the tab strip; switching spaces collapses the others
· Chrome's split views stay together in the sidebar and never break while dragging; you can also pair two tabs into a split view from the sidebar

CHILD TABS
· Links opened from a page are indented under it
· Drag a tab onto another to nest it, drag it out to un-nest
· Closing a parent closes its children

FAVORITES AND PINNED TABS
· Favorites: an icon grid at the top for the sites you use most, shared by all spaces
· Pinned tabs: closing the tab keeps the pin; click it to reopen
· Group pinned tabs into folders and fold them away
· When a pinned tab wanders off to another page, one click takes it back home

SPACES
· Keep work, study and life apart; each space has its own color, pinned tabs and tabs
· Switch with the dots at the bottom
· Mark a space or folder as no-history: pages visited from it are removed from browser history right away

FOOTPRINTS AND FALLEN LEAVES
· Footprints: the last few tabs you left get a fading colored bar, so you can find your way back
· Fallen leaves: tabs you haven't visited in a while slowly gather leaves, so you can spot what's safe to close; sweep the mouse across to clear them

NO DUPLICATE TABS
· Opening an address that's already open switches to that tab
· Opening a favorite's or pinned tab's address opens it as that favorite or pinned tab

ALIASES
· Give a tab your own short name, shown before the title and matched by search

SAVE MEMORY
· Sleep: unload a tab you're not using; it stays in the list and reloads when you return
· Keep awake: stop Chrome's Memory Saver from unloading music or chat tabs

UNDO ANYTHING
· Closing tabs, tidying and unpinning can be undone, step by step with Ctrl/Cmd+Z, even for tabs closed from the tab strip
· Recently closed tabs are one click away at the bottom
· Spaces, child tabs and aliases come back after a browser restart

ALSO
· Copy a whole space as a Markdown list, ready to paste into notes or an AI chat
· Light and dark mode follow the system, or pick one
· Switch the font to Tsanger JinKai
· English and Chinese interface

PRIVACY
· Collects nothing; everything stays on your device
· Apart from loading site icons, the only time it goes online: when you switch the font to JinKai in settings, the font file is downloaded once from the project homepage
· Open source: https://github.com/winzipsdo/sweeping-monk

How to use: click the Sweeping Monk icon in the toolbar, or press Alt+S, to open the side panel.

Note: Chrome's native tab strip stays; Sweeping Monk keeps its order in step with the sidebar and collapses the other spaces' tabs.
```

**类别**:工作流程与规划(Workflow & Planning)

**语言**:English(默认,和 manifest 的 default_locale 一致)、中文(简体)。名称和简短说明商店会按语言从 `_locales` 里取;详细说明和图片要在开发者信息中心里给每种语言分别填。

**官方网址(主页)**:https://winzipsdo.github.io/sweeping-monk/

**支持网址**:https://github.com/winzipsdo/sweeping-monk/issues

**联系方式**:用户的问题和反馈都走上面的 GitHub issues。开发者信息中心要求的联系邮箱在账号设置里填写并验证,不写在这里。

## 隐私权规范(Privacy practices)

**单一用途说明**:

> 在浏览器侧边栏中以垂直列表的方式显示和管理当前窗口的标签页(排序、分组、固定、命名、关闭与恢复)。

**权限理由**(每项权限都要填):

| 权限 | 理由 |
| --- | --- |
| `sidePanel` | 扩展的全部界面都显示在浏览器侧边栏中。 |
| `tabs` | 读取标签页的标题、网址和图标以在侧边栏中列出,并执行用户发起的切换、移动、关闭、新建操作。 |
| `storage` | 在本地保存用户创建的空间、收藏夹、固定标签、别名,以及用于重启后恢复的标签页状态。 |
| `favicon` | 通过 Chrome 本地的网站图标缓存,为收藏夹、固定标签、历史搜索结果、「最近关闭」菜单以及没有自带图标的标签页显示对应网站的图标。 |
| `search` | 用户在侧边栏搜索框输入关键词并回车时,用浏览器的默认搜索引擎进行搜索。 |
| `sessions` | 用户撤销「关闭标签页」时,从浏览器的最近关闭记录中恢复该标签页(保留其历史记录);用户打开左下角的「最近关闭」菜单时,列出最近关闭的 10 个标签页,点哪个就恢复哪个。 |
| `history` | 用户在侧边栏搜索框输入关键词时,在本机读取最近 30 天里匹配的网页并列在搜索结果里,用户点 × 时删除该条;在用户设为「不记录历史」的空间和文件夹里,刚访问的网址被记入历史后立即删除,用户打开这个设置时其中正开着的网页也立即删除(按网址删除,会删掉该网址的全部访问记录,包括设置之前的)。只在本机读取,不上传。 |
| `webNavigation` | 识别新标签页是否由某个页面里的链接打开,以便把它显示为该页面的子标签;并读取新标签页载入的网址,判断这个地址是否已经开着(相同地址只开一份,切到已有的标签页)。只在本机比对,不上传。 |
| `tabGroups` | 把用户的每个空间显示为顶部标签栏中的一个标签页分组,并在切换空间时折叠其他空间的分组。 |

**是否使用远程代码**:否。

**数据使用声明**:不勾选任何数据类型(扩展不收集、不传输用户数据),并勾选三项合规声明。
如果审核认为读取标签页网址、浏览历史和导航地址属于「网络浏览记录」,则勾选该项并说明:网络浏览记录:仅在本机用于显示标签页列表、搜索和查重,不传输。

**隐私权政策网址**:

> https://github.com/winzipsdo/sweeping-monk/blob/main/PRIVACY.md

## 分发(Distribution)

- 免费
- 公开范围:公开(想先自己试用可选「不公开」,只有拿到链接的人能安装)
- 地区:所有地区

## 重新打包

先把 `manifest.json` 里的 `version` 调高,再运行:

```bash
npm run pack
```

会生成 `dist/sweeping-monk-<版本号>.zip`,只包含扩展运行需要的文件。完整的发版步骤见 README 的「发布新版本」。
