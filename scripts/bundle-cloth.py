#!/usr/bin/env python3
"""Bundle Canvas UI Cloth (vanilla) into lib/cloth.js without a Node toolchain."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CANVAS_UI = Path("/tmp/canvas-ui/src/lib")
OUT = ROOT / "lib" / "cloth.js"

SOURCES = [
    CANVAS_UI / "options.ts",
    CANVAS_UI / "rect-cache.ts",
    CANVAS_UI / "canvas-viewport.ts",
    CANVAS_UI / "html-in-canvas.ts",
    CANVAS_UI / "Cloth" / "ClothVanilla.ts",
]

PARAM_TYPE = re.compile(
    r"(?P<name>[A-Za-z_$][\w$]*)(?P<opt>\??):\s*[^,\n)]+"
)


def strip_block_types(text: str) -> str:
    out: list[str] = []
    skip = 0
    for line in text.splitlines():
        if skip:
            if line.strip() in ("};", "}"):
                skip = 0
            continue
        if line.startswith("import "):
            continue
        if re.match(r"^export (type|interface) ", line):
            skip = 1
            continue
        if re.match(r"^type ", line) and "{" in line:
            skip = 1
            continue
        if line.strip().startswith("export {"):
            continue
        out.append(line)
    return "\n".join(out)


def strip_line_types(line: str) -> str:
    line = re.sub(r"\bexport function\b", "function", line)
    line = re.sub(r"\bas const\b", "", line)
    line = re.sub(r"(\w+)!([.;,\]\)\s])", r"\1\2", line)
    line = re.sub(r"(\w+)!(\.|\[)", r"\1\2", line)

    if re.match(r"^\s*function\s+\w+\s*\(", line):
        line = re.sub(r"\):\s*[^({]+(?=\s*\{)", ")", line)
    line = re.sub(r"^\s*defaults: T,\s*$", "  defaults,", line)
    line = re.sub(r" for \(const key of Object\.keys\(options\) as \(keyof T\)\[\]\)", " for (const key of Object.keys(options))", line)
    return line


def strip_ts(text: str) -> str:
    text = strip_block_types(text)
    lines = [strip_line_types(ln) for ln in text.splitlines()]
    return "\n".join(lines)


def post_process(js: str) -> str:
    js = re.sub(r"function resolveOptions<[^>]+>\(", "function resolveOptions(", js)
    js = re.sub(r"options: Partial<T>,", "options,", js)
    js = re.sub(r"\): Partial<T> \{", ") {", js)
    js = re.sub(r"const resolved: Partial<T> = \{\};", "const resolved = {};", js)
    js = re.sub(r"const DEFAULTS: Required<ClothOptions> =", "const DEFAULTS =", js)
    js = re.sub(r"function createRectCache\(element: Element\)", "function createRectCache(element)", js)
    js = re.sub(r"const settle = \(event: Event\) =>", "const settle = (event) =>", js)
    js = re.sub(r"function captureBackdrop\(source: HTMLCanvasElement\)", "function captureBackdrop(source)", js)
    js = re.sub(r"const layers: string\[\] = \[\];", "const layers = [];", js)
    js = re.sub(r"for \(let node: Element \| null = source;", "for (let node = source;", js)
    js = re.sub(r"function windNoise\(x: number, y: number\)", "function windNoise(x, y)", js)
    js = re.sub(r"function compile\(type: number, text: string\)", "function compile(type, text)", js)
    js = re.sub(r"function link\(vertText: string, fragText: string\)", "function link(vertText, fragText)", js)
    js = re.sub(
        r"const uniforms: Record<string, WebGLUniformLocation> = \{\};",
        "const uniforms = {};",
        js,
    )
    js = re.sub(r"function createTexture\(filter: number\)", "function createTexture(filter)", js)
    js = re.sub(r"function sizeTarget\(target: Target, width: number, height: number\)", "function sizeTarget(target, width, height)", js)
    js = re.sub(r"const a: number\[\] = \[\];", "const a = [];", js)
    js = re.sub(r"const b: number\[\] = \[\];", "const b = [];", js)
    js = re.sub(r"const kind: number\[\] = \[\];", "const kind = [];", js)
    js = re.sub(r"const id = \(i: number, j: number\)", "const id = (i, j)", js)
    js = re.sub(r"const add = \(p: number, q: number, k: number\)", "const add = (p, q, k)", js)
    js = re.sub(r"const verts: number\[\] = \[\];", "const verts = [];", js)
    js = re.sub(r"const pinned: number\[\] = \[\];", "const pinned = [];", js)
    js = re.sub(r"function styleBleed\(next: number\)", "function styleBleed(next)", js)
    js = re.sub(r"createFramebuffer\(\)!", "createFramebuffer()", js)
    js = re.sub(r"createProgram\(\)!", "createProgram()", js)
    js = re.sub(r"createShader\(type\)!", "createShader(type)", js)
    js = re.sub(r"([)\w])!([.;,\]])", r"\1\2", js)
    js = re.sub(
        r"let patch: \{ node: number; weight: number; dx: number; dy: number; dz: number \}\[\] = \[\];",
        "let patch = [];",
        js,
    )
    js = re.sub(
        r"let pending: \{ id: number; x: number; y: number \} \| null = null;",
        "let pending = null;",
        js,
    )
    js = re.sub(r"function project\(n: number\)", "function project(n)", js)
    js = re.sub(r"function pick\(x: number, y: number\)", "function pick(x, y)", js)
    js = re.sub(r"function aim\(x: number, y: number\)", "function aim(x, y)", js)
    js = re.sub(r"function grab\(x: number, y: number\)", "function grab(x, y)", js)
    js = re.sub(r"function cellKey\(x: number, y: number, z: number\)", "function cellKey(x, y, z)", js)
    js = re.sub(r"function collide\(radius: number\)", "function collide(radius)", js)
    js = re.sub(r"function displaced\(n: number\)", "function displaced(n)", js)
    js = re.sub(
        r"function press\(n: number, a: number, b: number, c: number, thickness: number\)",
        "function press(n, a, b, c, thickness)",
        js,
    )
    js = re.sub(r"function layer\(thickness: number\)", "function layer(thickness)", js)
    js = re.sub(r"function step\(h: number\)", "function step(h)", js)
    js = re.sub(r"function resizeBleed\(next: number\)", "function resizeBleed(next)", js)
    js = re.sub(r"let el: Element \| null = content;", "let el = content;", js)
    js = re.sub(r"function frame\(now: number\)", "function frame(now)", js)
    js = re.sub(r"for \(let el: Element \| null = target;", "for (let el = target;", js)
    js = re.sub(
        r"let forced: \{ el: Styled; value: string; priority: string; native: string; cursor: string \} \| null = null;",
        "let forced = null;",
        js,
    )
    js = re.sub(r"function force\(at: Element \| null, cursor: string\)", "function force(at, cursor)", js)
    js = re.sub(r"function mix\(a: number, b: number, t: number\)", "function mix(a, b, t)", js)
    js = re.sub(r"let backingRgb: \[number, number, number\] = \[1, 1, 1\];", "let backingRgb = [1, 1, 1];", js)
    js = re.sub(
        r"function bindSurface\(uniforms: Record<string, WebGLUniformLocation>\)",
        "function bindSurface(uniforms)",
        js,
    )
    js = re.sub(r"let hoverChain: Element\[\] = \[\];", "let hoverChain = [];", js)
    js = re.sub(r"^\s*type Styled = Element & ElementCSSInlineStyle;\s*$", "", js, flags=re.M)
    js = re.sub(r"function cursorOf\(el: Element\)", "function cursorOf(el)", js)
    js = re.sub(r"function onPointerDown\(event: PointerEvent\)", "function onPointerDown(event)", js)
    js = re.sub(r"function onClick\(event: MouseEvent\)", "function onClick(event)", js)
    js = re.sub(r"function onPointerMove\(event: PointerEvent\)", "function onPointerMove(event)", js)
    js = re.sub(r"function onPointerUp\(event: PointerEvent\)", "function onPointerUp(event)", js)
    js = re.sub(r"new Set<Element>\(\)", "new Set()", js)
    js = js.replace("requestPaint!()", "requestPaint()")
    js = re.sub(r"\s+as [A-Za-z0-9_]+\s*;", ";", js)
    js = re.sub(
        r"\s+as (?:keyof\s+)?(?:typeof\s+)?(?:[A-Za-z0-9_]+)(?:\s*\|\s*[A-Za-z0-9_<>\[\]]+)*",
        "",
        js,
    )
    js = re.sub(r"new WeakMap<[^>]+>\(\)", "new WeakMap()", js)
    js = re.sub(
        r"function getCanvasPixelRatio\(\s*element: HTMLElement,\s*context\?:[^)]+\): number \{",
        "function getCanvasPixelRatio(element, context) {",
        js,
        flags=re.S,
    )
    js = re.sub(
        r"function createCanvasResizeObserver\(onResize[^\{]*\{",
        "function createCanvasResizeObserver(onResize) {",
        js,
    )
    js = re.sub(
        r"const platform = \(navigator[^)]*\)\.userAgentData",
        "const platform = navigator.userAgentData",
        js,
    )
    js = re.sub(r"observe\(element: Element, options\?: ResizeObserverOptions\)", "observe(element, options)", js)
    js = re.sub(r"unobserve\(element: Element\)", "unobserve(element)", js)
    js = re.sub(
        r"\(navigator& \{\s*userAgentData\?: \{ platform\?: string \};\s*\}\)",
        "navigator",
        js,
        flags=re.S,
    )
    js = re.sub(
        r"function isHtmlInCanvasBlocked\(\): boolean \{",
        "function isHtmlInCanvasBlocked() {",
        js,
    )
    js = re.sub(
        r"function prepareHtmlInCanvas\(source: HTMLCanvasElement, content: HTMLElement\)",
        "function prepareHtmlInCanvas(source, content)",
        js,
    )
    js = re.sub(
        r"function drawHtmlInCanvas\(\s*source: HTMLCanvasElement,\s*context: CanvasRenderingContext2D,\s*content: HTMLElement,\s*fillBackdrop = false,\s*\)",
        "function drawHtmlInCanvas(source, context, content, fillBackdrop = false)",
        js,
        flags=re.S,
    )
    js = re.sub(
        r"function createCloth\(\s*elements: ClothElements,\s*options: ClothOptions = \{\},\s*\): ClothInstance \| null \{",
        "function createCloth(elements, options = {}) {",
        js,
        flags=re.S,
    )
    js = re.sub(
        r"function initializeCloth\(\s*elements: ClothElements,\s*options: ClothOptions,\s*\): ClothInstance \| null \{",
        "function initializeCloth(elements, options) {",
        js,
        flags=re.S,
    )
    js = re.sub(r": ClothOptions", "", js)
    js = re.sub(r": ClothElements", "", js)
    js = re.sub(r": ClothInstance \| null", "", js)
    js = re.sub(r"const walk = \(rules: CSSRuleList\) =>", "const walk = (rules) =>", js)
    js = re.sub(r"function compile\(type, text\): WebGLShader", "function compile(type, text)", js)
    js = re.sub(r"const shaders: WebGLShader\[\] = \[\];", "const shaders = [];", js)
    js = re.sub(r"const programs: WebGLProgram\[\] = \[\];", "const programs = [];", js)
    js = re.sub(r"const uniforms: Record<string, WebGLUniformLocation \| null> = \{\};", "const uniforms = {};", js)
    js = re.sub(r"const uniforms: Record = \{\};", "const uniforms = {};", js)
    js = re.sub(r"^\s*type Hit = \{ x: number; y: number; front: boolean \};\s*$", "", js, flags=re.M)
    js = re.sub(
        r"function caretAt\(clientX: number, clientY: number\) \{\s*const doc = document & \{[\s\S]*?\};",
        "function caretAt(clientX, clientY) {\n    const doc = document;",
        js,
    )
    js = re.sub(
        r"const modify = \(selection & \{[\s\S]*?\}\)\.modify\?\.bind\(selection\);",
        "const modify = selection.modify?.bind(selection);",
        js,
    )
    js = re.sub(r"function local\(event: PointerEvent\)", "function local(event)", js)
    js = re.sub(r"function hitCloth\(clientX: number, clientY: number\)", "function hitCloth(clientX, clientY)", js)
    js = re.sub(r"function pageClient\(hit: Hit\)", "function pageClient(hit)", js)
    js = re.sub(r"function overText\(clientX: number, clientY: number\)", "function overText(clientX, clientY)", js)
    js = re.sub(
        r"function startSelection\(clientX: number, clientY: number, event: PointerEvent\)",
        "function startSelection(clientX, clientY, event)",
        js,
    )
    js = re.sub(r"function ours\(target: EventTarget \| null\)", "function ours(target)", js)
    js = re.sub(r"let best: Hit \| null = null;", "let best = null;", js)
    js = re.sub(r"const test = \(a: number, b: number, c: number\) =>", "const test = (a, b, c) =>", js)
    js = re.sub(r"target: null as EventTarget \| null", "target: null", js)
    js = re.sub(r"hoverTarget: Element \| null", "hoverTarget", js)
    js = re.sub(r"function setHover\(target: Element \| null\)", "function setHover(target)", js)
    return js


def main() -> None:
    parts = [
        "/* Canvas UI Cloth — bundled from github.com/DavidHDev/canvas-ui (ClothVanilla) */",
        "(function (global) {",
        "'use strict';",
    ]
    for path in SOURCES:
        if not path.is_file():
            raise SystemExit(f"Missing source: {path}")
        parts.append(strip_ts(path.read_text(encoding="utf-8")))
    body = post_process("\n".join(parts[3:]))
    parts = parts[:3] + [body]
    parts.append(
        """
  global.CanvasUICloth = {
    createCloth: createCloth,
    supportsHtmlInCanvas: supportsHtmlInCanvas,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
"""
    )
    OUT.write_text("\n".join(parts), encoding="utf-8")
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()