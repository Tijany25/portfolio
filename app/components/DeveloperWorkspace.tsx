"use client";
import Image from "next/image";
import {
  Code2,
  GitBranch,
  Braces,
  Database,
  BrainCircuit,
  Terminal,
} from "lucide-react";

export default function DeveloperWorkspace() {
  return (
    <div className="developer-workspace">
      <div className="workspace-grid" aria-hidden="true" />
      <div className="workspace-label">
        <span className="status-dot" /> THE ENGINEERING DESK <span>01 /</span>
      </div>
      <div className="workspace-photo">
        <Image
          src="/portfolio/assets/developer-workspace.webp"
          alt="Developer workspace with source code across multiple monitors"
          width={1000}
          height={667}
          priority
        />
        <div className="photo-caption">
          <Code2 size={16} />
          <span>
            DESIGNED WITH INTENT.
            <br />
            <strong>ENGINEERED TO LAST.</strong>
          </span>
        </div>
      </div>
      <div
        className="code-window"
        role="img"
        aria-label="Illustrative TypeScript code connecting an interface, API, data, and AI"
      >
        <div className="code-window-bar">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span>system.ts</span>
          <Braces size={13} />
        </div>
        <div className="code-window-body" aria-hidden="true">
          <div>
            <span>01</span>
            <code>
              <b>const</b> product = build({"{"}
            </code>
          </div>
          <div>
            <span>02</span>
            <code>
              {" "}
              interface: <em>&quot;human-first&quot;</em>,
            </code>
          </div>
          <div>
            <span>03</span>
            <code>
              {" "}
              architecture: <em>&quot;scalable&quot;</em>,
            </code>
          </div>
          <div>
            <span>04</span>
            <code>
              {" "}
              intelligence: <em>&quot;purposeful&quot;</em>,
            </code>
          </div>
          <div>
            <span>05</span>
            <code>
              {" "}
              quality: <em>&quot;by design&quot;</em>
            </code>
          </div>
          <div>
            <span>06</span>
            <code>
              {"});"}
              <i className="code-cursor" />
            </code>
          </div>
        </div>
        <div className="code-window-footer">
          <GitBranch size={11} /> main <span>TypeScript</span>
        </div>
      </div>
      <div
        className="architecture-strip"
        role="img"
        aria-label="Interface, API and data, AI integration"
      >
        <span>
          <Braces size={17} />
          Interface
        </span>
        <i />
        <span>
          <Database size={17} />
          API & data
        </span>
        <i />
        <span>
          <BrainCircuit size={17} />
          Applied AI
        </span>
      </div>
      <div className="workspace-bottom">
        <Terminal size={13} />
        <span>THINK IN SYSTEMS. BUILD FOR PEOPLE.</span>
        <span className="workspace-plus">+</span>
      </div>
    </div>
  );
}
