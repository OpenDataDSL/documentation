---
title: Accessible pages
description: How to build extension pages that follow WCAG 2.2, with tested examples for buttons, lists, tabs, tables, forms, dialogs and messages
slug: /extensions/building/accessibility
sidebar_position: 4.5
tags: [extension, building-extensions, accessibility, wcag, html]
---

# Accessible pages

The portal and the Excel add-in follow WCAG 2.2 level AA: people can use them with a keyboard, with a screen reader and with larger text. An extension page opens inside them, so it should work the same way. The shared keyboard support and announcements need version 1.15 or above of the portal or add-in. This page shows what a page gets by itself, and what you add.

---

## What you get for free

A page that includes `#odsl-portal` has the portal's styles and script, and with them:

| Feature | What it does |
|-|-|
| **Focus outline** | Shows which control the keyboard is on. Do not remove it with `outline: none`. |
| **Keyboard support** | Arrow keys and Enter for lists, rows, menus and clickable elements, switched on with an attribute |
| **Announcements** | `odslWebCore.announce(text)` has a screen reader read a message |

The script does not add roles or names. Those come from your HTML, as in the examples below.

---

## Buttons and links

Use a real button for an action and a real link for another page. Both work with the keyboard by themselves.

```html
<button type="button" class="btn btn-sm btn-primary" aria-label="Refresh" onclick="reload()">
    <i class="bi-arrow-clockwise" aria-hidden="true"></i>
</button>
```

- A button with only an icon needs `aria-label`. The icon itself gets `aria-hidden="true"`.
- If a card or another element must be clickable, add these three attributes. `data-key-click` makes Enter and Space click it:

```html
<div class="card" role="button" tabindex="0" data-key-click="true" onclick="openBook('gas')">Gas</div>
```

:::caution
Never put `onclick` on a plain `div`, `span` or `tr`. It works only with a mouse.
:::

---

## Fields

```html
<label for="quantity">Quantity</label>
<input id="quantity" class="form-control" aria-describedby="quantityError" aria-invalid="true">
<span id="quantityError" role="alert">Enter a number.</span>
```

- Every field has a `label` with `for`. A placeholder is not a name.
- Say what is wrong in text next to the field, and link it with `aria-describedby`. Set `aria-invalid` only while the value is wrong.

---

## Lists with clickable rows

The whole list is one stop for the Tab key. The arrow keys move between the rows, Enter clicks the row, and Right and Left go to the buttons in it.

```html
<h3 id="booksTitle">Books</h3>
<div role="grid" aria-labelledby="booksTitle" tabindex="0" data-bsf-rows="grid">
    <div role="row" data-bsf-row tabindex="-1" onclick="openBook('gas')">
        <span role="gridcell">Gas</span>
        <span role="gridcell">
            <button type="button" tabindex="-1" aria-label="Delete Gas"
                    onclick="event.stopPropagation(); deleteBook('gas')">
                <i class="bi-trash" aria-hidden="true"></i>
            </button>
        </span>
    </div>
</div>
```

---

## Tables

A table that only shows values needs a caption and header cells:

```html
<table>
    <caption class="visually-hidden">Open positions</caption>
    <thead><tr><th scope="col">Book</th><th scope="col" class="num">Volume (MWh)</th></tr></thead>
    <tbody id="rows"></tbody>
</table>
```

For a table that is sorted by clicking a header, put a `button` in the `th` and set `aria-sort` on it.

---

## Tabs

```html
<div class="tab-bar" role="tablist" aria-label="Positions" id="tabs">
    <button type="button" class="tab-btn active" role="tab" id="tabOpen"
            aria-controls="panelOpen" aria-selected="true">Open</button>
    <button type="button" class="tab-btn" role="tab" id="tabClosed"
            aria-controls="panelClosed" aria-selected="false" tabindex="-1">Closed</button>
</div>
<div id="panelOpen" role="tabpanel" aria-labelledby="tabOpen">...</div>
<div id="panelClosed" role="tabpanel" aria-labelledby="tabClosed" hidden>...</div>
```

```js
const tabBar = document.getElementById('tabs');
const tabs = [...tabBar.querySelectorAll('[role=tab]')];

function openTab(tab) {
    for (const t of tabs) {
        const open = t === tab;
        t.classList.toggle('active', open);
        t.setAttribute('aria-selected', open);
        t.tabIndex = open ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !open;
    }
}

tabBar.addEventListener('click', e => {
    const tab = e.target.closest('[role=tab]');
    if (tab) openTab(tab);
});

tabBar.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = tabs[(tabs.indexOf(e.target) + step + tabs.length) % tabs.length];
    openTab(next);
    next.focus();
    e.preventDefault();
});
```

---

## Dialogs

The browser's own `dialog` element does most of the work: it keeps the focus inside, closes with Escape and gives the focus back.

```html
<dialog id="editDialog" aria-labelledby="editTitle">
    <h3 id="editTitle">Edit position</h3>
    ...
    <button type="button" onclick="this.closest('dialog').close()">Cancel</button>
</dialog>
```

Open it with `document.getElementById('editDialog').showModal()`.

If you build a dialog from other elements, give it `role="dialog"`, `aria-modal="true"` and a name, and take care of the focus and Escape yourself.

---

## Messages

Tell people about changes they cannot see happen, such as a list that was filtered:

```js
odslWebCore.announce(paging.items + ' positions found');
```

Text that appears because of an error gets `role="alert"`. Keep error messages on the page until they are closed or solved.

---

## Colors and layout

- Text needs a contrast of at least 4.5:1 with its background, icons and field borders 3:1.
- Never show a status with color alone. Add a word or an icon: a red badge that says **Late**, not just a red dot.
- In a house style page, use its variables, such as `var(--text)` and `var(--negative)`. Do not mix them with theme text classes such as `text-danger`: those change in a dark theme, but the house style stays light. `var(--watch)` is too light for small text on white, so use it for borders and icons.
- Let toolbars and KPI cards wrap, so nothing is cut off at 320 pixels wide or at 200% zoom.
- Make things you click at least 24 by 24 pixels.
- If something can be dragged, offer buttons or a menu for the same action.
- Give every chart a name, and show its values in a table or as text too.

---

## Checking a page

1. **Put the mouse away.** Reach everything with Tab, and use it with Enter, Space and the arrow keys. You should always see the outline.
2. **Zoom to 200%** and make the window narrow. Nothing should be cut off.
3. **Run a checker**, such as axe DevTools or Lighthouse in Edge or Chrome, with the page's frame selected.
4. **Listen to it.** Start Narrator with **Ctrl+Windows+Enter**, or use NVDA, and go through the page once.

---

## Checklist

- Every action is a `button`, a link, or an element with `role="button"` and `data-key-click`
- Every field has a label, and every icon button an `aria-label`
- Lists with clickable rows use `data-bsf-rows` and `data-bsf-row`
- Tabs, tables and dialogs have their roles and names
- Results and errors are announced
- No status is shown with color alone, and the focus outline is visible

For what users see of all this, see [Accessibility](/docs/user/accessibility).
