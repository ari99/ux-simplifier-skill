This release introduces a number of breaking changes.

Follow this guide carefully when applying updates to make sure your service does not break.

Learn more about the NHS.UK frontend library .

## Stylesheets

The file structure for the stylesheets has changed. You will have to make different updates depending on whether you are compiling the Sass or using the precompiled CSS files.

### Sass

If you are compiling the Sass files, you must add node_modules to load paths, by either:

- calling the Sass compiler from the command line with the --load-path node_modules flag
- using the JavaScript API with loadPaths: ['node_modules'] in the options object

Replace packages with dist/nhsuk for any @forward , @use or @import paths in your Sass files, making sure to remove the unnecessary node_modules/ prefix:

### Precompiled stylesheets

If you are using the precompiled file in the npm package at node_modules/nhsuk-frontend/dist/nhsuk.min.css , update this path to node_modules/nhsuk-frontend/dist/nhsuk/nhsuk-frontend.min.css .

We no longer provide a non-minified precompiled file, so you should update any usage of node_modules/nhsuk-frontend/dist/nhsuk.css too.

If you are using the precompiled file from the GitHub release zip file at css/nhsuk-<VERSION-NUMBER>.min.css , update this path to nhsuk-frontend-<VERSION-NUMBER>.min.css .

## JavaScript

The file structure for the JavaScript has changed. You will have to make different updates depending on whether you are using a bundler or the precompiled JavaScript.

### Using a JavaScript bundler

For JavaScript imported using a bundler, consolidate all import or require() calls to nhsuk-frontend/packages/components/* into a single statement:

Make sure component initialisation functions match the named exports:

Or alternatively, you can initialise individual component classes:

### Using precompiled JavaScript

For precompiled JavaScript, note the following path changes:

If you are using the precompiled file in the npm package at node_modules/nhsuk-frontend/dist/nhsuk.min.js , update this path to node_modules/nhsuk-frontend/dist/nhsuk/nhsuk-frontend.min.js

If you are using the precompiled file from the GitHub release zip file at css/nhsuk-<VERSION-NUMBER>.min.js , update this path to nhsuk-frontend-<VERSION-NUMBER>.min.js .

## Static assets

The location of the folder containing static assets such as logos, icons and other images has changed.

Replace packages/ with dist/nhsuk when copying or serving NHS.UK frontend logos, icons and other assets:

For example, if you're using Express.js , request routing could be set up as follows:

## Nunjucks

If you are using the Nunjucks macros, update the list of paths in nunjucks.configure() :

## Page template

We have made several updates to the page template .

### Update the JavaScript supported script snippet

The <script> snippet at the top of the <body> tag to check whether JavaScript is supported has been updated.

Change this:

to this:

If you are using the Nunjucks page template included within NHS frontend, you do not need to make this change.

### Update the main script tag

The main <script> tag for the JavaScript has been updated and moved.

You need to:

- move it from within the <head> element to just before the closing </body> tag
- remove the defer boolean attribute
- add the type="module" attribute
- add a second <script> tag to import and initialise the components

Before:

After:

If you are using the Nunjucks page template included within NHS frontend, the code should moved from the head block to the bodyEnd block.

### Remove the X-UA-Compatible meta tag

Remove the <meta http-equiv="X-UA-Compatible" content="IE=edge"> tag.

Internet Explorer versions 8, 9 and 10 included a feature that would try to determine if the page was built for an older version of IE and silently enable compatibility mode, modifying the rendering engine's behaviour to match the older version of IE. Setting this meta tag prevented that behaviour.

IE11 deprecated this meta tag and defaulted to always using IE11's renderer when the page has a HTML5 doctype ( <!DOCTYPE html> ).

As NHS.UK frontend no longer supports Internet Explorer versions older than 11, this meta tag should now be removed.

If you are using the Nunjucks page template included within NHS frontend, you do not need to make this change.

### Update the viewport meta tag

Update the viewport meta tag by changing shrink-to-fit=no to viewport-fit=cover :

This is to better accommodate mobile devices with camera notches.

If you are using the Nunjucks page template included within NHS frontend, you do not need to make this change.

### Update the favicons, app icons and Open Graph image tags

We've changed the names, formats and sizes of icon assets we distribute in NHS.UK frontend.

Update the list of icons in the template's head with the following:

You will need to update the /assets/images/ file path if you copy the assets to a different location.

If you are using the Nunjucks page template included within NHS frontend, you do not need to make this change.

## Components

The generated HTML and Nunjucks params for some of the components has changed.

### Header

The generated HTML and Nunjucks macro options for the Header component has been completely refactored and changed.

Update the HTML generated for your header using the examples on Header page.

If you are using the header Nunjucks macro, then make these changes instead:

- rename the transactionalService option to the new service option, and remove the boolean transactional option
- replace the primaryLinks option with the nested navigation.items option, using text and href instead of label and url
- replace the searchAction option with the nested search.action option
- replace the searchInputName option with the nested search.name option
- remove the boolean showNav and showSearch options – the respective parts of the header are now shown automatically when navigation.items or search options are provided

#### Header modifier classes

If you are using the nhsuk-header--white-nav class to have a white background on the navigation bar, update this to nhsuk-header__navigation--white .

If you are using the nhsuk-header__navigation-list--left-aligned class, remove this as navigation items are now aligned left by default.

To restore the previous justified alignment, where navigation items appeared evenly spaced out, add the new nhsuk-header__navigation--justified modifier class.

### Footer

The footer component's Nunjucks macros and HTML have been updated for better consistency and flexibility.

See the examples on the footer page for the updated HTML.

If you are using the Nunjucks macro, make these changes instead:

- replace the links option with the nested navigation.items option
- replace the metaLinks option with the nested meta.items option
- update all items to rename label to text and URL to href

If you are using additional columns with the linksColumn2 and linksColumn3 options, update this to wrap the navigation object in an array to support multiple columns.

### Action link

The HTML for the action link has been updated.

You need to:

- remove the wrapper element <div class="nhsuk-action-link"> </div>
- rename the action link <a class="nhsuk-action-link__link" class attribute to <a class="nhsuk-action-link"
- update the SVG of the embedded icon

Before:

After:

You do not need to do anything if you're using Nunjucks macros.

### Back link

For consistency with other links, we've added an underline to the back link component. We've also changed the default text from "Go back" to "Back" in all examples.

The HTML has been updated to no longer have a wrapper element or an embedded SVG icon.

You need to make these changes:

You do not need to do anything if you're using Nunjucks macros.

### Breadcrumbs

The HTML for the breadcrumbs component has been updated.

You need to:

- update the nhsuk-breadcrumb__item class to nhsuk-breadcrumb__list-item
- update the back link within the breadcrumb by removing the <p class="nhsuk-breadcrumb__back"> and replacing it with the HTML used for the regular back link

See changes:

- +
- Level one
- +
- Level two
- +
- Level three

- - Back to -       Level three
      - -

You do not need to do anything if you're using Nunjucks macros.

### Details

The details component no longer uses JavaScript, and is no longer polyfilled in older browsers. If you have extended browser support requirements, check that the details component works as expected in older browsers.

There are no changes to the HTML.

If you are using the Nunjucks macro, you need to rename the text param to summary .

You can also rename the html option to text if there is no HTML markup within your content.

Make sure you are using the lowercase html option, as the the uppercase HTML option has been removed.

### Do and don't lists

The SVG icons within the Do and don't lists have been updated.

Update the tick icon like this:

Update the cross icon like this:

You do not neet to make any changes if you are using the Nunjucks macro.

### Pagination

The SVG icons within the pagination component have been updated.

Update the left arrow icon like this:

Update the right arrow icon like this:

You do not neet to make any changes if you are using the Nunjucks macro.

### Card

The SVG arrow icon in the card component has been updated.

Update the icon like this:

If you are using the Nunjucks macro, make sure you are using the lowercase html option, as the the uppercase HTML option has been removed.

### Buttons

All buttons are now displayed at full width on mobile. Check that it does not break any of your layouts.

We've removed support for the nhsuk-button--disabled class. If you are using this, remove it and use the disabled attribute to mark the button as disabled instead.

Buttons and links can now be grouped together so that they appear side-by-side on tablet and desktop by using a <div class="nhsuk-button-group"> </div> container. If you are currently doing this using custom CSS code, you can remove that code and use the class provided.

### Inset text

There are no changes to the HTML.

If you are using the Nunjucks macro for inset text , make sure you are using the lowercase html option, as the the uppercase HTML option has been removed.

### Warning callout

There are no changes to the HTML.

If you are using the Nunjucks macro for warning callout , make sure you are using the lowercase html option, as the the uppercase HTML option has been removed.

### Tabs

There are no changes to the HTML or Nunjucks for tabs .

The tabs component no longer triggers the tab.show and tab.hide custom JavaScript events. Get in touch if you need to continue using these events.

### Checkboxes

The HTML has been updated to add a missing data-module attribute:

If you are using the Nunjucks macro, the first checkbox input's id attribute no longer has the suffix -1 . You will need to update any links to the first checkbox input from error summary components to remove this suffix.

### Radios

The HTML has been updated to add a missing data-module attribute:

If you are using the Nunjucks macro, the first radio input's id attribute no longer has the suffix -1 . You will need to update any links to the first radio input from error summary components to remove this suffix.

### Skip link

The HTML has been updated to add a missing data-module attribute:

### Notification banners

A notification banner component has been added.

If you have created your own custom notification banner component, you can replace this with the newly added one.

## Sass functions

If you make use of the Sass functions, variables or mixins for your own custom CSS, you may need to make some changes.

### Tinted and shaded colours

Sass colour tint and shade variables (e.g. $color_tint_nhsuk-black-10 ) have been removed but are available using the nhsuk-tint and nhsuk-shade functions:

### NHS colour function added

The Sass colour palette variables (e.g. $color_nhsuk-blue ) have been moved into a new single $nhsuk-colours map.

If you need to reference a colour within your application you should use the new nhsuk-colour function:

The existing colour variables will continue to work but are deprecated and will be removed in a future release.

### Typography scale point 24 removed

The point 24 (24px large screens, 20px small screens) on the typography scale has been removed, after previously being deprecated in version 9.5.0.

Use either point 22 or point 26 instead.

### Main wrapper mixins removed

We've removed the govuk-main-wrapper() , govuk-main-wrapper--l() and govuk-main-wrapper--s() Sass mixins, after previously being deprecated in version 9.5.0.

Remove any use of these mixins and replace them with the nhsuk-main-wrapper , nhsuk-main-wrapper--l and nhsuk-main-wrapper--s classes in your HTML instead.

### Class param removed from grid column mixin

If you're using the nhsuk-grid-column() Sass mixin to create custom grid classes, you must remove the $class parameter:

### Prefix added to mixins and functions

Sass mixins have been updated to all have an nhsuk- prefix. If you are using any of these in your code, update the names of the functions as follows:

- govuk-exports updated to nhsuk-exports
- govuk-grid-column updated to nhsuk-grid-column
- govuk-shape-arrow updated to nhsuk-shape-arrow
- govuk-width-container updated to nhsuk-width-container
- grid-width updated to nhsuk-grid-width
- tint updated to nhsuk-tint
- shade updated to nhsuk-shade

### Color spelling updated to colour

All Sass variables and mixins have been updated to use "colour" (not "color") spelling.

For example:

- $nhsuk-link-color renamed to $nhsuk-link-colour
- $nhsuk-link-hover-color renamed to $nhsuk-link-hover-colour
- $nhsuk-link-active-color renamed to $nhsuk-link-active-colour
- $nhsuk-link-visited-color renamed to $nhsuk-link-visited-colour
- nhsuk-print-color() renamed to nhsuk-print-colour()
- nhsuk-text-color() renamed to nhsuk-text-colour()

You can still use the previous names but they are deprecated and will be removed in a future breaking release.

### Grid row mixin removed

The govuk-grid-row mixin has been removed. If you are using this, update your code to use the nhsuk-grid-row class in your HTML instead.

### Iff function removed

The iff function has been removed. If you are using this, update your code to use the Sass if function instead.
