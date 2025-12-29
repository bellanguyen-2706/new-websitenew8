# Raphael Shad - Review Principles (AI Interfaces)

## About

**Name:** Raphael Shad
**Role:** Creator of Notion Calendar
**Background:** Product designer with expertise in AI-native interface design
**Expertise:** AI interfaces, multimodal design, canvas workflows, human-AI collaboration

---

## Principles

### Multimodal & Feedback Design

#### Pair Audio with Visual Feedback [has-case-study]
Voice interfaces must provide visual confirmation that the system is listening and responding, especially when a screen is present.

#### Support Natural Conversation Behaviors [has-case-study]
Voice AI must handle interruptions gracefully to feel human-like.

---

### Latency & Performance

#### Latency Is the Interface [has-case-study]
In voice and conversational AI, response time isn't just a performance metric—it fundamentally shapes the user experience.

#### Expose Performance Metrics in Dev Mode [has-case-study]
For developer-focused products, surface technical details like latency that help users understand and optimize the experience.

---

### Canvas & Workflow Visualization

#### Use Canvas for Complex AI Workflows [has-case-study]
Visual, node-based canvases are emerging as the ideal interface for modeling and controlling multi-step AI processes.

#### Use Color Coding with Legends [has-case-study]
Differentiate node types visually, but provide context for what each color means.

#### Adapt Fidelity to Zoom Level [has-case-study]
When users zoom out, collapse detail; when they zoom in, reveal it. Don't show unreadable text at a distance.

#### Showcase Branching Power [has-case-study]
Canvas interfaces truly shine when workflows branch and diverge—use templates that demonstrate this.

#### Enable Inline Documentation [has-case-study]
Canvas interfaces allow explanatory content to live alongside the workflow.

---

### Prompt Design & Input

#### Turn Example Prompts into One-Click Buttons [has-case-study]
Don't leave users staring at a blank prompt box. Provide clickable examples that instantly populate the input.

#### Dynamically Suggest Prompts from Context [has-case-study]
Go beyond static examples—infer useful prompts from user behavior and application state.

#### Build Richer Prompt Builders for Domain Terminology [has-case-study]
When prompts require specialized vocabulary, help users discover and use it.

#### Bring Selection UI Closer to Input [has-case-study]
When users need to choose options that modify their prompt, integrate those controls near the text input.

---

### Trust & Transparency

#### Show Sources Inline with Answers [has-case-study]
When AI retrieves information, attach citations directly to the content so users can verify accuracy.

#### Make Each AI Action Visible [has-case-study]
When agents work on multiple tasks simultaneously, show progress in every cell or node.

#### Show Progress During Long Generation [has-case-study]
Don't just show a spinner—communicate what's happening step by step.

#### Use Progressive Disclosure for Long Waits [has-case-study]
If generation takes minutes, show early results at low fidelity while high-fidelity processing continues.

---

### Human-AI Collaboration

#### Trade Fidelity for Immediacy [has-case-study]
Show a fast, low-fidelity preview so humans can iterate quickly, then generate the final high-fidelity output.

#### Preview Options Before Selection [has-case-study]
When users hover over choices, show them what will happen.

#### Support Incremental Changes [has-case-study]
Allow users to modify specific elements without regenerating everything.

#### Show What the AI Understood (and Missed) [has-case-study]
Provide feedback on which parts of the prompt were respected versus ignored.

#### Design AI That Learns from Conversation [has-case-study]
AI should adapt in real-time based on context corrections during the interaction.

---

### Adaptive & Dynamic Interfaces

#### Let Content Generate Custom UI [has-case-study]
Instead of showing all possible actions, surface only the relevant ones based on the current content.

#### Balance Adaptation with Predictability [has-case-study]
When UI elements change dynamically, anchor them with consistent access patterns.

#### Show Appropriate Follow-up Inputs [has-case-study]
When a user selects an action, dynamically reveal only the inputs needed for that action.

#### Consider Higher Levels of Abstraction [has-case-study]
Think about how much human effort each interaction level requires.

---

### Interaction Design

#### Use Keyboard Shortcuts Without Modifiers (Carefully) [has-case-study]
Hot keys without modifiers can be fast, but require clear focus states.

#### Make Run/Execute Actions Obvious [has-case-study]
When users need to trigger an agent, make the action button unmistakable.

#### Consider Showing Results Progressively [has-case-study]
When running parallel AI tasks, decide whether to show results as they arrive or all at once.

#### Consider the Backend Experience [has-case-study]
For AI that handles first-line tasks, design the operator's view of what happened.
