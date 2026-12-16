import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recalculateBasketWeight {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    basketVersion: {
      displayName: 'BasketVersion';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    basketWeightJson: {
      displayName: 'BasketWeightJson';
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
    isTokenized: {
      displayName: 'IsTokenized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recalculatedAt: {
      displayName: 'RecalculatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalWeight: {
      displayName: 'TotalWeight';
      multiplicity: false;
      nullable: false;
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
   * Recalculate the SDR-style weight distribution across all reserve assets in the HAKARI basket.
   */
  export interface Params {
    readonly basketVersion?: ActionParam.PrimitiveType<'integer'> | null;

    readonly basketWeightJson: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTokenized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly recalculatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalWeight: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculate the SDR-style weight distribution across all reserve assets in the HAKARI basket.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recalculateBasketWeight.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recalculateBasketWeight.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculate the SDR-style weight distribution across all reserve assets in the HAKARI basket.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [basketVersion]
 * @param {ActionParam.PrimitiveType<"string">} basketWeightJson
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTokenized]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} recalculatedAt
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recalculateBasketWeight extends ActionDefinition<recalculateBasketWeight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recalculateBasketWeight';
    description: 'Recalculate the SDR-style weight distribution across all reserve assets in the HAKARI basket.';
    displayName: 'Recalculate Basket Weight';
    modifiedEntities: {
      HakariBasketUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: recalculateBasketWeight.ParamsDefinition;
    rid: 'ri.action.recalculate-basket-weight';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recalculate-basket-weight';

    signatures: recalculateBasketWeight.Signatures;
  };
  apiName: 'recalculateBasketWeight';
  type: 'action';
  unsanitizedApiName: 'recalculate-basket-weight';
  osdkMetadata: typeof $osdkMetadata;
}

export const recalculateBasketWeight: recalculateBasketWeight = {
  apiName: 'recalculateBasketWeight',
  type: 'action',
  unsanitizedApiName: 'recalculate-basket-weight',
  osdkMetadata: $osdkMetadata,
};
