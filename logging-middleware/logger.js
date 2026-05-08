const Log = async (stack, level, packageName, message) => {
  try {
    const response = await fetch(
      "http://4.224.186.213/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2YWlzaG5hdmkuY3QyM0BiaXRzYXRoeS5hYy5pbiIsImV4cCI6MTc3ODIzNTA1NiwiaWF0IjoxNzc4MjM0MTU2LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTgzOTk0YTMtYzgwZS00M2MzLTljZGYtMTFiYjFkYjA3Zjg3IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidmFpc2huYXZpIiwic3ViIjoiZThkY2IzMjAtNmY0Yi00Yzk1LThhNmMtOTE1MzUwZGE3ZmY4In0sImVtYWlsIjoidmFpc2huYXZpLmN0MjNAYml0c2F0aHkuYWMuaW4iLCJuYW1lIjoidmFpc2huYXZpIiwicm9sbE5vIjoiNzM3NjIzMmN0MTU3IiwiYWNjZXNzQ29kZSI6InVLYUpmbSIsImNsaWVudElEIjoiZThkY2IzMjAtNmY0Yi00Yzk1LThhNmMtOTE1MzUwZGE3ZmY4IiwiY2xpZW50U2VjcmV0IjoiYXpGbXRkRUVmYXR2bm54RCJ9.RHvBN5y8OYz5TaswEP-3TEJegoNzRzkBKXJS4TBrs40"
        },
        body: JSON.stringify({
          stack: stack,
          level: level,
          package: packageName,
          message: message
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      console.log("Log Success:", data);
    } else {
      console.log("Log Failed:", data);
    }

  } catch (error) {
    console.log("Logging Error:", error);
  }
};

export default Log;