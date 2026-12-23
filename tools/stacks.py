"""Newspapers stacked 40 high against 130.  Blender -b --factory-startup -P tools/stacks.py -- <d|m> <front.png> <gothic.ttf> <out> <width> <samples> <frames> [i,i]"""
import bpy, sys, math, os, random
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]; var, tex, ttf, out = a[:4]; W, SPP, N = map(int, a[4:7]); idx = [int(i) for i in a[7].split(',')] if len(a) > 7 else range(N)
os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for d in p.devices: d.use = d.type == 'METAL'
c = sc.cycles; c.device = 'GPU'; c.samples = SPP; c.use_denoising = True; c.max_bounces = 5; c.adaptive_threshold = .03; sc.render.use_persistent_data = True
sc.render.resolution_x = W; sc.render.resolution_y = round(W * (9 / 16 if var == 'd' else 1560 / 720) / 2) * 2; sc.view_settings.view_transform = 'Standard'
lin = lambda h: tuple(((int(h[i:i+2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (1, 3, 5)) + (1,)
def mat(name, col, rough=.8, em=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough; b.inputs['Specular IOR Level'].default_value = .2
    if em: b.inputs['Emission Color'].default_value = lin(col); b.inputs['Emission Strength'].default_value = em
    return m, b
red, _ = mat('red', '#d2241c', .95, .16); white, _ = mat('white', '#f7f6f2', .8, .5)
edge, be = mat('edge', '#ecebe5'); nt = edge.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1.2, 1.2, 420); ns = nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 1; rp = nt.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .36; rp.color_ramp.elements[0].color = lin('#a9a79e'); rp.color_ramp.elements[1].position = .56; rp.color_ramp.elements[1].color = lin('#f1f0eb')
for x, y in ((tc.outputs['Object'], mp.inputs[0]), (mp.outputs[0], ns.inputs['Vector']), (ns.outputs[0], rp.inputs[0]), (rp.outputs[0], be.inputs['Base Color'])): nt.links.new(x, y)
top, bt = mat('top', '#ffffff'); ti = top.node_tree.nodes.new('ShaderNodeTexImage'); ti.image = bpy.data.images.load(tex); top.node_tree.links.new(ti.outputs[0], bt.inputs['Base Color'])
CW, CD, CT = 1.36, 1.02, .0205
def copy_mesh(seed):
    """One folded paper: a rounded fold in front, a slight belly, front page above the fold printed on top."""
    r = random.Random(seed); NX, NY = 14, 12; ring = [(-CD / 2, 0, 0), (-CD / 2, 1, 0)]; me = bpy.data.meshes.new(f'copy{seed}'); V, F, uv, mi = [], [], [], []
    prof = [(-CD / 2 + CT * .5 - math.cos(t) * CT * .5, CT / 2 + math.sin(t) * CT / 2) for t in [-math.pi / 2 + math.pi * k / 6 for k in range(7)]]; prof = [(-CD / 2 + CT * .5 - math.cos(-math.pi / 2 + math.pi * k / 6) * CT * .5, CT / 2 * (1 + math.sin(-math.pi / 2 + math.pi * k / 6))) for k in range(7)]
    line = prof + [(-CD / 2 + CD * k / NY, CT) for k in range(1, NY + 1)] + [(CD / 2 + .002, 0)]; w1, w2 = r.uniform(0, 6), r.uniform(0, 6)
    for i in range(NX + 1):
        x = (i / NX - .5) * CW
        for y, z in line: V.append((x, y, z + .0022 * math.sin(3 * x + w1) * math.sin(4 * y + w2)))
    L = len(line)
    for i in range(NX):
        for j in range(L - 1):
            F.append((i * L + j, i * L + j + 1, (i + 1) * L + j + 1, (i + 1) * L + j)); mi.append(1 if 5 <= j < 6 + NY else 0)
    F.append(tuple(range(L))); mi.append(0); F.append(tuple(NX * L + j for j in reversed(range(L)))); mi.append(0)
    me.from_pydata(V, [], F); me.materials.append(edge); me.materials.append(top); me.polygons.foreach_set('material_index', mi); u = me.uv_layers.new()
    for l in me.loops: v = V[l.vertex_index]; u.data[l.index].uv = (v[0] / CW + .5, .5 + .5 * (v[1] + CD / 2) / CD)
    me.polygons.foreach_set('use_smooth', [len(f) == 4 for f in F]); me.update(); return me
meshes = [copy_mesh(k) for k in range(5)]; rnd = random.Random(8)
def pile(x, y, n, tag):
    obs = []; dx = dy = 0
    for k in range(n):
        o = bpy.data.objects.new(f'{tag}{k}', meshes[k % 5]); dx = dx * .9 + rnd.uniform(-.008, .008); dy = dy * .9 + rnd.uniform(-.006, .006); o['home'] = (x + dx, y + dy, k * CT, math.radians(rnd.gauss(0, 1.1))); o.location = o['home'][:3]; o.rotation_euler = (0, 0, o['home'][3]); sc.collection.objects.link(o); obs.append(o)
    return obs
if var == 'd': xs = (-.05, 1.72)
else: xs = (-.80, .80)
rotA, rotB = pile(xs[0], 0, 40, 'a'), pile(xs[1], .1, 130, 'b')
bpy.ops.mesh.primitive_plane_add(size=1); fl = bpy.context.object; me = fl.data; pts = [(-6 + 0, 0)] ; seg = [(-8, 0)] + [(2.6 + 1.6 * math.sin(t), 1.6 - 1.6 * math.cos(t)) for t in [math.pi / 2 * k / 16 for k in range(17)]] + [(4.2, 14)]
V = [(sx * 24, y, z) for y, z in seg for sx in (-1, 1)]; me.clear_geometry(); me.from_pydata(V, [], [(2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2) for i in range(len(seg) - 1)]); me.materials.append(red); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
font = bpy.data.fonts.load(ttf)
for t, x in (('Before', xs[0]), ('After', xs[1])):
    cu = bpy.data.curves.new(t, 'FONT'); cu.body = t; cu.font = font; cu.size = .46 if var == 'd' else .42; cu.align_x = 'CENTER'; o = bpy.data.objects.new(t, cu); o.location = (x, -1.36 if var == 'd' else -1.3, .003); o.scale = (1, 2.3 if var == 'd' else 1.9, 1); cu.materials.append(white); sc.collection.objects.link(o)
def light(loc, size, power, tgt):
    L = bpy.data.lights.new('l', 'AREA'); L.size = size; L.energy = power; o = bpy.data.objects.new('l', L); o.location = loc; o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
light((-4.5, -3.2, 5.4), 1.8, 400, (.8, 0, .9)); light((5, -5, 3), 4, 85, (.8, 0, 1)); w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .42; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.lens = 60 if var == 'd' else 66; cam.data.sensor_fit = 'HORIZONTAL'
pos, tgt = ((-.35, -10.4, 3.1), (-.22, 0, 1.36)) if var == 'd' else ((0, -7.4, 3.5), (0, 0, 2.62)); cam.location = pos; cam.rotation_euler = (Vector(tgt) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
for i in idx:
    f = os.path.join(out, f'{i:03d}.png')
    if os.path.exists(f): continue
    n = 40 + 90 * i / (N - 1); rr = random.Random(3)
    for k, o in enumerate(rotB):
        x, y, z, rz = o['home']; j = rr.uniform(-1, 1); j2 = rr.uniform(-1, 1); q = k - n   # copies above the pile are still falling
        o.hide_render = q >= 6; h = max(0, q) ; h = h * .055 + h * h * .022; o.location = (x + j * h * .22, y + j2 * h * .1, z - max(0, q) * CT * .9 + h); o.rotation_euler = (j2 * h * .35, j * h * .4, rz + j * h * .5)
    sc.render.filepath = f; bpy.ops.render.render(write_still=True)
