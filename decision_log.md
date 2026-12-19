# Decision log

I started with the **smallest complete clinical workflow** rather than a large technical stack: digitise the paper form, calculate a few transparent review flags, and give the clinician one screen that explains why each flag fired. That directly covers the requested tasks and reduces the risk of spending the three-hour exercise on infrastructure instead of something usable.

I structured the paper fields instead of reproducing them as one-to-one free text. In particular, protein foods are separate numeric fields, chewing problems have a conditional detail field, and falls have a count and approximate date. I added browser-side validation and local saving so the prototype genuinely works without a backend.

For the insole data, I did not treat missing/non-wear days as zero activity. I excluded days with less than 8 hours of wear from the before/after descriptive comparison. The ≥8 h cutoff is a pragmatic prototype data-quality assumption, not a validated clinical threshold, and I would validate it with the device/team before production use. On those valid-wear days, mean steps changed from **4,657/day before the recorded 1 Oct fall** to **2,268/day afterwards**, and gait speed changed from **1.03 to 0.76 m/s**. I use this only as supporting context for a review flag, not as a diagnosis.

I deliberately did **not** build a machine-learning model, automatic diet prescription, genomic interpretation engine, authentication system or production database. None is necessary to demonstrate the requested decision support, and an automatic DNA-derived nutrition rule would be unsafe and poorly supported by the supplied report. The consumer DNA report is therefore marked external/unverified and excluded from automatic recommendations.

If I had more time, I would add a real backend with separate identity and clinical/genomic stores, role-based access, audit logs and consent/retention controls; validate the nutrition rules with a dietitian; add unit tests; and run usability testing with several older adults/caregivers. I would also replace my simple heuristics with a formally selected/validated nutrition screening workflow where appropriate.
