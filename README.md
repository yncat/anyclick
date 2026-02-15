# AnyClick

A Chrome DevTools extension that forcibly sends click events to elements that screen readers cannot interact with.

[日本語版 README](README_ja.md)

## Use Cases

Some web pages contain custom UI components that lack proper accessibility:

- Custom checkboxes where a hidden `<input type="checkbox">` is overlaid by a decorative `<span>` or `<div>`
- Buttons implemented as `<div onclick="...">` instead of `<button>`
- Interactive elements that cannot be focused via keyboard or screen reader

These elements are often inaccessible to screen readers. AnyClick lets you select the target element in the DevTools Elements panel and fire a click event with a single button press.

## Installation

1. Clone or download this repository
2. Open `chrome://extensions/` in Chrome
3. Enable "Developer mode" in the top-right corner
4. Click "Load unpacked" and select this folder

## Usage

1. Open DevTools on any web page (F12)
2. Go to the Elements panel
3. Open the "イベントを発生" (Fire Event) tab in the sidebar
4. Select the element you want to interact with in the Elements panel (the sidebar will display element info)
5. Click the "click" button to fire a click event on the selected element

## How It Works

AnyClick executes `$0.click()` against `$0` (the currently selected element in DevTools). Because it manipulates the DOM directly through DevTools, it can send click events even to elements blocked by CSS properties like `pointer-events: none` or `visibility: hidden`.
