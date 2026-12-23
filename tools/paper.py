"""The folded front page. Blender -b --factory-startup -P tools/paper.py -- <spin|open> <d|m> <tex.png> <out dir> <width> <samples> <frames total> [i,i,i]"""
import bpy, sys, math, os, numpy as np
mode, var, tex, out, W, SPP, N = sys.argv[sys.argv.index('--') + 1:][:7]; W, SPP, N = int(W), int(SPP), int(N)
pick = sys.argv[sys.argv.index('--') + 8:]; idx = [int(i) for i in pick[0].split(',')] if pick else range(N)
PW, PH, AR = (1.44, 2.16, .75) if var == 'd' else (1.0, 1230 / 390, 1560 / 720)
os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'CYCLES'; p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for d in p.devices: d.use = d.type == 'METAL'
c = sc.cycles; c.device = 'GPU'; c.samples = SPP; c.use_denoising = True; c.max_bounces = 4; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
sc.render.resolution_x = W; sc.render.resolution_y = round(W * AR / 2) * 2; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.file_format = 'PNG'; sc.render.use_persistent_data = True
lin = lambda h: tuple(((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)) + (1,)

def mat(name, img=None, col='#f3f2ee'):
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    o = n.new('ShaderNodeOutputMaterial'); mix = n.new('ShaderNodeMixShader'); dif = n.new('ShaderNodeBsdfPrincipled'); em = n.new('ShaderNodeEmission')
    dif.inputs['Roughness'].default_value = .8; dif.inputs['Specular IOR Level'].default_value = .25
    if img:
        geo = n.new('ShaderNodeNewGeometry'); t = n.new('ShaderNodeTexImage'); t.image = img; bk = n.new('ShaderNodeRGB'); bk.outputs[0].default_value = lin('#d9d8d2'); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'
        l.new(geo.outputs['Backfacing'], mx.inputs[0]); l.new(t.outputs[0], mx.inputs[6]); l.new(bk.outputs[0], mx.inputs[7]); src = mx.outputs[2]
        l.new(src, dif.inputs['Base Color']); l.new(src, em.inputs['Color'])
    else: dif.inputs['Base Color'].default_value = lin(col); em.inputs['Color'].default_value = lin(col)
    if name != 'bg':
        ns = n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 260; ns.inputs['Detail'].default_value = 4; b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .10; b.inputs['Distance'].default_value = .002
        l.new(ns.outputs[0], b.inputs['Height']); l.new(b.outputs[0], dif.inputs['Normal'])
    l.new(dif.outputs[0], mix.inputs[1]); l.new(em.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], o.inputs[0]); mix.inputs[0].default_value = .12; return m, mix

img = bpy.data.images.load(tex); front, fmix = mat('front', img); plain, _ = mat('plain', col='#e4e3dd'); bg, bmix = mat('bg', col='#ffd91a'); bmix.inputs[0].default_value = .6
NX, NY, LAY, TH = 48, 240, 12, .0032; root = bpy.data.objects.new('paper', None); sc.collection.objects.link(root)
rng = np.random.default_rng(4); ext = rng.uniform(-.004, .007, LAY); xe = rng.uniform(-.002, .007, LAY); ext[0] = xe[0] = 0
u = np.linspace(0, 1, NX + 1); v = np.linspace(0, 1, NY + 1); U, V = np.meshgrid(u, v); sheets = []
q = np.arange((NX + 1) * NY).reshape(NY, NX + 1)[:, :-1].ravel(); faces = np.stack([q, q + NX + 1, q + NX + 2, q + 1], 1)
for k in range(LAY):
    me = bpy.data.meshes.new(f's{k}'); me.from_pydata(np.zeros((U.size, 3)).tolist(), [], faces.tolist()); uv = me.uv_layers.new()
    li = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', li); uv.data.foreach_set('uv', np.stack([U.ravel()[li], 1 - V.ravel()[li]], 1).astype('f').ravel())
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(front if k == 0 else plain); ob = bpy.data.objects.new(f's{k}', me); ob.parent = root; sc.collection.objects.link(ob); sheets.append(me)
ss = lambda a, b, x: (lambda t: t * t * t * (t * (6 * t - 15) + 10))(np.clip((x - a) / (b - a), 0, 1)); lerp = lambda a, b, t: a + (b - a) * t

def shape(theta, wave, phase, rum, curl):
    fo = theta / math.pi
    """theta: pi folded behind, 0 open. Integrates the tangent along the page, then offsets each sheet inwards."""
    M = 1200; s = np.linspace(-.02, PH + .03, M); ds = s[1] - s[0]; w = .135
    phi = theta * ss(PH / 2 - w / 2, PH / 2 + w / 2, s)
    down = np.clip((s - PH * .3) / (PH * .7), 0, 1); phi = phi + wave * down * np.sin(5.2 * s / PH * 2.16 - phase) + curl * down ** 2
    y = -np.cumsum(np.cos(phi)) * ds; z = -np.cumsum(np.sin(phi)) * ds; i0 = np.searchsorted(s, 0); y -= y[i0]; z -= z[i0]
    for k, me in enumerate(sheets):
        S = V * (PH + ext[k]); X = (U - .5) * PW + (U - .5) * 2 * xe[k]; f = lambda a: np.interp(S, s, a); ph = f(phi); Y, Z = f(y), f(z)
        def R(S): return rum * (.010 * np.sin(3.1 * X + 2.2 * S + .4) + .006 * np.sin(6.3 * X - 3.7 * S) + .004 * np.sin(11 * X + 5 * S + 1) * np.exp(-((S - PH / 2) / .25) ** 2)) + rum * -.03 * (np.abs(U - .5) * 2) ** 3
        low = S > PH / 2; r = np.where(low, fo * -R(PH - S) + (1 - fo) * R(S), R(S)) * (1 - fo * np.exp(-((S - PH / 2) / .07) ** 2)); d = r - k * TH; Y = Y - np.sin(ph) * d; Z = Z + np.cos(ph) * d
        me.vertices.foreach_set('co', np.stack([X, Y, Z], -1).astype('f').ravel()); me.update()

bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, -.95)); bpy.context.object.data.materials.append(bg)
def light(name, loc, size, power, tgt=(0, -.6, 0)):
    L = bpy.data.lights.new(name, 'AREA'); L.size = size; L.energy = power; o = bpy.data.objects.new(name, L); o.location = loc; sc.collection.objects.link(o)
    from mathutils import Vector; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return L
light('key', (-3.4, 2.6, 4.2), 1.6, 215); light('fill', (4, -3, 5), 5, 95)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 50; cam.data.sensor_fit = 'HORIZONTAL'; cam.data.sensor_width = 36
fit = PW * 50 / 36; half = PH / 2; endY = -PW * AR / 2; D = math.radians

def pose(t):
    """t 0: folded, resting. t 1: open, flat, exactly filling the frame."""
    o = float(ss(.04, .60, t)); g = float(ss(.46, 1, t)); snap = math.exp(-((t - .56) / .16) ** 2)
    shape(math.pi * (1 - o), .34 * snap * (1 - g * .6), 30 * t, 1 - .97 * float(ss(.6, .97, t)), -.12 * math.sin(math.pi * o))
    a = 1 - float(ss(.2, .9, t)); root.rotation_euler = (D(-20) * a + D(9) * math.sin(math.pi * o) * (1 - g), D(9 if var == 'd' else 6) * a, D(6.5 if var == 'd' else 5) * a)
    root.location = (0, .02 * a, .0)
    d0 = 1.5 if var == 'd' else 1.4; pull = (.42 if var == 'd' else .55) * math.sin(math.pi * float(ss(.05, .85, t)))
    cam.location = (0.0, lerp(-half / 2 * .94, endY, g) - (.36 if var == 'd' else .62) * math.sin(math.pi * float(ss(.08, .92, t))) * (1 - g * .5), fit * (lerp(d0, 1, g) + pull)); cam.rotation_euler = (0, 0, 0)
    k = float(ss(.62, .96, t)); fmix.inputs[0].default_value = lerp(.12, 1, k)

for i in idx:
    f = os.path.join(out, f'{i:03d}.png')
    if os.path.exists(f): continue
    if mode == 'open': pose(i / (N - 1))
    else:
        pose(0); base = root.rotation_euler.copy(); piv = -half / 2; sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .55
        for fr in (0, 1, 2):
            t = min((i + fr - 1) / (N - 1), 1); e = 1 - (1 - max(t, 0)) ** 3.2; s = max(lerp(.015, 1, e) + .035 * math.sin(math.pi * float(ss(.6, 1, t))), .01); ang = base.z - (1 - e) * math.pi * 4
            root.scale = (s,) * 3; root.rotation_euler = (base.x, base.y, ang); root.location = (piv * math.sin(ang) * s - piv * math.sin(base.z), piv - piv * math.cos(ang) * s + (piv * math.cos(base.z) - piv) + .02, 0)
            for path in ('scale', 'rotation_euler', 'location'): root.keyframe_insert(path, frame=fr)
        sc.frame_set(1)
    sc.render.filepath = f; bpy.ops.render.render(write_still=True)
