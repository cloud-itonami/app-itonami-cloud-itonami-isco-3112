export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-311-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.civengsurveyisco3112" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Civil Engineering Survey Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for field-survey robot operations, site inspection, and structural safety management under ISCO-08 3112 (Civil Engineering Technicians)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/civeng-survey-isco-3112-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveySite": "siteId",
  "FieldSurveyRecord": "recordId",
  "SafetyLogEntry": "logEntryId",
  "InspectionLedger": "ledgerEntryId",
  "GovernorApproval": "approvalId",
  "SurveyRobot": "robotId"
} as const;
export const ACTION_BINDINGS = {
  "register-survey-site": {
    "objectType": "SurveySite",
    "primaryKey": "siteId"
  },
  "log-safety-observation": {
    "objectType": "SafetyLogEntry",
    "primaryKey": "logEntryId"
  },
  "escalate-structural-concern": {
    "objectType": "SafetyLogEntry",
    "primaryKey": "logEntryId"
  },
  "approve-site-access": {
    "objectType": "GovernorApproval",
    "primaryKey": "approvalId"
  },
  "calibrate-survey-robot": {
    "objectType": "SurveyRobot",
    "primaryKey": "robotId"
  },
  "complete-inspection-ledger": {
    "objectType": "InspectionLedger",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
