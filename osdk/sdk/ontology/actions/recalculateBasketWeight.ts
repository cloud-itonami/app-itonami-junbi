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
    basketId: {
      displayName: 'BasketId';
      multiplicity: false;
      nullable: false;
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
    referenceDate: {
      displayName: 'ReferenceDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    valuationMethod: {
      displayName: 'ValuationMethod';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Recompute the HAKARI basket total weight and valuation based on current reserve asset holdings.
   */
  export interface Params {
    readonly basketId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTokenized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly referenceDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalWeight: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valuationMethod?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the HAKARI basket total weight and valuation based on current reserve asset holdings.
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
 * Recompute the HAKARI basket total weight and valuation based on current reserve asset holdings.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} basketId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTokenized]
 * @param {ActionParam.PrimitiveType<"timestamp">} referenceDate
 * @param {ActionParam.PrimitiveType<"double">} totalWeight
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [valuationMethod]
 */
export interface recalculateBasketWeight extends ActionDefinition<recalculateBasketWeight.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recalculateBasketWeight';
    description: 'Recompute the HAKARI basket total weight and valuation based on current reserve asset holdings.';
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
