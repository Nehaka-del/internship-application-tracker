const STORAGE_KEY = "internship-tracker-v1";

let applications = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

const form = document.getElementById("applicationForm");
const list = document.getElementById("applicationList");

const statuses = ["Applied", "Interview", "Offer", "Rejected"];

function saveApplications() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(applications)
    );
}

function updateStats() {
    document.getElementById("total").textContent =
        applications.length;

    ["Applied", "Interview", "Offer"].forEach(status => {
        document.getElementById(status.toLowerCase()).textContent =
            applications.filter(app => app.status === status).length;
    });
}

function renderApplications() {
    list.replaceChildren();

    if (applications.length === 0) {
        const row = list.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 4;
        cell.className = "empty";
        cell.textContent = "No applications yet. Add your first one!";
    }

    applications.forEach((app, index) => {
        const row = list.insertRow();

        row.insertCell().textContent = app.company;
        row.insertCell().textContent = app.role;

        const select = document.createElement("select");
        select.setAttribute("aria-label", "Application status");

        statuses.forEach(status => {
            const option = document.createElement("option");
            option.value = status;
            option.textContent = status;
            option.selected = app.status === status;
            select.appendChild(option);
        });

        select.addEventListener("change", () => {
            applications[index].status = select.value;
            saveApplications();
            updateStats();
        });

        row.insertCell().appendChild(select);

        const button = document.createElement("button");
        button.textContent = "Remove";
        button.className = "delete-btn";

        button.addEventListener("click", () => {
            if (confirm("Remove this application?")) {
                applications.splice(index, 1);
                saveApplications();
                renderApplications();
            }
        });

        row.insertCell().appendChild(button);
    });

    updateStats();
}

form.addEventListener("submit", event => {
    event.preventDefault();

    const company =
        document.getElementById("company").value.trim();

    const role =
        document.getElementById("role").value.trim();

    const status =
        document.getElementById("status").value;

    if (!company || !role) return;

    applications.push({ company, role, status });

    saveApplications();
    renderApplications();
    form.reset();
});

renderApplications();
