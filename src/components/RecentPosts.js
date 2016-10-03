import React from 'react';
import classNames from 'classnames';
import BlogPost from 'src/components/BlogPost';

const RecentPosts = ( { posts, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'RecentPosts', className, componentClassName ) }>
      { ( posts || [] ).map( postData => <BlogPost key={ postData.postId } {...postData}/> ) }
      { ! posts || posts.length < 1 ? <p>No posts</p> : null }
    </div>
  );
};

export default RecentPosts;


