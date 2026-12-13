# Shamirah Kavuma — Graduation invitation V5

This version uses the original V2 envelope art and opening choreography. It adds the final event wording, two portraits with a 10-second crossfade carousel, a Google Maps area link, and an iCalendar file. The sound remains active after the first tap, with no sound or guest-name button. No external JavaScript libraries or hosting backend are required.

## Local preview
In VS Code, open the extracted `graduation_invitation` folder (not `dist`). Right-click `index.html` and choose Open with Live Server if you have the Live Server extension. Alternatively, in the integrated terminal, run `py -m http.server 8000` on Windows (or `python3 -m http.server 8000` on macOS/Linux), then open http://localhost:8000. This template displays the sample name “Guest”; the separate standalone HTML works offline. The `?to=` parameter is deliberately ignored. Reduced-motion visitors receive the static card and see the first portrait without automatic movement.

## Owner-only name management
Install Python 3, open a terminal in this project, and run:

```
python manage_guests.py add "Mrs Jane Example"
python manage_guests.py --site https://YOUR-SITE.netlify.app list
```

The first command creates a random 192-bit token and builds the static guest page. The second prints the shareable link once a domain exists. The owner keeps `guests.private.json` locally and backs it up privately. It is excluded from Git and not published. To correct a spelling without changing the link:

```
python manage_guests.py rename TOKEN "Corrected Name"
python manage_guests.py remove TOKEN
python manage_guests.py build
```

Every change rebuilds `dist/`. Redeploy to make changes live. Do not send preview/template links to actual guests. The public homepage asks recipients to use their individual link; there is no public guest list or editor. The names are fixed in individual generated pages rather than being passed in query strings. Guests can still forward their link, inspect or modify their own browser display, and anyone holding a link can view that page; this is not authenticated access or attendance enforcement. Removing a page does not erase downloaded copies or older deployments. Use a private repository and never commit the private guest registry.

## Netlify (recommended for this static project)
1. Generate your guest pages locally using the owner tool above. `dist/` is the only publish directory.
2. Create a **private** GitHub repository and push this project including the generated `dist/` folder, but not `guests.private.json`. The included `netlify.toml` specifies `dist` as the publish directory. Leave the build command blank. Alternatively use Netlify Drop with `dist/` only.
3. Connect the repository in Netlify, deploy, and use the assigned HTTPS domain with the `list` command. Push updated `dist/` after changes. Do not upload the entire project to a static host. Turn off public deploy previews where applicable. If using Vercel, select Other and output directory `dist` with no build command.

## Event links
`graduation.ics` uses 27 December 2026, 10:00 EAT (07:00 UTC). No ending time was supplied, so none is set. Guests download/open it and confirm the calendar import. `config.js` uses a Google Maps search for Kabembe, Mukono, Kyaggwe, Uganda, not a verified family-home pin. Replace `mapUrl` with the owner's exact Google Maps share link before launch. When changing the event date or time, update the card copy, config and ICS file, then rebuild.
