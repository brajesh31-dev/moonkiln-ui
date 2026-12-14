# Release procedure

1. Push the intended source to main and wait for CI and Pages to pass on the same commit. Inspect open issues, pull requests, Actions and Dependabot alerts. Do not publish while a relevant issue is unresolved.
2. Verify the public gallery and four isolated paths on mobile and desktop, including keyboard and reduced motion. Compare the live `version.json` against the exact SHA.
3. Dispatch **Publish verified Moonkiln release** from main, with that exact SHA; the version is read from package.json. It refuses stale commits and existing tags. Verify the GitHub Release and checksums. Existing releases are never overwritten.
4. Verify all five exact package versions individually in GitHub Packages. npmjs.com is distinct and must only be published with separately authorized npm credentials/trusted publisher setup. Do not claim public npm availability based on GitHub Packages.
