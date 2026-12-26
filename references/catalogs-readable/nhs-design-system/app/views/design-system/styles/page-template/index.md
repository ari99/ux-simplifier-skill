## Styles navigation

- Colour
- Focus state
- Icons
- Layout
- Page template Page title Default page template Customised page template Changing template content Template blocks and options
- Spacing
- Typography
- Use the NHS Frutiger font

## Reference navigation

- Override classes

This page template combines boilerplate markup and components needed for a content page and a transactional page. This includes:

- JavaScript that adds a nhsuk-frontend-supported class, which components with JavaScript behaviour need
- the skip link , header and footer components
- favicons, and other page metadata

The examples we give show both HTML and Nunjucks.

You can use the HTML examples if you are not able to use Nunjucks. If you use HTML you'll need to update it manually when new versions are released.

## Page title

The page title ( <title> ) is in the HTML metadata, in the <head> section. It is displayed in the browser tab.

A basic page title is made up of the main page heading (the <h1> ) and the website name, separated by an en dash. For example: <title>Flu – NHS</title> , which is the title for the flu page on the NHS website . Use a unique and informative title on every page.

A page title can have up to 4 elements separated by dashes. They are the:

- <h1>
- section name, if the service has more than 1 section
- service name
- website

Examples from the NHS website include:

- Money, work, benefits and social care – Social care and support guide – NHS
- How old are you? – Calculate your heart age – NHS

This is an example from HMRC:
    Do you live in the UK? – Your details – Manage your tax credits – GOV.UK

If the user makes an error, add "Error: " to the beginning of the title so screen readers read it out as soon as possible.

If there is personally identifiable information in the <h1> , for example, in a transactional journey, you must make sure it is not recorded in your analytics package.

For example, if the <h1> is "What is Gordon's date of birth?", record "What is their date of birth?".

To do this you could change the page title to use "their" but keep "Gordon" in the <h1> . Or you could keep "Gordon" in the page title and send a different page title to your analytics package.

Find out more about writing good headings in the content guide .

See examples of page headings with legends, labels and captions in the question pages pattern .

## Default page template

This example shows the minimum required for an NHS service.

## Customised page template

You can customise the page template, for example, by structuring your page layout , using the organisational header or adding a block before the main container to include a breadcrumbs component.

### Transactional page template

The transactional page template example uses the transactional service header and a back link component.

Vertical padding is reduced on transactional services using the nhsuk-main-wrapper--s modifier class.
  We also recommend you use a smaller heading size using the nhsuk-heading-l modifier class.

### Content page template

The content page template example includes navigation and search in the header and a breadcrumbs component.

We recommend you use a larger heading size using the nhsuk-heading-xl modifier class. Content pages may need more heading levels and the larger size makes the heading hierarchy clearer.

## Changing template content

If you're using Nunjucks, you can change the template's content using options.

How you set an option depends on whether it's a 'variable' option or a 'block' option.

To set a 'variable' option, use set to pass in a single value or string. For example, to add a class to the <main> element using the mainClasses option:

To set a 'block' option, use block to pass in a multiline value or HTML markup. For example, to add a block of HTML before the closing element in the page template using the bodyEnd option:

To change the components that are included in the page template by default, set their equivalent blocks. For example:

## Template blocks and options

Options are listed within the template blocks where they're used:

- Width container and content blocks
- <html> and <body>
- <head> and metadata
- Other options

### Width container and content blocks

The page template renders your content in a <main> element, wrapped in a container limiting the content's width.

Use options in width container and content blocks to:

- add classes or attributes
- render your content inside the template

### <html> and <body>

Use options in <html> and <body> to:

- configure classes and attributes on the <html> element
- configure classes and attributes on the <body> element

### <head> and metadata

Use options in <head> and metadata to:

- configure where your page can access NHS.UK frontend assets
- customise the Open Graph image
- customise theme colours
- set the page's title

### Other options
