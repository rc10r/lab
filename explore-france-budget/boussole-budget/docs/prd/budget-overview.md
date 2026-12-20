# Vue d'ensemble du budget

## What & Why

- The entry page and the app's main navigation.
- Opens on the **main blocks of public spending**, sized by amount: pensions, health, other social protection, education, public payroll, local government, economic affairs and business aid, defence and security, debt interest.
- Each block is selectable. It leads to that block's page (a "pocket") with its data and possible actions.
- A second, smaller row shows **revenue-side blocks** where actions also exist: tax breaks, contributions, taxation of top wealth.
- Key figures sit above the blocks: deficit, debt, interest charge, spending and revenue as % of GDP.
- Gives every visitor the same factual starting point, then lets them drill into one block at a time.

## User Stories

1. As a visitor, I want to see the main spending blocks sized by amount, so that I grasp where money goes at a glance.
2. As a visitor, I want to select a block, so that I see its details and the actions possible on it.
3. As a visitor, I want each block to show its size, share of spending and number of actions available, so that I choose what to explore.
4. As a visitor, I want to see which blocks my scenario already touches, so that I keep track while drilling down.
5. As a visitor, I want the deficit and debt in € and % of GDP, so that I understand the scale of the problem.
6. As a visitor, I want the deficit history and the official target, so that I see the trend.
7. As a visitor, I want plain definitions of terms (deficit, GDP point, APU), so that I follow without prior knowledge.

## Acceptance Criteria

1. Given the overview, when it loads, then spending blocks render with area proportional to amount, and labels show € and % of total.
2. Given a spending block, when selected by click, tap or keyboard, then the visitor lands on that block's page with its levers.
3. Given a block, when displayed, then it shows the number of available actions, and "no direct lever" when there is none (e.g. debt interest).
4. Given active levers in the scenario, when the overview renders, then affected blocks show a marker and their combined effect in Md€.
5. Given the block amounts, when summed, then they equal the stated spending total within rounding, and a data-table view is available.
6. Given the key figures, when displayed, then each shows value, year, source and status tag.
7. Given the deficit chart, when displayed, then observed and forecast years are visually distinct, and the 3 % line is labelled.
8. Given a technical term, when hovered or tapped, then a one-sentence definition appears.

## Design Notes

- Blocks are the primary element of the page. Key figures and the deficit chart support them, not the other way around.
- The block layout uses one consistent classification. Its mapping to Insee functions is stated in the method page.
- Revenue blocks are visually distinct from spending blocks, never mixed into the same total.
- No editorial adjectives ("alarming", "out of control"). Figures speak.
