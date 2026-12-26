In version 8.7.0 of GOVUK's prototype kit a new feature was introduced which made installing HMRC Frontend much simpler, we recommend that you upgrade to 9.0.0 or later and then follow the simple installation instructions

This guide explains how to install HMRC Frontend to support these styles. You will only have to follow these steps once for your prototype. You must use a version between 7 and 8.7.0 of the GOV.UK Prototype Kit for these to work.

## Step 1

Using GitBash or Terminal, navigate to where your prototype is. For example

If your protype is already running, to stop it use

## Step 2

Enter

## Step 3

In your HTML editor, open

After

paste

## Step 4

In your root folder, open

and find

Add the paths to hmrc-frontend layouts and components to the top of the list.

## Step 5

In

find

and on the next line paste

## Step 6

In

find

and on the next line paste in

## Step 7

Open

and at the end of the file, paste

Once you have installed HMRC Frontend, All HMRC patterns should work in your prototype.

To use the patterns, you should:

- find the pattern in HMRC Design Patterns
- copy the code from the example
- paste the code into the page in your prototype
