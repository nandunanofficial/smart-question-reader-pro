# Smart Question Reader Pro 🎓

<div align="center">

![Smart Question Reader Pro](https://img.shields.io/badge/Smart-Question%20Reader%20Pro-blue?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/Accessibility-First-green?style=for-the-badge)
![Voice Control](https://img.shields.io/badge/Voice-Controlled-orange?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-purple?style=for-the-badge)

*An advanced accessibility tool for visually impaired students to interact with exam questions through voice commands and AI assistance*

[🚀 Live Demo](#) | [📖 Documentation](#documentation) | [🤝 Contributing](CONTRIBUTING.md) | [🐛 Issues](https://github.com/nandunanofficial/smart-question-reader-pro/issues)

</div>

## ✨ Features

### 🎯 Core Functionality
- **Multi-language Support**: 9 languages including English, Spanish, French, German, Hindi, Tamil, Arabic, Chinese, and Japanese
- **Voice Command Control**: Navigate questions using natural voice commands
- **Text-to-Speech**: Natural voice reading of questions and explanations
- **Question Simplification**: AI-powered simplification of complex questions
- **Image OCR Support**: Upload and process question images using OCR technology

### 🎨 Accessibility Features
- **Multiple Themes**: High contrast, dark mode, colorblind-friendly, and sepia themes
- **Adjustable Font Sizes**: Customizable text sizing for better readability
- **RTL Support**: Right-to-left language support for Arabic and Hebrew
- **Keyboard Navigation**: Full keyboard accessibility support
- **Screen Reader Compatible**: Optimized for screen readers

### 📊 Learning Analytics
- **Performance Tracking**: Detailed analytics of student progress
- **Achievement System**: Gamified learning with badges and rewards
- **Difficulty Progression**: Track performance across different difficulty levels
- **Personalized Recommendations**: AI-driven learning suggestions

### 🎮 Interactive Features
- **Multiple Question Types**: Support for multiple choice, true/false, and open-ended questions
- **Real-time Feedback**: Instant confidence scoring and explanations
- **Bookmark System**: Save important questions for later review
- **Session Management**: Organized question sessions with progress tracking

## 🚀 Quick Start

### Prerequisites
- Modern web browser with JavaScript support
- Microphone access (for voice commands)
- Internet connection (for CDN resources)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nandunanofficial/smart-question-reader-pro.git
   cd smart-question-reader-pro
   ```

2. **Serve the application**
   
   **Option A: Using Python**
   ```bash
   python -m http.server 8000
   ```
   
   **Option B: Using Node.js**
   ```bash
   npx serve .
   ```
   
   **Option C: Using Live Server (VS Code)**
   - Install the "Live Server" extension
   - Right-click `index.html` and select "Open with Live Server"

3. **Open in browser**
   Navigate to `http://localhost:8000`

### First-Time Setup
1. Select your preferred language during setup
2. Configure accessibility preferences (theme, font size, speech speed)
3. Complete the interactive tutorial
4. Start learning! 🎉

## 📖 Usage Guide

### Voice Commands
The application responds to natural voice commands:

| Command | Action |
|---------|--------|
| "Next question" | Move to the next question |
| "Previous question" | Go back to the previous question |
| "Repeat question" | Read the current question again |
| "Simplify question" | Switch to simplified version |
| "Answer A/B/C/D" | Select the corresponding option |
| "Submit" | Submit the current answer |
| "Bookmark question" | Save current question as favorite |
| "Show settings" | Open the settings panel |

### Supported Subjects
- 📊 **Mathematics**: Algebra, Geometry, Calculus, Statistics
- 🔬 **Science**: Physics, Chemistry, Biology, Earth Science
- 📚 **Language Arts**: Grammar, Literature, Writing, Reading Comprehension
- 🏛️ **History**: World History, Modern History, Ancient Civilizations
- 🌍 **Geography**: Physical Geography, Human Geography, Countries & Capitals

### Difficulty Levels
- 🟢 **Easy**: Basic concepts and simple questions
- 🟡 **Medium**: Moderate complexity requiring some analysis
- 🔴 **Hard**: Advanced concepts requiring deep understanding
- 🟣 **Expert**: Complex multi-step problems

## 🏗️ Architecture

### Technology Stack
- **Frontend**: Vanilla JavaScript (ES6+), HTML5, CSS3
- **Styling**: CSS Custom Properties, Flexbox, Grid
- **Speech APIs**: Web Speech API (Speech Synthesis & Recognition)
- **Charts**: Chart.js for analytics visualization
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation

### Project Structure
```
smart-question-reader-pro/
├── index.html          # Main application HTML
├── app.js             # Core application logic
├── style.css          # Comprehensive styling
├── README.md          # This file
├── CONTRIBUTING.md    # Contribution guidelines
└── LICENSE            # MIT License
```

### Key Components
- **SmartQuestionReader Class**: Main application controller
- **Voice Recognition**: Speech-to-text functionality
- **Text-to-Speech**: Natural voice synthesis
- **Question Engine**: Question management and processing
- **Analytics System**: Performance tracking and visualization
- **Settings Manager**: User preferences and accessibility options

## 🎨 Customization

### Adding New Languages
1. Add language entry to `applicationData.languages` in `app.js`
2. Update language selection UI
3. Add localized text strings
4. Test voice recognition compatibility

### Creating Custom Themes
1. Define theme colors in CSS custom properties
2. Add theme to `applicationData.accessibility_themes`
3. Update theme selection UI
4. Test accessibility compliance

### Adding Question Types
1. Extend question data structure in `applicationData.sample_questions`
2. Update question rendering logic
3. Add corresponding voice commands
4. Test with accessibility tools

## 🔧 Configuration

### Environment Variables
The application uses client-side configuration. Key settings are stored in the `state` object:

```javascript
state: {
    currentLanguage: 'en',
    selectedSubject: null,
    selectedDifficulty: null,
    settings: {
        theme: 'default',
        fontSize: 16,
        speechSpeed: 1.0,
        autoPlayQuestions: true,
        voiceCommandsEnabled: true,
        hapticFeedback: false
    }
}
```

### Browser Compatibility
| Browser | Version | Voice Recognition | Text-to-Speech |
|---------|---------|-------------------|----------------|
| Chrome | 70+ | ✅ Full Support | ✅ Full Support |
| Firefox | 65+ | ⚠️ Limited | ✅ Full Support |
| Safari | 12+ | ⚠️ Limited | ✅ Full Support |
| Edge | 79+ | ✅ Full Support | ✅ Full Support |

## 🧪 Testing

### Manual Testing Checklist
- [ ] Voice commands work in all supported languages
- [ ] Theme switching functions correctly
- [ ] Keyboard navigation is complete
- [ ] Screen reader compatibility
- [ ] Mobile responsive design
- [ ] Image upload and OCR processing
- [ ] Analytics charts render correctly
- [ ] Settings persistence

### Automated Testing
Currently, the application relies on manual testing. Future plans include:
- Unit tests with Jest
- E2E tests with Playwright
- Accessibility testing with axe-core
- Voice command testing automation

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Test thoroughly across different browsers and devices
5. Submit a pull request

### Code Style
- Use ES6+ JavaScript features
- Follow semantic HTML5 practices
- Use CSS custom properties for theming
- Maintain accessibility standards (WCAG 2.1 AA)
- Add comments for complex logic

## 📝 Roadmap

### Version 2.0 (Planned)
- [ ] Backend integration for user accounts
- [ ] Cloud-based question database
- [ ] Advanced AI question generation
- [ ] Real-time collaboration features
- [ ] Mobile app development

### Version 1.5 (In Progress)
- [ ] Enhanced OCR capabilities
- [ ] More voice command variations
- [ ] Additional accessibility themes
- [ ] Performance optimizations

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Web Speech API** - For voice recognition and synthesis capabilities
- **Chart.js** - For beautiful analytics visualizations
- **Accessibility Community** - For guidelines and best practices
- **Open Source Contributors** - For making education more accessible

## 📞 Support

- 📧 **Email**: nandunan264@gmail.com
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/nandunanofficial/smart-question-reader-pro/issues)
- 💡 **Feature Requests**: [GitHub Discussions](https://github.com/nandunanofficial/smart-question-reader-pro/discussions)
- 📖 **Documentation**: [Wiki](https://github.com/nandunanofficial/smart-question-reader-pro/wiki)

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nandunanofficial/smart-question-reader-pro&type=Date)](https://star-history.com/#nandunanofficial/smart-question-reader-pro&Date)

---

<div align="center">

**Made with ❤️ by [Nanda Kumar V](https://github.com/nandunanofficial) for accessible education**

[⬆ Back to Top](#smart-question-reader-pro-)

</div>
