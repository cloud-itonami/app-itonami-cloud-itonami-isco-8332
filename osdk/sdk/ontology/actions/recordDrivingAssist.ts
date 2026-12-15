import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDrivingAssist {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collisionAvoidanceCount: {
      displayName: 'CollisionAvoidanceCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dockCouplingAssistUsed: {
      displayName: 'DockCouplingAssistUsed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    governorGateLevel: {
      displayName: 'GovernorGateLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    laneDeviationMeters: {
      displayName: 'LaneDeviationMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    recordedAt: {
      displayName: 'RecordedAt';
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
   * Appends a new ADAS telemetry record to the active freight run, capturing lane deviation and intervention data.
   */
  export interface Params {
    readonly collisionAvoidanceCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dockCouplingAssistUsed: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorGateLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly laneDeviationMeters: ActionParam.PrimitiveType<'double'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new ADAS telemetry record to the active freight run, capturing lane deviation and intervention data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDrivingAssist.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDrivingAssist.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new ADAS telemetry record to the active freight run, capturing lane deviation and intervention data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} collisionAvoidanceCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} dockCouplingAssistUsed
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorGateLevel]
 * @param {ActionParam.PrimitiveType<"double">} laneDeviationMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDrivingAssist extends ActionDefinition<recordDrivingAssist.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDrivingAssist';
    description: 'Appends a new ADAS telemetry record to the active freight run, capturing lane deviation and intervention data.';
    displayName: 'Record Driving Assist';
    modifiedEntities: {
      DrivingAssistRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDrivingAssist.ParamsDefinition;
    rid: 'ri.action.record-driving-assist';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-driving-assist';

    signatures: recordDrivingAssist.Signatures;
  };
  apiName: 'recordDrivingAssist';
  type: 'action';
  unsanitizedApiName: 'record-driving-assist';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDrivingAssist: recordDrivingAssist = {
  apiName: 'recordDrivingAssist',
  type: 'action',
  unsanitizedApiName: 'record-driving-assist',
  osdkMetadata: $osdkMetadata,
};
