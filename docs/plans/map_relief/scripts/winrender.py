"""Put the Windows game's mapRenderingOptions block into the isolated Linux profile's settings.txt (run inside WSL).
python3 winrender.py <settings.txt>   -> prints the count of draw_water_reflections=yes lines (1 when set)"""
import re, sys

BLOCK = """mapRenderingOptions={
	draw_terrain=yes
	draw_water=yes
	draw_borders=yes
	draw_trees=yes
	draw_rivers=yes
	draw_postfx=no
	draw_sky=yes
	draw_bloom=yes
	draw_tooltips=yes
	draw_hires_terrain=no
	draw_citysprawl=yes
	draw_shadows=yes
	draw_weather_effects=yes
	draw_water_reflections=yes
	draw_units=yes
	draw_buildings=yes
	high_gfx_shaders=yes
	draw_map_full_res=yes
	texture_quality=0
}
"""
p = sys.argv[1]
s = open(p).read()
s = re.sub(r'\nmapRenderingOptions=\{[^}]*\}', '', s)
s = s.rstrip('\n') + '\n' + BLOCK
open(p, 'w').write(s)
print(s.count('draw_water_reflections=yes'))
