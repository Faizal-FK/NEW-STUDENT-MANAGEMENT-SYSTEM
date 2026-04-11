document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("studentForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    try {
      const response = await fetch("https://new-student-management-system.onrender.com/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name,
          email: email
        })
      });

      if (!response.ok) {
        throw new Error("Server error: " + response.status);
      }

      const text = await response.text();
      const data = text ? JSON.parse(text) : {};

      console.log("Success:", data);

      form.reset();
      alert("Student added successfully ✅");

    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong ❌");
    }
  });

});