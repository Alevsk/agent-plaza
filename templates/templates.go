package templates

import (
	"embed"
)

// EmbeddedFS embeds the default bundled pixel-art scene templates.
//
//go:embed arctic cowboys cyberpunk egypt forest geofront japanese medieval office pirates space steampunk ww1 ww2
var EmbeddedFS embed.FS
