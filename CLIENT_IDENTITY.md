# Client Identity Record

## Current bundled client

- Binary: `src-tauri/binaries/proxmark3/proxmark3.exe`
- Size: 7,748,900 bytes
- SHA-256: `f7ba073e30f6370c9daf37ab4b3e69167c530aa8b02bf65c9ef43369ec1af9f2`
- SHA-256 prefix (recorded): `F7BA073E30F6` (`src-tauri/src/logging.rs:44`, `VERIFIED_CLIENT_SHA256_PREFIX`)
- Capabilities version required: `11` (`src-tauri/src/logging.rs:46-47`, `REQUIRED_CAPABILITIES_VERSION`)
- Exact identity beyond the SHA-256 prefix and `CAPABILITIES_VERSION 11` is **unknown**. No commit hash or build-platform/define identification is recoverable from the binary or the repo.

## Documentation vs. device firmware

- Docs currently state iCopy-X **v1.1.6** (README.md, RELEASE_NOTES.md).
- Device firmware in the field is **v1.1.8**.
- `VERIFIED_CLIENT_SHA256_PREFIX` is **not** modified by this record; no binary is swapped.

## Planned replacement client (built outside this repo)

- Source commit: `dc0110c29d320e04b37ea436ee2924901407ae72` (v4.23346)
- Platform: `PM3ICOPYX`
- Defines: `ICOPYX` + `XC3`
- Patch profile: companion (fpga patch group only) — no response-delimiter (EOR) marker, no pipe-progress (INPLACE suppression)
- FPGA image: `fpga_icopyx_hf` (3s100evq100), embedded in `fullimage.elf`

## Notes

- Transport uses a fresh process per command (`proxmark3.exe -p <port> -f -c <cmd>`); completion is process exit, not an end-of-response marker. No parser depends on an EOR marker.
- Companion profile accepts INPLACE spinner output reaching the parsers; `strip_ansi` now normalizes lone `\r` to `\n` so line-anchored regexes (e.g. `STANDALONE_RAW_RE`, `OS_VERSION_RE`) survive spinner-glued output.
