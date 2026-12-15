import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3112 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSurveySite = defineObject({
  apiName: "SurveySite",
  displayName: "Survey Site",
  pluralDisplayName: "Survey Sites",
  description: "A physical civil-engineering site where field-survey robots collect and record data.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    latitude: dbl(),
    longitude: dbl(),
    isActive: bool(),
    lastSurveyDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldSurveyRecord = defineObject({
  apiName: "FieldSurveyRecord",
  displayName: "Field Survey Record",
  pluralDisplayName: "Field Survey Records",
  description: "A single data record captured by the field-survey robot during site operations.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    measurementType: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    robotId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyLogEntry = defineObject({
  apiName: "SafetyLogEntry",
  displayName: "Safety Log Entry",
  pluralDisplayName: "Safety Log Entrys",
  description: "A safety-related observation or incident logged during field operations.",
  primaryKeyPropertyApiName: "logEntryId",
  titlePropertyApiName: "logEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logEntryId: str(),
    severityLevel: str(),
    description: str(),
    occurredAt: ts(),
    isResolved: bool(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionLedger = defineObject({
  apiName: "InspectionLedger",
  displayName: "Inspection Ledger",
  pluralDisplayName: "Inspection Ledgers",
  description: "An auditable ledger entry tracking structural inspections performed at a site.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    inspectionType: str(),
    resultStatus: str(),
    inspectedAt: ts(),
    notes: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval",
  pluralDisplayName: "Governor Approvals",
  description: "A human sign-off record for high-risk or safety-critical actions gated by the Civil Engineering Governor.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    actionCategory: str(),
    approvedBy: str(),
    approvedAt: ts(),
    isApproved: bool(),
    logEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveyRobot = defineObject({
  apiName: "SurveyRobot",
  displayName: "Survey Robot",
  pluralDisplayName: "Survey Robots",
  description: "An autonomous field-survey robot that performs data collection under governor-gated actor control.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    batteryLevel: int(),
    isOperational: bool(),
    lastCalibration: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSiteHasSurveyRecords = defineLink({
  apiName: "siteHasSurveyRecords",
  one: {
    object: objSurveySite,
    metadata: {
      apiName: "surveyRecords",
      displayName: "surveyRecords",
      pluralDisplayName: "surveyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSurveyRecord,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasSafetyEntries = defineLink({
  apiName: "siteHasSafetyEntries",
  one: {
    object: objSurveySite,
    metadata: {
      apiName: "safetyEntries",
      displayName: "safetyEntries",
      pluralDisplayName: "safetyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyLogEntry,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkSiteHasInspections = defineLink({
  apiName: "siteHasInspections",
  one: {
    object: objSurveySite,
    metadata: {
      apiName: "inspectionEntries",
      displayName: "inspectionEntries",
      pluralDisplayName: "inspectionEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLedger,
    metadata: {
      apiName: "parentSite",
      displayName: "parentSite",
      pluralDisplayName: "parentSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkRobotCapturedRecord = defineLink({
  apiName: "robotCapturedRecord",
  one: {
    object: objSurveyRobot,
    metadata: {
      apiName: "capturedRecords",
      displayName: "capturedRecords",
      pluralDisplayName: "capturedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSurveyRecord,
    metadata: {
      apiName: "capturingRobot",
      displayName: "capturingRobot",
      pluralDisplayName: "capturingRobot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkSafetyEntryRequiresApproval = defineLink({
  apiName: "safetyEntryRequiresApproval",
  one: {
    object: objSafetyLogEntry,
    metadata: {
      apiName: "requiredApprovals",
      displayName: "requiredApprovals",
      pluralDisplayName: "requiredApprovals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorApproval,
    metadata: {
      apiName: "relatedSafetyEntry",
      displayName: "relatedSafetyEntry",
      pluralDisplayName: "relatedSafetyEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "logEntryId",
});

export const actionRegisterSurveySite = defineCreateObjectAction({
  objectType: objSurveySite,
  apiName: "register-survey-site",
  displayName: "Register Survey Site",
  description: "Register a new civil-engineering site for field-survey operations.",
  status: "active",
  parameterConfiguration: {
    siteId: reqStr(),
    siteName: reqStr(),
    latitude: reqDbl(),
    longitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyObservation = defineCreateObjectAction({
  objectType: objSafetyLogEntry,
  apiName: "log-safety-observation",
  displayName: "Log Safety Observation",
  description: "Record a safety-related observation or incident at a survey site.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    severityLevel: reqStr(),
    description: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateStructuralConcern = defineCreateObjectAction({
  objectType: objSafetyLogEntry,
  apiName: "escalate-structural-concern",
  displayName: "Escalate Structural Concern",
  description: "Flag a safety entry as requiring human governor sign-off for structural concern.",
  status: "active",
  parameterConfiguration: {
    logEntryId: reqStr(),
    severityLevel: reqStr(),
    description: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveSiteAccess = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "approve-site-access",
  displayName: "Approve Site Access",
  description: "Record a human governor decision on site access approval.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    actionCategory: reqStr(),
    approvedBy: reqStr(),
    approvedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibrateSurveyRobot = defineCreateObjectAction({
  objectType: objSurveyRobot,
  apiName: "calibrate-survey-robot",
  displayName: "Calibrate Survey Robot",
  description: "Update the last calibration timestamp for a field-survey robot.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    batteryLevel: reqInt(),
    isOperational: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteInspectionLedger = defineCreateObjectAction({
  objectType: objInspectionLedger,
  apiName: "complete-inspection-ledger",
  displayName: "Complete Inspection Ledger Entry",
  description: "Finalize an inspection ledger entry with result status and notes.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    inspectionType: reqStr(),
    resultStatus: reqStr(),
    inspectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
