export function ArchitectureDiagram() {
  return (
    <div className="arch" role="img" aria-label="Ask me anything request architecture. Voice or text is repaired and routed, then converted into a structured request, validated, tracked in conversation state, and executed only after confirmation through existing SalesGO services. Read-only retrieval and weather stay separate from business writes. Replies are planned from retrieved facts and spoken back to the user. The on-device model does not call SalesGO APIs.">
      <div className="arch-step">
        <span>01 Input</span>
        Voice or typed text
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-step">
        <span>02 Repair and routing</span>
        Transcript repair, then weather, voice, calendar, reads, or a planned action
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-step">
        <span>03 IntelligenceEngine</span>
        Rules first. On mobile, Qwen extracts meeting fields as JSON. It does not call APIs or write replies.
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-step">
        <span>04 StructuredRequest → RequestValidator</span>
        Unknown intents, invented account ids, and invalid catalog values are rejected
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-step">
        <span>05 ConversationStateManager</span>
        Missing fields, selected account, confirmation, and unfinished work for the signed-in user
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-split">
        <div className="arch-branch">
          <span>Read path</span>
          AssistantReads and weather. These sources retrieve facts. They never post a meeting.
        </div>
        <div className="arch-branch">
          <span>Write path</span>
          PlanOrchestrator → ActionRegistry → existing SalesGO use cases, only after confirmation
        </div>
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-step">
        <span>06 Response</span>
        Planner reply from retrieved facts, then Kokoro or phone TTS
      </div>
    </div>
  );
}
