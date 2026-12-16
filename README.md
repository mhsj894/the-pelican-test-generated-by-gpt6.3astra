# 鹈鹕测试　The Pelican Test

人类自古以来就痴迷于画鹈鹕骑自行车。

——早在自行车被发明之前。

**137 秒 · 1920 × 1080 · 60 帧/秒 · 120 BPM · 48 kHz 立体声**

**[在线播放](https://mhsj894.github.io/the-pelican-test-generated-by-gpt6.3astra/)** · [下载 1080p MP4](https://github.com/mhsj894/the-pelican-test-generated-by-gpt6.3astra/releases/latest/download/Pelican.mp4) · [下载离线播放器](https://github.com/mhsj894/the-pelican-test-generated-by-gpt6.3astra/releases/latest/download/Pelican.html) · [全部发布文件](https://github.com/mhsj894/the-pelican-test-generated-by-gpt6.3astra/releases/latest)

[![从撒哈拉岩画到代码绘图，二十种画风的电影画面](checks/Contact.jpg)](https://mhsj894.github.io/the-pelican-test-generated-by-gpt6.3astra/)

## 观看

GitHub Pages 提供单文件播放器。打开页面后，浏览器在本机绘制动画并合成声音。初次加载需几秒来准备笔触和音色。下载离线版后可用 Chrome 直接打开。要按固定帧率和原始字体观看，请下载电影版。

空格播放或暂停，暂停时左右方向键逐帧，播放时快退或快进五秒。Shift 加方向键切换章节，F 全屏。

本次发布为修订版，已修正后脑重线和素描排线越界。[检查记录](QA.md) · [音画校验和 SHA-256](checks/verification.json)

## 片场笔记

| 时间 | 画面 | 声音 |
| --- | --- | --- |
| 00:00 | 摹本与一条虚构史料 | 低音弦乐与第二句重音 |
| 00:05 | 撒哈拉、埃及 | 手鼓、合成吟唱、竖琴 |
| 00:17 | 汉画、唐线、宋山、虹桥 | 编钟、琵琶、古琴、笛子锣鼓 |
| 00:41 | 玛雅、莫卧儿、八大山人、皮影 | 陶笛、木鼓、西塔琴、塔布拉、箫、甘美兰 |
| 01:05 | 东海道、旋转星空、桥上路人 | 三味线、弦乐与突然失谐 |
| 01:23 | 楼梯影子、荧光屏 | 默片钢琴和管风琴，转入正弦波 |
| 01:35 | 跳坑、窗口抖动、磁带跳针 | 四声道芯片、合成消息音、慢速商场爵士 |
| 01:53 | 竖屏、代码绘图 | 流行节拍、钢琴和合成器 |
| 02:05 | 二十一席 | 齐奏，快门，车铃 |

1000 × 1000 画布单位的中间 562.5 单位构成宽银幕。帧时间独立决定姿态，踏板一秒一圈。每个画框中心在 5 + 6n 秒经过骑手。三个复古镜头只对表演抽帧，摄影机持续移动。预览走真实 AudioContext 时钟。离线版把同一套声部送入 OfflineAudioContext，导出 PCM WAV。磁带段先在 151.2 BPM、升四个半音的环境里制作，再以 0.7937 倍速回放，叠加 4.1 秒卷积混响、3910 Hz 低通、慢速音高摆动与底噪。每件乐器都是合成近似。

## 复现

本次环境为 Windows x64、Node 24、Google Chrome。依赖通过 package-lock.json 锁定。Node 20 以上可用，CHROME、FFMPEG、FFPROBE 环境变量可覆盖默认路径。源码包带有可直接打开的 `docs/index.html`。成片 MP4 在 Releases 中提供。

```powershell
npm.cmd ci
node tools/build.mjs
node tools/review.mjs study 1920 3 8 30 33 89 91.75 97.6 124 127 135.3
node tools/music.mjs
node tools/contours.mjs
node tools/render.mjs contourFix 60 0 137 4 1920
node tools/mux.mjs contourFix
node tools/verify.mjs
node tools/check.mjs
node tools/playthrough.mjs
```

本地生成的成片和播放器分别为 `out/Pelican.mp4` 和 `out/Pelican.html`。Pages 从 `main` 分支的 `docs/` 发布。更新预览时，将验收过的 `out/Pelican.html` 复制到 `docs/index.html` 后提交即可。

重做纸面纹理可运行 node tools/brush.mjs，通常直接使用已经生成的 src/kit/brush.jpg。渲染脚本用 Puppeteer、独立的本地 Chrome 进程、仅绑定回环地址的临时帧传输端口与 FFmpeg。成片中间帧为质量参数 0.967 的 JPEG，编码为 H.264、BT.709、AAC。不同浏览器、字体库与显示硬件会影响实时预览流畅度和栅格细节。

- [美术规范](STYLE.md) 与 [20 份场景简报](briefs/)。
- src/kit 提供笔刷、宣纸、烘焙图层与确定性噪声。src/beat 决定时间，src/rig 驱动车体、鹈鹕和影子。src/scenes 逐幕绘制。src/main 负责画框、镜头、题签及控制条。audio 保存合成器和乐谱。
- [第三方组件、许可及参考范围](THIRD_PARTY_NOTICES.md)。
