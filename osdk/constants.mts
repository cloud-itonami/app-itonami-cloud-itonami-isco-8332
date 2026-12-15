export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8332" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-833-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freightdrivingoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8332" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Freight Driving Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8332 heavy-truck driver operations where an ADAS co-pilot performs physical driving under a governor-gated actor, with the operator retaining duty-hour and delivery records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freight-driving-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FreightDriver": "entityId",
  "FreightRun": "entityId",
  "DrivingAssistRecord": "entityId",
  "GovernorPolicy": "entityId",
  "DeliveryReceipt": "entityId",
  "DutyHourLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-freight-run": {
    "objectType": "FreightRun",
    "primaryKey": "entityId"
  },
  "record-driving-assist": {
    "objectType": "DrivingAssistRecord",
    "primaryKey": "entityId"
  },
  "approve-governor-override": {
    "objectType": "GovernorPolicy",
    "primaryKey": "entityId"
  },
  "issue-delivery-receipt": {
    "objectType": "DeliveryReceipt",
    "primaryKey": "entityId"
  },
  "reset-duty-hour-ledger": {
    "objectType": "DutyHourLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
