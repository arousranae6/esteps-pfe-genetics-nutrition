# Paste-ready application answers

## Rules
1. **Unplanned weight loss:** flag for dietitian review when weight loss is marked unplanned and is ≥5% over about 3–6 months. Hédi lost 8.1% (74 → 68 kg), so this fires.
2. **Reduced intake / eating difficulty:** flag when appetite is lower than before, chewing difficulty is present, or the patient reports ≤2 meals/day. Hédi has all three.
3. **Mobility decline after a fall:** flag when a fall plus reduced walking is reported, especially when insole data supports a sustained activity drop. On valid-wear days, Hédi's mean steps fell from 4,657/day before the 1 Oct fall to 2,268/day afterwards. This is descriptive only; the clinician decides what it means.

## DNA decision
I would not use the consumer DNA report to generate automatic diet or protein recommendations. I would store it as an external/unverified report with consent, keep identity separate from genomic/health data using a pseudonymous link, and show it to an authorised clinician for review. If genetics is used later, I would first define validated sources, evidence, versioning and specialist review. The app suggests; it does not prescribe.

## Spot the mistakes
I found four main mistakes. First, ACTN3 XX does not prove a need for 30% more protein, so 1.6 g/kg/day should not be set automatically from this consumer report. Second, name, date of birth and file number should not be co-located with genomic data for convenience; use data minimisation and pseudonymisation. Third, the app should not send a diet plan directly to Hédi—the dietitian must review and approve recommendations. Fourth, 74 → 68 kg is about 8.1% unplanned loss in six months, so it should be flagged for nutritional assessment rather than called normal ageing.

## Try it for real
I did not claim an external user test I did not perform. I used the allowed fallback and walked through the form as Hédi, 71. Three things would slow me down: (1) one free-text “protein foods per week” line mixes foods and counts, so I split it into numeric food fields; (2) “problems chewing?” does not explain the barrier, so I added a conditional detail field; (3) fall information is awkward to enter, so I separated number of falls and approximate date. Next I would test with 3–5 older adults/caregivers and observe completion time and misunderstood wording.

## Decision log
I built the smallest complete workflow first: structured digital intake, transparent flags, and one clinician view. I avoided overbuilding a backend or ML model because the exercise is only three hours and the key problem is safe decision support. I excluded short/non-wear insole days from the before/after activity comparison rather than treating them as zero. I used ≥8 h wear only as a transparent prototype completeness rule, not a clinical threshold. I intentionally left the consumer DNA report out of automatic rules because the evidence shown is limited/moderate and it should not drive a prescription. With more time I would add a secure backend with separated identity and clinical/genomic stores, consent, role-based access and audit logs; validate the rules with a dietitian; add tests; and run real usability sessions.

## Guess your own score
**18/20**

Reason: the prototype works, the clinical logic is conservative and explainable, privacy and data quality are addressed, and limitations are stated. I would not give myself 20/20 because this is a static prototype without production authentication/backend and the usability test is a self-walkthrough rather than an external participant.

## Did you use AI? For what?
**Yes — I used AI to help structure the prototype, review edge cases and improve wording; I checked the calculations, clinical assumptions and final decisions myself.**
