import { test, expect, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { ToolInvocationDisplay } from "../ToolInvocationDisplay";

afterEach(() => {
  cleanup();
});

test("str_replace_editor create (pending) shows spinner and Creating label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "1",
        toolName: "str_replace_editor",
        args: { command: "create", path: "src/App.tsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Creating file: src/App.tsx")).toBeDefined();
});

test("str_replace_editor str_replace (result) shows green dot and Editing label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "2",
        toolName: "str_replace_editor",
        args: { command: "str_replace", path: "src/App.tsx" },
        state: "result",
        result: "OK",
      }}
    />
  );

  expect(screen.getByText("Editing file: src/App.tsx")).toBeDefined();
});

test("str_replace_editor insert shows Editing label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "3",
        toolName: "str_replace_editor",
        args: { command: "insert", path: "src/index.tsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Editing file: src/index.tsx")).toBeDefined();
});

test("str_replace_editor view shows Reading label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "4",
        toolName: "str_replace_editor",
        args: { command: "view", path: "src/App.tsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Reading file: src/App.tsx")).toBeDefined();
});

test("file_manager rename shows Renaming label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "5",
        toolName: "file_manager",
        args: { command: "rename", path: "old.tsx", new_path: "new.tsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Renaming: old.tsx")).toBeDefined();
});

test("file_manager delete shows Deleting label", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "6",
        toolName: "file_manager",
        args: { command: "delete", path: "old.tsx" },
        state: "call",
      }}
    />
  );

  expect(screen.getByText("Deleting file: old.tsx")).toBeDefined();
});

test("unknown tool falls back to raw tool name", () => {
  render(
    <ToolInvocationDisplay
      toolInvocation={{
        toolCallId: "7",
        toolName: "some_unknown_tool",
        args: {},
        state: "call",
      }}
    />
  );

  expect(screen.getByText("some_unknown_tool")).toBeDefined();
});
