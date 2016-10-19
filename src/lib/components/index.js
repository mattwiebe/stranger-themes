import React from 'react';
import TextWidget from 'src/components/TextWidget';
import MenuWidget from 'src/components/MenuWidget';
import SearchWidget from 'src/components/SearchWidget';
import HeaderText from 'src/components/HeaderText';
import FooterText from 'src/components/FooterText';
import PostBody from 'src/components/PostBody';
import PostTitle from 'src/components/PostTitle';
import PostDateAndAuthor from 'src/components/PostDateAndAuthor';
import PostContent from 'src/components/PostContent';
import RecentPosts from 'src/components/RecentPosts';
import LayoutComponent from 'src/components/LayoutComponent';
import PageLayout from 'src/components/PageLayout';
import RowComponent from 'src/components/RowComponent';
const ErrorComponent = ( { message } ) => <p>{message}</p>;

const componentMap = {
	TextWidget: TextWidget,
	MenuWidget: MenuWidget,
	SearchWidget: SearchWidget,
	HeaderText: HeaderText,
	FooterText: FooterText,
	PostBody: PostBody,
	PostTitle: PostTitle,
	PostDateAndAuthor: PostDateAndAuthor,
	PostContent: PostContent,
	RecentPosts: RecentPosts,
	LayoutComponent: LayoutComponent,
	PageLayout: PageLayout,
	RowComponent: RowComponent,
	ErrorComponent: ErrorComponent,
};

function getNotFoundComponent( componentType ) {
	return () => <p>I could not find the component '{componentType}'!</p>;
}

export function getComponentByType( componentType ) {
	return componentMap[ componentType ] || getNotFoundComponent( componentType );
}

export function getComponentTypes() {
	return Object.keys( componentMap ).sort();
}

export function getComponentDescription( componentType ) {
	return getComponentByType( componentType ).description || '';
}

export function getComponentProps( componentType ) {
	return getComponentByType( componentType ).editableProps || {};
}

export function canComponentHaveChildren( componentType ) {
	return getComponentByType( componentType ).hasChildren || false;
}
