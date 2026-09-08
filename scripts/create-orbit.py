import bpy, math
from mathutils import Vector
from pathlib import Path
root = Path(__file__).resolve().parent.parent
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.use_denoising = True
scene.render.resolution_x = 1000
scene.render.resolution_y = 1000
scene.render.resolution_percentage = 100
scene.render.film_transparent = True
scene.world.color = (0.15, 0.15, 0.15)
mat = bpy.data.materials.new('Liquid titanium')
mat.use_nodes = True
p = mat.node_tree.nodes.get('Principled BSDF')
p.inputs['Base Color'].default_value = (0.25, 0.32, 0.23, 1)
p.inputs['Metallic'].default_value = 0.94
p.inputs['Roughness'].default_value = 0.21
curve = bpy.data.curves.new('Continuous intelligence', 'CURVE')
curve.dimensions = '3D'
curve.resolution_u = 24
curve.bevel_depth = 0.27
curve.bevel_resolution = 6
s = curve.splines.new('POLY'); s.points.add(599)
for i, point in enumerate(s.points):
 t = i / 600 * math.tau
 r = 1.55 + 0.54 * math.cos(3*t)
 point.co = (r*math.cos(2*t), r*math.sin(2*t), 0.65*math.sin(3*t), 1)
s.use_cyclic_u = True
obj = bpy.data.objects.new('Neural knot', curve)
bpy.context.collection.objects.link(obj)
obj.data.materials.append(mat)
obj.rotation_euler = (0.6, 0.45, -0.25)
for loc, power, color, size in [((2,-4,5),1800,(0.85,1,0.7),5),((-4,-2,1),2300,(0.55,0.85,1),3),((1,3,3),2800,(0.75,1,0.27),4),((0,-2,-3),1100,(1,1,1),3)]:
 bpy.ops.object.light_add(type='AREA', location=loc)
 light=bpy.context.object; light.data.energy=power; light.data.color=color; light.data.shape='DISK'; light.data.size=size
 light.rotation_euler = (Vector((0,0,0))-light.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(0,-8,4))
cam=bpy.context.object
cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'; cam.data.ortho_scale=5.6
scene.camera=cam
scene.render.image_settings.file_format='PNG'
scene.render.filepath=str(root/'assets/blender/neural-knot.png')
bpy.ops.wm.save_as_mainfile(filepath=str(root/'assets/blender/neural-knot.blend'))
bpy.ops.render.render(write_still=True)
