import { useEffect, useState } from "react";

import "./App.css";

import fetchNotifications from "./services/notificationService";

import sortNotifications from "./utils/priorityHelper";

import Log from "../../logging-middleware/logger";

function App() {

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {

    getNotificationData();

  }, []);

  const getNotificationData = async () => {

    Log(
      "frontend",
      "info",
      "api",
      "Fetching notifications from API"
    );

    const data = await fetchNotifications();

    Log(
      "frontend",
      "info",
      "component",
      "Notifications fetched successfully"
    );

    const sortedData = sortNotifications(data);

    Log(
      "frontend",
      "info",
      "utils",
      "Top 10 priority notifications calculated"
    );

    setNotifications(sortedData);
  };

  return (
    <div className="container">

      <h1>Top 10 Priority Notifications</h1>

      {
        notifications.map((item) => (

          <div className="card" key={item.ID}>

            <h3>{item.Type}</h3>

            <p>{item.Message}</p>

            <span>{item.Timestamp}</span>

          </div>
        ))
      }

    </div>
  );
}

export default App;