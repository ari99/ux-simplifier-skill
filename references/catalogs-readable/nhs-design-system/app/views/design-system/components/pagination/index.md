## When to use pagination

Use pagination at the bottom of the page to help users navigate forwards and backwards through a series of related pages. For example, pages of search results or information about a health condition that's divided into multiple web pages.

Consider using pagination when:

- showing all the content on a single page makes the page take too long to load or read
- most users only need the content on the 1st page or 1st few pages

Use pagination rather than the "infinite scroll" technique which automatically loads content when the user approaches the bottom of the page. This causes problems for keyboard users.

## When not to use pagination

Only break up content onto separate pages if it improves the performance or usability of your service.

Do not use pagination on pages which are not grouped together or "related" as this is likely to confuse users.

Do not use pagination to navigate through a multi-page form. We use other components instead, including:

- buttons (usually a "Continue" button) to move forward
- back link to navigate back

## How to use pagination

Add the pagination component after the content on each page that you're paginating.

Do not show pagination if there's only 1 page of content.

Redirect users to the 1st page if they enter a URL of a page that no longer exists.

### For navigating between content pages

Use pagination at the bottom of pages of content to allow users to navigate around a topic that's divided into multiple pages (up to 8 pages).

If you're using pagination at the bottom of content pages, you should also use a contents list at the top of the page. The 2 components make up the mini-hub pattern .

Use the word "Previous" with an arrow left and a link to the previous page and the word "Next" with an arrow right and a link to the next page. Use the same page titles as in the contents list.

### For navigating between pages of items

Use numbered pagination if users need to navigate through pages of similar items. For example, a list of search results or a list of cases in a case working system.

Decide the maximum number of items to show on each page based on the context of your service and the amount of content for each item.

Show the page number in the page <title> so that screen reader users know they've navigated to a different page. For example, "Search results (page 1 of 4)".

The pagination should always show the page numbers for:

- the current page
- the page before the current page
- the page after the current page
- 1st and last pages

For larger screens, you can show the page numbers for 2 or more pages before and after the current page.

Use ellipses (…) to show gaps in the page numbering. For example:

- [1] 2 … 100
- 1 [2] 3 … 100
- 1 2 [3] 4 … 100
- 1 2 3 [4] 5 … 100
- 1 … 4 [5] 6 … 100
- 1 … 97 [98] 99 100
- 1 … 98 [99] 100
- 1 … 99 [100]

#### 1st and last pages

Do not show the previous page link on the 1st page and do not show the next page link on the last page.

### Accessibility

The pagination components are surrounded by a <nav> element to show that they are navigation links. This element has an aria-label attribute with the value Pagination . Screen readers that support this attribute will read this.

There is also a visually hidden heading title pagination which will be read by screen readers as a heading to the links.

If the link describes the current page that you are on, then it has the aria-current="page" value to indicate to screen readers that this is the case.

## Research

### Content page navigation

We tested content page pagination in grouped information pages in 3 labs in 2018. We have not tested it in forms.

4 out of 5 users, including a user with a very low level of digital skill, used pagination to navigate through the pages. They understood that it was associated with the navigation at the top of the page.

Users found that the pagination reflected the way they read content and their mental model of the structure of the content.

### Numbered page navigation

GOV.UK based their component for navigating between pages of items on similar ones developed and used successfully by the Government Digital Service, Ministry of Justice and the Home Office.
