# 🎬 Pre-Demo Checklist

## 24 Hours Before Demo

### Environment Setup
- [ ] Install Node.js (v18+)
- [ ] Install npm dependencies for both apps
- [ ] Get Gemini API key from https://aistudio.google.com/app/apikey
- [ ] Create `.env.local` file with API key
- [ ] Test API key works (run Chef Gemini)

### Hardware Check
- [ ] Laptop fully charged
- [ ] Backup charger available
- [ ] Webcam working
- [ ] Microphone working (if presenting)
- [ ] Screen resolution set to 1920x1080 or 1280x720
- [ ] Browser zoom at 100%

### Software Check
- [ ] Chrome/Firefox updated to latest version
- [ ] Both terminals tested and working
- [ ] Port 3000 and 5174 not in use
- [ ] Firewall allows localhost connections
- [ ] Pop-up blocker disabled for localhost
- [ ] Browser permissions granted for webcam

### Demo Materials
- [ ] Backup fridge photos downloaded
- [ ] Demo script printed/accessible
- [ ] Integration diagram ready to show
- [ ] GitHub repo link ready
- [ ] Business cards/contact info ready

## 1 Hour Before Demo

### Final Tests
- [ ] Run `./start-demo.sh` successfully
- [ ] Both apps load without errors
- [ ] Camera captures image
- [ ] Gemini API responds (or fallback works)
- [ ] Ingredients screen displays
- [ ] Recipes show correctly
- [ ] Redirect to Blinkit works
- [ ] Products highlighted correctly
- [ ] Cart functionality works
- [ ] Checkout redirects back
- [ ] Success message shows
- [ ] localStorage cleans up properly

### Presentation Setup
- [ ] Close unnecessary applications
- [ ] Clear browser history/cookies
- [ ] Disable notifications
- [ ] Set "Do Not Disturb" mode
- [ ] Position windows side by side (if showing both)
- [ ] Increase browser font size for visibility
- [ ] Prepare backup demo video (if available)

### Network Check
- [ ] Internet connection stable
- [ ] VPN disconnected (can slow down)
- [ ] Router/WiFi signal strong
- [ ] Mobile hotspot ready as backup

## 15 Minutes Before Demo

### Last Minute Checks
- [ ] Restart both apps
- [ ] Clear localStorage in browser
- [ ] Take a deep breath
- [ ] Review talking points
- [ ] Test camera one more time
- [ ] Have water nearby
- [ ] Position yourself for good visibility
- [ ] Check audio levels (if virtual)

### Browser Setup
- [ ] Open Chef Gemini (localhost:3000)
- [ ] Open Blinkit in another tab (localhost:5174) - minimize it
- [ ] Bookmark both tabs for quick access
- [ ] Clear console errors (F12)
- [ ] Test full flow once more

### Emergency Backup Plan
- [ ] Screenshots of each screen ready
- [ ] Video recording of successful run
- [ ] Slide deck with flow diagram
- [ ] Code snippets highlighted
- [ ] Alternative demo path planned

## During Demo

### Keep Handy
- [ ] Water bottle
- [ ] Demo script (quick reference)
- [ ] Phone with mobile hotspot
- [ ] Backup laptop (if available)
- [ ] Timer (keep under 4 minutes)

### Remember To
- [ ] Speak slowly and clearly
- [ ] Point to screen while navigating
- [ ] Explain what's happening at each step
- [ ] Show enthusiasm
- [ ] Make eye contact (if in-person)
- [ ] Pause for questions
- [ ] Stay calm if something breaks

### If Things Go Wrong

**Camera fails:**
- Use fallback mock data
- Show pre-captured photo
- Focus on AI and integration

**API fails:**
- Mention "using fallback data for demo"
- Show that flow still works
- Emphasize integration architecture

**Redirect fails:**
- Open Blinkit manually
- Show URL parameters being passed
- Explain the intended flow

**Browser crashes:**
- Have backup browser open
- Restart quickly
- Use video backup

**Network down:**
- Switch to mobile hotspot
- Show offline capabilities
- Focus on code walkthrough

## Post-Demo

### Immediate Actions
- [ ] Share GitHub repo link
- [ ] Answer questions
- [ ] Collect feedback
- [ ] Exchange contact info
- [ ] Note any bugs found

### Follow-up
- [ ] Send thank you email
- [ ] Share demo recording
- [ ] Post on social media
- [ ] Update GitHub with improvements
- [ ] Incorporate feedback

## Quick Commands Reference

### Start Everything
```bash
./start-demo.sh
```

### Manual Start (if script fails)
```bash
# Terminal 1
cd frontend/chef-gemini-mobile-app && npm run dev

# Terminal 2
cd Blinkit-Clone/frontend && npm run dev
```

### Emergency Restart
```bash
# Kill all node processes
killall node

# Restart both apps
./start-demo.sh
```

### Check Ports
```bash
lsof -i :3000
lsof -i :5174
```

### Clear localStorage (in browser console)
```javascript
localStorage.clear()
```

## Success Metrics

After demo, you should be able to say:
- ✅ Demonstrated full end-to-end flow
- ✅ Showed AI ingredient detection
- ✅ Highlighted seamless integration
- ✅ Explained technical architecture
- ✅ Answered questions confidently
- ✅ Got positive feedback
- ✅ Made valuable connections

## Common Q&A Prep

**Q: How long did this take to build?**
A: Integration took about 2-3 hours, both apps were built separately over 1-2 days each.

**Q: Is this production-ready?**
A: It's a proof of concept. For production, we'd need proper API authentication, database, and real Blinkit integration.

**Q: What's the business model?**
A: Commission on grocery sales + premium features for users + recipe content partnerships.

**Q: Can I try it?**
A: Yes! GitHub repo is open source. You'll need a Gemini API key.

**Q: What's next?**
A: Video recipe integration, camera-guided cooking, multi-store support, and mobile app.

---

**REMEMBER: You've got this! 🚀**

The integration works. The demo is solid. You know your stuff.
Just breathe, smile, and show them what you built.

Good luck! 🍀
