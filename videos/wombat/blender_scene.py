"""Thirteen procedural Cycles plates for the wombat short.

The paintings keep typography out of Blender so the existing subtitle and
safe-area system stays sharp. All anatomical views are explanatory models.
"""
from __future__ import annotations

import math
import os
import sys
from pathlib import Path

import bpy
from mathutils import Vector


def args_after_separator() -> list[str]:
    return sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def parse_args() -> Path:
    args = args_after_separator()
    if "--out" not in args:
        raise SystemExit("Uso Blender: -- --out videos/wombat/trabajo/plates")
    return Path(args[args.index("--out") + 1]).resolve()


def mat(name: str, color: tuple[float, float, float], rough: float = .55,
        metallic: float = 0.0, coat: float = .0, grain: bool = False):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*color, 1)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
        bsdf.inputs["Coat Roughness"].default_value = .32
    if grain:
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 38
        noise.inputs["Detail"].default_value = 2
        noise.inputs["Roughness"].default_value = .72
        ramp = nodes.new("ShaderNodeValToRGB")
        ramp.color_ramp.elements[0].position = .2
        ramp.color_ramp.elements[0].color = (*(v * .78 for v in color), 1)
        ramp.color_ramp.elements[1].position = .8
        ramp.color_ramp.elements[1].color = (*(min(1, v * 1.18 + .035) for v in color), 1)
        bump = nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value = .16
        bump.inputs["Distance"].default_value = .035
        links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
        links.new(ramp.outputs["Color"], bsdf.inputs["Base Color"])
        links.new(noise.outputs["Fac"], bump.inputs["Height"])
        links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return m


def emission_mat(name: str, color: tuple[float, float, float], strength: float = 1.8):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    nodes.clear()
    em = nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1)
    em.inputs["Strength"].default_value = strength
    out = nodes.new("ShaderNodeOutputMaterial")
    links.new(em.outputs["Emission"], out.inputs["Surface"])
    return m


def sphere(name: str, loc: tuple[float, float, float], scale: tuple[float, float, float], material,
           segments: int = 32, rings: int = 20):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings, location=loc)
    ob = bpy.context.object
    ob.name = name
    ob.scale = scale
    ob.data.materials.append(material)
    bpy.ops.object.shade_smooth()
    return ob


def cube(name: str, loc: tuple[float, float, float], scale: tuple[float, float, float], material,
         bevel: float = .12, rotation: float = 0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=(0, 0, rotation))
    ob = bpy.context.object
    ob.name = name
    ob.dimensions = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    ob.data.materials.append(material)
    if bevel:
        mod = ob.modifiers.new("Soft, readable edges", "BEVEL")
        mod.width = bevel
        mod.segments = 4
        ob.modifiers.new("Weighted studio normals", "WEIGHTED_NORMAL")
    return ob


def curve(name: str, points: list[tuple[float, float, float]], material, radius: float,
          cyclic: bool = False, smooth: bool = True):
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.resolution_u = 16
    data.bevel_resolution = 4
    data.bevel_depth = radius
    data.resolution_u = 20
    spline = data.splines.new("BEZIER" if smooth else "POLY")
    spline.bezier_points.add(len(points) - 1) if smooth else spline.points.add(len(points) - 1)
    if smooth:
        for p, co in zip(spline.bezier_points, points):
            p.co = co
            p.handle_left_type = "AUTO"
            p.handle_right_type = "AUTO"
        spline.use_cyclic_u = cyclic
    else:
        for p, co in zip(spline.points, points):
            p.co = (*co, 1)
        spline.use_cyclic_u = cyclic
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    ob.data.materials.append(material)
    return ob


def look_at(ob, point: tuple[float, float, float]):
    ob.rotation_euler = (Vector(point) - ob.location).to_track_quat("-Z", "Y").to_euler()


def area(name: str, loc: tuple[float, float, float], target: tuple[float, float, float],
         color: tuple[float, float, float], power: float, size: float):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = color
    data.shape = "DISK"
    data.size = size
    ob = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(ob)
    ob.location = loc
    look_at(ob, target)
    return ob


def setup(background: tuple[float, float, float], accent: tuple[float, float, float]):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = int(os.getenv("BLENDER_SAMPLES", "20"))
    scene.cycles.use_denoising = os.getenv("BLENDER_DENOISE", "1") != "0"
    scene.render.resolution_x = int(os.getenv("BLENDER_WIDTH", "720"))
    scene.render.resolution_y = int(os.getenv("BLENDER_HEIGHT", "1280"))
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "JPEG"
    scene.render.image_settings.quality = 94
    scene.render.image_settings.color_mode = "RGB"
    scene.render.film_transparent = False
    scene.view_settings.view_transform = "AgX"
    scene.render.image_settings.file_format = "JPEG"
    scene.render.filepath = "/tmp/wombat.jpg"
    scene.world = bpy.data.worlds.new("Deep eucalyptus studio")
    scene.world.use_nodes = True
    scene.world.node_tree.nodes["Background"].inputs["Color"].default_value = (
        background[0] * .15, background[1] * .15, background[2] * .15, 1)
    scene.world.node_tree.nodes["Background"].inputs["Strength"].default_value = .35

    backdrop = bpy.data.materials.new("Gradient cyclorama")
    backdrop.diffuse_color = (*background, 1)
    backdrop.use_nodes = True
    n, l = backdrop.node_tree.nodes, backdrop.node_tree.links
    n.clear()
    geometry = n.new("ShaderNodeNewGeometry")
    separate = n.new("ShaderNodeSeparateXYZ")
    remap = n.new("ShaderNodeMapRange")
    remap.inputs["From Min"].default_value = -8
    remap.inputs["From Max"].default_value = 8
    ramp = n.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].color = (background[0] * .38, background[1] * .38, background[2] * .38, 1)
    ramp.color_ramp.elements[1].color = (min(1, background[0] * 1.36 + .018),
                                         min(1, background[1] * 1.36 + .018),
                                         min(1, background[2] * 1.36 + .018), 1)
    emission = n.new("ShaderNodeEmission")
    emission.inputs["Strength"].default_value = .78
    output = n.new("ShaderNodeOutputMaterial")
    l.new(geometry.outputs["Position"], separate.inputs["Vector"])
    l.new(separate.outputs["Z"], remap.inputs["Value"])
    l.new(remap.outputs["Result"], ramp.inputs["Fac"])
    x2 = n.new("ShaderNodeMath"); x2.operation = "MULTIPLY"
    zoff = n.new("ShaderNodeMath"); zoff.operation = "SUBTRACT"; zoff.inputs[1].default_value = .65
    z2 = n.new("ShaderNodeMath"); z2.operation = "MULTIPLY"
    dist2 = n.new("ShaderNodeMath"); dist2.operation = "ADD"
    distance = n.new("ShaderNodeMath"); distance.operation = "SQRT"
    radial = n.new("ShaderNodeMapRange")
    radial.inputs["From Min"].default_value = 0
    radial.inputs["From Max"].default_value = 7.8
    radial.inputs["To Min"].default_value = .42
    radial.inputs["To Max"].default_value = 0
    radial.clamp = True
    accent_ramp = n.new("ShaderNodeValToRGB")
    accent_ramp.color_ramp.elements[0].color = (accent[0] * .62, accent[1] * .62, accent[2] * .62, 1)
    accent_ramp.color_ramp.elements[1].color = (0, 0, 0, 1)
    add_glow = n.new("ShaderNodeMixRGB"); add_glow.blend_type = "ADD"; add_glow.inputs[0].default_value = 1
    l.new(separate.outputs["X"], x2.inputs[0]); l.new(separate.outputs["X"], x2.inputs[1])
    l.new(separate.outputs["Z"], zoff.inputs[0])
    l.new(zoff.outputs[0], z2.inputs[0]); l.new(zoff.outputs[0], z2.inputs[1])
    l.new(x2.outputs[0], dist2.inputs[0]); l.new(z2.outputs[0], dist2.inputs[1])
    l.new(dist2.outputs[0], distance.inputs[0]); l.new(distance.outputs[0], radial.inputs["Value"])
    l.new(radial.outputs["Result"], accent_ramp.inputs["Fac"])
    l.new(ramp.outputs["Color"], add_glow.inputs[1]); l.new(accent_ramp.outputs["Color"], add_glow.inputs[2])
    l.new(add_glow.outputs[0], emission.inputs["Color"])
    l.new(emission.outputs["Emission"], output.inputs["Surface"])
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 3.8, 0), rotation=(math.pi / 2, 0, 0))
    bpy.context.object.name = "Soft vertical cyclorama"
    bpy.context.object.data.materials.append(backdrop)

    camera_data = bpy.data.cameras.new("Portrait editorial camera")
    camera = bpy.data.objects.new("Portrait editorial camera", camera_data)
    bpy.context.collection.objects.link(camera)
    camera.location = (0, -22, 2.8)
    look_at(camera, (0, 0, 0))
    camera_data.type = "ORTHO"
    camera_data.ortho_scale = 13.2
    scene.camera = camera
    area("Warm key", (-6, -9, 7), (0, 0, -1), (1.0, .72, .44), 1250, 8)
    area("Soft face fill", (5, -8, 1), (0, 0, -1), (.54, .76, .84), 850, 7)
    area("Eucalyptus rim", (1, 1.3, 6), (0, 0, -1), accent, 1500, 5)
    return scene


def wombat(materials, x: float = -.65, z: float = -1.25, size: float = 1.0):
    fur, inner, dark, nose, eye, highlight, claw = materials
    def s(name, dx, dy, dz, sx, sy, sz, m):
        return sphere(name, (x + dx * size, dy * size, z + dz * size),
                      (sx * size, sy * size, sz * size), m)
    s("Wombat · barrel body", -.48, .04, -.20, 1.82, .94, 1.25, fur)
    s("Wombat · shoulder", .70, -.01, .00, 1.05, .90, 1.04, fur)
    s("Wombat · broad head", 1.36, -.12, .64, .96, .82, .90, fur)
    s("Wombat · muzzle", 2.00, -.64, .43, .53, .45, .39, fur)
    s("Wombat · broad nose", 2.40, -.94, .46, .30, .22, .25, nose)
    for dx in (-.10, .10):
        s("Nostril", 2.41 + dx, -1.137, .50, .035, .025, .035, eye)
    for dx, dz in ((.83, 1.27), (1.82, 1.25)):
        s("Rounded ear", dx, -.15, dz, .32, .26, .38, fur)
        s("Ear inset", dx + .01, -.38, dz + .015, .20, .075, .25, inner)
    s("Near eye", 1.63, -.84, .82, .115, .075, .13, eye)
    s("Eye catchlight", 1.66, -.91, .86, .035, .025, .04, highlight)
    hair = bpy.data.curves.new("Short coat detail", "CURVE")
    hair.dimensions = "3D"
    hair.resolution_u = 2
    hair.bevel_depth = .009 * size
    hair.bevel_resolution = 1
    for i in range(96):
        u = ((i * 37) % 101) / 100 * 2 - 1
        v = ((i * 61 + 17) % 97) / 96 * 2 - 1
        if u*u + v*v > .88:
            continue
        y_surface = .04 - .94 * size * math.sqrt(max(.02, 1-u*u-v*v))
        p = hair.splines.new("POLY")
        p.points.add(1)
        p.points[0].co = (x + (-.48 + 1.82*u) * size, y_surface, z + (-.20 + 1.25*v) * size, 1)
        p.points[1].co = (x + (-.48 + 1.82*u + .05) * size, y_surface - .006, z + (-.20 + 1.25*v + .045) * size, 1)
    coat = bpy.data.objects.new("Fine directional coat", hair)
    bpy.context.collection.objects.link(coat)
    coat.data.materials.append(inner)
    for dx in (-1.45, .83):
        for dy in (-.57, .57):
            s("Short sturdy foot", dx, dy, -1.31, .49, .40, .43, fur)
            for j in (-1, 0, 1):
                s("Small pale claw", dx + .16, dy + j * .13, -1.50, .10, .055, .055, claw)
    return x, z


def stool(material, loc=(1.9, -.8, -2.65), size=1.0, rotation=.16):
    ob = cube("Rounded cuboid with natural facets", loc,
              (.94 * size, .86 * size, .90 * size), material, .14 * size, rotation)
    # A small top bevel catches the key light while keeping all four corners legible.
    ob.rotation_euler[1] = -.06
    return ob


def gut_loop(material, x: float, z: float, scale: float = 1.0, y: float = -.25,
             radius: float = .32, phase: float = 0.0):
    points = [
        (x - 2.05 * scale, y, z + .95 * scale),
        (x - 2.32 * scale, y, z + .05 * scale),
        (x - 1.84 * scale, y, z - .66 * scale),
        (x - 1.10 * scale, y, z - .42 * scale),
        (x - 1.08 * scale, y, z + .44 * scale),
        (x - .28 * scale, y, z + .69 * scale),
        (x + .10 * scale, y, z + .07 * scale),
        (x - .30 * scale, y, z - .62 * scale),
        (x + .50 * scale, y, z - .74 * scale),
        (x + .79 * scale, y, z + .02 * scale),
        (x + 1.42 * scale, y, z + .31 * scale),
        (x + 1.76 * scale, y, z - .10 * scale),
    ]
    return curve("Stylized intestinal path", points, material, radius * scale)


def ring(material, loc, major=.8, minor=.13, rotation=(math.pi / 2, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor,
                                     major_segments=48, minor_segments=12,
                                     location=loc, rotation=rotation)
    ob = bpy.context.object
    ob.name = "Layered tissue section"
    ob.data.materials.append(material)
    bpy.ops.object.shade_smooth()
    return ob


def arrow(material, start, end, radius=.055, head=.34):
    a, b = Vector(start), Vector(end)
    direction = (b - a).normalized()
    shaft_end = b - direction * head * .55
    curve("Directional guide", [tuple(a), tuple(shaft_end)], material, radius, smooth=False)
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=head * .48, radius2=0,
                                   depth=head, location=(b + shaft_end) / 2)
    ob = bpy.context.object
    ob.name = "Directional arrowhead"
    ob.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()
    ob.data.materials.append(material)
    return ob


def dashes(material, x: float, z: float, count: int = 7):
    for i in range(count):
        xx = x + (i - (count - 1) / 2) * .42
        sphere("Suspended measurement bead", (xx, -.75, z + .45 * math.sin(i * .65)),
               (.075, .075, .075), material, 16, 10)


def scene_art(k: int, M):
    fur, inner, dark, nose, eye, shine, claw, feces, gut, gut_shadow, gold, teal, glass, stone = M
    # Natural texture objects make each card feel like a photographed miniature set.
    if k == 0:
        stool(feces, (2.05, -.85, -2.26), 1.20)
        sphere("Soft mossy plinth", (.1, .35, -3.18), (4.5, 2.2, .38), stone)
        for i, (xx, zz, size) in enumerate(((-3.4, -2.65, .24), (3.0, -2.65, .18), (-2.9, -2.4, .12))):
            sphere(f"Moss stone {i}", (xx, .1, zz), (size * 1.4, size, size), stone, 20, 12)
    elif k == 1:
        stool(feces, (.25, -.95, -.95), 1.85, .12)
        stool(feces, (2.7, -.60, -2.35), .72, -.2)
        # A chisel floats aside with a red slash, making the debunk visual immediate.
        cube("Unused carving tool handle", (2.55, -.05, .25), (.22, .25, 1.65), dark, .08, -.42)
        curve("Chisel edge", [(2.17, -.14, .92), (2.92, -.14, -.30)], gold, .075, smooth=False)
        curve("No carving slash", [(1.96, -1.4, 1.15), (3.0, -1.4, .15)], nose, .08, smooth=False)
    elif k == 2:
        # Separate floating model panel keeps the anatomy clearly illustrative.
        sphere("Cutaway diagram ground", (1.42, .4, -.62), (2.42, .40, 2.55), dark)
        ring(gold, (1.42, -.15, -.62), 2.34, .045)
        gut_loop(gut_shadow, 1.45, -.72, .78, -.86, .46)
        gut_loop(gut, 1.45, -.68, .78, -1.05, .32)
        sphere("Abstract intestinal junction", (2.95, -1.0, -1.1), (.39, .27, .42), inner)
        sphere("Terminal region highlight", (3.0, -1.28, -1.18), (.22, .12, .24), gold)
    elif k == 3:
        gut_loop(gut_shadow, -.2, -.2, 1.30, .25, .76)
        gut_loop(gut, -.2, -.2, 1.30, -.2, .48)
        ring(gold, (2.65, -.64, -.28), .76, .13)
        stool(feces, (2.65, -.72, -.28), .62, -.12)
        arrow(gold, (-2.9, -1.25, -.1), (-.35, -1.25, -.1), .045, .26)
    elif k == 4:
        # Macro section: concentric layers, with one side opened so the wall reads in one glance.
        ring(gut_shadow, (0, 0, -.5), 2.35, .58)
        ring(inner, (0, -.35, -.5), 1.78, .34)
        ring(gold, (0, -.65, -.5), 1.34, .19)
        ring(gut, (0, -.90, -.5), .88, .30)
        cube("Wall zone · firmer", (-2.6, -1.0, 2.0), (.7, .3, .7), gold, .08)
        cube("Wall zone · yielding", (2.6, -1.0, 2.0), (.7, .3, .7), teal, .18)
    elif k == 5:
        # One elastic strip visibly bows farther under equal side pressure.
        cube("Firm wall strip", (-1.78, -.45, -.45), (1.30, .38, 3.2), gold, .16)
        cube("Soft wall strip", (1.18, -.45, -.45), (1.30, .38, 3.2), teal, .40)
        for z in (-1.3, .2, 1.7):
            arrow(gold, (-3.05, -1.05, z), (-2.35, -1.05, z), .055, .3)
            arrow(teal, (3.05, -1.05, z), (2.0, -1.05, z), .055, .3)
        curve("Reference line across tissue", [(-2.75, -1.15, 2.35), (2.75, -1.15, 2.35)], shine, .035, smooth=False)
    elif k == 6:
        gut_loop(gut_shadow, 0, -.4, 1.28, .25, .64)
        gut_loop(gut, 0, -.4, 1.28, -.25, .42)
        # Three soft constriction bands visualise the slow travelling squeeze.
        for x, z, scale in ((-2.15, .8, .83), (-.2, -.9, .92), (1.85, .45, .78)):
            ring(gold, (x, -1.03, z), .50 * scale, .11 * scale)
        dashes(teal, -2.2, -2.65, 8)
        arrow(gold, (-3.1, -1.1, -2.7), (2.8, -1.1, -2.7), .05, .34)
    elif k == 7:
        # Alternating bands are literal, distinct materials, not an abstract chart.
        gut_loop(gut_shadow, 0, -.45, 1.28, .25, .65)
        gut_loop(gut, 0, -.45, 1.28, -.3, .42)
        for i, x in enumerate((-2.3, -1.0, .3, 1.55, 2.75)):
            ring(gold if i % 2 == 0 else teal, (x, -1.05, -.45 + .42 * math.sin(i)), .56, .095)
        arrow(shine, (-3.3, -1.25, -2.95), (3.1, -1.25, -2.95), .045, .28)
    elif k == 8:
        sphere("Soft mass", (-2.6, -.75, -.8), (.75, .66, .72), inner)
        sphere("Transition mass", (-.9, -.85, -.8), (.88, .62, .78), gut)
        stool(feces, (1.2, -.95, -.8), 1.65, .06)
        # Four thin gold planes emphasize flat faces and rounded but unmistakable corners.
        for x in (-.05, 2.45):
            curve("Corner highlight", [(x, -1.55, -1.85), (x, -1.55, .2)], gold, .035, smooth=False)
        arrow(gold, (-1.9, -1.5, -2.25), (2.1, -1.5, -2.25), .04, .28)
    elif k == 9:
        # A neutral lab vignette: scale and samples, without pretending to show the paper's setup.
        cube("Matte lab bench", (0, .4, -2.95), (6.8, 3.0, .32), dark, .12)
        for i in range(9):
            x = -2.45 + i * .61
            cube("Measurement ruler block", (x, -.95, -2.66), (.42, .16, .10 if i % 2 else .22), shine, .025)
        sphere("Tissue sample left", (-1.2, -.9, -.8), (.95, .52, .62), inner)
        sphere("Tissue sample right", (1.0, -.9, -.8), (.95, .52, .62), teal)
        ring(gold, (0, -1.2, -.8), 2.05, .06)
        for x, z in ((-1.2, -.8), (1.0, -.8)):
            curve("Elastic measurement bracket", [(x - .72, -1.35, z + .75), (x + .72, -1.35, z + .75)], gold, .045, smooth=False)
        dashes(shine, 0, 1.2, 8)
    elif k == 10:
        # Scientific simulation is explicitly visualised as a digital wireframe model.
        gut_loop(gut_shadow, 0, -.25, 1.35, .5, .62)
        gut_loop(teal, 0, -.25, 1.35, -.1, .43)
        for x in (-2.55, -1.75, -.95, -.15, .65, 1.45, 2.25):
            curve("Simulation mesh meridian", [(x, -1.12, -2.3), (x + .14, -1.12, 2.0)], gold, .025, smooth=False)
        for z in (-1.95, -.85, .25, 1.35):
            curve("Simulation mesh ring", [(-2.9, -1.1, z), (2.9, -1.1, z)], shine, .022, smooth=False)
        dashes(gold, 0, -2.55, 7)
    elif k == 11:
        stool(feces, (-1.5, -.9, -.7), 1.58, .08)
        stool(teal, (1.65, -.9, -.7), 1.58, .08)
        ring(gold, (-1.5, -1.45, -.7), 1.55, .045)
        ring(shine, (1.65, -1.45, -.7), 1.55, .045)
        arrow(gold, (-.1, -1.1, -.65), (.35, -1.1, -.65), .04, .24)
        for i in range(6):
            sphere("Model vertex", (1.05 + (i % 3) * .58, -1.5, -1.42 + (i // 3) * 1.42),
                   (.055, .055, .055), shine, 16, 10)
    else:
        stool(feces, (2.05, -.75, -2.68), 1.0, .1)
        sphere("Open question glow", (2.65, -.1, 1.55), (.47, .36, .47), gold)
        # The question mark is an actual 3D form, not text baked into the plate.
        curve("Question hook", [(2.48, -.58, 1.67), (2.56, -.62, 1.95),
                                 (2.82, -.62, 2.02), (2.96, -.62, 1.8),
                                 (2.75, -.62, 1.56), (2.70, -.62, 1.37)],
              dark, .075, smooth=True)
        sphere("Question point", (2.70, -.63, 1.12), (.07, .07, .07), dark, 16, 10)


def main():
    out = parse_args()
    out.mkdir(parents=True, exist_ok=True)
    bg = [(.035, .095, .09), (.07, .07, .13), (.045, .11, .13), (.035, .10, .15),
          (.11, .065, .10), (.04, .105, .12), (.04, .11, .13), (.045, .08, .14),
          (.10, .07, .09), (.07, .11, .15), (.025, .10, .15), (.05, .11, .13), (.04, .10, .10)]
    accents = [(.12, .72, .52), (.92, .25, .20), (.20, .82, .72), (.13, .80, .83),
               (.94, .34, .44), (.12, .80, .72), (.95, .65, .23), (.10, .78, .77),
               (.93, .42, .30), (.20, .72, .86), (.12, .90, .84), (.91, .67, .24), (.20, .80, .60)]
    count = int(os.getenv("BLENDER_SCENE_LIMIT", "13"))
    palette = [
        ((.30, .16, .095), (.58, .32, .25), (.12, .065, .05), (.11, .075, .065),
         (.012, .008, .006), (1, .92, .69), (.58, .43, .28), (.43, .20, .09),
         (.70, .24, .29), (.28, .075, .11), (.95, .57, .18), (.12, .57, .53),
         (.55, .80, .79), (.10, .20, .15)),
    ]
    for k in range(count):
        scene = setup(bg[k % len(bg)], accents[k % len(accents)])
        colors = palette[0]
        M = [mat(f"Palette {k} · {i}", c, .30 if i in (3, 4, 5, 10, 11, 12) else .68,
                 coat=.24 if i in (0, 1, 7, 8) else .02, grain=(i in (0, 1, 7, 8, 9, 13)))
             for i, c in enumerate(colors)]
        scene_art(k, M)
        scene.render.filepath = str(out / f"scene_{k:02d}.jpg")
        bpy.ops.render.render(write_still=True)
        print(f"3D plate {k + 1}/{count}: {scene.render.filepath}", flush=True)


if __name__ == "__main__":
    main()
