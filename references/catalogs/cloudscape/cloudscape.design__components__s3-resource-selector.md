# Source

https://cloudscape.design/components/s3-resource-selector/?tabId=usage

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
S3 resource selector
Cloudscape Design System
Components
S3 resource selector
S3 resource selector

S3 resource selector is a component that provides the ability to read objects from an S3 bucket, or write objects to an S3 bucket with a prefix.

Get design library
Browse code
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
Published: May 4, 2020 | Last updated: March 6, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
Key Amazon S3 concepts

Amazon Simple Storage Service (Amazon S3) is an object storage service. The basic storage units of Amazon S3 are objects which are organized into buckets. For more information refer to the Amazon S3 documentation 
.

General guidelines
Do
Catch and display server errors using the alert component included in the S3 resource selector.
Don't
Don’t use the S3 resource selector in a modal or popover.
Don’t use the S3 resource selector pattern as a generic file resource selector; instead use the file upload pattern.
Features

The S3 resource selector component's primary function is to help users select a Amazon S3 resource URI (Uniform Resource Identifier), so your service can then perform read or write actions on that resource. The component provides integrated logic including interactions, functionalities, and validation rules from Amazon S3.

Modes

The S3 resource selector operates in one of two modes - either reading resources from Amazon S3 or writing resources to Amazon S3. Some features are available only in specific modes.

Read

Used to select an object or bucket URI for your service to read resources from Amazon S3.

For example:

Read from a bucket with log file objects for parsing and analysis.

Read from a video file object to transcribe the file’s audio.

Write

Used to select an object or bucket URI for your service to write resources to Amazon S3.

For example:

Write log files of an event to an Amazon S3 bucket.

Write a video file to an Amazon S3 bucket after transcoding it.

Built-in functions
Resource URI input

Input which helps users to type in or paste the URI of a resource. If users choose a resource with the browsing resources modal, the URI field is automatically populated with that resource URI.

The URI resource field is validated inline and checks the provided URI against Amazon S3’s rules for naming resources 
.

For specific validation text strings, follow the writing guidelines for S3 resource selector.

Object version selection - Optional

Select is how users choose available versions of an object.

In Read mode, we strongly recommended including the version select since it helps users to choose the correct version of an object. If the user does not choose a version, the most recent version of the object is used.

In Write mode, the version select is not included since Amazon S3 does not provide the ability to write to a specific version. If versioning is active on a bucket, writing to an existing object creates a new version of that object.

In the S3 resource selector’s empty state, the version select shows in the disabled state.

The version select is active when the user has entered an object’s URI in the resource URI field or has chosen an object with the browse modal.

Buckets are not versioned (only objects inside buckets). If the user chooses a bucket, the version select remains inactive.

Browsing resources modal

Modal with a list of Amazon S3 resources, which is how the user browses buckets, objects, and versions to find the resource URI for a particular resource. The modal launches when users click the Browse button.

While Amazon S3 does not technically support folders, object keys using the / delimiter prefix are shown in the S3 resource selector as nested in folders.

You can define which resource types the user can choose, including buckets, objects, and versions.

Viewing a chosen object - Optional

The View button is how users open an object's description page in the Amazon S3 console, which provides additional metadata. This helps users select the correct object. The View button is activated once users choose an object.

Validation

Validation happens inline when users type in or paste a resource URI. Follow the error writing guidelines for specific validation rules and text strings.

States
Empty

The state of the S3 resource selector when no resource URI has been provided or the user has not browsed and chosen a resource.

Loading

When users type in or pastes a resource URI, or browses for and chooses a resource, the component provides events so implementors can trigger an Amazon S3 fetch operation. During the fetch operation, the component shows a loading indicator below the Resource URI input.

Errors

There are two primary error types that occur in the S3 resource selector:

Validation errors, which can occur when users type in or paste a URI into the Resource URI input. These errors show automatically below the Resource URI input.

Server errors, which occur when there was a problem fetching a resource. It is the implementer’s responsibility to catch and pass server errors to the alert included in the component.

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
Form field labels

For the resource URI and version form field labels, use this text:

Resource URI for the Amazon S3 resource URI path label.

Object Version for the version select label.

Follow the writing guidelines for form field.

Form field constraint text

For fields on the inline form, use this text:

Use s3://bucket/prefix/object format for the Resource URI field in read mode.

Use s3://bucket/prefix format for the Resource URI field in write mode.

Follow the writing guidelines for form field.

Form field placeholders - optional

For fields on the inline form, use the placeholder text:

s3://bucket/prefix/object for the Resource URI field placeholder in read mode.

s3://bucket/prefix for the Resource URI field placeholder in write mode.

Choose version for the object version select.

Follow the writing guidelines for form field.

Buttons

For buttons on the initial form, use this text:

View for the object view button.

Browse S3 for the button to open the modal browser.

On the browse Amazon S3 modal, use this text:

Choose for the button that chooses the resource.

Cancel for the button that cancels the selection and closes the modal.

Follow the writing guidelines for button.

Browse modal

For the browse modal header, use this text: Choose [resource type] in Amazon S3

For example: Choose audio file in Amazon S3.

Follow the writing guidelines for modal.

Browse table

For column headers in the browse modal table, use this text:

For bucket names: Name

For the bucket creation date: Creation date

For the bucket region: Region

For object key: Key

For the object last modified timestamp: Last modified

For the object or version size: Size

For version IDs: Version ID

For version creation time: Creation time

For table columns with dates or times, follow the guidelines for timestamps.

Follow the writing guidelines for table.

Component states
Empty state

For empty states, such as the Resource URI input, Object version select, and browse S3 resources table, follow the guidelines for empty states.

Loading

When a resource is being fetched, the component shows a loading indicator. For the loading indicator text, use the text: Loading resource

In the browse S3 modal table, when resources are loading, use this text: Loading [resource type]

For example:

Loading buckets

Loading objects

Loading versions.

Error

When validating the S3 resource URI, use this text:

The path must begin with s3://

The bucket name must start with a lowercase character or number.

The bucket name must not contain uppercase characters.

The bucket name must comply with DNS naming conventions.

The bucket name length must be from 3 to 63 characters.

When displaying a server error, the alert title should state the problem, and the description should describe how the user can resolve the problem.

For example:

Title: Object versions were not retrieved for the title

Description: You might not have permissions to retrieve object versions. Contact your account administrator to request necessary permissions

Follow the writing guidelines for alert.


Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

For the respective parts of the S3 resource selector, reference the alternative text guidelines for alert, breadcrumbs, modal, table, and pagination.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
