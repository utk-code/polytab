# ⚡ Poly Tabs

A beautiful, customizable browser start page with productivity features. Transform your new tab into a powerful dashboard with shortcuts, tasks, bookmarks, and stunning backgrounds.

![Poly Tabs Banner](https://img.shields.io/badge/version-1.0.0-blue) ![License](https://img.shields.io/badge/license-MIT-green)
<img width="1827" height="1080" alt="image" src="https://github.com/user-attachments/assets/46f40cc9-5e84-4c7e-8c31-68631cf719b7" />
<img width="1805" height="954" alt="image" src="https://github.com/user-attachments/assets/47c2d0e0-207a-407b-ad85-6d9430af1148" />


## ✨ Features

### 🚀 Quick Shortcuts
- Add custom shortcuts with emoji icons
- Quick access to your favorite websites
- Clean, organized grid layout
- Easy delete on hover

### ✓ Tasks & Deadlines
- Create tasks with optional deadlines
- Visual deadline indicators (urgent, soon, normal)
- Mark tasks as complete with satisfying checkboxes
- Automatic overdue detection
- Time remaining countdown

### 📚 Bookmarks
- Organize your important links
- Clean, minimal interface
- Quick add/delete functionality
- Opens in new tabs for convenience

### 🎨 Customizable Backgrounds
- **12 Beautiful Gradient Presets** - Handpicked color combinations
- **Custom Background Gallery** - Upload your own images
- **Multiple Custom Backgrounds** - Save and switch between your uploads
- **Easy Management** - Delete unwanted backgrounds with one click
- **True Colors** - No tint overlay on custom images
- **Persistent Storage** - Your choice saves across sessions

### ⏰ Live Clock & Date
- Real-time clock display (24-hour format)
- Full date with day of the week
- Always visible in the header

### 💾 Local Storage
- All data saved locally in your browser
- No server, no account needed
- Complete privacy
- Instant sync across sessions
- Works offline

## 🚀 Quick Start

### Installation

1. **Download the files:**
   ```bash
   git clone https://github.com/yourusername/poly-tabs.git
   cd poly-tabs
   ```

2. **Open in browser:**
   - Simply open `index.html` in your web browser
   - Or set it as your browser's home page

### Set as Browser Start Page

#### Chrome/Edge
1. Go to Settings → Appearance
2. Enable "Show home button"
3. Select "Enter custom web address"
4. Enter the file path: `file:///path/to/poly-tabs/index.html`
5. Go to Settings → On startup
6. Select "Open a specific page or set of pages"
7. Add the same file path

#### Firefox
1. Go to Settings → Home
2. Under "Homepage and new windows", select "Custom URLs"
3. Enter the file path: `file:///path/to/poly-tabs/index.html`

#### Safari
1. Go to Preferences → General
2. Set "Homepage" to the file path
3. Set "New windows open with" to Homepage
4. Set "New tabs open with" to Homepage

## 📖 Usage Guide

### Adding Shortcuts
1. Click the **"+"** button in the shortcuts panel
2. Enter a name, URL, and emoji icon
3. Click **"Add Shortcut"**
4. Hover over shortcuts to see the delete button (×)

### Managing Tasks
1. Type your task in the input field
2. (Optional) Set a deadline using the date-time picker
3. Click **"+"** to add
4. Click the checkbox to mark complete
5. Click **"×"** to delete

**Deadline Colors:**
- 🔴 **Red (Urgent)**: Less than 24 hours or overdue
- 🟡 **Yellow (Soon)**: 1-3 days remaining
- ⚪ **White (Normal)**: More than 3 days

### Adding Bookmarks
1. Enter a name and URL
2. Click **"+"** to save
3. Click on bookmarks to open in a new tab
4. Hover to see the delete button (×)

### Customizing Backgrounds

#### Using Gradient Presets
1. Click **"⚙️ Settings"** in the header
2. Choose from 12 beautiful gradient options
3. Click **"Done"**

#### Uploading Custom Backgrounds
1. Click **"⚙️ Settings"**
2. Click **"📁 Choose Image"**
3. Select an image (max 2MB recommended)
4. Your image appears in the palette
5. Click any custom background to activate it
6. Hover over custom backgrounds to see the delete button (×)
7. Click **"Done"** to save

**Tips:**
- Use high-resolution images (1920x1080 or higher)
- Keep file sizes under 2MB for best performance
- Images are stored in your browser's localStorage
- Custom backgrounds show their true colors (no tint overlay)

## 🛠️ Technical Details

### Built With
- **Pure HTML5** - Semantic markup
- **Pure CSS3** - Modern styling with glassmorphism effects
- **Vanilla JavaScript** - No frameworks, no dependencies
- **localStorage API** - Client-side data persistence

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+
- ✅ Opera 76+

### File Structure
```
poly-tabs/
├── index.html          # Main HTML structure
├── script.js           # All JavaScript functionality
└── README.md          # Documentation
```

### Data Storage
All data is stored in your browser's `localStorage`:
- `shortcuts` - Your custom shortcuts
- `todos` - Tasks and deadlines
- `bookmarks` - Saved links
- `background` - Selected gradient number
- `customBgImage` - Currently active custom background
- `customBackgrounds` - Array of all uploaded backgrounds

## ⚙️ Optimization Tips

### Display Settings
**Try adjusting your browser zoom for the best experience:**

- **90-95% zoom** - Great for larger screens (1440p, 4K)
- **100% zoom** - Perfect for standard 1080p displays
- **110-125% zoom** - Better for smaller screens or high DPI displays

**To adjust zoom:**
- **Windows/Linux**: `Ctrl + Plus/Minus` or `Ctrl + Mouse Wheel`
- **Mac**: `Cmd + Plus/Minus` or `Cmd + Mouse Wheel`
- **Reset zoom**: `Ctrl/Cmd + 0`

### Performance Tips
1. **Image Size**: Keep custom backgrounds under 2MB
2. **Image Resolution**: 1920x1080 works great for most screens
3. **Storage**: Clear old custom backgrounds you don't use
4. **Browser**: Use hardware acceleration for smoother animations

## 🐛 Troubleshooting

### ⚠️ Extension Errors (Can Be Safely Ignored!)
If you see errors like **"Cannot read property 'sync' of undefined"** or **"chrome.storage is not defined"** in the browser console:

**✅ This is completely normal and can be safely ignored!** 

These errors appear because the original code was designed for Chrome extensions but has been converted to work as a standalone webpage. The functionality works perfectly with localStorage instead. You can safely ignore these console warnings - they don't affect the app at all!

### Background Not Saving
- **Check localStorage**: Make sure your browser allows localStorage
- **File size**: Images over 2-5MB might fail to save
- **Try smaller image**: Compress your image before uploading
- **Private mode**: localStorage doesn't persist in incognito/private browsing

### Data Not Persisting
- **Check browser settings**: Ensure cookies/site data is allowed
- **Storage quota**: Clear some browser data if storage is full
- **Different browser**: Each browser has its own localStorage

### Layout Issues
- **Zoom level**: Try adjusting browser zoom (see Optimization Tips above)
- **Window size**: Resize browser window for responsive layout
- **Clear cache**: Hard refresh with `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

### Custom Background Appears Tinted
- **This is fixed!** The latest version removes the tint overlay from custom backgrounds
- **If still tinted**: Make sure you're using the latest version of both files

## 🎨 Customization

### Changing Gradient Colors
Edit the CSS variables in `index.html`:
```css
:root {
  --bg-gradient-1: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  --bg-gradient-2: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  /* Add more gradients... */
}
```

### Modifying Glass Effect
Adjust the glassmorphism blur and transparency:
```css
.panel {
  backdrop-filter: blur(16px);  /* Adjust blur amount */
  background: rgba(17, 25, 40, 0.75);  /* Adjust transparency */
}
```

### Changing Accent Colors
Update the accent color scheme:
```css
:root {
  --accent: #818cf8;  /* Main accent color */
  --accent-hover: #a5b4fc;  /* Hover state */
}
```

## 📝 Features Roadmap

- [ ] Weather widget integration
- [ ] Notes section with rich text
- [ ] Search bar with custom search engine
- [ ] Import/Export settings
- [ ] Dark/Light mode toggle
- [ ] Keyboard shortcuts
- [ ] Pomodoro timer
- [ ] Quote of the day
- [ ] Custom fonts
- [ ] Background slideshow

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create your feature branch**: `git checkout -b feature/AmazingFeature`
3. **Commit your changes**: `git commit -m 'Add some AmazingFeature'`
4. **Push to the branch**: `git push origin feature/AmazingFeature`
5. **Open a Pull Request**

### Development Guidelines
- Keep code clean and readable
- Test on multiple browsers
- Maintain the minimalist design aesthetic
- No external dependencies (keep it vanilla!)
- Comment complex functionality

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- **Browser and version**
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)

## 👨‍💻 Author

Created by **[@utk-code](https://github.com/utk-code)**

## 🌟 Acknowledgments

- Inspired by modern browser start pages
- Gradient colors from [uiGradients](https://uigradients.com/)
- Glassmorphism design trend
- The amazing open-source community

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/utk-code/poly-tabs/issues)
- **Discussions**: [GitHub Discussions](https://github.com/utk-code/poly-tabs/discussions)

---

<div align="center">

### ⭐ Star this repo if you find it useful!

Made with ❤️ by [@utk-code](https://github.com/utk-code)

**[⬆ Back to Top](#-poly-tabs)**

</div>
