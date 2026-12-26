# Source

https://atlassian.design/components/css-reset

Skip to:
Top Bar
Sidebar
Main Content
Design system
News
Search
Theme
Get started
Foundations
Components

Forms and input

Button
Calendar
Checkbox
Comment
Date time picker
Dropdown menu
Dropdown menu
Beta
Focus ring
Caution
Form
Radio
Range
Select
Text area
Text field
Toggle

Images and icons

Avatar
Avatar group
Icon
Image
Object
Logo
Tile

Labels

Badge
Date label
Lozenge
Tag
Tag group

Layout and structure

Page
Caution
Page header
Panel

Loading

Progress bar
Skeleton
Spinner

Messaging

Banner
Empty state
Flag
Inline message
Modal dialog
Spotlight
Section message

Navigation

Breadcrumbs
Link
Menu
Caution
Navigation system
Pagination
Tabs

Overlays and layering

Drawer
Caution
Inline dialog
Caution
Popup
Tooltip

Primitives

Overview
Box
Inline
Stack
Flex
Grid
Bleed
XCSS
Caution
Responsive
Text
MetricText
Pressable
Anchor
Focusable

Status indicators

Progress indicator
Progress tracker

Text and data display

Code
Dynamic table
Heading
Inline edit
Table
Caution
Table tree
Visually hidden

Libraries

CSS
Beta
CSS reset
Design tokens
Entry Points
Beta
Motion
Popper
Portal
Deprecated
Pragmatic drag and drop

Tooling

App provider
Beta
ESLint plugin
Storybook addon
Stylelint plugin
UI Styling Standard

Deprecated

Atlassian navigation
Deprecated
Blanket
Deprecated
Layout grid
Deprecated
Onboarding (spotlight)
Deprecated
Page layout
Deprecated
Side navigation
Deprecated
Rovo UI
Tools
AMP Patterns
Release phases
Contact us
CSS reset
A base stylesheet for the Atlassian Design System.
Examples
Code
Changelog
Usage in production environments

We recommend bundling this package with your application, rather than relying on a third-party CDN. If using a CDN, make sure its uptime requirements meet your application needs.

This package exports a CSS file which provides a minimal reset along with base styles for many HTML elements. It is meant to be used as a basis for all styling to be built upon. The Atlassian Design System is built on top of this foundation, and you will need to include it in your application.

Usage

The CSS reset should be the first stylesheet on your page. All other stylesheets should be included after the CSS reset.

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Your page</title>
    <link rel="stylesheet" href="node_modules/@atlaskit/css-reset/dist/bundle.css" />

    <!-- your awesome styles -->

  </head>
  <body>
    <p>Hello world!</p>
  </body>
</html>
Base styles for HTML elements
Links

Standard link

Link with descenders:jump quickly!

Link in a heading
links can also
appear in lists
like this
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetLinksExample = (): React.JSX.Element => (

	<div data-testid="css-reset">

		<p>

			<a href=".">Standard link</a>

		</p>

		<p>

			Link with descenders:

			<a href=".">jump quickly!</a>

		</p>

		<h2>

			Link in a <a href=".">heading</a>

		</h2>

		<ul>

			<li>

				<a href=".">links can also</a>

			</li>

			<li>

				<a href=".">appear in lists</a>

			</li>

			<li>

				<a href=".">like this</a>

			</li>

		</ul>

	</div>

);



export default CSSResetLinksExample;
SHOW MORE
Lists
<ul>
First list item
Second list item
Third list item
<ol>
First list item
Second list item
Third list item
<dl>
First definition
Definition description
Definition description
Second definition
Definition description
Third definition
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetFlatListsExample = (): React.JSX.Element => {

	return (

		<div data-testid="css-reset">

			<h2>{`<ul>`}</h2>

			<ul>

				<li>First list item</li>

				<li>Second list item</li>

				<li>Third list item</li>

			</ul>

			<h2>&lt;ol&gt;</h2>

			<ol>

				<li>First list item</li>

				<li>Second list item</li>

				<li>Third list item</li>

			</ol>

			<h2>&lt;dl&gt;</h2>

			<dl>

				<dt>First definition</dt>

				<dd>Definition description</dd>

				<dd>Definition description</dd>

				<dt>Second definition</dt>

				<dd>Definition description</dd>

				<dt>Third definition</dt>

			</dl>

		</div>

	);

};



export default CSSResetFlatListsExample;
SHOW MORE
Nested lists
<ul>
First list item
Second list item

Third list item

Nested lists as well
Nested lists as well
Nested lists as well

Fourth list item

Nested ordered lists as well
Nested ordered lists as well
Nested ordered lists as well
<ol>
First list item
Second list item

Third list item

Nested lists as well
Nested lists as well
Nested lists as well

Fourth list item

Nested ordered lists as well
Nested ordered lists as well
Nested ordered lists as well
<dl>
First definition
Definition description
Definition description
Second definition
Definition description
Third definition

Paragraphs should be fine when followed by

lists like
this one
or ordered lists
like this one
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetNestedListsExample = (): React.JSX.Element => {

	return (

		<div>

			<h2>&lt;ul&gt;</h2>

			<ul>

				<li>First list item</li>

				<li>Second list item</li>

				<li>

					<p>Third list item</p>

					<ul>

						<li>Nested lists as well</li>

						<li>Nested lists as well</li>

						<li>Nested lists as well</li>

					</ul>

				</li>

				<li>

					<p>Fourth list item</p>

					<ol>

						<li>Nested ordered lists as well</li>

						<li>Nested ordered lists as well</li>

						<li>Nested ordered lists as well</li>

					</ol>

				</li>

			</ul>

			<h2>&lt;ol&gt;</h2>

			<ol>

				<li>First list item</li>

				<li>Second list item</li>

				<li>

					<p>Third list item</p>

					<ul>

						<li>Nested lists as well</li>

						<li>Nested lists as well</li>

						<li>Nested lists as well</li>

					</ul>

				</li>

				<li>

					<p>Fourth list item</p>

					<ol>

						<li>Nested ordered lists as well</li>

						<li>Nested ordered lists as well</li>

						<li>Nested ordered lists as well</li>

					</ol>

				</li>

			</ol>

			<h2>&lt;dl&gt;</h2>

			<dl>

				<dt>First definition</dt>

				<dd>Definition description</dd>

				<dd>Definition description</dd>

				<dt>Second definition</dt>

				<dd>Definition description</dd>

				<dt>Third definition</dt>

				<dd>

					<p>Paragraphs should be fine when followed by</p>

					<ul>

						<li>lists like</li>

						<li>this one</li>

					</ul>

					<ol>

						<li>or ordered lists</li>

						<li>like this one</li>

					</ol>

				</dd>

			</dl>

		</div>

	);

};



export default CSSResetNestedListsExample;
SHOW MORE
Tables
Item	Qty	Price
Apple	3	$5.42
Orange	6	$4.60
Banana	12	$3.79
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetSimpleTablesExample = (): React.JSX.Element => {

	return (

		<div>

			<table>

				<thead>

					<tr>

						<th>Item</th>

						<th>Qty</th>

						<th>Price</th>

					</tr>

				</thead>

				<tbody>

					<tr>

						<th scope="row">Apple</th>

						<td>3</td>

						<td>$5.42</td>

					</tr>

					<tr>

						<th scope="row">Orange</th>

						<td>6</td>

						<td>$4.60</td>

					</tr>

					<tr>

						<th scope="row">Banana</th>

						<td>12</td>

						<td>$3.79</td>

					</tr>

				</tbody>

			</table>

		</div>

	);

};



export default CSSResetSimpleTablesExample;
SHOW MORE
Complex tables
Table captions are like headings for tabular data
Item	Qty	Price
Total	21	$13.81
Apple	3	$5.42
Orange	6	$4.60
Banana	12	$3.79
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetComplexTablesExample = (): React.JSX.Element => {

	return (

		<div>

			<table>

				<caption>Table captions are like headings for tabular data</caption>

				<thead>

					<tr>

						<th>Item</th>

						<th>Qty</th>

						<th>Price</th>

					</tr>

				</thead>

				<tfoot>

					<tr>

						<th scope="row">Total</th>

						<td>21</td>

						<td>$13.81</td>

					</tr>

				</tfoot>

				<tbody>

					<tr>

						<th scope="row">Apple</th>

						<td>3</td>

						<td>$5.42</td>

					</tr>

					<tr>

						<th scope="row">Orange</th>

						<td>6</td>

						<td>$4.60</td>

					</tr>

					<tr>

						<th scope="row">Banana</th>

						<td>12</td>

						<td>$3.79</td>

					</tr>

				</tbody>

			</table>

		</div>

	);

};



export default CSSResetComplexTablesExample;
SHOW MORE
Quotes
<blockquote> with <cite>

All that is gold does not glitter, not all those who wander are lost; The old that is strong does not wither, deep roots are not reached by the frost.

From the ashes a fire shall be woken, a light from the shadows shall spring; Renewed shall be blade that was broken, the crownless again shall be king.

J.R.R. Tolkien, The Fellowship of the Ring.

Inline quotes with <q> and <cite>

The old addage Be yourself; everyone else is already taken. Oscar Wilde is very fitting.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetQuotesExample = (): React.JSX.Element => (

	<div>

		<h2>

			{`<blockquote>`} with {`<cite>`}

		</h2>

		<blockquote>

			<p>

				All that is gold does not glitter, not all those who wander are lost; The old that is strong

				does not wither, deep roots are not reached by the frost.

			</p>

			<p>

				{' '}

				From the ashes a fire shall be woken, a light from the shadows shall spring; Renewed shall

				be blade that was broken, the crownless again shall be king.

			</p>

			<p>

				<cite>J.R.R. Tolkien, The Fellowship of the Ring</cite>.

			</p>

		</blockquote>

		<h2>

			Inline quotes with {`<q>`} and {`<cite>`}

		</h2>

		<p>

			The old addage{' '}

			<q>

				Be yourself; everyone else is already taken. <cite>Oscar Wilde</cite>

			</q>{' '}

			is very fitting.

		</p>

	</div>

);



export default CSSResetQuotesExample;
SHOW MORE
Code and preformatted text
Preformatted text using <pre>
Item | Qty ------------------- Apples | 5 Oranges | 10 Grapes | 99
Code blocks with <pre> and <code>
<div class="foo">
  <h1>Example markup snippet</h1>
  <p>Sona si Latine loqueris. Sentio aliquos togatos contra me conspirare.</p>
  </div>
Inline <code>

Simply paste body { font-weight: bold; } into your file.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetCodeAndPreExample = (): React.JSX.Element => {

	return (

		<div>

			<h2>Preformatted text using {`<pre>`}</h2>

			<pre>Item | Qty ------------------- Apples | 5 Oranges | 10 Grapes | 99</pre>

			<h2>Code blocks with {`<pre> and <code>`}</h2>

			<pre>

				<code>

					{`<div class="foo">

  <h1>Example markup snippet</h1>

  <p>Sona si Latine loqueris. Sentio aliquos togatos contra me conspirare.</p>

  </div>`}

				</code>

			</pre>

			<h2>Inline {`<code>`}</h2>

			<p>

				Simply paste <code>{`body { font-weight: bold; }`}</code> into your file.

			</p>

		</div>

	);

};



export default CSSResetCodeAndPreExample;
SHOW MORE
Miscellaneous elements
<time>

Can you move that meeting on May 15 to the pub?

<dfn> and <abbr>

Recursion: the repeated application of a recursive procedure or definition.See also: recursion.

The AK library provides a typography component — make sure you put a title (or AkTooltip) on your <abbr> elements.

<ins> and <del>

Ice cream sucksis awesome!

<sub> and <sup>

These elements1 should still2 have default styling3 as well4

Keyboard commands with <kbd>

Simply press Alt + F4 to preview your changes.

Variables in a mathematical expression with <var>

A simple equation: x = y + 2

<small> text

Only use this size text if there is a good rationale.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



const CSSResetMiscExample = (): React.JSX.Element => {

	return (

		<div>

			<h2>{`<time>`}</h2>

			<p>

				Can you move that meeting on <time dateTime="20220101 10:00">May 15</time> to the pub?

			</p>

			<h2>

				{`<dfn>`} and {`<abbr>`}

			</h2>

			<p>

				<dfn>Recursion</dfn>: the repeated application of a recursive procedure or definition.See

				also: recursion.

			</p>

			<p>

				The <abbr title="Atlaskit">AK</abbr> library provides a typography component &mdash; make

				sure you put a title (or AkTooltip) on your {`<abbr>`} elements.

			</p>

			<h2>

				{`<ins>`} and {`<del>`}

			</h2>

			<p>

				Ice cream <del>sucks</del>

				<ins>is awesome</ins>!

			</p>

			<h2>

				{`<sub>`} and {`<sup>`}

			</h2>

			<p>

				These elements

				{/* eslint-disable-next-line @atlaskit/design-system/no-html-anchor */}

				<a href=".">

					<sup>1</sup>

				</a>{' '}

				should still

				<a href=".">

					<sub>2</sub>

				</a>{' '}

				have default styling<sup>3</sup> as well<sub>4</sub>

			</p>

			<h2>Keyboard commands with {`<kbd>`}</h2>

			<p>

				Simply press <kbd>Alt</kbd> + <kbd>F4</kbd> to preview your changes.

			</p>

			<h2>Variables in a mathematical expression with {`<var>`}</h2>

			<p>

				A simple equation: <var>x</var> = <var>y</var> + 2

			</p>

			<h2>{`<small>`} text</h2>

			<p>

				<small>Only use this size text if there is a good rationale.</small>

			</p>

		</div>

	);

};



export default CSSResetMiscExample;
SHOW MORE
Contents
Usage
Base styles for HTML elements
Links
Lists
Nested lists
Tables
Complex tables
Quotes
Code and preformatted text
Miscellaneous elements
Was this page helpful?
Yes
No
We use this feedback to improve our documentation.
Design system
Get started
Foundations
Components
Rovo UI
Tools
Release phases
Contact us
News
Featured
Design blogs
Leadership talks
Team stories
Other libraries
Atlaskit﻿
, (opens new window)
Forge UI Kit﻿
, (opens new window)
Brand kit﻿
, (opens new window)
Careers
Life at Atlassian﻿
, (opens new window)
Design and content roles﻿
, (opens new window)
Developer roles﻿
, (opens new window)
Product roles﻿
, (opens new window)
© 2026 Atlassian
Trademark﻿
, (opens new window)
Privacy﻿
, (opens new window)
License
