# NIRS Assessment App

A SMART on FHIR app for clinicians who treat patients with non-invasive respiratory support (NIRS). The clinician signs in, chooses a patient and enters the respiratory values. The app then checks the values against guideline rules from our published NIRS ontology.

* App: https://fantacherjoy.github.io/NIRS-App-HL7/launch.html
* Repository: https://github.com/FantacherJOY/NIRS-App-HL7

This is a course project with synthetic patients. It is not for clinical use.

## Launch instructions

The app uses the SMART Health IT R4 sandbox with a provider standalone launch. There are no settings to enter.

1. Open https://fantacherjoy.github.io/NIRS-App-HL7/launch.html. It sends you to the sandbox.
2. Choose any practitioner and select **Login**.
3. Choose any patient.
4. Select **Approve**.
5. The **Assessment** page opens with the patient's name. This means the launch worked.

To try it, choose **Pneumonia** and enter SpO2 88, respiratory rate 30, FiO2 60 and oxygen flow rate 15. Then select **Build record**. The app recommends high flow nasal cannula (HFNC).

## About the app

The app is for ICU clinicians and respiratory therapists. NIRS guidance is spread over many papers, so it is hard to check at the bedside. I used 16 rules from the [NIRS ontology](https://github.com/vsubbian/NIRS-Ontology) so that a clinician can check a patient in one place.

The starter app shows patients their own health summary. I changed it for clinicians and added:

* A form that starts with the patient's latest respiratory values
* A recommended therapy type and the likely outcome
* A page that shows which rules apply and why
* A respiratory record that can be shared through a SMART Health Link

## FHIR data

Each request uses the ID of the patient chosen at sign-in. The requests are in `index.html`.

| Request | Use |
| --- | --- |
| `GET Patient/{id}` | Name, gender, birth date and age |
| `GET Observation?patient={id}&code=...` | Respiratory values, blood pressure and heart rate |
| `GET Condition?patient={id}` | Conditions named in the rules |
| `GET Procedure?patient={id}` | Earlier respiratory procedures |

Observation, Condition and Procedure point to the patient through `subject`. **Build record** makes new FHIR resources in the browser for the therapy, the indication and the values entered.

## SMART sign-in and settings

The app uses `fhirclient` 3.0.1.

| Component | In this app |
| --- | --- |
| Launch type | Provider standalone. The app starts at `launch.html` and the clinician chooses the patient during sign-in. |
| FHIR server (iss) | `https://launch.smarthealthit.org/v/r4/sim/.../fhir`. The library reads `/.well-known/smart-configuration` there to find the sign-in addresses. |
| Client ID | `my_web_app`. It is a public name for the app. It is not a secret or an access token. |
| Scopes | `launch/patient` lets the clinician choose a patient. `openid fhirUser` identifies the user, but the app does not show this yet. `patient/Patient.read`, `patient/Observation.read`, `patient/Condition.read` and `patient/Procedure.read` give read access. |
| Redirect URI | `index.html`. The browser returns here after sign-in. It must match the registered address. |

`FHIR.oauth2.authorize()` in `launch.html` sends the browser to the sandbox. After approval, the browser returns with a code. `FHIR.oauth2.ready()` in `index.html` exchanges the code for an access token, and each FHIR request uses this token. The library protects the exchange with PKCE.

The server may grant fewer scopes. For example, without Procedure access, only that section shows an error.

## Missing information

A missing value shows "Not recorded" and an empty list shows "None recorded". This means the sandbox returned nothing. It does not mean that the patient has no condition.

If a rule needs a value, the app names it and does not guess. Two rules can also disagree. The app then shows both and the clinician decides.

## Data, privacy and limitations

All data comes from the sandbox and is synthetic. There are no passwords, tokens or client secrets in this repository. The access token stays in the browser session and signing out clears it.

Current limitations:

* The record is not saved to the server and is lost on reload.
* The sandbox has little respiratory data, so many values must be typed.
* The rules are not validated for bedside use.
* The health link is stored on a public demo server.

The app is for clinicians and not for patients.
