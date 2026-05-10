# Klar Access Denied

Static landing page que Okta redirige a usuarios cuya policy de Access los
deniega por device-trust / ZTA score / etc.

## Cómo funciona

Okta redirige así desde una rule de DENY de Access Policy:

```
https://access.klar.mx/?tier=1&app=Workflows
```

La página lee `?tier=` (1, 2 o 3) y muestra el copy correspondiente
desde `tiers.js`. Si la query no incluye tier o es inválida, default a
Tier 1 (lo más restrictivo) por seguridad.

## Estructura

```
.
├── index.html      # Markup
├── styles.css      # Diseño Klar (basado en klar.mx)
├── tiers.js        # Copy por tier — editar acá para cambiar mensajes
├── app.js          # Render logic
└── assets/
    └── klar-logo.webp
```

## Probar local

```bash
# macOS — abre en Safari/Chrome
open "file:///Users/santiago/Proyects/klar-access-denied/index.html?tier=1&app=Workflows"
open "file:///Users/santiago/Proyects/klar-access-denied/index.html?tier=2&app=HRIS"
open "file:///Users/santiago/Proyects/klar-access-denied/index.html?tier=3&app=Slack"
```

O servir con cualquier static server:

```bash
cd /Users/santiago/Proyects/klar-access-denied
python3 -m http.server 8000
# → http://localhost:8000/?tier=1&app=Workflows
```

## Deploy

### Opción A — GitHub Pages

```bash
cd /Users/santiago/Proyects/klar-access-denied
git init
git add .
git commit -m "Initial: Klar access-denied landing page"
gh repo create klar-mx/klar-access-denied --public --source=. --push
# Settings → Pages → Branch main → / (root)
# Custom domain: access.klar.mx → CNAME a klar-mx.github.io
```

### Opción B — AWS S3 + CloudFront

```bash
aws s3 sync . s3://klar-access-denied/ --exclude "README.md" --exclude ".git/*"
# CloudFront distribution con Origin = el bucket
# Route53 → access.klar.mx → CloudFront
```

## Configurar en Okta

En cada Access Policy rule con `Action: DENY`:

| Policy | Redirect URL |
|---|---|
| Tier 1 - Critical (ZTA ≥ 80) | `https://access.klar.mx/?tier=1&app=${app.label}` |
| Tier 2 - Sensitive (ZTA ≥ 60) | `https://access.klar.mx/?tier=2&app=${app.label}` |
| Tier 3 - Standard (ZTA ≥ 30) | `https://access.klar.mx/?tier=3&app=${app.label}` |

(`${app.label}` solo si Okta soporta interpolación en ese campo —
verificar; si no, omitir y queda solo el tier.)

## TODO antes de prod

- [ ] Reemplazar `slackUrl` en `tiers.js` con canal real de IT
- [ ] Reemplazar `docUrl` con la wiki interna de seguridad
- [ ] Validar copy con Bruno (Security)
- [ ] Subir favicon dedicado (no usar el logo)
- [ ] Custom domain `access.klar.mx` configurado en DNS
- [ ] Tests cross-browser (Safari, Chrome, Firefox, Edge)
- [ ] Validar que NO haya tracking ni JS de terceros
