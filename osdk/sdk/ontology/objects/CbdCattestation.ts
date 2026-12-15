import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReserveAsset } from './ReserveAsset.js';
import type { GovernanceCouncil } from './GovernanceCouncil.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CbdCattestation {
  export type PropertyKeys =
    | 'attestationId'
    | 'cbdcCurrency'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isVerified'
    | 'jurisdictionCode'
    | 'observedAt'
    | 'operatorWalletRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseeingCouncil: $SingleLinkAccessor<GovernanceCouncil>;
    readonly reserveAssets: ReserveAsset.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttestationId'
     */
    readonly attestationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CbdcCurrency'
     */
    readonly cbdcCurrency: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorWalletRef'
     */
    readonly operatorWalletRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CbdCattestation, CbdCattestation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CbdCattestation.Props = keyof CbdCattestation.Props,
  > = $Osdk.Instance<CbdCattestation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CbdCattestation.Props = keyof CbdCattestation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CbdCattestation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CbdCattestation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CbdCattestation.ObjectSet;
    props: CbdCattestation.Props;
    linksType: CbdCattestation.Links;
    strictProps: CbdCattestation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CbdCattestation';
    description: 'An attestation record observed by the oracle for a CBDC reserve asset, used for intake and governance review.';
    displayName: 'CBDC Attestation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      overseeingCouncil: $ObjectMetadata.Link<GovernanceCouncil, false>;
      reserveAssets: $ObjectMetadata.Link<ReserveAsset, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttestationId'
       */
      attestationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CbdcCurrency'
       */
      cbdcCurrency: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorWalletRef'
       */
      operatorWalletRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CbdCattestation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CbdCattestation = {
  type: 'object',
  apiName: 'CbdCattestation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CbdCattestation',
  },
} satisfies CbdCattestation & { internalDoNotUseMetadata: { rid: string } } as CbdCattestation;
