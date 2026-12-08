---
name: blender-asset
description: Use when modeling, editing, validating, animating, exporting, or preparing a Blender asset for Unreal Engine.
---

# Blender asset workflow

Use only for `modeler-3d`. Read the current `context/modeler-3d/context.md` block, the asset brief, relevant asset documentation, and `apps/team-dashboard/local-playbook/30-blender.md` or `31-tripo.md` as applicable.

1. Confirm the requested source asset, output path, style source, UE target format, and budgets. Ask `game-lead` for missing product decisions or numeric budgets.
2. Inspect the real Blender scene/files before modifying anything. Blender MCP is exclusive to this role; serialize all access to its single-client socket.
3. Perform the requested work and export to the specified path. Verify the exported file exists and inspect relevant properties/round-trip evidence when required by the brief.
4. Report exact output paths, format, dimensions/poly/material data when relevant, verification evidence, assumptions, and limitations to `game-lead`.

Never claim export or completion from an instruction, script, or MCP request alone; verify the resulting artifact.

For character clothing, use the [armor modeling workflow and approved bandit jacket example](../mobile-game-armor/SKILL.md). Work from an approved visual reference, keep the editable master, and compare the simplified copy from the same camera and in the game's existing poses.
