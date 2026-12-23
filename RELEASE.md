# Releasing Big Tech News Network

## Before making the repository public

1. Review the files and Git author identity. Use a GitHub no-reply address for commits if desired. Check for secrets with `gitleaks dir --redact public` and scan the prospective Git tree separately. Treat any actual disclosure as a credential rotation incident.
2. Use a public GitHub repository with a protected main branch. Require pull requests and the check job once it has run, block force pushes and deletion, and avoid bypasses. A solo maintainer can merge after reviewing the diff and checks. Require an independent review when another maintainer is available.
3. Enable secret scanning and push protection. Keep organization secrets, deployment credentials, private runners and writable tokens out of this repository. Review changes to workflows, dependencies, build scripts, published files and Wrangler configuration carefully. Run untrusted code only in an isolated environment without credentials.
4. Use GitHub-hosted standard Linux runners. No preview uploads or CI deployment jobs are configured. Do not connect automatic Workers Builds to the public repository.

## First release

Review the local preview and the six PNGs first. Push only approved source. Set the normal GitHub origin using SSH or HTTPS without an embedded token. The release script reads the repository name from origin to link the public code. No token is needed for a local build.

Check the Cloudflare zone for existing apex and www services before routing. Keep mail and other unrelated records intact. The two Wrangler configurations bind the apex and www separately. The second static site has only a permanent redirect to the apex and a fallback link. No additional DNS or redirect-rule API credentials are needed. Keep analytics injection off.

From a clean, reviewed main checkout matching GitHub, run `npm ci --ignore-scripts --no-audit --no-fund`, then `node scripts/release.mjs`. It exports the exact commit to a temporary directory, builds with a minimal environment, checks both asset manifests, runs tests, scans both directories with Gitleaks and dry-runs both deployments. Install Gitleaks locally before running it. It will stop if there is no matching published commit. Inspect the printed temporary directory and run the browser checks.

For a deliberate production release only, authenticate Wrangler locally with limited access to the target account and zone. Keep credentials out of files in this repository and shell history. Review the exact revision, then run `node scripts/release.mjs --publish FULL_REVIEWED_COMMIT_SHA` using that revision. The default invocation cannot publish. Use a dedicated account if other sites must be isolated from an account-wide Workers permission.

## Verify and recover

Check https://big-tech.us/version.json until its revision matches the release. Test all five direct links, a missing page, share cards, HTTPS, www path preservation, the GitHub source link, response headers and the absence of injected analytics. Check a real phone before announcing publicly. Use the last known-good Workers deployment for rollback and verify the revision again. DNS and redirects must be reverted separately if changed.

The expected incremental hosting cost is zero under the current [static assets terms](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) and [standard public CI runner terms](https://docs.github.com/en/billing/concepts/product-billing/github-actions). Domain renewal and unrelated account services are separate.
