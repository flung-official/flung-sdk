/**
 * Hats for what a Flungie does and the time of year, drawn as the other accessories are (ACC_DRAW takes these in): a chef's
 * toque, a cowboy hat, a graduation cap, a straw sun hat and fluffy earmuffs. Store-only, weighted 0, so no seed wears one.
 */
import type { DrawContext, Drawn } from './accessories.js'
import { f } from './random.js'

/** The head's width where a hat's band sits, a little past the body each side. */
const bandWidth = ({ G }: Pick<DrawContext, 'G'>) => G.edgeX(-G.hh + 5) * 0.96 + 1.2

export const WORK_HAT_DRAW: Readonly<Record<string, (ctx: DrawContext) => Drawn>> = {
  chefHat(ctx) {
    // A tall puffed toque on a pleated band: three soft puffs over a straight crown.
    const { G, A, detail, sw } = ctx
    const T = -G.hh
    const bw = bandWidth(ctx)
    const cw = bw * 0.82
    let s = `<path d="M${f(-cw)} ${f(T + 3)}L${f(-cw * 1.02)} ${f(T - 7)}L${f(cw * 1.02)} ${f(T - 7)}L${f(cw)} ${f(T + 3)}Z" fill="${A.base}" stroke="${A.shade}" stroke-width="${sw(0.6)}" stroke-linejoin="round"/>`
    // The puffs, the middle one highest.
    s += `<g fill="${A.base}" stroke="${A.shade}" stroke-width="${sw(0.6)}">`
    s += `<circle cx="${f(-cw * 0.62)}" cy="${f(T - 9.5)}" r="${f(cw * 0.48)}"/><circle cx="${f(cw * 0.62)}" cy="${f(T - 9.5)}" r="${f(cw * 0.48)}"/><circle cx="0" cy="${f(T - 13)}" r="${f(cw * 0.56)}"/>`
    s += `</g>`
    // The seams between the puffs are covered by a clean fill, so only the outline shows.
    s += `<path d="M${f(-cw * 0.9)} ${f(T - 6)}L${f(cw * 0.9)} ${f(T - 6)}L${f(cw * 0.9)} ${f(T - 10)}L${f(-cw * 0.9)} ${f(T - 10)}Z" fill="${A.base}"/>`
    if (detail >= 1) for (const x of [-0.45, 0, 0.45]) s += `<path d="M${f(cw * x)} ${f(T + 1)}L${f(cw * x * 1.04)} ${f(T - 6)}" stroke="${A.shade}" stroke-width="${sw(0.7)}" stroke-linecap="round" opacity="0.5"/>`
    if (detail >= 2) s += `<circle cx="${f(-cw * 0.2)}" cy="${f(T - 15.5)}" r="${f(cw * 0.16)}" fill="#FFFFFF" opacity="0.7"/>`
    s += `<rect x="${f(-bw - 0.4)}" y="${f(T + 1.6)}" width="${f(bw * 2 + 0.8)}" height="6.4" rx="2.4" fill="${A.base}" stroke="${A.shade}" stroke-width="${sw(0.6)}"/>`
    return { front: s }
  },
  cowboyHat(ctx) {
    // A pinched crown with a dent on top and a band, over a wide brim that curls up at both ends.
    const { G, A, A2, detail, sw } = ctx
    const T = -G.hh
    const bw = bandWidth(ctx)
    const brim = T + 4
    const cw = bw * 0.78
    const band = A2 ?? { base: A.deep, shade: A.deep, light: A.light, deep: A.deep }
    let s = `<path d="M${f(-bw - 5)} ${f(brim - 4)}Q${f(-bw - 3)} ${f(brim + 2.6)} 0 ${f(brim + 2.4)}Q${f(bw + 3)} ${f(brim + 2.6)} ${f(bw + 5)} ${f(brim - 4)}Q${f(bw + 2)} ${f(brim - 0.4)} 0 ${f(brim - 1)}Q${f(-bw - 2)} ${f(brim - 0.4)} ${f(-bw - 5)} ${f(brim - 4)}Z" fill="${A.shade}"/>`
    s += `<path d="M${f(-cw)} ${f(brim - 0.6)}C${f(-cw * 1.04)} ${f(T - 9)} ${f(-cw * 0.72)} ${f(T - 16)} ${f(-cw * 0.3)} ${f(T - 15)}Q0 ${f(T - 12)} ${f(cw * 0.3)} ${f(T - 15)}C${f(cw * 0.72)} ${f(T - 16)} ${f(cw * 1.04)} ${f(T - 9)} ${f(cw)} ${f(brim - 0.6)}Z" fill="${A.base}"/>`
    s += `<path d="M${f(-cw * 1.02)} ${f(brim - 1)}L${f(cw * 1.02)} ${f(brim - 1)}L${f(cw * 1.04)} ${f(brim - 4.2)}L${f(-cw * 1.04)} ${f(brim - 4.2)}Z" fill="${band.base}"/>`
    if (detail >= 1) s += `<path d="M0 ${f(T - 12)}Q${f(-cw * 0.1)} ${f(T - 7)} 0 ${f(brim - 4.6)}" fill="none" stroke="${A.shade}" stroke-width="${sw(0.9)}" stroke-linecap="round" opacity="0.5"/>`
    if (detail >= 2) s += `<path d="M${f(-cw * 0.7)} ${f(T - 8)}Q${f(-cw * 0.72)} ${f(T - 4)} ${f(-cw * 0.6)} ${f(brim - 5)}" fill="none" stroke="${A.light}" stroke-width="${sw(0.8)}" stroke-linecap="round" opacity="0.5"/>`
    return { front: s }
  },
  gradCap(ctx) {
    // A skullcap with a flat square board on top, seen a little from the front, and a tassel hanging off one corner.
    const { G, A, detail, sw } = ctx
    const T = -G.hh
    const bw = bandWidth(ctx)
    const cap = `<path d="M${f(-bw * 0.9)} ${f(T + 5)}C${f(-bw * 0.92)} ${f(T - 3)} ${f(bw * 0.92)} ${f(T - 3)} ${f(bw * 0.9)} ${f(T + 5)}Z" fill="${A.base}"/>`
    const by = T - 4.5
    const half = bw * 1.25
    let s = cap
    s += `<path d="M${f(-half)} ${f(by)}L0 ${f(by - 4.6)}L${f(half)} ${f(by)}L0 ${f(by + 4.6)}Z" fill="${A.base}" stroke="${A.shade}" stroke-width="${sw(0.7)}" stroke-linejoin="round"/>`
    if (detail >= 1) s += `<path d="M${f(-half * 0.55)} ${f(by - 2)}L0 ${f(by - 4.1)}" stroke="${A.light}" stroke-width="${sw(0.8)}" stroke-linecap="round" opacity="0.45"/>`
    // The tassel: a button in the middle, a cord to the near corner, and the tassel hanging from it.
    const tx = half * 0.86
    s += `<path d="M0 ${f(by)}Q${f(tx * 0.6)} ${f(by - 0.6)} ${f(tx)} ${f(by + 0.6)}L${f(tx)} ${f(by + 7)}" fill="none" stroke="#F5BC3C" stroke-width="${sw(0.9)}" stroke-linecap="round"/>`
    s += `<path d="M${f(tx - 1.5)} ${f(by + 6.4)}L${f(tx + 1.5)} ${f(by + 6.4)}L${f(tx + 1.9)} ${f(by + 10.8)}L${f(tx - 1.9)} ${f(by + 10.8)}Z" fill="#F5BC3C"/>`
    s += `<circle cx="0" cy="${f(by)}" r="1.3" fill="#F5BC3C"/>`
    return { front: s }
  },
  sunHat(ctx) {
    // A straw hat with a wide, soft brim that dips at the front, a round crown, and a ribbon tied in a bow.
    const { G, A, A2, detail, sw } = ctx
    const T = -G.hh
    const bw = bandWidth(ctx)
    const brim = T + 4.4
    const ribbon = A2 ?? { base: '#FF7E6E', shade: '#D9584A', light: '#FFB3A8', deep: '#B5463A' }
    let s = `<ellipse cx="0" cy="${f(brim)}" rx="${f(bw + 8)}" ry="4.6" fill="${A.shade}"/><ellipse cx="0" cy="${f(brim - 0.6)}" rx="${f(bw + 7.4)}" ry="3.8" fill="${A.base}"/>`
    s += `<path d="M${f(-bw * 0.72)} ${f(brim - 1)}C${f(-bw * 0.76)} ${f(T - 10.5)} ${f(bw * 0.76)} ${f(T - 10.5)} ${f(bw * 0.72)} ${f(brim - 1)}Z" fill="${A.base}"/>`
    if (detail >= 2)
      for (let i = 1; i <= 3; i++) s += `<path d="M${f(-bw * (0.72 - i * 0.04))} ${f(brim - 1 - i * 2.4)}Q0 ${f(brim - 3 - i * 2.6)} ${f(bw * (0.72 - i * 0.04))} ${f(brim - 1 - i * 2.4)}" fill="none" stroke="${A.shade}" stroke-width="0.6" opacity="0.5"/>`
    s += `<path d="M${f(-bw * 0.74)} ${f(brim - 1.2)}Q0 ${f(brim - 3.4)} ${f(bw * 0.74)} ${f(brim - 1.2)}L${f(bw * 0.73)} ${f(brim - 4.2)}Q0 ${f(brim - 6.4)} ${f(-bw * 0.73)} ${f(brim - 4.2)}Z" fill="${ribbon.base}"/>`
    // The bow, at the side.
    const bx = bw * 0.6
    const byy = brim - 2.8
    s += `<path d="M${f(bx)} ${f(byy)}L${f(bx + 3.6)} ${f(byy - 2.4)}L${f(bx + 3.6)} ${f(byy + 2.4)}ZM${f(bx)} ${f(byy)}L${f(bx - 3.2)} ${f(byy - 2.2)}L${f(bx - 3.2)} ${f(byy + 2.2)}Z" fill="${ribbon.base}" stroke="${ribbon.shade}" stroke-width="${sw(0.5)}" stroke-linejoin="round"/>`
    if (detail >= 1) s += `<circle cx="${f(bx)}" cy="${f(byy)}" r="1.1" fill="${ribbon.shade}"/>`
    return { front: s }
  },
  earmuffs(ctx) {
    // A thin band over the head and a fluffy muff over each side, its fuzz a ring of soft bumps.
    const { G, A, detail, sw } = ctx
    const y0 = -G.hh * 0.08
    const xr = G.edgeX(y0)
    const T = -G.hh
    const band = `M${f(-xr + 0.4)} ${f(y0 - 4)}C${f(-xr - 0.6)} ${f(T - 9)} ${f(xr + 0.6)} ${f(T - 9)} ${f(xr - 0.4)} ${f(y0 - 4)}`
    let s = `<path d="${band}" fill="none" stroke="${A.deep}" stroke-width="${sw(1.6)}" stroke-linecap="round"/>`
    for (const m of [-1, 1]) {
      const cx = m * xr
      let fuzz = ''
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2
        fuzz += `<circle cx="${f(cx + Math.cos(a) * 4.4)}" cy="${f(y0 + Math.sin(a) * 4.4)}" r="2.2"/>`
      }
      s += `<g fill="${A.base}">${fuzz}<circle cx="${f(cx)}" cy="${f(y0)}" r="4.8"/></g>`
      if (detail >= 1) s += `<circle cx="${f(cx)}" cy="${f(y0)}" r="2.6" fill="${A.shade}" opacity="0.45"/>`
      if (detail >= 2) s += `<circle cx="${f(cx - 1.8)}" cy="${f(y0 - 2.2)}" r="1.2" fill="${A.light}" opacity="0.8"/>`
    }
    return { front: s }
  },
}
