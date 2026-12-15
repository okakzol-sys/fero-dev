"""Original catalogue still life. Run with blender -b -t 2 -P design/headset.py."""
import bpy, math, mathutils, os
from math import pi,cos,sin
V=mathutils.Vector
b=bpy
b.ops.wm.read_factory_settings(use_empty=True)
s=b.context.scene
s.render.engine='CYCLES'
s.cycles.samples=32
s.cycles.use_denoising=False
s.render.resolution_x=s.render.resolution_y=660
s.render.film_transparent=True
s.view_settings.view_transform='AgX'
s.view_settings.look='AgX - Medium High Contrast'
s.world=b.data.worlds.new("Softbox")
s.world.color=(0.36,0.42,0.6)
def material(color,metal=0,rough=0.36,texture=0):
 m=b.data.materials.new('finish')
 m.use_nodes=True
 nodes=m.node_tree.nodes
 bsdf=nodes.get("Principled BSDF")
 bsdf.inputs['Base Color'].default_value=(*color,1)
 bsdf.inputs['Metallic'].default_value=metal
 bsdf.inputs['Roughness'].default_value=rough
 if texture:
  noise=nodes.new('ShaderNodeTexNoise')
  noise.inputs['Scale'].default_value=texture
  bump=nodes.new('ShaderNodeBump')
  bump.inputs['Strength'].default_value=0.38
  bump.inputs['Distance'].default_value=0.015
  m.node_tree.links.new(noise.outputs['Fac'],bump.inputs['Height'])
  m.node_tree.links.new(bump.outputs['Normal'],bsdf.inputs['Normal'])
 return m
cobalt=material((0.035,0.115,0.52),0.66,0.28)
edge=material((0.11,0.23,0.61),0.86,0.24)
shine=material((0.4,0.56,0.91),0.95,0.16)
rubber=material((0.01,0.029,0.084),0.06,0.53,180)
mesh=material((0.003,0.008,0.025),0.06,0.68,105)
leather=material((0.034,0.066,0.172),0.07,0.48,140)
def finish(obj,mat,parent=None):
 obj.data.materials.append(mat)
 obj.parent=parent
 for p in obj.data.polygons:p.use_smooth=True
 return obj
def form(name,vs,fs,mat,parent):
 m=b.data.meshes.new(name)
 m.from_pydata(vs,[],fs)
 m.update()
 o=b.data.objects.new(name,m)
 s.collection.objects.link(o)
 return finish(o,mat,parent)
def arc(r,w,h,a0,a1,mat):
 vs=[];fs=[]
 for j in range(129):
  a=a0+(a1-a0)*j/128
  for i in range(32):
   t=2*pi*i/32
   def curve(x):return math.copysign(abs(x)**0.56,x)
   rad=r+h*curve(cos(t))
   vs.append((rad*cos(a),w*curve(sin(t)),rad*sin(a)+0.04))
   k=j*32+i; l=j*32+(i+1)%32
   if j:fs.append([k-32,l-32,l,k])
 fs.extend([list(range(31,-1,-1)),list(range(4096,4128))])
 form('band',vs,fs,mat,None)
arc(1.59,.263,.072,.15,pi-.15,cobalt)
arc(1.525,.239,.083,.50,pi-.50,leather)
arc(1.63,.244,.045,.58,pi-.58,edge)
for side in [-1,1]:
 a=.42 if side>0 else pi-.42
 arc(1.595,.276,.077,a-.02,a+.02,shine)
 arc(1.595,.262,.074,a-.039,a-.02,rubber)
 b.ops.object.empty_add(location=(side*1.14,0,-.685))
 cup=b.context.object
 cup.rotation_euler=(.11,side*.235,side*.16)
 def disc(x,r,d,bevel,mat,y=0,z=0,aspect=1.13):
  b.ops.mesh.primitive_cylinder_add(vertices=96, radius=r, depth=d, location=(side*x,y,z),rotation=(0,pi/2,0))
  obj=finish(b.context.object,mat,cup)
  obj.scale.x=aspect
  if bevel:
   mod=obj.modifiers.new('soft','BEVEL');mod.width=bevel;mod.segments=8
   obj.modifiers.new('normals','WEIGHTED_NORMAL')
  return obj
 disc(-.092,.806,.18,.073,rubber)
 disc(.022,.82,.16,.058,cobalt)
 disc(.105,.783,.036,.014,shine)
 disc(.245,.78,.28,.138,cobalt)
 disc(.381,.627,.014,.006,edge)
 disc(.39,.612,.018,.008,cobalt)
 disc(-.18,.735,.12,.04,mesh)
 vs=[];fs=[]
 for i in range(256):
  t=2*pi*i/256
  for j in range(48):
   a=2*pi*j/48
   rr=.565+.227*math.copysign(abs(cos(a))**.81,cos(a))+.005*sin(99*t+sin(7*a))*cos(a)
   vs.append((side*(-.336+.219*sin(a)),rr*cos(t),1.135*rr*sin(t)))
   k=i*48+j; l=i*48+(j+1)%48
   f=[k,(k+48)%12288,(l+48)%12288,l]
   fs.append(f if side==1 else f[::-1])
 form("memory foam",vs,fs,leather,cup)
 disc(.322,.11,.21,.03,edge,z=.58,aspect=1)
 disc(.438,.08,.04,.019,shine,z=.58,aspect=1)
 b.ops.mesh.primitive_cube_add(size=1,location=(side*.3,0,.957))
 obj=finish(b.context.object,shine,cup)
 obj.dimensions=(.116,.162,.683)
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 m=obj.modifiers.new('round','BEVEL');m.width=.058;m.segments=6
 for k in range(5):disc(.30,.017,.09,.005,mesh,-.486+.042*k,-.6-.035*k,1)
 for k in range(3):
  b.ops.mesh.primitive_cube_add(size=1,location=(side*.405,(k-1)*.076,0),rotation=(0.36,0,0))
  o=finish(b.context.object,shine,cup)
  o.dimensions=(.012,.037,.24 if k==1 else .14)
  b.ops.object.transform_apply(location=False,rotation=False,scale=True)
  m=o.modifiers.new('round','BEVEL');m.width=.006;m.segments=3
def aim(obj):
 obj.rotation_euler=(V((0,0,-.035))-obj.location).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(5.65,-7.8,2.1))
s.camera=b.context.object
aim(s.camera)
s.camera.data.type='ORTHO'
s.camera.data.ortho_scale=3.98
for loc,power,color,size in [((-3,-4,4),620,(.72,.87,1),3),((2,2,4),850,(.65,.78,1),2.6),((4,-3,.5),140,(.55,.65,1),3),((-4,1,-1),420,(.14,.28,1),2),((1,-1,-4),95,(.31,.45,1),3)]:
 b.ops.object.light_add(type='AREA',location=loc)
 o=b.context.object
 aim(o)
 o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
s.render.filepath='/tmp/headset.png'
b.ops.render.render(write_still=True)
def clear():
 for ob in list(s.objects):
  if ob.type=='MESH':b.data.objects.remove(ob,do_unlink=True)
def box(dim,L,r,mat):
 b.ops.mesh.primitive_cube_add(size=1,location=L)
 o=finish(b.context.object,mat)
 o.dimensions=dim
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 m=o.modifiers.new('round','BEVEL');m.width=r;m.segments=8
 o.modifiers.new('normals','WEIGHTED_NORMAL')
def disk(r,y,d,mat,x=0,z=0):
 b.ops.mesh.primitive_cylinder_add(vertices=96, radius=r, depth=d, location=(x,y,z),rotation=(pi/2,0,0))
 o=finish(b.context.object,mat)
 m=o.modifiers.new('round','BEVEL');m.width=.034;m.segments=6
 o.modifiers.new('normals','WEIGHTED_NORMAL')
def ring(r,y,d,mat):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=d,major_segments=128,minor_segments=20,location=(0,y,0),rotation=(pi/2,0,0))
 finish(b.context.object,mat)
clear()
s.camera.location=(4,-9,3.8);aim(s.camera)
stone=material((.38,.42,.49),.72,.34,200)
black=material((.003,.005,.012),.32,.29)
box((2.44,1.56,2.77),(0,0,0),.32,stone)
box((1.66,.47,.12),(0,0,1.358),.058,rubber)
for x in [-.48,0,.48]:box((.22,.19,.04),(x,0,1.427),.02,shine)
disk(1.05,-.76,.115,black)
ring(.945,-.81,.052,shine)
disk(.91,-.813,.16,mesh)
ring(.76,-.88,.124,rubber)
disk(.61,-.87,.11,black)
ring(.44,-.92,.043,stone)
disk(.46,-.94,.13,mesh)
for k in range(3):box((.049,.016,.32 if k==1 else .185),((k-1)*.111,-1.011,0),.008,shine)
s.render.filepath='/tmp/speaker.png'
b.ops.render.render(write_still=True)
clear()
s.camera.location=(4,-9,2);aim(s.camera)
violet=material((.21,.13,.43),.36,.41,220)
lilac=material((.45,.32,.82),.54,.29)
for j in [1,-1]:
 box((1.26,1.75,.34),(0,.91,j*1.52),.16,violet)
 box((1.25,1.04,.68),(0,.14,j*1.21),.32,violet)
box((1.99,.64,2.32),(0,0,0),.31,stone)
box((1.953,.52,2.25),(0,-.17,0),.26,black)
disk(.28,-.04,.33,lilac,x=1,z=.31)
ring(.698,-.438,.063,lilac)
ring(.525,-.438,.058,edge)
ring(.362,-.438,.058,cobalt)
for a in range(12):
 disk(.024,-.429,.019,shine,.837*sin(a*pi/6),.837*cos(a*pi/6))
s.render.filepath='/tmp/watch.png'
b.ops.render.render(write_still=True)
