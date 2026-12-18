# Add a folio

[Make a folio](make.html) first, and read it against the paper. Then open a pull request that adds its folder to this repository. Once it is merged, the folio appears on the landing page.

## The paper’s licence

A folio reproduces the pages of the paper, so the licence has to allow that. Creative Commons licences such as CC BY do. The default arXiv licence does not, unless you are an author who still holds the rights or you have permission. The licence is linked on the paper’s arXiv page.

## What to put in the folder

1. Name the folder after the paper, in lowercase with hyphens, such as `sunflower-exponential-bound`. Keep all the files that came with the folio.
2. Make sure the folio has a back arrow to the landing page. If it has none, ask for it: “Add the back arrow to this folio.”
3. Add a file called `folio.json`:

```json
{
  "title": "An exponential bound for sunflowers",
  "authors": "Ada Author and Ben Writer",
  "date": "2026-11-24",
  "contributor": "Your Name",
  "url": "https://your-page.example"
}
```

`date` is the date of the paper: `2026`, `2026-11` or `2026-11-24`. `contributor` and `url` are optional and credit you on the page. In `title` you can use `<i>`, `<sup>` and `<sub>`.

## Check it

Run `node build.mjs --check`. The same check runs on your pull request. Leave `index.html` alone, since the list is generated when the site is deployed. To see your entry, run `node build.mjs` and open `index.html`, then undo the change to that file with `git restore index.html`.
