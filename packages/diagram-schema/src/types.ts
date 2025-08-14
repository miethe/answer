/*
 * Types defining the structure of an architecture diagram.
 *
 * This schema is used both by the diagram ingestor to emit data and by the
 * frontend viewer to validate and display diagrams.  It mirrors the
 * specification provided in the project brief.
 */

export type Level = "L0" | "L1" | "L2" | "L3" | "L4";
export type Domain =
  | "frontend"
  | "api"
  | "worker"
  | "data"
  | "auth"
  | "integrations"
  | "observability"
  | "infra"
  | "secrets";
export type Protocol =
  | "http"
  | "ws"
  | "grpc"
  | "amqp"
  | "redis"
  | "psql"
  | "s3"
  | "webhook"
  | "sdk";
export type SyncMode = "sync" | "async";
export type Boundary = "internal" | "external";

/**
 * SourceRef describes a reference back into the source repository.  It can
 * include the path to a file, the name of a specific symbol (function,
 * class, etc.), the language of the file, and an optional line range.  The
 * frontend uses these hints to display code snippets when a node or edge
 * is selected.
 */
export interface SourceRef {
  repoPath: string;
  symbol?: string;
  lang?: "python" | "ts" | "json" | "yaml" | "sql";
  lines?: [number, number];
}

/**
 * NodeMeta holds metadata about a node within the graph.  It captures the
 * level of detail (L0–L4), the domain this node belongs to, whether it is
 * inside or outside the system boundary, optional descriptive tags, a
 * description, references back to source files, and a list of child node
 * identifiers if this node represents a cluster.
 */
export interface NodeMeta {
  level: Level;
  domain: Domain;
  boundary: Boundary;
  tags?: string[];
  description?: string;
  sourceRefs?: SourceRef[];
  children?: string[];
}

/**
 * EdgeMeta holds metadata about a connection between two nodes.  It
 * describes the protocol used, whether the interaction is synchronous or
 * asynchronous, whether it crosses the system boundary, the direction of
 * communication, and optional data contract information such as the name
 * of the API route or message type.  Rate limits and security details can
 * also be captured.
 */
export interface EdgeMeta {
  protocol: Protocol;
  mode: SyncMode;
  boundary: Boundary;
  direction: "uni" | "bi";
  data?: {
    contract?: string;
    schemaRef?: SourceRef;
    pii?: "none" | "low" | "medium" | "high";
  };
  rateLimits?: { rpm?: number; rps?: number };
  security?: {
    auth?: "clerk" | "service" | "public";
    scoped?: boolean;
  };
}

/**
 * DiagramNode represents a node in the graph.  Each node has an
 * identifier, a display label, an optional custom type, and metadata.
 */
export interface DiagramNode {
  id: string;
  label: string;
  type?: string;
  meta: NodeMeta;
}

/**
 * DiagramEdge represents an edge in the graph.  Each edge has a unique
 * identifier, identifiers of the source and target nodes, and metadata.
 */
export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  meta: EdgeMeta;
}

/**
 * Diagram is the top‑level structure defining the contents of a graph.  It
 * includes a unique identifier, human readable title and version, a map
 * describing the root nodes for each level of detail, arrays of nodes and
 * edges, and an optional theme override.
 */
export interface Diagram {
  id: string;
  title: string;
  version: string;
  layers: Record<Level, { rootIds: string[] }>;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  theme?: { accent?: string };
}