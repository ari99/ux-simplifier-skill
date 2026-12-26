# Source

https://cloudscape.design/components/tutorial-panel/?tabId=usage

Cloudscape Design System
Get started
Foundation
Components
Patterns
Demos
AI
GitHub 
Components
Action card
AI components
Alert
Anchor navigation
App layout
App layout toolbar
Attribute editor
Autosuggest
Badge
Board components
Box
Breadcrumb group
Button
Button dropdown
Button group
Calendar
Cards
Charts
Charts (Legacy)
Checkbox
Code editor
Code view
Collection preferences
Collection select filter
Column layout
Container
Content layout
Control group
Copy to clipboard
Date input
Date picker
Date range picker
Dialog
Divider
Drawer
Dropdown
Error boundary
Expandable section
File uploading components
Flashbar
Form
Form field
Grid
Header
Help panel
Icon
Icon provider
Input
Item card
Key-value pairs
Link
List
Live region
Modal
Multiselect
Navigable group
Option list
Pagination
Panel layout
Popover
Progress bar
Property filter
Radio button
Radio group
S3 resource selector
Segmented control
Select
Side navigation
Skeleton
Slider
Space between
Spinner
Split panel
Status indicator
Steps
Table
Table atomic components
Tabs
Tag editor
Text content
Text filter
Text area
Tiles
Time input
Toggle
Toggle button
Token
Token group
Tooltip
Top navigation
Tree view
Truncated text
Tutorial components
Annotation context
Hotspot
Tutorial panel
Wizard
Cloudscape Design System
Components
Tutorial components
Tutorial panel
Cloudscape Design System
Components
Tutorial components
Tutorial panel
Tutorial panel

The tutorial panel houses contextual Hands-on tutorials that help users learn how to use an application.

Get design library
Browse code
View in demo
Playground
API
Testing
Usage
On this section
General guidelines
Features
Writing guidelines
Accessibility guidelines
About this page
Published: December 11, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Always implement a tutorial panel with an accompanying help panel. Follow the guidelines for help system.
Display the tutorial panel as open by default whenever a new tutorial is introduced. After a user closes the panel, it should stay closed. Make sure to store your users' preferences.
When a tutorial is launched, keep the tutorial panel open through all relevant pages as users move through the workflow.
When first introducing the tutorial panel, add a -new label to the tab header and display it for 30 days. For more information, see announcing new features.
Don't
Don’t dismiss a tutorial when users close the panel. Only dismiss a tutorial when the Dismiss tutorial button is initiated.
Don’t dismiss a tutorial when users open the help panel. Users should be able to move between the help panel and the tutorials panel when a tutorial is launched.
Features
Placement
App layout

Place the tutorial panel in the tools region of the app layout.

Collapse button

The angle-right icon button allows users to collapse the panel. Collapsing the panel doesn't dismiss the tutorial.

States

The content, function, and structure of the tutorial panel differs between the three states mentioned below.

Tutorial list

This is the first state that users see. It displays a list of all existing tutorials within the application. Users see this state when no tutorial is launched.

Tutorial launched

In the tutorial launched state, users see a list of tasks and their underlying steps that users must complete in order to complete the tutorial. This state provides a way to dismiss the tutorial and remove hotspot icons from the interface.

Tutorial completed

After the user completes the tutorial, this state displays a congratulatory message and provides a link to give feedback about the tutorial.

Controls
Exit tutorial button

When the tutorial has been launched or completed, the Exit tutorial button returns users to the tutorials list state.

Choosing the Exit tutorial button dismisses any active tutorial.

Tutorial list content

In the tutorial list state, all the content is static. Because the tutorial isn’t launched, all of the content in this view is provided by the tutorial panel itself and not the annotation context. The role of the annotation context is to provide information to the tutorial panels that’s specific to a launched tutorial.

Title

For a tutorial title, use action-oriented text that calls on users to engage with a tutorial.

Description

Summarize how the tutorial can help users learn an application.

Download button

Use a Download button to provide a text equivalent for non-interactive tutorials. When the information is laid out in a text format, it reduces the number of interactions needed to retrieve guidance. This makes the content more accessible for users who are using assistive technology and for accommodating for personal preferences.

Expandable tutorial card

Angle up and Angle down icon - Expands or collapses a tutorial card.

Card header - States the objective of the tutorial.

Card description - Gives a brief overview of the tasks needed to complete the learning objective of the tutorial. 

External link - optional

Provide an external link to any external help content or pricing related documentation, if available.

Prerequisites alert - optional

An info alert is used to communicate prerequisites for for tutorials that can't be launched until the prerequisites are complete. Not all tutorials have prerequisites.

For example, a prerequisite to start a tutorial about how to visualize analytics for a given resource would have a preexisting resource in the application.

Provide an external link to documentation related to completing the prerequisite.

Learn more external link

A learn more external link leads users to more information about the particular flow by opening the associated help documentation page in a new tab.

Start tutorial button

A tutorial is launched from the Start tutorial button.

If the corresponding tutorial can’t be launched yet because of pending prerequisites, show the Start tutorial button in an inactive state, along with an info alert in the tutorial card.

Tutorial launched content

In the launched state, the tutorial panel consists of static and dynamic content. The tutorial panel determines the structure of the presented information and provides the portions of the strings that are static. The static content is like a template provided by the tutorial panel. Static content is the same across all tutorials.

For example: Task 1:, Step 2:.

The annotation context provides the dynamic content to the tutorial panel. Dynamic content changes across tutorials because it's specific to the user's goal. Dynamic content consists of the title of the tutorial, tasks, and steps.

For example: Host a static website, Catalog audio archives.

The tutorial panel renders this text to make it visible to users.﻿

Title

The title states the main objective that users will achieve by completing the tutorial.

Tasks

For tasks, do the following:

List out the number of steps needed to complete the task.

Show the names and statuses of tasks in a launched tutorial.

Steps

List out the steps required to complete a task.

Dismiss tutorial button

The Dismiss tutorial button dismisses the tutorial. It removes the hotspots and annotation popovers from the page and brings users back to the tutorials list.

Tutorial completed content

The annotation context injects the title and completed screen description text into the tutorial panel. The tutorial panel then renders this text.

Title

The title states the main objective that users achieved by completing the tutorial.

Completed page description

After a tutorial is completed, the description summarizes what the user learned from the tutorial and what objectives the user achieved.

Completion page title

A congratulatory message communicating the completion of the tutorial.

Feedback link

The feedback link opens a feedback mechanism so that users can provide insights about the helpfulness of the tutorial after they’ve completed it.

Writing guidelines
General writing guidelines

Use sentence case, but continue to capitalize proper nouns and brand names correctly in context.

Use end punctuation, except in headers and buttons. Don’t use exclamation points.

Use present-tense verbs and active voice.

Don't use please, thank you, ellipsis (...), ampersand (&), e.g., i.e., or etc. in writing.

Avoid directional language.

For example: use previous not above, use following not below.

Use device-independent language.

For example: use choose or select not click.

Component-specific guidelines

Follow the guidelines for annotation context.

Title

Tutorial list title:

If there are multiple tutorials in the list, use this text: Choose a tutorial

If there is only one tutorial in the list, use this text: Start a tutorial

Tutorial launched title:

Follow the guidelines for annotation context.

Tutorial completion page title:

For the default success message, use this text: Congratulations! You completed the tutorial.

You can change the default to whatever fits your use case best.

Buttons

Tutorial list download button:

Use this text: Download PDF version

Tutorial dismiss button:

Use this text: Dismiss tutorial

Expandable tutorial card

Card title:

The card title should be consistent with the end objective that the user is trying to achieve.

Begin titles with an active verb.

For example:

Host a static website

Catalog audio archives

Card description:

Keep the content clear and concise.

In a bulleted list, summarize what the user learned from the tutorial.

Start tutorial button:

Use this text: Start tutorial

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
