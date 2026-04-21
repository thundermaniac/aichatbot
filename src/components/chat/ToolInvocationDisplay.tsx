"use client";

import { Loader2 } from "lucide-react";
import type { ToolInvocation } from "ai";

function getLabel(toolName: string, args: Record<string, unknown>): string {
  if (toolName === "str_replace_editor") {
    const path = (args.path as string) ?? "";
    switch (args.command) {
      case "create":
        return `Creating file: ${path}`;
      case "str_replace":
      case "insert":
        return `Editing file: ${path}`;
      case "view":
        return `Reading file: ${path}`;
      case "undo_edit":
        return `Undoing edit: ${path}`;
    }
  }

  if (toolName === "file_manager") {
    const path = (args.path as string) ?? "";
    switch (args.command) {
      case "rename":
        return `Renaming: ${path}`;
      case "delete":
        return `Deleting file: ${path}`;
    }
  }

  return toolName;
}

interface Props {
  toolInvocation: ToolInvocation;
}

export function ToolInvocationDisplay({ toolInvocation }: Props) {
  const { toolName, args, state } = toolInvocation;
  const isDone = state === "result" && "result" in toolInvocation && toolInvocation.result;
  const label = getLabel(toolName, (args as Record<string, unknown>) ?? {});

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isDone ? (
        <>
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span className="text-neutral-700">{label}</span>
        </>
      ) : (
        <>
          <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
          <span className="text-neutral-700">{label}</span>
        </>
      )}
    </div>
  );
}
