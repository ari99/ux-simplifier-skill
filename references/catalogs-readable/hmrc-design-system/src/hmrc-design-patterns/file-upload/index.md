The file upload pattern lets users upload files to an HMRC service. It is optimised for integration with Upscan (the HMRC file upload service).

## When to use

Use this pattern when users must upload a file to complete their journey.

## When not to use

Do not use this pattern if there is no need for users to upload a file, or no good reason to ask for one. The interaction of uploading a file can be challenging for some users.

## How it works

How it works depends on whether the user needs the option to upload a single file, more than one file, or select the file type.

### Let users upload a single file

Use the file upload component to let users upload a single file.

### Let users upload additional files

If users need the option to upload more than one file include an ‘Upload another...’ button.

The button adds a new upload row.

### Let users select file types

If file type selection is required use a question page.

Use a Yes/No question to route the user back to file type selection. Label previous upload rows. In the following example the user has:

- Selected ‘Declaration’
- Uploaded a declaration
- Selected ‘Add a different type of supporting evidence to your claim?’
- Selected ‘Invoice’

### Let users upload a fixed set of documents

If multiple specific file uploads are required show labelled upload rows.

### Make users aware of the status of their upload

Use a yellow ‘Uploading’ tag to show that a file is being uploaded or scanned. When JavaScript is not available include a ‘Refresh page to update file upload progress’ link to the same page above the summary list.

Use a green ‘Uploaded’ tag to show the user that their file has been uploaded and scanned successfully. Announce ‘file uploaded’ in an aria-live region. Link to a copy of the file from the filename.

#### Multiple file uploads

Add a polite aria-live region above the summary list of files ‘X of X files uploaded.’.

#### Removing files

When a file is removed add a polite visually hidden aria-live region ‘file [file name] removed’ above the summary list of files.

### Accept multiple file types

Let users upload as many different file types as possible. Convert them automatically if you need to.

If you must limit file types, let users know by using hint text.

### Error messages

Use the file upload error messages below. Error ‘The selected file could not be uploaded’ should only be used if Upscan reports unknown problems with the file.

## Research

We need more research. If you have used the file upload pattern get in touch to share your research findings.

Discuss file upload on GitHub
