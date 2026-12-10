---
sidebar_position: 5
slug: /odsl/calendar/intraday
tags:
  - calendar
---
Intraday Calendar
=================

An intraday calendar represents all regular calendars that have time intervals of less than a whole day, e.g. Hourly

## Introduction

The intraday calendar is used for medium frequency data (between 1 second and 12 hour intervals) and has the following features:

*   Observations are stored at regular intervals between 1 seconds and 12 hours using a [Duration](/docs/odsl/variable/Duration)    
*   A [Holiday Calendar](holiday) can be applied which determines the days when observations are recorded    
*   You can exclude specific hours of the day, essentially limiting the range of intraday observations
    

## Creating an Intraday Calendar

There are 5 constructors for an Intraday Calendar:

```js
cal = IntradayCalendar(Duration)
cal = IntradayCalendar(Duration, HolidayCalendar)
cal = IntradayCalendar(Duration, HolidayCalendar, excludeHours)
cal = IntradayCalendar(Duration, HolidayCalendar, excludeHours, timezone)
cal = IntradayCalendar(Duration, HolidayCalendar, excludeHours, timezone, useHolidays)
```

* `timezone` is the timezone the calendar works in, e.g. `"Europe/Amsterdam"` (default UTC). Excluded hours and the days of the holiday calendar are in this timezone
* `useHolidays` set to true keeps every interval on holiday days, e.g. for off-peak calendars

Here are some examples of creating Intraday Calendars:

```js
// Create an hourly calendar
hourly = IntradayCalendar(1h)

// Create a 15 minutely calendar
fifteenmin = IntradayCalendar(15min)

/** 
 Create an hourly calendar using a holiday calendar and 
 exclude hours 0-6 and 20-23
**/
ukpeak = IntradayCalendar(1h, "HENG", [0,1,2,3,4,5,6,20,21,22,23])
ukpeak.name = "UK Electricity Peak Hours"
```

## Timezones and clock changes

An intraday calendar steps through real instants, so on a clock change day its local day has 23 or 25 hours. With a timezone, excluded hours are local hours, so a peak calendar keeps the same local hours all year.

The dates are stored and printed in UTC. To get the dates for a range of local days, printed in local time, use `getLocalDates`:

```js
hourly = IntradayCalendar(1h, DailyCalendar(), [], "Europe/Amsterdam")

// 23 hours, local 00:00, 01:00, 03:00 ... 23:00
dates = hourly.getLocalDates(Date("2027-03-28"), Date("2027-03-28"))
```

See [Local dates and clock changes](/docs/odsl/variable/calendar#local-dates-and-clock-changes) for the details.
