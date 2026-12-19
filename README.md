# Confetti!

A collection of folios. A folio is a paper together with a sequence of short scenes that explain it. Each scene takes one idea, often with a figure or a small example, and sits beside the passage it comes from.

## Read

Open `index.html` in a browser, or go straight to a folio:

- [Schanuel’s conjecture](schanuels-conjecture/)
- [The Euclidean plane is not five-colorable](plane-not-five-colorable/)
- [The irrationality exponent of π is 2](irrationality-exponent-of-pi/)
- [An exponential bound for sunflowers](sunflower-exponential-bound/)
- [A counterexample to the invariant subspace problem on ℓ²](invariant-subspaces-hilbert/)

In each folder, the folio is `folio.html`.

## Make your own

Use the [folio skills](https://github.com/isabeldahlgren/folio-skills) with Claude or Codex. `make.html` has the steps.

## Add it here

You’re welcome to post your own folio. Open a pull request that adds its folder, following [CONTRIBUTING.md](CONTRIBUTING.md).

## How the site works

The site is static. Every folder with a `folio.json` is listed on the landing page, and `node build.mjs` writes that list into `index.html` each time the site is deployed. It needs Node and nothing else.

The folio format was inspired by [The Last Boring Slide](https://thelastboringslide.com).
