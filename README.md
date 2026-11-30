# Luna Light (lunalightkeys.com)

Direct-booking site for Luna Light, a canal-front vacation rental in Coco Plum, Marathon, Florida Keys.
Plain HTML/CSS, no build. Same pattern as crosslakecabin.com.

**PRE-LAUNCH.** Backed up to PRIVATE repo `Cirriuspersonal/luna-light` (push with `~/Documents/development/henry/scripts/gh-push.sh`). Do NOT make it public, enable Pages, or point DNS until the City of Marathon vacation rental license is issued.
A GitHub Pages site is public the moment it is pushed, and the City bars advertising before the license.

## License-day checklist
1. Replace every `[[...]]` placeholder (`grep -rn "\[\[" .`): license numbers, email, photos, bedroom table, confirmed facts.
2. Hero is an interim Unsplash photo (Marathon palms at sunset, Vincent Etter, https://unsplash.com/photos/YvDNzZBWe08, Unsplash License) HOTLINKED in styles.css. Before launch: download it into img/ (with Chad's OK) or swap in the Dec 18 photo.
3. Drop real photos into `img/` (Dec 18 shoot) and swap the `.ph` placeholder tiles for `<img>` tags.
3. Paste the Hospitable Direct widget snippet into `#book` (property id from Hospitable).
4. Remove the `.preview-flag` banner from both pages.
5. robots.txt: switch to `Allow: /` (see its comments). Add `CNAME` with `lunalightkeys.com`.
6. Make the repo public (free GitHub Pages needs a public repo), enable Pages, GoDaddy DNS (A @ 185.199.108-111.153, CNAME www to cirriuspersonal.github.io), enforce HTTPS.
7. Hospitable: Validate URL. Submit sitemap. IndexNow ping.

Local preview: `python3 -m http.server 8778` (launch config `luna-light`).
