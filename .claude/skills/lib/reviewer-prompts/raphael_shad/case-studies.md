# Raphael Shad - Case Studies (AI Interfaces)

Full verbatim quotes and examples for each principle.

---

## Pair Audio with Visual Feedback

**Verbatim quotes:**
> "One of the first things that I noticed was that when I was speaking um it wasn't there was no visual feedback um making it clear that my voice is actually recognized by the microphone um and then similarly when the uh voice was answering um there was no sort of like visual indication um that that's what's happening so for example if our laptop was a mute uh we were not sure whether demo is broken or what's going on so important I guess to kind of pair multimodal cues um so not just rely on voice um in these type of scenarios where you do have a screen"

**Bad Example:** Vapi — No visual indication when user speaks or when AI responds

---

## Support Natural Conversation Behaviors

**Verbatim quotes:**
> "When you're talking to a human um the latency is really important and also interruptions and it felt pretty fast and pretty natural when we were conversing I wonder what would happen if we tried to interrupt"

**Bad Example:** Vapi — "It didn't pause uh when you were interrupting and then two um it entirely missed um your your question when uh when it actually got done with with its own sort of agenda"

---

## Latency Is the Interface

**Verbatim quotes:**
> "The latency is the interface in some ways and that how fast it responds to you the longer it takes the less it feels like a natural conversation and the more it feels like you're talking to a robot the whole point is to make it seem like you're talking to a human"

> "Latency is is an issue huh that's what kind of like breaks the illusion of this being a real person"

**Good Example:** Vapi — "The voice felt incredibly realistic it felt like I was talking to a human... just the latency was the only thing that gave me a clue that maybe this was not a human"

---

## Expose Performance Metrics in Dev Mode

**Verbatim quotes:**
> "One of the things that I actually do really like here is that they always because it's developer Focus they always rendered um kind of like a little label that shows you instantly for each each answer the milliseconds of the delay um really kind of building you an intuition you know how many milliseconds feels natural ver it kind of feels like oh I'm talking to a robot"

> "Whenever you can and are in this situation like what are all the things that you might be able to expose such as kind of the milliseconds of latency kind like think of it as Dev mode versus sort of like production mode"

**Good Example:** Vapi — Shows millisecond latency labels for each response

---

## Use Canvas for Complex AI Workflows

**Verbatim quotes:**
> "Canvas has really emerged as a really interesting kind of almost new document type um that seems to lend itself pretty well to not just kind of for design tools or or kind of brainstorming tools but lends itself really well for these sort of modeling these kind of like AI processes"

> "It's great because it gives us the user a visual overflow of exactly what steps the agent is going to take and we can control what it should do at each of these steps"

**Good Example:** Gumloop — "A big open-ended canvas that we can pan around and zoom in on that gives us a bunch of uh boxes for each step in the flow"

---

## Use Color Coding with Legends

**Verbatim quotes:**
> "One of the things that does pretty well is um using color um to show different type of notes um kind of like input actions um output Etc I almost feel like I would want like a legend like which color is what"

**Needs Improvement:** Gumloop — Uses color effectively but lacks a legend

---

## Adapt Fidelity to Zoom Level

**Verbatim quotes:**
> "Because it is uh canvas um kind of having different Zoom levels showing different Fidelity so right now we're so zoomed out I can't read any of the small text why not just kind of hide it and make the note almost collapse it into just you know in this case a brown Block in this case a Yellow Block to kind of give different Zoom levels different fidelities"

**Needs Improvement:** Gumloop — Shows unreadable text at distant zoom levels

---

## Showcase Branching Power

**Verbatim quotes:**
> "The canvas and modeling these kind of like AI ancient decision trees gets really really powerful when it isn't something you could just kind of like linearly write in a document like a recipe first do this then do this then do this but really the power is in sort of like the multi-dimensionality in the branching um and so for as a starter template to kind of like explain the power of this tool to mod these processes I think one that is multi-dimensional would really showcase the power of this"

**Needs Improvement:** Gumloop — Starter template was too linear

---

## Enable Inline Documentation

**Verbatim quotes:**
> "Another Advantage for this too is that you can just add text blocks kind of next to these as instruction so here was a template that that we just pulled down to get started with and it's got big text explaining you know if you're going to customize this here are some things that you should consider which is helpful as you're just jumping in and trying to learn a product for the first time"

**Good Example:** Gumloop — Template includes instructional text blocks

---

## Turn Example Prompts into One-Click Buttons

**Verbatim quotes:**
> "Whenever you have a free form uh text box where basically you're expected to prompt um write text as an instruction for the llm um kind of the AI engine uh to use as an input having some examples um to just kind of like turn examples into buttons where with a single click you can basically fill out uh like a pretty reasonal example is um is something that's you know really good to start"

> "It's hard sometimes you come here and you're like I'm not sure what to use this for and you you're staring at the blank canvas effectively and this gives you some suggestions to make it easy to get the value of the product"

**Good Example:** Answer Grid — Pre-built prompt suggestions as clickable buttons

**Good Example:** Polymet — "It looks like a bunch of pre-built prompts that are ready to go"

---

## Dynamically Suggest Prompts from Context

**Verbatim quotes:**
> "I would take this even a level further I think it's not just for examples where you know as a demo um but what if you can guess or infer from other context of your application like what might be like a good prompt even as you're kind of using the application and then make them single click as opposed to just being static examples so get collapsing sort of like suggested prompts into buttons I think is like a really interesting kind of dynamic uh uh pattern here"

---

## Build Richer Prompt Builders for Domain Terminology

**Verbatim quotes:**
> "The prompt is entirely there were examples for the prompt but it was basically completely free form and I meant not be familiar with some of these kind of design terms kind of glass morphic or skoric or flat design or gradient or whatever um and so having maybe a interface here um that gives me sort of like selection and ideas kind of almost like pills maybe these are design terms that can almost like you know like Lego bricks can like drag in versus just I need to know these terms and just type them"

> "The good news it can be anything bad news it can be anything... the worry as a user when using these interfaces is that you're worried you're going to tell it something like glass morphic and it's not going to know what that is and you're going to wait for 2 minutes for it to generate it and then it's it's not going to be the thing that you expected"

**Needs Improvement:** Polymet — Free-form prompt without guidance on design terminology

---

## Bring Selection UI Closer to Input

**Verbatim quotes:**
> "You can almost imagine how you could highlight certain parts of the script and then from a drop-down there kind of choose suggest but then also kind of standard um uh part of this this Library kind of like you know just try point to myself... there's like a lot of kind of like interplay with the text interface to the left"

> "Opportunity um to potentially bring some of the selection UI kind of closer to the input itself the text um uh I think there's a lot of room there to grow"

**Needs Improvement:** Argil — Body language selection was separate from script editing

---

## Show Sources Inline with Answers

**Verbatim quotes:**
> "This is another common pattern that we see where if AI is going out and doing a thing how do you know you can trust the results that it brings back you know sometimes it hallucinates sometimes it gets the wrong thing and so by having a source closely attached that you can just you know Click on each of these right here you can see immediately where the sources came from it helps us to be able to validate and Trust the data that the AI agent is bringing back"

> "The pattern of having the footnotes almost directly in the answer is a really really successful pattern"

> "Just like an academic papers of the past um footnotes you have your references like from which paper which data source you actually draw a conclusion now we kind of see this pattern more and more in software"

**Good Example:** Answer Grid — "You can click into each of these and see where it got the information from"

---

## Make Each AI Action Visible

**Verbatim quotes:**
> "What's cool is it's almost like every cell of the spreadsheet gets its own AI agent to get the data that we want which is pretty incredible it's like a spreadsheet on steroids"

> "You can see each agent working we get the feedback in every single cell"

**Good Example:** Answer Grid — Shows agent activity in each spreadsheet cell

---

## Show Progress During Long Generation

**Verbatim quotes:**
> "We've got some animations that are um trying to keep us entertained and engaged says at the bottom assembling pixels with tweezers so I got some humor in the messages that are popping up um but you know are we going to be waiting 10 seconds or we're going to be waiting 10 minutes here it's a little unclear"

> "They kind of appear and disappear pretty quickly I almost um for kind of more technical audience um would love to see kind of like a log to actually see kind of what's going on under the hood and then also kind of Step by Step just kind of keeping it on the screen um so you kind of see the progress of the machine"

**Needs Improvement:** Polymet — Humorous loading messages but no real progress indication

---

## Use Progressive Disclosure for Long Waits

**Verbatim quotes:**
> "Maybe some good prior art um to borrow from there is today's uh kind of uh uh meta search engines for flights and they also take a while and they already show you kind of in a low resolution some early results and you can always start to interact with the filters ask and more results come in"

---

## Trade Fidelity for Immediacy

**Verbatim quotes:**
> "The easier or the faster part in generating this is actually in creating the voice and the hard part is it takes many minutes to actually process and generate the video with the right lip movement to match the text that you've entered and so rather than showing you something you know lips moving that is off from what you what you've uh put in they first show you just kind of a blurry version with the audio so you can get a sense of like what it's going to be like then you click generate here"

> "They're trading off um basically uh Fidelity for immediacy and basically putting the human kind back in the loop because if it was just a generate button right we would wait for 12 minutes uh figure out that something is not quite right and then kind of like you know give the machine a new prompt and wait until it comes back so this is a really uh clever trick uh to really kind of create this iterative human machine collaboration interface"

**Good Example:** Argil — Shows blurry video with accurate audio for quick iteration before 12-minute full render

---

## Preview Options Before Selection

**Verbatim quotes:**
> "It's cool here that as you hover over these you can see the different uh samples of of what will happen"

**Good Example:** Argil — Hover previews for body language options

---

## Support Incremental Changes

**Verbatim quotes:**
> "What if I said okay explain your changes okay so so so make this make the sidebar blue... now we're waiting again hopefully this will be faster hopefully it's like an incremental change right where we can sort of only submit to Delta and not like do sort of like a single shot do the whole thing over again um not just for kind of to weight but also for you know resources um preserve kind of the the existing um design that we did like"

> "Any interface designer or technical team kind of figure out the challenge of how to kind of add sub prompts or how to only change kind of iteratively um that that's kind of like really the the frontier"

**Good Example:** Polymet — Allows editing individual elements without regenerating the entire design

---

## Show What the AI Understood (and Missed)

**Verbatim quotes:**
> "What are the things the machine actually respected from your prompt and where did it sort of like ignore or struggle with kind of giving that feedback back to the human and the prompt maybe with like little squiggly lines or kind of things or with color kind of showing you know what did it index on from The Prompt and execute on and what did it sort like maybe your fail if there could be sort of like that feedback loop then it can help the human to refine their prompt"

---

## Design AI That Learns from Conversation

**Verbatim quotes:**
> "I threw at a curveball and it totally adjusted cuz when I typed in the form here I told it that my name was Aaron and a simple system would just keep referring to me as Aaron throughout the entire call and halfway through I told it oh no actually this is not Aaron this is Steve and it referred to me as Steve after that... so it actually learned from the conversation"

**Good Example:** Retail AI — Adjusted to name correction mid-call

**Needs Improvement:** Retail AI — "Build on that there's room for improvement where you could then not just say like oh sorry I made a mistake but actually follow sort of like your cue of you you know knowing um uh Aaron right um but he's on vacation but it kind of like just shut down"

---

## Let Content Generate Custom UI

**Verbatim quotes:**
> "Some of the uh adap interface that we see emerge um based on the content of for example an email or document the interface then dynamically changes which typically isn't you know static software typically wasn't the case and so here it's kind of like the input is the actual content and then the output of the AI llm is then the UI to interact back with that content"

> "With AI now we don't need to show all the buttons we can just show you the buttons that are relevant"

**Good Example:** Zuni — Shows email-specific response options that change per message

---

## Balance Adaptation with Predictability

**Verbatim quotes:**
> "The challenges of course are kind of predictability people love to have like their you know billion buttons and like the exact place"

> "The buttons and the responses are technically changing for every single email but the the keys that you're pressing do not and so you can kind of keep your hand right there and and know what to expect each time"

**Good Example:** Zuni — Dynamic buttons but consistent keyboard shortcuts (Y, N, etc.)

---

## Show Appropriate Follow-up Inputs

**Verbatim quotes:**
> "The first one here it said confirm a call time and the UI actually knew that that we needed input of what call time should we suggest and so it knows the next step based on which response you want to give which it's showing you a custom UI for how to respond and not showing you a list of five text boxes of which maybe one is the one that you should fill out and respond"

**Good Example:** Zuni — Showed time picker only when "confirm a call" was selected

---

## Consider Higher Levels of Abstraction

**Verbatim quotes:**
> "What's the right level of abstraction to reply to an email in the future so this still makes me kind of process each email just maybe like a little faster but I still have to go do it um if you go like higher level abstraction can s like an email inbox of the future just kind of like autopilots do that for me"

> "What if um sort of like the best guest draft for that email would already be sitting in the inbox for me and then I can on a higher level than so like text editing I can uh prompt it to change it"

---

## Use Keyboard Shortcuts Without Modifiers (Carefully)

**Verbatim quotes:**
> "Being able to access all these adaptive kind of like uh uh options by just keyboard shortcut with a single letter um is uh is is really on point"

> "One kind of interaction design challenge with these hot keys that are not like with a modifier key like a keyboard shortcut so command C for copy for example has a modifier key but these are just hot keys where I just press y it just does it right um but what if I think that my cursor is focused inserting text and I want to kind of reply yes then basically my first y keystroke like submits a button right and so there's always this challenge of really being very clear when an input element is focused and you're typing versus now typing on the keyboard will just do stuff in your UI"

**Good Example:** Zuni — Single-letter shortcuts for fast email triage

**Risk to Consider:** Confusing focus states when text input is nearby

---

## Make Run/Execute Actions Obvious

**Verbatim quotes:**
> "Interesting choice kind of like the the Run button was there like this Arrow up um there's probably well first of all kind of uh very interesting choice kind of like oh send the agents are like up to the cloud almost um sent them off uh and then maybe as a second point maybe there's some improvement kind of to make make this button a little bit clearer like how to actually you want people to click this button basically kind of like Run play Go"

**Needs Improvement:** Answer Grid — Arrow-up icon for "run" was unclear

---

## Consider Showing Results Progressively

**Verbatim quotes:**
> "You can see each agent working we get the feedback in every single cell um curious if they're going to come back in one at a time or all at the same time oh all at the same time"

---

## Consider the Backend Experience

**Verbatim quotes:**
> "You're hinting kind of you know the backside of this product that we currently don't see um but you can imagine like really rich UI AI UI that then kind of shows what happened during the call to the um call center operator uh that is a whole other side of this this technology"

> "There's a transcript and and a lot more information that a human could then follow up on so this eliminates a lot of the grunt work"

**Consideration for:** Retail AI — Backend dashboard for human operators
