# Personal blog

This static site is served by GitHub Pages. Blog posts use GitHub Discussions for comments and thumbs-up reactions. Visitors can sign in through the embedded giscus panel or go directly to the discussion on GitHub.

## Add feedback to a new article

Copy the feedback section, head policy, stylesheet, and `feedback.js` tag from either existing article. Give the new page a permanent `.html` pathname and set `giscus:backlink` to its canonical URL. Use the general discussions link until a discussion exists.

```html
<section class="post-feedback" aria-labelledby="feedback-heading" data-post-feedback data-giscus="on">
  <h2 id="feedback-heading">Comments and reactions</h2>
  <p>Sign in with GitHub to comment or give this post a thumbs-up.
    <a data-discussion-link href="https://github.com/bash-bandicoot/bash-bandicoot.github.io/discussions">Browse discussions on GitHub</a>
    <span data-like-count role="status" hidden></span>
  </p>
  <div class="giscus"></div>
</section>
```

Giscus searches General using the precise pathname term, without the leading slash or `.html` suffix. The first comment or reaction can create the discussion. Once the embed receives matching discussion metadata, the page shows its thumbs-up count and links directly to that discussion. Keep the article pathname stable so its thread carries over to edits. [Giscus mapping and strict matching](https://github.com/giscus/giscus/blob/main/ADVANCED-USAGE.md#data-strict).

The public Pages repository needs Discussions enabled and the giscus GitHub App installed on that repository. The repository’s `giscus.json` allows the Pages origin. When local scripts change, update their content version, external script integrity, and CSP hash on the pages that load them. [Giscus installation and configuration](https://giscus.app/#repository).
