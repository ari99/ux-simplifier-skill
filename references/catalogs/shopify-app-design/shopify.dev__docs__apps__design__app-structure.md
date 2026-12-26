---
title: App structure
description: >-
  Apps are structured to work seamlessly with the Shopify admin and to provide
  an intuitive experience for merchants.
source_url:
  html: 'https://shopify.dev/docs/apps/design/app-structure'
  md: 'https://shopify.dev/docs/apps/design/app-structure.md'
---

# App structure

Apps are structured to work seamlessly with the Shopify admin and to provide an intuitive experience for merchants.

## Anatomy

Apps consist of a few navigation elements and the app body, which is the center of your app's experience. An app is made up of the following areas:

1. **The Shopify admin**

   Where your app lives, alongside the merchant's other tools and workflows.

2. **App nav**

   Lets merchants move between your app's pages, from the sidebar in the Shopify admin or the header in Shopify mobile.

3. **App header**

   Holds the main structural pieces, such as the app icon, name, and actions.

4. **Page header**

   Displays the current page's title and its primary and secondary actions.

5. **Overflow menu**

   Reserved for support information, such as **About this app** and **Support**.

6. **App body**

   Where your app's main experience lives, and where merchants spend most of their time.

App navigation is strictly configured, and it's an important part of providing a great merchant experience.

![An app in the Shopify admin. Numbered indicators show the Shopify admin (labeled 1), app nav (labeled 2), app header (labeled 3), page header (labeled 4), overflow menu (labeled 5), and app body (labeled 6).](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/app-anatomy-Bv3EOQbt.png)

***

## App body

The app body is where your app's main experience lives.

Be sure to follow the [layout guidelines](https://shopify.dev/docs/apps/design/layout) when you choose a layout for the app body.

The Shopify admin displays its own navigation and your app header around the app body. Don't recreate the admin's interface inside the app body, such as its sidebar, top bar, or search field. A copy repeats what merchants already see and makes it unclear where to navigate. Use [app nav](https://shopify.dev/docs/api/app-home/app-bridge-web-components/app-nav) for your app's pages, and the [title bar](https://shopify.dev/docs/api/app-home/app-bridge-web-components/title-bar) or the [page](https://shopify.dev/docs/api/app-home/web-components/layout-and-structure/page) web component for page titles and actions.

![The app body highlighted within the Shopify admin.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/app-body-D32PdD0P.png)

***

## App window

[App window](https://shopify.dev/docs/api/app-home/app-bridge-web-components/app-window) is a focused environment for specific immersive tasks.

The app window utilizes the following areas of the app interface:

1. **App window header**

   A top bar that renders a primary and a secondary action.

2. **App body**

   Where you add all the content for a full-screen experience.

![An empty max modal with the modal header at the top and an empty modal body below.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/max-modal-DSKCyRvG.png)

### When to use app window

Use app window when merchants need to complete a focused task, where leveraging the full viewport improves the user experience.

The following are some example use cases:

* Complex editing experiences, such as an editor for creating newsletter content
* Immersive experiences, such as an editor for cropping and modifying images
* Previews, such as an app that adds elements to a product page and enables merchants to preview changes

![The Puzzlify template editor in a max modal with a wireframed title bar.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/max-modal-when-to-use-CUF5Scha.png)

### Behavior

App window launches only after merchants interact with a button that indicates the entire canvas will be used.

![A modal header with a secondary button labeled 'Change puzzle template' and a primary button labeled 'Save'.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/max-modal-actions-FuLkPHu-.png)

Primary navigation for the app should be shown in the top bar of the app window and the primary actions should not be duplicated.

![A dialog box that reads 'Your template has unsaved changes. Changes will be lost if you leave without saving'. There is a primary button that's labeled 'Save Changes' and a secondary button that's labeled 'Leave without saving'.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/save-dialog-BpWznjy-.png)

If there are unsaved changes, prompt merchants to save before exiting full-screen mode.

![A modal with the title 'Are you sure you want to exit?' and text 'You're about to leave the template editor and go back to the Puzzlify home page.'. The modal has a secondary button with the label 'No, I want to stay' and a primary button with the label 'Yes, I'm sure'.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/interrupt-dialog-Dau-gheJ.png)

Avoid unnecessarily interrupting a merchant's workflow when exiting app window.

![An image of a link in the Shopify navigation bar launching a full-screen experience.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/launch-app-nav-DYIxAvBW.png)

Your app should not launch full-screen or the app window from the app nav. Instead, they should launch from the app body. This is an app store requirement.

***

## Admin UI extensions

Use admin UI extensions to integrate more deeply with the Shopify admin and create cohesive merchant workflows.

Choose from the following extensions:

1. [Admin block](https://shopify.dev/docs/apps/build/admin#admin-blocks)

   A card that surfaces your app's data or functionality on a resource detail page.

2. [Admin action](https://shopify.dev/docs/apps/build/admin#admin-actions)

   A modal that lets merchants complete a task from the **More actions** menu.

3. [Admin link](https://shopify.dev/docs/apps/build/admin/admin-links)

   A menu entry that sends merchants from the admin to a page in your app.

4. [Bulk action](https://shopify.dev/docs/apps/build/admin#admin-actions)

   An admin action rendered on an index page's bulk action menu, operating on the items a merchant selected.

[Additional admin extensions](https://shopify.dev/docs/apps/build/app-extensions) are available for more specific use cases.

![Admin blocks (labeled 1) live in the body area of the admin. Admin actions (labeled 2) live in the more actions dropdown. And Admin links (labeled 3) also live in the more actions dropdown.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/ui-extension-anatomy-B3Pb08dC.png)

![An admin action modal.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/app-action-DDXpCxe5.png)

![The bulk action menu at the bottom of an index page.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/app-bulk-VSlPZbOo.png)

![An app block card being used for promotion. The block is labeled 'Install companion app'. There is a secondary button that reads 'Install companion app' and another secondary button that reads 'Write a review'.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/extension-marketing-B-DlFccW.png)

The extension can't be used to display promotions or advertisements. This includes promoting your app, related apps, or requesting app reviews. This is an app store requirement.

### App attribution

Shopify will badge all admin UI extensions with the app icon, name, and a link to your app URL.

![Hovering over the app attribution indicator reveals the full app name and color logo.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/app-attribution-Wp6COatv.png)

The app attribution component displays your app's logo and extension name as it displays in the Shopify App Store.

### When to use admin blocks

Use admin block extensions to offer your app's functionality or data in the context of a resource detail page. Merchants have the option to add your app block to a page, and arrange it in the page layout.

App blocks can be embedded into Product, Order, or Customer detail pages using these [targets](https://shopify.dev/docs/api/admin-extensions/latest/targets).

[Learn more about admin blocks](https://shopify.dev/docs/apps/build/admin#admin-blocks).

![A simple form with several input fields.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/input-field-h21ydDA8.png)

Input fields should be visible at all times. If necessary, app blocks should trigger app actions to ensure that this requirement is met.

![Guidelines indicate the maximum height of an app block.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/600px-max-zF7AWeXt.png)

Contents should be less than 600px in height, to avoid overly tall app blocks. If necessary, implement pagination to ensure that this requirement is met.

![An example of an app block featuring an empty state and a non-empty state.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/block-inform-BpTYMmLS.png)

Your block should have an empty state that informs merchants about what your app block does. For example, it should tell merchants what data will display in the block.

![A simple app block form with the Shopify contextual save bar visible. The bar indicates that there are unsaved changes, and includes buttons to discard or save changes.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/extension-contextualsave-BPWAdb55.png)

Inputs in your block can work with the contextual save bar by using the [form](https://shopify.dev/docs/api/admin-extensions/latest/web-components/forms/form) component, which provides merchants with a familiar save and validation experience.

### When to use admin actions

Use admin action extensions to offer merchants quick access to common actions that they might do with your app. Because apps can add an unlimited number of admin actions, use discrete actions for discrete purposes.

Some admin actions open before a longer task in your app, for example an action where merchants choose a template and then continue to your app's editor. If your admin action works this way, then treat each choice as a starting point that merchants can change on the next page. Don't ask merchants to make a choice in the action they can't change later, such as the type of resource that they create.

App actions can be targeted to these [targets](https://shopify.dev/docs/api/admin-extensions/latest/targets).

[Learn more about admin actions](https://shopify.dev/docs/apps/build/admin#admin-actions).

![An app's admin action in the 'More actions' menu.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/multi-actions-Btq9E8Gy.png)

Apps can have admin action extensions, which display in the More actions menus.

![An app block modal with height guidelines overlayed.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/1200px-max-D-74DnWk.png)

Avoid action content that exceeds 1200px and avoid using more than two steps of pagination. Otherwise, your app can be difficult to navigate.

### When to use admin links and bulk actions

If your content doesn't fit well within the format of the block or action, then use an admin link or bulk action instead. If an interaction is complex, such as one that requires more screen space, then routing merchants into your app is a better experience.

Examples include a multi-step process, a very long form with multiple dynamic sections, or a complex editor with several columns.

![A wireframe of an open 'More actions' menu.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/more-bulk-moreaction-CF3f8OqY.png)

Admin links show up in the More actions menus.

![A wireframe of a listing page with a floating 'More actions' menu at the bottom.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/more-bulk-bulk-C8CTXgcT.png)

Bulk actions show up in the More actions menu of bulk actions controls.

### Combining extensions

Use app actions and blocks together to provide a more focused merchant experience.

![An abstracted image of an app block triggering an app action.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/block-action-Cuylz79s.png)

An admin block can trigger an admin action. For more information, refer to the extension [custom protocol](https://shopify.dev/docs/api/admin-extensions#custom-protocols).

![An app block and app action with identical content.](https://shopify.dev/assets/assets/images/apps/design-guidelines/app-structure/duplicate-info-CpQAZjzz.png)

Avoid duplicating the content of your admin blocks and admin actions. Differentiating the functionality and value of your blocks and actions helps merchants understand which extensions to use and when.

***
