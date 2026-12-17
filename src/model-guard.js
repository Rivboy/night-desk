// Free-local-only model guard. Night Desk must never bill a paid vendor:
// only a model server on this machine (Ollama / LM Studio) or Omega's
// built-in "echo" scripted model may run. Anything else is refused
// before Omega is even imported.
const FREE_PREFIXES = ["ollama:", "lmstudio:"];

export function assertFreeModel(model) {
  const value = String(model ?? "").trim();
  if (value === "echo") return value;
  if (FREE_PREFIXES.some((prefix) => value.startsWith(prefix)) && value.length > prefixLength(value)) {
    return value;
  }
  throw new Error(
    `Refusing model "${value || "(empty)"}": Night Desk runs free local models only ` +
      `(ollama:<model>, lmstudio:<model>, or echo). No paid vendor without explicit approval.`,
  );
}

function prefixLength(value) {
  return value.indexOf(":") + 1;
}

export function modelFromEnv(env = process.env) {
  return assertFreeModel(env.NIGHT_MODEL ?? "ollama:qwen2.5:3b");
}
