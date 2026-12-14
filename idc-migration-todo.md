# IDC Migration: OHIF v3.12.14 → v3.13.12

This document tracks the migration status and documents all IDC-specific changes on top of OHIF upstream.

---

## Migration Status Summary

| Category | Status |
|----------|--------|
| IDC Extension | ✅ Migrated |
| SRPointTool | ✅ Preserved; #6335 merged upstream, waiting for the sync (labels and tool groups in #6420, open) |
| Mode Selector | ✅ Preserved + PR open |
| MergeDataSource | ✅ Enhanced; #6331 merged upstream in a different form, waiting for the sync |
| Instance Annotations | ✅ Preserved |
| Deploy Scripts | ✅ Updated |
| Patches | ✅ Updated for CS3D 5.6.8 |
| Config Format | ✅ Migrated |
| GCP Extension | ✅ Updated for OHIF 3.13 |
| GCP Mode | ✅ Updated for OHIF 3.13 |
| SEG Loading | ✅ Buffer-based fallback; #6333 merged upstream in a different form, waiting for the sync |
| Study List Workflows | ✅ Fixed for servers without ModalitiesInStudy + PR open |
| SR Visibility / Editing Controls | ✅ Fixed in IDC + PRs open |
| DICOM Tag Browser | 🟡 Show-all search + item collapse fix in IDC PR ImagingDataCommons/ViewersV3#158; collapse fix PR open upstream |

---

## Upstream PRs Opened During Migration

### OHIF Viewers PRs

| PR | Title | Status | Description |
|----|-------|--------|-------------|
| [#5987](https://github.com/OHIF/Viewers/pull/5987) | feat(Mode): Add mode selector | 🟡 OPEN | ToolbarModeSelector component for switching modes |
| [#6331](https://github.com/OHIF/Viewers/pull/6331) | fix(MergeDataSource): improve series-to-datasource routing for merged sources | 🟢 MERGED (2026-12-11, not in a release tag yet; after v3.14.0-beta.141) | Source of each series kept as `dataSourceName` in `DicomMetadataStore`; first configured source wins. Differs from the IDC version, see §4 |
| [#6333](https://github.com/OHIF/Viewers/pull/6333) | fix(seg): take PerFrameFunctionalGroupsSequence from the Part 10 prefetch when the metadata has none | 🟢 MERGED (2026-12-11, first in v3.14.0-beta.141) | Sequence taken from the Part 10 prefetch; no bulk data fetch, no second fetch. Differs from the IDC version, see §6 |
| [#6335](https://github.com/OHIF/Viewers/pull/6335) | feat(cornerstone-dicom-sr): add SRPoint tool for DICOM SR point annotations | 🟢 MERGED (2026-11-11, first in v3.14.0-beta.75) | SRPointTool for DICOM SR point annotations |
| [#6419](https://github.com/OHIF/Viewers/pull/6419) | fix(worklist): show launch workflows when the server omits modalities | 🟡 OPEN | Study list workflows when ModalitiesInStudy is missing (IDC: ImagingDataCommons/ViewersV3#164) |
| [#6353](https://github.com/OHIF/Viewers/pull/6353) | fix(ui): respect panelMeasurement.disableEditing in MeasurementsMenu | 🟡 OPEN | Hide delete/actions when measurement editing is disabled (IDC: ImagingDataCommons/ViewersV3#154) |
| [#6420](https://github.com/OHIF/Viewers/pull/6420) | fix(cornerstone-dicom-sr): show SR finding labels and draw SR points as crosses | 🟡 OPEN (on master; #6335 merged) | SR finding labels, cross previews for SR points, SRPoint / SRRectangleROI in mode tool groups (rest of #5858) |
| [#6354](https://github.com/OHIF/Viewers/pull/6354) | fix(sr): improve SR annotation visibility toggle | 🟡 OPEN | Visibility toggle for SR preview annotations (IDC: ImagingDataCommons/ViewersV3#154) |
| [#6421](https://github.com/OHIF/Viewers/pull/6421) | fix(DicomTagBrowser): collapse sequence items with all their tags | 🟡 OPEN | Collapsing an "Item #n" row now hides its tags (IDC: ImagingDataCommons/ViewersV3#158) |
| [#6547](https://github.com/OHIF/Viewers/pull/6547) | fix(measurements): hide the area placeholder of SR ROIs whose stats are not computed yet | 🟡 OPEN (cherry-picked into IDC) | No "0" area on SR rows whose box has not been viewed yet (IDC: ImagingDataCommons/ViewersV3#170) |
| [#5858](https://github.com/OHIF/Viewers/pull/5858) | fix: Add SRPoint and SRRectangleROI sub-types | 🔴 CLOSED (2026-11-11) | Original SR sub-types PR. Replaced by #6335 (SRPoint tool) and #6420 (SR finding labels, point preview crosses, SR sub-types in tool groups) |

Not tracked here: #6392 and #6393 are upstream-only fixes that the IDC fork does not carry.

### Upstream PR Health (checked 2026-11-11; merge states updated 2026-12-11)

On 2026-11-11 all open OHIF PRs above merged cleanly into OHIF `master` and passed master's lint and React Compiler gates. Every one of them was brought up to date with `master` (or opened on it); at the time of that check no CI job had failed, and Playwright was still running on most of them. Since then #6335 (2026-11-11), #6333 and #6331 (both 2026-12-11) and CS3D #2856 (2026-11-26) have merged. The review states of the open PRs were rechecked on 2026-12-11; CI was not.

| PR | Review | Notes |
|----|--------|-------|
| #5987 | Changes requested (2026-04-29) | Up to date with master; all CI green, including the build and the Netlify preview that were failing before (`preserveKeys` import). `ToolbarModeSelector` moved to React 19 / React Compiler rules; series-search modality fallback added. Next: re-request review from the reviewer who requested changes |
| #6353, #6354 | Review required | Up to date with master on 2026-11-11; no CI failures, Playwright rerunning |
| #6331, #6333 | Merged 2026-12-11 | Both merged in a reworked form; see §4 and §6 for what changes at the sync |
| #6335 | Merged 2026-11-11 | First in v3.14.0-beta.75 |
| #6419 | Review required | Opened 2026-11-11 on current master |
| #6420 | Review required | Opened 2026-11-11, stacked on #6335; #6335 has merged and #6420 targets master. Playwright SR preview screenshots may need updating |
| #6421 | Review required | Opened 2026-11-11 on current master; tag browser item collapse fix only (the show-all search from IDC #158 is not offered upstream yet) |
| #5858 | Closed | Replaced by #6335 and #6420 |
| CS3D #2856 | Merged 2026-11-26 | Not ours (author: daker); first in CS3D v5.20.0. IDC keeps `@cornerstonejs__core.patch` while on 5.6.8 |

### Cornerstone3D PRs

| PR | Title | Status | Description |
|----|-------|--------|-------------|
| [#2856](https://github.com/cornerstonejs/cornerstone3D/pull/2856) | feat(voi): VOI LUT Function and VOI LUT Sequence support | 🟢 MERGED (2026-11-26, first in v5.20.0) | VOI LUT validation - IDC keeps the patch while on 5.6.8 |
| [#2882](https://github.com/cornerstonejs/cornerstone3D/pull/2882) | fix(adapters): Index segments by SegmentNumber | 🟢 MERGED (2026-09-01, first in v5.8.7) | LABELMAP support - IDC keeps the patch while on 5.6.8 |
| [#2963](https://github.com/cornerstonejs/cornerstone3D/pull/2963) | fix(adapters): add null checks for PerFrameFunctionalGroupsSequence | 🔴 CLOSED | Replaced by the buffer-based loader approach, which upstream in turn replaced with the Part 10 prefetch fix in OHIF #6333 |

---

## IDC Patches (Cornerstone3D)

Located in `patches/` directory:

### `@cornerstonejs__core.patch`
- **Purpose:** VOI LUT function validation
- **Upstream PR:** [CS3D #2856](https://github.com/cornerstonejs/cornerstone3D/pull/2856)
- **What it does:** Validates VOI LUT function values and falls back to LINEAR for invalid/undefined values
- **Remove when:** IDC moves to Cornerstone3D v5.20.0 or later (PR #2856 merged 2026-11-26)

### `@cornerstonejs__adapters.patch`
- **Purpose:** Index segments by SegmentNumber for LABELMAP support
- **Upstream PR:** [CS3D #2882](https://github.com/cornerstonejs/cornerstone3D/pull/2882)
- **What it does:** Fixes segment color mapping for LABELMAP segmentations where SegmentNumber may start at 0 or have gaps
- **Remove when:** IDC moves to Cornerstone3D v5.8.7 or later (PR #2882 merged 2026-09-01)

### SEG PerFrameFunctionalGroupsSequence Fallback
- **Location:** `extensions/cornerstone-dicom-seg/src/getSopClassHandlerModule.ts`
- **Upstream PR:** [OHIF #6333](https://github.com/OHIF/Viewers/pull/6333)
- **Purpose:** Handle SEG files where PerFrameFunctionalGroupsSequence is missing or available via bulk data
- **Loading strategy (in order of preference):**
  1. Inline metadata - If `PerFrameFunctionalGroupsSequence` is present as array → metadata-based loader
  2. Bulk data - If `PerFrameFunctionalGroupsSequence` has `BulkDataURI` → fetch bulk data, then metadata-based loader
  3. Full Part 10 - If bulk data unavailable or fails → buffer-based loader (full DICOM file)
- **Why not a patch:** Implemented in OHIF code, not Cornerstone3D
- **Upstream version (merged 2026-12-11, first in v3.14.0-beta.141):** different from the IDC code above. When the metadata has no items of the sequence, the SEG handler runs the Part 10 prefetch (also when `loadMultiframeAsPart10` is off in the customization), copies the sequence from the prefetch's `naturalized` metadata onto the instance, and then runs the usual metadata-based loader with the same parser type. There is no bulk data step and no second fetch. When the sequence is still missing (`loadMultiframeAsPart10: false` in the data source, or a failed fetch), the load fails with an error that names the sequence. New helper: `src/utils/hasPerFrameFunctionalGroups.ts`.
- **Remove when:** the fork is synced with upstream; take upstream's `_loadSegments` in place of the IDC block, not a merge of the two

---

## Complete IDC Fork Delta (vs Upstream)

### 1. IDC Extension (`extensions/idc/`)
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `src/index.tsx` | Extension entry point |
| `src/DownloadStudySeriesDialog.tsx` | idc-index download dialog |
| `src/instanceAnnotations/InstanceAnnotationsOverlay.tsx` | Qualitative SR annotations overlay |
| `src/instanceAnnotations/extractInstanceAnnotations.ts` | TID 1500/1501 annotation extraction |
| `src/instanceAnnotations/instanceAnnotationStore.ts` | Annotation state management |
| `src/instanceAnnotations/registerInstanceAnnotations.tsx` | Registration with OHIF |
| `src/instanceAnnotations/constants.ts` | Annotation constants |

### 2. ToolbarModeSelector (`extensions/default/`)
**Status:** PR [#5987](https://github.com/OHIF/Viewers/pull/5987) open

| File | Purpose |
|------|---------|
| `src/Toolbar/ToolbarModeSelector.tsx` | Mode switching UI component |
| `src/utils/modeSelectorUtils.ts` | Mode validation and navigation utilities |
| `src/utils/modeSelectorUtils.test.ts` | Tests |
| `src/customizations/modeSelectorCustomization.ts` | Customization config |
| `src/customizations/modeSelectorCustomization.types.ts` | TypeScript types |
| `src/getToolbarModule.tsx` | Toolbar registration (modified) |
| `src/getHangingProtocolModule.js` | HP module (modified) |

**IDC follow-ups to #5987:**

- (Now also in #5987.) The OHIF 3.13 upgrade (ImagingDataCommons/ViewersV3#140) dropped `'Mode'` from the primary toolbar sections when toolbar layouts moved into customization packs. ImagingDataCommons/ViewersV3#163 restored it in:
  - `extensions/cornerstone/src/customizations/toolbarButtonsCustomization.ts` (basic / longitudinal)
  - `extensions/cornerstone/src/customizations/segmentationToolbarCustomization.ts`
  - `extensions/tmtv/src/customizations/toolbarCustomization.ts`
  - `modes/basic-test-mode/src/index.ts`

  #5987 adds `'Mode'` to the same primary sections, so these IDC entries go away with the sync.
- (Now also in #5987.) Mode validity when the server omits `ModalitiesInStudy` (ImagingDataCommons/ViewersV3#166): `resolveStudyModalities` in `src/utils/modeSelectorUtils.ts` uses the union of series already loaded in `DicomMetadataStore` and the series search. Before, with lazy study loading it saw only the first loaded series and disabled TMTV for PET/CT studies. #5987 has the same fallback since 2026-11-11.
- (IDC only.) The selector icon changed from `icon-list-view` to a new `icon-mode-switch`, because the old one looked like the DICOM tag browser icon (review comment on #5987). Files: `platform/ui-next/src/components/Icons/Sources/ModeSwitch.tsx`, `platform/ui-next/src/components/Icons/Icons.tsx`, `extensions/default/src/Toolbar/ToolbarModeSelector.tsx`. #5987 still uses `icon-list-view`.

### 3. SRPointTool and SR Finding Labels (`extensions/cornerstone-dicom-sr/`, `modes/`)
**Status:** PR [#6335](https://github.com/OHIF/Viewers/pull/6335) merged 2026-11-11 (first in v3.14.0-beta.75), waiting for the sync; [#6420](https://github.com/OHIF/Viewers/pull/6420) open for the rest

| File | Purpose | Upstream PR |
|------|---------|-------------|
| `src/tools/SRPointTool.ts` | Cross marker rendering for SR points | #6335 |
| `src/tools/toolNames.ts` | Added SRPoint (modified) | #6335 |
| `src/utils/srToolGetTextLines.ts` | SR-specific text line generation | #6335 |
| `src/utils/getLabelForSRMeasurement.js` | Label extraction from SR measurements | #6335 |
| `src/init.ts` | Tool registration (modified) | #6335 |
| `src/utils/getLabelFromDCMJSImportedToolData.js` | Fall back to the coded Finding's CodeMeaning (modified) | #6420 |
| `src/utils/addSRAnnotation.ts` | Preview label from getLabelForSRMeasurement; preview is locked (modified) | #6420 |
| `src/tools/DICOMSRDisplayTool.ts` | Cross rendering for preview points, finding label in the text box (modified) | #6420 |
| `src/getSopClassHandlerModule.ts` | Keep Finding / Finding Site concepts; finding site label (modified) | #6420 |
| `modes/basic`, `modes/basic-test-mode`, `modes/usAnnotation` `initToolGroups` | SRPoint / SRRectangleROI in the default, SR and MPR tool groups | #6420 |

### 4. MergeDataSource Enhancements (`extensions/default/`)
**Status:** PR [#6331](https://github.com/OHIF/Viewers/pull/6331) merged 2026-12-11 in a reworked form, waiting for the sync (not in a release tag yet; merged after v3.14.0-beta.141)

| File | Purpose |
|------|---------|
| `src/MergeDataSource/index.ts` | seriesSourceMap + retrieve.series.metadata handler |
| `src/DicomWebDataSource/index.ts` | Minor modification |
| `src/DicomWebDataSource/qido.js` | Minor modification |

**Upstream version differs from IDC's.** The merged #6331 drops the module-level `seriesSourceMap`, the "last wins" rule and the use of `RetrieveAETitle` for routing. Instead:

- The source of each series is recorded as `dataSourceName` on the `DicomMetadataStore` series, and image IDs, bulk data and the frame prefetch use that source.
- The sources are called in the configured order (`defaultDataSourceName` first, then `dataSourceNames`). The first source that has a series keeps it, and the lazy-load entries of the later sources for that series are dropped.
- A source that throws no longer stops the others; the study opens with the series of the other sources.

**Behavior change for IDC at the sync:** the IDC configs (`platform/app/public/config/idc.js`, `idc-assets/app-config-template.js`) set `defaultDataSourceName: 'idc-dicomweb'` and `dataSourceNames: ['idc-dicomweb', 'gcp']`. Today a series found in both IDC and the user's GCP store loads from `gcp` (last wins), on purpose: the IDC code notes that the default source (IDC) may return metadata for series it cannot serve. After the sync it loads from `idc-dicomweb`. Reordering `dataSourceNames` alone does not change this, because upstream always puts `defaultDataSourceName` first. Before the sync, decide whether IDC-first is acceptable; if GCP must win, that needs `defaultDataSourceName: 'gcp'` (check what else the default source drives, such as the study search) or a follow-up upstream change.

#6331 touches only `MergeDataSource/index.ts` (with a test) and the docs, so check whether the IDC changes in `DicomWebDataSource/index.ts` and `qido.js` are still needed after the sync.

### 5. Measurement Service Mappings (`extensions/cornerstone/`)
**Status:** Part of SRPointTool PR #6335 (merged), waiting for the sync

| File | Purpose |
|------|---------|
| `src/initMeasurementService.ts` | SRPoint/SRRectangleROI mappings |
| `src/utils/measurementServiceMappings/constants/supportedTools.js` | Added SRPoint, SRRectangleROI |
| `src/utils/measurementServiceMappings/measurementServiceMappingsFactory.ts` | Type mappings |
| `src/utils/measurementServiceMappings/utils/withFindingOnlyDisplayText.ts` | SRPoint / SRRectangleROI rows show the finding only, no stats (IDC only for now; ImagingDataCommons/ViewersV3#170) |
| `src/utils/measurementServiceMappings/utils/getAreaDisplayText.ts` and the ROI mappings | No "0" area before stats are computed (cherry-pick of #6547) |

### 6. SEG Loading Fallback (`extensions/cornerstone-dicom-seg/`)
**Status:** PR [#6333](https://github.com/OHIF/Viewers/pull/6333) merged 2026-12-11 (first in v3.14.0-beta.141) in a reworked form, waiting for the sync

| File | Purpose |
|------|---------|
| `src/getSopClassHandlerModule.ts` | PerFrameFunctionalGroupsSequence detection + bulk data fetch + buffer-based loader fallback |

The IDC code is the first version of #6333; upstream replaced it (see "SEG PerFrameFunctionalGroupsSequence Fallback" above). Until the sync, a SEG whose metadata has no PerFrameFunctionalGroupsSequence takes the IDC path: a bulk data request when the server gives a `BulkDataURI`, otherwise the full Part 10 file through `createFromDICOMSegBuffer`, which is called without the parser type that `getSegmentationParserType` picks for labelmap SEGs. A backport of the merged fix was considered on 2026-12-11 and left for the sync.

### 7. Platform Core Changes (`platform/core/`)
**Status:** May need review for upstreaming

| File | Purpose |
|------|---------|
| `src/services/HangingProtocolService/HangingProtocolService.ts` | HP customization additions |
| `src/services/ToolBarService/ToolbarService.ts` | Minor change |
| `src/types/HangingProtocol.ts` | Type additions |

### 8. Internationalization (`platform/i18n/`)
**Status:** Part of ToolbarModeSelector PR

| File | Purpose |
|------|---------|
| `src/locales/en-US/ToolbarModeSelector.json` | English translations |
| `src/locales/en-US/EncapsulatedDocument.json` | Document translations |
| `src/locales/fr/ToolbarModeSelector.json` | French translations |
| `src/locales/nl/ToolbarModeSelector.json` | Dutch translations |
| `src/locales/zh/ToolbarModeSelector.json` | Chinese translations |
| `src/locales/test-LNG/ToolbarModeSelector.json` | Test translations |

### 9. IDC Assets & Branding (`idc-assets/`)
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `IDC-Logo-WHITE.svg` | IDC logo |
| `app-config-template.js` | Config template for deployment |
| `favicon-nci-16x16.png` | NCI favicon |
| `favicon-nci-32x32.png` | NCI favicon |
| `favicon-nci.ico` | NCI favicon |
| `viewer_deployment_config.txt` | Deployment config |

### 10. IDC Deployment Scripts (`idc-deploy-shell/`)
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `buildViewer.sh` | Build script (pnpm, rspack) |
| `buildLoadBalancer.sh` | Load balancer setup |
| `cloudCopy.sh` | GCP cloud copy |
| `gcloud_authenticate.sh` | GCP authentication |
| `install-deps.sh` | Dependency installation (Node 24, pnpm) |
| `prepare_config.sh` | Config preparation |
| `pull_config.sh` | Config pulling |
| `killPing.sh` | Utility script |
| `pingJob.sh` | Utility script |

### 11. IDC Configurations (`platform/app/`)
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `public/config/idc.js` | Main IDC configuration |
| `public/config/default.js` | Modified default config |
| `public/config/dev.js` | Modified dev config |
| `public/assets/idc.svg` | IDC logo in app |
| `pluginConfig.json` | Includes IDC extension + GCP packages |
| `package.json` | GCP package dependencies |

### 12. CI/CD Changes (`.circleci/`, `.github/`)
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `.circleci/config.yml` | IDC CircleCI deployment to GCP |
| `.github/workflows/github-release.yml` | GitHub release workflow |
| `.github/workflows/playwright.yml` | Fork-safe Playwright config |
| `.github/.dependabot.yaml` | Dependabot config |

### 13. Build Configuration
**Status:** IDC-specific, keep in fork

| File | Purpose |
|------|---------|
| `pnpm-workspace.yaml` | GCP package refs + patches |
| `.npmrc` | npm configuration |
| `.webpack/resolveConfig.js` | Resolve config |
| `.webpack/rules/transpileJavaScript.js` | GCP packages transpilation |
| `.webpack/webpack.base.js` | Webpack base config |
| `Dockerfile` | Container config |

### 14. Mode Customizations
**Status:** IDC-specific toolbar changes

| File | Purpose |
|------|---------|
| `modes/basic/src/initToolGroups.ts` | Tool group customization |
| `modes/basic-dev-mode/src/index.ts` | Dev mode config |
| `modes/basic-dev-mode/src/toolbarButtons.ts` | Toolbar buttons |
| `modes/basic-test-mode/src/initToolGroups.ts` | Test mode tool groups |
| `modes/usAnnotation/src/initToolGroups.js` | US annotation tool groups |
| `modes/usAnnotation/src/index.ts` | US annotation mode |

### 15. Study List Workflows Without ModalitiesInStudy (`platform/ui-next/`, `platform/app/`)
**Status:** IDC fix in ImagingDataCommons/ViewersV3#164; upstream PR [#6419](https://github.com/OHIF/Viewers/pull/6419) open

Google Healthcare DICOMweb does not return `ModalitiesInStudy`, so the new study list hid every workflow (empty "Launch workflow", empty row menu, double-click did nothing).

| File | Purpose |
|------|---------|
| `platform/ui-next/src/components/StudyList/components/WorkflowsProvider.tsx` | Treat empty modalities as unknown instead of not applicable |
| `platform/app/src/routes/WorkList/SidePanelPreview.tsx` | Derive the selected study's modalities from its fetched series |

Note: the IDC version uses `React.useMemo` in `SidePanelPreview.tsx`; the upstream version is a plain expression because upstream builds with the React Compiler, which disallows adding `useMemo`.

---

### 16. SR Visibility and Editing Controls (`extensions/cornerstone/`, `extensions/cornerstone-dicom-sr/`)
**Status:** IDC fix in ImagingDataCommons/ViewersV3#154; upstream PRs [#6353](https://github.com/OHIF/Viewers/pull/6353) and [#6354](https://github.com/OHIF/Viewers/pull/6354) open

| File | Purpose | Upstream PR |
|------|---------|-------------|
| `extensions/cornerstone/src/components/MeasurementsMenu.tsx` | Respect `panelMeasurement.disableEditing` | #6353 |
| `extensions/cornerstone/src/commandsModule.ts` | `toggleVisibilityMeasurement` handles SR preview annotations | #6354 |
| `extensions/cornerstone-dicom-sr/src/tools/DICOMSRDisplayTool.ts` | Skip hidden annotations when rendering | #6354 |
| `extensions/cornerstone-dicom-sr/src/tools/modules/dicomSRModule.js` | `clearTrackingUniqueIdentifiersForElement` | #6354 |
| `platform/app/public/config/*.js`, `idc-assets/app-config-template.js` | `onBeforeSRHydration` remaps Probe → SRPoint and RectangleROI → SRRectangleROI | IDC config |

### 17. DICOM Tag Browser (`extensions/default/src/DicomTagBrowser/`)
**Status:** IDC PR ImagingDataCommons/ViewersV3#158 open (issue ImagingDataCommons/ViewersV3#156); upstream PR [#6421](https://github.com/OHIF/Viewers/pull/6421) open for the collapse fix only

| File | Purpose | Upstream PR |
|------|---------|-------------|
| `DicomTagBrowser.tsx`, `DicomTagTable.tsx` | Show-all search mode with match highlighting and navigation | Not offered yet |
| `DicomTagBrowser.tsx` (`getFormattedRowsFromTags`), `getFormattedRowsFromTags.test.ts` | Item rows use their registered descendant list, so collapsing an "Item #n" hides its tags | #6421 |

---

## Verification Checklist

### Critical (Must Test Before Merge)

- [ ] **Segmentation Loading**
  - Test SEG files load correctly (especially from IDC static WADO)
  - Verify PerFrameFunctionalGroupsSequence fallback works
  - Verify LABELMAP segment color mapping works (adapters patch)
  - Test overlapping segmentations in MPR layout

- [ ] **SRPoint/SRRectangleROI Rendering**
  - Test with IDC SR annotation studies
  - Verify semantic labels display correctly (e.g., "Lesion")
  - Verify cross marker rendering for points

- [ ] **Instance Annotations (TID 1500/1501)**
  - Verify qualitative annotations render on viewport overlays
  - Check color mapping is correct per annotation value

### Standard Verification

- [ ] **GCP Data Source Merge**
  - Verify Google OAuth login works
  - Test `?gcp=projects/.../dicomStores/...` query param
  - Confirm both IDC and GCP series appear in merged view
  - Verify mode selector navigation works

- [ ] **Download Dialog**
  - Verify idc-index download commands display correctly

- [ ] **Build & Deploy**
  - CI/CD pipeline runs successfully
  - pnpm install + build completes
  - Node 24 compatibility confirmed

---

## Files Removed/Cleaned

| File | Reason |
|------|--------|
| `lerna-debug.log` | Debug file, should not be committed |
| `testdata` (submodule) | Removed submodule |
| `runtime.txt` | Removed Python runtime file |

---

## Post-Merge Actions

### When Upstream PRs Merge

1. **When #5987 (ToolbarModeSelector) merges:**
   - Sync fork with upstream
   - Remove IDC-specific ToolbarModeSelector files
   - Keep only i18n customizations if any
   - `'Mode'` in the primary toolbar sections (basic, segmentation, tmtv, basic-test) comes with #5987; drop the IDC entries in favor of upstream's
   - Keep the IDC `icon-mode-switch` icon unless upstream adopts a distinct icon
   - #5987 now carries the series-search modality fallback (IDC #166), so the IDC `resolveStudyModalities` can go with the rest of the mode selector files

2. **#6331 (MergeDataSource) merged 2026-12-11 (after v3.14.0-beta.141):** at the next sync
   - Take upstream's `MergeDataSource/index.ts` in place of the IDC version (no `seriesSourceMap`; `dataSourceName` on the series; first configured source wins)
   - Decide the source order first: with the current IDC configs, a series in both `idc-dicomweb` and `gcp` will load from `idc-dicomweb` (today `gcp` wins on purpose). Reordering `dataSourceNames` is not enough, since the default source always comes first. See §4
   - Check whether the IDC changes in `DicomWebDataSource/index.ts` and `qido.js` are still needed
   - Test the GCP merge (`?gcp=...`) with series in both sources, with a SEG from GCP, and with one source failing

3. **#6333 (SEG fallback) merged 2026-12-11 (first in v3.14.0-beta.141):** at the next sync
   - Take upstream's `_loadSegments` and `utils/hasPerFrameFunctionalGroups.ts`; drop the IDC bulk data and `createFromDICOMSegBuffer` fallback
   - Test a SEG whose metadata omits PerFrameFunctionalGroupsSequence (Google Healthcare): one Part 10 fetch, segments show

4. **#6335 (SRPointTool) merged 2026-11-11 (first in v3.14.0-beta.75); #6420 (SR finding labels) still open:**
   - At the next sync, remove the IDC-specific SRPoint files in favor of #6335's
   - Keep the label, preview and tool group changes until #6420 merges
   - Keep the `onBeforeSRHydration` remap in the IDC configs (it is configuration, not a code change)

5. **CS3D #2856 (VOI LUT) merged 2026-11-26, first released in v5.20.0:**
   - When IDC moves to Cornerstone3D v5.20.0 or later, remove `@cornerstonejs__core.patch`
   - Check that the patch has no other changes before removing it

6. **CS3D #2882 (LABELMAP) merged 2026-09-01, first released in v5.8.7:**
   - When IDC moves to Cornerstone3D v5.8.7 or later, remove `@cornerstonejs__adapters.patch`
   - Check that the patch has no other changes before removing it

7. **When #6419 (study list workflows without ModalitiesInStudy) merges:**
   - Sync fork with upstream
   - Drop the IDC changes in `WorkflowsProvider.tsx` and `SidePanelPreview.tsx` (ImagingDataCommons/ViewersV3#164) in favor of upstream's

8. **When #6353 (MeasurementsMenu disableEditing) merges:**
   - Sync fork with upstream
   - Drop the IDC `MeasurementsMenu.tsx` change

9. **When #6354 (SR visibility toggle) merges:**
   - Sync fork with upstream
   - Drop the IDC changes in `commandsModule.ts`, `DICOMSRDisplayTool.ts` and `dicomSRModule.js`
   - Keep the `onBeforeSRHydration` config entries; they are IDC configuration

10. **When #6421 (tag browser item collapse) merges:**
    - Sync fork with upstream
    - Drop the IDC copy of the `getFormattedRowsFromTags` fix and its test (from #158) in favor of upstream's
    - Keep the show-all search changes until they are offered and merged upstream

### Final Cleanup

- [ ] Remove this file after all items verified
- [ ] Update README if any workflow changes
- [ ] Tag release after successful deployment
