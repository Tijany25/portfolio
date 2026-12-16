"use client";
import Image from "next/image";
import {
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
      </div>
      <div
        className="code-window"
        role="img"
        aria-label="TypeScript example filtering upcoming events"
      >
        <div className="code-window-bar">
          <span className="window-dots">
            <i />
            <i />
            <i />
          </span>
          <span>events.ts</span>
          <Braces size={13} />
        </div>
        <div className="code-window-body" aria-hidden="true">
          <div><span>01</span><code><b>const</b> now = Date.now();</code></div>
          <div><span>02</span><code><b>const</b> upcoming = events</code></div>
          <div><span>03</span><code>{"  "}.<em>filter</em>{"(event =>"}</code></div>
          <div><span>04</span><code>{"    event.startsAt > now"}</code></div>
          <div><span>05</span><code>{"  );"}<i className="code-cursor" /></code></div>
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
        <span>events.ts</span>
        <span className="workspace-plus">+</span>
      </div>
    </div>
  );
}
