# 鹈鹕测试　The Pelican Test

人类自古以来就痴迷于画鹈鹕骑自行车。

——早在自行车被发明之前。

**第三版 · 137 秒 · 1920 × 1080 · 60 帧/秒 · 120 BPM · 48 kHz 立体声**

**[在线播放](https://mhsj894.github.io/the-pelican-test-generated-by-gpt6.3astra/)** · [下载离线播放器](https://github.com/mhsj894/the-pelican-test-generated-by-gpt6.3astra/releases/download/v3.0.2/Pelican.html) · [v3.0.2 发布页](https://github.com/mhsj894/the-pelican-test-generated-by-gpt6.3astra/releases/tag/v3.0.2)

[二十幕巡览](checks/Contact.jpg) · [动作校样](checks/Motion.jpg) · [逐幕修订记录](CUT.md) · [检查报告](QA.md)

![从撒哈拉岩画到代码绘图，二十种画风的电影画面](checks/Contact.jpg)

## 观看

点击上方的「在线播放」，或用 Chrome 打开下载的 `Pelican.html`。源码包内也可以直接打开 `docs/index.html`。所有场景、笔触与乐谱均随播放器提供。加载时浏览器会用几秒钟生成画面缓存和音色。需要固定帧率的视频时，可按下方步骤在本机渲染。

空格播放或暂停，暂停时左右方向键逐帧，播放时快退或快进五秒。Shift 加方向键切换章节，F 全屏。

v3.0.2 针对实时播放优化了图层缓存。虹桥上的摊位、船身、宫廷宾客的刺绣与油彩羽毛都会提前绘制。水墨蜻蜓的双翼仍独立振动，皮影、像素游戏与聊天动图在同一姿势停留时复用画面，镜头保持平移。离线逐帧导出保留原来的矢量绘制。

第三版保留时长、原谱和过框节奏，重绘片头、二十幕和发布会。埃及段保留侧脸，踏板与墙面持续运动。汉代四蹄交替着地，车夫手中的缰绳跟着马头起伏。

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

1000 × 1000 画布单位的中间 562.5 单位构成宽银幕。帧时间独立决定姿态，踏板平均一秒一圈。每个画框中心在 5 + 6n 秒经过骑手。三个复古镜头只对表演抽帧，摄影机持续移动。预览走真实 AudioContext 时钟。离线版把同一套声部送入 OfflineAudioContext，导出 PCM WAV。磁带段先在 151.2 BPM、升四个半音的环境里制作，再以 0.7937 倍速回放，叠加 4.1 秒卷积混响、3910 Hz 低通、慢速音高摆动与底噪。每件乐器都是合成近似。

## 复现

本次环境为 Windows x64、Node 24、Google Chrome。依赖通过 package-lock.json 锁定。Node 20 以上可用，CHROME、FFMPEG、FFPROBE 环境变量可覆盖默认路径。源码包带有可直接打开的 `docs/index.html`。需要 MP4 时可在本地生成。

```powershell
npm.cmd ci
node tools/build.mjs
node tools/review.mjs study 1920 3 8 30 33 89 91.75 97.6 124 127 135.3
node tools/music.mjs
node tools/contours.mjs
node tools/motion.mjs
node tools/render.mjs v3final 60 0 137 4 1920
node tools/mux.mjs v3final
node tools/verify.mjs
node tools/scan.mjs
node tools/plates.mjs
node tools/check.mjs
node tools/check-bridge.mjs
node tools/profile.mjs
node tools/playthrough.mjs
```

本地生成的成片和播放器分别为 `out/Pelican.mp4` 和 `out/Pelican.html`。运行 `tools/plates.mjs` 时可依次传入新版和旧版 MP4 的路径。省略旧版时会尝试在 `review/v2-original` 中寻找第二版，找不到则比较第三版中两个时刻的姿态。

重做纸面纹理可运行 node tools/brush.mjs，通常直接使用已经生成的 src/kit/brush.jpg。渲染脚本用 Puppeteer、独立的本地 Chrome 进程、仅绑定回环地址的临时帧传输端口与 FFmpeg。成片中间帧为质量参数 0.991 的 JPEG，编码为 H.264、BT.709、AAC。不同浏览器、字体库与显示硬件会影响实时预览流畅度和栅格细节。

- [美术规范](STYLE.md) 与 [20 份场景简报](briefs/)。
- src/kit 提供笔刷、宣纸、烘焙图层与确定性噪声。src/beat 决定时间，src/rig 驱动车体、鹈鹕和影子。src/scenes 逐幕绘制。src/main 负责画框、镜头、题签及控制条。audio 保存合成器和乐谱。
- [第三方组件、许可及参考范围](THIRD_PARTY_NOTICES.md)。
