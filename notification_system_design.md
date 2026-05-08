# Stage 1

In this stage, I implemented a simple priority inbox system for campus notifications.

The notifications are fetched from the given API using fetch API with authorization token.

Based on the notification type, priority is assigned as:

- Placement → highest priority
- Result → medium priority
- Event → low priority

After assigning priority, the notifications are sorted using:
1. notification priority
2. latest timestamp

Finally, only the top 10 notifications are displayed.

I also used the reusable logging middleware throughout the application to log:
- API calls
- successful notification fetch
- priority calculation process

For maintaining the top 10 notifications efficiently when new notifications arrive continuously, a priority-based approach can be used where lower priority notifications can be replaced by higher priority incoming notifications instead of sorting the full list every time.

The application was implemented using:
- React JS
- JavaScript
- Vanilla CSS

The output screenshots and logs are added in the screenshots folder.