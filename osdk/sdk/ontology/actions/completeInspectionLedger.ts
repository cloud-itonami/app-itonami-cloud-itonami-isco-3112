import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeInspectionLedger {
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
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    inspectionType: {
      displayName: 'InspectionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resultStatus: {
      displayName: 'ResultStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
      multiplicity: false;
      nullable: true;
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
   * Finalize an inspection ledger entry with result status and notes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly inspectionType: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly resultStatus: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize an inspection ledger entry with result status and notes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeInspectionLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeInspectionLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize an inspection ledger entry with result status and notes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inspectedAt
 * @param {ActionParam.PrimitiveType<"string">} inspectionType
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} resultStatus
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeInspectionLedger extends ActionDefinition<completeInspectionLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeInspectionLedger';
    description: 'Finalize an inspection ledger entry with result status and notes.';
    displayName: 'Complete Inspection Ledger Entry';
    modifiedEntities: {
      InspectionLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: completeInspectionLedger.ParamsDefinition;
    rid: 'ri.action.complete-inspection-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-inspection-ledger';

    signatures: completeInspectionLedger.Signatures;
  };
  apiName: 'completeInspectionLedger';
  type: 'action';
  unsanitizedApiName: 'complete-inspection-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeInspectionLedger: completeInspectionLedger = {
  apiName: 'completeInspectionLedger',
  type: 'action',
  unsanitizedApiName: 'complete-inspection-ledger',
  osdkMetadata: $osdkMetadata,
};
