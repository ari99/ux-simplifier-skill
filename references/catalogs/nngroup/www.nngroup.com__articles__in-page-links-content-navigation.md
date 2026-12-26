# Source

https://www.nngroup.com/articles/in-page-links-content-navigation

# In-Page Links for Content Navigation

October 1, 2023 2023-10-01

Share

- Email article
- Share on LinkedIn
- Share on Twitter

## In This Article:

- What Are In-Page Links?
- Research Findings: User Perception of In-Page Links
- In-Page Links: Use or Pass?
- The Alternatives: Accordions and Tabs
- Conclusion

## What Are In-Page Links?

Navigating long-form content can be challenging, akin to climbing stairs in a tall building. Just like elevators can take you straight to the destination floors, in-page links help users navigate through page content with just one click.

In-page links (also known as jump links or anchor links ) are links that take users to a specific section on the same page.

In-page links (also known as jump links or anchor links ) are links that take users to a specific section on the same page.

In-page links can serve various purposes, such as a Back to Top link or a Skip to Content link for keyboard users, but one of their most common uses is in a table of contents. A table of contents, usually found at the top of information-rich pages, presents a structured list of the content topics on that page, allowing users to click and navigate directly to their desired sections. While there are alternative formats for tables of contents (e.g., accordions , sticky navigation bars ), this article exclusively focuses on its implementation using in-page links.

To facilitate navigation within this article, the section below also presents a list of in-page links that can direct you to specific parts of the article.

## Research Findings: User Perception of In-Page Links

Despite their ability to facilitate content navigation, in-page links have historically raised usability concerns as they break the mental model for a link. Traditionally, on the web, links lead to external pages. Due to this reason, when in-page links initially made their appearance on the web, our recommendation was to avoid them.

However, with the increased prevalence of in-page links, we have seen a growing familiarity with this design pattern. A few years ago, we reassessed the use of in-page links and provided guidelines for its implementation (which are still applicable today). In our most recent study on how people read long content pages, we observed participants naturally engage with the table-of-contents links; these behaviors demonstrate increased awareness and understanding of the interaction pattern. Many study participants used, commented on, and appreciated the in-page links in tables of contents. Below we highlight some key research findings.

### Are In-Page Links Still Confusing?

Most of our study participants, regardless of age, were familiar with in-page links. Only 2 out of 11 participants showed no engagement with in-page links when those were presented to them.

Despite the familiarity, in-page links, when not formatted with intention, can still surprise users. One participant, who adeptly used in-page links to navigate two other pages, expected that the in-page links on the Phone Arena page take her to another page. The confusion is likely due to how these links were styled on the Phone Arena page: they were right above the Read More section and looked exactly like regular links that lead to other pages. It is likely that the proximity and similarity of the two sections tricked her into thinking that the links from both sections serve the same purpose.

### How Do Users Recognize In-Page Links?

Like with any link, it’s important to signify clickability through proper styling of the link . Users should also be able to tell whether the link will keep them on the current page. This can sometimes be done through contextual cues, like in the case of the Healthline article, where the participant was able to infer that the links under the article title are in-page links because they were directly related to the article title. However, in most scenarios that will not be apparent. It’s, thus, a good idea to use a label such as Table of Contents or On This Page to help users identify in-page links.

### How Do Users Use In-Page Links?

As one study participant was exploring an article, he said about the table of contents: I like that section heading up here. That kind of gives you the outline of the article so you can jump to a specific section rather than having to scroll through everything if you're only looking for a specific bit of information.

This quote highlights two ways in which tables of contents with in-page links are useful:

- Allow users to skip to relevant sections
- Provide an outline of the page content
Allow Users to Skip to Relevant Sections

People read little on web pages . Several participants commented that in-page links helped them skip content that they were not interested in, allowing them to avoid scrolling through screenfuls of irrelevant information. Offering direct access to specific sections on the page minimizes scrolling and helps users navigate more efficiently.

In our study, we funneled tasks : we asked participants to first explore the page, and then we gave them more directed tasks. We observed that users tended to skip in-page links in their initial exploration and clicked on in-page navigation links when they had a specific information need . For instance, one participant did not use or comment on the table-of-content links when we asked him to explore a smartphone review. Later, when he had to compare camera features on two phones, he immediately navigated to the table of contents and clicked on the in-page links to jump to the right section. We observed this behavior recur on different participants across several websites.

Provide an Outline of the Page Content

When in-page links were presented at the top of the page, several study participants spent time examining the list before exploring the content. The upfront overview of the content allows users to form a mental model of the page and quickly assess whether the page satisfies their information needs , giving them a reason to continue to scroll .

## In-Page Links: Use or Pass?

To maximize the value of in-page links, consider the following aspects before incorporating them into your design:

### Page Length

In-page links are most valuable for long-form content. For shorter pages with minimal information, users are unlikely to require in-page links for navigation. Including a table of contents with in-page links on such pages can add unnecessary length to the page and push content further away below the fold.

### Content Shortening

While in-page links are valuable tools for facilitating page navigation, the content remains the core of the experience. When considering the use of in-page links for long-form content, assess whether the content can be condensed. Shorter, scannable content significantly enhances the overall reading experience. Eliminating unnecessary details helps reduce page length, potentially to a point where in-page tables of contents become unnecessary.

### One Page vs. Multiple Pages

While showing everything on one page and incorporating in-page links for navigation might seem appealing, this design choice comes with two significant disadvantages:  excessively long pages and large load times. These disadvantages can be problematic for mobile users because of:

- limited screen size, which can lead to long pages demanding excessive scrolling
- poor page performance, due to variable connectivity or limited data plans
How you decide to lay out content should depend on the information on your page. Users are willing to scroll through a long page if all the presented information is highly relevant to their needs. However, if your page includes several distantly related topics, breaking it across multiple pages might be more practical.

### Logical Chunking

Using in-page links as a table of contents on the page requires breaking down the content into distinct chunks that can be summarized with a heading. Chunking information improves scannability and comprehension , but if the information is better presented in one cohesive body, in-page links are not useful.

## The Alternatives: Accordions and Tabs

Accordions and tabs are alternative design patterns for implementing tables of contents on long content pages.

These 3 interaction patterns share some similar characteristics:

- Serve as a table of contents that provides an overview of the content
- Facilitate direct access to content
- Manage content on the same page (as opposed to across multiple pages)
- Require logical chunking of information
The table below highlights their differences:

In-Page Links

Accordions

Tabs

Function

Navigation

Content structuring

Page length

Increased

Decreased

Is some content hidden by default?

No

Yes

Access to parallel content sections

Yes

No if only one accordion can remain open at a time

No

Main use case

Embedded into the body text as a table of contents

Formatting multiple short content sections

For formatting few longer content sections

Among the three, accordions shine through in mobile usage . In contrast to in-page links that push down content, accordions reduce page length by doubling as both section headings and content container controls.

Tabs suffer from low discoverability. In many cases, users tend to focus on the content in the default tab and ignore the information presented in the other tabs. Tabs also make it difficult to refer to information in two tabs at the same time. On mobile, the list of tabs may not entirely fit on the small screen, forcing designers to resort to imperfect solutions such as label truncation or hiding some of the tabs in a carousel.

When choosing among these design patterns, assess user goals and weigh the benefits and tradeoffs of each option. Two key questions to consider are:

- How will the page be used?
- Does the selected pattern help users better accomplish their goals compared to the alternatives?
One key point is that content structure and format should come before choosing a design pattern. By prioritizing content organization, you can make informed decisions that lead to better user experiences.

## Conclusion

Tables of contents based on in-page links are a valuable tool for navigating long-form content. Research indicates that users are increasingly familiar with this design pattern. When properly styled and labeled, in-page links provide a useful overview and a quick way to access specific page sections. The decision to implement in-page links should be based on thoughtful consideration of the content structure and user needs. If in doubt, conduct usability testing to assess if in-page links are suitable for your page.

Check out our full-day course Web Page UX Design

## Related Courses

- The Human Mind and Usability Use psychology to predict and explain how your customers think and act Interaction

#### The Human Mind and Usability

Use psychology to predict and explain how your customers think and act

Interaction

- Web Page UX Design Strategically combine content, visuals, and interactive components to design successful web pages Interaction

#### Web Page UX Design

Strategically combine content, visuals, and interactive components to design successful web pages

Interaction

- Designing Complex Apps for Specialized Domains Create and evaluate applications for advanced decision making, complicated workflows, and complex domains Interaction

#### Designing Complex Apps for Specialized Domains

Create and evaluate applications for advanced decision making, complicated workflows, and complex domains

Interaction

## Related Topics

- Web Usability Web Usability
- Design Patterns
- Interaction Design
