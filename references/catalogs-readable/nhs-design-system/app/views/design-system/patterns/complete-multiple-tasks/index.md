Help users understand:

- the tasks involved in completing a transaction
- whether they've completed tasks

This pattern uses a task list component for each group of tasks on the page.

## When to use this pattern

If your users have to get through a long or complex service, use the complete multiple tasks page to give them more control. For example, if some users cannot complete the tasks in one sitting.

## When not to use this pattern

Try to simplify the service before you use a complete multiple tasks page. If you're able to reduce the number of tasks or steps involved, you might not need one.

Do not use the complete multiple tasks page as a way of showing users their answers. For this, use a summary list instead.

## How this pattern works

Show a complete multiple tasks page:

- at the start of the transaction
- at the start of each returning session

If you use a complete multiple tasks page in your service, you'll need to:

- group related actions into tasks
- show the status of the tasks

If there are lots of tasks to complete, you might also need to group tasks together.

### Show related actions as a task

Summarise a set of related activities and questions into a task, for example, "Give medical information". This will help users understand and plan what they need to do.

### Show the status of the tasks

Make it clear to users which tasks they have completed and which still need their attention, by labelling them using statuses.

Start with the smallest number of different statuses you think might work, for example "Completed" and "Incomplete", then add more if your user research shows there's a need for them. The more you add, the harder it is for users to remember them.

Once the user has completed the task, show the status as "Completed" in black text with no background colour. This will draw more attention to tasks that require action.

#### Tasks that are in progress

You may find you need additional statuses if your user research shows that users want to be able to distinguish between the tasks they have not started at all, and those they've started but not completed.

In this instance, instead of "Incomplete", you may want to use "Not yet started" to show which tasks they are yet to start. Use "In progress" for tasks they have started but are yet to complete.

"Not yet started" uses a light blue background, and "In progress" uses a white background.

#### Tasks that cannot yet be started

If the user cannot start the task yet, for example because another task must be completed first, use the "Cannot start yet" status. Use grey text with no background colour, and do not link the "task row".

#### Tasks containing an error

Avoid tasks having an error status by using the error summary and error messages displayed at the point that the error is made, so that the user can fix it straight away.

If it is unavoidable that a task may end up saved but containing an error, use the status text "There is a problem" and a red background.

Do not use the red background colour for any status text except errors.

#### Status text

Although we recommend using consistent wording across task lists, you can change it if research shows that different text is more suitable to your service or users.

If you are creating your own statuses, use adjectives rather than verbs. Use sentence case and keep it short, so that it can be easily read and understood.

#### Additional statuses

If your user research shows that there is a need for additional status tags, you can use other colours to help distinguish between them.

### Group related tasks together

If your transaction involves lots of tasks, make it manageable by grouping them.

For example, you could group all tasks which ask for related information under a heading, such as "Your details".

Where possible, allow users to complete tasks in any order. This will help them plan their time and complete sections as and when they can.

### Marking tasks as completed

Sometimes, it's better to let the user decide when a task is completed.

This can be helpful when a task involves:

- some questions that are optional
- writing a long answer (such as in a textarea )
- looking up information, such as details about previous jobs
- answers that need to be checked carefully with someone else

Do this by asking a radio question at the end of the task. If the task is on:

- a single page, do it as the last question
- on multiple question pages, do it on a check answers page

Ask "Have you completed this section?" with the radio options "Yes, I've completed this section" or "No, I'll come back later".

If the user selects "No, I'll come back to it later", mark the task as "Incomplete" or "In progress".

If the user selects "Yes, I've completed this section", mark the task as "Completed".

Always allow users to go back into a task to change their answer, make sure information they have already entered is pre-populated.

#### Error messages

If the user does not select an option, show an error message to say: "Select whether you've completed this section".

## Research on this pattern

This pattern is based on the pattern in the GOV.UK design system.

Find out about the GOV.UK research on the task list component page , including known issues and gaps.
