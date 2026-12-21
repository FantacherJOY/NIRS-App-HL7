# NIRS Record App

A clinician-facing SMART on FHIR app for non-invasive respiratory support (NIRS). The clinician signs in, chooses a patient and records the NIRS therapy with terms from a published NIRS ontology. The app then checks the ontology's guideline rules against the patient's data.

Deployed app: [https://fantacherjoy.github.io/NIRS-App-HL7/](https://fantacherjoy.github.io/NIRS-App-HL7/)

## Launch instructions

1. Open [https://fantacherjoy.github.io/NIRS-App-HL7/launch.html](https://fantacherjoy.github.io/NIRS-App-HL7/launch.html).
2. The page sends you to the SMART Health IT R4 sandbox. You do not need the SMART Launcher website.
3. The launch mode is provider standalone. Choose any practitioner on the sandbox sign-in screen and continue.
4. Choose a patient. Search for **MDCalc Test**. This patient has the most complete respiratory data.
5. Approve the requested access.
6. The sandbox returns you to the app.

There are no settings to enter. The client ID, scopes and redirect address are already in `launch.html`.

A successful launch shows the patient profile, the respiratory support record form and the guideline check.

To try the main feature, choose **Pneumonia** in Step 1. Enter an SpO2 of 88, a respiratory rate of 30, an FiO2 of 60 and an oxygen flow rate of 15. The page recommends high flow nasal cannula through Rule 11. Then choose a therapy type and a start time in Step 2 and select **Build record**.

## Files

| File | Purpose |
| --- | --- |
| `launch.html` | Starts the SMART sign-in. Calls `FHIR.oauth2.authorize()`. |
| `index.html` | The app. Completes sign-in with `FHIR.oauth2.ready()`, reads FHIR data and shows the NIRS views. |
| `nirs-ontology.js` | The guideline rules from the ontology, in two lists: therapy type rules and outcome rules. Data only. |
| `health.html` | A static page that confirms hosting works. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |
