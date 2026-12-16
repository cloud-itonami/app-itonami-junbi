<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-junbi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-junbi-v1`
- **Display Name**: Junbi Reserve Treasury Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `junbiReserveTreasuryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `junbiReserveTreasuryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ReserveAsset` (PK: `entityId`) — A fiat-backed currency held in the etzhayyim reserve treasury (Tier 1 on-chain stablecoins or Tier 2 CBDC instruments).
- `HakariBasketUnit` (PK: `entityId`) — An SDR-style basket unit of account over the reserve; never minted as a token per Charter Rider §2(b).
- `LedgerEntry` (PK: `entityId`) — A single double-entry ledger record within the junbi treasury accounting system.
- `CbdcAttestation` (PK: `entityId`) — An attestation record for a CBDC instrument (e-CNY or digital euro) submitted for governance review.
- `ChainObservation` (PK: `entityId`) — A read-only observation of on-chain state captured via kotoba read+verify posture (no keys, no signing).
- `GovernanceCouncil` (PK: `entityId`) — A governance body responsible for approving CBDC activations and reserve policy changes under ADR-2607021800.
