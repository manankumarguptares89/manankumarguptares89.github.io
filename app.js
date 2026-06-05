document.addEventListener("DOMContentLoaded", () => {
    // Set current year in footer
    document.getElementById("year").textContent = new Date().getFullYear();

    // Tab Navigation Logic
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            // Add active class to clicked tab and corresponding content
            btn.classList.add("active");
            const targetId = btn.getAttribute("data-target");
            document.getElementById(targetId).classList.add("active");
        });
    });

    // Load CV Data
    fetchCVData();

    // Fetch Substack Feed
    fetchSubstack();

    // Initialize Scientific Particle Swarm
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
          "particles": {
            "number": { "value": 50, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#60a5fa" }, // Matte blue
            "shape": { "type": "circle" },
            "opacity": { "value": 0.4, "random": false },
            "size": { "value": 2, "random": true },
            "line_linked": {
              "enable": true,
              "distance": 150,
              "color": "#60a5fa",
              "opacity": 0.2,
              "width": 1
            },
            "move": {
              "enable": true,
              "speed": 1, // Slow, peaceful drift
              "direction": "none",
              "random": true,
              "straight": false,
              "out_mode": "out",
              "bounce": false
            }
          },
          "interactivity": {
            "detect_on": "canvas",
            "events": {
              "onhover": { "enable": true, "mode": "grab" }, // Network grab effect on hover
              "onclick": { "enable": false },
              "resize": true
            },
            "modes": {
              "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } }
            }
          },
          "retina_detect": true
        });
    }

    // ORCID Fetch Logic
    document.getElementById("fetch-orcid-btn").addEventListener("click", () => {
        const orcidId = document.getElementById("orcid-id").value.trim();
        if (orcidId) {
            fetchOrcidData(orcidId);
        } else {
            alert("Please enter a valid ORCID iD.");
        }
    });
});

async function fetchCVData() {
    try {
        const response = await fetch("cv.json");
        if (!response.ok) throw new Error("Failed to load CV data");
        const cvData = await response.json();
        
        // Populate Bio text
        const bioText = cvData.aboutMe || (cvData.basics && cvData.basics.summary);
        if (bioText) {
            document.getElementById("bio-summary").textContent = bioText;
        }

        renderInteractiveCV(cvData);
        renderA4CV(cvData);
    } catch (error) {
        console.error("Error loading CV:", error);
        document.getElementById("interactive-cv-content").innerHTML = `<p class="text-muted">Unable to load CV data.</p>`;
        document.getElementById("a4-cv-content").innerHTML = `<p class="text-muted">Unable to load CV data.</p>`;
    }
}

function renderInteractiveCV(data) {
    const cvContainer = document.getElementById("interactive-cv-content");
    cvContainer.innerHTML = ""; 

    const createSection = (title, contentHTML) => {
        return `
            <div class="cv-section">
                <h4>${title}</h4>
                ${contentHTML}
            </div>
        `;
    };

    if (data.academicCareer && data.academicCareer.length > 0) {
        let acHTML = data.academicCareer.map(ac => `
            <div class="cv-item">
                <strong>${ac.degree}</strong><br>
                <span class="text-muted">${ac.institution} | ${ac.year}</span>
                <p>${ac.details || ''}</p>
            </div>
        `).join('');
        cvContainer.innerHTML += createSection("Academic Career", acHTML);
    } 

    if (data.experience && data.experience.length > 0) {
        let expHTML = data.experience.map(exp => `
            <div class="cv-item">
                <strong>${exp.position}</strong> at ${exp.company}<br>
                <span class="text-muted">${exp.startDate} - ${exp.endDate || 'Present'}</span>
                <p>${exp.summary || ''}</p>
            </div>
        `).join('');
        cvContainer.innerHTML += createSection("Experience", expHTML);
    }

    if (data.subjectsTaught && data.subjectsTaught.length > 0) {
        let subHTML = `<div class="cv-item">` + data.subjectsTaught.map(sub => `<span class="badge">${sub}</span>`).join('') + `</div>`;
        cvContainer.innerHTML += createSection("Subjects Taught", subHTML);
    }

    if (data.skills && data.skills.length > 0) {
        let skillsHTML = `<div class="cv-item">` + data.skills.map(skill => `<span class="badge">${skill}</span>`).join('') + `</div>`;
        cvContainer.innerHTML += createSection("Skills", skillsHTML);
    }

    if (data.technologiesKnown && data.technologiesKnown.length > 0) {
        let techHTML = `<div class="cv-item">` + data.technologiesKnown.map(tech => `<span class="badge">${tech}</span>`).join('') + `</div>`;
        cvContainer.innerHTML += createSection("Technologies Known", techHTML);
    }

    if (data.languagesKnown && data.languagesKnown.length > 0) {
        let langHTML = `<div class="cv-item">` + data.languagesKnown.map(lang => `<span class="badge">${lang}</span>`).join('') + `</div>`;
        cvContainer.innerHTML += createSection("Languages", langHTML);
    }

    if (data.publications && data.publications.length > 0) {
        document.getElementById("orcid-publications").innerHTML = data.publications.map(pub => `
            <div class="publication-card">
                <p>${pub}</p>
            </div>
        `).join('');
    }
}

function renderA4CV(data) {
    const cvContainer = document.getElementById("a4-cv-content");
    cvContainer.innerHTML = ""; 

    // 1. Header
    const name = data.basics?.name || "";
    const label = data.basics?.label || "";
    const email = data.basics?.email || "";
    const phone = data.basics?.phone || "";
    const image = data.basics?.image || "assets/profile.jpg";

    const headerHTML = `
        <div class="cv-header">
            <img src="${image}" alt="Profile Picture" class="cv-header-pic" onerror="this.src='https://via.placeholder.com/150'">
            <div class="cv-header-info">
                <h1>${name}</h1>
                <h3>${label}</h3>
                <div class="cv-contact">
                    ${email ? `<span><i class="fa-solid fa-envelope"></i> ${email}</span>` : ''}
                    ${phone ? `<span><i class="fa-solid fa-phone"></i> ${phone}</span>` : ''}
                </div>
            </div>
        </div>
    `;

    // 2. Narrow Column (30%)
    let narrowHTML = `<div class="cv-narrow">`;
    
    const renderSimpleList = (title, items) => {
        if (!items || items.length === 0) return "";
        return `<h4 class="cv-section-title">${title}</h4>
                <ul class="cv-skills-list">
                    ${items.map(item => `<li>${item}</li>`).join('')}
                </ul>`;
    };

    narrowHTML += renderSimpleList("Achievements", data.achievements);
    narrowHTML += renderSimpleList("Awards", data.awards);
    narrowHTML += renderSimpleList("Skills", data.skills);
    narrowHTML += renderSimpleList("Technologies Known", data.technologiesKnown);
    narrowHTML += renderSimpleList("Languages Known", data.languagesKnown);
    narrowHTML += renderSimpleList("Hobbies", data.hobbies);
    narrowHTML += renderSimpleList("Research Interests", data.researchInterests);

    if (data.projects && data.projects.length > 0) {
        narrowHTML += `<h4 class="cv-section-title">Projects</h4>`;
        data.projects.forEach(p => {
            narrowHTML += `
                <div style="margin-bottom: 0.8rem;">
                    <div class="cv-item-title">${p.title}</div>
                    <div class="cv-item-desc" style="font-size: 0.85rem; margin-bottom: 0;">${p.description}</div>
                </div>
            `;
        });
    }
    narrowHTML += `</div>`;

    // 3. Broad Column (70%)
    let broadHTML = `<div class="cv-broad">`;

    if (data.experience && data.experience.length > 0) {
        broadHTML += `<h4 class="cv-section-title">Experience</h4>`;
        data.experience.forEach(exp => {
            broadHTML += `
                <div class="cv-item-title">${exp.position} at ${exp.company}</div>
                <div class="cv-item-meta">${exp.startDate} - ${exp.endDate || 'Present'}</div>
                <div class="cv-item-desc">${exp.summary || ''}</div>
            `;
        });
    }

    if (data.academicCareer && data.academicCareer.length > 0) {
        broadHTML += `<h4 class="cv-section-title">Education</h4>`;
        data.academicCareer.forEach(ac => {
            broadHTML += `
                <div class="cv-item-title">${ac.degree}</div>
                <div class="cv-item-meta">${ac.institution} | ${ac.year}</div>
                <div class="cv-item-desc">${ac.details || ''}</div>
            `;
        });
    }

    const renderBroadList = (title, items) => {
        if (!items || items.length === 0) return "";
        return `
            <h4 class="cv-section-title">${title}</h4>
            <ul class="cv-list">
                ${items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;
    };

    broadHTML += renderBroadList("Subjects Taught", data.subjectsTaught);
    broadHTML += renderBroadList("Workshops Organized", data.workshopsOrganized);
    broadHTML += renderBroadList("Publications", data.publications);
    broadHTML += renderBroadList("Conferences Attended", data.conferencesAttended);

    broadHTML += `</div>`;

    // 4. Combine
    cvContainer.innerHTML = headerHTML + `<div class="cv-columns">` + narrowHTML + broadHTML + `</div>`;
}

async function fetchOrcidData(orcidId) {
    const pubContainer = document.getElementById("orcid-publications");
    pubContainer.innerHTML = `<div class="loader"></div><p class="text-center text-muted">Fetching from ORCID...</p>`;
    
    try {
        const response = await fetch(`https://pub.orcid.org/v3.0/${orcidId}/works`, {
            headers: {
                "Accept": "application/json"
            }
        });
        
        if (!response.ok) throw new Error("Failed to fetch from ORCID. Check the iD.");
        
        const data = await response.json();
        const works = data.group;
        
        if (!works || works.length === 0) {
            pubContainer.innerHTML = `<p class="text-muted">No publications found for this ORCID.</p>`;
            return;
        }

        let html = "";
        works.forEach(group => {
            const workSummary = group["work-summary"][0];
            const title = workSummary.title.title.value;
            const year = workSummary["publication-date"] ? workSummary["publication-date"].year.value : "Unknown Year";
            const type = workSummary.type.replace("-", " ").toUpperCase();
            
            html += `
                <div class="publication-card">
                    <strong>${title}</strong> (${year})<br>
                    <span class="text-muted text-sm">Type: ${type}</span>
                </div>
            `;
        });
        
        pubContainer.innerHTML = html;
        
    } catch (error) {
        console.error(error);
        pubContainer.innerHTML = `<p class="text-muted" style="color: #ef4444;">Error fetching ORCID data: ${error.message}</p>`;
    }
}

// Substack Fetch Logic using rss2json proxy
async function fetchSubstack() {
    const feedContainer = document.getElementById("substack-feed");
    // Substack URL provided by the user. If this doesn't work out of the box, it may need to be the specific newsletter URL (e.g., manan89.substack.com/feed)
    const substackUrl = "https://substack.com/@manan89/feed"; 
    const rss2jsonProxy = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(substackUrl)}`;

    try {
        const response = await fetch(rss2jsonProxy);
        if (!response.ok) throw new Error("Network response was not ok");
        
        const data = await response.json();
        
        if (data.status !== "ok" || !data.items || data.items.length === 0) {
            feedContainer.innerHTML = `<p class="text-muted text-center">No recent posts found or invalid Substack handle.</p>`;
            return;
        }

        let html = "";
        data.items.forEach(item => {
            // Strip HTML from description for a short snippet
            const snippet = item.description.replace(/<[^>]*>?/gm, '').substring(0, 100) + '...';
            const pubDate = new Date(item.pubDate).toLocaleDateString();

            html += `
                <div class="substack-card">
                    <a href="${item.link}" target="_blank">${item.title}</a>
                    <p class="text-muted text-sm" style="margin-bottom: 0.5rem;">${pubDate}</p>
                    <p>${snippet}</p>
                </div>
            `;
        });
        
        feedContainer.innerHTML = html;
        
    } catch (error) {
        console.error("Error fetching Substack:", error);
        feedContainer.innerHTML = `<p class="text-muted text-center">Failed to load Substack feed. Please check the URL in app.js.</p>`;
    }
}
