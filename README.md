# P&ID Mapping Studio — source branch

This review branch contains the P&ID Mapping Studio application source, API service, shared packages, and tests. It does not update the compiled browser site on `main`; nothing has been merged.

## Run locally

Requires Node.js 24 and pnpm. From the repository root:

```sh
pnpm install
pnpm --filter @workspace/pid-mapping-studio run dev
```

Run the API service separately when needed:

```sh
pnpm --filter @workspace/api-server run dev
```

Checks:

```sh
pnpm run typecheck
pnpm --filter @workspace/pid-mapping-studio run build
```

## Private CAD data

Company symbol-library DXF files and extracted company CAD standards data are intentionally not included. Keep them in approved private storage and do not commit them to this public repository. The API library feature requires its private CAD source to be configured locally. The app downloads the OCR language model from its configured public service.

AutoCAD runs only on the user's licensed Windows installation. This branch packages the local runner; the Replit environment cannot verify the final DWG in AutoCAD.

© gaurav.cbiindia
