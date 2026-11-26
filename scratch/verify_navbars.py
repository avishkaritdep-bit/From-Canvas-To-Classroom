import glob
import re

root_files = sorted(glob.glob('*.html'))
art_files = sorted(glob.glob('art-forms/*.html'))

print("=== CHECKING ROOT FILES ===")
for f in root_files:
    if f == 'store.html':
        continue
    with open(f, encoding='utf-8') as fp:
        c = fp.read()
    has_store = 'art-store.html' in c
    has_artist = 'artist.html' in c
    has_contact = 'contact.html' in c
    print(f"{f:20}: Store={has_store}, Artist={has_artist}, Contact={has_contact}")

print("\n=== CHECKING ART FORMS FILES ===")
for f in art_files:
    with open(f, encoding='utf-8') as fp:
        c = fp.read()
    has_store = '../art-store.html' in c
    has_artist = '../artist.html' in c
    has_contact = '../contact.html' in c
    print(f"{f:30}: Store={has_store}, Artist={has_artist}, Contact={has_contact}")
