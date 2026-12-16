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

### Stage 2 keyboard and external link review

- Commit reference — [Use the actual commit message if committing separately, or keep this under the existing Stage 2 entry.]
- Work and AI assistance — ChatGPT reproduced the open menu remaining visible after Tab left the header. It updated SiteHeader.vue to close the menu when focus leaves the header and HomePage.vue to open museum credits in new tabs with an external link indicator and screen reader notice.
- AI testing — The Vite build passed. In Chromium at 390px with and without touch emulation, Escape restored button focus from each original menu link. The menu was closed by the time focus reached the first museum credit. All four credits opened separate tabs with simulated museum responses. The exact state of my Chrome DevTools session was not observed.
- My evaluation — works! [Record your browser retest and what you kept or changed.]

#### Debugging prompts

> during this check, i noticed: *** [x] At phone width, open the menu, Tab to a link and press Escape. Check that focus returns to the button. NOTE: Does NOT return to the button.

> it stays focused on the last item i've tabbed to and will respond to enter (and sends me to another page - which we need to open another tab, not pull them away from our website) but will not escape. i am using **Chrome's mobile device emulator ** through inspect

> before applying the fix, i went through the provided checklist again in the chat. also, we need to find another middle photo, preferably from a different artist than the other two and has more color. also, i didnt think we had an ABOUT page or contact in our main navigation ... just Home Gallery and Cart... (no about, and only contact down at the bottom of that page). tabbing beyond contact goes to Find your collection button instead of menu closing. let me know of any other fixes before i download again.

ChatGPT consolidated the earlier fix with the navigation correction and selected Claude Monet’s Water Lilies (Agapanthus) from the existing museum assets. It verified the museum record, updated the image, credit, alternative text and introduction, and removed the About links and header Contact link. It checked the Vite build, layout at five widths, Escape on Home and Gallery, Tab to Find your collection with the menu closed, and new-tab handling for all four credits using simulated museum responses.
## Stage 3 — Gallery and museum search

Commit reference (proposed subject) — Add interactive room tour, searchable print gallery and Cleveland CC0 search

Significant user prompts, quoted from the planning and implementation conversation

> Single column mobile layout. Outlined and solid buttons. Remove explore the museum. And center the collection.

> Yes, let's exhaust Cleveland first and expand to other museums if necessary. Let's start with the Roman Study. Show me the actual CC0 artwork directly in the chat alongside the room mockups. Make sure the sizes we can get or are we able to get digital prints and print them any size?? At this point we just have to move forward with the assignment and we can fuss later about real integration of framing opportunities, etc.

> Well, I was referring to the console itself. Being off center with the artwork. The arrangement doesn't much matter to me provided it's balanced. This looks good. Approved. And Yes I'm happy with the complete 20 print collection. Yes, let's get on with the assignment. We only have 5 working hours to complete tomorrow. I want to finish what I can here on mobile tonight. Let's not take too much more time.

> Recommended for all. Go ahead and build the Stage 3 ZIP. 5 hours of time tomorrow to work on building and deploying excluding the video submission.

Assistance — ChatGPT helped curate Cleveland works, generated illustrative interiors, and wrote the Stage 3 Vue Options API components, Vite configuration, styles, catalogue, search and setup guide. The brief specified Vue, Vite, npm and Tailwind. The user selected the room views, adjusted placements and navigation, approved all 20 works and chose a separate live search.

Evaluation so far — The user reviewed mockups and source art before implementation. Automated checks by the assistant included a production build, Chromium interaction tests, live Monet data and simulated failed, empty and invalid responses. Direct cross-origin access failed in testing. The implementation now uses a Vite proxy and a Netlify rewrite. The assistant used the test environment’s outbound proxy for the live check. Deployment remains untested.

Student review before committing — Replace this line with your own checks, what you accepted or changed and why. Align the reference above with your actual commit subject.

### My evaluation

I installed the Stage 3 files and successfully launched the
application using npm run dev. I reviewed the homepage in
desktop and smaller browser windows and compared the
implementation against the previously approved mockups.

I identified several discrepancies, including excessive
whitespace around the room imagery, underlined artwork
titles, prominent museum navigation and the presentation
of artwork information on hover.

I requested a more immersive experience, separate lines
for artwork titles and artist names, and minimal external
museum references while maintaining assignment compliance.

I decided to address these design discrepancies in a
separate revision before implementing the shopping cart.

### Stage 3.1 • Design review and correction

Proposed combined commit reference — Add interactive rooms and searchable gallery with on-site artwork details

Significant prompts

> dont like it - i want to be immersive.
> instead of being separated by a dot, have the title then the artists name on separate lines
> I want to keep them on my page as much as possible and dont want them to go to the museum. i want minimal (only necessary for legal use for commercial purposes and assignment requirements). link in product view? want it as far from the homepage and gallery as allowed. Certainly dont put it in our header. Review and confirm all design choices and abide by those unless we are missing an assignment requirement.
> kind of... dont underline the artwork names. the page looks less refined than our mocks... review and report discrepancies. I want what we spent good time choosing.

> yes, lets continue : review the current Gallery and Product View screenshots next, consolidate all discrepancies, and then prepare one coordinated Stage 3.1 correction.

My evaluation of Stage 3 — I reviewed the homepage on my laptop and rejected the ivory side margins, the dot between title and artist, the underlined artwork names and the prominent museum navigation. I asked for a comparison against our selected mockups and the instructor's requirements.

AI assistance — ChatGPT compared the Stage 3 implementation with the design references, reviewed the assignment and Cleveland's open-access policy, rendered Gallery and Product View from the ZIP, and prepared seven Vue/CSS replacement files. ChatGPT retained catalogue descriptions and prices for REQ-008, used the Stage 4 print price schedule, moved discovery inside Gallery and tested the changes in Chromium. The live Vite proxy could not reach the upstream host in that test environment. ChatGPT used captured API data to check the results interface.

My review of the changes — all took place inside chatgpt this round.

Additional prompt

> nav buttons on mobile should still be centered  (not at the bottom), i thought our footer was red wasnt it?


NOTES: 
I identified two differences in the mobile screenshot. ChatGPT restored the oxblood footer with ivory text, centred the arrows vertically and used narrow visual controls beside the outer frames on two walls.
During manual testing, I identified insufficient separation between the room perspective controls and the interactive artwork thumbnails. I requested increased spacing to reduce accidental selections and improve usability - manually fixed.  I retained the original visual diameter of the dots while increasing their interactive target areas.

I reviewed the revised implementation against my approved
mockups and tested the gallery filtering, sorting, search,
product selection, dynamic pricing and state preservation.

I manually added the Tailwind gap-3 utility to improve
consistency between the gallery action buttons and filter
controls.

I identified an image cropping issue, insufficient spacing
between perspective controls and artwork thumbnails, and
inconsistent room navigation styling. I requested targeted
CSS guidance to address these issues.

I verified that the live Cleveland Museum of Art API
returned a successful HTTP 200 response using Chrome
Developer Tools and confirmed that artwork could be
viewed without leaving the website.

I successfully completed the Vite production build and
launched the production preview.

## Stage 4 — Product configuration, persistent cart and simulated checkout

Proposed commit reference — Stage 4 - Add print options, persistent cart and simulated checkout

Significant prompts

> Let's go with your recommendations for all. Show me the desktop and mobile mockups directly in the chat before building the Stage 4 ZIP. For the checkout, I'd like the idea of the automatic cart clearing upon confirmation if it can satisfy the requirement in the assignment?

> Yes, I can see them now. Let's go with your recommendations and build the Stage 4 ZIP. Take out the museum link from the header.

> okay that worked. stage 3.1 is committed and pushed. lets move on to stage 4 with all our revisions incorporated.

Design review — I chose the approved shopping flow, asked about clearing the cart after confirmation and requested that my Stage 3.1 revisions be carried forward. The design includes both a manual Clear Cart action and automatic clearing following confirmation.

AI assistance — ChatGPT reviewed the pushed Stage 3.1 source and adapted the previous Stage 4 code to preserve the product dialog, on-site discovery, navigation and manual styling choices. ChatGPT wrote or adapted the Vue components, shopping styles, configuration grouping, localStorage logic, price calculations and simulated order process. ChatGPT tested the build and shopping interactions using Chromium, including a $353 order, reload, removal, grouping and confirmation. The discovery regression check used test data.

My evaluation — ### My evaluation

I implemented the revised Stage 4 files and tested the
product configuration, matting, frame finishes, quantity
controls and dynamic pricing.

I verified cart calculations using a sample order totalling
$353 USD. I tested adding, removing and modifying products,
including identical configurations and different matting
selections.

I inspected localStorage using Chrome Developer Tools and
confirmed that product selections, quantities and totals
persisted after refreshing the browser.

I tested both manual cart clearing and automatic clearing
following simulated checkout.

I also reviewed responsive layouts, keyboard accessibility
and the production build. All tested functionality worked
as intended. I accepted the implementation without
requiring further revisions at this stage.

## Stage 5 — In Your Space

Proposed commit subject — Add interactive Canvas wall preview with private photos and branded PNG export

### Significant prompts

> Yes, let's move on to Stage 5. What decisions do we need to make before building the ZIP? Let's see the desktop and mobile mockups directly in the chat as well.

> I want to ensure my AI usage is going to be correctly attributed And not just all go with recommended. Do we have other decisions that will be Incorporated upon implementation and deployment?

> 1. Money
> 2. Ivory
> 3. Wordmark
> 4. Refresh or code
> 5. Position and scale
> 6. Offer at each step. Yes if we have time. If not, this will be done later.
> 7. Yes. I want to include them right after transfer

> Yes, you interpreted my autocorrect correctly. Go ahead and build the Stage 5 ZIP with my decisions incorporated.

### Decisions and assistance

I confirmed that I meant Monet and refresh or close. I chose the ivory default wall and a Stillwell wordmark on downloads. I wanted a visitor to be able to reset placement without losing their framing and size decisions. I chose to retain the photo across page sections only in the current tab's memory. I asked for optional hands-on work as time allows.

### Revision after Stage 4

> okay stage 4 is committed and pushed. lets move on to stage 5 with all our revisions incorporated.

ChatGPT compared the existing Canvas package with the pushed Stage 4 source and adapted the routing, navigation, Gallery action and shared product controls. It wrote the Canvas code and styling, including local photo selection, surface outlining, tint, drag and keyboard controls, size and framing updates and branded PNG export. It retained the existing room presentation, Gallery spacing and cart logic. Two presets use room images and the navy wall uses Canvas drawing.

Assistant checks included a Vite production build, Chromium viewport tests, all 20 curated print selections, mouse and simulated touch movement, keyboard controls, photo validation, tinting, PNG download, photo removal and refresh, the $318 configured cart and the Stage 4 cart regression tests. These are separate from my own testing.

### My review and evaluation

I tested the In Your Space functionality using the local
development environment. I reviewed the wall presets, artwork
placement, framing options, wall recolouring, image uploads,
download functionality and shopping cart persistence.

I successfully tested JPG and PNG uploads and downloaded
previews using both preset rooms and an uploaded photograph.

I identified an issue with the visual scale of the artwork
relative to the surrounding architecture. Assuming an eight-foot
ceiling, the displayed artwork appeared considerably larger
than the selected print dimensions.

I questioned the scaling calculations and requested that
artwork proportions, original museum dimensions and available
print sizes be considered in future revisions.

I also explored the possibility of introducing a Made to
Measure consultation service for custom artwork dimensions
and arrangements.

After reviewing the assignment requirements and marking
rubric, I decided to defer these additional business features
until after submission. The existing Canvas functionality
provides an interactive visual approximation of artwork
placement, rather than a dimensionally calibrated architectural
representation.

I accepted the Stage 5 implementation for the purposes of
this assignment, with the scaling limitation documented.
