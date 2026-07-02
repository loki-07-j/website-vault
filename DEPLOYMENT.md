# Website Vault — AWS EC2 (Ubuntu) Deployment Guide

Static, frontend-only React + Vite SPA. Served by Nginx at
**https://templates.growwithloki.com** from `/home/ubuntu/apps/website-vault/dist`.

---

## 0. Project facts (verified)

| Thing | Value |
|---|---|
| Framework | React 19 + TypeScript (SPA) |
| Build tool | Vite 8 (`tsc -b && vite build`) |
| Router | `react-router-dom` v7 **BrowserRouter** → needs Nginx SPA fallback |
| Node required | **22 LTS** (Vite 8 needs ≥ 20.19 / ≥ 22.12; pinned in `.nvmrc`) |
| Build output | `dist/` |
| Base path | `/` (served at domain root — no `vite.config.ts` change needed) |
| Env vars | **None** (pure static; see `.env.example`) |
| Backend | **None** — the only `fetch()` reads a local static `/prompts/*.txt` |
| Static assets | `dist/{assets,previews,prompts,downloads}` + favicon/icons |

### ⚠️ Deployment blocker to know before you start
`public/downloads/*.zip` (≈ **440 MB**, some files > 100 MB) are **git-ignored**
and are **NOT** in the repo. A fresh `git clone` will have an empty
`downloads/` folder, so the "Download Template" buttons would 404.
Several zips exceed GitHub's 100 MB hard limit, so they can't simply be
committed. **Step 5 copies them to the server out-of-band via `scp`.**
(Alternative: host the zips on S3/CloudFront and point `downloadUrl` at them.)

---

## 1. Provision the EC2 instance

- Ubuntu 22.04 or 24.04 LTS, `t3.small` or larger (build + ~900 MB static assets).
- **≥ 8 GB disk** (previews ≈ 447 MB + downloads ≈ 440 MB + node_modules + dist).
- Security Group inbound: **22 (SSH), 80 (HTTP), 443 (HTTPS)**.
- Point DNS: an **A record** for `templates.growwithloki.com` → the instance's
  Elastic IP. Confirm with `dig +short templates.growwithloki.com` before TLS.

```bash
ssh -i your-key.pem ubuntu@<ELASTIC_IP>
```

## 2. Install system dependencies

```bash
sudo apt update && sudo apt upgrade -y

# Node 22 LTS via NodeSource
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs git nginx

node -v      # v22.x
npm -v
```

## 3. Clone the repository

```bash
mkdir -p /home/ubuntu/apps
cd /home/ubuntu/apps
git clone <YOUR_REPO_URL> website-vault
cd website-vault
```

## 4. Install & build

```bash
npm ci          # clean, lockfile-exact install (falls back: npm install)
npm run build   # runs: tsc -b && vite build  → outputs dist/
```

Expected: `✓ built` and a populated `dist/` (`ls dist` shows
`assets index.html previews prompts favicon.svg`). `downloads/` is next.

## 5. Add the download zips (not in git — see the blocker above)

From your **local machine** (where the zips exist), copy them up:

```bash
# run locally, not on the server
scp -i your-key.pem public/downloads/*.zip \
    ubuntu@<ELASTIC_IP>:/home/ubuntu/apps/website-vault/dist/downloads/
```

If `dist/downloads/` doesn't exist yet, create it first on the server:
`mkdir -p /home/ubuntu/apps/website-vault/dist/downloads`.
Verify: `ls -lh dist/downloads` shows 5 `.zip` files.

## 6. Install the Nginx site

```bash
sudo cp deploy/nginx.conf /etc/nginx/sites-available/website-vault
sudo ln -sf /etc/nginx/sites-available/website-vault /etc/nginx/sites-enabled/website-vault
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

Site is now live over **HTTP**: `http://templates.growwithloki.com`.

## 7. Permissions

Nginx (`www-data`) must be able to read the files:

```bash
sudo chown -R ubuntu:www-data /home/ubuntu/apps/website-vault/dist
sudo chmod -R 755 /home/ubuntu/apps/website-vault
# nginx needs traverse (+x) on the home dir chain:
sudo chmod o+x /home/ubuntu
```

## 8. Smoke test (HTTP)

```bash
curl -I  http://templates.growwithloki.com/                       # 200
curl -I  http://templates.growwithloki.com/templates              # 200 (SPA fallback)
curl -I  http://templates.growwithloki.com/previews/tea-shop/     # 200 text/html (its OWN page)
curl -I  http://templates.growwithloki.com/prompts/tea-shop.txt   # 200 text/plain
curl -I  http://templates.growwithloki.com/downloads/tea-shop.zip # 200 application/zip
```

All should return `200`. If `/previews/tea-shop/` returns the main app instead
of the template, the `try_files ... $uri/ ...` ordering is wrong — recheck the config.

## 9. Enable HTTPS (Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d templates.growwithloki.com \
     --redirect --agree-tos -m you@example.com --no-eff-email
sudo systemctl status certbot.timer     # auto-renewal enabled
```

Certbot injects the `listen 443 ssl` block, the cert paths, and the HTTP→HTTPS
redirect. Optionally uncomment the HSTS header in the config and reload.

Final check: **https://templates.growwithloki.com** loads with a valid padlock.

---

## 10. Redeploying after code changes

```bash
cd /home/ubuntu/apps/website-vault
git pull
npm ci
npm run build
# re-copy zips only if they changed (step 5); dist is rebuilt fresh each time
sudo systemctl reload nginx
```

Because `build` wipes `dist/`, re-run the `scp` from step 5 whenever you rebuild
(or keep a persisted copy outside `dist` and `cp` it back after each build).

## 11. Troubleshooting

| Symptom | Cause / Fix |
|---|---|
| Download buttons 404 | Zips missing — redo step 5 (git-ignored, not cloned) |
| Preview iframe shows main site | `try_files` ordering; must be `$uri $uri/ /index.html` |
| 403 Forbidden | Permissions — redo step 7 (`chmod o+x /home/ubuntu`) |
| Blank preview thumbnails | Preview built with wrong `--base`; rebuild that template with `--base /previews/<slug>/` |
| `MIME type ... not executable` | `include mime.types;` missing from the config |
| Cert fails | DNS A record not pointing to the box yet (`dig +short ...`) |
