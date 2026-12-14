# Day 5 – Task Manager

Add tasks, mark them complete, or delete them. The totals update as the list changes.

Run `npm install` and then `npm run dev`.

## Component structure

- App owns the tasks and passes task handlers as props.
  - Header displays the title.
  - TaskInput owns the draft text and calls App on submit.
  - TaskList renders a TaskItem for each task.
    - TaskItem displays the checkbox, task text, and delete button.
  - Stats calculates the total and completed counts from the tasks.
