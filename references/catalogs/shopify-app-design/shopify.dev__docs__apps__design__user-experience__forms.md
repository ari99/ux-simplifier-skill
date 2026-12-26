---
title: Forms and saving
description: >-
  Good form design is important because these are the most frequent touchpoints
  that merchants have with your app.
source_url:
  html: 'https://shopify.dev/docs/apps/design/user-experience/forms'
  md: 'https://shopify.dev/docs/apps/design/user-experience/forms.md'
---

# Forms and saving

Most Create and Edit actions require the use of forms for data input. Good form design is important because these are likely the most frequent touchpoints that merchants have with your app.

## Guidance

Many apps have complex forms, with many input fields. This can be overwhelming for merchants. Ensure that your forms use proper spacing by using the Polaris [Stack](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/stack) component.

Follow this guidance to create organized forms that will be easy for merchants to understand.

Use [progressive disclosure](https://www.shopify.com/partners/blog/progressive-disclosure) when form inputs or information changes depending on input values. This prevents merchants from becoming overwhelmed by very long forms.

![A dedicated page with a single form to edit a single entity.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/forms-single-page-DrS9Eg4X.png)

The Shopify admin uses individual pages for object definitions. For example, a single page is used for a single product definition, or a single page is used for a variant definition. Following this pattern can help focus merchant workflows and make your app look more like the Shopify admin.

![A form with multiple sections, each with its own title.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/cards-combined-hmNcsvCK.png)

For more than five inputs, use sections with titles in one card or use multiple cards with headers.

![A form split into multiple cards, each with its own title.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/cards-separated-Bn8yLMsH.png)

![A large form within a modal.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/no-big-modal-forms-CItyRdHP.png)

Avoid placing large forms inside max height, max width modals. Instead, create a new page in your app to give merchants room to work with the form inputs.

![The contextual save bar visible at the top of the page. The bar indicates that there are unsaved changes, and includes buttons to discard or save changes.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/forms-CSB-DQcIEsTT.png)

Forms should be saved using the Polaris [Data Save Bar](https://shopify.dev/docs/api/app-home/app-bridge-web-components/save-bar) API. This also applies to [forms within app windows](https://shopify.dev/docs/api/app-home/app-bridge-web-components/app-window). Continuous data validation or auto-save for forms is incongruous with the standard Shopify admin save UX.

![Form fields with error messages.](https://shopify.dev/assets/assets/images/app-design-guidelines/forms/forms-alerts-CbM_PLPy.png)

Refer to the [Alerts page](https://shopify.dev/docs/apps/design/user-experience/alerts#inline-errors-in-forms) for guidance on how to show form errors to merchants.

***
