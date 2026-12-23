# Manual releases for big-tech.us

Production uses two existing Cloudflare Workers serving static assets. DNS, routes and custom domains are managed separately. No R2, Workers Builds or GitHub deployment integration is needed. The [static requests](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) and standard public GitHub-hosted runner use are free.

## Trust boundary

GitHub Actions only checks changes. Keep the repository public, outside pull requests disabled, the owner as the sole collaborator and branch protection enforced for admins. Require the check job and a pull request. CODEOWNERS signals review responsibility. A solo owner can merge without another approval. Protect both accounts with passkeys and secure recovery methods.

Keep Actions restricted to GitHub-owned actions pinned by full commit, read-only permissions and hosted runners. Never add deployment secrets, self-hosted runners or automatic production builds. CI runs an offline workflow audit with a hash-pinned scanner. Treat all changes to workflows, dependencies, public JavaScript, hooks and the release chain as security-sensitive.

## One-time setup on a trusted Mac

Install Node 24.2+ (or current Node 26), Docker Desktop, Git and Gitleaks. Start Docker. Review the entire installer, script, lockfile, configs, scanner rules and asset list from a trusted revision **before** running any host commands. The installer runs on the host, outside the sandbox.

```sh
security/install.sh
node checks/isolation.mjs
```

This installs local Gitleaks pre-commit and pre-push hooks and a separate copy of Wrangler and the release tool in private Git metadata. Hook scans use redaction and extra credential patterns. Local hooks can be bypassed. Keep GitHub secret scanning and push protection on too. Revoke exposed credentials immediately even if the relevant commit is removed.

The installed tools are intentionally independent of future checkouts. Review updates separately and rerun the installer manually when changing trusted tooling, configs or the approved asset list. Never auto-refresh it on checkout. Normal npm development commands and the isolation test harness are for trusted code only.

## Cloudflare setup

Use the account dashboard to create an expiring account-owned API token. Give it only [Individual Workers Editor](https://developers.cloudflare.com/workers/authorization/workers/) for exactly big-tech-us and big-tech-us-www. Keep DNS, routes, administration, account-wide Workers and unrelated resources out. Review the scope at each rotation. Keep the account ID alone in .git/btnn/account-id with mode 600.

Save the token directly from the dashboard in macOS Keychain via a private interactive terminal. The final flag prompts for input. Never paste the value into a command line, chat, repository, log or CI. Clear the clipboard afterwards. Use Allow Once for Keychain prompts.

```sh
/usr/bin/security add-generic-password -a workers-editor -s big-tech.us.manual -T "" -U -w
```

Only this dedicated item is read for publication. The tool does not use Wrangler login as a fallback. A missing or expired token should stop publication. Do not widen permissions to get around errors.

## Release

From a clean main matching the public origin, run only the installed tool.

```sh
node .git/btnn/release.mjs
```

Git sends a tracked archive to a digest-pinned non-root Docker container with networking disabled, no host mounts, a read-only root filesystem and limited scratch space. Build and tests run there. Only an exact set of regular assets is accepted into fresh staging. The trusted host scans them and dry-runs two version uploads using installed configs. A passing scan cannot establish whether JavaScript is safe. Inspect the code, staging files, game behavior, redirects and headers. Delete the private preview when done.

For a deliberate publication, substitute the reviewed full SHA and output digest from the preview.

```sh
node .git/btnn/release.mjs --publish FULL_COMMIT_SHA REVIEWED_OUTPUT_DIGEST
```

This rebuilds and checks the digest before accessing Keychain. Wrangler receives the token only for the upload and deployment steps, in a temporary home. Both versions are uploaded before switching traffic to the specific version IDs. The switches are sequential. If one fails, check both services in Cloudflare and roll back any partial change to its previous version. Never retry with broader credentials automatically.

Verify https://big-tech.us/version.json, each game, the custom 404, security headers, no injected tracking, HTTPS redirects and www path and query preservation. Use the last known-good deployment in Cloudflare for rollback. Domain and DNS changes require separate recovery.
