import React from 'react';
import classNames from 'classnames';

function convertNewlines( content ) {
  return content.replace( /\n/g, '<br />' );
}

const BlogPostContent = ( { content } ) => <div className="BlogPost__content" dangerouslySetInnerHTML={ { __html: convertNewlines( content ) } }/>;

const BlogPost = ( { title, content, date, author, link, className, componentClassName } ) => {
  return (
    <div className={ classNames( 'BlogPost', className, componentClassName ) }>
      <a className="BlogPost__title" href={ link }>{ title || 'No title' }</a>
      <div className="BlogPost__dateAndAuthor">{ date || 'No date' } by { author || 'No author' }</div>
      <BlogPostContent content={ content || 'No content' }/>
    </div>
  );
};

export default BlogPost;

