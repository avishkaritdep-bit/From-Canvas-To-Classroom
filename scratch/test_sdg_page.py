import re
import os

with open('sdg-initiatives.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Check title & headers
assert "SDG Alignment & Government Initiatives" in html or "SDG Alignment &amp; Government Initiatives" in html
assert "From Canvas to Classroom" in html
assert "Enhancing Indian Folk and Tribal Art Awareness and Preservation Through Digital Animation" in html

# 2. Check 6 sections present by ID
required_sections = ['sdg-alignment', 'nep-2020', 'gov-schemes', 'cultural-resources', 'resource-finder', 'impact-dashboard']
for sec in required_sections:
    assert f'id="{sec}"' in html, f"Missing section id: {sec}"
print("✓ All 6 required sections present with proper IDs")

# 3. Check official URLs
official_urls = [
    "https://sdgs.un.org/goals/goal4",
    "https://sdgs.un.org/goals/goal11",
    "https://sdgs.un.org/goals/goal8",
    "https://www.education.gov.in/sites/upload_files/mhrd/files/NEP_Final_English.pdf",
    "https://indian.handicrafts.gov.in/",
    "https://trifed.tribal.gov.in/",
    "https://www.padmaawards.gov.in/",
    "https://www.indianculture.gov.in/",
    "https://museumsofindia.gov.in/"
]
for url in official_urls:
    assert url in html, f"Missing official URL: {url}"
print("✓ All official government and UN URLs verified")

# 4. Check Mandatory Footer Disclaimer
disclaimer_phrase = "This section is an independent educational initiative developed under the From Canvas to Classroom research project. It is not affiliated with or endorsed by the Government of India or the United Nations. Government schemes, eligibility and official information should be verified through their respective websites."
assert disclaimer_phrase in html, "Missing exact mandatory footer disclaimer"
print("✓ Mandatory footer disclaimer present verbatim")

# 5. Check JS file references & content
with open('js/sdg-initiatives.js', 'r', encoding='utf-8') as f:
    js = f.read()

assert "No verified resource available for these selections." in js, "Missing fallback string in JS"
assert "Pehchan Artisan Identity Card" in js
assert "TRIFED Artisan Empanelment" in js
assert "Padma Awards Annual Nomination Portal" in js
print("✓ JavaScript functionality and empty-state fallback verified")

# 6. Check CSS file references
with open('css/sdg-initiatives.css', 'r', encoding='utf-8') as f:
    css = f.read()

assert ".sdg-card" in css
assert ".nep-comparison-table" in css
assert ".bar-chart-container" in css
print("✓ CSS stylesheet classes verified")

print("\nALL AUTOMATED INTEGRITY TESTS PASSED!")
