# � Professional CV - Erick Lomelín

A modern, responsive CV built with **Tailwind CSS** featuring automated PDF generation capabilities. This project showcases a professional two-column layout with bilingual support (Spanish/English) and seamless PDF export functionality.

![CV Preview](https://img.shields.io/badge/CV-Professional-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![Puppeteer](https://img.shields.io/badge/Puppeteer-00C851?logo=puppeteer&logoColor=white)

## 🎯 Overview

This CV project is designed for **Product Engineers** and **Full-Stack Developers** who need a professional, print-ready resume that can be easily maintained and updated. The system includes:

- **Responsive Design**: Perfect rendering across all devices
- **Bilingual Support**: Complete Spanish and English versions
- **Automated PDF Generation**: High-quality PDF export with precise formatting
- **Modern Stack**: Built with industry-standard technologies
- **Professional Layout**: Two-column design optimized for readability

## 🛠 Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **Tailwind CSS** - Utility-first styling framework
- **Font Awesome** - Professional icons
- **Inter Font** - Modern typography

### Backend & Automation
- **Node.js** - Runtime environment
- **Express** - Web framework for serving static files
- **Puppeteer** - Headless browser for PDF generation

### Build Tools
- **NPM** - Package management
- **Git** - Version control

## 📁 Project Structure

```
cv/
├── assets/
│   └── images/
│       ├── erickL.jpg          # Profile photo
│       └── QR.png              # Portfolio QR code
├── index.html                  # Spanish CV version
├── index_english_version.html  # English CV version
├── generate-pdf.js             # Spanish PDF generator
├── generate-pdf-english.js     # English PDF generator
├── package.json               # Dependencies
├── .gitignore                 # Git exclusions
└── README.md                  # This file
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v18+ recommended)
- **NPM** or **Yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cv
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **View the CV locally**
   
   Open `index.html` or `index_english_version.html` directly in your browser, or serve via a local server:
   ```bash
   # Using Node.js
   npx http-server
   
   # Using Python
   python -m http.server 8000
   
   # Using PHP
   php -S localhost:8000
   ```

## 📄 PDF Generation

The project includes automated PDF generation scripts that create print-ready documents with precise formatting.

### Generate Spanish CV PDF
```bash
node generate-pdf.js
```
**Output:** `Erick_Lomelin_CV.pdf`

### Generate English CV PDF
```bash
node generate-pdf-english.js
```
**Output:** `Erick_Lomelin_Resume.pdf`

### PDF Features
- **Optimized Dimensions**: Custom width/height for professional appearance
- **Print-Ready Quality**: High-resolution output suitable for printing
- **Background Preservation**: Full design fidelity including colors and gradients
- **Zero Margins**: Edge-to-edge professional layout
- **Automated Cleanup**: Removes unwanted whitespace and empty elements

## 🎨 Design Features

### Layout Architecture
- **Two-Column Design**: 30% dark sidebar + 70% white content area
- **Professional Hierarchy**: Clear visual separation of content sections
- **Responsive Breakpoints**: Mobile-first approach with desktop optimization

### Content Sections
- **Professional Profile**: Executive summary and value proposition
- **Contact Information**: Email, phone, location with interactive elements
- **Technology Stack**: Categorized skill showcase
- **Professional Experience**: Detailed work history with achievements
- **Education**: Academic background
- **Languages**: Proficiency levels with certifications
- **Portfolio**: QR code integration for easy access

### Visual Elements
- **Modern Typography**: Inter font family for professional appearance
- **Consistent Color Palette**: Dark sidebar with carefully chosen accent colors
- **Professional Icons**: Font Awesome integration
- **Strategic Spacing**: Optimized white space for readability

## 🌐 Bilingual Support

The project maintains complete feature parity across both languages:

| Feature | Spanish | English |
|---------|---------|---------|
| CV File | `index.html` | `index_english_version.html` |
| PDF Generator | `generate-pdf.js` | `generate-pdf-english.js` |
| Output PDF | `Erick_Lomelin_CV.pdf` | `Erick_Lomelin_Resume.pdf` |
| Content Accuracy | ✅ Native | ✅ Professional Translation |

## 💼 Professional Features

### Product Engineer Focus
- **End-to-End Solutions**: Highlights full-stack capabilities
- **Technology Diversity**: Comprehensive skill showcase
- **Project Impact**: Quantified achievements and results
- **Industry Experience**: Manufacturing to software engineering transition

### Hiring Manager Optimized
- **ATS-Friendly**: Clean HTML structure for parsing
- **Scannable Format**: Clear hierarchy and bullet points
- **Contact Accessibility**: Direct links for easy communication
- **Portfolio Integration**: QR code for immediate work samples

## 🔧 Development

### File Editing
- **HTML Structure**: Modify content in respective HTML files
- **PDF Configuration**: Adjust dimensions and formatting in generator scripts
- **Styling**: Tailwind classes for rapid design changes

### PDF Customization
The PDF generators include several customizable parameters:

```javascript
// PDF Configuration Options
await page.pdf({
  path: 'output-filename.pdf',
  height: '1754px',        // Custom height
  width: '1050px',         // Custom width  
  printBackground: true,   // Include colors/gradients
  margin: {               // Zero margins for edge-to-edge
    top: '0px',
    right: '0px', 
    bottom: '0px',
    left: '0px'
  }
});
```

## 📊 Performance

- **Load Time**: < 2s (local assets)
- **PDF Generation**: ~3-5s (automated)
- **Mobile Performance**: Optimized responsive design
- **Print Quality**: 300 DPI equivalent output

## 🔒 Security & Privacy

- **No External Data**: All content stored locally
- **Asset Protection**: `.gitignore` configured for sensitive files
- **Clean Repository**: No personal photos or sensitive data in version control

## 🛡 License

This project is proprietary and confidential. All rights reserved.

---

## 👨‍💻 About

**Created by Erick Lomelín**  
Product Engineer | Full-Stack Developer

📧 contacto@ericklomelin.com  
🌐 [ericklomelin.com](https://www.ericklomelin.com)  
📍 San Luis Potosí, México

---

*Professional CV System v1.0 - Built with precision for impact* ⚡

## What’s inside
- `index.html` (and `index_english_version.html`): resume template(s)
- `generate-pdf.js`: Node script that serves the HTML and prints to PDF with strict height/width
- Express static server for easy local preview

## Run locally
```bash
npm i

# Para generar el PDF en español
node generate-pdf.js

# Para generar el PDF en inglés  
node generate-pdf-english.js

# Para visualizar los HTML directamente, abre los archivos en el navegador


