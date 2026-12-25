const STORAGE_KEY = "internship-tracker-v1";

let applications;

try {
    applications = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(applications)) {
        applications = [];
    }
} catch {
    applications = [];
}

const form = document.getElementById("applicationForm");
const list = document.getElementById("applicationList");
const search = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");

const statuses = ["Applied", "Interview", "Offer", "Rejected"];

function saveApplications() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(applications)
    );
}

function todayDate() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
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

    const query = search.value.toLowerCase().trim();
    const filter = statusFilter.value;

    let visibleCount = 0;

    applications.forEach((app, index) => {
        const matchesSearch =
            `${app.company} ${app.role}`
            .toLowerCase()
            .includes(query);

        const matchesStatus =
            filter === "All" || app.status === filter;

        if (!matchesSearch || !matchesStatus) return;

        visibleCount++;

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
            renderApplications();
        });

        row.insertCell().appendChild(select);

        const deadlineCell = row.insertCell();

        if (!app.deadline) {
            deadlineCell.textContent = "Not set";
        } else {
            deadlineCell.textContent = app.deadline;

            if (app.deadline < todayDate()) {
                deadlineCell.className = "deadline-past";
            } else if (app.deadline === todayDate()) {
                deadlineCell.className = "deadline-today";
            } else {
                deadlineCell.className = "deadline-upcoming";
            }
        }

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

    if (visibleCount === 0) {
        const row = list.insertRow();
        const cell = row.insertCell();

        cell.colSpan = 5;
        cell.className = "empty";
        cell.textContent = "No matching applications found.";
    }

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

    const deadline =
        document.getElementById("deadline").value;

    if (!company || !role) return;

    applications.push({
        company,
        role,
        status,
        deadline
    });

    saveApplications();
    form.reset();
    renderApplications();
});

search.addEventListener("input", renderApplications);

statusFilter.addEventListener(
    "change",
    renderApplications
);

renderApplications();

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
    document.body.classList.toggle(
        "dark",
        theme === "dark"
    );

    themeToggle.textContent =
        theme === "dark" ? "Light Mode" : "Dark Mode";

    localStorage.setItem("tracker-theme", theme);
}

applyTheme(
    localStorage.getItem("tracker-theme") || "light"
);

themeToggle.addEventListener("click", () => {
    const isDark =
        document.body.classList.contains("dark");

    applyTheme(isDark ? "light" : "dark");
});


function escapeCSV(value) {
    let text = String(value ?? "");

    if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) {
        text = "'" + text;
    }

    return '"' + text.replace(/"/g, '""') + '"';
}


document.getElementById("exportCSV")
    .addEventListener("click", () => {

        if (applications.length === 0) {
            alert("No applications available to export.");
            return;
        }

        const rows = [
            ["Company", "Position", "Status", "Deadline"],
            ...applications.map(app => [
                app.company,
                app.role,
                app.status,
                app.deadline || ""
            ])
        ];

        const csv = rows
            .map(row => row.map(escapeCSV).join(","))
            .join("\r\n");

        const blob = new Blob(
            ["\uFEFF", csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "internship-applications.csv";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
