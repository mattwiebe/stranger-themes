import React from 'react';
import classNames from 'classnames';
import BlogPost from './BlogPost';

const RecentPosts = ( { posts, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'RecentPosts', className, componentClassName ) }>
      { ( posts || [] ).map( postData => <BlogPost key={ postData.postId } {...postData}/> ) }
    </div>
  );
};

export default RecentPosts;


