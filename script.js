const container = document.getElementById("scheduleContainer");
const daySelect = document.getElementById("daySelect");

async function loadScheduleData() {
    try {
        const response = await fetch("school.json");
        if (!response.ok) throw new Error("Failed to load JSON");
        const data = await response.json();
        return data;
    } catch (err) {
        console.error(err);
        container.innerHTML = "<p class='text-danger'>Error loading schedule.</p>";
        return null;
    }
}

async function displayDay(dayLetter) {
    const scheduleData = await loadScheduleData();
    if (!scheduleData) return;

    container.innerHTML = "";

    const todayClasses = scheduleData[dayLetter];
    if (!todayClasses || todayClasses.length === 0) {
        container.innerHTML = "<p>No schedule found for this day.</p>";
        return;
    }

    todayClasses.forEach(classObj => {
        const div = document.createElement("div");
        div.className = "card mb-3 p-3";
        div.innerHTML = `
            <h5>${classObj.className}</h5>
            <p>Period: ${classObj.period}</p>
            <p>Teacher: ${classObj.teacher}</p>
            <p>Room: ${classObj.roomNumber}</p>
        `;
        container.appendChild(div);
    });
}


daySelect.addEventListener("change", () => displayDay(daySelect.value));


displayDay(daySelect.value);
