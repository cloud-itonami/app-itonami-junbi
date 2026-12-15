import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveCbdcActivation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authorityLevel: {
      displayName: 'AuthorityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    councilId: {
      displayName: 'CouncilId';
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
    lastConvenedAt: {
      displayName: 'LastConvenedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    quorumThreshold: {
      displayName: 'QuorumThreshold';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Record a Council Lv7+ unanimous vote authorizing actual e-CNY activation for a jurisdiction.
   */
  export interface Params {
    readonly authorityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly councilId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastConvenedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly memberCount: ActionParam.PrimitiveType<'integer'>;

    readonly quorumThreshold?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a Council Lv7+ unanimous vote authorizing actual e-CNY activation for a jurisdiction.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveCbdcActivation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveCbdcActivation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a Council Lv7+ unanimous vote authorizing actual e-CNY activation for a jurisdiction.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} authorityLevel
 * @param {ActionParam.PrimitiveType<"string">} councilId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastConvenedAt]
 * @param {ActionParam.PrimitiveType<"integer">} memberCount
 * @param {ActionParam.PrimitiveType<"integer">} [quorumThreshold]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveCbdcActivation extends ActionDefinition<approveCbdcActivation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveCbdcActivation';
    description: 'Record a Council Lv7+ unanimous vote authorizing actual e-CNY activation for a jurisdiction.';
    displayName: 'Approve CBDC Activation';
    modifiedEntities: {
      GovernanceCouncil: {
        created: true;
        modified: false;
      };
    };
    parameters: approveCbdcActivation.ParamsDefinition;
    rid: 'ri.action.approve-cbdc-activation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-cbdc-activation';

    signatures: approveCbdcActivation.Signatures;
  };
  apiName: 'approveCbdcActivation';
  type: 'action';
  unsanitizedApiName: 'approve-cbdc-activation';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveCbdcActivation: approveCbdcActivation = {
  apiName: 'approveCbdcActivation',
  type: 'action',
  unsanitizedApiName: 'approve-cbdc-activation',
  osdkMetadata: $osdkMetadata,
};
