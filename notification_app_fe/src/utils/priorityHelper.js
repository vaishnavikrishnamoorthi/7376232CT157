const getPriorityWeight = (type) => {

  if (type === "Placement") {
    return 3;
  }

  if (type === "Result") {
    return 2;
  }

  return 1;
};

const sortNotifications = (notifications = []) => {

  const sortedData = notifications.sort((a, b) => {

    const weightA = getPriorityWeight(a.Type);
    const weightB = getPriorityWeight(b.Type);

    if (weightB !== weightA) {
      return weightB - weightA;
    }

    return new Date(b.Timestamp) - new Date(a.Timestamp);

  });

  return sortedData.slice(0, 10);
};

export default sortNotifications;