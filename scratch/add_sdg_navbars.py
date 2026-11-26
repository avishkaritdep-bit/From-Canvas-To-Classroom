import glob
import re

# 1. Update Root HTML files
root_files = sorted(glob.glob('*.html'))
print("Updating Root HTML files...")
for f in root_files:
    if f in ['store.html', 'sdg-initiatives.html']:
        continue
    with open(f, 'r', encoding='utf-8', errors='ignore') as fp:
        content = fp.read()
    
    if 'href="sdg-initiatives.html"' in content:
        print(f"  {f}: already has sdg-initiatives.html")
        continue

    # Insert SDG & Govt into navbar
    nav_pattern = r'(<li><a href=["\']art-store\.html["\'][^>]*>Art Store</a></li>\s*)(<li><a href=["\']contact\.html["\'])'
    nav_replacement = r'\1<li><a href="sdg-initiatives.html">SDG & Govt</a></li>\n                \2'
    new_content, count = re.subn(nav_pattern, nav_replacement, content)
    
    # Also add to Learning Hub in footer if present
    footer_pattern = r'(<li><a href=["\']map\.html["\'][^>]*>Interactive Map</a></li>\s*)(</ul>)'
    footer_replacement = r'\1<li><a href="sdg-initiatives.html">SDG & Govt Initiatives</a></li>\n                    \2'
    new_content, f_count = re.subn(footer_pattern, footer_replacement, new_content)

    if count > 0:
        with open(f, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"  Updated {f} (+ SDG nav, {f_count} footer)")
    else:
        print(f"  WARNING: Could not update navbar in {f}")

# 2. Update art-forms/*.html files
art_files = sorted(glob.glob('art-forms/*.html'))
print("\nUpdating art-forms/*.html files...")
for f in art_files:
    with open(f, 'r', encoding='utf-8', errors='ignore') as fp:
        content = fp.read()

    if 'href="../sdg-initiatives.html"' in content:
        print(f"  {f}: already has ../sdg-initiatives.html")
        continue

    nav_pattern = r'(<li><a href=["\']\.\./art-store\.html["\'][^>]*>Art Store</a></li>\s*)(<li><a href=["\']\.\./contact\.html["\'])'
    nav_replacement = r'\1<li><a href="../sdg-initiatives.html">SDG & Govt</a></li>\n                \2'
    new_content, count = re.subn(nav_pattern, nav_replacement, content)

    footer_pattern = r'(<li><a href=["\']\.\./map\.html["\'][^>]*>Interactive Map</a></li>\s*)(</ul>)'
    footer_replacement = r'\1<li><a href="../sdg-initiatives.html">SDG & Govt Initiatives</a></li>\n                    \2'
    new_content, f_count = re.subn(footer_pattern, footer_replacement, new_content)

    if count > 0:
        with open(f, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"  Updated {f} (+ ../sdg-initiatives.html nav, {f_count} footer)")
    else:
        print(f"  WARNING: Could not update navbar in {f}")

print("\nNavigation update complete!")
