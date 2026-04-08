# 🌄 Kalenjin Translator

<div align="center">
  <img src="https://img.shields.io/badge/Kalenjin-Language-8B4513?style=for-the-badge&logo=book&logoColor=white" alt="Kalenjin Language" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
</div>

<p align="center">
  <em>"Preserving the language of the Rift Valley"</em>
</p>

<p align="center">
  A culturally-inspired web application bridging English and Kalenjin dialects through technology and tradition.
</p>

## ✨ What Makes This Special

Unlike generic translation tools, **Kalenjin Translator** celebrates the rich linguistic diversity of the Kalenjin people. Built with cultural authenticity, it features:

- 🎨 **Authentic Design**: Inspired by traditional Kalenjin beadwork with chevron patterns and earth-tone color palettes
- 🏔️ **Dialect Diversity**: Supports 6 major Kalenjin dialects (Nandi, Kipsigis, Tugen, Pokot, Marakwet, Sabaot)
- 🔄 **True Bidirectional**: Seamlessly translate English ↔ Kalenjin with dialect-specific variations
- 📚 **Living Dictionary**: Community-driven vocabulary that grows with user contributions
- 🎯 **Contextual Accuracy**: Translations consider cultural context and regional variations

## 🌟 Key Features

### 🗣️ Multi-Dialect Translation
```text
English: "Hello, how are you?"
Nandi:   "Sasa, i njô?"
Kipsigis: "Sasa, i njô?"
Tugen:   "Kóó, i njô?"
```

### 📖 Interactive Phrasebook
Browse categorized phrases for real-world situations:
- **Greetings & Courtesy** 🤝
- **Family Relationships** 👨‍👩‍👧‍👦
- **Numbers & Counting** 🔢
- **Food & Hospitality** 🍲
- **Nature & Environment** 🌿
- **Travel & Directions** 🗺️
- **Colors & Descriptions** 🎨
- **Emotions & Feelings** 💭

### 🔍 Smart Dictionary Search
- Real-time search across 1000+ entries
- Dialect-specific variations
- User-contributed additions
- Synonym support

### 🎨 Cultural Design System
- **Color Palette**: Deep terracotta (#C1440E), warm ochre (#E8A838), creamy ivory (#FAF3E0)
- **Typography**: Georgia serif for branding, system fonts for UI
- **Patterns**: Subtle geometric chevrons inspired by traditional Kalenjin art
- **Responsive**: Seamless experience from mobile to desktop

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/yourusername/kalenjin-translator.git
cd kalenjin-translator

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` and start exploring the Kalenjin language!

## 📱 Usage Examples

### Basic Translation
1. Select your preferred dialect from the dropdown
2. Choose translation direction (English → Kalenjin or Kalenjin → English)
3. Type or paste your text
4. Copy the result with one click

### Phrasebook Exploration
1. Switch to the "Phrasebook" tab
2. Browse categories like "Greetings", "Food", or "Travel"
3. Click any phrase to instantly translate it
4. Learn pronunciation and cultural context

### Dictionary Search
1. Use the search bar below the translator
2. Find specific words or browse the complete dictionary
3. See dialect variations side-by-side

## 🛠️ Tech Stack

**Frontend Framework**
- ⚛️ React 18 with TypeScript
- ⚡ Vite for lightning-fast development
- 🧭 React Router for navigation

**UI & Styling**
- 🎨 Tailwind CSS for utility-first styling
- 🧩 shadcn/ui for beautiful, accessible components
- 🌙 next-themes for dark/light mode support

**Data & Logic**
- 📊 TanStack Query for state management
- 📝 React Hook Form for form handling
- 🔍 Custom translation engine with dialect mapping

**Development Tools**
- 🧪 Vitest for testing
- 🎯 ESLint for code quality
- 📦 TypeScript for type safety

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── PhrasebookPage.tsx
│   └── ...
├── data/               # Dictionary and translation data
│   ├── dictionary.ts   # Core vocabulary database
│   └── userDictionary.ts # User contributions
├── hooks/              # Custom React hooks
├── lib/                # Core utilities
│   └── translate.ts    # Translation engine
├── pages/              # Route components
└── test/               # Test suite
```

## 🌍 Cultural Impact

The Kalenjin language family is spoken by approximately 6 million people across Kenya's Rift Valley and surrounding regions. This translator serves as both a practical tool and a preservation effort for:

- **Language Revitalization**: Making Kalenjin accessible to younger generations
- **Cultural Preservation**: Maintaining dialectal diversity in the digital age
- **Educational Outreach**: Supporting language learning and cultural education
- **Community Building**: Connecting Kalenjin speakers worldwide

## 🤝 Contributing

We welcome contributions from native speakers, linguists, and developers!

### Ways to Contribute
- **Vocabulary**: Add new words, phrases, or dialect variations
- **Code**: Improve translation algorithms or UI/UX
- **Design**: Enhance cultural authenticity
- **Testing**: Help ensure accuracy across dialects

### Adding Dictionary Entries
```typescript
{
  english: "sunrise",
  kalenjin: "kipkoimet",
  category: "nature",
  dialectOverrides: {
    kipsigis: "kipkoimet",
    tugen: "kipkoimiet"
  }
}
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Kalenjin Language Experts**: For providing authentic translations and cultural guidance
- **Open Source Community**: For the amazing tools that made this possible
- **Cultural Preservationists**: For their dedication to keeping indigenous languages alive

---

<div align="center">
  <p><strong>Built with ❤️ for the Kalenjin community</strong></p>
  <p><em>Translating words, preserving culture, connecting generations</em></p>
</div>
