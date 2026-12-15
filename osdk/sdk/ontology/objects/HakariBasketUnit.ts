import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReserveAsset } from './ReserveAsset.js';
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

export namespace HakariBasketUnit {
  export type PropertyKeys =
    | 'basketId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isTokenized'
    | 'referenceDate'
    | 'totalWeight'
    | 'updatedAt'
    | 'validationDigest'
    | 'valuationMethod';

  export interface Links {
    readonly constituentAssets: $SingleLinkAccessor<ReserveAsset>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BasketId'
     */
    readonly basketId: $PropType['string'] | undefined;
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
     *   display name: 'IsTokenized'
     */
    readonly isTokenized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferenceDate'
     */
    readonly referenceDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalWeight'
     */
    readonly totalWeight: $PropType['double'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ValuationMethod'
     */
    readonly valuationMethod: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HakariBasketUnit, HakariBasketUnit.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HakariBasketUnit.Props = keyof HakariBasketUnit.Props,
  > = $Osdk.Instance<HakariBasketUnit, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HakariBasketUnit.Props = keyof HakariBasketUnit.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HakariBasketUnit extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HakariBasketUnit';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HakariBasketUnit.ObjectSet;
    props: HakariBasketUnit.Props;
    linksType: HakariBasketUnit.Links;
    strictProps: HakariBasketUnit.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HakariBasketUnit';
    description: 'An SDR-style basket unit of account over the reserve; never minted as a token per Charter Rider §2(b).';
    displayName: 'HAKARI Basket Unit';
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
      constituentAssets: $ObjectMetadata.Link<ReserveAsset, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BasketId'
       */
      basketId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsTokenized'
       */
      isTokenized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferenceDate'
       */
      referenceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalWeight'
       */
      totalWeight: $PropertyDef<'double', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ValuationMethod'
       */
      valuationMethod: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HakariBasketUnit';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HakariBasketUnit = {
  type: 'object',
  apiName: 'HakariBasketUnit',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HakariBasketUnit',
  },
} satisfies HakariBasketUnit & { internalDoNotUseMetadata: { rid: string } } as HakariBasketUnit;
