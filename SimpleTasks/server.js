const express = require("express");

const app = express();
const PORT = 5000;

// Middleware to parse JSON body
app.use(express.json());

/*
 Basic Success Response Task
GET /success
*/
app.get("/success", (req, res) => {
  res.status(200).send("Operation Successful");
});


/*
 JSON Response Task
GET /profile
*/
app.get("/profile", (req, res) => {
  res.status(200).json({
    name: "John Doe",
    role: "Backend Developer",
    experience: "3 Years"
  });
});


/*
 Create Route with 201 Status
POST /create-user
*/
app.post("/create-user", (req, res) => {
  const userData = req.body; 
  res.status(201).send("User Created Successfully");
});


/*
 Error Handling Task
GET /error
*/
app.get("/error", (req, res) => {
  res.status(500).json({
    error: "Internal Server Error"
  });
});


/*
 Custom Header Task
GET /headers
*/
app.get("/headers", (req, res) => {
  res.set("App-Name", "MyExpressApp");
  res.status(200).send("Header Sent Successfully");
});


/*
Conditional Status Code Task
GET /check?role=admin
*/
app.get("/check", (req, res) => {
  const role = req.query.role;

  if (role === "admin") {
    res.status(200).send("Access Granted");
  } else {
    res.status(403).send("Access Denied");
  }
});


// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
