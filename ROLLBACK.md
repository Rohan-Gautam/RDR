# Local releases
- phase-1-scaffold — scaffold
- phase-2-design-system — design system
- phase-3-home-sections — home sections
- phase-4-hero-3d — hero 3d
- phase-5-work — work
- phase-6-conversion — conversion
- phase-7-pages — pages
- phase-8-seo-a11y-perf — seo a11y perf
- phase-9-qa-release — qa release

If using the alternate repository in this folder, run these first in PowerShell

    $env:GIT_DIR = (Resolve-Path '.history-rdr').Path
    $env:GIT_WORK_TREE = (Get-Location).Path

    git log --oneline --decorate
    git switch --detach phase-3-home-sections
    git switch main
    git revert <hash>
    git checkout phase-3-home-sections -- src/components/sections/Hero.tsx

Destructive branch rollback requires explicit confirmation first

    git reset --hard phase-3-home-sections
