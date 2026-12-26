## The frontend and the design system

The NHS.UK frontend codebase (in GitHub) contains the code used to create the design system components and styles.

When the design system is updated, for example with a new component, the frontend is updated too. If you're using an older version, for example with the NHS prototype kit , you cannot use the new component until you update your frontend version.

The current version of NHS.UK frontend is .

Note: this guidance applies to the NHS prototype kit and production services. Community resources , such as the NHS Figma design library, are not based on the frontend code and are updated separately.

## How to check your NHS.UK frontend version

To check the version you are currently using, run npm list nhsuk-frontend on your project directory.

On Windows, you can run this with Command Prompt.

On a Mac, you can use the Terminal application.

You can also use the terminal in your code editor.

If you are using a lower version than the latest version , you will need to update to use the latest features.

## How to update your frontend

### Updating a prototype

If you are using the prototype kit, visit the updating the kit guide on the prototype kit website . When the frontend is released, we also update the NHS prototype kit to the latest version.

### Updating a production service

To update a production service or other code that uses the NHS.UK frontend, follow our guide to staying up to date on nhsuk-frontend (in GitHub) .
