---
title: Lists - Microsoft Style Guide | Microsoft Learn
description: Discusses lists, which are a great way to present complex text in a way that's easy to scan. A list should have at least two items but no more than seven items.
canonicalUrl: https://learn.microsoft.com/en-us/style-guide/scannable-content/lists
updated_at: 2026-12-02T19:04:00.0000000Z
platformId: 8dc9f80a-ffc8-681e-251e-cf20aa115584
---

# Lists - Microsoft Style Guide

Lists are a great way to present complex text in a way that's easy to scan.

A list should have at least two items but (if possible) no more than seven items. Each item should be fairly short—the reader should be able to see at least two, and preferably three, list items at a glance. It's OK to have a couple of short paragraphs in a list item, but don't exceed that length too often.

Make all the items in a list consistent in structure. For example, each item should be a noun or a phrase that starts with a verb.

## Bulleted lists

Use a bulleted list for things that have something in common but don't need to appear in a particular order.

**Examples**

The database owner can:

- Create and delete a database.
- Add, delete, or modify a document.
- Add, delete, or modify any information in the database.

Bring your customers into focus:

- Own your customer relationship.
- Create raving fans.
- Engage in new ways.

## Numbered lists

Use a numbered list for sequential items (like a procedure) or prioritized items (like a top 10 list).

**Example**

To sign on to a database:

1. On the **File** menu, select **Open database**.
2. In **Username**, enter your name.
3. In **Password**, enter your password, and then select **OK**.

## Multilevel lists

Use a multilevel (nested) list when you need to show that a group of items belongs to one item in a larger list. Don't nest a list just to add detail to an item. If the additional information doesn't need list formatting, use an indented paragraph instead.

Keep lists shallow. Typically, use no more than three levels, including the top level. If additional nesting seems necessary, consider whether headings, separate procedures, or another structure would make the relationships clearer.

At each level, use bullets for items that don't need a particular order and numbers for sequential or prioritized items. A numbered item can contain a bulleted list, and a bulleted item can contain a numbered list. Make sure that each sublist has at least two items.

Indent each sublist under its parent item so that the relationship is clear. In Markdown, align the sublist marker with the first character of the parent item's text. Apply the capitalization, punctuation, and parallel-structure guidelines to each level.

**Example**

Before the workshop, prepare these materials:

- Participant materials
    - Agenda
    - Practice files
- Presenter materials
    - Presentation
    - Demonstration script

For a procedure, keep explanatory text with the step it explains. Use numbered substeps only when the step contains a sequence of actions that needs its own list. If the sequence is long, make it a separate procedure. See [Writing step-by-step instructions](../procedures-instructions/writing-step-by-step-instructions).

## Term lists

If you must define, describe, or explain a set of terms or concepts, a common alternative to a table is a list where each item consists of a term followed by a definition.

For the sake of consistency across documentation, use this format:

- Use a bulleted list. Use numbering only if the sequence is important or you're referring to callouts in a figure.
- For the term, use sentence case and bold. But if the term is link text, use only link formatting (not bold).
- Use a period between the term and the definition. The period is in plain text.
- Whether the definition is a fragment or a complete sentence, start it with a capital letter and end it with a period.

The use of bold in term lists is an exception to the general guideline of using italic for emphasis.

**Example**

Documents have four possible statuses:

- **Draft**. You created the document, but you're still working on it.
- **In review**. You submitted the document for review and approval.
- **Rejected**. The document was rejected during the review process.
- **Approved**. The document was approved during the review process.

## Introductory text

Make sure the purpose of the list is clear. Introduce the list with a heading, a complete sentence, or a fragment that ends with a colon.

If you introduce a list with a heading, don't use explanatory text after the heading. Also, don't use a colon or period after the heading.

## Capitalization

Begin each item in a list with a capital letter unless there's a reason not to (for example, it's a command that's always lowercase). If necessary, rewrite the list so that all items begin with capital letters or all items begin with lowercase words.

## Punctuation

Don't use semicolons, commas, or conjunctions (like *and* or *or*) at the end of list items.

Don't use a period at the end of list items unless they're complete sentences or they complete the introductory sentence.

**Global tip**: If your content will be localized, avoid lists where the list items complete an introductory fragment. They can be difficult to translate.

**Examples**

The recall affects these devices:

- Original Surface Pro
- Surface Pro 2
- Surface Pro 3

Limitations on meeting organizers:

- Only invited presenters can be selected as breakout room managers.
- The number of breakout room managers is limited to 10.
- Breakout room managers can't be assigned to specific rooms, but they can move freely between rooms.

Knowledge managers can:

- Confirm or remove topics that were discovered in your tenant.
- Create new topics manually as needed.
- Edit existing topic pages.

**Exception**: Don't use periods if all items have three or fewer words or if the items are UI labels, headings, subheadings, strings, or similar types of text.

The administrative templates for Microsoft Edge are:

- msedge.admx
- msedgeupdate.admx

The topic answer displays:

- The topic name
- Alternate names
- The definition

## In UI

Often, lists are a series of radio buttons or checkboxes inside dialog boxes or settings pages. Unless they're complete sentences, don't use punctuation for the list items. If punctuation is necessary for clarity, make sure punctuation is used consistently in the list and in other lists within the same section or screen.