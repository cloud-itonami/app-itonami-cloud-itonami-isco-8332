import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorOverride {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresHumanApproval: {
      displayName: 'RequiresHumanApproval';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    riskThreshold: {
      displayName: 'RiskThreshold';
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
   * Grants human operator approval for a safety-critical or high-risk ADAS action gated by the governor.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly requiresHumanApproval: ActionParam.PrimitiveType<'boolean'>;

    readonly riskThreshold: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants human operator approval for a safety-critical or high-risk ADAS action gated by the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorOverride.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorOverride.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants human operator approval for a safety-critical or high-risk ADAS action gated by the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} requiresHumanApproval
 * @param {ActionParam.PrimitiveType<"double">} riskThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorOverride extends ActionDefinition<approveGovernorOverride.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorOverride';
    description: 'Grants human operator approval for a safety-critical or high-risk ADAS action gated by the governor.';
    displayName: 'Approve Governor Override';
    modifiedEntities: {
      GovernorPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorOverride.ParamsDefinition;
    rid: 'ri.action.approve-governor-override';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-override';

    signatures: approveGovernorOverride.Signatures;
  };
  apiName: 'approveGovernorOverride';
  type: 'action';
  unsanitizedApiName: 'approve-governor-override';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorOverride: approveGovernorOverride = {
  apiName: 'approveGovernorOverride',
  type: 'action',
  unsanitizedApiName: 'approve-governor-override',
  osdkMetadata: $osdkMetadata,
};
