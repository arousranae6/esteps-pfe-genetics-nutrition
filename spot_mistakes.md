# Spot the mistakes

I found **4 main mistakes**.

1. **ACTN3 XX does not justify “30% more protein” or an automatic 1.6 g/kg/day target.**  
   The supplied GeneStep report itself labels the ACTN3 evidence as limited. A consumer wellness result should not be converted directly into a prescription.  
   **Fix:** show the external DNA result as “unverified / for clinician review” and do not use it in the recommendation engine. Any protein target should be decided from the person's nutritional status, health conditions, activity, tolerance and clinician/dietitian assessment.

2. **Name, birth date and file number should not be stored in the same table as genomic data just for convenience.**  
   Genomic data is highly sensitive and should be protected with data minimisation and pseudonymisation.  
   **Fix:** keep identifying information in a separate identity store and link it to clinical/genomic data with a pseudonymous patient key. An authorised clinician can still see a joined view without co-locating the underlying data.

3. **The app should not send a new diet plan directly to Hédi without professional review.**  
   The exercise explicitly says: “The app suggests; the dietitian decides.”  
   **Fix:** the system creates flags/recommendations for the dietitian, records the review decision, and only a clinician-approved plan is communicated to the patient.

4. **The 6 kg unplanned weight loss is not something to dismiss as “normal at his age.”**  
   74 → 68 kg is about **8.1% unplanned weight loss** in six months. That is enough to trigger nutritional review in this prototype and falls in the 5–10% range used by MUST as an early indicator of increased undernutrition risk.  
   **Fix:** flag the weight loss for dietitian assessment instead of normalising it.

## Corrected version

Hédi's consumer DNA report should not automatically change his diet. The ACTN3 XX result is recorded as an external, unverified wellness result and requires qualified review before it could influence care. His identifying data should be kept separate from genomic/health data and linked by a pseudonymous identifier. The app should flag concerns and present suggestions to the dietitian, not send a diet plan directly to Hédi. His weight changed from 74 kg to 68 kg in six months (about 8.1% unplanned loss), so the system should flag him for nutritional assessment.
