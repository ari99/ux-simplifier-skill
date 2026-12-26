---
name: Date and time
summary: Date and time formats in GitLab aim for clarity and consistency, balancing user preferences with default formats to enhance comprehension across diverse localization needs.
description: Dates and times clarify when an event occurred. The way they are formatted should be informative, not disruptive. While users can choose a preferred date and time format, there are occasions when we default to a specified format instead.
---

## Date and time options

### Absolute format

The absolute format clarifies the precise date and time that something occurred.

We can either display a [localized time and date format](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat) based on the user's browser location, or use a non-localized format following the [ISO 8601 standard](https://www.iso.org/iso-8601-date-and-time-format.html).

- Localized dates display the day, month, and full year by default (for example, `Jan 3, 2022`). The date can be shortened to the day and month when space is limited (like `Jan 3`).
  - Use the `numeric` value of the `year` [parameter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat#parameters) to display the year in full (for example, `2022`). The shortened version of the year may be used instead if there is limited space (like `22`).
  - For the `month` parameter, use the `short` value (for example, `Mar`). Note that the API will auto-adjust to `full` if the language can't be shortened.
  - For the `day` parameter, use the `numeric` value (for example, `1`).
  - For `timeZoneName`, use either `short` (for example, `UTC-8`) or `long` (such as, `Pacific Standard Time`), depending on space and what is needed to make the time zone clear in context.
- ISO 8601 format is displayed `YYYY-MM-DD`. Time can also be appended to the end of the date if necessary (`HH:MM:SS`).

Dates are localized to each user's browser location. For dates shortened due to limited space, use a tooltip to show the full date, time, and timezone.

| Location          | Locale | Formatted display               |
| ----------------- | ------ | ------------------------------- |
| New York City, US | en-US  | Jan 3, 2022 11:00:00 UTC-5      |
| London, UK        | en-GB  | 3 Jan 2022 16:00:00 GMT (UTC+0) |

To format a date in the absolute format, use the `glFormatDate` utility function from `@gitlab/ui`.

#### `glFormatDate(date, locale, options)`

Formats a date with `Intl.DateTimeFormat`. By default it shows the date, time and time zone, in the viewer's time zone.

- `date`: A `Date`, or a date string. A date-only string (`YYYY-MM-DD`) is a calendar date, such as a due date or an expiry date. It's shown as that day in every time zone, without a time. A missing date (`null` or `undefined`) returns an empty string, so you can show your own text, such as "Never". An invalid date throws a `RangeError`.
- `locale` (optional): Defaults to the page's `lang` attribute, then the browser's language.
- `options.showTime`: Whether to show the time and time zone. Defaults to `true`, or `false` for a date-only string.
- `options.formatOptions`: Overrides passed to `Intl.DateTimeFormat`.

```javascript
import { glFormatDate } from '@gitlab/ui/src/utils';

const date = new Date('2020-01-15T16:30:00Z');

// Outputs below are for a viewer in UTC.

// Date, time and time zone (default)
glFormatDate(date, 'en-US'); // 'Jan 15, 2020, 4:30 PM UTC'
glFormatDate(date, 'en-GB'); // '15 Jan 2020, 16:30 UTC'

// Date only
glFormatDate(date, 'en-US', { showTime: false }); // 'Jan 15, 2020'

// Shortened to day and month, when space is limited
glFormatDate(date, 'en-US', { formatOptions: { year: undefined }, showTime: false }); // 'Jan 15'

// Long time zone name, when the time zone needs to be unambiguous
glFormatDate(date, 'en-US', { formatOptions: { timeZoneName: 'long' } });
// 'Jan 15, 2020, 4:30 PM Coordinated Universal Time'

// A calendar date is the same day for every viewer
glFormatDate('2020-01-15', 'en-US'); // 'Jan 15, 2020'
```

### Relative format

The relative format communicates the approximate amount of time that has passed since an event occurred; whether that event occurred XX minute(s), hour(s), day(s), week(s), month(s), or year(s) ago. For example, it is used to communicate that an issue was opened `1 minute ago` or `10 months ago`.

When using the relative format, always display the absolute time in a tooltip following the [Guidelines](#guidelines) below.

## Guidelines

### Which format to use when

- Display date and time information in the absolute format unless [users specify they want to use relative formatting](https://docs.gitlab.com/ee/user/profile/preferences.html#use-relative-times) instead.
- If it's possible to detect the browser settings, display the localized time, for example, `Jan 3, 2021`. Otherwise, fall back to displaying the date in ISO 8601: `YYYY-MM-DD` (time is optionally appended after the date, `HH:MM:SS`).

1. Start: Which date/time format to use?
1. Does the situation meet the exceptions for always using absolute format?
   - **YES**: → Skip to question 5
   - **NO**: → Continue to next question
1. Does the situation meet the exceptions for always using relative format?
   - **YES**: → Use relative format (for example, `30 minutes ago`)
   - **NO**: → Continue to next question
1. Does user set "Use relative format" in preferences? (On by default)
   - **YES**: → Use relative format (for example, `30 minutes ago`)
   - **NO**: → Continue to next question
1. Can browser detect user's region automatically?
   - **YES**: → Continue to next question
   - **NO**: → Use absolute: ISO 8601 format (for example, `YYYY-MM-DD`)
1. Is there limited space to display?
   - **YES**: → Use absolute: localized shortened format (for example, `Jan 2` in European style)
   - **NO**: → Use absolute: localized normal format (for example, `Jan 2, 2021` in European style)

### Exceptions

In certain scenarios, the date and time are displayed in a specific format and the user's preference is overridden.

Use [absolute format](#absolute-format) when:

- Users need specific dates and/or times for technical, security, or legal reasons. For example, in an audit log, a tax form, or a security alert.
- Users would need to convert relative time to absolute time in order to complete a task.
- A range of time is displayed, for example in a date picker.

Use [relative format](#relative-format) when:

- Content is updated frequently and specifics are not critical. For example, a live newsfeed or notification.

### Adding timezone data

In situations where timezone context is important, for example in alerts or incidents, append the timezone information to the end of the date and time.
