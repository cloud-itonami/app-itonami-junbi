export const REPO_FULL_NAME = "cloud-itonami/app-itonami-junbi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-junbi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.junbireservetreasury" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJunbi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Junbi Reserve Treasury Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for etzhayyim's fiat-backed reserve treasury and HAKARI basket-unit-of-account system, covering reserve assets, CBDC attestations, ledger entries, governance decisions, and on-chain observati" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "junbiReserveTreasuryToRepositoryAnchor",
    "fromObject": "ReserveAsset",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "junbiReserveTreasuryToCanonicalParent",
    "fromObject": "ReserveAsset",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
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
  "LedgerEntry": "entityId",
  "CbdcAttestation": "entityId",
  "ChainObservation": "entityId",
  "GovernanceCouncil": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-reserve-asset": {
    "objectType": "ReserveAsset",
    "primaryKey": "entityId"
  },
  "recalculate-basket-weight": {
    "objectType": "HakariBasketUnit",
    "primaryKey": "entityId"
  },
  "post-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "intake-cbdc-attestation": {
    "objectType": "CbdcAttestation",
    "primaryKey": "entityId"
  },
  "approve-cbdc-activation": {
    "objectType": "CbdcAttestation",
    "primaryKey": "entityId"
  },
  "capture-chain-observation": {
    "objectType": "ChainObservation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
