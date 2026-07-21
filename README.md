# 🚀 Angular + .NET Core + Electron Boilerplate

[![Angular](https://img.shields.io/badge/Angular-21-red?logo=angular&logoColor=white)](https://angular.io/)
[![.NET Core](https://img.shields.io/badge/.NET%20Core-9.0-blue?logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![Electron](https://img.shields.io/badge/Electron-43-green?logo=electron&logoColor=white)](https://www.electronjs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

**A minimal, production-ready boilerplate for building cross-platform desktop applications using Angular, .NET Core, and Electron.**

---

## 🎯 Purpose

This boilerplate serves as a clean foundation for developers who want to build desktop applications using modern web technologies. It combines the power of:

- **Angular 21** for a reactive and component-based UI
- **.NET Core 9** for a robust and high-performance backend API
- **Electron 43** for cross-platform desktop distribution
- **Electron.NET** for seamless .NET-Desktop integration

Zero bloat, just the essentials — start building your app immediately!

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| ✅ **Angular 21** | Latest Angular with standalone components support |
| ✅ **.NET Core 9** | Minimal API with OpenAPI/Swagger support |
| ✅ **Electron 43** | Latest Electron for desktop packaging |
| ✅ **Cross-platform** | Windows, macOS, and Linux support |
| ✅ **Hot Reload** | Development server with live reload |
| ✅ **Production Builds** | Optimized builds for distribution |
| ✅ **TypeScript** | Fully typed frontend and backend |
| ✅ **SCSS Support** | Modern styling with SCSS |

---

## 🧱 Project Structure

```
AngularWithNETCoreANDElectron/
├── client/                     # Angular Frontend
│   ├── src/
│   │   ├── app/               # Angular components
│   │   │   ├── app.ts
│   │   │   ├── app-module.ts
│   │   │   └── app-routing-module.ts
│   │   ├── index.html         # Entry HTML
│   │   ├── main.ts            # Angular bootstrap
│   │   └── styles.scss        # Global styles
│   ├── angular.json           # Angular CLI config
│   ├── package.json           # NPM dependencies
│   └── tsconfig.json          # TypeScript config
│
├── server/                     # .NET Core Backend
│   ├── Program.cs             # Minimal API entry point
│   ├── server.csproj          # .NET project file
│   ├── appsettings.json       # Configuration
│   └── Properties/
│
├── electron/                   # Electron Main Process
│   ├── main.js                # Electron main entry
│   └── preload.js             # Preload script for IPC
│
└── README.md                  # This file
```

---

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [.NET Core SDK](https://dotnet.microsoft.com/download) (v9.0+)
- [Git](https://git-scm.com/)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/angular-dotnet-electron-boilerplate.git
cd angular-dotnet-electron-boilerplate

# Install frontend dependencies
cd client
npm install

# Restore .NET dependencies
cd ../server
dotnet restore

# Return to root
cd ..
```

### Development

```bash
# From the client folder
npm run electron:serve
```

This will:
1. Start Angular development server (port 4200)
2. Launch Electron desktop application
3. Auto-reload on code changes

### Build for Production

```bash
# Build the complete application
cd client
npm run electron:build
```

This generates a distributable installer in the `dist/` folder.

---

## 📦 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Angular dev server only |
| `npm run build` | Build Angular application |
| `npm run electron:serve` | Start Electron with Angular dev server |
| `npm run server:build` | Build .NET Core API for production |
| `npm run electron:build` | Full production build with installer |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 21 | Frontend Framework |
| .NET Core | 9.0 | Backend API |
| Electron | 43 | Desktop Wrapper |
| Electron.NET | Latest | .NET-Electron Bridge |
| TypeScript | 5.9 | Type Safety |
| SCSS | - | Styling |

---

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Angular port
NG_PORT=4200

# .NET API port
DOTNET_PORT=5000
```

### Electron Configuration

Modify `electron.manifest.json` to customize Electron behavior:

```json
{
  "ElectronSettings": {
    "CustomSchemeHandlers": [
      {
        "Scheme": "app",
        "HandlerType": "Folder",
        "HandlerLocation": "./client/dist"
      }
    ],
    "Environment": "development"
  }
}
```

---

## 🏗️ Building for Different Platforms

```bash
# Windows
npm run electron:build -- --win

# macOS
npm run electron:build -- --mac

# Linux
npm run electron:build -- --linux
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [ElectronNET](https://github.com/ElectronNET/ElectronNET) for .NET-Desktop integration
- [Angular Team](https://angular.dev/) for an amazing framework
- [.NET Team](https://dotnet.microsoft.com/) for a powerful backend

---

**Made with ❤️ by [Pablo Gimenez]**
