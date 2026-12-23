import { useEffect, useRef } from 'react';
import DOTS from './dots.json';
import { KITTY } from './content.js';
import { Story } from './bits.jsx';
import { track, step, lin, useStill, useTall } from './scroll.js';

const N = DOTS.length / 4, SHOPS = 300, CX = .49, CY = .4;
const VS = `attribute vec2 a; attribute vec4 b; uniform vec2 res, org; uniform float size, zoom, keep, gone, lit, d; uniform vec4 grid; uniform vec2 cr; varying vec3 col; varying float al, rad;
void main(){ float idx=b.z; vec2 c=vec2(${CX},${CY}); vec2 p=org+((a-c)*zoom+c)*size; float r=b.x*size*zoom*.0051;
 vec3 ink=vec3(.078,.071,.059), red=vec3(.843,.149,.118); col=mix(ink,red,b.y); al=1.;
 if(idx>=0.){ float t=clamp(keep*1.7-b.w*.7,0.,1.); t=t*t*(3.-2.*t); vec2 g=grid.xy+vec2(mod(idx,cr.x)+.5,floor(idx/cr.x)+.5)*grid.zw; p=mix(p,g,t); r=mix(r,grid.z*.36,t); float on=step(idx+.5,lit); col=mix(col,mix(ink,red,on),t); r*=1.+.35*on*(1.-smoothstep(0.,14.,lit-idx)); }
 else { al=1.-gone; r*=1.-gone; }
 rad=r*d; gl_PointSize=min(rad*2.+2.,240.); vec2 q=p/res*2.-1.; gl_Position=vec4(q.x,-q.y,0.,1.); }`;
const FS = `precision mediump float; varying vec3 col; varying float al, rad; void main(){ float R=min(rad,119.), l=length(gl_PointCoord-.5)*(R*2.+2.); float m=clamp(R-l+.5,0.,1.)*al; gl_FragColor=vec4(col*m,m); }`;

function layout() {
  const tall = innerWidth / innerHeight < .9, w = innerWidth, h = innerHeight, cols = tall ? 20 : 20, rows = SHOPS / cols;
  if (tall) { const c = Math.min((w - 40) / cols, h * .4 / rows); return { cols, size: Math.min(w * 1.12, h * .72), ox: .5, cell: c, gx: (w - c * cols) / 2, gy: h * .135, tall }; }
  const c = Math.min(w * .5 / cols, (h - 190) / rows); return { cols, size: h * .98, ox: .7, cell: c, gx: w - c * cols - Math.max(28, w * .05), gy: (h - c * rows) / 2 + 26, tall };
}

/* The portrait is made of dots. It stands against the right edge, where the photo is cropped at the shoulder. Closer, and 300 of them turn out to be shops. */
export default function Dots() {
  const box = useRef(), cv = useRef(), num = useRef(), a = useRef(), b = useRef(), c = useRef(); const still = useStill(), tall = useTall();
  useEffect(() => {
    const gl = cv.current.getContext('webgl', { antialias: false, premultipliedAlpha: true }); if (!gl) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr); const U = (n) => gl.getUniformLocation(pr, n);
    let L = layout(); const data = new Float32Array(N * 6);
    const near = [...Array(N).keys()].filter((i) => DOTS[i * 4 + 2] > 22).sort((i, j) => Math.hypot(DOTS[i * 4] / 1000 - CX, (DOTS[i * 4 + 1] / 1000 - CY) * 1.3) - Math.hypot(DOTS[j * 4] / 1000 - CX, (DOTS[j * 4 + 1] / 1000 - CY) * 1.3)).slice(0, SHOPS);
    const seat = new Map(); near.sort((i, j) => DOTS[i * 4 + 1] - DOTS[j * 4 + 1]); for (let r = 0; r < SHOPS / L.cols; r++) near.slice(r * L.cols, (r + 1) * L.cols).sort((i, j) => DOTS[i * 4] - DOTS[j * 4]).forEach((d, k) => seat.set(d, r * L.cols + k));
    for (let i = 0; i < N; i++) data.set([DOTS[i * 4] / 1000, DOTS[i * 4 + 1] / 1000, DOTS[i * 4 + 2] / 99, DOTS[i * 4 + 3], seat.has(i) ? seat.get(i) : -1, (i * 7919 % 997) / 997], i * 6);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); for (const [n, s, o] of [['a', 2, 0], ['b', 4, 8]]) { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 24, o); }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const u = Object.fromEntries(['res', 'org', 'size', 'zoom', 'keep', 'gone', 'lit', 'd', 'grid', 'cr'].map((n) => [n, U(n)]));
    const draw = (p0) => {
      const p = still ? 1 : p0; L = layout(); const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight, k = cv.current; if (k.width !== Math.round(w * d) || k.height !== Math.round(h * d)) { k.width = Math.round(w * d); k.height = Math.round(h * d); } gl.viewport(0, 0, k.width, k.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      const z = Math.pow(L.tall ? 7 : 5.4, step(.08, .5, p)), e = lin(.56, .86, p), lit = p < .56 ? 0 : Math.min(SHOPS, Math.max(1, Math.round(Math.pow(SHOPS, e))));
      gl.uniform2f(u.res, w, h); gl.uniform2f(u.org, Math.max(w * L.ox - L.size / 2, w - L.size),  L.tall ? h - L.size : h - L.size * .97); gl.uniform1f(u.size, L.size); gl.uniform1f(u.zoom, z); gl.uniform1f(u.keep, lin(.36, .56, p)); gl.uniform1f(u.gone, step(.34, .48, p)); gl.uniform1f(u.lit, lit); gl.uniform1f(u.d, d); gl.uniform4f(u.grid, L.gx, L.gy, L.cell, L.cell); gl.uniform2f(u.cr, L.cols, 0); gl.drawArrays(gl.POINTS, 0, N);
      num.current.textContent = lit === SHOPS ? '300+' : lit; a.current.style.opacity = 1 - step(.14, .22, p); b.current.style.opacity = step(.3, .37, p) * (1 - step(.5, .55, p)); const s = step(.54, .62, p); c.current.style.opacity = s; c.current.inert = s < .5;
    };
    const tr = track(box.current, draw, { settle: [.4, .87] }); return () => tr.stop();
  }, [still, tall]);
  return (
    <section className="dots pinned" id="shops" ref={box}>
      <div className="pin"><canvas ref={cv} role="img" aria-label="The portrait breaks up into dots. 300 of them line up, one for every shop, and turn red." />
        <h2 className="say" ref={a}>Look closely at a newspaper photo and it is only dots.</h2>
        <p className="say" ref={b}>Look closer. Each of these is a shop.</p>
        <div className="told" ref={c}><b className="big" ref={num}>300+</b><Story s={KITTY} org="Kitty Imports" /></div>
      </div>
    </section>
  );
}
