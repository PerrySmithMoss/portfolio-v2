#!/bin/sh
set -eu

export NEXT_TELEMETRY_DISABLED=1
export VERCEL_GIT_COMMIT_SHA=0123456789abcdef0123456789abcdef01234567
export VERCEL_URL=portfolio-v2-vjzq-local-perrysmithmoss-projects.vercel.app

yarn install --frozen-lockfile --non-interactive --network-timeout 60000
yarn lint
node --test scripts/production-smoke.test.mjs scripts/maintenance-workflow.test.mjs scripts/contact-email.test.mjs
yarn build
node --test scripts/local-smoke.test.mjs
