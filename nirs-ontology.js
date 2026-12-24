// Guideline rules from the NIRS ontology, https://github.com/vsubbian/NIRS-Ontology
// "when" lists the conditions. All of them must hold.
// The ontology has two kinds of rule, so there are two lists.

// These rules conclude recommendedTherapyType. They suggest which therapy to use.
var THERAPY_RULES = [
  { n: 2, when: [["indication", "AcuteRespiratoryDistress"], ["pf", ">=", 200], ["pf", "<=", 300], ["peep", ">=", 5]], recommendedTherapyType: "CPAP" },
  { n: 3, when: [["indication", "COPD"], ["fio2", ">=", 0.40]], recommendedTherapyType: "BiPAP" },
  { n: 6, when: [["indication", "CongestiveHeartFailure"], ["rr", ">", 25], ["spo2", "<", 90]], recommendedTherapyType: "NIRSModality" },
  { n: 7, when: [["indication", "NeuromuscularDisorders"]], recommendedTherapyType: "NIRSModality" },
  { n: 8, when: [["indication", "ObesityHypoventilationSyndrome"]], recommendedTherapyType: "CPAP" },
  { n: 9, when: [["indication", "ObesityHypoventilationSyndrome"], ["paco2", ">", 45], ["therapy", "CPAP"]], recommendedTherapyType: "BiPAP" },
  { n: 11, when: [["indication", "Pneumonia"], ["spo2", "<", 90], ["flow", ">", 10], ["rr", ">", 25]], recommendedTherapyType: "HFNC" }
];

// These rules conclude hasOutcome. They say what may happen to the patient.
// "wording" is the text the page shows when the guideline is softer than the class name.
// Rule 14 is set aside. It needs the time respiratory failure was detected.
var OUTCOME_RULES = [
  { n: 1, when: [["indication", "Sepsis"], ["pf", ">=", 241], ["therapy", "any"]], hasOutcome: "AvoidingIntubation" },
  { n: 4, when: [["indication", "COPD"], ["fio2", ">", 0.60]], hasOutcome: "WeaningFailure" },
  { n: 5, when: [["indication", "COVID19"], ["age", ">=", 75]], hasOutcome: "WeaningFailure" },
  { n: 12, when: [["therapy", "BiPAP"], ["epap", "<=", 4], ["duration", ">=", 35]], hasOutcome: "WeaningSuccessful" },
  { n: 13, when: [["therapy", "BiPAP"], ["duration", ">", 24]], hasOutcome: "IntubationRequired" },
  { n: 15, when: [["ipap", ">", 20], ["epap", ">", 10]], hasOutcome: "IntubationRequired" },
  { n: 16, when: [["fio2", "<=", 0.40], ["peep", "<=", 8]], hasOutcome: "WeaningSuccessful" },
  { n: 17, when: [["pf", "<", 100]], hasOutcome: "IntubationRequired" },
  { n: 18, when: [["sf", "<", 264]], hasOutcome: "IntubationRequired", wording: "Higher likelihood of intubation" }
];

var RULES = THERAPY_RULES.concat(OUTCOME_RULES);
