# 《鹈鹕测试》共用规格
每格 6 秒，三小节，踏板平均一秒一圈。在 src/scenes/NN.js 导出 export function draw(c,f)，c 是 p5 的 CanvasRenderingContext2D。上方 y=218.75，下方 781.25，宽 0 至 1000，路 y=660。支持局部时间 -0.42 至 6.42，画满画布，固定种子，不能依赖前一帧。主调度器自动叠加前 2.6 秒的中英年代题签以及穿框镜头。题签在左上 x35..355 y242..318，水墨及浮世绘靠左竖排。竖屏片名在手机界面内，编辑器题签靠右，让出代码栏。
f.i 编号，f.t 平滑秒数，f.q 为动作时钟（10、16、17 自动抽帧），f.pan 向左卷动距离。入场出场的骑手使用 rider(c,f.x,f.y,f.k,f.q,options)，姿态见 src/rig/bird.js，风格须单独设计。自绘眼睛时使用 eyeStyle: false，贴身头饰可用 headShift: 0 绑定。排线放在 bodyHatch、pouchHatch、wingHatch 内裁切。共享绘图与缓存见 src/kit/index.js，水墨见 src/kit/ink.js。用 scene 编号命名缓存。避免每帧渲染复杂静态纹理。严禁外来素材。
本地预览命令 node tools/review.mjs 名字 960 具体秒数... 生成 review/名字.jpg 和各秒图。按 5+6*(编号-1) 取开场秒数。
