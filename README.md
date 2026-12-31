# Dividend Income Planner

**Project monthly dividend income from portfolio capital, starting yield, annual dividend growth, and a time horizon.**

[![Live Demo](https://img.shields.io/badge/Live-Demo-16a34a?style=for-the-badge)](https://shimrana00-ux.github.io/dividend-income-planner/)
[![Free](https://img.shields.io/badge/Free-Open%20Access-0b3d2e?style=for-the-badge)](https://shimrana00-ux.github.io/dividend-income-planner/)
[![MIT](https://img.shields.io/badge/License-MIT-111827?style=for-the-badge)](LICENSE)

**[▶ Open the live planner](https://shimrana00-ux.github.io/dividend-income-planner/)**

## What it calculates

The planner estimates monthly income at the end of the selected horizon:

`Monthly estimate = Capital × Starting yield × (1 + annual dividend growth)^years ÷ 12`

The starting yield and dividend growth rate are user-supplied assumptions. The calculation assumes the original capital remains invested and the dividend growth rate compounds at a constant annual rate.

## Inputs

- **Capital:** portfolio value used as the income base.
- **Yield:** starting annual dividend yield as a percentage.
- **Growth:** assumed annual growth in dividend per share.
- **Years:** projection horizon.

## Important limitations

This is a simplified scenario calculator, not a forecast. It does not model share-price changes, additional contributions, reinvestment, taxes, inflation, payment timing, dividend cuts, or company-specific risk. Actual distributions can be reduced or suspended. Test conservative, base, and optimistic assumptions rather than relying on one output.

## Run locally

Open `index.html` in a modern browser. The calculator runs entirely client-side and requires no account or API key.

## Part of Eleanor Ridge

Browse the [Eleanor Ridge portfolio](https://shimrana00-ux.github.io/apex-stack/portfolio/) or explore related tools: [Dividend Yield Calculator](https://shimrana00-ux.github.io/dividend-yield-calculator/) and [Dividend Growth Projector](https://shimrana00-ux.github.io/dividend-growth-projector/).

## License

MIT — see [LICENSE](LICENSE).

For education only; not investment advice.
