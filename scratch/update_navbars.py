import os
import glob
import re

# 1. Update Root HTML files
root_files = sorted(glob.glob('*.html'))
for f in root_files:
    if f in ['art-store.html', 'store.html']:
        continue
    with open(f, 'r', encoding='utf-8', errors='ignore') as fp:
        content = fp.read()
    
    # Check if art-store.html is already in the nav
    if 'href="art-store.html"' in content:
        print(f"{f}: already has art-store.html")
        continue
    
    # Pattern to insert Art Store between Artist and Contact
    pattern = r'(<li><a href=["\']artist\.html["\'][^>]*>Artist</a></li>\s*)(<li><a href=["\']contact\.html["\'])'
    replacement = r'\1<li><a href="art-store.html">Art Store</a></li>\n                \2'
    
    new_content, count = re.subn(pattern, replacement, content)
    if count > 0:
        with open(f, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"Updated {f} (+ Art Store)")
    else:
        print(f"WARNING: Could not update {f}")

# 2. Update art-forms/*.html files
art_files = sorted(glob.glob('art-forms/*.html'))
for f in art_files:
    with open(f, 'r', encoding='utf-8', errors='ignore') as fp:
        content = fp.read()
    
    if 'href="../art-store.html"' in content:
        print(f"{f}: already has ../art-store.html")
        continue
    
    pattern = r'(<li><a href=["\']\.\./artist\.html["\'][^>]*>Artist</a></li>\s*)(<li><a href=["\']\.\./contact\.html["\'])'
    replacement = r'\1<li><a href="../art-store.html">Art Store</a></li>\n                \2'
    
    new_content, count = re.subn(pattern, replacement, content)
    if count > 0:
        with open(f, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"Updated {f} (+ ../art-store.html)")
    else:
        print(f"WARNING: Could not update {f}")
