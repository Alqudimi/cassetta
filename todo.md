# Cassetta continuation audit

## Decision

The highest-impact remaining gap was not another transport rewrite: Cassetta already captures stdio and bounded HTTP sessions, supports replay, diff, contract assertions, and Ed25519 manifests. The selected improvement is a unified verification report that makes both behavioral contract status and cassette authenticity visible in one CI/review artifact.

## Completed

The CLI report now accepts `--manifest` and `--public-key` together, verifies the signed canonical behavior payload, emits `signature.valid` in JSON or a Signature PASS/FAIL line in Markdown, and exits with code 1 when the contract or signature fails. Value-bearing flags are excluded from positional command parsing. The CLI smoke gate covers signed report output, and README plus the package CLI guide document the workflow.

Local verification completed: TypeScript check, Prettier format check, core tests, transport tests, CLI smoke, reproducible benchmark, and high-severity dependency audit. A manual regression also proved a tampered payload returns an invalid signature and exit code 1.

## Remaining

- [ ] Commit and push the validated change.
- [ ] Make the GitHub repository public after the explicit launch request.
- [ ] Verify remote metadata, release/workflow state, and final clone/run evidence.
