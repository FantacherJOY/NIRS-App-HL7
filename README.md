# Non-invasive respiratory support (NIRS) Assessment App
NIRS is becoming an effective strategy for managing patients with acute respiratory failure in the ICU. It includes modalities such as high-flow nasal cannula (HFNC), CPAP, and BiPAP. The right choice depends on the patient's condition and respiratory values, while an unsuitable choice can delay intubation and lead to a worse outcome. However, standard guidelines and definitions for these choices are reported across many sources, making them difficult to apply at the bedside.

The NIRS Assessment App is a SMART on FHIR app that brings this guidance and the patient's data together so that clinicians can assess patients quickly. The clinician signs in, chooses a patient, and enters the respiratory values. The app then checks these values against guideline rules from our published [NIRS ontology](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0348199). When a rule applies, the app shows the recommended therapy or the likely outcome and explains why.

* App: https://fantacherjoy.github.io/NIRS-App-HL7/launch.html
* Repository: https://github.com/FantacherJOY/NIRS-App-HL7

## Launch instructions

The app uses the SMART Health IT R4 sandbox with a provider standalone launch. There are no settings to enter.

1. Open https://fantacherjoy.github.io/NIRS-App-HL7/launch.html. It sends you to the sandbox.
2. Choose any practitioner and select **Login**.
3. Choose any patient.
4. Select **Approve**.
5. The **Assessment** page opens with the patient's name. This means the launch worked.

To try it, choose **Pneumonia** from the Indication dropdown list and enter SpO2 88, respiratory rate 30, and oxygen flow rate 12. Then select **Build record**. The app recommends **High flow nasal cannula (HFNC)**.

## Requirement 1: Working app and clear purpose

The app is for ICU clinicians and respiratory therapists. I used 16 rules from the [NIRS ontology](https://github.com/vsubbian/NIRS-Ontology) so that a clinician can check a patient in one place.

The starter app shows patients their own health summary. I changed it for clinicians and added:

* A form that starts with the patient's latest respiratory values
* A recommended therapy type and the likely outcome
* A page that shows which rules apply and why
* A respiratory record that can be shared through a SMART Health Link

## Requirement 2: FHIR data retrieval and use

Each request uses the ID of the patient chosen at sign-in. The requests are in `index.html`.

| Request | Use |
| --- | --- |
| `GET Patient/{id}` | Name, gender, birth date and age |
| `GET Observation?patient={id}&code=...` | Respiratory values |
| `GET Condition?patient={id}` | Conditions named in the rules |
| `GET Procedure?patient={id}` | Earlier respiratory procedures |

Observation, Condition and Procedure point to the patient through `subject`. **Build record** makes new FHIR resources in the browser for the therapy, the indication and the values entered.

## Requirement 3: SMART workflow and settings

The app uses `fhirclient` 3.0.1.

| Component | In this app |
| --- | --- |
| Launch type | Provider standalone. The app starts at `launch.html` and the clinician chooses the patient during sign-in. |
| FHIR server (iss) | `https://launch.smarthealthit.org/v/r4/sim/.../fhir`. The library reads `/.well-known/smart-configuration` there to find the sign-in addresses. |
| Client ID | `my_web_app`. It is a public name for the app. It is not a secret or an access token. |
| Scopes | `launch/patient` lets the clinician choose a patient. `openid fhirUser` identifies the user, but the app does not show this yet. `patient/Patient.read`, `patient/Observation.read`, `patient/Condition.read` and `patient/Procedure.read` give read access. The server may grant fewer scopes. |
| Redirect URI | `index.html`. The browser returns here after sign-in. It must match the registered address. |

`FHIR.oauth2.authorize()` in `launch.html` sends the browser to the sandbox. After approval, the browser returns with a code. `FHIR.oauth2.ready()` in `index.html` exchanges the code for an access token, and each FHIR request uses this token. The library protects the exchange with PKCE.

## Requirement 4: Accurate and understandable information

A missing value shows "Not recorded" and an empty list shows "None recorded". This means the sandbox returned nothing. It does not mean that the patient has no condition. If a search for observations, conditions or procedures fails, that section shows an error and the rest of the page still works.

If a rule needs a value, the app names it and does not guess. If two rules disagree, the app shows both, and the clinician decides which rule to follow.

## Requirement 5: Responsible development

All data comes from the sandbox and is synthetic. The app only reads this data and does not change it. There are no passwords, tokens or client secrets in this repository. The access token stays in the browser session and signing out clears it.

Current limitations:

* There are only 16 rules included here. So, it does not encompass all the NIRS assessment rules.
* The rules are not validated for bedside use yet.

## Requirement 6: Not applicable

This is a clinician-facing app.
