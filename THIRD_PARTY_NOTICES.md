# 第三方组件与创作说明

## 创作范围

《鹈鹕测试》是本项目独立编写的代码动画。创作前通过 GitHub 只读访问 [Tunai-0511/meme67-art-history](https://github.com/Tunai-0511/meme67-art-history) 的 README.md、README_SHARE.md、LICENSE、LICENSE-MEDIA.md 和 NOTICE.md。参考的是分场制作、时间轴和验收方法。没有复用仓库的源代码片段、简报、音视频、截图、封面或渲染帧，没有建立 fork。

题材涉及的古代艺术、十九世纪绘画及默片时代表现主义均通过程序重新构图。默片镜头是独立设计的楼梯与影子。埃及及玛雅的装饰符号为美术演绎，埃及王名圈保留中文题意。聊天软件、游戏关卡、短视频界面、机构、铃声和人物均为虚构。音乐与拟音从波形、噪声、物理参数与滤波器生成，唱声为合成元音，未用语音或乐器采样。

## 软件

- [p5.js 2.4.0](https://github.com/processing/p5.js/tree/v2.4.0) © Processing Foundation and p5.js contributors，LGPL-2.1。[完整许可](licenses/p5-LGPL-2.1.txt)。预览内嵌 npm 发行版的 p5.min.js。构建脚本在外层传入离线翻译响应，避免联网。可替换本地 node_modules/p5/lib/p5.min.js 并重新执行 node tools/build.mjs。源文件及构建入口随项目提供。
- [p5.brush 3.3.2](https://github.com/acamposuribe/p5.brush/blob/main/LICENSE.md) © 2023–2026 Alejandro Campos Uribe，MIT。[完整许可](licenses/p5.brush-MIT.md)。仅用于生成本项目原创的纸面笔触层，工具为 tools/brush.mjs。
- [Puppeteer Core](https://github.com/puppeteer/puppeteer) 24.43.1，Apache-2.0。[esbuild](https://github.com/evanw/esbuild) 0.28.2，MIT。它们分别驱动本机 Chrome 及打包模块。
- [FFmpeg 与 FFprobe](https://ffmpeg.org/) 作为本地独立工具执行。Windows 安装包 @ffmpeg-installer/win32-x64 和 @ffprobe-installer/win32-x64 标示 GPL-3.0。程序包、浏览器和编码器二进制均未随本次源码压缩包分发。
- 中文字体来自系统，优先用华文宋体、宋体、华文楷体、楷体及微软雅黑。西文字体使用系统 Georgia 和 Consolas。未分发字体文件。
