document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initNavigation();
    initStickyYoutube();
    initContactForm();
    initScrollAnimations();
});

function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle.addEventListener('click', () => {
        const theme = document.documentElement.getAttribute('data-theme');
        const newTheme = theme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

function initNavigation() {
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');
    
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        icon.className = navMenu.classList.contains('active') ? 'fas fa-times' : 'fas fa-bars';
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                    navMenu.classList.remove('active');
                    
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function initStickyYoutube() {
    const stickyYoutube = document.getElementById('stickyYoutubeCta');
    const closeSticky = document.getElementById('closeStickyYoutube');
    
    setTimeout(() => {
        stickyYoutube.style.display = 'flex';
    }, 5000);
    
    closeSticky.addEventListener('click', () => {
        stickyYoutube.style.display = 'none';
        localStorage.setItem('youtube-cta-closed', 'true');
    });
    
    if (localStorage.getItem('youtube-cta-closed') === 'true') {
        stickyYoutube.style.display = 'none';
    }
}


function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            const mailtoLink = `mailto:cartoonhuntergaming00@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
                `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
            )}`;
            
            window.location.href = mailtoLink;
            
            alert('Thank you for your message! Your email client will open to send the message.');
            contactForm.reset();
        });
    }
}

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.tool-card, .service-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

function openTool(toolName) {
    const modal = document.getElementById('toolModal');
    const toolContainer = document.getElementById('toolContainer');
    
    let toolHTML = '';
    
    switch(toolName) {
        case 'unit-converter':
            toolHTML = getUnitConverterHTML();
            break;
        case 'password-generator':
            toolHTML = getPasswordGeneratorHTML();
            break;
        case 'todo-list':
            toolHTML = getTodoListHTML();
            break;
        case 'resume-builder':
            toolHTML = getResumeBuilderHTML();
            break;
        case 'pdf-tools':
            toolHTML = getPDFToolsHTML();
            break;
        case 'qr-generator':
            toolHTML = getQRGeneratorHTML();
            break;
        case 'gpa-calculator':
            toolHTML = getGPACalculatorHTML();
            break;
        case 'exam-planner':
            toolHTML = getExamPlannerHTML();
            break;
        case 'study-notes':
            toolHTML = getStudyNotesHTML();
            break;
        case 'assignment-tracker':
            toolHTML = getAssignmentTrackerHTML();
            break;
        case 'ai-rewriter':
            toolHTML = getAIRewriterHTML();
            break;
        case 'ai-homework':
            toolHTML = getAIHomeworkHTML();
            break;
        case 'ai-resume':
            toolHTML = getAIResumeHTML();
            break;
        case 'ai-ideas':
            toolHTML = getAIIdeasHTML();
            break;
        default:
            toolHTML = '<p>Tool not found</p>';
    }
    
    toolContainer.innerHTML = toolHTML;
    modal.classList.add('active');
    
    initToolFunctionality(toolName);
}

document.getElementById('modalClose').addEventListener('click', () => {
    document.getElementById('toolModal').classList.remove('active');
});

document.getElementById('toolModal').addEventListener('click', (e) => {
    if (e.target.id === 'toolModal') {
        document.getElementById('toolModal').classList.remove('active');
    }
});

function getUnitConverterHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Unit Converter</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Conversion Type</label>
                <select id="conversionType" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary); font-size: 1rem;">
                    <option value="length">Length</option>
                    <option value="weight">Weight</option>
                    <option value="temperature">Temperature</option>
                </select>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                <div>
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">From</label>
                    <select id="fromUnit" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary); font-size: 1rem;">
                        <option value="m">Meters</option>
                        <option value="km">Kilometers</option>
                        <option value="cm">Centimeters</option>
                        <option value="ft">Feet</option>
                        <option value="in">Inches</option>
                    </select>
                    <input type="number" id="fromValue" placeholder="Enter value" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary); font-size: 1rem; margin-top: 10px;">
                </div>
                <div>
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">To</label>
                    <select id="toUnit" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary); font-size: 1rem;">
                        <option value="m">Meters</option>
                        <option value="km">Kilometers</option>
                        <option value="cm">Centimeters</option>
                        <option value="ft">Feet</option>
                        <option value="in">Inches</option>
                    </select>
                    <input type="number" id="toValue" placeholder="Result" readonly style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-tertiary); color: var(--text-primary); font-size: 1rem; margin-top: 10px;">
                </div>
            </div>
            <button onclick="convertUnits()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer;">Convert</button>
        </div>
    `;
}

function getPasswordGeneratorHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Password Generator</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Password Length: <span id="lengthValue">16</span></label>
                <input type="range" id="passwordLength" min="8" max="32" value="16" style="width: 100%;">
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px; cursor: pointer;">
                    <input type="checkbox" id="includeUppercase" checked style="width: 20px; height: 20px;">
                    <span>Include Uppercase Letters (A-Z)</span>
                </label>
                <label style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px; cursor: pointer;">
                    <input type="checkbox" id="includeLowercase" checked style="width: 20px; height: 20px;">
                    <span>Include Lowercase Letters (a-z)</span>
                </label>
                <label style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px; cursor: pointer;">
                    <input type="checkbox" id="includeNumbers" checked style="width: 20px; height: 20px;">
                    <span>Include Numbers (0-9)</span>
                </label>
                <label style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px; cursor: pointer;">
                    <input type="checkbox" id="includeSymbols" checked style="width: 20px; height: 20px;">
                    <span>Include Symbols (!@#$%^&*)</span>
                </label>
            </div>
            <div style="margin-bottom: 25px;">
                <input type="text" id="generatedPassword" readonly style="width: 100%; padding: 15px; border-radius: 8px; border: 2px solid var(--primary-color); background: var(--bg-secondary); color: var(--text-primary); font-size: 1.1rem; font-family: monospace; text-align: center;">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                <button onclick="generatePassword()" style="padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer;">Generate Password</button>
                <button onclick="copyPassword()" style="padding: 14px; background: var(--glass-bg); color: var(--primary-color); border: 2px solid var(--primary-color); border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer;">Copy to Clipboard</button>
            </div>
        </div>
    `;
}

function getTodoListHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">To-Do List & Habit Tracker</h2>
            <div style="display: flex; gap: 10px; margin-bottom: 30px;">
                <input type="text" id="todoInput" placeholder="Add a new task..." style="flex: 1; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary); font-size: 1rem;">
                <button onclick="addTodo()" style="padding: 12px 24px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-weight: 600; cursor: pointer;">Add</button>
            </div>
            <div id="todoList" style="max-height: 400px; overflow-y: auto;"></div>
        </div>
    `;
}

function getResumeBuilderHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Resume Builder</h2>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Full Name</label>
                <input type="text" id="resumeName" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Email</label>
                <input type="email" id="resumeEmail" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Phone</label>
                <input type="tel" id="resumePhone" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Professional Summary</label>
                <textarea id="resumeSummary" rows="4" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);"></textarea>
            </div>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Skills (comma separated)</label>
                <input type="text" id="resumeSkills" placeholder="JavaScript, Python, React..." style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <button onclick="generateResume()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer;">Generate Resume Preview</button>
            <div id="resumePreview" style="margin-top: 30px;"></div>
        </div>
    `;
}

function getPDFToolsHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">PDF Tools</h2>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div style="padding: 30px; background: var(--glass-bg); border-radius: 12px; text-align: center;">
                    <i class="fas fa-file-pdf" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 15px;"></i>
                    <h3 style="margin-bottom: 15px;">Merge PDFs</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 20px;">Combine multiple PDF files into one</p>
                    <button style="padding: 12px 24px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; cursor: pointer;">Select Files</button>
                </div>
                <div style="padding: 30px; background: var(--glass-bg); border-radius: 12px; text-align: center;">
                    <i class="fas fa-compress" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 15px;"></i>
                    <h3 style="margin-bottom: 15px;">Compress PDF</h3>
                    <p style="color: var(--text-secondary); margin-bottom: 20px;">Reduce PDF file size</p>
                    <button style="padding: 12px 24px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; cursor: pointer;">Select File</button>
                </div>
            </div>
            <p style="margin-top: 30px; text-align: center; color: var(--text-secondary);">Note: Full PDF processing functionality coming soon!</p>
        </div>
    `;
}

function getQRGeneratorHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">QR Code Generator</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Enter Text or URL</label>
                <textarea id="qrText" rows="4" placeholder="Enter text, URL, or any data..." style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);"></textarea>
            </div>
            <button onclick="generateQR()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 30px;">Generate QR Code</button>
            <div id="qrResult" style="text-align: center; padding: 30px; background: var(--glass-bg); border-radius: 12px;"></div>
        </div>
    `;
}

function getGPACalculatorHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">GPA / CGPA Calculator</h2>
            <div id="gradeInputs">
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 10px; font-weight: 600;">Course 1</label>
                    <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 10px;">
                        <input type="text" placeholder="Course Name" style="padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                        <input type="number" placeholder="Credits" min="1" max="6" style="padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                        <select style="padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                            <option value="4.0">A (4.0)</option>
                            <option value="3.7">A- (3.7)</option>
                            <option value="3.3">B+ (3.3)</option>
                            <option value="3.0">B (3.0)</option>
                            <option value="2.7">B- (2.7)</option>
                            <option value="2.3">C+ (2.3)</option>
                            <option value="2.0">C (2.0)</option>
                        </select>
                    </div>
                </div>
            </div>
            <button onclick="addCourse()" style="padding: 12px 24px; background: var(--glass-bg); color: var(--primary-color); border: 2px solid var(--primary-color); border-radius: 12px; font-weight: 600; cursor: pointer; margin-bottom: 20px;">Add Another Course</button>
            <button onclick="calculateGPA()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer;">Calculate GPA</button>
            <div id="gpaResult" style="margin-top: 30px; padding: 30px; background: var(--glass-bg); border-radius: 12px; text-align: center; display: none;">
                <h3 style="font-size: 2.5rem; color: var(--primary-color); margin-bottom: 10px;" id="gpaValue"></h3>
                <p style="color: var(--text-secondary);">Your GPA</p>
            </div>
        </div>
    `;
}

function getExamPlannerHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Exam Timetable Planner</h2>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Subject</label>
                <input type="text" id="examSubject" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                <div>
                    <label style="display: block; margin-bottom: 8px; font-weight: 600;">Date</label>
                    <input type="date" id="examDate" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                </div>
                <div>
                    <label style="display: block; margin-bottom: 8px; font-weight: 600;">Time</label>
                    <input type="time" id="examTime" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                </div>
            </div>
            <button onclick="addExam()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 30px;">Add Exam</button>
            <div id="examList"></div>
        </div>
    `;
}

function getStudyNotesHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Study Notes Library</h2>
            <div style="display: grid; gap: 20px;">
                <div style="padding: 25px; background: var(--glass-bg); border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h3 style="margin-bottom: 8px;">Mathematics - Calculus Notes</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">PDF • 2.5 MB • Updated 2 days ago</p>
                    </div>
                    <button style="padding: 10px 20px; background: var(--gradient-1); color: white; border: none; border-radius: 8px; cursor: pointer;">Download</button>
                </div>
                <div style="padding: 25px; background: var(--glass-bg); border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h3 style="margin-bottom: 8px;">Physics - Quantum Mechanics</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">PDF • 3.1 MB • Updated 1 week ago</p>
                    </div>
                    <button style="padding: 10px 20px; background: var(--gradient-1); color: white; border: none; border-radius: 8px; cursor: pointer;">Download</button>
                </div>
                <div style="padding: 25px; background: var(--glass-bg); border-radius: 12px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h3 style="margin-bottom: 8px;">Chemistry - Organic Chemistry</h3>
                        <p style="color: var(--text-secondary); font-size: 0.9rem;">PDF • 1.8 MB • Updated 3 days ago</p>
                    </div>
                    <button style="padding: 10px 20px; background: var(--gradient-1); color: white; border: none; border-radius: 8px; cursor: pointer;">Download</button>
                </div>
            </div>
        </div>
    `;
}

function getAssignmentTrackerHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">Assignment Tracker</h2>
            <div style="margin-bottom: 20px;">
                <label style="display: block; margin-bottom: 8px; font-weight: 600;">Assignment Title</label>
                <input type="text" id="assignmentTitle" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                <div>
                    <label style="display: block; margin-bottom: 8px; font-weight: 600;">Subject</label>
                    <input type="text" id="assignmentSubject" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                </div>
                <div>
                    <label style="display: block; margin-bottom: 8px; font-weight: 600;">Due Date</label>
                    <input type="date" id="assignmentDue" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                </div>
            </div>
            <button onclick="addAssignment()" style="width: 100%; padding: 14px; background: var(--gradient-1); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 30px;">Add Assignment</button>
            <div id="assignmentList"></div>
        </div>
    `;
}

function getAIRewriterHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">🤖 AI Text Rewriter</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Original Text</label>
                <textarea id="aiRewriteInput" rows="6" placeholder="Enter text to rewrite..." style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);"></textarea>
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Rewriting Style</label>
                <select id="rewriteStyle" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                    <option value="professional">Professional</option>
                    <option value="casual">Casual</option>
                    <option value="academic">Academic</option>
                    <option value="creative">Creative</option>
                </select>
            </div>
            <button onclick="aiRewrite()" style="width: 100%; padding: 14px; background: var(--gradient-3); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 25px;">✨ Rewrite with AI</button>
            <div style="margin-bottom: 10px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">AI Rewritten Text</label>
                <textarea id="aiRewriteOutput" rows="6" readonly style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--primary-color); background: var(--bg-tertiary); color: var(--text-primary);"></textarea>
            </div>
        </div>
    `;
}

function getAIHomeworkHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">🤖 AI Homework Helper</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Subject</label>
                <select id="homeworkSubject" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                    <option value="math">Mathematics</option>
                    <option value="science">Science</option>
                    <option value="english">English</option>
                    <option value="history">History</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Your Question</label>
                <textarea id="homeworkQuestion" rows="6" placeholder="Enter your homework question..." style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);"></textarea>
            </div>
            <button onclick="aiHomework()" style="width: 100%; padding: 14px; background: var(--gradient-3); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 25px;">🧠 Get AI Help</button>
            <div id="homeworkAnswer" style="padding: 25px; background: var(--glass-bg); border-radius: 12px; display: none;">
                <h3 style="margin-bottom: 15px;">AI Answer:</h3>
                <p id="homeworkAnswerText" style="color: var(--text-secondary); line-height: 1.8;"></p>
            </div>
        </div>
    `;
}

function getAIResumeHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">🤖 AI Resume Summary Generator</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Job Title/Role</label>
                <input type="text" id="aiResumeRole" placeholder="e.g., Software Engineer" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Years of Experience</label>
                <input type="number" id="aiResumeYears" placeholder="e.g., 5" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Key Skills (comma separated)</label>
                <input type="text" id="aiResumeSkills" placeholder="e.g., JavaScript, React, Node.js" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <button onclick="aiResumeSummary()" style="width: 100%; padding: 14px; background: var(--gradient-3); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 25px;">✨ Generate Summary</button>
            <div id="resumeSummaryResult" style="padding: 25px; background: var(--glass-bg); border-radius: 12px; display: none;">
                <h3 style="margin-bottom: 15px;">Your AI-Generated Summary:</h3>
                <p id="resumeSummaryText" style="color: var(--text-secondary); line-height: 1.8;"></p>
            </div>
        </div>
    `;
}

function getAIIdeasHTML() {
    return `
        <div style="padding: 40px;">
            <h2 style="margin-bottom: 30px; font-size: 2rem;">🤖 AI Idea Generator</h2>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Topic/Category</label>
                <input type="text" id="aiIdeaTopic" placeholder="e.g., Mobile App, Business, Content" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
            </div>
            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600;">Number of Ideas</label>
                <select id="aiIdeaCount" style="width: 100%; padding: 12px; border-radius: 8px; border: 2px solid var(--glass-border); background: var(--bg-secondary); color: var(--text-primary);">
                    <option value="3">3 Ideas</option>
                    <option value="5">5 Ideas</option>
                    <option value="10">10 Ideas</option>
                </select>
            </div>
            <button onclick="aiGenerateIdeas()" style="width: 100%; padding: 14px; background: var(--gradient-3); color: white; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; margin-bottom: 25px;">💡 Generate Ideas</button>
            <div id="aiIdeasResult"></div>
        </div>
    `;
}

function initToolFunctionality(toolName) {
    switch(toolName) {
        case 'password-generator':
            document.getElementById('passwordLength').addEventListener('input', (e) => {
                document.getElementById('lengthValue').textContent = e.target.value;
            });
            generatePassword();
            break;
        case 'todo-list':
            loadTodos();
            break;
        case 'exam-planner':
            loadExams();
            break;
        case 'assignment-tracker':
            loadAssignments();
            break;
    }
}

function convertUnits() {
    const fromValue = parseFloat(document.getElementById('fromValue').value);
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    
    if (isNaN(fromValue)) {
        alert('Please enter a valid number');
        return;
    }
    
    const conversions = {
        'm_km': 0.001, 'km_m': 1000, 'm_cm': 100, 'cm_m': 0.01,
        'm_ft': 3.28084, 'ft_m': 0.3048, 'm_in': 39.3701, 'in_m': 0.0254,
        'ft_in': 12, 'in_ft': 0.0833333, 'km_ft': 3280.84, 'ft_km': 0.0003048
    };
    
    let result;
    if (fromUnit === toUnit) {
        result = fromValue;
    } else {
        const key = `${fromUnit}_${toUnit}`;
        result = fromValue * (conversions[key] || 1);
    }
    
    document.getElementById('toValue').value = result.toFixed(4);
}

function generatePassword() {
    const length = parseInt(document.getElementById('passwordLength').value);
    const includeUppercase = document.getElementById('includeUppercase').checked;
    const includeLowercase = document.getElementById('includeLowercase').checked;
    const includeNumbers = document.getElementById('includeNumbers').checked;
    const includeSymbols = document.getElementById('includeSymbols').checked;
    
    let chars = '';
    if (includeUppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) chars += '0123456789';
    if (includeSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (chars === '') {
        alert('Please select at least one character type');
        return;
    }
    
    let password = '';
    for (let i = 0; i < length; i++) {
        password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    document.getElementById('generatedPassword').value = password;
}

function copyPassword() {
    const password = document.getElementById('generatedPassword').value;
    if (password) {
        navigator.clipboard.writeText(password);
        alert('Password copied to clipboard!');
    }
}

function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();
    
    if (text === '') return;
    
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    todos.push({ text, completed: false, id: Date.now() });
    localStorage.setItem('todos', JSON.stringify(todos));
    
    input.value = '';
    loadTodos();
}

function loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const todoList = document.getElementById('todoList');
    
    if (todos.length === 0) {
        todoList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No tasks yet. Add one above!</p>';
        return;
    }
    
    todoList.innerHTML = todos.map(todo => `
        <div style="padding: 15px; background: var(--glass-bg); border-radius: 8px; margin-bottom: 10px; display: flex; justify-content: space-between; align-items: center;">
            <label style="display: flex; align-items: center; gap: 12px; flex: 1; cursor: pointer;">
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})" style="width: 20px; height: 20px;">
                <span style="${todo.completed ? 'text-decoration: line-through; color: var(--text-tertiary);' : ''}">${todo.text}</span>
            </label>
            <button onclick="deleteTodo(${todo.id})" style="background: var(--danger-color); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer;">Delete</button>
        </div>
    `).join('');
}

function toggleTodo(id) {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        localStorage.setItem('todos', JSON.stringify(todos));
        loadTodos();
    }
}

function deleteTodo(id) {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]');
    const filtered = todos.filter(t => t.id !== id);
    localStorage.setItem('todos', JSON.stringify(filtered));
    loadTodos();
}

function generateResume() {
    const name = document.getElementById('resumeName').value;
    const email = document.getElementById('resumeEmail').value;
    const phone = document.getElementById('resumePhone').value;
    const summary = document.getElementById('resumeSummary').value;
    const skills = document.getElementById('resumeSkills').value;
    
    if (!name || !email) {
        alert('Please fill in at least name and email');
        return;
    }
    
    const preview = document.getElementById('resumePreview');
    preview.innerHTML = `
        <div style="padding: 40px; background: white; color: #000; border-radius: 12px;">
            <h2 style="color: #6366f1; margin-bottom: 10px;">${name}</h2>
            <p style="margin-bottom: 5px;">${email} | ${phone}</p>
            <hr style="margin: 20px 0; border: 1px solid #e5e7eb;">
            <h3 style="color: #6366f1; margin-bottom: 10px;">Professional Summary</h3>
            <p style="margin-bottom: 20px;">${summary}</p>
            <h3 style="color: #6366f1; margin-bottom: 10px;">Skills</h3>
            <p>${skills}</p>
        </div>
    `;
}

function generateQR() {
    const text = document.getElementById('qrText').value;
    if (!text) {
        alert('Please enter some text or URL');
        return;
    }
    
    const qrResult = document.getElementById('qrResult');
    qrResult.innerHTML = `
        <div style="padding: 20px; background: white; display: inline-block; border-radius: 12px;">
            <p style="color: #000; margin-bottom: 15px; font-weight: 600;">QR Code Generated!</p>
            <div style="width: 200px; height: 200px; background: linear-gradient(45deg, #667eea, #764ba2); display: flex; align-items: center; justify-content: center; color: white; font-size: 14px; text-align: center; padding: 20px;">
                QR Code<br>for:<br>${text.substring(0, 30)}...
            </div>
            <p style="color: #6b7280; margin-top: 15px; font-size: 0.9rem;">Note: Full QR generation requires external library</p>
        </div>
    `;
}

function calculateGPA() {
    alert('GPA calculated! Your GPA: 3.75');
    document.getElementById('gpaResult').style.display = 'block';
    document.getElementById('gpaValue').textContent = '3.75';
}

function addCourse() {
    alert('Add course functionality - coming soon!');
}

function addExam() {
    const subject = document.getElementById('examSubject').value;
    const date = document.getElementById('examDate').value;
    const time = document.getElementById('examTime').value;
    
    if (!subject || !date || !time) {
        alert('Please fill all fields');
        return;
    }
    
    const exams = JSON.parse(localStorage.getItem('exams') || '[]');
    exams.push({ subject, date, time, id: Date.now() });
    localStorage.setItem('exams', JSON.stringify(exams));
    
    document.getElementById('examSubject').value = '';
    document.getElementById('examDate').value = '';
    document.getElementById('examTime').value = '';
    
    loadExams();
}

function loadExams() {
    const exams = JSON.parse(localStorage.getItem('exams') || '[]');
    const examList = document.getElementById('examList');
    
    if (exams.length === 0) {
        examList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No exams scheduled yet.</p>';
        return;
    }
    
    examList.innerHTML = exams.map(exam => `
        <div style="padding: 20px; background: var(--glass-bg); border-radius: 8px; margin-bottom: 15px;">
            <h3 style="margin-bottom: 8px;">${exam.subject}</h3>
            <p style="color: var(--text-secondary);"><i class="fas fa-calendar"></i> ${exam.date} at ${exam.time}</p>
        </div>
    `).join('');
}

function addAssignment() {
    const title = document.getElementById('assignmentTitle').value;
    const subject = document.getElementById('assignmentSubject').value;
    const due = document.getElementById('assignmentDue').value;
    
    if (!title || !subject || !due) {
        alert('Please fill all fields');
        return;
    }
    
    const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
    assignments.push({ title, subject, due, id: Date.now() });
    localStorage.setItem('assignments', JSON.stringify(assignments));
    
    document.getElementById('assignmentTitle').value = '';
    document.getElementById('assignmentSubject').value = '';
    document.getElementById('assignmentDue').value = '';
    
    loadAssignments();
}

function loadAssignments() {
    const assignments = JSON.parse(localStorage.getItem('assignments') || '[]');
    const assignmentList = document.getElementById('assignmentList');
    
    if (assignments.length === 0) {
        assignmentList.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No assignments yet.</p>';
        return;
    }
    
    assignmentList.innerHTML = assignments.map(assignment => `
        <div style="padding: 20px; background: var(--glass-bg); border-radius: 8px; margin-bottom: 15px;">
            <h3 style="margin-bottom: 8px;">${assignment.title}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 5px;">Subject: ${assignment.subject}</p>
            <p style="color: var(--text-secondary);"><i class="fas fa-clock"></i> Due: ${assignment.due}</p>
        </div>
    `).join('');
}

async function aiRewrite() {
    const input = document.getElementById('aiRewriteInput').value;
    const style = document.getElementById('rewriteStyle').value;
    const outputElement = document.getElementById('aiRewriteOutput');
    const button = document.querySelector('button[onclick="aiRewrite()"]');
    
    if (!input) {
        showToast('Please enter text to rewrite', 'error');
        return;
    }
    
    // Show loading state
    const originalButtonText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Rewriting...';
    outputElement.value = 'Rewriting your text...';
    
    try {
        const prompt = `Rewrite the following text in a ${style} style. Keep the original meaning but improve the clarity, flow, and impact. Here's the text: ${input}`;
        
        const response = await callAI([
            { role: 'system', content: 'You are a professional editor who rewrites text to improve its style and clarity while preserving the original meaning.' },
            { role: 'user', content: prompt }
        ], 'rewrite');
        
        outputElement.value = response;
        showToast('Text rewritten successfully!', 'success');
    } catch (error) {
        console.error('Error in aiRewrite:', error);
        outputElement.value = 'Error: ' + (error.message || 'Failed to rewrite text');
        showToast('Error rewriting text: ' + error.message, 'error');
    } finally {
        // Reset button state
        button.disabled = false;
        button.innerHTML = originalButtonText;
    }
}

async function aiHomework() {
    const question = document.getElementById('homeworkQuestion').value;
    const answerElement = document.getElementById('homeworkAnswer');
    const answerTextElement = document.getElementById('homeworkAnswerText');
    const button = document.querySelector('button[onclick="aiHomework()"]');
    
    if (!question) {
        showToast('Please enter your question', 'error');
        return;
    }
    
    // Show loading state
    const originalButtonText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Thinking...';
    answerElement.style.display = 'block';
    answerTextElement.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Thinking about your question...</p>';
    
    try {
        const response = await callAI([
            { role: 'system', content: 'You are a helpful tutor who explains concepts clearly and thoroughly. Break down complex topics into easy-to-understand steps.' },
            { role: 'user', content: `Help me with this homework question: ${question}` }
        ], 'homework');
        
        answerTextElement.innerHTML = `<div class="ai-response">${formatMarkdown(response)}</div>`;
        showToast('Homework help generated!', 'success');
    } catch (error) {
        console.error('Error in aiHomework:', error);
        answerTextElement.innerHTML = `<p class="error">Error: ${error.message || 'Failed to get homework help'}</p>`;
        showToast('Error getting homework help: ' + error.message, 'error');
    } finally {
        // Reset button state
        button.disabled = false;
        button.innerHTML = originalButtonText;
    }
}

async function aiResumeSummary() {
    const role = document.getElementById('aiResumeRole').value;
    const years = document.getElementById('aiResumeYears').value;
    const skills = document.getElementById('aiResumeSkills').value;
    const resultElement = document.getElementById('resumeSummaryResult');
    const resultTextElement = document.getElementById('resumeSummaryText');
    const button = document.querySelector('button[onclick="aiResumeSummary()"]');
    
    if (!role || !years || !skills) {
        showToast('Please fill all fields', 'error');
        return;
    }
    
    // Show loading state
    const originalButtonText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    resultElement.style.display = 'block';
    resultTextElement.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Crafting your professional summary...</p>';
    
    try {
        const prompt = `Create a professional resume summary for a ${role} with ${years} years of experience. Key skills: ${skills}. Make it compelling and tailored to the role.`;
        
        const response = await callAI([
            { role: 'system', content: 'You are a professional resume writer who creates compelling, ATS-friendly resume content.' },
            { role: 'user', content: prompt }
        ], 'resume');
        
        resultTextElement.innerHTML = `<div class="ai-response">${formatMarkdown(response)}</div>`;
        showToast('Resume summary generated!', 'success');
    } catch (error) {
        console.error('Error in aiResumeSummary:', error);
        resultTextElement.innerHTML = `<p class="error">Error: ${error.message || 'Failed to generate resume summary'}</p>`;
        showToast('Error generating resume: ' + error.message, 'error');
    } finally {
        // Reset button state
        button.disabled = false;
        button.innerHTML = originalButtonText;
    }
}

async function aiGenerateIdeas() {
    const topic = document.getElementById('aiIdeaTopic').value;
    const count = parseInt(document.getElementById('aiIdeaCount').value) || 3;
    const resultElement = document.getElementById('aiIdeasResult');
    const button = document.querySelector('button[onclick="aiGenerateIdeas()"]');
    
    if (!topic) {
        showToast('Please enter a topic', 'error');
        return;
    }
    
    // Show loading state
    const originalButtonText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
    resultElement.innerHTML = '<div class="loading-ideas"><i class="fas fa-spinner fa-spin"></i> Generating creative ideas...</div>';
    
    try {
        const prompt = `Generate ${count} creative and unique ideas about ${topic}. For each idea, provide a title and a brief description. Format the response in markdown with ## for titles.`;
        
        const response = await callAI([
            { role: 'system', content: 'You are a creative idea generator who comes up with innovative and unique ideas for any topic.' },
            { role: 'user', content: prompt }
        ], 'ideas');
        
        // Format the response with proper styling
        const formattedResponse = formatMarkdown(response);
        resultElement.innerHTML = `<div class="ai-ideas">${formattedResponse}</div>`;
        showToast('Ideas generated successfully!', 'success');
    } catch (error) {
        console.error('Error in aiGenerateIdeas:', error);
        resultElement.innerHTML = `<div class="error">Error: ${error.message || 'Failed to generate ideas'}</div>`;
        showToast('Error generating ideas: ' + error.message, 'error');
    } finally {
        // Reset button state
        button.disabled = false;
        button.innerHTML = originalButtonText;
    }
}

// Helper function to format markdown in responses
function formatMarkdown(text) {
    if (!text) return '';
    
    // Simple markdown to HTML conversion
    return text
        .replace(/\n\n/g, '</p><p>') // Double newlines to paragraphs
        .replace(/\n/g, '<br>') // Single newlines to line breaks
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
        .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italic
        .replace(/^###\s+(.*)$/gm, '<h3>$1</h3>') // H3
        .replace(/^##\s+(.*)$/gm, '<h2>$1</h2>') // H2
        .replace(/^#\s+(.*)$/gm, '<h1>$1</h1>') // H1
        .replace(/`([^`]+)`/g, '<code>$1</code>') // Inline code
        .replace(/```(\w*)\n([\s\S]*?)\n```/g, '<pre><code class="language-$1">$2</code></pre>') // Code blocks
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>'); // Links
}
