import React from 'react';
import classNames from 'classnames';
import { buildComponentFromTree, buildComponentTreeFromConfig } from 'src/lib/component-builder';

const RecentPosts = ( { posts, post, className, componentClassName } ) => {
  const defaultPostConfig = { "componentType": "PostBody", "children": [
    { "componentType": "PostTitle" },
    { "componentType": "PostDateAndAuthor" },
    { "componentType": "PostContent" }
  ] };
  return (
    <div className={ classNames( 'RecentPosts', className, componentClassName ) }>
      { ( posts || [] ).map( postData => buildComponentFromTree( buildComponentTreeFromConfig( post || defaultPostConfig, { childProps: postData } ) ) ) }
      { ! posts || posts.length < 1 ? <p>No posts</p> : null }
    </div>
  );
};

export default RecentPosts;


