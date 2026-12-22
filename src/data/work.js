export const featured = [
  {
    id: "RepoLens", name: "RepoLens", role: "Full-stack development",
    stack: "React · TypeScript · Hybrid retrieval",
    summary: "Developers can trace an answer about an unfamiliar repository to the exact lines in a saved revision.",
    stages: [
      ["Import", "Pin a GitHub revision or upload a ZIP so every question uses the same snapshot."],
      ["Retrieve", "Combine keyword and embedding search to find relevant source passages."],
      ["Verify", "Open the cited lines alongside the answer. A citation makes the answer inspectable, but does not guarantee correctness."],
    ],
  },
  {
    id: "streammesh", name: "StreamMesh", role: "Backend development",
    stack: "Go · Telemetry · CI",
    summary: "Operators can redact sensitive fields and route events from multiple sources through one pipeline.",
    stages: [
      ["Ingest", "Parse incoming logs and map fields into a common event format."],
      ["Protect", "Apply redaction and sampling rules before events leave the pipeline."],
      ["Deliver", "Retry interrupted deliveries and use a write-ahead log for recovery. Durable writes add disk overhead."],
    ],
  },
  {
    id: "AgroScan", name: "AgroScan", role: "ML and route planning",
    stack: "ConvLSTM · Segmentation · Pathfinding",
    summary: "A simulated farm produces a treatment map and GPS-formatted waypoints for route evaluation.",
    stages: [
      ["Simulate", "Generate synthetic multispectral observations in a simulated Thanjavur bounding box."],
      ["Localise", "Use a temporal model to classify stress and identify candidate treatment pixels."],
      ["Route", "Compare five routing strategies and export simulated waypoints. No field or flight validation is claimed."],
    ],
  },
];

export const studies = [
  {
    id: "ClaimLens", name: "ClaimLens", stack: "Vanilla JavaScript · Offline policy engine · node:test",
    summary: "An offline JavaScript policy checker that flags unsupported or contradictory claims in support replies.",
    constraint: "The checker must run offline and distinguish missing evidence from a contradiction.",
    decision: "I split replies into claims and matched them to policy sentences. Local rules keep the evidence visible but can miss paraphrases.",
    result: "The sample below demonstrates three distinct verdicts. It illustrates the decision logic and does not measure accuracy on customer replies.",
    limitation: "A condition in a different paragraph can change which policy applies.",
    repo: "ClaimLens",
  },
  {
    id: "ScopeSmith", name: "ScopeSmith", stack: "TypeScript · Structured generation · Server-side pricing",
    summary: "Private project · I built the TypeScript workflow that turns client briefs into structured proposals and calculates prices on the server.",
    constraint: "Model-generated wording must not change pricing arithmetic.",
    decision: "I separated scope extraction from schema validation and server-side pricing. A stricter schema can require extra review of unusual briefs.",
    result: "The server calculates the quote from structured inputs. Proposals with high-severity risks require review.",
    limitation: "A structurally valid proposal can still omit a client requirement. No pricing accuracy benchmark is available.",
  },
];

export const collaborations = [
  ["InjuryLens", "Movement-analysis prototype using pose landmarks. No clinical validation is claimed."],
  ["CredCheck", "Website trust signals and explanations."],
];

export const resumeProjects = [
  featured[0], featured[1], studies[0], studies[1], featured[2],
  { name: "Image Forgery Detection", stack: "Computer vision · CNN", summary: "Combined error-level analysis with a convolutional classifier to explore image manipulation." },
];
