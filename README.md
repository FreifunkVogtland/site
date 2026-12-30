# vogtland.freifunk.net

Hugo site

* `content/`: pages and blog posts
* `contrib/deploy/apache-site.conf`: Apache example
* `contrib/update-altcha.sh`: updates the ALTCHA widget
* `contrib/unused-uploads/`: WordPress uploads which no page uses

The contact form needs the separate `contact-service`, reachable below `/api/`.

## Build

Preview on http://localhost:1313/:

    hugo server --renderToMemory

Without `--renderToMemory`, the preview overwrites `public/` with files which
must not be deployed.

Build and deploy:

    hugo --gc --minify --cleanDestinationDir
    rsync -a --delete public/ SERVER:/var/www/vogtland.freifunk.net/

`--delete` removes everything else in the target. If `/map/` is stored below
it, add `--exclude=/map/`.

New blog post: `content/technik-blog/NAME.md`

    ---
    title: "Titel"
    slug: titel
    date: 2026-01-31
    tag: ["Router"]
    ---

Hugo skips posts with a date in the future.

New setup of the community on `/anleitungen/`, one file per setup in
`data/aufbauten/`:

    titel: Titel
    art: Router
    status: in Planung                # optional
    text: Kurze Beschreibung.
    autor: Name
    stand: 2026-01-31
    url: https://example.org/anleitung
    bild: /pfad/bild.jpg              # optional, needs the permission of the author

Video, loaded from YouTube only after a click:

    {{< youtube-klick id="VIDEO-ID" title="Titel" image="/pfad/vorschau.jpg" >}}

Update the ALTCHA widget (needs `curl`, `jq` and `openssl`):

    contrib/update-altcha.sh            # latest version
    contrib/update-altcha.sh 3.9.2      # specific version

`static/altcha/VERSION` contains the current version. Test the contact form
after an update, the widget must stay compatible with the `altcha` crate of the
contact-service.
