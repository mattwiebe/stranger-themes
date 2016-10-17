# Prometheus

The theming system in WordPress dates [back to 2005](https://wordpress.org/news/2005/02/strayhorn/). A lot has changed on the web, and in WordPress, since then.

What would we build for WordPress theming and customizing today? Prometheus is our answer.

## Why?

The proliferation of drag-and-drop/wysiwyg/page-builder products for WP and our competition speaks to a basic user desire: to be in control of how their site looks.

The Customizer can't do this, because WP themes weren't built to be customized. Actually, they *were* built to be customized: by editing your PHP template files. Despite the appeal of that because WP is open source software made by people who love technology, most of our users would love to never see anything that looks like code, ever again. They want control. They want to edit what they see, where they see it. And maybe that's also a democratization of publishing.

## What's in a name?

That which we call a theme by any other name would look as sweet.

The premise of this project is:

1. To create a theme that is built from rows of components.
2. The layout and configuration of these components will be contained in one JSON file.
3. That JSON can then be read and rendered by both PHP and JavaScript apps.

## How?

To start the JavaScript app, type `npm install` and then `npm run start`.

To start the PHP app, type `npm run php:start`.

The majority of the work has gone into the JSON config file that makes up a theme. You can read all about how a theme works in the [theme directory](./src/themes/README.md).

## App framework

This project is bootstrapped with Create React App which is described in the [React README](./REACT-README.md).
