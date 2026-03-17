const apiUrl = "http://localhost:5000/api/courses";

async function fetchCourses() {
  const res = await fetch(apiUrl);
  const data = await res.json();
  const container = document.getElementById("courses");
  container.innerHTML = "";
  data.data.courses.forEach((course) => {
    const div = document.createElement("div");
    div.className = "course";
    div.innerHTML = `
      <div class="course-info">
        <strong>${course.title}</strong>
        <p>${course.description}</p>
      </div>
      <div class="course-buttons">
        <button class="update" onclick="updateCoursePrompt('${course._id}')">Update</button>
        <button class="delete" onclick="deleteCourse('${course._id}')">Delete</button>
      </div>
    `;
    container.appendChild(div);
  });
}

async function addCourse() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  if (!title || !description) {
    alert("Please enter title and description");
    return;
  }
  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  fetchCourses();
}

async function deleteCourse(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchCourses();
}

async function updateCoursePrompt(id) {
  const title = prompt("New title:");
  const description = prompt("New description:");
  if (title && description) {
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    fetchCourses();
  }
}

document.getElementById("addBtn").addEventListener("click", addCourse);
fetchCourses();
