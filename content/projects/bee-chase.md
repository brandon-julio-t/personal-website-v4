---
title: "Bee-chase: a treasure hunt for new students"
period: "2021 - 2023"
role: "Full-Stack Engineer, Research & Development at BINUS University"
stack: ["TypeScript", "React", "Next.js", "Laravel", "Leaflet"]
summary: "A treasure hunt platform that helped new students explore campus in teams, with QR codes, location check-ins, quizzes and photo challenges."
results:
  - "Built to carry up to 100 people playing at the same time"
cover: /work/bee-chase/cover.webp
coverAlt: "Bee-chase's mission list beside a map with the check-in area around a monument."
---

## The problem

BINUS University wanted student orientation back on campus after COVID-19, with new students exploring it in teams.

## What I built

Bee-chase turns orientation into a team game. Organisers set up a hunt and its missions, and teams earn points by completing them.

![Bee-chase's mission list. The first mission is a QR scan worth 100 points and the second is a location check-in worth 200 points.](/work/bee-chase/01-missions.webp#demo "Missions in order, each with its points.")

There are several kinds of mission:

- **Scan a QR code** at a place, to prove the team found it.
- **Check in by location**, inside an area the organiser draws on a map.
- **Answer a question**, as text or multiple choice.
- **Take a photo or video** as a team.

![The form for a location mission, with a map and a circle that marks the check-in area.](/work/bee-chase/02-location.webp#demo "The organiser picks the spot and how close a team must be. Map © OpenStreetMap contributors.")

## Details that mattered

**Codes that keep changing.** The QR code for a mission refreshes on the organiser's screen every few seconds, so checking in means being there.

![A mission's QR code on the organiser's screen, with its text code and a countdown to the next refresh.](/work/bee-chase/04-qr-code.webp#demo "The code refreshes on a countdown.")

**Ready for everyone at once.** Orientation puts a crowd on the platform in the same minute. I designed the system and its code to carry up to 100 people playing together.

**A score everyone can follow.** Points go to a leaderboard for each hunt and one across all hunts.

![Bee-chase's leaderboard, with six teams ranked by points.](/work/bee-chase/03-leaderboard.webp#demo "Teams ranked by points.")

## Where to see it

The code for the organisers' side is [public on GitHub](https://github.com/brandon-julio-t/bee-chase-admin).
