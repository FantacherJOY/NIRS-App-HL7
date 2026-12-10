// Guideline rules from the NIRS ontology (non-invasive respiratory support).
// Source: NIRS-Ontology.owl, https://github.com/vsubbian/NIRS-Ontology
// This file holds the rules only. The codes are in index.html.

// ---- Guideline rules ----
// The SWRL rules from NIRS-Ontology.owl, written as data. Each rule has:
//   n     the rule number in the ontology file
//   when  the conditions, all of which must hold
//   then  what the ontology infers
// Condition kinds:
//   ["indication", class]         hasIndication
//   ["therapy", class or "any"]   hasTherapyType
//   [fact, operator, number]      a data property compared to a threshold
// Rule 10 is left out. Its conditions can never hold together.
var RULES = [
  { n: 1, when: [["indication", "Sepsis"], ["pf", ">=", 241], ["therapy", "any"]], then: "Outcome: avoiding intubation" },
  { n: 2, when: [["indication", "AcuteRespiratoryDistress"], ["pf", ">=", 200], ["pf", "<=", 300], ["peep", ">=", 5]], then: "Recommended therapy: CPAP" },
  { n: 3, when: [["indication", "COPD"], ["fio2", ">=", 0.40]], then: "Recommended therapy: BiPAP" },
  { n: 4, when: [["indication", "COPD"], ["fio2", ">", 0.60]], then: "Outcome: weaning failure" },
  { n: 5, when: [["indication", "COVID19"], ["age", ">=", 75]], then: "Outcome: weaning failure" },
  { n: 6, when: [["indication", "CongestiveHeartFailure"], ["rr", ">", 25], ["spo2", "<", 90]], then: "Recommended therapy: non-invasive respiratory support" },
  { n: 7, when: [["indication", "NeuromuscularDisorders"]], then: "Recommended therapy: non-invasive respiratory support" },
  { n: 8, when: [["indication", "ObesityHypoventilationSyndrome"]], then: "Recommended therapy: CPAP" },
  { n: 9, when: [["indication", "ObesityHypoventilationSyndrome"], ["paco2", ">", 45], ["therapy", "CPAP"]], then: "Recommended therapy: BiPAP" },
  { n: 11, when: [["indication", "Pneumonia"], ["spo2", "<", 90], ["flow", ">", 10], ["rr", ">", 25]], then: "Recommended therapy: HFNC" },
  { n: 12, when: [["therapy", "BiPAP"], ["epap", "<=", 4], ["duration", ">=", 35]], then: "Outcome: weaning successful" },
  { n: 13, when: [["therapy", "BiPAP"], ["duration", ">", 24]], then: "Outcome: intubation required" },
  { n: 14, when: [["pf", "<=", 200], ["therapy", "HFNC"], ["timing", "<=", 3]], then: "Outcome: avoiding intubation" },
  { n: 15, when: [["ipap", ">", 20], ["epap", ">", 10]], then: "Outcome: intubation required" },
  { n: 16, when: [["fio2", "<=", 0.40], ["peep", "<=", 8]], then: "Outcome: weaning successful" },
  { n: 17, when: [["pf", "<", 100]], then: "Outcome: intubation required" },
  { n: 18, when: [["sf", "<", 264]], then: "Outcome: intubation required" }
];

