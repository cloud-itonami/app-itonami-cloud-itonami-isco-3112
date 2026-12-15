import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveSiteAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionCategory: {
      displayName: 'ActionCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvedAt: {
      displayName: 'ApprovedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    approvedBy: {
      displayName: 'ApprovedBy';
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logEntryId: {
      displayName: 'LogEntryId';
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
   * Record a human governor decision on site access approval.
   */
  export interface Params {
    readonly actionCategory: ActionParam.PrimitiveType<'string'>;

    readonly approvalId: ActionParam.PrimitiveType<'string'>;

    readonly approvedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly approvedBy: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a human governor decision on site access approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveSiteAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveSiteAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a human governor decision on site access approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionCategory
 * @param {ActionParam.PrimitiveType<"string">} approvalId
 * @param {ActionParam.PrimitiveType<"timestamp">} approvedAt
 * @param {ActionParam.PrimitiveType<"string">} approvedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} [logEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveSiteAccess extends ActionDefinition<approveSiteAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveSiteAccess';
    description: 'Record a human governor decision on site access approval.';
    displayName: 'Approve Site Access';
    modifiedEntities: {
      GovernorApproval: {
        created: true;
        modified: false;
      };
    };
    parameters: approveSiteAccess.ParamsDefinition;
    rid: 'ri.action.approve-site-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-site-access';

    signatures: approveSiteAccess.Signatures;
  };
  apiName: 'approveSiteAccess';
  type: 'action';
  unsanitizedApiName: 'approve-site-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveSiteAccess: approveSiteAccess = {
  apiName: 'approveSiteAccess',
  type: 'action',
  unsanitizedApiName: 'approve-site-access',
  osdkMetadata: $osdkMetadata,
};
