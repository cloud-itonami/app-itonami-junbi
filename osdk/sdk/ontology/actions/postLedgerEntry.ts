import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace postLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    amount: {
      displayName: 'Amount';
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
    creditAccount: {
      displayName: 'CreditAccount';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    debitAccount: {
      displayName: 'DebitAccount';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryId: {
      displayName: 'EntryId';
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
    postedAt: {
      displayName: 'PostedAt';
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
   * Create a double-entry ledger record for a reserve movement, delegated to the toritate sibling actor.
   */
  export interface Params {
    readonly amount?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditAccount: ActionParam.PrimitiveType<'string'>;

    readonly currencyCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly debitAccount: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly postedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a double-entry ledger record for a reserve movement, delegated to the toritate sibling actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: postLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<postLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a double-entry ledger record for a reserve movement, delegated to the toritate sibling actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [amount]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} creditAccount
 * @param {ActionParam.PrimitiveType<"string">} [currencyCode]
 * @param {ActionParam.PrimitiveType<"string">} debitAccount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [postedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface postLedgerEntry extends ActionDefinition<postLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'postLedgerEntry';
    description: 'Create a double-entry ledger record for a reserve movement, delegated to the toritate sibling actor.';
    displayName: 'Post Ledger Entry';
    modifiedEntities: {
      LedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: postLedgerEntry.ParamsDefinition;
    rid: 'ri.action.post-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'post-ledger-entry';

    signatures: postLedgerEntry.Signatures;
  };
  apiName: 'postLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'post-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const postLedgerEntry: postLedgerEntry = {
  apiName: 'postLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'post-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
