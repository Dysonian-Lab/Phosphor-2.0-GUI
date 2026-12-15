# Client Identity Record

## Current bundled client

- Binary: `src-tauri/binaries/proxmark3/proxmark3.exe`
- SHA-256: `99487c5c4c3d310bceeb0d45d06e08f987879e82639a72c8dd047f2807267d36`
- SHA-256 prefix (recorded): `99487C5C4C3D` (`src-tauri/src/logging.rs:44`, `VERIFIED_CLIENT_SHA256_PREFIX`)
- Capabilities version required: `11` (`src-tauri/src/logging.rs:46-47`, `REQUIRED_CAPABILITIES_VERSION`)
- Identity: proxmark3 commit `dc0110c29d320e04b37ea436ee2924901407ae72` (v4.23346 Frosty Lemon), platform `PM3ICOPYX`, defines `ICOPYX` + `XC3`, companion profile (lab-401 fpga patch `pm3_client_icopyx_xc3.patch` only; no EOR marker, no INPLACE suppression, no 14a diagnostic). Built 2026-12-14 with `make PLATFORM=PM3ICOPYX -j1 client` in ProxSpace.
- Old bundled client identity: unknown (hash `f7ba073e30f6370c9daf37ab4b3e69167c530aa8b02bf65c9ef43369ec1af9f2`); backed up outside the repo.
- Hardware gate (hw version against iCopy-X v1.1.8 in PC mode and standalone PM3): **not tested yet**.

## Documentation vs. device firmware

- Docs currently state iCopy-X **v1.1.6** (README.md, RELEASE_NOTES.md).
- Device firmware in the field is **v1.1.8**.

## Notes

- Transport uses a fresh process per command (`proxmark3.exe -p <port> -f -c <cmd>`); completion is process exit, not an end-of-response marker. No parser depends on an EOR marker.
- Companion profile accepts INPLACE spinner output reaching the parsers; `strip_ansi` now normalizes lone `\r` to `\n` so line-anchored regexes (e.g. `STANDALONE_RAW_RE`, `OS_VERSION_RE`) survive spinner-glued output.
