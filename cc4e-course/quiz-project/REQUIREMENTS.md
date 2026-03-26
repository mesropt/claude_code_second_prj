# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| Cozy Classic | Medium Roast Drip | "Comfort in every cup" |
| Zen Minimalist | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| Indulgent Treat | Mocha with Whip | "Coffee is dessert" |
| Artisan Snob | Pour-Over, Single Origin | "You know what you like" |

## Result Display
- **Single recommendation** — show the top personality only. E.g., "You're a Cozy Classic! Your coffee: Medium Roast Drip."

## Visual Style
- **Playful & Colorful** (Style 1)
- Bright gradient background (pink → yellow → green)
- White card with bold drop shadow and dark border
- Rounded shapes (border-radius: 32px on card, 16px on options)
- Bold, chunky typography (Nunito font)
- Colorful progress dots
- Hover: yellow highlight + slight lift on options
- NO icons next to answer options

## Images
One image per personality result, saved in `public/`:
- `cozy-classic.jpg` — warm drip coffee mug
- `zen-minimalist.jpg` — clean black coffee
- `indulgent-treat.jpg` — mocha with whipped cream
- `artisan-snob.jpg` — pour-over brewing

## Quiz Questions

**Q1. It's Saturday morning. What's the move?**
- Hike somewhere new, no plan → Artisan Snob
- Pajamas, book, do not disturb → Cozy Classic
- Brunch with friends, big table → Indulgent Treat
- Quiet coffee shop with good beans → Zen Minimalist

**Q2. Pick a Netflix vibe for tonight:**
- A documentary about something obscure → Artisan Snob
- A cozy comfort rewatch → Cozy Classic
- Reality TV with snacks → Indulgent Treat
- Foreign film with subtitles → Zen Minimalist

**Q3. You're at a party. Where are you?**
- Deep in a niche conversation in the corner → Artisan Snob
- On the couch, happy to be included → Cozy Classic
- Everywhere — you know everyone → Indulgent Treat
- Left after an hour, no regrets → Zen Minimalist

**Q4. Someone hands you an unfamiliar fruit. You:**
- Look up its origin before eating → Artisan Snob
- Eat it if someone else tries first → Cozy Classic
- Eat it immediately, love surprises → Indulgent Treat
- Try a small bite, assess, decide → Zen Minimalist

**Q5. Your ideal vacation is:**
- A remote cabin with no WiFi → Artisan Snob
- A familiar city you've been to before → Cozy Classic
- All-inclusive resort, full send → Indulgent Treat
- A slow train trip through somewhere quiet → Zen Minimalist

## Scoring Logic
Each answer maps to one personality. After 5 questions, the personality with the most answers wins. Display that personality's name, tagline, coffee recommendation, and image.
