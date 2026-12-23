import { art } from './film.js';
/* A small WebGL booklet: five leaves bent in the vertex shader, lit, and shaded where they meet the spine. */
const SEG = 48, LEAVES = 5;
const VS = `attribute vec2 a; uniform float u, z0; uniform mat4 m; varying vec2 uv; varying vec3 nor, pos; const float PI=3.14159265;
void main(){ float s=a.x, y=a.y; float x=0., z=0., ph=0.; float lead=.55+.35*(1.-y);
 for(int i=0;i<24;i++){ float t=(float(i)+.5)/24.*s; float k=clamp(u*(1.+lead)-lead*(1.-t),0.,1.); k=k*k*(3.-2.*k); ph=PI*k; float rest=.55*exp(-t*9.)*(1.-abs(2.*k-1.)*0.)*(k<.5?1.:-1.)*abs(1.-2.*k); ph+=rest; x+=cos(ph)*s/24.; z+=sin(ph)*s/24.; }
 uv=vec2(s,y); nor=vec3(-sin(ph),0.,cos(ph)); pos=vec3(x*.75,(y-.5),z*.75+z0); gl_Position=m*vec4(pos,1.); }`;
const FS = `precision mediump float; varying vec2 uv; varying vec3 nor, pos; uniform sampler2D f, b; uniform vec2 sh; uniform float has;
void main(){ vec3 c; float g; vec3 n=normalize(nor); if(gl_FrontFacing){ c=texture2D(f,vec2(uv.x,1.-uv.y)).rgb; } else { c=texture2D(b,vec2(1.-uv.x,1.-uv.y)).rgb; n=-n; }
 float l=.66+.42*max(0.,dot(n,normalize(vec3(-.25,.35,.9)))); g=smoothstep(0.,.16,uv.x); l*=mix(.72,1.,g); 
 float d=sh.x*.42*smoothstep(sh.y+.22,sh.y-.1,abs(pos.x)); l*=1.-d; gl_FragColor=vec4(c*min(l,1.03),1.); }`;
const SV = `attribute vec2 a; uniform mat4 m; uniform vec4 r; varying vec2 q; void main(){ q=a*2.-1.; gl_Position=m*vec4(r.x+a.x*r.y, (a.y-.5)*r.z-.03, r.w, 1.); }`;
const SF = `precision mediump float; varying vec2 q; void main(){ vec2 e=smoothstep(vec2(1.),vec2(.62),abs(q)); float k=e.x*e.y*.34; gl_FragColor=vec4(0.,0.,0.,k); }`;
const mul = (a, b) => { const o = new Float32Array(16); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) o[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k]; return o; };

export function book(cv, ready) {
  const gl = cv.getContext('webgl2', { antialias: true, alpha: true, premultipliedAlpha: true }); if (!gl) return null;
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); return p; };
  const P = prog(VS, FS), Q = prog(SV, SF), U = (p, n) => gl.getUniformLocation(p, n); const ROW = 10, v = [], ix = []; for (let j = 0; j <= ROW; j++) for (let i = 0; i <= SEG; i++) v.push(i / SEG, j / ROW); for (let j = 0; j < ROW; j++) for (let i = 0; i < SEG; i++) { const k = j * (SEG + 1) + i; ix.push(k, k + 1, k + SEG + 1, k + 1, k + SEG + 2, k + SEG + 1); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); const ext = gl.getExtension('EXT_texture_filter_anisotropic'); let dead = false;
  const line = []; const pump = () => { line.shift()?.(); if (line.length) requestAnimationFrame(pump); }; /* one page to the graphics card per frame */
  const tex = Array.from({ length: 9 }, (_, i) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([243, 242, 238])); const im = new Image(); const put = () => { if (dead) return; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8); ready(); }; im.fetchPriority = 'high'; im.src = art(`/pages/p${i}.webp`); im.decode().then(() => { line.push(put); if (line.length === 1) requestAnimationFrame(pump); }, () => {}); return t; });
  const blank = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([243, 242, 238]));
  const smooth = (x) => x * x * (3 - 2 * x), cl = (x) => Math.min(1, Math.max(0, x));
  return {
    free() { dead = true; gl.getExtension('WEBGL_lose_context')?.loseContext(); },
    /* Wide: at = number of leaves turned. Tall: at = page shown, one at a time. */
    draw(at, tall) {
      if (dead) return; const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      let turned = at, cx = .375 * (1 - smooth(cl(at))); if (tall) { const i = Math.floor(at), f = at - i; const side = (n) => (n % 2 ? -1 : 1); const turnsAt = (n) => Math.ceil(n / 2); turned = turnsAt(i) + (turnsAt(i + 1) - turnsAt(i)) * f; cx = .375 * (side(i) + (side(i + 1) - side(i)) * smooth(f)); }
      const asp = w / h, H = tall ? Math.max(1.16, .86 / asp) : Math.max(1.42, 2.7 / asp), F = 3.2, near = 1, far = 9, sy = 2 * F / H, tilt = tall ? -.05 : -.17, c = Math.cos(tilt), s = Math.sin(tilt);
      const pr = new Float32Array([sy / asp, 0, 0, 0, 0, sy, 0, 0, 0, 0, -(far + near) / (far - near), -1, 0, 0, -2 * far * near / (far - near), 0]), vw = new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, -cx, tall ? 0 : .02, -F, 1]), m = mul(pr, vw);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.useProgram(Q); gl.uniformMatrix4fv(U(Q, 'm'), false, m); const left = .75 * cl(turned); gl.uniform4f(U(Q, 'r'), -left - .14, left + .75 + .3, 1.32, -.03); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
      gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.useProgram(P); gl.uniformMatrix4fv(U(P, 'm'), false, m); gl.uniform1i(U(P, 'f'), 0); gl.uniform1i(U(P, 'b'), 1);
      const act = Math.floor(turned), fr = turned - act;
      for (let i = 0; i < LEAVES; i++) { const u = i === LEAVES - 1 ? 0 : cl(turned - i), moving = u > 0 && u < 1; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex[i * 2] || blank); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[i * 2 + 1] || blank); gl.uniform1f(U(P, 'u'), u); gl.uniform1f(U(P, 'z0'), u < .5 ? -i * .003 : -(LEAVES - i) * .003); gl.uniform2f(U(P, 'sh'), moving || !fr ? 0 : Math.sin(Math.PI * fr), Math.abs(Math.cos(Math.PI * fr)) * .75); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0); }
    },
  };
}
