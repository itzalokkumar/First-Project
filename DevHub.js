/* =========================================================
   DevHub — shared data layer (frontend-only demo)
   Everything persists in the browser via localStorage so the
   registration / job posting / dashboard flows are functional
   without a real server. Swap these calls for real API calls
   when a backend is ready.
========================================================= */

const DH = (() => {
    const KEYS = {
        users: "devhub_users",
        jobs: "devhub_jobs",
        applications: "devhub_applications",
        session: "devhub_session",
    };

    const CATEGORIES = [
        "App Developer",
        "Software Developer",
        "Website Developer",
        "Frontend Developer",
        "Backend Developer",
        "Full Stack Developer",
        "Ethical Hacker",
    ];

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function write(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function uid(prefix) {
        return prefix + "_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    }

    function initials(name) {
        return name
            .split(" ")
            .filter(Boolean)
            .slice(0, 2)
            .map((w) => w[0].toUpperCase())
            .join("");
    }

    /* ---------- seed demo data on first visit ---------- */
    function seed() {
        if (localStorage.getItem("devhub_seeded")) return;

        const users = [
            {
                id: uid("u"), name: "Priya Sharma", email: "priya.dev@example.com", password: "demo1234",
                role: "developer", categories: ["Frontend Developer", "Full Stack Developer"],
                headline: "Frontend engineer focused on fast, accessible React apps",
                bio: "5 years building product UI for fintech and edtech teams. Comfortable owning a feature from design handoff to production.",
                skills: ["React", "TypeScript", "Tailwind", "Next.js"],
                location: "Lucknow, India", rate: "₹1,200/hr", experience: "5 years",
            },
            {
                id: uid("u"), name: "Rohan Mehta", email: "rohan.backend@example.com", password: "demo1234",
                role: "developer", categories: ["Backend Developer", "Software Developer"],
                headline: "Backend engineer — APIs, databases, and system design",
                bio: "Design and ship reliable backend systems in Node.js and Go. Have taken three services from prototype to production scale.",
                skills: ["Node.js", "PostgreSQL", "Go", "Docker"],
                location: "Pune, India", rate: "₹1,400/hr", experience: "6 years",
            },
            {
                id: uid("u"), name: "Aisha Khan", email: "aisha.full@example.com", password: "demo1234",
                role: "developer", categories: ["Full Stack Developer", "Website Developer"],
                headline: "Full stack developer for small teams and founders",
                bio: "I work end-to-end: product thinking, UI, backend, deployment. Best fit for founders who want one person to own the whole build.",
                skills: ["Vue", "Django", "AWS", "Stripe"],
                location: "Bengaluru, India", rate: "₹1,300/hr", experience: "4 years",
            },
            {
                id: uid("u"), name: "Karan Verma", email: "karan.sec@example.com", password: "demo1234",
                role: "developer", categories: ["Ethical Hacker"],
                headline: "Certified ethical hacker — web & network penetration testing",
                bio: "OSCP-certified. I run authorized security assessments and help teams close vulnerabilities before attackers find them.",
                skills: ["Burp Suite", "Metasploit", "Nmap", "OWASP Top 10"],
                location: "Delhi, India", rate: "₹1,800/hr", experience: "7 years",
            },
            {
                id: uid("u"), name: "Sneha Iyer", email: "sneha.app@example.com", password: "demo1234",
                role: "developer", categories: ["App Developer"],
                headline: "Mobile app developer — iOS, Android, Flutter",
                bio: "Shipped 10+ apps to the App Store and Play Store, from consumer social apps to internal enterprise tools.",
                skills: ["Flutter", "Swift", "Kotlin", "Firebase"],
                location: "Mumbai, India", rate: "₹1,250/hr", experience: "5 years",
            },
            {
                id: uid("u"), name: "TechNova Pvt Ltd", email: "hiring@technova.example", password: "demo1234",
                role: "client", categories: [],
                headline: "Product studio building tools for retail brands",
                bio: "", skills: [], location: "Lucknow, India", rate: "", experience: "",
            },
        ];
        write(KEYS.users, users);

        const clientId = users[5].id;
        const jobs = [
            {
                id: uid("j"), title: "Build a responsive landing page for a D2C brand",
                categories: ["Website Developer", "Frontend Developer"],
                budget: "₹15,000 – ₹25,000", type: "Fixed price",
                description: "Need a fast, clean landing page (5 sections) built from a Figma file. Should be pixel-accurate and mobile-first.",
                clientId, clientName: users[5].name, postedAt: Date.now() - 86400000 * 2, status: "open",
            },
            {
                id: uid("j"), title: "REST API for an inventory management system",
                categories: ["Backend Developer", "Software Developer"],
                budget: "₹40,000 – ₹60,000", type: "Fixed price",
                description: "Looking for a backend developer to design and build a REST API (auth, inventory CRUD, reporting) with PostgreSQL.",
                clientId, clientName: users[5].name, postedAt: Date.now() - 86400000, status: "open",
            },
            {
                id: uid("j"), title: "Security audit for a customer-facing web app",
                categories: ["Ethical Hacker"],
                budget: "₹30,000", type: "Fixed price",
                description: "We need a penetration test on our production web app before a compliance review. Report + remediation notes required.",
                clientId, clientName: users[5].name, postedAt: Date.now() - 86400000 * 5, status: "open",
            },
            {
                id: uid("j"), title: "Full stack developer for an MVP, 3-month contract",
                categories: ["Full Stack Developer"],
                budget: "₹80,000/month", type: "Contract",
                description: "Early-stage startup needs a hands-on full stack developer to build our MVP alongside the founder. React + Node.",
                clientId, clientName: users[5].name, postedAt: Date.now() - 86400000 * 3, status: "open",
            },
        ];
        write(KEYS.jobs, jobs);
        write(KEYS.applications, []);
        localStorage.setItem("devhub_seeded", "1");
    }

    /* ---------- users ---------- */
    function getUsers() { return read(KEYS.users, []); }
    function saveUsers(list) { write(KEYS.users, list); }
    function findUserByEmail(email) {
        return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
    }
    function findUserById(id) {
        return getUsers().find((u) => u.id === id);
    }
    function registerUser(data) {
        const users = getUsers();
        if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
            return { ok: false, error: "An account with this email already exists." };
        }
        const user = {
            id: uid("u"),
            name: data.name,
            email: data.email,
            password: data.password,
            role: data.role,
            categories: data.categories || [],
            headline: data.headline || "",
            bio: "",
            skills: [],
            location: data.location || "",
            rate: "",
            experience: "",
        };
        users.push(user);
        saveUsers(users);
        setSession(user.id);
        return { ok: true, user };
    }
    function loginUser(email, password) {
        const user = findUserByEmail(email);
        if (!user || user.password !== password) {
            return { ok: false, error: "Email or password is incorrect." };
        }
        setSession(user.id);
        return { ok: true, user };
    }

    /* ---------- session ---------- */
    function setSession(userId) { write(KEYS.session, { userId }); }
    function getSession() { return read(KEYS.session, null); }
    function clearSession() { localStorage.removeItem(KEYS.session); }
    function currentUser() {
        const s = getSession();
        if (!s) return null;
        return findUserById(s.userId) || null;
    }

    /* ---------- jobs ---------- */
    function getJobs() { return read(KEYS.jobs, []); }
    function saveJobs(list) { write(KEYS.jobs, list); }
    function postJob(data, client) {
        const jobs = getJobs();
        const job = {
            id: uid("j"),
            title: data.title,
            categories: data.categories,
            budget: data.budget,
            type: data.type,
            description: data.description,
            clientId: client.id,
            clientName: client.name,
            postedAt: Date.now(),
            status: "open",
        };
        jobs.unshift(job);
        saveJobs(jobs);
        return job;
    }

    /* ---------- applications ---------- */
    function getApplications() { return read(KEYS.applications, []); }
    function saveApplications(list) { write(KEYS.applications, list); }
    function applyToJob(jobId, developer, message) {
        const apps = getApplications();
        if (apps.some((a) => a.jobId === jobId && a.developerId === developer.id)) {
            return { ok: false, error: "You've already applied to this project." };
        }
        const app = {
            id: uid("a"), jobId, developerId: developer.id, developerName: developer.name,
            message: message || "", status: "pending", appliedAt: Date.now(),
        };
        apps.push(app);
        saveApplications(apps);
        return { ok: true, app };
    }

    function timeAgo(ts) {
        const diff = Date.now() - ts;
        const days = Math.floor(diff / 86400000);
        if (days <= 0) return "today";
        if (days === 1) return "1 day ago";
        return days + " days ago";
    }

    return {
        CATEGORIES, uid, initials, seed,
        getUsers, saveUsers, findUserByEmail, findUserById, registerUser, loginUser,
        setSession, getSession, clearSession, currentUser,
        getJobs, saveJobs, postJob,
        getApplications, saveApplications, applyToJob,
        timeAgo,
    };
})();

DH.seed();

/* ---------- shared nav rendering ---------- */
function renderNav() {
    const authSlot = document.getElementById("navAuthSlot");
    if (!authSlot) return;
    const user = DH.currentUser();
    if (user) {
        authSlot.innerHTML = `
            <a class="user-pill" href="dashboard.html">
                <span class="avatar">${DH.initials(user.name)}</span>
                ${user.name.split(" ")[0]}
            </a>
            <button class="btn btn-ghost btn-sm" id="navLogout" type="button">Log out</button>
        `;
        const logoutBtn = document.getElementById("navLogout");
        if (logoutBtn) {
            logoutBtn.addEventListener("click", () => {
                DH.clearSession();
                window.location.href = "index.html";
            });
        }
    } else {
        authSlot.innerHTML = `
            <a class="btn btn-ghost btn-sm" href="login.html">Log in</a>
            <a class="btn btn-primary btn-sm" href="register.html">Sign up</a>
        `;
    }

    const toggle = document.getElementById("navToggle");
    const links = document.getElementById("navLinks");
    if (toggle && links) {
        toggle.addEventListener("click", () => links.classList.toggle("open"));
    }
}

document.addEventListener("DOMContentLoaded", renderNav);