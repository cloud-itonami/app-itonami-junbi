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
    assetCode: {
      displayName: 'AssetCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    basketWeight: {
      displayName: 'BasketWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyMode: {
      displayName: 'CustodyMode';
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
    issuerOrganization: {
      displayName: 'IssuerOrganization';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Register a new fiat-backed currency into the reserve treasury with custody tier and basket weight assignment.
   */
  export interface Params {
    readonly assetCode: ActionParam.PrimitiveType<'string'>;

    readonly basketWeight?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly custodyTier: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuerOrganization: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new fiat-backed currency into the reserve treasury with custody tier and basket weight assignment.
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
 * Register a new fiat-backed currency into the reserve treasury with custody tier and basket weight assignment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assetCode
 * @param {ActionParam.PrimitiveType<"double">} [basketWeight]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [custodyMode]
 * @param {ActionParam.PrimitiveType<"integer">} custodyTier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} issuerOrganization
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerReserveAsset extends ActionDefinition<registerReserveAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerReserveAsset';
    description: 'Register a new fiat-backed currency into the reserve treasury with custody tier and basket weight assignment.';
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
