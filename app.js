// Smart Question Reader Pro - Main Application Logic

class SmartQuestionReader {
    constructor() {
        this.applicationData = {
            languages: [
                {"code": "en", "name": "English", "flag": "🇺🇸", "rtl": false},
                {"code": "es", "name": "Español", "flag": "🇪🇸", "rtl": false},
                {"code": "fr", "name": "Français", "flag": "🇫🇷", "rtl": false},
                {"code": "de", "name": "Deutsch", "flag": "🇩🇪", "rtl": false},
                {"code": "hi", "name": "हिंदी", "flag": "🇮🇳", "rtl": false},
                {"code": "ta", "name": "தமிழ்", "flag": "🇮🇳", "rtl": false},
                {"code": "ar", "name": "العربية", "flag": "🇸🇦", "rtl": true},
                {"code": "zh", "name": "中文", "flag": "🇨🇳", "rtl": false},
                {"code": "ja", "name": "日本語", "flag": "🇯🇵", "rtl": false}
            ],
            difficulty_levels: [
                {"level": "easy", "label": "Easy", "color": "#4ade80", "description": "Basic concepts and simple questions"},
                {"level": "medium", "label": "Medium", "color": "#fbbf24", "description": "Moderate complexity requiring some analysis"},
                {"level": "hard", "label": "Hard", "color": "#f87171", "description": "Advanced concepts requiring deep understanding"},
                {"level": "expert", "label": "Expert", "color": "#a855f7", "description": "Complex multi-step problems"}
            ],
            subjects: [
                {"id": "math", "name": "Mathematics", "icon": "📊", "categories": ["Algebra", "Geometry", "Calculus", "Statistics"]},
                {"id": "science", "name": "Science", "icon": "🔬", "categories": ["Physics", "Chemistry", "Biology", "Earth Science"]},
                {"id": "language", "name": "Language Arts", "icon": "📚", "categories": ["Grammar", "Literature", "Writing", "Reading Comprehension"]},
                {"id": "history", "name": "History", "icon": "🏛️", "categories": ["World History", "Modern History", "Ancient Civilizations"]},
                {"id": "geography", "name": "Geography", "icon": "🌍", "categories": ["Physical Geography", "Human Geography", "Countries & Capitals"]}
            ],
            sample_questions: [
                {
                    "id": 1,
                    "subject": "math",
                    "difficulty": "easy",
                    "original": "What is 2 + 2?",
                    "simplified": "Add two plus two.",
                    "options": ["A) 3", "B) 4", "C) 5", "D) 6"],
                    "correct": "B",
                    "explanation": "Basic addition: 2 + 2 = 4",
                    "concepts": ["addition", "basic arithmetic"]
                },
                {   "id": 2,
                    "subject": "science",
                    "difficulty": "easy",
                    "original": "What does CPU stand for?",
                    "simplified": "What is CPU's full form?",
                    "options": ["A) Central Process Unit", "B) Central Processing Unit", "C) Computer Personal Unit", "D) Central Processor Utility"],
                    "correct": "B",
                    "explanation": "CPU stands for Central Processing Unit.",
                    "concepts": ["hardware", "acronym"]
                },
                {
                    "id": 3,
                    "subject": "math",
                    "difficulty": "medium",
                    "original": "Find the area of a rectangle with length 8 cm and width 3 cm.",
                    "simplified": "Multiply 8 by 3 to find the area.",
                    "options": ["A) 11 cm²", "B) 18 cm²", "C) 24 cm²", "D) 21 cm²"],
                    "correct": "C",
                    "explanation": "Area = length × width = 8 × 3 = 24 cm².",
                    "concepts": ["geometry", "area"]
                },
                {
                    "id": 4,
                    "subject": "math",
                    "difficulty": "hard",
                    "original": "Solve for x: 2x + 5 = 15",
                    "simplified": "Find the value of x that makes 2x + 5 equal 15.",
                    "options": ["A) 4", "B) 5", "C) 6", "D) 8"],
                    "correct": "B",
                    "explanation": "2x + 5 = 15 → 2x = 10 → x = 5.",
                    "concepts": ["algebra", "linear equations"]
                },
                {
                    "id": 5,
                    "subject": "science",
                    "difficulty": "easy",
                    "original": "What is the boiling point of water at sea level?",
                    "simplified": "At what temperature does water start boiling?",
                    "options": ["A) 90°C", "B) 100°C", "C) 110°C", "D) 120°C"],
                    "correct": "B",
                    "explanation": "Water boils at 100°C at sea level.",
                    "concepts": ["physics", "states of matter"]
                },
                {
                    "id": 6,
                    "subject": "science",
                    "difficulty": "easy",
                    "original": "Which gas do plants absorb during photosynthesis?",
                    "simplified": "Which gas do plants take in when making food?",
                    "options": ["A) Oxygen", "B) Carbon Dioxide", "C) Nitrogen", "D) Hydrogen"],
                    "correct": "B",
                    "explanation": "Plants absorb CO₂ and release O₂ during photosynthesis.",
                    "concepts": ["biology", "photosynthesis"]
                },
                {
                    "id": 7,
                    "subject": "science",
                    "difficulty": "easy",
                    "original": "What is the chemical formula for table salt?",
                    "simplified": "What is the symbol for table salt?",
                    "options": ["A) NaCl", "B) KCl", "C) NaCO₃", "D) HCl"],
                    "correct": "A",
                    "explanation": "Table salt is sodium chloride, NaCl.",
                    "concepts": ["chemistry", "chemical formula"]
                },
                {
                    "id": 8,
                    "subject": "geography",
                    "difficulty": "easy",
                    "original": "Which is the largest continent on Earth?",
                    "simplified": "Which continent is the biggest?",
                    "options": ["A) Africa", "B) Asia", "C) Europe", "D) North America"],
                    "correct": "B",
                    "explanation": "Asia is the largest continent by area and population.",
                    "concepts": ["continents", "world geography"]
                },
                {
                    "id": 9,
                    "subject": "geography",
                    "difficulty": "medium",
                    "original": "Which river is the longest in the world?",
                    "simplified": "What is the longest river on Earth?",
                    "options": ["A) Amazon", "B) Nile", "C) Yangtze", "D) Mississippi"],
                    "correct": "B",
                    "explanation": "The Nile River in Africa is the world’s longest river.",
                    "concepts": ["rivers", "geography"]
                },
                {
                    "id": 10,
                    "subject": "geography",
                    "difficulty": "hard",
                    "original": "Which line divides the Earth into Northern and Southern Hemispheres?",
                    "simplified": "What line splits Earth into top and bottom halves?",
                    "options": ["A) Prime Meridian", "B) Tropic of Cancer", "C) Equator", "D) Arctic Circle"],
                    "correct": "C",
                    "explanation": "The Equator divides Earth into Northern and Southern Hemispheres.",
                    "concepts": ["latitude", "earth structure"]
                },

                // 🏛️ History
                {
                    "id": 11,
                    "subject": "history",
                    "difficulty": "easy",
                    "original": "Who was the first President of the United States?",
                    "simplified": "Name the first U.S. President.",
                    "options": ["A) George Washington", "B) Abraham Lincoln", "C) John Adams", "D) Thomas Jefferson"],
                    "correct": "A",
                    "explanation": "George Washington served as the first U.S. President.",
                    "concepts": ["American history", "leaders"]
                },
                {
                    "id": 12,
                    "subject": "history",
                    "difficulty": "medium",
                    "original": "In which year did World War II end?",
                    "simplified": "When did World War 2 finish?",
                    "options": ["A) 1944", "B) 1945", "C) 1946", "D) 1947"],
                    "correct": "B",
                    "explanation": "World War II ended in 1945.",
                    "concepts": ["world war", "20th century"]
                },
                {
                    "id": 13,
                    "subject": "history",
                    "difficulty": "hard",
                    "original": "Who was the Mughal emperor during the construction of the Taj Mahal?",
                    "simplified": "Which Mughal ruler built the Taj Mahal?",
                    "options": ["A) Akbar", "B) Shah Jahan", "C) Jahangir", "D) Aurangzeb"],
                    "correct": "B",
                    "explanation": "Shah Jahan built the Taj Mahal in memory of Mumtaz Mahal.",
                    "concepts": ["Mughal empire", "Indian history"]
                }
            ],
            voice_commands: [
                {"command": "next question", "action": "navigate_next", "description": "Move to the next question"},
                {"command": "previous question", "action": "navigate_prev", "description": "Go back to previous question"},
                {"command": "repeat question", "action": "repeat_current", "description": "Read the current question again"},
                {"command": "simplify question", "action": "toggle_simplification", "description": "Switch to simplified version"},
                {"command": "answer A", "action": "select_answer", "params": "A", "description": "Select option A"},
                {"command": "answer B", "action": "select_answer", "params": "B", "description": "Select option B"},
                {"command": "answer C", "action": "select_answer", "params": "C", "description": "Select option C"},
                {"command": "answer D", "action": "select_answer", "params": "D", "description": "Select option D"},
                {"command": "submit", "action": "submit_answer", "description": "Submit the current answer"},
                {"command": "bookmark question", "action": "bookmark_current", "description": "Save current question as favorite"},
                {"command": "show settings", "action": "open_settings", "description": "Open the settings panel"}
            ],
            accessibility_themes: [
                {"id": "default", "name": "Default", "colors": {"bg": "#ffffff", "text": "#1f2937", "accent": "#3b82f6"}},
                {"id": "high_contrast", "name": "High Contrast", "colors": {"bg": "#000000", "text": "#ffffff", "accent": "#ffff00"}},
                {"id": "dark", "name": "Dark Mode", "colors": {"bg": "#1f2937", "text": "#f9fafb", "accent": "#60a5fa"}},
                {"id": "blue_yellow", "name": "Blue/Yellow (Colorblind Friendly)", "colors": {"bg": "#f8fafc", "text": "#1e3a8a", "accent": "#fbbf24"}},
                {"id": "sepia", "name": "Sepia (Eye Comfort)", "colors": {"bg": "#fef7ed", "text": "#451a03", "accent": "#92400e"}}
            ],
            achievements: [
                {"id": "first_question", "name": "Getting Started", "description": "Completed your first question", "icon": "🌟"},
                {"id": "streak_5", "name": "On Fire", "description": "Answered 5 questions correctly in a row", "icon": "🔥"},
                {"id": "multilingual", "name": "Polyglot", "description": "Used questions in 3 different languages", "icon": "🌍"},
                {"id": "voice_master", "name": "Voice Commander", "description": "Used voice commands 10 times", "icon": "🎤"},
                {"id": "difficulty_climber", "name": "Challenge Accepted", "description": "Completed questions in all difficulty levels", "icon": "🏔️"}
            ]
        };

        this.state = {
            currentLanguage: 'en',
            selectedSubject: null,
            selectedDifficulty: null,
            currentQuestionIndex: 0,
            questions: [],
            userAnswers: [],
            sessionStats: {
                correct: 0,
                total: 0,
                voiceCommandsUsed: 0,
                languagesUsed: new Set(['en'])
            },
            settings: {
                theme: 'default',
                fontSize: 16,
                speechSpeed: 1.0,
                autoPlayQuestions: true,
                voiceCommandsEnabled: true,
                hapticFeedback: false
            },
            isVoiceRecognitionActive: false,
            isSimplified: false,
            bookmarkedQuestions: new Set(),
            unlockedAchievements: new Set(),
            tutorialStep: 1
        };

        this.speechSynthesis = window.speechSynthesis;
        this.speechRecognition = null;
        this.currentUtterance = null;
        this.charts = {};

        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.initializeVoiceRecognition();
        this.populateInitialContent();
        this.showSetupModal();
    }

    setupEventListeners() {
        // Setup Modal Events
        document.getElementById('setupNextBtn').addEventListener('click', () => this.handleSetupNext());
        document.getElementById('setupBackBtn').addEventListener('click', () => this.handleSetupBack());
        document.getElementById('setupCompleteBtn').addEventListener('click', () => this.completeSetup());

        // Tutorial Events
        document.getElementById('tutorialNextBtn').addEventListener('click', () => this.handleTutorialNext());
        document.getElementById('tutorialPrevBtn').addEventListener('click', () => this.handleTutorialPrev());
        document.getElementById('tutorialCompleteBtn').addEventListener('click', () => this.completeTutorial());
        document.getElementById('skipTutorialBtn').addEventListener('click', () => this.completeTutorial());
        document.getElementById('testVoiceBtn').addEventListener('click', () => this.testVoiceRecognition());

        // Main App Events
        document.getElementById('settingsBtn').addEventListener('click', () => this.openSettings());
        document.getElementById('analyticsBtn').addEventListener('click', () => this.openAnalytics());
        document.getElementById('voiceToggleBtn').addEventListener('click', () => this.toggleVoiceRecognition());

        // Question Interface Events
        document.getElementById('uploadQuestionBtn').addEventListener('click', () => this.handleImageUpload());
        document.getElementById('imageUpload').addEventListener('change', (e) => this.processUploadedImage(e));
        document.getElementById('startQuestionsBtn').addEventListener('click', () => this.startQuestionSession());

        document.getElementById('playQuestionBtn').addEventListener('click', () => this.playCurrentQuestion());
        document.getElementById('simplifyToggleBtn').addEventListener('click', () => this.toggleSimplification());
        document.getElementById('bookmarkBtn').addEventListener('click', () => this.bookmarkCurrentQuestion());
        document.getElementById('voiceAnswerBtn').addEventListener('click', () => this.startVoiceAnswer());
        document.getElementById('submitAnswerBtn').addEventListener('click', () => this.submitAnswer());
        document.getElementById('nextQuestionBtn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevQuestionBtn').addEventListener('click', () => this.previousQuestion());
        document.getElementById('skipQuestionBtn').addEventListener('click', () => this.skipQuestion());

        // Results Events
        document.getElementById('reviewMistakesBtn').addEventListener('click', () => this.reviewMistakes());
        document.getElementById('exportResultsBtn').addEventListener('click', () => this.exportResults());
        document.getElementById('startNewSessionBtn').addEventListener('click', () => this.startNewSession());

        // Settings Events
        document.getElementById('closeSettingsBtn').addEventListener('click', () => this.closeSettings());
        document.getElementById('saveSettingsBtn').addEventListener('click', () => this.saveSettings());
        document.getElementById('closeAnalyticsBtn').addEventListener('click', () => this.closeAnalytics());

        // Settings Sliders
        document.getElementById('fontSizeSlider').addEventListener('input', (e) => this.updateFontSize(e.target.value));
        document.getElementById('speechSpeedSlider').addEventListener('input', (e) => this.updateSpeechSpeed(e.target.value));

        // Tab switching
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // Text answer input
        document.getElementById('textAnswer').addEventListener('input', () => this.updateSubmitButton());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    initializeVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.speechRecognition = new SpeechRecognition();
            this.speechRecognition.continuous = false;
            this.speechRecognition.interimResults = true;
            this.speechRecognition.lang = this.state.currentLanguage;

            this.speechRecognition.onresult = (event) => this.handleSpeechResult(event);
            this.speechRecognition.onend = () => this.handleSpeechEnd();
            this.speechRecognition.onerror = (event) => this.handleSpeechError(event);
        }
    }

    startVoiceRecognitionWithTimer() {
        if (!this.speechRecognition) return;

        // Prevent double activation
        if (this.state.isVoiceRecognitionActive) return;

        console.log("🎤 Voice recognition activated for 5 minutes...");
        this.state.isVoiceRecognitionActive = true;
        this.speechRecognition.start();

        document.getElementById('voiceStatus').textContent = 'On';

        // Auto-stop after 5 minutes (300000 ms)
        this.voiceTimer = setTimeout(() => {
            this.stopVoiceRecognition();
        }, 300000);
    }

    stopVoiceRecognition() {
        if (!this.speechRecognition) return;
        try {
            this.speechRecognition.stop();
        } catch (err) {
            console.warn("SpeechRecognition already stopped.");
        }
        this.state.isVoiceRecognitionActive = false;
        document.getElementById('voiceStatus').textContent = 'Off';

        if (this.voiceTimer) clearTimeout(this.voiceTimer);
    }


    populateInitialContent() {
        this.populateLanguages();
        this.populateThemes();
        this.populateSubjects();
        this.populateDifficulties();
        this.populateVoiceCommands();
        this.populateSettingsContent();
    }

    populateLanguages() {
        const languageGrid = document.querySelector('.language-grid');
        languageGrid.innerHTML = '';

        this.applicationData.languages.forEach(lang => {
            const languageCard = document.createElement('div');
            languageCard.className = 'language-card';
            languageCard.dataset.language = lang.code;
            languageCard.innerHTML = `
                <span class="flag">${lang.flag}</span>
                <span class="name">${lang.name}</span>
            `;
            languageCard.addEventListener('click', (event) => this.selectLanguage(lang.code, event));
            languageGrid.appendChild(languageCard);
        });

        // Select English by default
        setTimeout(() => {
            const defaultCard = document.querySelector('[data-language="en"]');
            if (defaultCard) {
                defaultCard.click();
            }
        }, 100);
    }

    populateThemes() {
        const themeSelect = document.getElementById('themeSelect');
        themeSelect.innerHTML = '';

        this.applicationData.accessibility_themes.forEach(theme => {
            const option = document.createElement('option');
            option.value = theme.id;
            option.textContent = theme.name;
            themeSelect.appendChild(option);
        });
    }

    populateSubjects() {
        const subjectGrid = document.getElementById('subjectSelection');
        subjectGrid.innerHTML = '';

        this.applicationData.subjects.forEach(subject => {
            const subjectCard = document.createElement('div');
            subjectCard.className = 'subject-card';
            subjectCard.dataset.subject = subject.id;
            subjectCard.innerHTML = `
                <span class="icon">${subject.icon}</span>
                <span class="name">${subject.name}</span>
            `;
            subjectCard.addEventListener('click', (event) => this.selectSubject(subject.id, event));
            subjectGrid.appendChild(subjectCard);
        });
    }

    populateDifficulties() {
        const difficultyGrid = document.getElementById('difficultySelection');
        difficultyGrid.innerHTML = '';

        this.applicationData.difficulty_levels.forEach(diff => {
            const difficultyCard = document.createElement('div');
            difficultyCard.className = 'difficulty-card';
            difficultyCard.dataset.difficulty = diff.level;
            difficultyCard.innerHTML = `
                <div class="level-indicator" style="background-color: ${diff.color}"></div>
                <div class="level">${diff.label}</div>
                <div class="description">${diff.description}</div>
            `;
            difficultyCard.addEventListener('click', (event) => this.selectDifficulty(diff.level, event));
            difficultyGrid.appendChild(difficultyCard);
        });
    }

    populateVoiceCommands() {
        const commandsList = document.getElementById('voiceCommandsList');
        commandsList.innerHTML = '';

        this.applicationData.voice_commands.forEach(cmd => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>"${cmd.command}"</strong> - ${cmd.description}`;
            commandsList.appendChild(li);
        });
    }

    populateSettingsContent() {
        // Populate language settings
        const languageSettingSelect = document.getElementById('languageSettingSelect');
        languageSettingSelect.innerHTML = '';
        this.applicationData.languages.forEach(lang => {
            const option = document.createElement('option');
            option.value = lang.code;
            option.textContent = lang.name;
            languageSettingSelect.appendChild(option);
        });

        // Populate theme settings
        const themeSettingSelect = document.getElementById('themeSettingSelect');
        themeSettingSelect.innerHTML = '';
        this.applicationData.accessibility_themes.forEach(theme => {
            const option = document.createElement('option');
            option.value = theme.id;
            option.textContent = theme.name;
            themeSettingSelect.appendChild(option);
        });
    }

    showSetupModal() {
        document.getElementById('setupModal').classList.remove('hidden');
    }

    selectLanguage(languageCode, event) {
        this.state.currentLanguage = languageCode;
        this.state.sessionStats.languagesUsed.add(languageCode);

        // Update UI
        document.querySelectorAll('.language-card').forEach(card => card.classList.remove('selected'));
        if (event && event.target) {
            const card = event.target.closest('.language-card');
            if (card) {
                card.classList.add('selected');
            }
        } else {
            // Fallback for programmatic selection
            const card = document.querySelector(`[data-language="${languageCode}"]`);
            if (card) {
                card.classList.add('selected');
            }
        }

        // Update RTL support if needed
        const language = this.applicationData.languages.find(l => l.code === languageCode);
        if (language && language.rtl) {
            document.documentElement.setAttribute('dir', 'rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
        }

        // Update speech recognition language
        if (this.speechRecognition) {
            this.speechRecognition.lang = languageCode;
        }

        this.speak(this.getLocalizedText('language_selected', language ? language.name : 'selected language'));
    }

    handleSetupNext() {
        const languageStep = document.getElementById('languageStep');
        const accessibilityStep = document.getElementById('accessibilityStep');
        const nextBtn = document.getElementById('setupNextBtn');
        const completeBtn = document.getElementById('setupCompleteBtn');
        const backBtn = document.getElementById('setupBackBtn');

        if (!languageStep.classList.contains('hidden')) {
            // Move to accessibility step
            languageStep.classList.add('hidden');
            accessibilityStep.classList.remove('hidden');
            nextBtn.classList.add('hidden');
            completeBtn.classList.remove('hidden');
            backBtn.classList.remove('hidden');
            
            this.speak("Now configure your accessibility preferences");
        }
    }

    handleSetupBack() {
        const languageStep = document.getElementById('languageStep');
        const accessibilityStep = document.getElementById('accessibilityStep');
        const nextBtn = document.getElementById('setupNextBtn');
        const completeBtn = document.getElementById('setupCompleteBtn');
        const backBtn = document.getElementById('setupBackBtn');

        if (!accessibilityStep.classList.contains('hidden')) {
            // Move back to language step
            accessibilityStep.classList.add('hidden');
            languageStep.classList.remove('hidden');
            completeBtn.classList.add('hidden');
            nextBtn.classList.remove('hidden');
            backBtn.classList.add('hidden');
        }
    }

    completeSetup() {
        // Save settings from setup
        this.state.settings.theme = document.getElementById('themeSelect').value;
        this.state.settings.fontSize = parseInt(document.getElementById('fontSizeSlider').value);
        this.state.settings.speechSpeed = parseFloat(document.getElementById('speechSpeedSlider').value);
        this.state.settings.voiceCommandsEnabled = document.getElementById('enableVoiceCommands').checked;
        this.state.settings.hapticFeedback = document.getElementById('enableHapticFeedback').checked;

        this.applySettings();

        document.getElementById('setupModal').classList.add('hidden');
        document.getElementById('tutorialModal').classList.remove('hidden');
        
        this.speak(this.getLocalizedText('setup_complete'));
    }

    handleTutorialNext() {
        const currentStep = document.querySelector('.tutorial-step.active');
        const nextStep = currentStep.nextElementSibling;
        
        if (nextStep && nextStep.classList.contains('tutorial-step')) {
            currentStep.classList.remove('active');
            nextStep.classList.add('active');
            this.state.tutorialStep++;
            
            if (!nextStep.nextElementSibling || !nextStep.nextElementSibling.classList.contains('tutorial-step')) {
                document.getElementById('tutorialNextBtn').classList.add('hidden');
                document.getElementById('tutorialCompleteBtn').classList.remove('hidden');
            }
            
            document.getElementById('tutorialPrevBtn').classList.remove('hidden');
            this.speak(`Tutorial step ${this.state.tutorialStep}`);
        }
    }

    handleTutorialPrev() {
        const currentStep = document.querySelector('.tutorial-step.active');
        const prevStep = currentStep.previousElementSibling;
        
        if (prevStep && prevStep.classList.contains('tutorial-step')) {
            currentStep.classList.remove('active');
            prevStep.classList.add('active');
            this.state.tutorialStep--;
            
            if (!prevStep.previousElementSibling || !prevStep.previousElementSibling.classList.contains('tutorial-step')) {
                document.getElementById('tutorialPrevBtn').classList.add('hidden');
            }
            
            document.getElementById('tutorialNextBtn').classList.remove('hidden');
            document.getElementById('tutorialCompleteBtn').classList.add('hidden');
            this.speak(`Tutorial step ${this.state.tutorialStep}`);
        }
    }

    completeTutorial() {
        document.getElementById('tutorialModal').classList.add('hidden');
        document.getElementById('mainApp').classList.remove('hidden');
        
        this.speak(this.getLocalizedText('welcome_message'));
        this.showVoiceCommandsHelp();
    }

    testVoiceRecognition() {
        if (this.speechRecognition) {
            this.startVoiceRecognition();
            this.speak("Say something to test voice recognition");
        } else {
            this.speak("Voice recognition is not supported in this browser");
        }
    }

    selectSubject(subjectId, event) {
        this.state.selectedSubject = subjectId;
        
        document.querySelectorAll('.subject-card').forEach(card => card.classList.remove('selected'));
        if (event && event.target) {
            const card = event.target.closest('.subject-card');
            if (card) {
                card.classList.add('selected');
            }
        }
        
        this.updateStartButton();
        const subject = this.applicationData.subjects.find(s => s.id === subjectId);
        this.speak(`Selected subject: ${subject ? subject.name : subjectId}`);
    }

    selectDifficulty(difficultyLevel, event) {
        this.state.selectedDifficulty = difficultyLevel;
        
        document.querySelectorAll('.difficulty-card').forEach(card => card.classList.remove('selected'));
        if (event && event.target) {
            const card = event.target.closest('.difficulty-card');
            if (card) {
                card.classList.add('selected');
            }
        }
        
        this.updateStartButton();
        this.speak(`Selected difficulty: ${difficultyLevel}`);
    }

    updateStartButton() {
        const startBtn = document.getElementById('startQuestionsBtn');
        if (this.state.selectedSubject && this.state.selectedDifficulty) {
            startBtn.disabled = false;
            startBtn.classList.remove('btn--secondary');
            startBtn.classList.add('btn--primary');
        } else {
            startBtn.disabled = true;
            startBtn.classList.add('btn--secondary');
            startBtn.classList.remove('btn--primary');
        }
    }

    handleImageUpload() {
        document.getElementById('imageUpload').click();
    }

    processUploadedImage(event) {
        const file = event.target.files[0];
        if (file) {
            // Simulate OCR processing
            this.speak("Processing uploaded image with OCR...");
            
            setTimeout(() => {
                // Simulate extracting a question from the image
                const extractedQuestion = {
                    id: Date.now(),
                    subject: this.state.selectedSubject || 'general',
                    difficulty: this.state.selectedDifficulty || 'medium',
                    original: "What is shown in the uploaded image? (This is a simulated OCR result)",
                    simplified: "What do you see in the picture?",
                    options: ["A) Text document", "B) Mathematical equation", "C) Diagram", "D) Map"],
                    correct: "A",
                    explanation: "This is a simulated response based on the uploaded image",
                    concepts: ["image analysis", "OCR processing"]
                };
                
                this.state.questions = [extractedQuestion];
                this.speak("Image processed successfully. Question extracted and ready.");
                this.startQuestionSession();
            }, 2000);
        }
    }

    startQuestionSession() {
        if (this.state.questions.length === 0) {
            // Generate questions based on selected criteria
            this.generateQuestions();
        }
        
        this.state.currentQuestionIndex = 0;
        this.state.userAnswers = [];
        this.state.sessionStats.correct = 0;
        this.state.sessionStats.total = this.state.questions.length;
        
        document.getElementById('selectionSection').classList.add('hidden');
        document.getElementById('questionSection').classList.remove('hidden');
        
        this.displayCurrentQuestion();
        this.speak("Starting question session");
    }

    generateQuestions() {
        // Filter questions based on selected criteria
        let availableQuestions = this.applicationData.sample_questions.filter(q => {
            const subjectMatch = !this.state.selectedSubject || q.subject === this.state.selectedSubject;
            const difficultyMatch = !this.state.selectedDifficulty || q.difficulty === this.state.selectedDifficulty;
            return subjectMatch && difficultyMatch;
        });

        // If no exact matches, use all questions
        if (availableQuestions.length === 0) {
            availableQuestions = [...this.applicationData.sample_questions];
        }

        // Simulate generating additional questions with AI
        const additionalQuestions = this.generateAdditionalQuestions(availableQuestions[0]);
        
        this.state.questions = [...availableQuestions, ...additionalQuestions];
        this.shuffleArray(this.state.questions);
    }

    generateAdditionalQuestions(baseQuestion) {
        // Simulate AI-generated questions
        const variations = [
            {
                ...baseQuestion,
                id: baseQuestion.id + 100,
                original: baseQuestion.original.replace(/\?$/, ' and explain your reasoning?'),
                simplified: baseQuestion.simplified + ' Tell me why.',
                explanation: "This is a variation that requires explanation: " + baseQuestion.explanation
            },
            {
                ...baseQuestion,
                id: baseQuestion.id + 200,
                difficulty: baseQuestion.difficulty === 'easy' ? 'medium' : 'hard',
                original: "Advanced version: " + baseQuestion.original,
                simplified: "Harder question: " + baseQuestion.simplified,
                explanation: "Advanced concept: " + baseQuestion.explanation
            }
        ];
        
        return variations;
    }

    displayCurrentQuestion() {
        const question = this.state.questions[this.state.currentQuestionIndex];
        if (!question) return;

        // Update progress
        const progress = ((this.state.currentQuestionIndex + 1) / this.state.questions.length) * 100;
        document.getElementById('progressFill').style.width = `${progress}%`;
        document.getElementById('questionCounter').textContent = 
            `Question ${this.state.currentQuestionIndex + 1} of ${this.state.questions.length}`;

        // Update badges
        const difficultyBadge = document.getElementById('difficultyBadge');
        const subjectBadge = document.getElementById('subjectBadge');
        
        difficultyBadge.textContent = question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1);
        difficultyBadge.style.backgroundColor = this.getDifficultyColor(question.difficulty);
        
        const subject = this.applicationData.subjects.find(s => s.id === question.subject);
        subjectBadge.textContent = subject ? subject.name : question.subject;

        // Display question text
        const questionText = this.state.isSimplified ? question.simplified : question.original;
        document.getElementById('questionText').textContent = questionText;

        // Display options
        this.displayQuestionOptions(question);

        // Update navigation buttons
        document.getElementById('prevQuestionBtn').disabled = this.state.currentQuestionIndex === 0;

        // Reset answer input
        document.getElementById('textAnswer').value = '';
        document.getElementById('answerFeedback').classList.add('hidden');
        document.getElementById('nextQuestionBtn').classList.add('hidden');
        document.getElementById('submitAnswerBtn').classList.remove('hidden');
        document.getElementById('submitAnswerBtn').disabled = true;

        // Auto-play if enabled
        if (this.state.settings.autoPlayQuestions) {
            setTimeout(() => this.playCurrentQuestion(), 500);
        }
    }

    displayQuestionOptions(question) {
        const optionsGrid = document.getElementById('questionOptions');
        optionsGrid.innerHTML = '';

        if (question.options) {
            question.options.forEach((option, index) => {
                const optionCard = document.createElement('div');
                optionCard.className = 'option-card';
                optionCard.textContent = option;
                optionCard.dataset.option = option.charAt(0);
                optionCard.addEventListener('click', () => this.selectOption(option.charAt(0)));
                optionsGrid.appendChild(optionCard);
            });
        }
    }

    selectOption(option) {
        document.querySelectorAll('.option-card').forEach(card => card.classList.remove('selected'));
        const selectedCard = document.querySelector(`[data-option="${option}"]`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }
        
        document.getElementById('textAnswer').value = option;
        this.updateSubmitButton();
        
        this.speak(`Selected option ${option}`);
    }

    stopAllAudio() {
    // Stop any ongoing speech synthesis
    if (this.speechSynthesis.speaking) {
        this.speechSynthesis.cancel();
    }
    
    // Stop any ongoing voice recognition
    if (this.state.isVoiceRecognitionActive && this.speechRecognition) {
        this.speechRecognition.stop();
        this.state.isVoiceRecognitionActive = false;
        this.updateVoiceButton();
    }
}

    playCurrentQuestion() {
        const question = this.state.questions[this.state.currentQuestionIndex];
        if (!question) return;

        // Choose the right version of the question (simplified/original)
        const questionText = this.state.isSimplified ? question.simplified : question.original;

        // Combine question + options for reading
        let speechText = `${questionText}. `;
        if (question.options && question.options.length > 0) {
            speechText += "The options are: ";
            question.options.forEach(opt => {
                // Adds a short pause between each option
                speechText += `${opt}. `;
            });
        }

        // Ensure no overlapping mic
        this.stopVoiceRecognition();

        // Create TTS utterance
        const utterance = new SpeechSynthesisUtterance(speechText);
        utterance.rate = this.state.settings.speechSpeed;
        utterance.lang = this.state.currentLanguage;

        // When reading finishes, automatically start mic for 5 minutes
        utterance.onend = () => {
            console.log("✅ Finished reading question + options. Activating mic...");
            this.startVoiceRecognitionWithTimer();
        };

        // Stop any ongoing speech and play the new one
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }



    toggleSimplification() {
        this.state.isSimplified = !this.state.isSimplified;
        const toggleBtn = document.getElementById('simplifyToggleBtn');
        
        if (this.state.isSimplified) {
            toggleBtn.textContent = "📖 Original";
            toggleBtn.classList.add('active');
        } else {
            toggleBtn.textContent = "💡 Simplify";
            toggleBtn.classList.remove('active');
        }
        
        this.displayCurrentQuestion();
        this.speak(this.state.isSimplified ? "Switched to simplified version" : "Switched to original version");
    }

    bookmarkCurrentQuestion() {
        const questionId = this.state.questions[this.state.currentQuestionIndex].id;
        
        if (this.state.bookmarkedQuestions.has(questionId)) {
            this.state.bookmarkedQuestions.delete(questionId);
            document.getElementById('bookmarkBtn').classList.remove('active');
            this.speak("Bookmark removed");
        } else {
            this.state.bookmarkedQuestions.add(questionId);
            document.getElementById('bookmarkBtn').classList.add('active');
            this.speak("Question bookmarked");
        }
    }

    startVoiceAnswer() {
        if (this.speechRecognition) {
            document.getElementById('voiceTranscript').classList.remove('hidden');
            document.getElementById('voiceTranscript').classList.add('active');
            this.startVoiceRecognition();
            this.state.sessionStats.voiceCommandsUsed++;
        }
    }

    updateSubmitButton() {
        const textAnswer = document.getElementById('textAnswer').value.trim();
        const submitBtn = document.getElementById('submitAnswerBtn');
        if (textAnswer === '') {
            submitBtn.disabled = true;
            submitBtn.classList.add('btn--secondary');
            submitBtn.classList.remove('btn--primary');
        } else {
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn--secondary');
            submitBtn.classList.add('btn--primary');
        }
    }

    submitAnswer() {
        const answer = document.getElementById('textAnswer').value.trim().toUpperCase();
        const question = this.state.questions[this.state.currentQuestionIndex];
        
        if (!answer) return;

        // Evaluate answer with AI simulation
        const evaluation = this.evaluateAnswer(answer, question);
        
        // Store user answer
        this.state.userAnswers.push({
            questionId: question.id,
            userAnswer: answer,
            correct: evaluation.isCorrect,
            confidence: evaluation.confidence,
            timestamp: Date.now()
        });

        // Update stats
        if (evaluation.isCorrect) {
            this.state.sessionStats.correct++;
        }

        // Show feedback
        this.showAnswerFeedback(evaluation, question);
        
        // Hide submit button, show next button
        document.getElementById('submitAnswerBtn').classList.add('hidden');
        document.getElementById('nextQuestionBtn').classList.remove('hidden');

        // Check for achievements
        this.checkAchievements();

        // Play sound feedback
        if (evaluation.isCorrect) {
            this.playSuccessSound();
        }
        this.stopVoiceRecognition();

        // Move to next question automatically after 2 seconds
        setTimeout(() => {
            this.nextQuestion();
        }, 2000);
    }

    evaluateAnswer(userAnswer, question) {
        // Simulate AI-powered answer evaluation
        const correctAnswer = question.correct;
        let isCorrect = false;
        let confidence = 0;

        // Direct match
        if (userAnswer === correctAnswer) {
            isCorrect = true;
            confidence = 95;
        } else if (userAnswer.includes(correctAnswer)) {
            isCorrect = true;
            confidence = 80;
        } else {
            // Simulate NLP matching for full sentences
            const answerLower = userAnswer.toLowerCase();
            const correctOption = question.options.find(opt => opt.startsWith(correctAnswer));
            
            if (correctOption) {
                const correctText = correctOption.split(') ')[1].toLowerCase();
                const words = correctText.split(' ');
                let matchedWords = 0;
                
                words.forEach(word => {
                    if (answerLower.includes(word)) {
                        matchedWords++;
                    }
                });
                
                if (matchedWords / words.length > 0.6) {
                    isCorrect = true;
                    confidence = Math.min(60 + (matchedWords / words.length) * 30, 85);
                }
            }
        }

        if (!isCorrect) {
            confidence = Math.random() * 30 + 10; // Random low confidence for incorrect answers
        }

        return {
            isCorrect,
            confidence: Math.round(confidence),
            evaluation: isCorrect ? 'Correct!' : 'Incorrect'
        };
    }

    showAnswerFeedback(evaluation, question) {
        const feedbackEl = document.getElementById('answerFeedback');
        const confidenceEl = document.getElementById('confidenceScore');
        const explanationEl = document.getElementById('explanationText');

        confidenceEl.textContent = `${evaluation.confidence}%`;
        
        let feedbackText = `<strong>${evaluation.evaluation}</strong><br><br>`;
        feedbackText += `<strong>Correct Answer:</strong> ${question.correct}<br><br>`;
        feedbackText += `<strong>Explanation:</strong> ${question.explanation}`;
        
        explanationEl.innerHTML = feedbackText;
        
        feedbackEl.classList.remove('hidden');
        feedbackEl.style.borderLeftColor = evaluation.isCorrect ? 'var(--color-success)' : 'var(--color-error)';

        // Speak feedback
        this.speak(`${evaluation.evaluation}. ${question.explanation}`);

        // Visual feedback on options
        if (question.options) {
            document.querySelectorAll('.option-card').forEach(card => {
                const option = card.dataset.option;
                if (option === question.correct) {
                    card.classList.add('correct');
                } else if (card.classList.contains('selected') && !evaluation.isCorrect) {
                    card.classList.add('incorrect');
                }
            });
        }
    }

    nextQuestion() {
        if (this.state.currentQuestionIndex < this.state.questions.length - 1) {
            this.state.currentQuestionIndex++;
            this.state.isSimplified = false;
            document.getElementById('simplifyToggleBtn').textContent = "💡 Simplify";
            document.getElementById('simplifyToggleBtn').classList.remove('active');
            this.displayCurrentQuestion();
        } else {
            this.completeSession();
        }
    }

    previousQuestion() {
        if (this.state.currentQuestionIndex > 0) {
            this.state.currentQuestionIndex--;
            this.state.isSimplified = false;
            document.getElementById('simplifyToggleBtn').textContent = "💡 Simplify";
            document.getElementById('simplifyToggleBtn').classList.remove('active');
            this.displayCurrentQuestion();
        }
    }

    skipQuestion() {
        this.state.userAnswers.push({
            questionId: this.state.questions[this.state.currentQuestionIndex].id,
            userAnswer: 'SKIPPED',
            correct: false,
            confidence: 0,
            timestamp: Date.now()
        });
        
        this.speak("Question skipped");
        this.nextQuestion();
    }

    completeSession() {
        document.getElementById('questionSection').classList.add('hidden');
        document.getElementById('resultsSection').classList.remove('hidden');
        
        this.displayResults();
        this.speak("Session completed! Here are your results.");
    }

    displayResults() {
        const correctAnswers = this.state.sessionStats.correct;
        const totalQuestions = this.state.sessionStats.total;
        const percentage = Math.round((correctAnswers / totalQuestions) * 100);
        
        document.getElementById('overallScore').textContent = `${percentage}%`;
        document.getElementById('correctAnswers').textContent = correctAnswers;
        document.getElementById('totalQuestions').textContent = totalQuestions;
        
        const avgConfidence = this.calculateAverageConfidence();
        document.getElementById('averageConfidence').textContent = `${avgConfidence}%`;
        
        this.displayAchievements();
        this.displayRecommendations();
        this.generateAnalyticsCharts();
    }

    calculateAverageConfidence() {
        const confidenceSum = this.state.userAnswers.reduce((sum, answer) => sum + answer.confidence, 0);
        return Math.round(confidenceSum / this.state.userAnswers.length);
    }

    displayAchievements() {
        const achievementsList = document.getElementById('achievementsList');
        achievementsList.innerHTML = '';
        
        this.state.unlockedAchievements.forEach(achievementId => {
            const achievement = this.applicationData.achievements.find(a => a.id === achievementId);
            if (achievement) {
                const achievementEl = document.createElement('div');
                achievementEl.className = 'achievement-item';
                achievementEl.innerHTML = `
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-text">
                        <div class="achievement-name">${achievement.name}</div>
                        <div class="achievement-description">${achievement.description}</div>
                    </div>
                `;
                achievementsList.appendChild(achievementEl);
            }
        });

        if (this.state.unlockedAchievements.size === 0) {
            achievementsList.innerHTML = '<p>Complete more questions to unlock achievements!</p>';
        }
    }

    displayRecommendations() {
        const recommendationsList = document.getElementById('recommendationsList');
        const recommendations = this.generateRecommendations();
        
        recommendationsList.innerHTML = '';
        recommendations.forEach(rec => {
            const recEl = document.createElement('div');
            recEl.className = 'recommendation-item';
            recEl.textContent = rec;
            recommendationsList.appendChild(recEl);
        });
    }

    generateRecommendations() {
        const correctPercentage = (this.state.sessionStats.correct / this.state.sessionStats.total) * 100;
        const recommendations = [];
        
        if (correctPercentage < 50) {
            recommendations.push("Focus on fundamental concepts in this subject area");
            recommendations.push("Try easier difficulty levels to build confidence");
            recommendations.push("Use the simplification feature more often");
        } else if (correctPercentage < 80) {
            recommendations.push("Good progress! Try increasing the difficulty level");
            recommendations.push("Review missed questions to identify weak areas");
            recommendations.push("Practice similar questions to reinforce learning");
        } else {
            recommendations.push("Excellent performance! You're ready for harder challenges");
            recommendations.push("Try expert-level questions in this subject");
            recommendations.push("Explore related subjects to broaden knowledge");
        }
        
        if (this.state.sessionStats.voiceCommandsUsed < 5) {
            recommendations.push("Try using more voice commands for hands-free interaction");
        }
        
        return recommendations;
    }

    checkAchievements() {
        // Check for first question achievement
        if (this.state.userAnswers.length === 1) {
            this.unlockAchievement('first_question');
        }
        
        // Check for streak achievement
        const recentAnswers = this.state.userAnswers.slice(-5);
        if (recentAnswers.length === 5 && recentAnswers.every(a => a.correct)) {
            this.unlockAchievement('streak_5');
        }
        
        // Check for multilingual achievement
        if (this.state.sessionStats.languagesUsed.size >= 3) {
            this.unlockAchievement('multilingual');
        }
        
        // Check for voice master achievement
        if (this.state.sessionStats.voiceCommandsUsed >= 10) {
            this.unlockAchievement('voice_master');
        }
    }

    unlockAchievement(achievementId) {
        if (!this.state.unlockedAchievements.has(achievementId)) {
            this.state.unlockedAchievements.add(achievementId);
            const achievement = this.applicationData.achievements.find(a => a.id === achievementId);
            if (achievement) {
                this.speak(`Achievement unlocked: ${achievement.name}!`);
                this.showAchievementNotification(achievement);
            }
        }
    }

    showAchievementNotification(achievement) {
        // Create and show achievement notification
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--color-success);
            color: white;
            padding: 16px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            z-index: 1001;
            animation: slideIn 0.3s ease-out;
        `;
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 12px;">
                <span style="font-size: 24px;">${achievement.icon}</span>
                <div>
                    <div style="font-weight: bold;">${achievement.name}</div>
                    <div style="font-size: 14px; opacity: 0.9;">${achievement.description}</div>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }

    // Voice Recognition Methods
    startVoiceRecognition() {
        
        if (this.speechRecognition && this.state.settings.voiceCommandsEnabled) {
            this.state.isVoiceRecognitionActive = true;
            this.speechRecognition.start();
            this.updateVoiceButton();
        }
    }

    handleSpeechResult(event) {
        const results = Array.from(event.results);
        const transcript = results.map(result => result[0].transcript).join('').toLowerCase().trim();
        
        if (event.results[event.results.length - 1].isFinal) {
            this.processVoiceCommand(transcript);
            document.getElementById('voiceTranscript').classList.add('hidden');
            document.getElementById('voiceTranscript').classList.remove('active');
        } else {
            // Show interim results
            document.getElementById('voiceTranscript').innerHTML = `<p>Listening: "${transcript}"</p>`;
        }
    }

    handleSpeechEnd() {
        setTimeout(() => {
        if (!this.state.isVoiceRecognitionActive) return;
        
        this.state.isVoiceRecognitionActive = false;
        this.updateVoiceButton();
        document.getElementById('voiceTranscript').classList.add('hidden');
        document.getElementById('voiceTranscript').classList.remove('active');
    }, 10000);
    }

    handleSpeechError(event) {
        console.error('Speech recognition error:', event.error);
        this.state.isVoiceRecognitionActive = false;
        this.updateVoiceButton();
        this.speak("Sorry, I couldn't understand that. Please try again.");
    }

    processVoiceCommand(transcript) {
        console.log('Processing voice command:', transcript);
        
        // Check for direct voice commands
        const command = this.applicationData.voice_commands.find(cmd => 
            transcript.includes(cmd.command.toLowerCase())
        );
        
        if (command) {
            this.executeVoiceCommand(command, transcript);
            this.state.sessionStats.voiceCommandsUsed++;
            return;
        }
        
        // Check for answer patterns
        if (transcript.includes('answer') || transcript.match(/^[abcd]$/i)) {
            let answer = '';
            if (transcript.match(/answer\s+([abcd])/i)) {
                answer = transcript.match(/answer\s+([abcd])/i)[1].toUpperCase();
            } else if (transcript.match(/^[abcd]$/i)) {
                answer = transcript.toUpperCase();
            }
            
            if (answer) {
                document.getElementById('textAnswer').value = answer;
                this.selectOption(answer);
                this.updateSubmitButton();
                return;
            }
        }
        
        // Treat as full answer
        document.getElementById('textAnswer').value = transcript;
        this.updateSubmitButton();
        this.speak("I heard your answer");
    }

    executeVoiceCommand(command, transcript) {
        switch (command.action) {
            case 'navigate_next':
                if (!document.getElementById('nextQuestionBtn').classList.contains('hidden')) {
                    this.nextQuestion();
                }
                break;
            case 'submit_answer':
                if (!document.getElementById('submitAnswerBtn').classList.contains('hidden')) {
                    this.submitAnswer();
                }
                break;
            case 'navigate_prev':
                this.previousQuestion();
                break;
            case 'repeat_current':
                setTimeout(() => this.playCurrentQuestion(), 5000);
                break;
            case 'toggle_simplification':
                this.toggleSimplification();
                break;
            case 'select_answer':
                if (command.params) {
                    this.selectOption(command.params);
                }
                break;
            case 'bookmark_current':
                this.bookmarkCurrentQuestion();
                break;
            case 'open_settings':
                this.openSettings();
                break;
        }
        
        this.speak(`Executed command: ${command.command}`);
    }

    toggleVoiceRecognition() {
        if (this.speechRecognition) {
            if (this.state.isVoiceRecognitionActive) {
                this.speechRecognition.stop();
                this.state.isVoiceRecognitionActive = false;
                this.updateVoiceButton();
            } else {
                this.startVoiceRecognition();
                this.showVoiceCommandsHelp();
            }
        } else {
            this.speak("Voice recognition is not supported in this browser");
        }
    }

    updateVoiceButton() {
        const voiceBtn = document.getElementById('voiceToggleBtn');
        const voiceStatus = document.getElementById('voiceStatus');
        
        if (this.state.isVoiceRecognitionActive) {
            voiceBtn.classList.add('listening');
            voiceStatus.textContent = 'Listening';
        } else {
            voiceBtn.classList.remove('listening');
            voiceStatus.textContent = 'Off';
        }
    }

    showVoiceCommandsHelp() {
        const helpEl = document.getElementById('voiceCommandsHelp');
        helpEl.classList.remove('hidden');
        
        setTimeout(() => {
            helpEl.classList.add('hidden');
        }, 10000);
    }

    // Text-to-Speech Methods
    speak(text) {
        if (!window.speechSynthesis) return;

        // Stop mic while speaking
        this.stopVoiceRecognition();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = this.state.settings.speechSpeed;
        utterance.lang = this.state.currentLanguage;

        utterance.onend = () => {
            // Restart mic automatically after voice finishes
            this.startVoiceRecognitionWithTimer();
        };

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
    }


    // Settings Methods
    openSettings() {
        document.getElementById('settingsModal').classList.remove('hidden');
        this.loadCurrentSettings();
    }

    closeSettings() {
        document.getElementById('settingsModal').classList.add('hidden');
    }

    loadCurrentSettings() {
        document.getElementById('languageSettingSelect').value = this.state.currentLanguage;
        document.getElementById('themeSettingSelect').value = this.state.settings.theme;
        document.getElementById('fontSizeSetting').value = this.state.settings.fontSize;
        document.getElementById('speechSpeedSetting').value = this.state.settings.speechSpeed;
        document.getElementById('autoPlayQuestions').checked = this.state.settings.autoPlayQuestions;
        document.getElementById('voiceCommandsEnabled').checked = this.state.settings.voiceCommandsEnabled;
        
        this.updateSliderDisplays();
    }

    saveSettings() {
        this.state.currentLanguage = document.getElementById('languageSettingSelect').value;
        this.state.settings.theme = document.getElementById('themeSettingSelect').value;
        this.state.settings.fontSize = parseInt(document.getElementById('fontSizeSetting').value);
        this.state.settings.speechSpeed = parseFloat(document.getElementById('speechSpeedSetting').value);
        this.state.settings.autoPlayQuestions = document.getElementById('autoPlayQuestions').checked;
        this.state.settings.voiceCommandsEnabled = document.getElementById('voiceCommandsEnabled').checked;
        
        this.applySettings();
        this.closeSettings();
        this.speak("Settings saved successfully");
    }

    applySettings() {
        // Apply theme
        document.documentElement.setAttribute('data-theme', this.state.settings.theme);
        
        // Apply font size
        document.documentElement.style.setProperty('--font-size-base', `${this.state.settings.fontSize}px`);
        
        // Update speech recognition language
        if (this.speechRecognition) {
            this.speechRecognition.lang = this.state.currentLanguage;
        }
    }

    updateFontSize(value) {
        document.getElementById('fontSizeValue').textContent = `${value}px`;
        const settingValue = document.getElementById('fontSizeSettingValue');
        if (settingValue) {
            settingValue.textContent = `${value}px`;
        }
    }

    updateSpeechSpeed(value) {
        document.getElementById('speechSpeedValue').textContent = `${value}x`;
        const settingValue = document.getElementById('speechSpeedSettingValue');
        if (settingValue) {
            settingValue.textContent = `${value}x`;
        }
    }

    updateSliderDisplays() {
        this.updateFontSize(document.getElementById('fontSizeSetting').value);
        this.updateSpeechSpeed(document.getElementById('speechSpeedSetting').value);
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
        
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        document.getElementById(`${tabName}Tab`).classList.add('active');
    }

    // Analytics Methods
    openAnalytics() {
        document.getElementById('analyticsModal').classList.remove('hidden');
        this.generateAnalyticsCharts();
    }

    closeAnalytics() {
        document.getElementById('analyticsModal').classList.add('hidden');
    }

    generateAnalyticsCharts() {
        this.generatePerformanceChart();
        this.generateDifficultyChart();
    }

    generatePerformanceChart() {
        const ctx = document.getElementById('performanceChart').getContext('2d');
        
        if (this.charts.performance) {
            this.charts.performance.destroy();
        }
        
        // Generate mock performance data
        const sessions = Array.from({length: 10}, (_, i) => i + 1);
        const scores = sessions.map(() => Math.floor(Math.random() * 40) + 60); // 60-100%
        
        // Add current session data
        if (this.state.sessionStats.total > 0) {
            const currentScore = Math.round((this.state.sessionStats.correct / this.state.sessionStats.total) * 100);
            scores[scores.length - 1] = currentScore;
        }
        
        this.charts.performance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: sessions.map(s => `Session ${s}`),
                datasets: [{
                    label: 'Performance Score (%)',
                    data: scores,
                    borderColor: '#1FB8CD',
                    backgroundColor: 'rgba(31, 184, 205, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    generateDifficultyChart() {
        const ctx = document.getElementById('difficultyChart').getContext('2d');
        
        if (this.charts.difficulty) {
            this.charts.difficulty.destroy();
        }
        
        // Generate mock difficulty performance data
        const difficultyData = this.applicationData.difficulty_levels.map(diff => {
            const baseScore = diff.level === 'easy' ? 85 : diff.level === 'medium' ? 75 : diff.level === 'hard' ? 65 : 55;
            return baseScore + Math.floor(Math.random() * 20) - 10;
        });
        
        this.charts.difficulty = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: this.applicationData.difficulty_levels.map(d => d.label),
                datasets: [{
                    data: difficultyData,
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    // Results Methods
    reviewMistakes() {
        const incorrectAnswers = this.state.userAnswers.filter(answer => !answer.correct);
        if (incorrectAnswers.length === 0) {
            this.speak("Congratulations! You didn't make any mistakes.");
            return;
        }
        
        this.speak(`You have ${incorrectAnswers.length} questions to review`);
        // Implementation would show a review interface
    }

    exportResults() {
        const results = {
            sessionDate: new Date().toISOString(),
            totalQuestions: this.state.sessionStats.total,
            correctAnswers: this.state.sessionStats.correct,
            percentage: Math.round((this.state.sessionStats.correct / this.state.sessionStats.total) * 100),
            averageConfidence: this.calculateAverageConfidence(),
            subject: this.state.selectedSubject,
            difficulty: this.state.selectedDifficulty,
            language: this.state.currentLanguage,
            answers: this.state.userAnswers,
            achievements: Array.from(this.state.unlockedAchievements)
        };
        
        const dataStr = JSON.stringify(results, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `question-session-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.speak("Results exported successfully");
    }

    startNewSession() {
        // Reset state
        this.state.currentQuestionIndex = 0;
        this.state.questions = [];
        this.state.userAnswers = [];
        this.state.sessionStats.correct = 0;
        this.state.sessionStats.total = 0;
        this.state.isSimplified = false;
        this.state.bookmarkedQuestions.clear();
        
        // Show selection screen
        document.getElementById('resultsSection').classList.add('hidden');
        document.getElementById('selectionSection').classList.remove('hidden');
        
        // Reset selections
        document.querySelectorAll('.subject-card, .difficulty-card').forEach(card => 
            card.classList.remove('selected')
        );
        this.state.selectedSubject = null;
        this.state.selectedDifficulty = null;
        this.updateStartButton();
        
        this.speak("Ready for a new session. Please select your preferences.");
    }

    // Utility Methods
    getDifficultyColor(difficulty) {
        const diffObj = this.applicationData.difficulty_levels.find(d => d.level === difficulty);
        return diffObj ? diffObj.color : '#666666';
    }

    getLocalizedText(key, ...args) {
        // Simple localization simulation
        const texts = {
            en: {
                language_selected: `Language set to {0}`,
                setup_complete: 'Setup completed successfully',
                welcome_message: 'Welcome to Smart Question Reader Pro. You can use voice commands or touch to interact.',
            },
            es: {
                language_selected: `Idioma establecido en {0}`,
                setup_complete: 'Configuración completada exitosamente',
                welcome_message: 'Bienvenido a Smart Question Reader Pro. Puedes usar comandos de voz o toque para interactuar.',
            }
        };
        
        const langTexts = texts[this.state.currentLanguage] || texts.en;
        let text = langTexts[key] || key;
        
        // Simple string formatting
        args.forEach((arg, index) => {
            text = text.replace(`{${index}}`, arg);
        });
        
        return text;
    }

    playSuccessSound() {
        const audio = document.getElementById('successSound');
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Could not play sound:', e));
        }
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    handleKeyboardShortcuts(event) {
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return; // Don't interfere with input fields
        }
        
        switch (event.key) {
            case 'ArrowRight':
                if (!document.getElementById('nextQuestionBtn').classList.contains('hidden')) {
                    this.nextQuestion();
                }
                break;
            case 'ArrowLeft':
                this.previousQuestion();
                break;
            case 'r':
                this.playCurrentQuestion();
                break;
            case 's':
                this.toggleSimplification();
                break;
            case ' ':
                event.preventDefault();
                this.toggleVoiceRecognition();
                break;
            case '1':
            case 'a':
                this.selectOption('A');
                break;
            case '2':
            case 'b':
                this.selectOption('B');
                break;
            case '3':
            case 'c':
                this.selectOption('C');
                break;
            case '4':
            case 'd':
                this.selectOption('D');
                break;
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SmartQuestionReader();
});