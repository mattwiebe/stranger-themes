# Themes

Themes describe layouts of components for the pages of a site along with a set of styles for those components.

Typically those components are aligned in rows (via the `RowComponent` container) but at this point that is purely a convention to make customization easier.

While the theme is separate from its content and settings (which are created and stored separately), it can include default content and settings for its components. As with React, content and settings are provided to a component in the form of "props".

A page editor for a site will modify a copy of the site's theme, essentially turning it into a custom theme for that site.

Each theme is a JSON file that contains one object. The only requirement for the theme is that the object has the key `pages.home`, with the value of a component config. That is the component that will be rendered as the home page for the site.

Here is a very basic example theme that simply has a `TextWidget` displaying the default text of "hello world".

```json
{
	"pages": {
		"home": { "id": "siteLayout", "componentType": "LayoutComponent", "children": [
			{ "id": "helloWorld", "componentType": "TextWidget", "props": { "text": "hello world" } }
		] }
	}
}
```

Here is a slightly more realistic example of a theme for a blog (still without any styling).

```json
{
	"pages": {
		"home": { "id": "siteLayout", "componentType": "LayoutComponent", "children": [
			{ "id": "pageLayout", "componentType": "LayoutComponent", "children": [
				{ "id": "headerLayout", "componentType": "RowComponent", "children": [
					{ "id": "headerText", "componentType": "HeaderText" }
				] },
					{ "id": "contentLayout", "componentType": "RowComponent", "children": [
						{ "id": "myPosts", "componentType": "RecentPosts" },
						{ "id": "sidebarLayout", "componentType": "LayoutComponent", "children": [
							{ "id": "sidebarSearch", "componentType": "SearchWidget" }
						] }
					] }
			] }
		] }
	}
}
```

## Components

There are two main categories of components: **container** components and **content** components. Container components generally have few or no visual elements but serve to lay out other components. Content components display some content. Both are designed to be customized by providing props (content and settings).

Each component in a theme is an object that has at least two properties: `id` and `componentType`.

`componentType` is a string that refers to an existing component.

`id` is a unique identifier string for that instance of the component.

When styles are applied (via either the theme or the content), they are selected by either the `componentType` (to affect all components of that type) or by `id` (to affect just one instance of a component in a page).

Here is a simple TextWidget component:

```json
{ "id": "helloWorld", "componentType": "TextWidget" }
```

Here is a TextWidget that also sets some default text for the component by passing props (the props that a component accepts are defined in the component; `TextWidget` accepts just one: `text`).

```json
{ "id": "helloWorld", "componentType": "TextWidget", "props": { "text": "hello world" } }
```

## Partials (Shared Components)

A theme can also contain components which are shared between pages. These components are called "partials" and are defined in a separate object within the theme called `partials`.

To include a partial within a page, create an object with the key `partial` and the value set to the key of the partial. That object will be replaced with the component from the partials object.

For example, here is a `header` partial used in a page:

```json
{
	"partials": {
		"header": { "id": "headerLayout", "componentType": "RowComponent", "children": [
			{ "id": "headerText", "componentType": "HeaderText" }
		] },
	},
	"pages": {
		"home": { "id": "siteLayout", "componentType": "LayoutComponent", "children": [
			{ "id": "pageLayout", "componentType": "LayoutComponent", "children": [
				{ "partial": "header" },
				{ "id": "contentLayout", "componentType": "RowComponent", "children": [
					{ "id": "myPosts", "componentType": "RecentPosts" }
				] }
			] }
		] }
	}
}
```

## Styles

**TODO**
