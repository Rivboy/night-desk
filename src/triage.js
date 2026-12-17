const URGENT=["chest pain","breathing","bleeding","unconscious","emergency","severe"];
const SOON=["fever","pain","vomit","dizzy","infection"];
export function triage(item={}) {
  const t=`${item.title??""} ${item.body??""}`.toLowerCase();
  if (URGENT.some(w=>t.includes(w))) return {level:"urgent", action:"Flag for clinician now; draft acknowledgement."};
  if (SOON.some(w=>t.includes(w))) return {level:"soon", action:"Queue for morning review; draft reply asking duration/severity."};
  return {level:"routine", action:"Draft standard booking/info reply for morning approval."};
}
export function draftReply(item={}, level="routine") {
  if (level==="urgent") return `Hello ${item.name??"there"}, we received your urgent message and have flagged it for the clinician. If this is an emergency, please seek emergency care immediately.`;
  return `Hello ${item.name??"there"}, thanks for your message about "${item.title??"your request"}". The clinic team will confirm next steps in the morning.`;
}
