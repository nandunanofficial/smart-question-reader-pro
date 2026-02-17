# Contributing to Smart Question Reader Pro 🤝

Thank you for your interest in contributing to Smart Question Reader Pro! This document provides guidelines and information for contributors.

## 🎯 Our Mission

Smart Question Reader Pro is dedicated to making education accessible to everyone, especially visually impaired students. We believe in creating inclusive learning tools that leverage modern technology to break down barriers in education.

## 🚀 Getting Started

### Prerequisites
- Basic knowledge of HTML, CSS, and JavaScript
- Understanding of web accessibility (WCAG guidelines)
- Familiarity with Git and GitHub
- Modern web browser for testing

### Development Setup

1. **Fork the Repository**
   ```bash
   # Fork the repository on GitHub, then clone your fork
   git clone https://github.com/nandunanofficial/smart-question-reader-pro.git
   cd smart-question-reader-pro
   ```

2. **Add Upstream Remote**
   ```bash
   git remote add upstream https://github.com/nandunanofficial/smart-question-reader-pro.git
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Set Up Local Development Server**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Or using Node.js
   npx serve .
   ```

5. **Open in Browser**
   Navigate to `http://localhost:8000`

## 📋 How to Contribute

### Reporting Bugs 🐛

Before creating a bug report, please check existing issues to avoid duplicates.

**Bug Report Template:**
```markdown
## Bug Description
A clear and concise description of what the bug is.

## Steps to Reproduce
1. Go to '...'
2. Click on '....'
3. Scroll down to '....'
4. See error

## Expected Behavior
What you expected to happen.

## Actual Behavior
What actually happened.

## Screenshots
If applicable, add screenshots to help explain your problem.

## Environment
- OS: [e.g. Windows 10, macOS 12.0]
- Browser: [e.g. Chrome, Firefox, Safari]
- Browser Version: [e.g. 91.0.4472.124]
- Device: [e.g. Desktop, Mobile, Tablet]

## Additional Context
Add any other context about the problem here.
```

### Suggesting Features 💡

We welcome feature suggestions that align with our mission of accessibility and education.

**Feature Request Template:**
```markdown
## Feature Description
A clear and concise description of the feature you'd like to see added.

## Problem Statement
What problem does this feature solve? Who benefits from it?

## Proposed Solution
Describe how you envision this feature working.

## Alternatives Considered
Describe any alternative solutions or features you've considered.

## Additional Context
Add any other context, mockups, or examples about the feature request here.
```

### Code Contributions 👨‍💻

#### Areas Where We Need Help

1. **Accessibility Improvements**
   - Enhanced screen reader support
   - Better keyboard navigation
   - Additional accessibility themes
   - Voice command improvements

2. **Language Support**
   - Adding new languages
   - Improving translations
   - RTL language enhancements
   - Local voice command recognition

3. **Question Database**
   - Adding more sample questions
   - Expanding subject coverage
   - Difficulty level improvements
   - Question categorization

4. **Performance & Optimization**
   - Code optimization
   - Bundle size reduction
   - Loading time improvements
   - Memory usage optimization

5. **Testing & Quality Assurance**
   - Unit tests
   - Integration tests
   - Accessibility testing
   - Cross-browser compatibility

#### Coding Standards

1. **JavaScript Guidelines**
   ```javascript
   // Use ES6+ features
   const myVariable = 'value';
   
   // Use descriptive function names
   function handleVoiceCommand(command) {
       // Implementation
   }
   
   // Add JSDoc comments for complex functions
   /**
    * Processes voice commands and executes corresponding actions
    * @param {string} command - The voice command to process
    * @returns {boolean} - True if command was processed successfully
    */
   ```

2. **HTML Guidelines**
   ```html
   <!-- Use semantic HTML5 elements -->
   <main>
       <section aria-labelledby="questions-heading">
           <h2 id="questions-heading">Questions</h2>
           <!-- Content -->
       </section>
   </main>
   
   <!-- Include proper ARIA labels -->
   <button aria-label="Play question audio" class="btn">
       🔊 Play
   </button>
   ```

3. **CSS Guidelines**
   ```css
   /* Use CSS custom properties for theming */
   :root {
       --color-primary: #33808d;
       --font-size-base: 16px;
   }
   
   /* Follow BEM methodology */
   .question-card {
       /* Block styles */
   }
   
   .question-card__header {
       /* Element styles */
   }
   
   .question-card--highlighted {
       /* Modifier styles */
   }
   ```

#### Pull Request Process

1. **Before Submitting**
   - [ ] Test your changes thoroughly
   - [ ] Ensure accessibility compliance
   - [ ] Check cross-browser compatibility
   - [ ] Update documentation if needed
   - [ ] Add tests for new functionality

2. **Pull Request Template**
   ```markdown
   ## Description
   Brief description of changes made.

   ## Type of Change
   - [ ] Bug fix (non-breaking change that fixes an issue)
   - [ ] New feature (non-breaking change that adds functionality)
   - [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
   - [ ] Documentation update

   ## Testing
   - [ ] Tested on Chrome
   - [ ] Tested on Firefox
   - [ ] Tested on Safari
   - [ ] Tested with screen reader
   - [ ] Tested keyboard navigation

   ## Checklist
   - [ ] My code follows the style guidelines of this project
   - [ ] I have performed a self-review of my own code
   - [ ] I have commented my code, particularly in hard-to-understand areas
   - [ ] I have made corresponding changes to the documentation
   - [ ] My changes generate no new warnings
   - [ ] I have added tests that prove my fix is effective or that my feature works
   - [ ] New and existing unit tests pass locally with my changes
   - [ ] Any dependent changes have been merged and published
   ```

## 🎨 Design Guidelines

### Accessibility Requirements
- Follow WCAG 2.1 AA guidelines
- Ensure keyboard navigation for all interactive elements
- Provide appropriate ARIA labels and descriptions
- Maintain sufficient color contrast ratios
- Test with screen readers (JAWS, NVDA, VoiceOver)

### UI/UX Principles
- Keep the interface simple and intuitive
- Prioritize function over form
- Ensure responsive design for all devices
- Use consistent design patterns
- Provide clear feedback for user actions

## 🌍 Localization

### Adding New Languages

1. **Add Language Entry**
   ```javascript
   // In app.js
   {"code": "fr", "name": "Français", "flag": "🇫🇷", "rtl": false}
   ```

2. **Add Voice Commands**
   ```javascript
   // Add localized voice commands
   {"command": "question suivante", "action": "navigate_next", "language": "fr"}
   ```

3. **Test Voice Recognition**
   - Test voice commands in target language
   - Verify text-to-speech pronunciation
   - Check RTL support if applicable

## 🧪 Testing Guidelines

### Manual Testing Checklist
- [ ] All voice commands work correctly
- [ ] Keyboard navigation is complete
- [ ] Screen reader compatibility
- [ ] Mobile responsive design
- [ ] Theme switching functions
- [ ] Cross-browser compatibility

### Accessibility Testing Tools
- **axe DevTools**: Browser extension for accessibility testing
- **WAVE**: Web accessibility evaluation tool
- **Screen Readers**: NVDA, JAWS, VoiceOver
- **Keyboard Only**: Navigate using only keyboard

## 📝 Documentation

### Updating Documentation
- Keep README.md up to date with new features
- Update inline code comments
- Add examples for new functionality
- Document API changes

### Commit Messages
Follow conventional commit format:
```
type(scope): description

Examples:
feat(accessibility): add high contrast theme
fix(voice): resolve voice recognition timeout issue
docs(readme): update installation instructions
```

## 🤝 Community Guidelines

### Code of Conduct
- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Consider accessibility in all discussions
- Prioritize user needs, especially those with disabilities

### Getting Help
- Create an issue for questions or problems
- Join our discussions for general conversation
- Check existing documentation before asking
- Be patient with volunteer maintainers

## 🏆 Recognition

### Contributors
All contributors will be recognized in:
- README.md contributors section
- Release notes
- Special thanks in application about section

### Types of Contributions
- **Code**: Bug fixes, features, improvements
- **Documentation**: README, guides, API docs
- **Design**: UI/UX improvements, accessibility enhancements
- **Testing**: Bug reports, test cases, accessibility testing
- **Translation**: Language support, localization
- **Community**: Support, discussions, outreach

## 📬 Contact

- **Maintainer**: Nanda Kumar V
- **Email**: nandunan264@gmail.com
- **GitHub**: [@nandunanofficial](https://github.com/nandunanofficial)

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Smart Question Reader Pro and helping make education more accessible! 🎓✨
