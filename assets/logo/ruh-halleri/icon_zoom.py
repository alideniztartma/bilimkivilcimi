"""Launcher icons with a bit of background showing: render anka_moods SVG with a wider viewBox."""
import sys, re, os, importlib.util, cairosvg
spec=importlib.util.spec_from_file_location('am', os.path.join(os.path.dirname(__file__),'anka_moods.py')); am=importlib.util.module_from_spec(spec); spec.loader.exec_module(am)
S=float(sys.argv[2]) if len(sys.argv)>2 else 2700; CY=float(sys.argv[3]) if len(sys.argv)>3 else 1080
out=sys.argv[1]; os.makedirs(out,exist_ok=True)
for m in am.MOODS:
    s=am.svg(m)
    x0=966-S/2; y0=CY-S/2
    s=s.replace('viewBox="0 0 1932 1932"',f'viewBox="{x0} {y0} {S} {S}"',1)
    s=s.replace('<rect width="1932" height="1932" fill="url(#bg)"/>',f'<rect x="{x0-10}" y="{y0-10}" width="{S+20}" height="{S+20}" fill="url(#bg)"/>')
    s=s.replace('L1942 1942 L-10 1942Z','L2600 2900 L-700 2900Z').replace('M-10 1140 C190 560','M-700 2200 L-10 1140 C190 560').replace('C1372 235 1742 560 1942 1140','C1372 235 1742 560 1942 1140 L2600 2200')
    cairosvg.svg2png(bytestring=s.encode(),write_to=f'{out}/anka-{m}-1024.png',output_width=1024,output_height=1024)
print('ok')
