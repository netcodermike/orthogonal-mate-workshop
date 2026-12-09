# Orthogonal Mate Workshop

Overlay two Latin squares and see how distinct pairs create disjoint transversals.

[Open the web app](https://surfingcoder.com/apps/orthogonal-mate-workshop/)

![The app running with its sample input](docs/demo.webp)

## Run locally

Serve the repository with Python 3, then open http://127.0.0.1:8000/ in a current browser.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Start with the provided example. Adjust the controls and select **Update** to recompute. Sliders refresh the result as you move them.

## Method

The first square uses (row + column) mod n. The mate uses (row + m × column) mod n. Each mate symbol identifies one disjoint transversal when every ordered pair is unique.

Inspired by Michael John Harris’s graduate proseminar, *On the Existence of Transversals in r-Multi Latin Squares* (2012).

## Verify

Run `node --test check.mjs` with Node.js 22 or newer. The check runs the app’s mathematical regression cases without a browser.

The coefficient and highlighted-symbol choices follow the board order. The comparison table shows the number of unique ordered pairs for every candidate coefficient.
