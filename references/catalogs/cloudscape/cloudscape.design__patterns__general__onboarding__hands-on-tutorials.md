# Source

https://cloudscape.design/patterns/general/onboarding/hands-on-tutorials

Hands-on tutorials

Hands-on tutorials provide contextual suggestions at decision points in workflows, and also clarify all the steps that need to be completed in order to achieve an objective.

View demo
On this page
About this page
Published: December 11, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
Building blocks

Hands-on tutorials have three key states: tutorials list, tutorial launched, and tutorial completed.

Tutorial list
Tutorial launched
Tutorial completed

Shows a list of all existing tutorials within the service. This is the first state that users see.

A
B
C
D
A.
Help panel

A help panel is a container that appears on the right side of the App Layout. It displays help content that relates to a concept, term, setting, option, or task on the corresponding console page.

B.
Tutorial panel

A tutorial panel is a container that appears on the right side of the App layout. It contains contextual hands-on tutorials that help users learn how to achieve objectives within the service.

The tutorial panel lists all existing tutorials for a service.

The tutorials relevant to the current page are displayed at the top of the list.

C.
Tabs

When a tutorial is launched, users can switch between the tutorial and help panel for additional information.

D.
Info links - optional

Info links allow users to switch between the help panel and the tutorial panel when a tutorial is active. Switching to the help panel doesn’t dismiss the tutorial.

Hands-on tutorials logic
Hands-on tutorials keep track of the status of tasks, not progress of individual steps

Each tutorial is composed of tasks, and each task is composed of steps. A task is achieved when users complete a series of steps.

For example:

Task - Creating a resource

Step - Naming the resource during resource creation

The hands-on tutorials pattern relies on page level validation for validating data on the page and surfacing an error message if needed.

For example: When a required field is left empty.

The status of each tutorial is either pending or completed. If users dismiss a tutorial before finishing it, its status will be tracked as pending.

Whenever a new tutorial is introduced, keep the tutorial panel open by default

Display the tutorial panel as open by default whenever a new tutorial is introduced. The panel should remain open on all pages, until manually closed. Once closed, the panel should remain closed.

When a tutorial is launched, keep the tutorial panel open through all relevant pages as users move through the workflow.

When first introducing the tutorial panel, add a -new label to the tab header and keep it for 30 days. See the guidance for announcing new features. 

Additionally, add the -new label to the title of any new tutorial and keep it for 30 days. 

An open tutorial panel with the -new label to indicate that this is a new feature. 

Enable different configurations than the recommended ones in tutorials
Don't prevent users from selecting configurations that are different from the tutorial's recommendation. Instead, inform users about potential consequences, if any.

In general, allow users to select configurations that are different from what is recommended, and still proceed with the tutorial. There might be some instances where selecting a non-recommended configuration can prevent users from achieving the goal they want. In such a case, add a warning alert to the annotation popover to communicate potential consequences.

Don't add the warning alert for steps where selecting a non-recommended configuration doesn't affect the end goal.

Preview
Code
Bucket
Option 1
Block public access
Create bucket

A warning alert within an announcement popover.

Key UX concepts
Hands-on tutorials are not a replacement for the help system

Hands-on tutorials serve the specific purpose of providing actionable suggestions at decision points in a particular workflow. Any help content that relates to explaining general terms or concepts within the interface should be clarified by using the elements of the help system. Information presented in the hands-on tutorials should require minimal effort to read and act upon. See the guidance for onboarding.

Don’t introduce tutorials for very simple flows

Tutorials create additional clicks and can be more obtrusive than helpful if used for very simple flows. Tutorials should be introduced to improve comprehension and add value that can’t be achieved with the use of existing UI elements in complex flows.

General guidelines
Do
If a tutorial includes a step that needs to be completed in another service, provide guidance for users to navigate to the correct service and return back to the tutorial after the step is completed. The underlying service should open in a new tab.
When introducing multiple tutorials, have the most relevant tutorials at the top of the list, with their cards expanded by default. Have all other tutorial cards collapsed at the bottom of the list.
Surface hotspots only when a tutorial is active. When the tutorial is dismissed, remove the hotspots and display the tutorials list state.
Don't
Avoid repeating concepts that should be handled by other UI elements on the page. See guidance for help system.
Don’t display multiple annotation popovers at once. The previous popover closes when a new one is opened.
Avoid providing guidance for optional actions within the flow, unless completing that action can be beneficial to the user’s overall comprehension of the service.
Don't hide tutorials that can't be launched yet. Use an alert to communicate prerequisites for launching the tutorial instead.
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
Tutorial panel

Follow the guidelines for tutorial panel.

Annotation popover

Follow the guidelines for annotation context.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Related patterns
Help system
The help system pattern allows users to easily and quickly access help within the interface and current workflow.
Help panel
The panel displays help content that relates to a concept, term, setting, option, or task within the main page content.
Tutorial panel
The tutorial panel houses contextual Hands-on tutorials that help users learn how to use an application.
Annotation context
The annotation context is an invisible layer on top of the interface. It tracks the progress of a launched tutorial and feeds dynamic content to the Tutorial panel in Hands-on tutorials. It also renders annotation popovers and hotspot icons.
