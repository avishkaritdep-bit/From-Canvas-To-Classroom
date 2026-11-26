import glob

root_files = sorted(glob.glob('*.html'))
art_files = sorted(glob.glob('art-forms/*.html'))

print("=== VERIFYING ROOT FILES FOR SDG LINK ===")
root_all_good = True
for f in root_files:
    if f == 'store.html':
        continue
    with open(f, encoding='utf-8') as fp:
        c = fp.read()
    has_sdg = 'sdg-initiatives.html' in c
    if not has_sdg:
        print(f"FAILED: {f} missing sdg-initiatives.html")
        root_all_good = False

if root_all_good:
    print(f"All {len(root_files) - 1} root HTML files have sdg-initiatives.html verified.")

print("\n=== VERIFYING ART FORMS FILES FOR SDG LINK ===")
art_all_good = True
for f in art_files:
    with open(f, encoding='utf-8') as fp:
        c = fp.read()
    has_sdg = '../sdg-initiatives.html' in c
    if not has_sdg:
        print(f"FAILED: {f} missing ../sdg-initiatives.html")
        art_all_good = False

if art_all_good:
    print(f"All {len(art_files)} art form HTML files have ../sdg-initiatives.html verified.")
