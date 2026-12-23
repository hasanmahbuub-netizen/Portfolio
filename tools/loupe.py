"""The magnifying glass, seen from above on a clear background.  Blender -b --factory-startup -P tools/loupe.py -- <out.png> <size>"""
import bpy, sys, math
from mathutils import Vector
out, W = sys.argv[sys.argv.index('--') + 1:][:2]; bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 160; sc.cycles.use_denoising = True; sc.cycles.device = 'GPU'
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for d in p.devices: d.use = d.type == 'METAL'
sc.render.resolution_x = sc.render.resolution_y = int(W); sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'
def mat(col, metal, rough):
    m = bpy.data.materials.new('m'); m.use_nodes = True; b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = 0 if metal else 1; return m
steel, black, red = mat((.72, .73, .75), 1, .16), mat((.008, .007, .006), 0, .28), mat((.68, .02, .012), 0, .3); C = Vector((-.166, .166, 0)); R = .271; D = Vector((1, -1, 0)).normalized()
def lathe(prof, m, origin, axis, seg=160):
    V, F = [], []; q = axis.to_track_quat('Z', 'Y')
    for i in range(seg):
        t = 2 * math.pi * i / seg
        for r, z in prof: V.append(origin + q @ Vector((r * math.cos(t), r * math.sin(t), z)))
    L = len(prof)
    for i in range(seg):
        for j in range(L - 1): a, b = i * L + j, ((i + 1) % seg) * L + j; F.append((a, b, b + 1, a + 1))
    me = bpy.data.meshes.new('l'); me.from_pydata(V, [], F); me.polygons.foreach_set('use_smooth', [True] * len(F)); me.materials.append(m); o = bpy.data.objects.new('l', me); sc.collection.objects.link(o); o.modifiers.new('n', 'WEIGHTED_NORMAL')
s = lambda n: [2 * math.pi * k / n for k in range(n + 1)]
lathe([(R + .0135 * math.cos(t) * (1 if abs(math.cos(t)) < .9 else .97), .026 * math.sin(t)) for t in s(24)], steel, C, Vector((0, 0, 1))); lathe([(R - .010 + .0035 * math.cos(t), .018 + .0035 * math.sin(t)) for t in s(12)], black, C, Vector((0, 0, 1)))
P = C + D * (R + .008)
lathe([(0, 0), (.016, 0), (.016, .018), (.0125, .024), (.0125, .05), (.021, .056), (.021, .078), (.0, .078)], steel, P, D); lathe([(0, .078), (.0225, .078), (.0225, .086), (0, .086)], red, P, D)
lathe([(0, .086), (.0215, .086)] + [(.0215 + .0085 * math.sin(math.pi * k / 24) ** 1.0 + .003 * k / 24, .086 + .43 * k / 24) for k in range(25)] + [(.0235 * math.cos(math.pi / 2 * k / 8), .516 + .02 * math.sin(math.pi / 2 * k / 8)) for k in range(9)], black, P, D)
def light(loc, sx, sy, power):
    L = bpy.data.lights.new('l', 'AREA'); L.shape = 'RECTANGLE'; L.size = sx; L.size_y = sy; L.energy = power; o = bpy.data.objects.new('l', L); o.location = loc; o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
light((-1.1, 1.2, 1.3), .5, 1.4, 14); light((1.4, .9, 1.0), .2, 1.6, 8); light((0, -1.4, 1.6), 1.6, .4, 7)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = .35; cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); cam.location = (0, 0, 2); cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1; sc.collection.objects.link(cam); sc.camera = cam; sc.render.filepath = out; bpy.ops.render.render(write_still=True)
