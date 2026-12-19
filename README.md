# Zero Family Clinic — PFE hiring exercise

A deliberately small, working prototype for digitising Hédi's nutrition intake and giving a clinician a transparent review view.

## Run it
1. Unzip the folder.
2. Double-click `index.html`.
3. Click **Load Hédi example** if needed.
4. Edit fields and click **Save assessment**.
5. The app switches to the clinician view and recalculates the flags.

No installation, server, npm or Python is required.

## Included
- `index.html`, `styles.css`, `app.js` — working form + clinician view
- `rules.md` — 3 plain-language review rules
- `spot_mistakes.md` — corrected answer
- `dna_decision.md` — DNA handling decision
- `usability_test.md` — honest fallback self-test as Hédi
- `decision_log.md` — half-page decision log
- `hedi_daily_steps.csv` — supplied activity data
- source images — supplied clinic form and DNA report
- `submission_text.md` — paste-ready answers for the application form

## Data summary used in the prototype
- Height: 172 cm
- Weight: 74 → 68 kg in 6 months
- Unplanned loss: 8.1%
- BMI: 23.0
- Valid-wear mean steps before fall: 4,657/day
- Valid-wear mean steps after fall: 2,268/day
- Recorded fall: 1 Oct 2026

## Important limitations
This is a hiring-exercise prototype, not a medical device. The rules are review prompts, not diagnoses or prescriptions. The prototype uses browser localStorage and does **not** implement production security. The ≥8 h insole-wear cutoff is a prototype completeness assumption and would need validation with the device/team.

## Evidence used for reasoning
- FDA, Direct-to-Consumer Tests: DTC results should not be the sole basis of medical decision-making and should be discussed with a qualified health professional.
- BAPEN MUST: unplanned 5–10% weight loss over 3–6 months is an early indicator of increased undernutrition risk.
- ESPEN geriatric nutrition guideline: protein intake should be individually adjusted to nutritional status, physical activity, disease status and tolerance.
