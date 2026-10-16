export type GuideFaq = { question: string; answer: string }
export type ComponentGuideCopy = { name: string; whenToUse: string; faqs: ReadonlyArray<GuideFaq> }

const InstallAnswer = "Open the CLI tab on any preview above for the exact shadcn command. The source is copied into your project, so you can edit it like any other file."

const installFaq = (name: string): GuideFaq => ({ question: `How do I install the ${name}?`, answer: InstallAnswer })

/** Short written guidance per component page, so each page has text to rank on beyond the preview and props table. */
export const ComponentGuides = {
  table: {
    name: "table",
    whenToUse: "Use the table for lists of records people scan and compare: members, invoices, logs. Rows fade and slide in on mount, and a striped variant suits dense data where dividers add noise.",
    faqs: [
      { question: "How do I install the shadcn table?", answer: "Run the shadcn CLI with the DitherUI table name. The source is copied into your project, so you can change the row animation or styles directly." },
      { question: "Can I turn off the row animation?", answer: "Yes. The animation lives in the copied source, so remove the initial, animate and transition props on the row, or leave them off for static tables." },
      { question: "Is there a striped table?", answer: "Yes. The Striped Table variant drops the outer box and dividers and tints alternate rows instead." },
    ],
  },
  dialog: {
    name: "dialog",
    whenToUse: "Use a dialog when someone must confirm, choose or fill something without leaving the page. This page has a standard dialog, a large fluid dialog with a sticky header and footer, and a center-morph modal that unfolds from its middle.",
    faqs: [
      { question: "How do I install the shadcn dialog?", answer: "Run the shadcn CLI with the DitherUI dialog name. The component is built on Radix, so focus handling and keyboard dismissal come with it." },
      { question: "Which dialog should I pick?", answer: "Use the standard dialog for short confirmations, the fluid dialog for content-heavy flows that scroll, and the center-morph modal when you want a more distinctive open and close." },
      { question: "Can a dialog confirm an action before it closes?", answer: "Yes. The dialog blocks include a confirm-then-close button that shows the confirmation before the dialog closes." },
    ],
  },
  tabs: {
    name: "tabs",
    whenToUse: "Use tabs to switch between related views in the same space, such as settings sections or code and preview. The active tab is marked by a pill that slides between them instead of jumping.",
    faqs: [
      { question: "How do I install the shadcn tabs?", answer: "Run the shadcn CLI with the DitherUI tabs name. It is built on Radix, so arrow-key navigation and ARIA roles are handled for you." },
      { question: "How does the sliding indicator work?", answer: "It uses a shared layout animation from Motion: one highlight element moves to whichever tab is active, rather than each tab fading its own background." },
      { question: "Are there different tab styles?", answer: "Yes. The page shows several variants of the tab list, each with its own indicator style." },
    ],
  },
  select: {
    name: "select",
    whenToUse: "Use a select when people pick one option from a known list and a native control looks out of place. The menu opens with a spring and the highlighted option follows the pointer.",
    faqs: [
      { question: "How do I install the shadcn select?", answer: "Run the shadcn CLI with the DitherUI select name. It is built on Radix, which provides keyboard navigation and typeahead." },
      { question: "When should I use a combobox instead?", answer: "Use a combobox when the list is long and people need to search. Use a select for short lists where scanning is enough." },
      { question: "Can I restyle the menu?", answer: "Yes. Colors, radius and fonts come from your theme tokens, and the copied source is yours to edit." },
    ],
  },
  accordion: {
    name: "accordion",
    whenToUse: "Use an accordion to keep long content scannable: FAQs, settings groups, step details. Items expand with a spring, and this page includes a FAQ accordion and a bouncy variant.",
    faqs: [
      { question: "How do I install the shadcn accordion?", answer: "Run the shadcn CLI with the DitherUI accordion name. It is built on Radix, so each item is keyboard accessible." },
      { question: "Can several items be open at once?", answer: "That depends on the Radix type prop. Use single to keep one item open, or multiple to allow several." },
      { question: "Is there a ready-made FAQ layout?", answer: "Yes. The FAQ Accordion variant on this page is a full question-and-answer section you can drop into a landing page." },
    ],
  },
  button: {
    name: "button",
    whenToUse: "Use these buttons for primary and secondary actions where plain color changes feel flat. Variants cover gradient calls to action, bevel, emboss and stitched looks, blur on hover, and a button that swaps its label to confirm an action.",
    faqs: [
      { question: "How do I install the shadcn button?", answer: "Run the shadcn CLI with the name of the button variant you want. Each variant is its own source file you own." },
      { question: "Do the buttons animate on press?", answer: "Yes. They respond to hover and press with spring feedback built on Motion." },
      { question: "What is the action swap button?", answer: "A button that changes its label after a click, for example from Save to Saved, so the action is confirmed without a toast." },
    ],
  },
  "agent-flow": {
    name: "agent flow",
    whenToUse: "Use the agent flow to show how an agent routes work: a classified ticket branching to paging on-call or drafting a reply. Nodes spring in and edges draw themselves as the run advances.",
    faqs: [
      installFaq("agent flow"),
      { question: "Can people edit the flow?", answer: "Yes. The editable variant has an Add step dialog where you pick a step type, name it and choose what it connects after." },
      { question: "What do the status chips show?", answer: "Each step moves from idle through running to done as the run advances." },
    ],
  },
  "agent-inline-diff": {
    name: "agent inline diff",
    whenToUse: "Use the inline diff when an agent proposes a code change and a person should accept or reject it. Added and removed lines stagger in with syntax highlighting.",
    faqs: [
      installFaq("agent inline diff"),
      { question: "How does syntax highlighting work?", answer: "It uses the shared Shiki highlighter in this project." },
      { question: "What happens on Accept or Reject?", answer: "The controls resolve the diff with an animated state change." },
    ],
  },
  "agent-run": {
    name: "agent run",
    whenToUse: "Use the agent run card to show one run in progress: a live status and timer, a progress line, and tool-call steps that spin, tick off and expand to show output.",
    faqs: [
      installFaq("agent run"),
      { question: "Is there a chat-style version?", answer: "Yes. A second variant has a segmented progress rail and a final accordion that pauses on a diff for approval." },
      { question: "Can steps show live output?", answer: "Yes. Steps open to show their live process while they run." },
    ],
  },
  "agent-task-list": {
    name: "agent task list",
    whenToUse: "Use the task list to show the steps an agent is working through. The active task shimmers and tasks complete one at a time in order.",
    faqs: [
      installFaq("agent task list"),
      { question: "What happens when every task finishes?", answer: "The progress dots and count turn green once all tasks are done." },
      { question: "Can I reuse the shimmer text elsewhere?", answer: "Yes. The page includes the reusable TextShimmer component for any running label." },
    ],
  },
  "agent-thinking": {
    name: "agent thinking view",
    whenToUse: "Use it to show an agent's reasoning the way chat apps do: a collapsible header with a live timer, a search row of source chips, then the steps it takes.",
    faqs: [
      installFaq("agent thinking view"),
      { question: "How do the source chips behave?", answer: "They spring in one by one, with a +N more overflow." },
      { question: "Does it collapse?", answer: "Yes. The header is collapsible, and steps settle once they finish." },
    ],
  },
  "ai-chart-card": {
    name: "AI chart card",
    whenToUse: "Use it when an assistant answers with a chart. The prompt sits in a pill on top next to a sliding Week, Month or Quarter switch.",
    faqs: [
      installFaq("AI chart card"),
      { question: "What happens when the range changes?", answer: "A dithered loader cycles status lines, then the card crossfades to the new chart." },
      { question: "Can I regenerate the chart?", answer: "Yes. Regenerate runs the same loading and reveal sequence." },
    ],
  },
  "ai-questionnaire": {
    name: "AI questionnaire",
    whenToUse: "Use it when an assistant needs clarifying answers before it responds. It is a multi-step card with single- and multi-select questions.",
    faqs: [
      installFaq("AI questionnaire"),
      { question: "How do the steps animate?", answer: "Questions slide in direction-aware, a segmented progress bar fills as you advance, and a shared highlight glides between options." },
      { question: "Does it support multi-select?", answer: "Yes. It supports both single and multi-select questions." },
    ],
  },
  avatar: {
    name: "avatar",
    whenToUse: "Use avatars to show people or owners, alone or stacked. The stack enters with a stagger and fans out on hover.",
    faqs: [
      installFaq("avatar"),
      { question: "What if there is no image?", answer: "It falls back to initials on soft radial-gradient profile orbs." },
      { question: "Can I stack several avatars?", answer: "Yes. The stacked group overlaps avatars and fans them out on hover." },
    ],
  },
  badge: {
    name: "badge",
    whenToUse: "Use badges for status pills such as plan tiers, feature flags and filter chips. A badge pops in with a spring instead of appearing instantly.",
    faqs: [
      installFaq("badge"),
      { question: "Can a badge be removed?", answer: "Yes. An optional dismiss button supports removable tags." },
      { question: "Is there a tag variant?", answer: "Yes. It pairs a solid pill, an avatar and a name, with a tinted pill." },
    ],
  },
  calendar: {
    name: "calendar",
    whenToUse: "Use the calendar for picking dates in a month grid. It has a sliding selection highlight, directional month transitions and a today marker.",
    faqs: [
      installFaq("calendar"),
      { question: "How do month changes animate?", answer: "Months slide in the direction you navigate." },
      { question: "Can I build a date picker on it?", answer: "Yes. The Date Picker page wraps this calendar in a popover." },
    ],
  },
  chart: {
    name: "chart",
    whenToUse: "Use the charts for dashboards and reports. Bar, area and pie variants are themed with your Tailwind tokens and animate in.",
    faqs: [
      installFaq("chart"),
      { question: "Which chart styles are included?", answer: "The page shows bar, area and pie charts, with solid, diagonal-stripe, crosshatch and striped fills." },
      { question: "Can I theme the charts?", answer: "Yes. Colors come from your theme tokens, so restyling the theme restyles the charts." },
    ],
  },
  checkbox: {
    name: "checkbox",
    whenToUse: "Use the checkbox for on or off choices and lists of options. It is the shadcn Checkbox with a spring pop between checked, unchecked and indeterminate.",
    faqs: [
      installFaq("checkbox"),
      { question: "Does it support indeterminate?", answer: "Yes. It animates between checked, unchecked and indeterminate states." },
      { question: "What is it built on?", answer: "The shadcn Checkbox, with Motion added for the animation." },
    ],
  },
  citations: {
    name: "citations",
    whenToUse: "Use citations to attribute AI-written text. The cited phrase is highlighted and a pill shows stacked source logos and the first source's domain.",
    faqs: [
      installFaq("citations"),
      { question: "What happens on hover?", answer: "Hovering the pill springs open a paging sources card." },
      { question: "Is there a footnote style?", answer: "Yes. A second variety uses a dotted underline and a numbered chip." },
    ],
  },
  "code-block": {
    name: "code block",
    whenToUse: "Use the code block to show code with highlighting. It handles streaming updates, line numbers, focused lines and copy feedback.",
    faqs: [
      installFaq("code block"),
      { question: "Does it work with streamed output?", answer: "Yes. Streaming updates stay stable as new text arrives." },
      { question: "Can I highlight specific lines?", answer: "Yes. Focused lines are supported, along with line numbers." },
    ],
  },
  "color-picker": {
    name: "color picker",
    whenToUse: "Use the color picker when people choose a color. A swatch-and-hex row unfolds into a saturation and brightness field, a hue bar, a hex input and preset swatches.",
    faqs: [
      installFaq("color picker"),
      { question: "What is in the picker?", answer: "A draggable saturation and brightness field, a hue bar, a hex input and preset swatches." },
      { question: "How does it animate?", answer: "Thumbs spring up under your finger and the selected swatch ring slides between swatches." },
    ],
  },
  combobox: {
    name: "combobox",
    whenToUse: "Use a combobox for lists too long to scan, such as timezones, countries or models. It is a searchable select built on the morphing popover shell.",
    faqs: [
      installFaq("combobox"),
      { question: "When should I use a select instead?", answer: "Use a select for short lists. Use a combobox when people need to search." },
      { question: "Is the current choice marked?", answer: "Yes. The selected row is checked automatically." },
    ],
  },
  "command-menu": {
    name: "command menu",
    whenToUse: "Use the command menu for a Cmd+K palette. It owns its open state and keyboard shortcut, so people can click the trigger or press Cmd or Ctrl+K.",
    faqs: [
      installFaq("command menu"),
      { question: "How is it opened?", answer: "By clicking the trigger or pressing Cmd/Ctrl+K." },
      { question: "Do I need to wire state myself?", answer: "No. The component owns its own open state." },
    ],
  },
  "date-picker": {
    name: "date picker",
    whenToUse: "Use the date picker for choosing a day from a popover. It wraps the animated calendar in a shadcn Popover and Button.",
    faqs: [
      installFaq("date picker"),
      { question: "What happens when I pick a day?", answer: "The popover closes." },
      { question: "Is there a time picker too?", answer: "Yes. The Time Picker is its sibling and uses the same popover and button." },
    ],
  },
  "dither-avatar": {
    name: "dither avatar",
    whenToUse: "Use it to give users a default avatar without uploads. It generates a pixel-art avatar from a name, the same every time for the same name.",
    faqs: [
      installFaq("dither avatar"),
      { question: "Is the avatar deterministic?", answer: "Yes. The same name always gives the same avatar." },
      { question: "What does it look like?", answer: "A left-right mirrored grid of solid and checker-dithered cells in one of nine colors." },
    ],
  },
  "dither-button": {
    name: "dither button",
    whenToUse: "Use it for a hard-edged button with character. Hovering grows a dithered fill from the exact spot the pointer entered and follows it around.",
    faqs: [
      installFaq("dither button"),
      { question: "What happens on press?", answer: "The button sinks into its offset." },
      { question: "Does the label stay readable?", answer: "Yes. The label stays crisp on top of the dithered fill." },
    ],
  },
  "dither-loader": {
    name: "dither loader",
    whenToUse: "Use it as a thinking indicator for AI replies: a breathing orb drawn in ordered dither beside a status line that cycles through phrases.",
    faqs: [
      installFaq("dither loader"),
      { question: "Is there a compact loader?", answer: "Yes. A nine-block 3x3 cube with a diagonal wave." },
      { question: "What is ordered dither?", answer: "Pixels switch on and off against a Bayer threshold as the shape pulses." },
    ],
  },
  "dither-voice-orb": {
    name: "dither voice orb",
    whenToUse: "Use it as the visual for voice assistants. It is a globe drawn in ordered dither that reacts to a 0 to 1 voice level.",
    faqs: [
      installFaq("dither voice orb"),
      { question: "How do I drive it?", answer: "Feed it a voice level from 0 to 1 and the globe swells and shrinks with the sound." },
      { question: "What states does it have?", answer: "Idle breathes slowly, and it also reacts while thinking." },
    ],
  },
  "dropdown-menu": {
    name: "dropdown menu",
    whenToUse: "Use the dropdown menu for actions and pickers. Content blurs and springs into place with items staggering in behind it.",
    faqs: [
      installFaq("dropdown menu"),
      { question: "Is there a morphing version?", answer: "Yes. In one variant the trigger itself morphs into the menu." },
      { question: "Where is this pattern used?", answer: "It is the pattern behind the sidebar account menu and the model pickers." },
    ],
  },
  "icon-transition": {
    name: "icon transition",
    whenToUse: "Use it to swap one icon for another, for example play to pause. The variant prop sets the style.",
    faqs: [
      installFaq("icon transition"),
      { question: "Which variants are there?", answer: "An instant cut, a blur-to-sharp crossfade, or blur combined with a scale pop." },
      { question: "How do I choose one?", answer: "Set the variant prop on the component." },
    ],
  },
  "image-generation": {
    name: "image generation card",
    whenToUse: "Use it for AI image tools. The card is laid out like a render job with steps Compose, Render, Refine and Upscale and a live percentage.",
    faqs: [
      installFaq("image generation card"),
      { question: "What does the step bar do?", answer: "A sliding highlight marks the active step, with a shimmering label and checkmarks on finished steps." },
      { question: "How is the image revealed?", answer: "The scene stays hidden while it renders, then is revealed as the job progresses." },
    ],
  },
  "logo-marquee": {
    name: "logo marquee",
    whenToUse: "Use it for a works-with or integrations strip. It is an infinite row of logos looping on a CSS animation.",
    faqs: [
      installFaq("logo marquee"),
      { question: "Does it pause?", answer: "Yes. Hovering pauses it, and each logo lights up under the pointer." },
      { question: "Can I run two rows?", answer: "Yes. Stack two rows and reverse one for a layered effect." },
    ],
  },
  "mention-input": {
    name: "mention input",
    whenToUse: "Use it for comment and chat fields. It turns @people and #channels into inline chips inside a single-line input.",
    faqs: [
      installFaq("mention input"),
      { question: "How do suggestions work?", answer: "The menu springs in, items stagger, and a highlight slides between options as you arrow through them." },
      { question: "What can be mentioned?", answer: "People with @ and channels with #." },
    ],
  },
  "model-selector": {
    name: "model selector",
    whenToUse: "Use it to let people pick an AI model. The trigger morphs into the picker panel and a detail pane can follow the highlighted model.",
    faqs: [
      installFaq("model selector"),
      { question: "Is there a keyboard shortcut version?", answer: "Yes. The command-menu version opens a modal with Cmd or Ctrl+J." },
      { question: "What is it built on?", answer: "The Command menu." },
    ],
  },
  "morph-select": {
    name: "morph select",
    whenToUse: "Use it when you want a select whose trigger morphs into the option list. One surface grows from the button to a grouped, scrollable menu.",
    faqs: [
      installFaq("morph select"),
      { question: "Is it keyboard accessible?", answer: "Yes. Arrow keys, Enter, Escape and type-ahead work from the trigger." },
      { question: "How do options animate?", answer: "Options stagger in and one highlight slides between them." },
    ],
  },
  "multi-select": {
    name: "multi select",
    whenToUse: "Use it when people choose several options from a searchable list. Picked options become chips in the trigger.",
    faqs: [
      installFaq("multi select"),
      { question: "Can chips be removed?", answer: "Yes, with their own X or with Backspace on the closed field." },
      { question: "What if too many are picked?", answer: "Extras beyond maxVisible fold into a +N chip." },
    ],
  },
  pagination: {
    name: "pagination",
    whenToUse: "Use pagination for paged lists and tables. A shared layout pill slides between the active page numbers.",
    faqs: [
      installFaq("pagination"),
      { question: "How does the active page animate?", answer: "It uses the same shared layoutId technique as the sidebar active-tab highlight." },
      { question: "Is it only color changes?", answer: "No. The highlight slides between numbers instead of swapping color." },
    ],
  },
  "people-picker": {
    name: "people picker",
    whenToUse: "Use it to choose reviewers or assignees. A Request review pill morphs into a Pick reviewers panel.",
    faqs: [
      installFaq("people picker"),
      { question: "What happens when I pick someone?", answer: "A copy of their avatar flies from the list up into the header pill." },
      { question: "Does the panel fold back?", answer: "Yes. The surface grows from the button and folds back." },
    ],
  },
  "pixel-burst": {
    name: "pixel burst",
    whenToUse: "Use it as a click spark for buttons and success states. Wrap any area and every click sprays a ring of square pixels.",
    faqs: [
      installFaq("pixel burst"),
      { question: "Does it respect reduced motion?", answer: "Yes. Nothing fires under reduced motion." },
      { question: "Is it the same every time?", answer: "No. Spread and distance are jittered per click." },
    ],
  },
  progress: {
    name: "progress bar",
    whenToUse: "Use it to show completion. It is the Radix Progress with its fill driven by a motion spring.",
    faqs: [
      installFaq("progress bar"),
      { question: "Why a spring?", answer: "Jumps between values settle with a little weight instead of snapping." },
      { question: "What is it built on?", answer: "The Radix Progress primitive." },
    ],
  },
  "prompt-input": {
    name: "prompt input",
    whenToUse: "Use it as the composer for an AI chat. Variants include a layered composer with attachments and toggles, a card-style composer with a Private mode, and a generation-focused prompt bar.",
    faqs: [
      installFaq("prompt input"),
      { question: "What can the composer do?", answer: "It supports attachments, think, research and web-search toggles, and a mic button, depending on the variant." },
      { question: "Is there an image-generation version?", answer: "Yes. The generation prompt bar has mode, quality and aspect-ratio pills and a send button that swaps to stop." },
    ],
  },
  "radio-group": {
    name: "radio group",
    whenToUse: "Use it to pick one option from a few. It is the shadcn Radio Group with a filled dot that glides between options.",
    faqs: [
      installFaq("radio group"),
      { question: "How does the dot move?", answer: "It shares a layout id across items, so it glides instead of popping in place." },
      { question: "What is it built on?", answer: "The shadcn Radio Group." },
    ],
  },
  "reasoning-trail": {
    name: "reasoning trail",
    whenToUse: "Use it to show an AI's reasoning. While it works, the header shows a dithered thinking orb and shimmering Thinking text.",
    faqs: [
      installFaq("reasoning trail"),
      { question: "How do steps appear?", answer: "One at a time on a vertical rail, each node pulsing while active." },
      { question: "Is it collapsible?", answer: "Yes. It is a collapsible view of the reasoning." },
    ],
  },
  skeleton: {
    name: "skeleton",
    whenToUse: "Use skeletons as loading placeholders. It is a shimmer sweep instead of a flat pulse, in pure CSS.",
    faqs: [
      installFaq("skeleton"),
      { question: "Does it need JavaScript?", answer: "No. The shimmer is pure CSS with no animation loop." },
      { question: "Can it show on reload?", answer: "Yes. One variant shows the skeleton on first render and every reload, then crossfades to the content." },
    ],
  },
  slider: {
    name: "slider",
    whenToUse: "Use sliders for ranges such as pricing calculators, usage limits and filters. The thumb grows on drag and hover.",
    faqs: [
      installFaq("slider"),
      { question: "Is there a weighted version?", answer: "Yes. One slider's fill sloshes past the handle when you drag fast, then settles." },
      { question: "What is it built on?", answer: "The Radix Slider." },
    ],
  },
  "split-button": {
    name: "split button",
    whenToUse: "Use it for a primary action with alternatives. Pick an option and the main button relabels with a quick crossfade.",
    faqs: [
      installFaq("split button"),
      { question: "How does the menu open?", answer: "It unfolds out of the chevron with a morph while the options blur into focus." },
      { question: "Does the selection highlight move?", answer: "Yes. A highlight slides between options." },
    ],
  },
  switch: {
    name: "switch",
    whenToUse: "Use switches for settings that take effect immediately. It is the shadcn Switch with a spring-driven thumb.",
    faqs: [
      installFaq("switch"),
      { question: "What is different from the default?", answer: "A spring thumb, a press-down squish on tap and a smoother track color fade." },
      { question: "What is it built on?", answer: "The shadcn Switch." },
    ],
  },
  textarea: {
    name: "textarea",
    whenToUse: "Use it for feedback forms and prompt boxes. It grows with its content instead of scrolling.",
    faqs: [
      installFaq("textarea"),
      { question: "Is the growth animated?", answer: "Yes. The growth is a spring, not a snap." },
      { question: "Does it ever scroll?", answer: "It grows with its content, so it only scrolls if you cap its height in your own styles." },
    ],
  },
  "thinking-text": {
    name: "thinking text",
    whenToUse: "Use it as the label that shows an agent is thinking. A light sweeps across the text on a loop while the status phrase changes every couple of seconds.",
    faqs: [
      installFaq("thinking text"),
      { question: "What else is shown?", answer: "A pulsing dot trail and a live seconds counter sit beside the text." },
      { question: "How do phrases change?", answer: "They crossfade into the next one." },
    ],
  },
  "time-picker": {
    name: "time picker",
    whenToUse: "Use it to choose a time. It is the Date Picker's sibling, with the hour, minute and AM/PM in the trigger rolling independently.",
    faqs: [
      installFaq("time picker"),
      { question: "Is there a quick option?", answer: "Yes. A Now shortcut sets the current time." },
      { question: "How does selection animate?", answer: "The panel reuses the calendar's pop-and-ripple selection on every cell." },
    ],
  },
  toast: {
    name: "toast",
    whenToUse: "Use toasts for feedback after a submit or async action. It is Sonner themed to DitherUI's tokens.",
    faqs: [
      installFaq("toast"),
      { question: "Do I need a provider at each call?", answer: "No. Mount it once and fire it from anywhere." },
      { question: "What is it built on?", answer: "Sonner." },
    ],
  },
  tooltip: {
    name: "tooltip",
    whenToUse: "Use tooltips for short hints on icons and controls. It uses a fast spring pop instead of the default CSS fade.",
    faqs: [
      installFaq("tooltip"),
      { question: "Why not a slower animation?", answer: "Tooltips are small and frequent, so the motion has to be instant." },
      { question: "What is it built on?", answer: "The Radix tooltip primitive." },
    ],
  },
} as const satisfies Record<string, ComponentGuideCopy>

export type ComponentGuideSlug = keyof typeof ComponentGuides

/** Pure: schema.org FAQPage for one component's guide questions. */
export function buildGuideJsonLd(slug: ComponentGuideSlug) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ComponentGuides[slug].faqs.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })),
  }
}
