"""Copies the browser game into the Android app. The app opens it from a file
address, where WebGL refuses image files, so textures are inlined in tex.js."""
import base64, json, pathlib, shutil
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'android/app/src/main/assets'
out.mkdir(parents=True, exist_ok=True)
page = (root / 'public/play.html').read_text('utf-8')
mark = '<script>addEventListener'
assert page.count(mark) == 1, 'play.html has changed shape'
(out / 'index.html').write_text(page.replace(mark, '<script src="tex.js"></script>\n' + mark), 'utf-8')
tex = {p.stem: 'data:image/jpeg;base64,' + base64.b64encode(p.read_bytes()).decode() for p in sorted((root / 'public/tex').glob('*.jpg'))}
assert len(tex) >= 15
(out / 'tex.js').write_text('window.PERIGEE_TEX=' + json.dumps(tex))
# the Earth tracks' pictures, one small script each
shutil.rmtree(out / 'e', ignore_errors=True)
shutil.copytree(root / 'public/e', out / 'e', ignore=shutil.ignore_patterns('*.webp'))  # those are for TVs
assert len(list((out / 'e').glob('*.js'))) >= 70
print('assets ready:', len(tex), 'textures')
