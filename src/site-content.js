export default {
  headerLayout: {
    styles: [
      "background: linear-gradient(to top, #b74077 0%, #ea8fb9 100%);",
    ]
  },
  headerText: {
    siteTitle: 'Kubrick',
    siteTagline: 'A classic WordPress.com theme'
  },
  myPosts: {
    posts: [
      {
        postId: 1,
        title: 'Muskehounds',
        date: 'February 22, 2013',
        author: 'Lance Willett',
        link: 'http://localhost:3000',
        content: `One for all and all for one, Muskehounds are always ready. One for all and all for one, helping everybody. One for all and all for one, it’s a pretty story. Sharing everything with fun, that’s the way to be. One for all and all for one, Muskehounds are always ready. One for all and all for one, helping everybody. One for all and all for one, can sound pretty corny. If you’ve got a problem chum, think how it could be.

Children of the sun, see your time has just begun, searching for your ways, through adventures every day. Every day and night, with the condor in flight, with all your friends in tow, you search for the Cities of Gold. Ah-ah-ah-ah-ah… wishing for The Cities of Gold. Ah-ah-ah-ah-ah… some day we will find The Cities of Gold. Do-do-do-do ah-ah-ah, do-do-do-do, Cities of Gold. Do-do-do-do, Cities of Gold. Ah-ah-ah-ah-ah… some day we will find The Cities of Gold.

Hey there where ya goin’, not exactly knowin’, who says you have to call just one place home. He’s goin’ everywhere, B.J. McKay and his best friend Bear. He just keeps on movin’, ladies keep improvin’, every day is better than the last. New dreams and better scenes, and best of all I don’t pay property tax. Rollin’ down to Dallas, who’s providin’ my palace, off to New Orleans or who knows where. Places new and ladies, too, I’m B.J. McKay and this is my best friend Bear.`,
      },
      {
        postId: 2,
        title: 'Simple markup test',
        date: 'September 4, 2007',
        author: 'Theme Buster',
        link: 'http://localhost:3000',
        content: `Simple markup inserted using the visual editor:

<strong>Bold</strong>, <em>italic</em>, <span style="text-decoration: line-through;">strike</span>.
<ul>
 	<li>Bullet 1</li>
 	<li>Bullet 2
<ul>
 	<li>Bullet 3
<ul>
 	<li>Bullet 4</li>
</ul>
</li>
</ul>
</li>
 	<li>Bullet 5</li>
</ul>
<ol>
 	<li>List 1</li>
 	<li>List 2
<ol>
 	<li>List 3
<ol>
 	<li>List 4</li>
</ol>
</li>
 	<li>List 5</li>
</ol>
</li>
 	<li>List 6</li>
</ol>
Left align:

Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Sed odio nibh, tincidunt adipiscing, pretium nec, tincidunt id, enim. Fusce scelerisque nunc vitae nisl. Quisque quis urna in velit dictum pellentesque. Vivamus a quam. Curabitur eu tortor id turpis tristique adipiscing. Morbi blandit. Maecenas vel est. Nunc aliquam, orci at accumsan commodo, libero nibh euismod augue, a ullamcorper velit dui et purus. Aenean volutpat, ipsum ac imperdiet fermentum, dui dui suscipit arcu, vitae dictum purus diam ac ligula. Praesent enim nunc, pretium eget, tincidunt in, semper at, mauris. Etiam nec ligula. Aenean purus pede, sagittis at, blandit a, dignissim nec, elit. Etiam nunc. Praesent molestie consectetuer leo. Etiam blandit leo mollis velit. Aenean varius. Maecenas in magna nec justo ornare feugiat. Mauris elit. Nunc volutpat lectus fermentum nibh.

Center:
<p align="center">Aenean a turpis eu augue luctus vulputate. Ut nonummy arcu in est. Nulla facilisi. Fusce at est sollicitudin pede gravida luctus. Sed ut dolor non nulla luctus aliquam. Phasellus sodales dapibus turpis. Nulla malesuada. In sed quam. Donec sollicitudin convallis nisl. Donec nunc. Suspendisse malesuada libero in nisi. Etiam vitae metus non arcu gravida tincidunt. Duis accumsan purus et orci. Curabitur volutpat. Nulla quis purus id enim dapibus malesuada. Nam egestas luctus arcu. Praesent iaculis massa.</p>
<p align="left">Right:</p>
<p align="right">Aenean tempor, risus nec eleifend tristique, sem orci aliquam urna, eget iaculis tortor mauris ut lorem. Aenean eu tellus. Sed at mauris at nisl ultricies lobortis. Vivamus lacinia, lorem vel congue facilisis, leo leo sodales leo, vitae euismod velit ante a ligula. Vivamus sit amet turpis ut eros molestie porttitor. Nam erat lacus, auctor vel, dictum a, suscipit sed, orci. Quisque est lorem, facilisis consequat, sagittis a, ullamcorper at, ante. Nullam ultricies gravida dui. Nunc mauris. Quisque neque. Quisque eu sem.</p>
<p align="left">Blockquote:</p>

<blockquote>
<p align="left">Said Hamlet to Ophelia,
I'll draw a sketch of thee,
What kind of pencil shall I use?
2B or not 2B?</p>
</blockquote>
<p align="left"><a href="http://example.com/">Link 1</a>, <a href="http://example.com/" target="_blank">Link 2 (new window)</a>, <a href="http://example.com/">Link 3 (title)</a>.</p>
<p align="left"><img src="http://wordpress.org/about/images/black-120x90.png" alt="wordpress logo" width="120" height="90" /> <img src="http://wordpress.org/about/images/black-120x90.png" width="120" height="90" align="right" /></p>
<p align="left">Paragraph</p>

<address>Address 1</address><address>Address 2</address>
<pre> Pre 1</pre>
<pre>Pre 2</pre>
<pre>Pre 3</pre>
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>
<u>Underline</u>

Justified:
<p align="justify">Vivamus volutpat, arcu sed venenatis consequat, nulla pede blandit neque, quis ultrices ligula mauris ut leo. Proin iaculis. Pellentesque vulputate magna at lectus. Etiam semper aliquet lectus. Nullam turpis. Vivamus sed lacus. Integer metus arcu, adipiscing sed, vehicula et, vulputate sit amet, massa. Sed lobortis tempus lectus. In lacus. Duis nibh. Donec molestie libero ut neque. In sollicitudin aliquam felis. Sed molestie libero ac mi. Curabitur magna nunc, feugiat sed, sodales vitae, pretium a, leo. Sed ut ante. Integer turpis ante, facilisis sed, dignissim vitae, consectetuer sed, dui. Sed ultricies.</p>
<p align="left"><span style="color: #ff0000;">Red </span> <span style="color: #0000ff;">blue <span style="color: #00ff00;">green <span style="color: #000000;">black <span style="color: #ffffff;">white</span></span></span></span></p>
<p align="left">€ ≥ ° ψ</p>
<p align="left"></p>`
      },
    ]
  },
};
