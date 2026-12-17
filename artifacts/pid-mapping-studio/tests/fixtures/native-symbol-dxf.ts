/** Synthetic native-style DXF. Never use confidential source drawings as fixtures. */
export function nativeSymbolDxf(options: {
  layers?: string[];
  layerColors?: Record<string, number>;
  layerLinetypes?: Record<string, string>;
  linetypes?: Array<{ name: string; description: string; pattern: number[] }>;
  dimensionStyleName?: string;
  dimensionXdata?: Array<string | number>;
  rootType?: string;
  missingChild?: boolean;
  noInsert?: boolean;
} = {}) {
  let next = 1;
  const h = () => (next++).toString(16).toUpperCase();
  const tableIds = Object.fromEntries(['VPORT', 'LTYPE', 'LAYER', 'STYLE', 'VIEW', 'UCS', 'APPID', 'DIMSTYLE', 'BLOCK_RECORD'].map((name) => [name, h()]));
  const styleId = h();
  const shapeId = h();
  const blockIds = Object.fromEntries(['*Model_Space', '*Paper_Space', 'PUMP', 'CHILD', 'UNRELATED'].map((name) => [name, h()]));
  const sourceInsert = h();
  const symbol = (kind: string, name: string, extra: Array<string | number>, id = h()) => [
    0, kind, kind === 'DIMSTYLE' ? 105 : 5, id, 330, tableIds[kind],
    100, 'AcDbSymbolTableRecord',
    100, ({
       VPORT: 'AcDbViewportTableRecord', LTYPE: 'AcDbLinetypeTableRecord', LAYER: 'AcDbLayerTableRecord',
       STYLE: 'AcDbTextStyleTableRecord', VIEW: 'AcDbViewTableRecord', UCS: 'AcDbUCSTableRecord',
      APPID: 'AcDbRegAppTableRecord', DIMSTYLE: 'AcDbDimStyleTableRecord', BLOCK_RECORD: 'AcDbBlockTableRecord',
    } as Record<string, string>)[kind], 2, name, ...extra,
  ];
  const table = (name: string, records: Array<Array<string | number>>) => [
    0, 'TABLE', 2, name, 5, tableIds[name], 330, 0, 100, 'AcDbSymbolTable', 70, records.length,
    ...(name === 'DIMSTYLE' ? [100, 'AcDbDimStyleTable'] : []),
    ...records.flat(), 0, 'ENDTAB',
  ];
  const layer = (name: string, color: number) => symbol('LAYER', name, [
    70, 0, 62, options.layerColors?.[name] ?? color,
    6, options.layerLinetypes?.[name] ?? 'CONTINUOUS', 370, 35,
  ]);
  const entity = (kind: string, owner: string, extra: Array<string | number>) => [
    0, kind, 5, h(), 330, owner, 100, 'AcDbEntity', 8, '0', ...extra,
  ];
  const block = (name: string, body: Array<string | number>, baseX = 0, baseY = 0) => [
    0, 'BLOCK', 5, h(), 330, blockIds[name], 100, 'AcDbEntity', 8, '0',
    100, 'AcDbBlockBegin', 2, name, 70, 0, 10, baseX, 20, baseY, 30, 0, 3, name, 1, '',
    ...body,
    0, 'ENDBLK', 5, h(), 330, blockIds[name], 100, 'AcDbEntity', 8, '0', 100, 'AcDbBlockEnd',
  ];
  const tables = [
    ...table('VPORT', [symbol('VPORT', '*ACTIVE', [
      70, 0, 10, 0, 20, 0, 11, 1, 21, 1, 12, 0, 22, 0, 13, 0, 23, 0,
      14, 10, 24, 10, 15, 10, 25, 10, 16, 0, 26, 0, 36, 1, 17, 0,
      27, 0, 37, 0, 40, 1000, 41, 1, 42, 50, 43, 0, 44, 0, 50, 0,
      51, 0, 71, 0, 72, 1000, 73, 1, 74, 3, 75, 0, 76, 0, 77, 0, 78, 0, 281, 0,
    ])]),
    ...table('LTYPE', [
      symbol('LTYPE', 'CONTINUOUS', [70, 0, 3, 'Solid', 72, 65, 73, 0, 40, 0]),
      ...(options.linetypes ?? []).map((linetype) => symbol('LTYPE', linetype.name, [
        70, 0, 3, linetype.description, 72, 65, 73, linetype.pattern.length,
        40, linetype.pattern.reduce((total, segment) => total + Math.abs(segment), 0),
        ...linetype.pattern.flatMap((segment) => [49, segment, 74, 0]),
      ])),
      symbol('LTYPE', 'SHAPE_LINE', [70, 0, 3, 'Shape', 72, 65, 73, 1, 40, 1, 49, 1, 74, 4,
        75, 1, 340, shapeId, 46, 1, 50, 0, 44, 0, 45, 0]),
    ]),
    ...table('LAYER', [layer('0', 7), layer('EQUIP', 3), layer('f_Inst', 60), layer('EQUIP_INT', 74)]),
    ...table('STYLE', [
      symbol('STYLE', 'STANDARD', [70, 0, 40, 0, 41, 1, 50, 0, 71, 0, 42, 2.5, 3, 'txt.shx', 4, ''], styleId),
      symbol('STYLE', '', [70, 1, 40, 0, 41, 1, 50, 0, 71, 0, 42, 2.5, 3, 'ltypeshp.shx', 4, ''], shapeId),
    ]),
    ...table('VIEW', []),
    ...table('UCS', []),
    ...table('APPID', [symbol('APPID', 'ACAD', [70, 0])]),
    ...table('DIMSTYLE', [symbol('DIMSTYLE', options.dimensionStyleName ?? 'STANDARD', [
      70, 0, 340, styleId, ...(options.dimensionXdata ?? []),
    ])]),
    ...table('BLOCK_RECORD', Object.keys(blockIds).map((name) => symbol('BLOCK_RECORD', name, [
      ...(name === 'PUMP' ? [102, '{BLKREFS', 331, sourceInsert, 102, '}'] : []),
      70, 0, 280, 1, 281, 0,
    ], blockIds[name]))),
  ];
  const root = [
    ...entity(options.rootType ?? 'LINE', blockIds.PUMP, [100, 'AcDbLine', 6, 'SHAPE_LINE', 10, 5, 20, 8, 30, 0, 11, 15, 21, 8, 31, 0]),
    ...entity('ATTDEF', blockIds.PUMP, [100, 'AcDbText', 10, 7, 20, 9, 30, 0, 40, 2.5, 1, 'Caf\u00e9',
      7, 'STANDARD', 100, 'AcDbAttributeDefinition', 280, 0, 3, 'Equipment tag', 2, 'TAG', 70, 0, 73, 0, 280, 1]),
    ...entity('INSERT', blockIds.PUMP, [100, 'AcDbBlockReference', 2, options.missingChild ? 'MISSING' : 'CHILD', 10, 10, 20, 10, 30, 0]),
  ];
  const sourceEntities = [
    ...(options.noInsert ? [] : (options.layers ?? ['EQUIP']).flatMap((layer, index) => [
      0, 'INSERT', 5, index === 0 ? sourceInsert : h(), 330, blockIds['*Model_Space'], 100, 'AcDbEntity',
      8, layer, 100, 'AcDbBlockReference', 2, 'PUMP', 10, 100, 20, 200, 30, 0,
    ])),
    ...entity('TEXT', blockIds['*Model_Space'], [100, 'AcDbText', 10, 999, 20, 999, 40, 2.5,
      1, 'PRIVATE_SOURCE_MODEL_LABEL', 7, 'STANDARD']),
  ];
  const text = [
    0, 'SECTION', 2, 'HEADER', 9, '$ACADVER', 1, 'AC1032', 9, '$DWGCODEPAGE', 3, 'ANSI_1252',
    9, '$INSUNITS', 70, 4, 9, '$PROJECTNAME', 1, 'PRIVATE_SOURCE_NAME.dwg', 0, 'ENDSEC',
    0, 'SECTION', 2, 'TABLES', ...tables, 0, 'ENDSEC',
    0, 'SECTION', 2, 'BLOCKS',
    ...block('*Model_Space', []), ...block('*Paper_Space', []),
    ...block('PUMP', root, 5, 8),
    ...block('CHILD', entity('CIRCLE', blockIds.CHILD, [100, 'AcDbCircle', 10, 0, 20, 0, 30, 0, 40, 2])),
    ...block('UNRELATED', entity('TEXT', blockIds.UNRELATED, [100, 'AcDbText', 10, 0, 20, 0, 40, 2.5,
      1, 'PRIVATE_UNRELATED_BLOCK_LABEL', 7, 'STANDARD'])),
    0, 'ENDSEC', 0, 'SECTION', 2, 'ENTITIES', ...sourceEntities, 0, 'ENDSEC', 0, 'EOF',
  ].join('\r\n') + '\r\n';
  return Uint8Array.from(text, (character) => character.charCodeAt(0));
}
