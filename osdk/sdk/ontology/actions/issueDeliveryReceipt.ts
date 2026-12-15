import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueDeliveryReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cargoIntegrityScore: {
      displayName: 'CargoIntegrityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    proofOfDeliveryType: {
      displayName: 'ProofOfDeliveryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    signatureHash: {
      displayName: 'SignatureHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Generates an immutable audit-ledger receipt upon completion of a freight run delivery.
   */
  export interface Params {
    readonly cargoIntegrityScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly proofOfDeliveryType: ActionParam.PrimitiveType<'string'>;

    readonly signatureHash: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates an immutable audit-ledger receipt upon completion of a freight run delivery.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueDeliveryReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueDeliveryReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates an immutable audit-ledger receipt upon completion of a freight run delivery.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} cargoIntegrityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"string">} proofOfDeliveryType
 * @param {ActionParam.PrimitiveType<"string">} signatureHash
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueDeliveryReceipt extends ActionDefinition<issueDeliveryReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueDeliveryReceipt';
    description: 'Generates an immutable audit-ledger receipt upon completion of a freight run delivery.';
    displayName: 'Issue Delivery Receipt';
    modifiedEntities: {
      DeliveryReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: issueDeliveryReceipt.ParamsDefinition;
    rid: 'ri.action.issue-delivery-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-delivery-receipt';

    signatures: issueDeliveryReceipt.Signatures;
  };
  apiName: 'issueDeliveryReceipt';
  type: 'action';
  unsanitizedApiName: 'issue-delivery-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueDeliveryReceipt: issueDeliveryReceipt = {
  apiName: 'issueDeliveryReceipt',
  type: 'action',
  unsanitizedApiName: 'issue-delivery-receipt',
  osdkMetadata: $osdkMetadata,
};
