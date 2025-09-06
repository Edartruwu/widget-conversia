<<<<<<< HEAD
# Couch Widget Labs

A React application for testing and previewing widgets from different organizations using their unique IDs. This tool provides a clean testing environment that resets cache on each reload, ensuring fresh sessions for widget testing.

## 🚀 Features

- **Widget Testing**: Test widgets from different organizations by simply providing their ID
- **Fresh Sessions**: Cache is reset on every reload, ensuring clean testing environments
- **Simple Navigation**: Clean routing system with home page and widget preview pages
- **Modern Stack**: Built with React 19, TypeScript, and Vite for optimal performance

## 🛠️ Tech Stack

- **React 19** - Latest React with modern features
- **TypeScript** - Type-safe development
- **React Router v7** - Client-side routing
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful icons

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd couch-widget-v3
```

2. Install dependencies:
```bash
pnpm install
```

3. Start the development server:
```bash
pnpm run dev
```

## 🔧 Environment Variables
=======
# Conversia Widget v3

A powerful, embeddable chat widget that integrates with Conversia's Core AI to provide intelligent conversational experiences on any website.

## 🚀 Overview

Conversia Widget is a React-based web component that can be embedded into any website to provide AI-powered chat functionality. The widget uses Shadow DOM for style isolation and communicates directly with Conversia's Core AI backend.

## ✨ Features

- **Multiple Display Modes**: Full page, button overlay, or custom container
- **Shadow DOM Isolation**: Prevents style conflicts with host websites
- **Responsive Design**: Works seamlessly across all device sizes
- **Customizable Theming**: Configurable colors, agent photos, and branding
- **Smart Positioning**: Flexible button positioning options
- **URL Parameter Capture**: Automatically captures and uses URL parameters
- **Privacy Compliance**: Optional data policy acceptance flow

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Environment Variables
>>>>>>> 0cd57d7 (first commit)

Create a `.env` file in the root directory with the following variables:

```env
<<<<<<< HEAD
VITE_CONVERSIA_WIDGET_URL=https://conversia-cdn.ai
VITE_API_URL=https://conversia-sauce.ai
VITE_ENVIROMENT=local
```

### Variable Descriptions

- `VITE_CONVERSIA_WIDGET_URL` - CDN URL for widget assets
- `VITE_API_URL` - API endpoint for widget data and configuration
- `VITE_ENVIROMENT` - Environment setting (production/develop/local)

## 🎯 Usage

### Home Page
Navigate to the root path (`/`) to access the home page where you can start testing widgets.

### Widget Testing
Access widgets by navigating to `/widget/:id` where `:id` is the unique identifier of the organization's widget you want to test.

Example:
```
http://localhost:5173/widget/widget-id-123
```

### Cache Reset
The application automatically resets cache on each page reload, ensuring that every widget test session starts fresh without any cached data interference.

## 🚀 Available Scripts

- `pnpm run dev` - Start development server
- `pnpm run build` - Build for production


## 🔧 Configuration

The project uses:
- **Vite** for bundling and development
- **TypeScript** for type checking
- **ESLint** for code linting
- **Tailwind CSS** for styling
=======
VITE_ENV=local
VITE_API_URL=http://core-ai-link.conversia
VITE_STYLES_URL=your-styles-url-here
```

#### Environment Variables Description

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_ENV` | Environment mode (local/production) | `local` |
| `VITE_API_URL` | Conversia Core AI API endpoint | `http://core-ai-link.conversia` |
| `VITE_STYLES_URL` | URL for widget CSS styles | Custom styles URL |

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

```

## 📦 Usage

### Local Development

When `VITE_ENV=local`, the widget runs in standalone mode with demo configuration:

```typescript
// Automatically renders with demo config
<App
  widgetId="fb04da67-0144-402d-a58b-a50fa47eb381"
  orgUnitId="8c36eeae-3037-40a0-be5e-89f0f669654e"
  config={{
    agents: [{ name: "Sofía", imageUrl: "https://i.imgur.com/weP3kWE.png" }],
    baseColor: "#FF6421",
    displayMode: "button",
    // ... more config options
  }}
/>
```

### Production Integration

In production, the widget exposes a global function for integration:

```html
<!-- Include the widget script -->
<script src="path/to/conversia-widget.js"></script>

<!-- Initialize the widget -->
<script>
  window.loadChatWidget('your-widget-id', 'your-org-unit-id', {
    displayMode: 'button',
    agents: [
      {
        name: 'Assistant',
        imageUrl: 'https://example.com/agent.png'
      }
    ],
    baseColor: '#FF6421',
    buttonPosition: 'bottom-right',
    welcomeMessage: 'Hello! How can I help you today?',
    // ... more configuration options
  });
</script>
```

### Container Options

The widget can be embedded in specific containers:

1. **Full Page Container**: `#conversia-landing-page-container`
2. **Custom Div Container**: `#conversia-custom-div-container`
3. **Fallback**: Appends to `document.body`

## ⚙️ Configuration Options

### Display Modes

| Mode | Description |
|------|-------------|
| `full` | Takes up the entire page |
| `button` | Floating button with expandable chat |
| `custom` | Embedded in a custom container |

### Widget Configuration

```typescript
interface WidgetConfigProps {
  displayMode: "full" | "button" | "custom";
  
  // Widget Config
  agents: Agent[];
  welcomeMessage?: string;
  requireDataPolicyAcceptance?: boolean;
  policyTreatmentUrl?: string;
  chatDescription?: string;
  captureUrlParameters?: boolean;
  
  // Widget Theme
  baseColor?: string;
  chatBubbleColor?: string;
  showAgentPhoto?: boolean;
  textColor?: "black" | "white";
  
  // Widget Full Page
  captionWelcomeMessage?: string;
  backgroundImgUrl?: string;
  topQuestions?: string[];
  
  // Widget Button
  buttonPosition: "bottom-left" | "bottom-right";
  
  // Widget Custom
  customDivMaxHeight?: string;
}
```

### Agent Configuration

```typescript
interface Agent {
  name: string;
  imageUrl: string;
}
```

## 🎨 Styling

The widget uses:
- **Tailwind CSS** for styling
- **Google Fonts (Montserrat)** for typography
- **Shadow DOM** for style isolation
- **Tailwind CSS Animated** for animations

## 🔧 Dependencies

### Runtime Dependencies
- **React 19.0.0** - UI framework
- **Tailwind CSS 4.0.6** - Utility-first CSS framework
- **React Markdown 9.0.3** - Markdown rendering
- **React Responsive Carousel 3.2.23** - Carousel component
- **UUID 11.1.0** - Unique identifier generation

### Development Dependencies
- **TypeScript 5.7.2** - Type safety
- **Vite 6.1.0** - Build tool
- **ESLint 9.19.0** - Code linting

## 🌐 Integration with Conversia Core AI

The widget communicates with Conversia's Core AI through the configured API endpoint (`VITE_API_URL`). It handles:

- Chat message processing
- AI response generation
- Context management
- URL parameter integration

## 🛡️ Privacy & Compliance

- Optional data policy acceptance flow
- Configurable privacy policy URL
- URL parameter capture controls
- Shadow DOM for secure isolation

## 📱 Browser Support

The widget supports all modern browsers with ES6+ support:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+
>>>>>>> 0cd57d7 (first commit)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📄 License

<<<<<<< HEAD
This project is private and not publicly licensed.

---

**Note**: This is a development tool for testing widgets from different organizations. Each widget test session provides a clean environment with reset cache to ensure accurate testing results.
=======
This project is proprietary to Conversia.

## 📞 Support

For support and questions, contact the Conversia development team.

---

Built with ❤️ by the Conversia team
>>>>>>> 0cd57d7 (first commit)
