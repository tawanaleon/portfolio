# Formula SAE chassis torsion calculator

Download [index.html](index.html) and open it in a browser. Calculations run locally. No installation or account is required.

## Reproduce the example

Four points per side at 250 N each give two opposite 1,000 N resultants. A 600 mm separation gives 600 N·m of torque. Signed readings of +0.5 and −0.5 mm across a 500 mm horizontal gauge span give atan(1/500) ≈ 0.11459° and **5,235.99 N·m/°**. These are illustrative inputs, not vehicle test results.

Use signed vertical measurements at corresponding points on one section. Global displacement extrema may occur on different sections. If the reference end rotates, correct for that rotation separately before interpreting the result. CSV output includes inputs and full precision results.

## Contribute

Fork the repository, edit the torsion directory on a branch and open a pull request against main. Describe the engineering problem, include a reproducible example and run `node torsion/test.cjs` from the repository root. Include a screenshot for interface changes. Only share data you have permission to publish.

Useful first contributions include

- Add a worked example for unequal load and gauge spans using an independent hand calculation.
- Add imperial input units and a round-trip conversion test.
- Add signed reference-end rotation correction and a rigid-body motion test.
- Compare multiple load steps with a torque-versus-twist plot and fitted slope.
- Add an accessible, labeled diagram showing the two spans and force directions.
