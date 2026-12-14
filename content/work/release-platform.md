---
title: "A faster, safer release platform"
period: "Jan 2026 to now"
role: "Technical Lead. Led and built."
stack: ["AWS", "OpenTofu", "GitHub", "CodeBuild", "CodeDeploy", "TypeScript", "Bun", "Turborepo", "Next.js"]
summary: "Automated AWS releases with health checks and automatic rollback, with the median time to production cut from 5.8 to 1.6 minutes."
results:
  - "Median time from code push to production fell from 5.8 to 1.6 minutes"
  - "Failed releases can roll back automatically to the last healthy version"
  - "Automated releases and monitoring cover 6 services"
order: 9
cover: /work/release-platform/cover.webp
coverAlt: "Two bars comparing median release time: 1.6 minutes now and 5.8 minutes before."
---

## The problem

Farmio's platform runs ordering, invoicing, stock and deliveries for a food supplier. When a release goes wrong, someone may be unable to take an order or print an invoice.

At the start of 2026, servers were set up partly by hand, and releases depended on people knowing the right steps. Even after I automated the pipeline, a small change still took almost six minutes to reach users.

That wait changes how a team behaves. People bundle several fixes into one release, and then it is harder to tell which change caused a problem.

## What I built, and the decisions behind it

**Safety first.** Before working on speed, I made a bad release recoverable. I moved delivery onto an AWS pipeline and described the infrastructure in code with OpenTofu, so changes can be reviewed and repeated.

Each web application runs as two copies. A release replaces one, checks that it is healthy, then replaces the other, so one copy is there to serve users. If a release fails its health checks, the previous version is restored automatically.

![Four steps of a healthy release, where one copy is replaced while the other serves people, and four steps of a failed check that ends with the old version restored.](/work/release-platform/rolling-release.webp "One copy keeps serving while the other is replaced. A failed check brings the old version back. Simplified illustration.")

Database changes need separate care, because rolling back code doesn't undo them. We add the new structure first, keep the old version working with it, and remove old fields in a later release.

**Measure every stage.** I broke the time from push to production into stages: waiting for a machine, installing, compiling, packaging, copying and restarting. The slow parts were spread out. Some of the biggest delays were simply waiting.

**Remove the waiting.** The pipeline used to copy the source code, then start a build, then check on it at intervals. Now the build machine starts preparing as soon as code is pushed, while the source is still being copied. If a newer change arrives, the older build stops.

**Do less work.** Parts that haven't changed are reused. If only the website changed, the backend keeps running. If only documentation changed, nothing is released.

**Do the rest side by side.** Applications compile together, and packaging starts as soon as the first part is ready.

![Share of a typical release by stage: start 7%, install 17%, build 31%, package 14%, deploy 31%.](/work/release-platform/stage-breakdown.webp "Where the time goes in a typical release. Rounded medians from 50 releases in late November 2026.")

**Use a larger machine where it helped.** I moved builds and the production server to bigger machines. This cost more and accounts for part of the improvement. I kept the sizes that measurements supported and rejected a few ideas that didn't hold up, such as permanently warm build machines that were unreliable when they restarted.

I also built alerts and recovery around it: clear failure notices, database backups that can be restored to a point in time, and a restore test for one of our assistant servers, because an untested backup is only a hope.

## Results

- Median time from push to production fell from 5.8 to 1.6 minutes. That compares dozens of real releases before and after, over nine days in November 2026.
- It held over the following days, with medians of about 1.5 to 1.6 minutes.
- Automated releases and monitoring cover six services.

![Two bars race from push to live. The current pipeline finishes at 1.6 minutes and the earlier one at 5.8.](/work/release-platform/release-race.mp4 "The same journey before and after the work, at about two seconds per minute.")

These are medians. Some releases still take longer, especially when dependencies change or several land at once. My target was 60 seconds. A few releases got there, but a typical one doesn't, because compiling and safely replacing running copies takes time.

I don't attach a money figure to the speed itself. The value is that a fix reaches people sooner and a bad change is easier to undo.

## What I'd do next

- Shorten the slowest releases, where dependency changes restart everything.
- Practice a full recovery of the main platform on a regular schedule. The restore test so far covers one server.
- Track how often a release causes a problem beside how fast it arrives. Speed alone can hide a quality issue.

## Credit

I designed and led this work, and directed AI coding agents for much of the implementation and measurement. The earlier deployment setup was a team effort. It stands on AWS services and open-source tools including OpenTofu, Bun and Turborepo.
