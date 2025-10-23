# 💕 Relationship Analytics Dashboard

A beautiful, romantic, mobile-optimized dashboard that analyzes your WhatsApp and Instagram chat history to create stunning visualizations of your relationship journey.

## 🎁 What is this?

This is a special birthday gift that transforms your chat messages into a beautiful data story. It shows:
- Total messages exchanged
- Photo galleries with animations
- Message frequency timeline
- Emoji usage patterns
- Most used words
- Activity patterns (when you chat most)
- Sentiment analysis
- Special moments and milestones
- Days together counter
- And many romantic touches!

## 📱 Perfect for Mobile

- **100% Mobile Optimized**: Works perfectly on any phone (iPhone/Android)
- **Touch-Friendly**: Swipe gestures, large tap targets
- **Fast Loading**: Optimized for mobile data
- **Installable**: Can be added to home screen as an app

## 🚀 Quick Start (For You to Set Up)

### Step 1: Install Dependencies
```bash
cd relationship-dashboard
npm install
```

### Step 2: Add Your Real Chat Data

#### WhatsApp Export:
1. Open WhatsApp on your phone
2. Go to your chat with her
3. Tap ⋮ (menu) → More → Export Chat
4. Choose "Include Media" (optional, but recommended for photos)
5. Save the `.txt` file to `public/data/whatsapp/chat.txt`

#### Instagram Export:
1. Go to Instagram Settings → Your Activity → Download Your Information
2. Select "Messages" only
3. Choose JSON format
4. Wait for download (can take 48 hours)
5. Extract and find `messages/inbox/[her-username]/message_1.json`
6. Save it to `public/data/instagram/messages.json`

### Step 3: Customize Personal Message
Edit `src/components/PersonalMessage.tsx` to add your own romantic message!

### Step 4: Start the App
```bash
npm start
```
The app will open at `http://localhost:3001`

## 📲 How to Share with Her

### Option 1: Local Network (Same WiFi) - EASIEST!

1. Make sure both your devices are on the same WiFi
2. Find your computer's IP address:
   - **Windows**: Open CMD, type `ipconfig`, look for "IPv4 Address" (like 192.168.1.100)
   - **Mac**: Open Terminal, type `ifconfig | grep inet`
   - **Linux**: Open Terminal, type `hostname -I`

3. Start the app: `npm start`
4. On her phone, open browser and go to: `http://[YOUR-IP]:3001`
   - Example: `http://192.168.1.100:3001`

5. **Pro tip**: Use the QR code button in the app to generate a scannable code!

### Option 2: Deploy Online (Free)

#### Vercel (Recommended):
1. Create account at [vercel.com](https://vercel.com)
2. Install Vercel CLI: `npm i -g vercel`
3. Run: `npm run build`
4. Run: `vercel --prod`
5. Share the URL with her!

#### Netlify:
1. Run: `npm run build`
2. Drag the `build` folder to [netlify.com](https://netlify.com)
3. Get instant URL to share!

### Option 3: Single HTML File
```bash
npm run build
# Then combine all files into one HTML (advanced)
```

## 📁 Project Structure

```
relationship-dashboard/
├── public/
│   └── data/
│       ├── whatsapp/
│       │   └── chat.txt (your WhatsApp export)
│       ├── instagram/
│       │   └── messages.json (your Instagram export)
│       └── media/
│           └── (photos from chats)
├── src/
│   ├── components/
│   │   ├── HeroSection.tsx
│   │   ├── PhotoGallery.tsx
│   │   ├── StatsOverview.tsx
│   │   ├── PersonalMessage.tsx (customize this!)
│   │   └── ... more components
│   ├── utils/
│   │   ├── parsers.ts (handles chat formats)
│   │   └── analytics.ts (analyzes data)
│   └── App.tsx
```

## 🎨 Features

### 📊 Data Analytics
- **Message Balance**: See who texts more
- **Timeline**: Interactive chart of messages over time
- **Word Clouds**: Most used words by each person
- **Emoji Rankings**: Top emojis with usage stats
- **Activity Patterns**: Peak chat times and days
- **Sentiment Analysis**: Emotional journey visualization

### 💝 Romantic Touches
- **Days Together Counter**: Live counter since first message
- **Special Moments Timeline**: First "I love you", longest conversation
- **Photo Gallery**: Swipeable gallery with zoom
- **Hidden Easter Eggs**: "I love you" appears randomly
- **Confetti Animation**: Celebrates on load
- **Personal Message**: Your custom love note

### 📱 Mobile Features
- **Progressive Web App**: Installable on phone
- **Offline Support**: Works without internet
- **Touch Gestures**: Swipe between sections
- **Responsive Design**: Adapts to any screen size

## 🛠 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'romantic-pink': '#FF6B9D',
  'romantic-purple': '#C66EFC',
  // Add your colors here
}
```

### Change Personal Message
Edit `src/components/PersonalMessage.tsx`

### Add More Photos
Add image URLs to `public/data/media/sample-photos.json`

## 🐛 Troubleshooting

### "Port 3000 is already in use"
```bash
# Use a different port
PORT=3001 npm start
```

### Can't access from her phone
- Make sure both devices are on same WiFi
- Check firewall isn't blocking port 3001
- Try using your phone's hotspot

### Data not loading
- Check file paths match exactly
- WhatsApp: `public/data/whatsapp/chat.txt`
- Instagram: `public/data/instagram/messages.json`
- Make sure JSON is valid

## 🎁 The Big Reveal

1. **Set everything up and test it first**
2. **On her birthday:**
   - Option A: Send her the link/QR code
   - Option B: Open it on her phone when she's not looking
   - Option C: Text her "I made something for you" with the link

3. **Watch her reaction!** 💕

## 📝 Important Notes

- **Privacy**: All data processing happens in the browser. Nothing is sent to servers.
- **Performance**: Works best with < 100,000 messages
- **Compatibility**: Works on all modern browsers (Chrome, Safari, Firefox)

## 💌 Message from the Developer

This was built with love to help you create a unique, meaningful gift. The best presents aren't bought - they're made with thought, effort, and love. This dashboard is your love story told through data, and I hope it brings tears of joy!

Good luck with the surprise! 🎉

---

**Made with ❤️ for celebrating love through code**

## 📞 Need Help?

If you run into any issues:
1. Check the Troubleshooting section above
2. Make sure all dependencies are installed: `npm install`
3. Try clearing browser cache
4. Use Chrome/Safari for best results

Remember: The app is already set up with sample data so you can see how it works before adding your real chats!

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Start on different port
PORT=3001 npm start
```

## 💝 Final Tips

1. **Test everything** before showing her
2. **Charge her phone** - she'll want to explore every detail
3. **Have tissues ready** - happy tears incoming!
4. **Take a photo** of her reaction
5. **Save the dashboard** - it's a digital keepsake

Enjoy creating this special gift! Your effort and creativity will mean the world to her. ❤️
