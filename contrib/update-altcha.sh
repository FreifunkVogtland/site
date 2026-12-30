#!/bin/sh
# Usage: contrib/update-altcha.sh [VERSION]
# Updates static/altcha/ with files of the npm package (default: latest)

set -eu

target="$(dirname "$0")/../static/altcha"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

curl -fsSL -o "$tmp/meta.json" "https://registry.npmjs.org/altcha/${1:-latest}"
version="$(jq -er .version "$tmp/meta.json")"

curl -fsSL -o "$tmp/altcha.tgz" "$(jq -er .dist.tarball "$tmp/meta.json")"
integrity="sha512-$(openssl dgst -sha512 -binary "$tmp/altcha.tgz" | base64 -w0)"
if [ "$integrity" != "$(jq -er .dist.integrity "$tmp/meta.json")" ]; then
	echo "checksum mismatch for altcha $version" >&2
	exit 1
fi
tar -xzf "$tmp/altcha.tgz" -C "$tmp"

# Collect everything first, so that a missing file leaves the old version intact
mkdir "$tmp/new"
cp "$tmp/package/dist/main/altcha.min.js" "$tmp/new/altcha.js"
cp "$tmp/package/dist/i18n/de.js" "$tmp/new/de.js"
cp "$tmp/package/LICENSE.txt" "$tmp/new/LICENSE.txt"
echo "$version" > "$tmp/new/VERSION"

mkdir -p "$target"
install -m 644 "$tmp/new/"* "$target/"
echo "static/altcha/ now contains altcha $version"
