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