export const CAD_ENTITY_MAPPING_STATUSES = [
  'RAW',
  'CANDIDATE',
  'MATCHED',
  'CONFIRMED',
  'UNMATCHED',
  'NEEDS_REVIEW',
] as const;

export type CadEntityMappingStatus = (typeof CAD_ENTITY_MAPPING_STATUSES)[number];

export interface CadEntityMappingRecord {
  sourceAlias: string;
  sourcePage: number;
  entityHandle: string;
  entityType: string;
  status: CadEntityMappingStatus;
  mappingId?: string;
  approvedBlockAssetId?: string;
}
