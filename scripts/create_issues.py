#!/usr/bin/env python3
"""Create one GitHub issue per roadmap PR (100 issues) using the GitHub CLI.
Usage: gh auth login, then run: python3 scripts/create_issues.py
Add --dry-run to preview."""
import csv, subprocess, sys

dry = "--dry-run" in sys.argv
with open("docs/roadmap.csv") as f:
    for r in csv.DictReader(f):
        title = f"PR {r['pr']}: {r['title']}"
        body = (f"Owner: {r['owner']}\nWeek: {r['week']}\nDepends on PR: {r['after']}\n\n"
                "Branch: `feature/pr-%s-<slug>` from `develop`. One commit, about 100 lines max." % r['pr'])
        cmd = ["gh", "issue", "create", "--title", title, "--body", body, "--label", f"week-{r['week']}"]
        if dry:
            print(title)
        else:
            subprocess.run(cmd, check=False)
