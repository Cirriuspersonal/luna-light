# Luna Light (lunalightkeys.com)

Direct-booking site for Luna Light, a canal-front vacation rental in Coco Plum, Marathon, Florida Keys.
Plain HTML/CSS, no build. Same pattern as crosslakecabin.com.

**PRE-LAUNCH.** Backed up to PRIVATE repo `Cirriuspersonal/luna-light` (push with `~/Documents/development/henry/scripts/gh-push.sh`). Do NOT make it public, enable Pages, or point DNS until the City of Marathon vacation rental license is issued.
A GitHub Pages site is public the moment it is pushed, and the City bars advertising before the license.

## License-day checklist
1. Replace every `[[...]]` placeholder (`grep -rn "\[\[" .`): license numbers, email, photos, bedroom table, confirmed facts.
2. Photos: Michel Lopez set (Villa Paraiso), licensed 2026-12-02 for $250: non-exclusive, permanent, Luna Light marketing only, Michel keeps ownership, no resale or other properties. 70 originals in Drive `229 PESCAYO/08 Listing Photos/Michel Lopez 2026-12-02`. Web copies (resized) in `img/`. Swap in Dec 14-18 shoot photos/video as they arrive. Do NOT use Michel's area shots (#56-65: beach, lighthouse, bridge, rods, railway, aquarium) without confirming he owns them; #66-72 are unverified as this house.
3. Widget is already in `#book` (placed 2026-12-08: site a369c25b, property 2573639). On license day: Hospitable "Enable widgets" ON, then delete the `slot-note` line under it once live dates show.
4. Remove the `.preview-flag` banner from both pages.
5. robots.txt: switch to `Allow: /` (see its comments). Add `CNAME` with `lunalightkeys.com`.
6. Make the repo public (free GitHub Pages needs a public repo), enable Pages, GoDaddy DNS (A @ 185.199.108-111.153, CNAME www to cirriuspersonal.github.io), enforce HTTPS.
7. Hospitable: Validate URL. Submit sitemap. IndexNow ping.

Local preview: `python3 -m http.server 8778` (launch config `luna-light`).
