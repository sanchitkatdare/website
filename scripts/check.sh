#!/usr/bin/env bash
# Safety checks for everything committed to this public repo.
# Runs as the pre-commit hook (.githooks/pre-commit) and in CI (.github/workflows/check.yml).
# Checks the git index, so in a hook it sees exactly what is about to be committed.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
fail=0

# report <message> <items> <hint>
report() {
  echo "ERROR: $1"
  printf '%s\n' "$2" | sed 's/^/  /'
  echo "$3"
  echo
  fail=1
}

# 1. Cloudflare publishes the repo root. Every file not in .assetsignore must be a site file.
allowed='^(index\.html|robots\.txt|_headers|_redirects|css/[^/]+\.css|js/[^/]+\.js|(img|fonts|assets)/.+)$'
published=$(comm -23 <(git ls-files | sort) <(git ls-files -ci --exclude-from=.assetsignore | sort))
unexpected=$(printf '%s\n' "$published" | grep -Ev "$allowed" || true)
if [ -n "$unexpected" ]; then
  report "files that Cloudflare would publish but are not site files:" "$unexpected" \
    "Add them to .assetsignore, or extend the allowlist in scripts/check.sh."
fi

# 2. Files that usually hold credentials.
badnames=$(git ls-files | grep -Ei '(^|/)(\.env(\..+)?|\.dev\.vars.*|id_(rsa|ecdsa|ed25519)|[^/]+\.(pem|key|p12|pfx))$' | grep -v '\.example$' || true)
if [ -n "$badnames" ]; then
  report "credential-type files are tracked:" "$badnames" \
    "Remove them with 'git rm --cached <file>'."
fi

# 3. Secret-shaped strings in tracked file contents.
secrets='-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,}|xox[abprs]-[A-Za-z0-9-]{10,}|sk-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{35}|(api[_-]?key|secret|token|passw(or)?d)["'"'"' ]*[:=] *["'"'"'][^"'"'"' ]{8,}'
status=0
hits=$(git grep --cached -nIiE -e "$secrets" -- ':!scripts/check.sh') || status=$?
if [ "$status" -gt 1 ]; then
  echo "ERROR: secret scan failed to run (git grep exit $status)."
  fail=1
elif [ -n "$hits" ]; then
  report "possible secrets in tracked files:" "$hits" \
    "Remove the secret and rotate it. If it is a false positive, adjust the pattern in scripts/check.sh."
fi

if [ "$fail" -eq 0 ]; then
  echo "check.sh: OK"
fi
exit "$fail"
