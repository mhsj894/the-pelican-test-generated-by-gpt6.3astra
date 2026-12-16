export const duration = 137,
  bpm = 120,
  beat = 0.5,
  road = 660
export const scenes = [
  ['序章', 'PROLOGUE', ''],
  ['撒哈拉岩画', 'Saharan Rock Art', '约前 4000'],
  ['埃及壁画', 'Egyptian Wall Painting', '约前 1300'],
  ['汉画像石拓片', 'Han Stone Rubbing', '约 100 年'],
  ['唐代白描', 'Tang Line Painting', '约 750 年'],
  ['宋代山水', 'Northern Song Landscape', '约 1000 年'],
  ['清明上河图', 'Along the River', '约 1100 年'],
  ['玛雅抄本', 'Maya Codex', '约 1200 年'],
  ['莫卧儿细密画', 'Mughal Miniature', '约 1600 年'],
  ['八大山人写意', 'Bada Shanren · Freehand Ink', '约 1690 年'],
  ['爪哇皮影戏', 'Wayang Kulit', '约 1800 年'],
  ['浮世绘', 'Ukiyo-e · Tōkaidō', '1830s'],
  ['星月夜', 'The Starry Night', '1889'],
  ['呐喊', 'The Scream', '1893'],
  ['诺斯费拉图', 'Nosferatu', '1922'],
  ['示波器矢量图', 'Oscilloscope', '1950s'],
  ['像素游戏', '8-bit Arcade', '1980s'],
  ['聊天窗口', 'Instant Messenger', '2000s'],
  ['蒸汽波', 'Vaporwave', '2010s'],
  ['竖屏短视频', 'Vertical Video', '2020s'],
  ['代码美学', 'Poetry in Code', '2020s'],
  ['新闻发布会', 'PRESS CONFERENCE', ''],
]
export const start = (i) => (i === 0 ? 0 : 5 + (i - 1) * 6)
export function clock(t) {
  let i = Math.min(21, 1 + Math.floor((t - 5) / 6))
  return { i, t: t - start(i), name: scenes[i][0] }
}
export function frame(i, t) {
  let hz = { 10: 9, 16: 12, 17: 8 }[i],
    q = hz ? Math.floor(t * hz + 1e-6) / hz : t
  return {
    i,
    t,
    q,
    x: 500 - 85 * Math.sin((t * Math.PI) / 3),
    y: road,
    k: 0.95,
    pan: 110 * t,
    phase: q * 2 * Math.PI,
  }
}
