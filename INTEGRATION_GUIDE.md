# Chef Gemini + Blinkit Integration Guide

## Overview
This hackathon project integrates **Chef Gemini** (AI-powered cooking assistant) with **Blinkit Clone** (8-minute grocery delivery) for a seamless cooking experience.

## User Flow

1. **📸 Scan Fridge** (Chef Gemini)
   - User takes photo of their fridge
   - Optional: Enter desired dish

2. **🔍 AI Analysis** (Gemini API)
   - Detects ingredients from image
   - Suggests recipes based on available items

3. **📋 View Ingredients**
   - Shows detected ingredients with confidence levels

4. **🍳 Recipe Selection**
   - Displays recipe suggestions
   - Highlights missing ingredients

5. **🛒 Shop Missing Items** (Blinkit Integration)
   - Click "Shop Now on QuickMart"
   - Redirects to Blinkit with pre-filtered ingredients
   - Missing ingredients are highlighted with "🍳 Needed" badge

6. **💳 Checkout & Return**
   - User adds items to cart
   - Completes UPI payment
   - Automatically redirects back to Chef Gemini

7. **👨‍🍳 Start Cooking**
   - Success notification shown
   - Recipe steps displayed (placeholder feature)

## Technical Architecture

### Integration Method: URL-based Navigation

**Chef Gemini → Blinkit**
```
http://localhost:5174?ingredients=Onions,Ginger&recipe=Masala%20Omelet
```

**Data Storage**
- `localStorage.setItem('chefGemini_recipe', JSON.stringify(recipe))`
- `localStorage.setItem('chefGemini_returnUrl', window.location.href)`
- `localStorage.setItem('chefGemini_purchaseComplete', 'true')`

### Modified Files

#### Chef Gemini (`/frontend/chef-gemini-mobile-app/`)
- `components/StoreScreen.tsx` - Redirect to Blinkit with params
- `App.tsx` - Handle return from Blinkit

#### Blinkit Clone (`/Blinkit-Clone/frontend/`)
- `src/App.jsx` - Parse URL params, show banner
- `src/components/ProductCard.tsx` - Highlight needed ingredients
- `src/components/CartFooter.tsx` - Handle return navigation
- `vite.config.js` - Set port to 5174

## Running the Apps

### Terminal 1: Chef Gemini
```bash
cd frontend/chef-gemini-mobile-app
npm install
# Set GEMINI_API_KEY in .env.local
npm run dev
# Runs on http://localhost:3000
```

### Terminal 2: Blinkit Clone
```bash
cd Blinkit-Clone/frontend
npm install
npm run dev
# Runs on http://localhost:5174
```

## Demo Script

1. Open Chef Gemini at `http://localhost:3000`
2. Click camera and take a photo of your fridge (or use webcam placeholder)
3. Optionally type a dish you want to cook
4. View detected ingredients
5. Select a recipe with missing ingredients
6. Click "Shop Now on QuickMart"
7. Watch automatic redirect to Blinkit
8. See highlighted ingredients with "🍳 Needed" badge
9. Add items to cart
10. Click "Buy & Return"
11. Confirm payment simulation
12. Automatically return to Chef Gemini
13. See success message: "Ingredients ordered! Arriving in 8 minutes"

## Features Implemented

✅ Camera-based ingredient detection
✅ AI recipe suggestions (Gemini API)
✅ Missing ingredient detection
✅ Seamless app integration
✅ Product highlighting in store
✅ Automatic navigation flow
✅ Mock payment (UPI)
✅ Return flow after purchase

## Placeholder Features (Future Work)

⏳ Recipe video integration
⏳ Camera-guided cooking steps
⏳ Real-time cooking assistance
⏳ Actual payment gateway
⏳ Real delivery tracking

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Build Tool**: Vite
- **AI**: Google Gemini API
- **Styling**: Tailwind CSS (Chef Gemini) + Custom CSS (Blinkit)
- **Icons**: Lucide React
- **Camera**: react-webcam

## Port Configuration

- Chef Gemini: `localhost:3000`
- Blinkit Clone: `localhost:5174`

## Environment Variables

Create `.env.local` in `frontend/chef-gemini-mobile-app/`:
```
GEMINI_API_KEY=your_api_key_here
```

## Notes for Hackathon Demo

1. **Pre-test the camera** - Ensure webcam permissions work
2. **Prepare sample fridge photos** - Have backup images ready
3. **Test the full flow** - Run through the entire user journey
4. **Keep both terminals open** - Both apps must run simultaneously
5. **Have fallback data** - Gemini service has mock data if API fails

## Troubleshooting

**Issue**: Blinkit doesn't show highlighted ingredients
- **Fix**: Check URL has `?ingredients=` parameter

**Issue**: Not redirecting back to Chef Gemini
- **Fix**: Ensure localStorage is not blocked by browser

**Issue**: Camera not working
- **Fix**: Use HTTPS or localhost, grant webcam permissions

## Future Enhancements

- Deploy both apps on same domain to avoid CORS
- Add WebSockets for real-time updates
- Implement actual video recipe integration
- Add cooking timer and step-by-step guidance
- Integrate real payment gateway
- Add order tracking with live ETA
