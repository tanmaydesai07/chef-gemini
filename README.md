# 🍳 Chef Gemini - AI Cooking Assistant

A hackathon project that combines AI-powered cooking assistance with instant grocery delivery.

## 🎯 Project Overview

Chef Gemini helps you:
1. **📸 Scan your fridge** - Take a photo to detect ingredients
2. **🤖 Get AI suggestions** - Gemini suggests recipes based on what you have
3. **🛒 Auto-order missing items** - Seamless integration with Blinkit for 8-minute delivery
4. **👨‍🍳 Start cooking** - Get step-by-step guidance (coming soon)

## ✨ Key Features

- **AI-Powered Ingredient Detection** using Google Gemini Vision API
- **Smart Recipe Suggestions** based on available ingredients
- **Seamless Grocery Integration** with Blinkit clone for missing items
- **Auto-highlighted Products** - Missing ingredients are marked in the store
- **Round-trip Navigation** - Buy ingredients and return automatically
- **Mobile-First Design** - Optimized for smartphone usage
- **Mock Payment Flow** - UPI payment simulation

## 🏗️ Architecture

```
┌─────────────────┐
│  Chef Gemini    │ (localhost:3000)
│  - Camera Scan  │
│  - AI Analysis  │
│  - Recipes      │
└────────┬────────┘
         │ Redirect with params
         ▼
┌─────────────────┐
│ Blinkit Clone   │ (localhost:5174)
│ - Store         │
│ - Cart          │
│ - Checkout      │
└────────┬────────┘
         │ Return after purchase
         ▼
   Back to Cooking!
```

## 🚀 Quick Start

### Option 1: Automated Setup
```bash
./start-demo.sh
```

### Option 2: Manual Setup

**Terminal 1 - Chef Gemini:**
```bash
cd frontend/chef-gemini-mobile-app
npm install
# Create .env.local and add: GEMINI_API_KEY=your_key_here
npm run dev
# Opens on http://localhost:3000
```

**Terminal 2 - Blinkit Clone:**
```bash
cd Blinkit-Clone/frontend
npm install
npm run dev
# Opens on http://localhost:5174
```

## 📖 User Flow

1. Open Chef Gemini at `http://localhost:3000`
2. Take a photo of your fridge (or skip to use mock data)
3. Optionally type what dish you want to cook
4. View AI-detected ingredients
5. Browse recipe suggestions
6. Select a recipe
7. If ingredients are missing → Click "Shop Now on QuickMart"
8. Automatically redirected to Blinkit with highlighted items
9. Add to cart and checkout
10. Return to Chef Gemini after purchase
11. Start cooking!

## 🛠️ Tech Stack

### Chef Gemini App
- React 19 + TypeScript
- Vite
- Google Gemini API
- TailwindCSS
- react-webcam
- Lucide Icons

### Blinkit Clone
- React 19
- Vite
- Custom CSS
- Context API for cart

## 📁 Project Structure

```
chef-gemini/
├── frontend/chef-gemini-mobile-app/    # Main cooking assistant
│   ├── components/
│   │   ├── CameraScreen.tsx            # Fridge photo capture
│   │   ├── IngredientsScreen.tsx       # Detected ingredients
│   │   ├── RecipeScreen.tsx            # Recipe suggestions
│   │   └── StoreScreen.tsx             # Redirect to Blinkit
│   └── services/geminiService.ts       # AI integration
│
├── Blinkit-Clone/frontend/             # Grocery store
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductCard.tsx         # Shows "🍳 Needed" badge
│   │   │   └── CartFooter.tsx          # Handles return flow
│   │   └── App.jsx                     # Parses ingredients from URL
│
├── INTEGRATION_GUIDE.md                # Detailed integration docs
├── start-demo.sh                       # Quick start script
└── README.md                           # This file
```

## 🔧 Configuration

### Environment Variables

Create `frontend/chef-gemini-mobile-app/.env.local`:
```
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from: https://aistudio.google.com/app/apikey

### Port Configuration
- Chef Gemini: Port 3000
- Blinkit Clone: Port 5174

## 🎬 Demo Tips

1. **Test camera permissions** before demo
2. **Have backup fridge photos** ready
3. **Keep both terminals visible** to show integration
4. **Test the full flow** at least once
5. **Gemini API has fallback data** if network fails

## 🚧 Placeholder Features

These features are marked for future implementation:
- [ ] Recipe video integration
- [ ] Real-time cooking guidance with camera
- [ ] Step-by-step cooking instructions
- [ ] Actual payment gateway
- [ ] Real delivery tracking

## 🐛 Troubleshooting

**Camera not working?**
- Grant webcam permissions
- Use localhost or HTTPS

**Apps not integrating?**
- Ensure both apps are running on correct ports
- Check browser localStorage is not blocked
- Verify URL parameters are being passed

**Gemini API not working?**
- Check API key in .env.local
- App will use fallback mock data

## 📝 API Integration

The app uses Gemini 3 Flash Preview with structured output:

```typescript
{
  ingredients: [
    { name: "Tomatoes", confidence: "high" }
  ],
  recipes: [
    {
      id: "1",
      name: "Masala Omelet",
      description: "Classic Indian omelet",
      missingIngredients: ["Onions", "Green Chilies"],
      matchPercentage: 85,
      isUserIntent: true
    }
  ]
}
```

## 🤝 Contributing

This is a hackathon project. Feel free to fork and improve!

## 📄 License

MIT

## 👨‍💻 Built For

Google Gemini API Hackathon 2025

---

Made with ❤️ and lots of ☕
