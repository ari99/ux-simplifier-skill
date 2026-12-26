The mini-hub is made up of:

- a heading and sub-heading which sit at the top of the page
- a contents list component underneath the heading
- the pagination component which goes at the bottom of the page

## When to use this pattern

Use mini-hubs to present information on 1 complex topic spread over 2 to 8 pages.

We've found that mini-hubs help users understand complex topics, for example health conditions. They break the topic down into manageable chunks and help users digest the information in a way that meets their needs.

But this is not always the case. Test the pattern with your users to make sure that it works for your content.

## When not to use this pattern

Do not use mini-hubs:

- for pages that are about more than 1 topic
- in a transactional service

## Elements of the mini-hub

### Heading and sub-heading

Put an <h1> heading at the top of the page. The first thing in the <h1> heading should be the name of the page you're on, not the mini-hub topic.

Put the mini-hub topic underneath the page heading. We include it in the same <h1> with class="nhsuk-caption-xl nhsuk-caption--bottom" which makes it look like a sub-heading.

The page heading and topic are both part of the <h1> but the page heading looks more important than the topic. (We explain why we do this in the Research section on this page.)

In this example, "What is AMD?" is the heading for the page. "Age-related macular degeneration (AMD)" is the topic.

### Contents list

Use a contents list at the top of the page, underneath the heading and sub-heading, to help users navigate around a small group of related pages (up to 8 pages), for example a group of pages about a specific health condition. The example on this page is based on an NHS website page about age-related macular degeneration (AMD).

### Pagination

Use pagination at the bottom of the page to help users navigate around a small group of related pages (up to 8 pages), for example a group of pages about a specific health condition.

## Research on this pattern

We developed the mini-hub pattern for NHS website pages about health conditions.

We tested our information about AMD with a range of users, including disabled people and people with low digital literacy. The Digital Accessibility Centre also tested the pattern.

We found that:

- the structure and labelling of the pages fitted users' mental model and helped them understand the structure of the content
- the active link formatting in the contents list helped users know where they were and, in some cases, it helped them choose the information that was relevant to them
- most users (including a user with very low digital skills) used the pagination to navigate through pages and knew it was related to the contents list at the top of the page

### Heading structure

At first we made the mini-hub topic the main <h1> heading but, when users navigated between pages, it was not obvious to them which page they were on. In some cases they did not realise they had moved between pages. It was only when we made the page heading into the larger <h1> heading that users were clear which page they were on.

We found that screen readers struggled to pronounce the heading and sub-heading together and that confused people. So we've used <span> tags around the headings in the <h1> to help screen readers read more naturally. We've also included <span class="nhsuk-u-visually-hidden">-</span> to add a natural pause.
