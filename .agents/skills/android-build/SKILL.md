---
name: android-build
description: Use when building, packaging, inspecting, or preparing an Unreal Engine Android development or release build for this project.
---

# Android build workflow

Follow `apps/team-dashboard/local-playbook/11-android-build.md` and the relevant RuStore release playbook when publication is in scope. This skill is for local build/verification procedures only; it does not authorize publishing or contacting people.

1. Confirm requested target, configuration, version, output path, and whether this is a development, test, or store package.
2. Inspect the actual project configuration and current git state. Preserve local edits and secrets; do not overwrite unrelated artifacts.
   For an update on a connected device, check the installed package, version and signing certificate against existing APKs and authorized local signing keys before packaging. Reuse an up-to-date build when only the signature must change. Install as an update and verify the installed version.
3. Use the documented UE 5.5 build/package command. Capture full log and exit code, then verify the resulting APK/AAB file exists and inspect required metadata.
4. Keep QA independent. Do not self-attest as QA or merge into `master` without the independent QA gate.
5. Report command, log, exit code, output path/size, metadata checked, and any unverified steps.
