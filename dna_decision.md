# DNA report decision

## Decision
**Do not use the consumer DNA report to generate automatic diet or protein recommendations.**

For the prototype, I would:
- record that an external DNA report exists;
- store the document/reference only with appropriate consent;
- label it **external / unverified / not used for automated recommendations**;
- surface it to an authorised clinician for review;
- keep identity data separate from genomic/clinical data and use a pseudonymous link.

## Why
The report is a consumer wellness report, and its own evidence labels are limited to moderate. Direct-to-consumer genetic information is only one part of the clinical picture and may have limitations in analytical validity, variant coverage and interpretation. It is not enough to prescribe a diet by itself.

## What I would do next in a production project
1. Confirm the source laboratory/test, consent and intended use.
2. Define which genetic findings are allowed into clinical decision support.
3. Require qualified review (e.g. clinician/genetic specialist as appropriate).
4. Version the interpretation/evidence used for any rule.
5. Audit access and changes.
6. Never let a genomic rule directly prescribe to the patient without clinician approval.
