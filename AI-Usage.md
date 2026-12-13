# Stillwell Gallery — AI usage

## Stage 1

- Commit reference (use the exact commit message) — [fill in before committing]
- Work — Set up the Stillwell Gallery introduction with Vue, Vite and Tailwind CSS.
- AI assistance — ChatGPT prepared the scaffold, configured local fonts and colours, checked the font licences and simplified the first screen and documentation.
- My evaluation — [Describe what you tested and what you kept, changed or rejected.]
SIDE NOTE: It took more than a few attempts to get to this point, but becasue of this, I found a cool powershell command    -WhatIf    allowing me do try scenarios before running them. I remove this peice when I am ready to run the command. 
In this instance, it was: 

Get-ChildItem -Recurse -File |
Where-Object { $_.BaseName -match ' \(\d+\)$' } |
Rename-Item -NewName {
    ($_.BaseName -replace ' \(\d+\)$', '') + $_.Extension
} -WhatIf

 There was a considerable amount prep work and revisions that took place inside ChatGPT to get the mocks with layout and visuals, along with the functionality to the place I wanted them to be. I had everything categorized to take the project one step at a time. My instructions were not as clear as I had hoped and the chat decided to create the entire project... It has not been used yet, but is being kept for a later reference to see at the end how each differ pending on how the stages are implemented on a stage by stage basis. 
 
 The clean file has been renamed, had to create a README file to show the instructions to get things running. 

 Ran commands in README.md file. It all works and passes all checks. 

### Prompts

> Yes, let's start with a fresh copy. Prepare Stage 1 only with the ZIP, setup instructions, and an explanation of each file. . I'll run it and review the small changes before we move on. Mix of both. Note preserve the approved design and completed reference for records

> i think we are getting a little spun out of control. you okay? need me to create a project folder or something? some of these documents don't make sense or are non-sensical to my project.... please revisit document package step 1 and verify and update any changes to make a lean package with all needed components.... only include what is necessary for the assignment and documentation. ask any questions you need to before starting
**** CONTEXT **** had been working in the same chat over a day creating mock ups. this is after i asked it to start with stage 1 and it created the entire zip file for a finished project...


## Stage 2 — Responsive homepage and navigation

- Proposed commit message — `Build responsive homepage, header, footer and Vue navigation`. Update this reference if the actual message differs.
- Work — Replaced the introduction with a single-page homepage, responsive navigation, a local artwork collection, About section and footer.
- AI assistance — ChatGPT reviewed the assignment and approved Modern Oxblood reference, adapted the existing design, artwork, room image and fine-line cart, wrote the Vue Options API components and styles, and prepared the instructions and both ZIPs. The room background was generated previously. The three artwork images are museum reproductions.
- Decisions — Use Gallery for the combined collection and future shop. Add About and Contact links to reach the requested sections. The cart is disabled. Live search, shopping and Canvas remain for later stages.
- AI checks — Built with Vite and tested in headless Chromium at 320, 390, 768, 1024 and 1440 CSS pixels. Checked page width, image loading, source credit visibility, internal link targets, skip link, Gallery navigation and mobile menu keyboard behaviour. Adjusted the narrow-screen headline and restored the approved cart graphic before retesting.
- My evaluation — [Before committing, record what you tested, the results, what you kept or changed and why.]

### Stage 2 prompts

> lets get stage 2 going for Stillwell. what are we going to include and do you have any questions before proceeding? include prompts in the ai usage that pertain to this section of the project.

> Recommended for 1–5, 6=C. Go ahead with Stage 2 that includes: Build responsive homepage, header, footer and Vue navigation. Make sure the README includes the instructions and explanations and the AI-Usage.md includes all relevant prompts. Stage 7, yes, yes, yes, yes, no

The recommendations covered the approved red layout, single-page Vue components, local CC0 artwork, About on the homepage, Contact in the footer, short code comments and fuller README explanations. Option C requested both ZIPs. The final answers confirmed Stage 1 setup, display, evaluation, commit and push, with no code changes.

### Earlier prompts that informed this design

These prompts are from the original design and setup record. The broader requests about later features are included for context only.

> Looks good. Let's start building the red version with Vue and Tailwind. Keep the code lean and clearly organized, and explain the file structure and main sections so I understand how it works. That said, let's get the pre coding AI prompts in for the AI read me Md file and then start building out in 6 clear steps. Produce documentation as to what was created and choices made. Ask any questions before proceeding.

> proceed with the recommended Vue Options API + Vite + Tailwind setup and a local project ZIP,

> Red. Make all white text on red background Bolded and if on buttons, centered vertically and horizontally. Do not forget to Source each artwork on mobile. Same on desktop. Make the curated collection images larger but give as much padding around them as now. The pause 2 seconds button on gallery page change to pause icon. More space between add to cart and save for later link. Place wall preview and back to gallery buttons above presentation.

