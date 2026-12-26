This guidance supplements the GOV.UK Addresses pattern.

## When to use

Use this pattern when a journey requires an address to be entered.

## When not to use

If there is no good reason for asking for an address, do not ask for one.

## How it works

This pattern lets users search for a UK address (using HMRC’s Address Lookup Frontend ) or manually enter any address.

The country names shown on this pattern are for illustrative purposes. This example data is a snapshot of the Foreign, Commonwealth and Development Office’s geographical names index from 25 March 2025.

### UK and international addresses

If both UK and international addresses are expected, include a page to direct users to either search for a UK address or manually enter an international address.

### Search for a UK address

This is the default way to look up addresses in HMRC services. Most services will use this method.

### Search results

Only show search results if there are multiple results. If there is a single result go directly to the review and confirm screen.

If a user selects ‘None of the these’, take them to the ‘Manually enter or edit’ screen. Pre-populate the postcode field.

### Manually enter or edit

If international addresses are expected replace ‘Postcode’ with ‘Postal code’.

Only include the ‘Organisation’ field if it is relevant to your service, for example, when dealing with business addresses. If you include this field, decide if it is a required piece of information for your service. If not, mark it as ‘(optional)’.

### Review and confirm

The ‘Edit address’ link takes users back to the previous screen with the address details pre-populated.

### Error messages

Make sure errors follow the guidance about error messages and the addresses pattern in the GOV.UK Design System. Have specific error messages for specific error states.

Only show these errors if there is a problem with the postcode after ignoring any unwanted characters.

If the postcode is in the wrong format:

If the postcode field contains forbidden characters:

If the postcode is in the correct format but does not match any known addresses:

## Research

We need more research. If you have used Addresses, get in touch to share your research findings.

Discuss Addresses on GitHub
