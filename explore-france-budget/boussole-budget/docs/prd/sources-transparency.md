# Sources et transparence

## What & Why

- Every figure shows where it comes from and how reliable it is.
- A method page lists every modelling hypothesis and every lever formula.
- Neutrality depends on it: users must be able to check and challenge any number.

## Status tags

| Tag | Meaning |
|---|---|
| officiel | Published by Insee, DREES, COR, DSS, Cour des comptes, budget documents |
| estimation | Costing by government or a third party (think tank, press, union, employer group) |
| hypothèse | Calibration made by this project, pending better data |

## User Stories

1. As a visitor, I want each figure's source one click away, so that I can verify it.
2. As a visitor, I want to see which numbers are our own hypotheses, so that I weigh them accordingly.
3. As a visitor, I want each lever's formula and parameters, so that I understand its costing.
4. As a visitor, I want the data date and legal date, so that I know how current it is.
5. As a maintainer, I want all figures in versioned data files, so that updates are traceable.

## Acceptance Criteria

1. Given any displayed figure, when inspected, then it shows a tag and links to a source entry.
2. Given the method page, when opened, then every hypothesis lists value and justification.
3. Given any lever, when its method is opened, then formula, parameters and reference costings with their gap are shown.
4. Given the site footer, when displayed, then data date and legal reference date are visible.
5. Given a data update, when published, then a changelog entry lists changed figures.
6. Given a source with a conflicting figure, when relevant, then both values and the chosen one are shown.

## Design Notes

- Tags use shape and text, not only color.
- Advocacy sources (unions, employer groups, think tanks) are labelled as such, without judgement.
