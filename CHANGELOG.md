# Changelog

Overview of the newest features in COSCA.

## 0.6.1

`2026-12-28`

- feat: ensure NodeNext TypeScript compatibility (#39)
- build: bump deps (`vite`, `@types/node`) and `pnpm`
- build: setup [trusted publishing](https://docs.npmjs.com/trusted-publishers) via GitHub Actions

## 0.6.0

`2026-11-30`

- feat: start using [Clack Prompts](https://bomb.sh/docs/clack/packages/prompts/) for terminal interactions (#38)
  - **BREAKING:** the `linesAfter` option was removed - vertical spacing is now controlled solely by `linesBefore`
  - **BREAKING:** custom terminal input type narrowed from `NodeJS.ReadableStream` to `Readable`
  - **BREAKING:** custom terminal output type narrowed from `NodeJS.WritableStream` to `Writable`
- build: start enforcing `pnpm` for development

## 0.6.0-alpha.2

`2026-11-29`

- feat: re-introduce `linesBefore` option in terminal functions
- feat: prompt questions are printed in cyan by default
- fix: apply text color on multi-line text correctly

## 0.6.0-alpha.1

`2026-11-28`

- **BREAKING:** start using [Clack Prompts](https://bomb.sh/docs/clack/packages/prompts/) for terminal interactions (#38)

## 0.5.3

`2026-11-23`

- feat: add support for JSONC format in functions working with JSON files (#36)
- feat: add multiple-choice prompt questions (#37)

## 0.5.2

`2026-11-18`

- feat: add support for flat keys with dots in JSON and YAML files (#35)
- feat: `promptUser` also accepts `linesBefore` and `linesAfter` opts
- feat: allow `showX` terminal functions to override output target
- feat: allow output text color to be chosen in all terminal functions
- test: move test-related `.env` file to `test/fixtures`
- test: apply some refactors to reduce code-duplications and ineffectivity
- docs: fixed some inconsistencies in JSDoc comments
- build: include CHANGELOG in released package
- build: omit internal test-related types from the released package
- build: bump deps (`vite`, `vitest`, `vite-plugin-dts`)
- chore: cleanup of Vite template leftovers
- chore: started using experimental [Agent Creed](https://github.com/AloisSeckar/AgentCreed) methodology for AI-assisted development

## 0.5.1

`2026-11-10`

- feat: use new terminal functions internally (#34)
- fix: ensure that `fetchFile` internal promise always resolves
- docs: clarify min Node version (`22.13`)

## 0.5.0

`2026-11-07`

- **BREAKING:** declare minimal Node.js version `22.13` due to `styleText`
- **BREAKING:** replace `magicast` with custom parser
- **BREAKING:** replace `yaml` with custom parser
- **BREAKING:** replace `targetFile` option with `targetPath`
- **BREAKING:** drop duplicate `ShowErrorOptions` type
- **BREAKING:** refactor several other function type definitions
- **BREAKING:** adjust newline behavior of `showMessage` and `showError`
- feat: allow `linesBefore` option in `showMessage`/`showError`/`promptUser` (#25)
- feat: allow string-only parameter in `showMessage`/`showError`/`promptUser` (#26)
- feat: allow font colors in text output functions (#27)
- feat: new `showInfo`, `showSuccess`, `showWarning` and `showDebug` functions (#28)
- feat: new config for maximum filesize, download request timeout and number of allowed redirects (#32)
- feat(security): fixed JSON and YAML handling (#31)
- feat(security): reject attempts to delete CWD (#31)
- feat(security): reject too large files and too long requests (#31)
- feat(security): reject symlinks outside CWD (#31)
- feat(security): reject path traversal in resolvePackagePath (#31)
- test: update internal manual test
- test: less verbose verification step in text output functions
- test: faster execution with `fsModuleCache`
- build: split `elrh-cosca.mjs` into per-module files
- build: update `rolldown` output options

## 0.4.4

`2026-11-01`

- feat: add silent option to functions with logging (#24)

## 0.4.3

`2026-10-13`

- feat: improved handling of duplicates and existing items (follow-up to #23)

## 0.4.2

`2026-10-13`

- feat: append to arrays instead of overwriting in `updateJsonFile` and `updateYamlFile` (#23)
- docs: add JSDoc to types exported from `types/functions.ts`

## 0.4.1

`2026-10-07`

- feat: allow binary files being scaffolded by `createFileFromWebTemplate` (#22)

## 0.4.0

`2026-10-01`

- **BREAKING:** all functions with arguments now take a single `opts` object instead of positional parameters (#17)
- **BREAKING:** `JsonValue` type renamed to `DataValue` (and other `Json*` types to `Data*`)
- feat: new `hasYamlKey`, `updateYamlFile` and `removeFromYamlFile` functions to work with YAML files (#16)
- feat: `updateJsonFile` now also supports nested keys (#21)
- feat: new `createMissing` option allows creating the target file in `updateConfigFile`, `updateJsonFile` and `updateTextFile` (#5)
- feat: new `allowDuplicates` option in `updateTextFile` (#18)
- feat: `createFileFromWebTemplate` no longer requires strict HTTP `200` response code follows (up to 5) redirects (#19)
- feat: optimized bundle size by emitting `magicast` and `yaml` parsers as separate lazy-loaded chunks (#1)
- fix: improved object handling in `updateJsonFile` (#20)
- fix: use `accessSync` in `resolvePackagePath`
- fix: clearer error message when target file is not found
- docs: included latest additions and changes
- docs: updated JSDocs and README wording
- tests: added Vitest coverage reports and increased coverage to effectively 100% (#9)
- build: bump deps (`vite`, `vitest`, `magicast`, `yaml`, `typescript`, `@types/node`)

## 0.3.6

`2026-06-02`

- feat: new `removeFromTextFile` function to delete lines from text files
- build: bump deps (`vite`, `vite-plugin-dts`, `vitest`, `magicast`, `@types/node`)
- chore: some internal adjustments of project settings

## 0.3.5

`2025-10-28`

- feat: allow partial and regex matching in `hasText` checker (#14)
- build: bump deps (`vite`, `vitest`, `magicast`, `@types/node`)

## 0.3.4

`2025-10-08`

- feat: new `getPackageManager` checker for detecting current package manager (#13)
- fix: rename `fileExists` to `pathExists` for better clarity (#12)

## 0.3.3

`2025-10-02`

- fix: remove forgetten console log in path checker
- docs: fixed couple of typos
- build: bump deps (`vite`, `typescript`, `@types/node`)

## 0.3.2

`2025-10-01`

- feat: new `fileExists` function to check for file existence (#11)

## 0.3.1

`2025-09-30`

- feat: new `hasJsonKey` function to check for key existence in JSONs
- feat: new `hasText` function to check for row existence in text files
- fix: minor refinement of exported functions' JSDocs

## 0.3.0

`2025-09-29`

- feat: new `removeFromJsonFile` function to delete keys from JSONs (#7)
- feat: new `deletePath` function to delete given path within CWD (#7)
- feat: restrict paths in all file-manipulation functions to be within CWD (#8)
- fix: allow creating files in non-existent paths (#6)
- fix: add explicit file-existence guard into `updateConfigFile`

## 0.2.8

`2025-09-21`

- feat: improve input handling in `updateJsonFile` (#4)
- docs: added info about proxied objects restriction in `updateConfigFile` (#3)

## 0.2.7

`2025-09-17`

- fix: do not resolve promptUser to false upon ctrl+c (#2)

### 0.2.6

`2025-09-14`

- feat: improved `promptUser` function - accepts more variants of 'yes' responses and allows passing in custom input/output streams
- fix: `createFileFromTemplate` and `createFileFromWebTemplate` now throw an error if creating new file fails
- docs: exported methods got proper JSDoc comments
- build: fresh `pnpm build` is now ensured prior to publishing new version of the package

### 0.2.5

`2025-09-13`

- feat: new `getEnvValue` util function to read values from `.env` files
- feat: allow custom prompt questions in file-manipulation functions

### 0.2.4

`2025-09-11`

- fix: corrected `showMessage` and `showError` export

### 0.2.3

`2025-09-11`

- feat: new `showMessage` and `showError` terminal helpers

### 0.2.2

`2025-09-10`

- feat: new `createFileWebFromTemplate` function for creating files from web templates

### 0.2.1

`2025-09-04`

- feat: new `parseQualifiedPath` and `resolvePackagePath` utils exposed
- refactor: re-organized internal structure
- refactor: improved error handling logic
- docs: CHANGELOG added
- tests: many more new tests added (currently 48)

### 0.2.0

`2025-09-01`

- new function `updateConfigFile` - merge new configuration sub-object into existing one
- improved logic and stability of existing functions
- fixed build and runtime setup
- basic test suites for all functions

### 0.1.0

`2025-08-23`

- initial release
- available functions:
  - `createFileFromTemplate` - copy template to given path
  - `promptUser` - prompt user for input
  - `updateJsonFile` - update a JSON file with new keys/values
  - `updateTextFile` - update a text file with new lines
