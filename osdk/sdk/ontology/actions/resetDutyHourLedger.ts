import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resetDutyHourLedger {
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastResetAt: {
      displayName: 'LastResetAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalDriveHours: {
      displayName: 'TotalDriveHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalRestHours: {
      displayName: 'TotalRestHours';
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
   * Resets the cumulative duty hour counters for a new regulatory period.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly lastResetAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalDriveHours: ActionParam.PrimitiveType<'double'>;

    readonly totalRestHours: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Resets the cumulative duty hour counters for a new regulatory period.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resetDutyHourLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resetDutyHourLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Resets the cumulative duty hour counters for a new regulatory period.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastResetAt]
 * @param {ActionParam.PrimitiveType<"double">} totalDriveHours
 * @param {ActionParam.PrimitiveType<"double">} totalRestHours
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resetDutyHourLedger extends ActionDefinition<resetDutyHourLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resetDutyHourLedger';
    description: 'Resets the cumulative duty hour counters for a new regulatory period.';
    displayName: 'Reset Duty Hour Ledger';
    modifiedEntities: {
      DutyHourLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: resetDutyHourLedger.ParamsDefinition;
    rid: 'ri.action.reset-duty-hour-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reset-duty-hour-ledger';

    signatures: resetDutyHourLedger.Signatures;
  };
  apiName: 'resetDutyHourLedger';
  type: 'action';
  unsanitizedApiName: 'reset-duty-hour-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const resetDutyHourLedger: resetDutyHourLedger = {
  apiName: 'resetDutyHourLedger',
  type: 'action',
  unsanitizedApiName: 'reset-duty-hour-ledger',
  osdkMetadata: $osdkMetadata,
};
