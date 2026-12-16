import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerReserveAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assetSymbol: {
      displayName: 'AssetSymbol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyAddress: {
      displayName: 'CustodyAddress';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    custodyTier: {
      displayName: 'CustodyTier';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEgressPermitted: {
      displayName: 'IsEgressPermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuerOrganization: {
      displayName: 'IssuerOrganization';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reserveQuantity: {
      displayName: 'ReserveQuantity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Register a new fiat-backed currency into the etzhayyim reserve treasury with custody tier and issuer metadata.
   */
  export interface Params {
    readonly assetSymbol: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyAddress?: ActionParam.PrimitiveType<'string'> | null;

    readonly custodyTier: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEgressPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuerOrganization: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reserveQuantity?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new fiat-backed currency into the etzhayyim reserve treasury with custody tier and issuer metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerReserveAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerReserveAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new fiat-backed currency into the etzhayyim reserve treasury with custody tier and issuer metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetSymbol
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [custodyAddress]
 * @param {ActionParam.PrimitiveType<"integer">} custodyTier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEgressPermitted]
 * @param {ActionParam.PrimitiveType<"string">} issuerOrganization
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [reserveQuantity]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerReserveAsset extends ActionDefinition<registerReserveAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerReserveAsset';
    description: 'Register a new fiat-backed currency into the etzhayyim reserve treasury with custody tier and issuer metadata.';
    displayName: 'Register Reserve Asset';
    modifiedEntities: {
      ReserveAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: registerReserveAsset.ParamsDefinition;
    rid: 'ri.action.register-reserve-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-reserve-asset';

    signatures: registerReserveAsset.Signatures;
  };
  apiName: 'registerReserveAsset';
  type: 'action';
  unsanitizedApiName: 'register-reserve-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerReserveAsset: registerReserveAsset = {
  apiName: 'registerReserveAsset',
  type: 'action',
  unsanitizedApiName: 'register-reserve-asset',
  osdkMetadata: $osdkMetadata,
};
