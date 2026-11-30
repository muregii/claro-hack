# Find the requirements for private iOS and Android testing

Type: research
Label: wayfinder:research
Status: resolved
Assignee: Mobile distribution research agent

## Question

Using current Apple and Google documentation, what accounts, review steps, tester access requirements, and timing constraints apply to privately distributing Claro’s first iOS and Android builds to the founders and one volunteer? Distinguish private testing prerequisites from public store requirements. Identify anything the team should start early to let web and mobile evaluation run together.

## Answer

External TestFlight and Google Play’s Internal testing track provide private testing routes for a volunteer outside the developer team. Apple reviews the first external beta. Google documents review for the first configured internal rollout, with an exception for incompletely configured internal test apps. Include enrollment, identity verification, review, and installation checks in the schedule.

Apple’s organization enrollment and healthcare submission guidance, and Google’s organization-account rules for health apps, matter for the agreed feature set. Google lists medication reminders in its Health apps declaration. Confirm the actual build’s classification and the team’s organization/account status before committing to a distribution schedule.

[Private mobile testing for Claro](/Users/student/.codex/wayfinder-worktrees/claro/mobile-distribution/docs/research/private-mobile-testing.md) records the current requirements, conditional requirements, alternative test routes, and primary sources. It is on `research/claro-mobile-distribution` at commit `750fc3a`.
