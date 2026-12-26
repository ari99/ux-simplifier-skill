# Source

https://cloudscape.design/components/top-navigation/?tabId=usage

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
Wizard
Cloudscape Design System
Components
Top navigation
Cloudscape Design System
Components
Top navigation
Top navigation

A global navigation element for applications that is consistent and persists across all application pages.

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
Published: June 12, 2022
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
For guidelines about how to structure the application's global functionality, see top navigation pattern.
For a dropdown menu with no button text, specify the menu title inside the dropdown menu.
Place important actions, such as Sign out, only within your navigation.
Use categories to separate sets of links that are unrelated to each other.
To conserve space, use the dropdown menu to group related and associated links.
Use icons without labels if they’re easily recognized. For example: Commonly used icons such as search, notifications, settings, and profile.
Don't
Don't use more than four controls in the utility navigation. To conserve space on the top navigation bar, use dropdown menus to group associated links and menus.
Don’t use a dropdown menu for one link or action. Instead, use a button.
Don't deactivate links or actions that can't be performed by users. Instead, don't display them in the top navigation. This helps free up limited space.
Don't use more than one top navigation per page.
Features
Structure
Application identity

The application identity tells the user which application they're using. Always link it to the homepage of your particular service, so users can learn more about it.


If you are pairing a logo with an application name, the application name is removed on smaller screens to conserve space. Follow the guidelines for responsive design.

Global search - optional

Search input – Users can search for global items and resources.

Autosuggest – A list of suggestions that users can choose from.

When space is reduced, the input is hidden until the user reveals it by using the search icon.

Controls - optional

To set up the utility navigation area in the top navigation component, you can add additional control types. These control types can be linked using:


Link buttons - This control uses button text alone or with a supporting icon. When you pair an icon with button text, you can hide the button text to conserve space if the icon is globally recognizable.

For example: Removing the user profile button text when it’s supported with the user profile icon.

External link buttons - This control links to associated content outside the application, such as help documentation.

Icon buttons - This control links to external pages. Only use icon buttons if they’re clear to the user without accompanying text. If the icon isn’t clear to the user, use a link button with adjoining button text.

For example: The notification icon can be used to link to a notification page.

Badge - Use to indicate a global state change on the icon, such as a badge to signify new messages.

Dropdown menu - Sets of menu items grouped together under one button. Both icon buttons and link buttons can have dropdown menu items.

Label: Used to describe its content type. Keep it concise, for example: Settings

Description: Used to provide more details related to the button label. For example, for the user name: user id or email address

Link to internal or external pages: Organize links with more frequently used links at the top of the list. For information about creating a user menu, see the top navigation pattern.

Dividers: Provide the ability to organize the menu by separating sets of links that aren’t related to each other.

Categories: Categorize sets of related links together. The category title works as a separator, so it can’t be selected. Nest categories to only one level, not multiple levels.

Overflow menu - optional

Provides access to functionality that is made available to the user where there is a space constraint. Users open this menu from a link button with this text: More


When space is reduced, controls are moved into the overflow menu in the order they appear in the navigation. Prevent controls that are frequently accessed or require monitoring from moving into the overflow menu. For example: Preventing notifications from moving into the overflow menu so it’s visible on all screen sizes.

Custom content - optional

Use custom content to render arbitrary elements within the top navigation. Using custom content is a full override. All structured props are ignored and your application owns everything inside the container, including layout and responsive behaviors.

Visual context - optional

This applies the built-in dark context, so nested components automatically adapt their colors. This toggles color context only. It does not change the component's structure or layout.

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
Overflow menu

For the overflow menu link button, use this text: More

Use the same label and link text when items are moved into the menu.

Dropdown menu

For button text, indicate the purpose of the menu set.

For example: Notifications

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

If providing both identity.title and identity.logo, use the same text for identity.logo.alt as for identity.title.

Provide alternative text via the ariaLabel property if there is no button text (icon variant), or if you are conveying additional information through means other than text (for example, color).

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
