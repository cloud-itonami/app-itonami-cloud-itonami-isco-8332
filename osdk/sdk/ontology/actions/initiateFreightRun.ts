import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateFreightRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    cargoWeightKg: {
      displayName: 'CargoWeightKg';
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
    destinationFacility: {
      displayName: 'DestinationFacility';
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
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    originFacility: {
      displayName: 'OriginFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runStatus: {
      displayName: 'RunStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Creates a new freight run record and assigns the operating driver, setting status to planned.
   */
  export interface Params {
    readonly cargoWeightKg: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedDurationMinutes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originFacility: ActionParam.PrimitiveType<'string'>;

    readonly runStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new freight run record and assigns the operating driver, setting status to planned.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateFreightRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateFreightRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new freight run record and assigns the operating driver, setting status to planned.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} cargoWeightKg
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationMinutes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originFacility
 * @param {ActionParam.PrimitiveType<"string">} [runStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateFreightRun extends ActionDefinition<initiateFreightRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateFreightRun';
    description: 'Creates a new freight run record and assigns the operating driver, setting status to planned.';
    displayName: 'Initiate Freight Run';
    modifiedEntities: {
      FreightRun: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateFreightRun.ParamsDefinition;
    rid: 'ri.action.initiate-freight-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-freight-run';

    signatures: initiateFreightRun.Signatures;
  };
  apiName: 'initiateFreightRun';
  type: 'action';
  unsanitizedApiName: 'initiate-freight-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateFreightRun: initiateFreightRun = {
  apiName: 'initiateFreightRun',
  type: 'action',
  unsanitizedApiName: 'initiate-freight-run',
  osdkMetadata: $osdkMetadata,
};
