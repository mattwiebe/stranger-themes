import React from 'react';
import classNames from 'classnames';
import BlogPost from 'src/components/BlogPost';
import { buildComponentFromTree, buildComponentTreeFromConfig } from 'src/lib/component-builder';

const RecentPosts = ( { posts, post, className, componentClassName } ) => {
  const allPosts = ( posts || [] ).map( postData => {
    if ( post ) {
      const postTree = post ? buildComponentTreeFromConfig( Object.assign( {}, post, { id: 'postId-' + postData.postId } ) ) : {};
      const data = {
        PostTitle: { title: postData.title },
        PostContent: { content: postData.content },
        PostDateAndAuthor: { date: postData.date, author: postData.author }
      };
      return buildComponentFromTree( postTree, data );
    }
    return <BlogPost key={ postData.postId } {...postData}/>;
  } );
  return (
    <div className={ classNames( 'RecentPosts', className, componentClassName ) }>
      { allPosts }
      { ! posts || posts.length < 1 ? <p>No posts</p> : null }
    </div>
  );
};

export default RecentPosts;


