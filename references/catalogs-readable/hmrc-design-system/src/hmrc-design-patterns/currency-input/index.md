This pattern lets the user enter an amount of money in British pounds.

## When to use

Use this pattern when the user must enter an amount of money in pounds. If the user does not have to enter an amount, make it optional.

## How it works

The user enters the amount of money.

Allow the user to enter numbers with or without:

- spaces
- commas
- pound symbols (£)
- full stops - to indicate pence

Only allow the user to enter whole numbers, or numbers with one or 2 decimal places, for example, £10, £10.4 or £10.40.

If necessary, remove any decimals and round up or down any amounts before validating.

Do not allow numbers with more than 2 decimal places.

## Error messages

Make sure errors follow the guidance about error messages in the GOV.UK Design System and have specific error messages for specific error states.

#### If there are more than 2 decimals places

Say ‘[Whatever it is] can only include pounds and pence [optional example]’.

## Research

We need more research. If you have used the currency input, get in touch to share your research findings.

Discuss currency inputs on GitHub
