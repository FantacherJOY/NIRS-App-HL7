# NIRS Assessment App

A clinician-facing SMART on FHIR app for non-invasive respiratory support (NIRS). The clinician signs in, chooses a patient, and records the NIRS therapy with terms from a published NIRS ontology. The app then checks the ontology's guideline rules against the patient's data.

Deployed app: [https://fantacherjoy.github.io/NIRS-App-HL7/](https://fantacherjoy.github.io/NIRS-App-HL7/)

## Launch instructions

| Item | Value |
| --- | --- |
| First URL to open | https://fantacherjoy.github.io/NIRS-App-HL7/launch.html |
| Sandbox | SMART Health IT R4 sandbox |
| Launch mode | Provider standalone launch |
| Settings to enter | None |

1. Open the first URL. It sends you to the sandbox.
2. Choose any practitioner and select **Login**.
3. Choose the patient **MDCalc Test**.
4. Select **Approve**.
5. The app opens on the **Assessment** page with the patient's name and values. This means the launch worked.

**Try it.** Choose **Pneumonia**. Enter SpO2 88, respiratory rate 30, FiO2 60 and oxygen flow rate 15. The app recommends high flow nasal cannula (HFNC). Select **Build record**, then open **Patient Data** and **Share**.

## App Details

**User.** ICU clinicians and respiratory therapists.

**What it does.**

1. Fills the form with the patient's latest sandbox values.
2. Recommends a therapy type and shows the expected outcome, using 17 rules from the [NIRS ontology](https://github.com/vsubbian/NIRS-Ontology).
3. Builds a FHIR record and shares it through a SMART Health Link.

## FHIR data retrieval and use

The app reads from the SMART Health IT R4 sandbox. Each request uses the ID of the chosen patient.

| Request | Use |
| --- | --- |
| `GET Patient/{id}` | Name, gender, birth date and age |
| `GET Observation?patient={id}&code=...` | Respiratory values, blood pressure and heart rate |
| `GET Condition?patient={id}` | Conditions named in the rules |
| `GET Procedure?patient={id}` | Respiratory procedures |

Each resource points to the patient through `subject`. **Build record** creates a Procedure for the therapy, a Condition for the indication and an Observation for each entered value. The codes come from SNOMED CT and LOINC. A term without a standard code is sent as text.

## Requirement 3: SMART workflow and settings

The app uses `fhirclient` 3.0.1.

| Component | In this app |
| --- | --- |
| Launch type | Provider standalone. The app starts at `launch.html`, and the clinician chooses the patient during sign-in. |
| FHIR server (iss) | `https://launch.smarthealthit.org/v/r4/sim/.../fhir`. The library finds the sign-in addresses at `/.well-known/smart-configuration`. |
| Client ID | `my_web_app`. It names the app and is public. It is not a secret or an access token. |
| Redirect URI | `index.html`. The browser returns here with the code. It must match the address registered for the app. |
| `authorize()` | Runs in `launch.html`. It sends the browser to the sandbox to sign in. |
| `ready()` | Runs in `index.html`. It exchanges the code for an access token. Each FHIR request then uses this token. |

The library also uses PKCE, which prevents a stolen code from being used by another app.

| Scope | Why it is needed |
| --- | --- |
| `launch/patient` | Lets the clinician choose a patient |
| `openid fhirUser` | Identifies the signed-in user. The app does not display it yet |
| `patient/Patient.read` | Reads the patient's details |
| `patient/Observation.read` | Reads the measurements |
| `patient/Condition.read` | Reads the conditions |
| `patient/Procedure.read` | Reads the procedures |

The server may grant fewer scopes than requested. That section then shows an error, and the rest of the page still works.
