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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8332 under ADR-2608130100 and ADR-0093.",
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

export const objFreightDriver = defineObject({
  apiName: "FreightDriver",
  displayName: "Freight Driver",
  pluralDisplayName: "Freight Drivers",
  description: "An independent owner-operator heavy-truck driver holding ISCO-08 8332 occupation credentials.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    driverLicenseNumber: str(),
    iscoOccupationCode: str(),
    dutyHourBalance: dbl(),
    isCertified: bool(),
    lastCertificationDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFreightRun = defineObject({
  apiName: "FreightRun",
  displayName: "Freight Run",
  pluralDisplayName: "Freight Runs",
  description: "A single freight delivery run from origin to destination, tracked end-to-end.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originFacility: str(),
    destinationFacility: str(),
    cargoWeightKg: dbl(),
    estimatedDurationMinutes: int(),
    runStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDrivingAssistRecord = defineObject({
  apiName: "DrivingAssistRecord",
  displayName: "Driving Assist Record",
  pluralDisplayName: "Driving Assist Records",
  description: "A telemetry record produced by the ADAS co-pilot assist system during a freight run.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    laneDeviationMeters: dbl(),
    collisionAvoidanceCount: int(),
    dockCouplingAssistUsed: bool(),
    governorGateLevel: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorPolicy = defineObject({
  apiName: "GovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy rule within the Freight Driver Governor that gates ADAS actions by risk level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    riskThreshold: dbl(),
    requiresHumanApproval: bool(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryReceipt = defineObject({
  apiName: "DeliveryReceipt",
  displayName: "Delivery Receipt",
  pluralDisplayName: "Delivery Receipts",
  description: "An immutable audit-ledger record confirming completion of a freight run delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signatureHash: str(),
    cargoIntegrityScore: dbl(),
    proofOfDeliveryType: str(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDutyHourLedger = defineObject({
  apiName: "DutyHourLedger",
  displayName: "Duty Hour Ledger",
  pluralDisplayName: "Duty Hour Ledgers",
  description: "An operator-owned ledger tracking cumulative duty hours and rest periods per regulatory requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    totalDriveHours: dbl(),
    totalRestHours: dbl(),
    isCompliant: bool(),
    lastResetAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDriverOperatesRun = defineLink({
  apiName: "driverOperatesRun",
  one: {
    object: objFreightDriver,
    metadata: {
      apiName: "operatedRuns",
      displayName: "operatedRuns",
      pluralDisplayName: "operatedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFreightRun,
    metadata: {
      apiName: "operatingDriver",
      displayName: "operatingDriver",
      pluralDisplayName: "operatingDriver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunGeneratesAssistRecord = defineLink({
  apiName: "runGeneratesAssistRecord",
  one: {
    object: objFreightRun,
    metadata: {
      apiName: "assistRecords",
      displayName: "assistRecords",
      pluralDisplayName: "assistRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrivingAssistRecord,
    metadata: {
      apiName: "generatingRun",
      displayName: "generatingRun",
      pluralDisplayName: "generatingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRunProducesReceipt = defineLink({
  apiName: "runProducesReceipt",
  one: {
    object: objFreightRun,
    metadata: {
      apiName: "deliveryReceipts",
      displayName: "deliveryReceipts",
      pluralDisplayName: "deliveryReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryReceipt,
    metadata: {
      apiName: "producingRun",
      displayName: "producingRun",
      pluralDisplayName: "producingRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDriverMaintainsLedger = defineLink({
  apiName: "driverMaintainsLedger",
  one: {
    object: objFreightDriver,
    metadata: {
      apiName: "dutyHourLedgers",
      displayName: "dutyHourLedgers",
      pluralDisplayName: "dutyHourLedgers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDutyHourLedger,
    metadata: {
      apiName: "maintainingDriver",
      displayName: "maintainingDriver",
      pluralDisplayName: "maintainingDriver",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGatesAssistRecord = defineLink({
  apiName: "policyGatesAssistRecord",
  one: {
    object: objGovernorPolicy,
    metadata: {
      apiName: "gatedAssistRecords",
      displayName: "gatedAssistRecords",
      pluralDisplayName: "gatedAssistRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDrivingAssistRecord,
    metadata: {
      apiName: "gatingPolicy",
      displayName: "gatingPolicy",
      pluralDisplayName: "gatingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateFreightRun = defineCreateObjectAction({
  objectType: objFreightRun,
  apiName: "initiate-freight-run",
  displayName: "Initiate Freight Run",
  description: "Creates a new freight run record and assigns the operating driver, setting status to planned.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originFacility: reqStr(),
    destinationFacility: reqStr(),
    cargoWeightKg: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDrivingAssist = defineCreateObjectAction({
  objectType: objDrivingAssistRecord,
  apiName: "record-driving-assist",
  displayName: "Record Driving Assist",
  description: "Appends a new ADAS telemetry record to the active freight run, capturing lane deviation and intervention data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    laneDeviationMeters: reqDbl(),
    collisionAvoidanceCount: reqInt(),
    dockCouplingAssistUsed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorOverride = defineCreateObjectAction({
  objectType: objGovernorPolicy,
  apiName: "approve-governor-override",
  displayName: "Approve Governor Override",
  description: "Grants human operator approval for a safety-critical or high-risk ADAS action gated by the governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    riskThreshold: reqDbl(),
    requiresHumanApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueDeliveryReceipt = defineCreateObjectAction({
  objectType: objDeliveryReceipt,
  apiName: "issue-delivery-receipt",
  displayName: "Issue Delivery Receipt",
  description: "Generates an immutable audit-ledger receipt upon completion of a freight run delivery.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signatureHash: reqStr(),
    cargoIntegrityScore: reqDbl(),
    proofOfDeliveryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResetDutyHourLedger = defineCreateObjectAction({
  objectType: objDutyHourLedger,
  apiName: "reset-duty-hour-ledger",
  displayName: "Reset Duty Hour Ledger",
  description: "Resets the cumulative duty hour counters for a new regulatory period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    totalDriveHours: reqDbl(),
    totalRestHours: reqDbl(),
    isCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
