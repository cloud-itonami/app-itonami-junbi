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
  description: "Common governed interface for cloud-itonami/app-itonami-junbi under ADR-2608130100 and ADR-0093.",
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

export const objReserveAsset = defineObject({
  apiName: "ReserveAsset",
  displayName: "Reserve Asset",
  pluralDisplayName: "Reserve Assets",
  description: "A fiat-backed currency held in the etzhayyim reserve treasury, either on-chain (Tier 1) or CBDC (Tier 2).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetCode: str(),
    issuerOrganization: str(),
    custodyTier: int(),
    custodyMode: str(),
    basketWeight: dbl(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHakariBasketUnit = defineObject({
  apiName: "HakariBasketUnit",
  displayName: "HAKARI Basket Unit",
  pluralDisplayName: "HAKARI Basket Units",
  description: "An SDR-style basket unit of account over the reserve; never minted as a token per Charter Rider §2(b).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    basketId: str(),
    totalWeight: dbl(),
    referenceDate: ts(),
    isTokenized: bool(),
    valuationMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCbdCattestation = defineObject({
  apiName: "CbdCattestation",
  displayName: "CBDC Attestation",
  pluralDisplayName: "CBDC Attestations",
  description: "An attestation record observed by the oracle for a CBDC reserve asset, used for intake and governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    cbdcCurrency: str(),
    jurisdictionCode: str(),
    observedAt: ts(),
    isVerified: bool(),
    operatorWalletRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceCouncil = defineObject({
  apiName: "GovernanceCouncil",
  displayName: "Governance Council",
  pluralDisplayName: "Governance Councils",
  description: "A governance body with tiered authority levels that approves treasury actions including CBDC activation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    councilId: str(),
    authorityLevel: int(),
    memberCount: int(),
    quorumThreshold: int(),
    lastConvenedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "A double-entry accounting record maintained by the toritate sibling actor for reserve movements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    debitAccount: str(),
    creditAccount: str(),
    amount: dbl(),
    currencyCode: str(),
    postedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainObservation = defineObject({
  apiName: "ChainObservation",
  displayName: "Chain Observation",
  pluralDisplayName: "Chain Observations",
  description: "A read-only observation of Base L2 chain state captured through kotoba's injected ITransport.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    chainId: str(),
    blockNumber: int(),
    observedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReserveAssetInBasket = defineLink({
  apiName: "reserveAssetInBasket",
  one: {
    object: objReserveAsset,
    metadata: {
      apiName: "basketUnits",
      displayName: "basketUnits",
      pluralDisplayName: "basketUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHakariBasketUnit,
    metadata: {
      apiName: "constituentAssets",
      displayName: "constituentAssets",
      pluralDisplayName: "constituentAssets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCbdcAttestationForAsset = defineLink({
  apiName: "cbdcAttestationForAsset",
  one: {
    object: objCbdCattestation,
    metadata: {
      apiName: "reserveAssets",
      displayName: "reserveAssets",
      pluralDisplayName: "reserveAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCouncilOverseesAttestation = defineLink({
  apiName: "councilOverseesAttestation",
  one: {
    object: objGovernanceCouncil,
    metadata: {
      apiName: "attestations",
      displayName: "attestations",
      pluralDisplayName: "attestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCbdCattestation,
    metadata: {
      apiName: "overseeingCouncil",
      displayName: "overseeingCouncil",
      pluralDisplayName: "overseeingCouncil",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForAsset = defineLink({
  apiName: "ledgerEntryForAsset",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "reserveAssets",
      displayName: "reserveAssets",
      pluralDisplayName: "reserveAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainObservationOfAsset = defineLink({
  apiName: "chainObservationOfAsset",
  one: {
    object: objChainObservation,
    metadata: {
      apiName: "reserveAssets",
      displayName: "reserveAssets",
      pluralDisplayName: "reserveAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "observations",
      displayName: "observations",
      pluralDisplayName: "observations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterReserveAsset = defineCreateObjectAction({
  objectType: objReserveAsset,
  apiName: "register-reserve-asset",
  displayName: "Register Reserve Asset",
  description: "Register a new fiat-backed currency into the reserve treasury with custody tier and basket weight assignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetCode: reqStr(),
    issuerOrganization: reqStr(),
    custodyTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntakeCbdcAttestation = defineCreateObjectAction({
  objectType: objCbdCattestation,
  apiName: "intake-cbdc-attestation",
  displayName: "Intake CBDC Attestation",
  description: "Record an oracle-observed CBDC attestation for a Tier 2 reserve asset, triggering governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    cbdcCurrency: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCbdcActivation = defineCreateObjectAction({
  objectType: objGovernanceCouncil,
  apiName: "approve-cbdc-activation",
  displayName: "Approve CBDC Activation",
  description: "Record a Council Lv7+ unanimous vote authorizing actual e-CNY activation for a jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    councilId: reqStr(),
    authorityLevel: reqInt(),
    memberCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPostLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "post-ledger-entry",
  displayName: "Post Ledger Entry",
  description: "Create a double-entry ledger record for a reserve movement, delegated to the toritate sibling actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    debitAccount: reqStr(),
    creditAccount: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecalculateBasketWeight = defineCreateObjectAction({
  objectType: objHakariBasketUnit,
  apiName: "recalculate-basket-weight",
  displayName: "Recalculate Basket Weight",
  description: "Recompute the HAKARI basket total weight and valuation based on current reserve asset holdings.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    basketId: reqStr(),
    totalWeight: reqDbl(),
    referenceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
