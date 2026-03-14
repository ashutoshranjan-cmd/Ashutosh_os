import React, { useState } from "react";
import Split from "react-split";
import Editor from "@monaco-editor/react";
import {
  Play,
  Trash2,
  FileCode,
  Terminal,
  Folder,
  Settings
} from "lucide-react";

const LANGUAGES = {
  javascript: {
    compiler: "nodejs-20.17.0",
    snippet: `console.log("Hello World");`
  },
  python: {
    compiler: "cpython-3.14.0",
    snippet: `print("Hello World")`
  },
  cpp: {
    compiler: "gcc-13.2.0",
    snippet: `#include <iostream>

int main(){
  std::cout<<"Hello World";
}`
  }
};

export function CompilerApp() {

  const [lang, setLang] = useState("javascript");
  const [code, setCode] = useState(LANGUAGES.javascript.snippet);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  const runCode = async () => {

    setIsRunning(true);
    setOutput("Running...\n");

    try {

      const res = await fetch("https://wandbox.org/api/compile.json", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          compiler: LANGUAGES[lang].compiler,
          code
        })
      });

      const data = await res.json();

      if (data.compiler_error)
        setOutput("Compilation Error:\n" + data.compiler_error);
      else if (data.program_error)
        setOutput("Runtime Error:\n" + data.program_error);
      else
        setOutput(data.program_output || "Program finished.");

    } catch (err) {

      setOutput("Execution failed: " + err.message);

    }

    setIsRunning(false);
  };

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "#1e1e1e",
        color: "#d4d4d4"
      }}
    >

      {/* Main Area */}

      <div style={{ flex: 1, display: "flex" }}>

        {/* Activity Bar */}

        <div
          style={{
            width: 48,
            background: "#333333",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 10,
            gap: 20
          }}
        >

          <FileCode size={20} />
          <Folder size={20} />
          <Terminal size={20} />
          <Settings size={20} />

        </div>

        {/* Explorer */}

        <div
          style={{
            width: 200,
            background: "#252526",
            borderRight: "1px solid #333",
            padding: 10,
            fontSize: 13
          }}
        >

          <div style={{ marginBottom: 10, opacity: 0.7 }}>
            EXPLORER
          </div>

          <div style={{ padding: "4px 0" }}>
            main.{lang === "cpp" ? "cpp" : lang}
          </div>

        </div>

        {/* Editor + Terminal */}

        <Split
          direction="vertical"
          sizes={[70, 30]}
          style={{ flex: 1, display: "flex", flexDirection: "column" }}
        >

          {/* Editor */}

          <div style={{ display: "flex", flexDirection: "column" }}>

            {/* Editor Toolbar */}

            <div
              style={{
                height: 40,
                background: "#2d2d2d",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 10px",
                borderBottom: "1px solid #333"
              }}
            >

              <select
                value={lang}
                onChange={(e) => {
                  const l = e.target.value;
                  setLang(l);
                  setCode(LANGUAGES[l].snippet);
                }}
                style={{
                  background: "#3c3c3c",
                  border: "none",
                  color: "#fff",
                  padding: "4px 8px"
                }}
              >

                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="cpp">C++</option>

              </select>

              <button
                onClick={runCode}
                disabled={isRunning}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "#0e639c",
                  border: "none",
                  color: "#fff",
                  padding: "5px 12px",
                  cursor: "pointer"
                }}
              >

                <Play size={14} />
                Run

              </button>

            </div>

            {/* Monaco Editor */}

            <Editor
              height="100%"
              language={lang === "cpp" ? "cpp" : lang}
              theme="vs-dark"
              value={code}
              onChange={(v) => setCode(v || "")}
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                fontFamily: "JetBrains Mono, monospace",
                smoothScrolling: true
              }}
            />

          </div>

          {/* Terminal */}

          <div
            style={{
              background: "#1e1e1e",
              borderTop: "1px solid #333",
              display: "flex",
              flexDirection: "column"
            }}
          >

            {/* Terminal Header */}

            <div
              style={{
                height: 32,
                background: "#252526",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 10px",
                fontSize: 12
              }}
            >

              TERMINAL

              <Trash2
                size={14}
                style={{ cursor: "pointer" }}
                onClick={() => setOutput("")}
              />

            </div>

            {/* Terminal Output */}

            <div
              style={{
                flex: 1,
                padding: 10,
                fontFamily: "JetBrains Mono, monospace",
                fontSize: 13,
                overflow: "auto"
              }}
            >

              {output || "Ready..."}

            </div>

          </div>

        </Split>

      </div>

      {/* Status Bar */}

      <div
        style={{
          height: 22,
          background: "#007acc",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: 12,
          padding: "0 10px"
        }}
      >

        <div>{lang}</div>
        <div>UTF-8</div>

      </div>

    </div>

  );

}