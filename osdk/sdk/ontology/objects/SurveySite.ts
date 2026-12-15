import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldSurveyRecord } from './FieldSurveyRecord.js';
import type { SafetyLogEntry } from './SafetyLogEntry.js';
import type { InspectionLedger } from './InspectionLedger.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SurveySite {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastSurveyDate'
    | 'latitude'
    | 'longitude'
    | 'siteId'
    | 'siteName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inspectionEntries: InspectionLedger.ObjectSet;
    readonly safetyEntries: SafetyLogEntry.ObjectSet;
    readonly surveyRecords: FieldSurveyRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastSurveyDate'
     */
    readonly lastSurveyDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Latitude'
     */
    readonly latitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Longitude'
     */
    readonly longitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SiteId'
     */
    readonly siteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SiteName'
     */
    readonly siteName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SurveySite, SurveySite.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveySite.Props = keyof SurveySite.Props,
  > = $Osdk.Instance<SurveySite, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveySite.Props = keyof SurveySite.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SurveySite extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SurveySite';
  primaryKeyApiName: 'siteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SurveySite.ObjectSet;
    props: SurveySite.Props;
    linksType: SurveySite.Links;
    strictProps: SurveySite.StrictProps;
    requiredProps: 'siteId';
    apiName: 'SurveySite';
    description: 'A physical civil-engineering site where field-survey robots collect and record data.';
    displayName: 'Survey Site';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      inspectionEntries: $ObjectMetadata.Link<InspectionLedger, true>;
      safetyEntries: $ObjectMetadata.Link<SafetyLogEntry, true>;
      surveyRecords: $ObjectMetadata.Link<FieldSurveyRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'siteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastSurveyDate'
       */
      lastSurveyDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Latitude'
       */
      latitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Longitude'
       */
      longitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteId'
       */
      siteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SiteName'
       */
      siteName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SurveySite';
    status: 'ACTIVE';
    titleProperty: 'siteId';
    type: 'object';
    visibility: undefined;
  };
}

export const SurveySite = {
  type: 'object',
  apiName: 'SurveySite',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'siteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SurveySite',
  },
} satisfies SurveySite & { internalDoNotUseMetadata: { rid: string } } as SurveySite;
