# RAPCLUBS® Website

English-language, responsive, dark cinematic website for YouTube channel @RapClubs.

## Deploy
1. Extract `RapClubs-Website.zip`.
2. Upload the contents of `RapClubs-Website/` to the project root on Blitz.cloud, or push these files to a GitHub repository and import it.
3. The entry file is `index.html`. No build step or backend is required.

## Files
- `index.html` — English website content and sections.
- `style.css` — black/red visual system, glass UI, 3D CSS objects, responsive layout and motion.
- `app.js` — artist index, search/filter, artist detail modal, email actions, 3D pointer tilt, scroll reveal and scroll progress.

## Motion / interactions
- Floating 3D vinyl record with pointer parallax in the hero.
- Artist cards tilt toward the pointer and reveal a red light spot on hover.
- Scroll-triggered section reveals and a top scroll progress indicator.
- Animated orbit rings, equalizer bars, floating contact orb and modal transitions.
- Reduced-motion preference is respected.

## Edit the content
- Email: `funitof@gmail.com`
- YouTube: `https://www.youtube.com/@RapClubs`
- Subscriber count / goal: edit `132K`, `200K`, and `66%` in `index.html` / `style.css`.
- Artist list: edit the `artists` array near the top of `app.js`.
- The site currently uses `mailto:` for feedback and access requests. It opens the visitor's email app; it does not store submissions.

## Important artist-data note
The roster is a starter dataset. Ages are calculated from birth dates. Family details and incarceration/legal status are sensitive and can change; verify each entry using current reliable sources before publishing. Values marked “Verify current status” are intentionally not asserted as facts.
