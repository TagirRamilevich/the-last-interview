# The Last Interview

A short English and Russian browser horror game by [Kariernik](https://kariernik.ru). Survive a job interview, a five-second flashlight battery and a take-home assignment with an infinite print queue. Contains flashing lights and sudden scares.

## Play locally

Serve this folder using `python3 -m http.server 4177 --bind 127.0.0.1` and visit http://127.0.0.1:4177/. A WebGL browser is required. There are no API keys, dependencies to install or player accounts.

Drag the pay slider. Tap responses or press 1, 2 or 3. Hold Space or the light bar to drive the CTO back. Hit Space or the cancel button in the green zone to stop the printer. Press Escape to pause during decisions. Watch the photo closely. Four endings are possible.

## Implementation

- hall.js uses procedural room geometry, a custom lighting shader, an articulated recruiter and batched meshes for rigid parts.
- props.js builds six sets in the same hallway. A second camera captures an in-world portrait, an instanced paper storm spills from a printer, and an envelope opens to reveal the hiring decision.
- game.js runs the branching story, two timed technical questions from a set of 18, an interruptible print queue and stereo cues. The round ID determines question selection, answer order and the badge number. Choices and salary affect the encounter. Replay a fixed setup with ?round=180.
- result.js renders the evaluation card locally. A challenge link carries the round number and language only. The export and social preview use Kariernik's public route.

## Build notes

Built with Codex. Condensed reconstruction prompt, edited for sharing:

> Create an original satirical 3D survival horror game for Kariernik. The higher you drag the salary slider, the wider the recruiter smiles and the darker the office becomes. Let a pocket-sized Kariernik mascot warn you in private. A technical interviewer advances while you read, and a flashlight hides the question. At culture fit the office family photo already includes you. Make the unpaid assignment overflow the room with paper. Seven identical interviewers ask you to make a falling chart go up. Animate the offer envelope, hide an escape clue in the photograph and generate a personalized shareable report. Support touch and keyboard controls.

Ambience created with Sound. Three.js and BufferGeometryUtils are distributed under the included MIT license. Anton and Manrope are distributed under the included SIL Open Font License. The Kariernik mascot and branding belong to Kariernik.

## Languages

Switch between English and Russian with EN or RU during a round. The game remembers the selection locally. Links can select [English](https://kariernik.ru/interview?lang=en) or [русский](https://kariernik.ru/interview?lang=ru). A fresh visit without a language parameter uses the saved preference or the browser language, with English as the fallback.

## Game statistics

Only the hosted game on kariernik.ru sends gameplay events to its own domain for aggregate reporting in PostHog. Each page load gets a new random ID in memory. Events include the action, interface language, broad referral source and whether a challenge was opened. They exclude answers, salary, raw URLs and the challenge number. The counter respects Do Not Track and Global Privacy Control. Local copies and other hosts run without a reporting service.
