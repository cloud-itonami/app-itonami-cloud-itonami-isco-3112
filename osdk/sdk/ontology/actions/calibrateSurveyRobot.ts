import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibrateSurveyRobot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastCalibration: {
      displayName: 'LastCalibration';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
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
   * Update the last calibration timestamp for a field-survey robot.
   */
  export interface Params {
    readonly batteryLevel: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational: ActionParam.PrimitiveType<'boolean'>;

    readonly lastCalibration?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the last calibration timestamp for a field-survey robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibrateSurveyRobot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibrateSurveyRobot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the last calibration timestamp for a field-survey robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOperational
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibration]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibrateSurveyRobot extends ActionDefinition<calibrateSurveyRobot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibrateSurveyRobot';
    description: 'Update the last calibration timestamp for a field-survey robot.';
    displayName: 'Calibrate Survey Robot';
    modifiedEntities: {
      SurveyRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: calibrateSurveyRobot.ParamsDefinition;
    rid: 'ri.action.calibrate-survey-robot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-survey-robot';

    signatures: calibrateSurveyRobot.Signatures;
  };
  apiName: 'calibrateSurveyRobot';
  type: 'action';
  unsanitizedApiName: 'calibrate-survey-robot';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibrateSurveyRobot: calibrateSurveyRobot = {
  apiName: 'calibrateSurveyRobot',
  type: 'action',
  unsanitizedApiName: 'calibrate-survey-robot',
  osdkMetadata: $osdkMetadata,
};
