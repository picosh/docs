#!/usr/bin/env bash
set -euo pipefail

EVENT_TYPE="$(pici data event)"
BRANCH="$(pici data branch main)"
COMMIT="$(pici data commit)"
JOB_ID="$(pici data job_id)"

pici step fmt -d -- sh -c 'test -z "$(gofmt -l .)"'
pici step build -d -- make clean ssg
pici wait

if [ "$EVENT_TYPE" != "git.push" ] || [ "$BRANCH" != "main" ]; then
  exit 0
fi

SHA_SHORT="${COMMIT:0:7}"
if [ -z "$SHA_SHORT" ]; then
  SHA_SHORT="$JOB_ID"
fi
PROJECT="docs-$SHA_SHORT"

pici step upload -- rsync -rvz --checksum --delete ./public/ "pgs.sh:/$PROJECT"
pici step link -- ssh pgs.sh link docs-prod --to "$PROJECT" --write
pici step retain -- ssh pgs.sh retain docs- -n 3 --write
