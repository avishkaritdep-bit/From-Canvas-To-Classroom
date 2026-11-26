import glob

all_html = sorted(glob.glob('*.html') + glob.glob('art-forms/*.html'))
for f in all_html:
    if f == 'store.html':
        continue
    with open(f, encoding='utf-8') as fp:
        c = fp.read()
    has_nav = 'class="navbar"' in c
    has_margin = 'margin-top: 72px;' in c
    has_brand = 'From Canvas To Classroom' in c
    if not (has_nav and has_margin and has_brand):
        print(f"Mismatch in {f}: nav={has_nav}, margin={has_margin}, brand={has_brand}")

print(f"Total verified pages: {len(all_html) - 1}")
