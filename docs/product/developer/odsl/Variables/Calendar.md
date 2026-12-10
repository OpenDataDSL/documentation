---
slug: /odsl/variable/calendar
tags:
  - calendar
---
Calendar
========

A calendar variable type represents an [ODSL Calendar](/docs/odsl/calendar/calendars). It is used with [timeseries](TimeSeries), curves and other time-bound resources. See [here](/docs/odsl/calendar/calendars) for more detailed information on ODSL Calendars

## Introduction

The calendar variable wraps a standard [ODSL calendar](/docs/odsl/calendar/Calendars) and allows you to use the calendar in your scripts.

## Construction

Calendars are usually read from the [Calendar Service](/docs/odsl/service/calendar) and referenced using their code, e.g. “business”, but some basic calendars can be constructed as follows:
```js
// Create a daily calendar
daily = DailyCalendar()

// Create a business (Monday to Friday) calendar
business = BusinessCalendar()

// Create an empty holiday calendar
holiday = HolidayCalendar()

// Create a monthly calendar
monthly = MonthlyCalendar()

// Create an hourly calendar
hourly = IntradayCalendar(1h)

/** 
 Create an hourly calendar using a holiday calendar and 
 exclude hours 0-6 and 20-23
**/
peak = IntradayCalendar(1h, holiday, [0,1,2,3,4,5,6,20,21,22,23])
```

### Constructor functions

|**Function**|**Description**|
|-|-|
|AnnualCalendar()|Creates a new Annual Calendar|
|BlockCalendar(holiday, observed, start, end)|Creates a new Block Calendar|
|BlockCalendar(holiday, observed, start, end, timezone)|Creates a new Block Calendar|
|BusinessCalendar()|Creates a new Business (Monday to Friday) Calendar|
|Calendar(code)|Creates a new Calendar|
|CombinedHolidayCalendar()|Creates a new Combined Holiday Calendar|
|CombinedHolidayCalendar(cal1, cal2)|Creates a new Combined Holiday Calendar using the 2 passed in Holiday Calendars|
|DailyCalendar()|Creates a new Daily Calendar|
|HolidayCalendar()|Creates a new Holiday Calendar|
|HourlyBlockCalendar(holiday, start, end)|Creates a new Hourly Block Calendar|
|HourlyBlockCalendar(holiday, start, end, timezone)|Creates a new Hourly Block Calendar|
|IntradayCalendar(period)|Creates a new Intraday Calendar|
|IntradayCalendar(period, holiday)|Creates a new Intraday Calendar|
|IntradayCalendar(period, holiday, withoutHours)|Creates a new Intraday Calendar|
|IntradayCalendar(period, holiday, withoutHours, timezone)|Creates a new Intraday Calendar|
|IntradayCalendar(period, holiday, withoutHours, timezone, useHolidays)|Creates a new Intraday Calendar|
|MonthlyCalendar()|Creates a new Monthly Calendar|
|MonthlyCalendar(code, name, period)|Creates a new Monthly Calendar with a period specifier|
|MonthlyCalendar(period, dom, holcal, rollbackwards)|Creates a new Monthly Calendar|
|OffsetDailyCalendar(timezone, dayOffset, hour)|Creates a new Offset Daily Calendar|
|QuarterlyCalendar()|Creates a new Quarterly Calendar|
|WeeklyCalendar(dow)|Creates a new Weekly Calendar|
|WeeklyCalendar(dow, holcal, rollbackwards)|Creates a new Weekly Calendar|
|WeeklyCalendar(dow, holcal, rollbackwards, periods, referenceDate)|Creates a new Weekly Calendar|

## Properties

A calendar has the following properties:

|**Name**|**Description**|**Type**|
|-|-|-|
|code|The code of the underlying ODSL Calendar|String|
|name|The name of the underlying ODSL Calendar|String|
|timezone|Get the timezone of the Calendar - only supported on Intraday calendars|String|
|rules|The holiday rules for this calendar (Only applicable for holiday calendars)|List(String)|

## Methods

A calendar has the following methods:

|**Name**|**Description**|**Return Type**|
|-|-|-|
|getDates(start, end)|Gets a list of dates from this calendar for the supplied date range|List(Date)|
|getDatesFrom(start, number)|Gets number + 1 list of dates from the supplied start date|List(Date)|
|getLocalDates(start, end)|Gets a list of dates for a range of local dates in the calendar's timezone, see [Local dates and clock changes](#local-dates-and-clock-changes)|List(Date)|
|getLocalDates(start, end, timezone)|Gets a list of dates for a range of local dates in the supplied timezone, see [Local dates and clock changes](#local-dates-and-clock-changes)|List(Date)|
|addDays(Date, int)|Adds the supplied number of days to the supplied date and returns the new date|Date|
|includes(Date)|Tests to see if the supplied date aligns with this calendar|Scalar(Boolean)|
|next(Date)|Gets the next date after the supplied date|Date|
|previous(Date)|Gets the previous date before the supplied date|Date|
|addRule(String)|Adds a holiday rule (Only applicable for holiday calendars)|void|
|getNextWorkingDay(Date)|Get the next working day after the supplied start date (Only applicable for holiday calendars)|Date|
|getNextNonWorkingDay(Date)|Get the next non-working day after the supplied start date (Only applicable for holiday calendars)|Date|
|getLastWorkingDay(Date)|Get the last working day of the week that includes the supplied start date (Only applicable for holiday calendars)|Date|
|setUseHolidays(Boolean)|Tells this intraday calendar to use holidays as full days, i.e. for off-peak calendars|Void|
|getHolidaysForYear(int)|Gets the list of holidays for the specified year (Only applicable for holiday calendars)|List(name, date)|

### Some example usage

```js
// Create a daily calendar
daily = DailyCalendar()

first = Date("2020-10-01")
last = Date("2020-10-31")

print daily.next(first)

// Create an empty holiday calendar
holiday = HolidayCalendar()

// Add some rules
holiday.addRule("Every Saturday")
holiday.addRule("Every Sunday")
holiday.addRule("First Tuesday in October")

// Get the list of dates for October 2020
dates = holiday.getDates(first, last)

print dates
```

## Local dates and clock changes

Dates in ODSL are stored as UTC instants. `getDates` works in UTC: a date such as `Date("2027-03-26")` is midnight UTC, and the dates it returns print in UTC. In UTC every hour exists, so a list of hours from `getDates` never shows a gap or a repeated hour, even across a clock change.

`getLocalDates` works in local time instead:

* The timezone is the one you supply, otherwise the calendar's own timezone (intraday calendars), otherwise UTC
* A start or end date without a timezone, such as `Date("2027-03-26")`, is read as a local date or time in that timezone
* A start or end date that already has a timezone, such as one made with `parse(text, format, timezone)`, is used as it is
* An end date with no time includes the whole of that local day
* The dates returned carry the timezone, so they print and format in local time

On a clock change day, the local day has 23 or 25 hours (92 or 100 quarter hours), and the list shows it.

```js
// Hourly calendar in Amsterdam time
hourly = IntradayCalendar(1h, DailyCalendar(), [], "Europe/Amsterdam")

// Every hour from 26 to 31 March 2027, local time
dates = hourly.getLocalDates(Date("2027-03-26"), Date("2027-03-31"))

// 143 hours: 28 March has 23, going from 01:00 to 03:00
print dates.size

for d in dates
    print format(d, "yyyy-MM-dd HH:mm")
next
```

The same range in another timezone, using a calendar that has none of its own:

```js
hourly = IntradayCalendar(1h)
dates = hourly.getLocalDates(Date("2027-10-31"), Date("2027-10-31"), "Europe/London")

// 25 hours: 01:00 happens twice
print dates.size
```

:::tip
A date at local midnight prints as the date only (for example `2027-03-26`), as other midnight dates do. Use `format(d, "yyyy-MM-dd HH:mm")` to show the time as well.
:::

:::note
When you apply values to the dates of a clock change day, match them by position or by the local time from `format`, not by a fixed 24 hours per day. `daylightSavings(date, timezone)` returns -1 on the day the clocks go forward, 1 on the day they go back and 0 on other days.
:::
