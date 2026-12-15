export const REPO_FULL_NAME = "cloud-itonami/app-itonami-junbi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-junbi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.junbireservetreasury" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJunbi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Junbi Reserve Treasury Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for etzhayyim's fiat-backed reserve treasury and HAKARI basket-unit-of-account system, covering reserve assets, CBDC attestation, governance tiers, and accounting ledgers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/junbi-reserve-treasury-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReserveAsset": "entityId",
  "HakariBasketUnit": "entityId",
  "CbdCattestation": "entityId",
  "GovernanceCouncil": "entityId",
  "LedgerEntry": "entityId",
  "ChainObservation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-reserve-asset": {
    "objectType": "ReserveAsset",
    "primaryKey": "entityId"
  },
  "intake-cbdc-attestation": {
    "objectType": "CbdCattestation",
    "primaryKey": "entityId"
  },
  "approve-cbdc-activation": {
    "objectType": "GovernanceCouncil",
    "primaryKey": "entityId"
  },
  "post-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "recalculate-basket-weight": {
    "objectType": "HakariBasketUnit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
