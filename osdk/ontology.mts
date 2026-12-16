import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReserveAsset = defineObject({
  apiName: "ReserveAsset",
  displayName: "Reserve Asset",
  pluralDisplayName: "Reserve Assets",
  description: "A fiat-backed currency held in the etzhayyim reserve treasury (Tier 1 on-chain stablecoins or Tier 2 CBDC instruments).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetSymbol: str(),
    issuerOrganization: str(),
    custodyTier: int(),
    custodyAddress: str(),
    reserveQuantity: dbl(),
    isEgressPermitted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    basketWeightJson: str(),
    totalWeight: dbl(),
    recalculatedAt: ts(),
    isTokenized: bool(),
    basketVersion: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "A single double-entry ledger record within the junbi treasury accounting system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    debitAccount: str(),
    creditAccount: str(),
    amount: dbl(),
    currencyCode: str(),
    postedAt: ts(),
    isBalanced: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCbdcAttestation = defineObject({
  apiName: "CbdcAttestation",
  displayName: "CBDC Attestation",
  pluralDisplayName: "CBDC Attestations",
  description: "An attestation record for a CBDC instrument (e-CNY or digital euro) submitted for governance review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cbdcIssuer: str(),
    attestationDigest: str(),
    jurisdictionCode: str(),
    submittedAt: ts(),
    isApproved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainObservation = defineObject({
  apiName: "ChainObservation",
  displayName: "Chain Observation",
  pluralDisplayName: "Chain Observations",
  description: "A read-only observation of on-chain state captured via kotoba read+verify posture (no keys, no signing).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    chainId: str(),
    blockNumber: int(),
    observedBalance: dbl(),
    observedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceCouncil = defineObject({
  apiName: "GovernanceCouncil",
  displayName: "Governance Council",
  pluralDisplayName: "Governance Councils",
  description: "A governance body responsible for approving CBDC activations and reserve policy changes under ADR-2607021800.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    councilLevel: int(),
    memberCount: int(),
    quorumThreshold: int(),
    lastConvenedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkReserveAssetInBasket = defineLink({
  apiName: "reserveAssetInBasket",
  one: {
    object: objHakariBasketUnit,
    metadata: {
      apiName: "basketUnits",
      displayName: "basketUnits",
      pluralDisplayName: "basketUnits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "reserveAssets",
      displayName: "reserveAssets",
      pluralDisplayName: "reserveAssets",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryForReserveAsset = defineLink({
  apiName: "ledgerEntryForReserveAsset",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "reserveAssetsRef2",
      displayName: "reserveAssetsRef2",
      pluralDisplayName: "reserveAssetsRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCbdcAttestationForReserveAsset = defineLink({
  apiName: "cbdcAttestationForReserveAsset",
  one: {
    object: objCbdcAttestation,
    metadata: {
      apiName: "cbdcAttestations",
      displayName: "cbdcAttestations",
      pluralDisplayName: "cbdcAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "reserveAssetsRef3",
      displayName: "reserveAssetsRef3",
      pluralDisplayName: "reserveAssetsRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkChainObservationForReserveAsset = defineLink({
  apiName: "chainObservationForReserveAsset",
  one: {
    object: objChainObservation,
    metadata: {
      apiName: "chainObservations",
      displayName: "chainObservations",
      pluralDisplayName: "chainObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "reserveAssetsRef4",
      displayName: "reserveAssetsRef4",
      pluralDisplayName: "reserveAssetsRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceCouncilApprovesCbdcAttestation = defineLink({
  apiName: "governanceCouncilApprovesCbdcAttestation",
  one: {
    object: objGovernanceCouncil,
    metadata: {
      apiName: "councils",
      displayName: "councils",
      pluralDisplayName: "councils",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCbdcAttestation,
    metadata: {
      apiName: "cbdcAttestations",
      displayName: "cbdcAttestations",
      pluralDisplayName: "cbdcAttestations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "junbiReserveTreasuryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "junbiReserveTreasuryGovernedRecords",
      displayName: "junbiReserveTreasuryGovernedRecords",
      pluralDisplayName: "junbiReserveTreasuryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "junbiReserveTreasuryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "junbiReserveTreasuryDomainItems",
      displayName: "junbiReserveTreasuryDomainItems",
      pluralDisplayName: "junbiReserveTreasuryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReserveAsset,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterReserveAsset = defineCreateObjectAction({
  objectType: objReserveAsset,
  apiName: "register-reserve-asset",
  displayName: "Register Reserve Asset",
  description: "Register a new fiat-backed currency into the etzhayyim reserve treasury with custody tier and issuer metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetSymbol: reqStr(),
    issuerOrganization: reqStr(),
    custodyTier: reqInt(),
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
  description: "Recalculate the SDR-style weight distribution across all reserve assets in the HAKARI basket.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    basketWeightJson: reqStr(),
    totalWeight: reqDbl(),
    recalculatedAt: reqTs(),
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
  description: "Post a balanced double-entry record to the junbi treasury ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    debitAccount: reqStr(),
    creditAccount: reqStr(),
    amount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIntakeCbdcAttestation = defineCreateObjectAction({
  objectType: objCbdcAttestation,
  apiName: "intake-cbdc-attestation",
  displayName: "Intake CBDC Attestation",
  description: "Submit a CBDC instrument attestation for governance review with execution mode and jurisdiction binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cbdcIssuer: reqStr(),
    attestationDigest: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveCbdcActivation = defineCreateObjectAction({
  objectType: objCbdcAttestation,
  apiName: "approve-cbdc-activation",
  displayName: "Approve CBDC Activation",
  description: "Approve a CBDC attestation for activation, requiring council Lv7+ unanimity per ADR-2607021800.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cbdcIssuer: reqStr(),
    attestationDigest: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureChainObservation = defineCreateObjectAction({
  objectType: objChainObservation,
  apiName: "capture-chain-observation",
  displayName: "Capture Chain Observation",
  description: "Record a read-only on-chain state observation via kotoba read+verify posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    chainId: reqStr(),
    blockNumber: reqInt(),
    observedBalance: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
