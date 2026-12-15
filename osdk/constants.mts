export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3333" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-333-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.placementopsisco3333" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3333" as const;
export const ONTOLOGY_DISPLAY_NAME = "Employment Placement Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent employment placement coordination practice managing candidate intake, employer records, match proposals, and governor-approved placement decisions under ISCO-08 co" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/placement-ops-isco-3333-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CandidateRecord": "entityId",
  "EmployerRecord": "entityId",
  "MatchProposal": "entityId",
  "PlacementDecision": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-candidate-record": {
    "objectType": "CandidateRecord",
    "primaryKey": "entityId"
  },
  "register-employer-record": {
    "objectType": "EmployerRecord",
    "primaryKey": "entityId"
  },
  "generate-match-proposal": {
    "objectType": "MatchProposal",
    "primaryKey": "entityId"
  },
  "governor-review-decision": {
    "objectType": "PlacementDecision",
    "primaryKey": "entityId"
  },
  "commit-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
