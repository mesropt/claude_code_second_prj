# Coffee Personality Quiz — Design Document

*For barista team review. Built on real taste logic — roast, acidity, milk texture, brew style.*

---

## The 8 Taste Profiles

Each profile is grounded in actual flavor preferences, not marketing archetypes. A barista should be able to hear the name and immediately know what to recommend.

| Profile | Flavor Logic | Signature Drink |
|---------|-------------|-----------------|
| **Espresso Explorer** | High intensity, low milk, embraces bitterness and complexity | Single-origin espresso, cortado |
| **Golden Hour Drinker** | Smooth, warm, milk-forward, low acidity | Oat milk latte, honey flat white |
| **The Purist** | Clean, bright, high acidity, no milk — coffee as it was meant to taste | Pour-over, Chemex, black drip |
| **Comfort Seeker** | Sweet, creamy, dessert-adjacent — coffee as a treat | Vanilla latte, mocha, flavored cold brew |
| **Cold Brew Convert** | Smooth and low-acid, prefers cold or iced formats, often goes black | Cold brew, nitro, iced Americano |
| **Adventure Drinker** | Curious, likes trying new things, drawn to seasonal and limited offerings | Whatever's seasonal, single-origin rotating |
| **Morning Ritualist** | Reliable, consistent — not about complexity, just needs it to be good every day | House drip, classic Americano, medium roast |
| **The Slow Sipper** | Appreciates nuance, often lingers — enjoys the process as much as the drink | Cappuccino, macchiato, tea latte crossover |

---

## The Quiz: 7 Questions

Tone: conversational, warm, a little playful. This should feel like a knowledgeable friend asking — not a form.

---

### Q1 — The morning framing
**"When your morning coffee arrives, what's the feeling you're after?"**

- A jolt — I need to feel it working
- Something warm and comforting
- A moment of calm before the day starts
- I'm honestly just happy it exists

*Maps to: intensity preference*

---

### Q2 — The milk question
**"How do you feel about milk or milk alternatives in your coffee?"**

- Love it — the creamier the better
- A little goes a long way
- I'd rather taste the coffee
- It depends on my mood / the drink

*Maps to: milk preference*

---

### Q3 — Temperature instinct
**"Hot, iced, or it depends on the weather?"**

- Always hot
- Almost always iced
- Depends on the season
- I switch it up constantly

*Maps to: cold brew / hot format preference*

---

### Q4 — Flavor instincts
**"If you had to describe your ideal coffee flavor in one word, which feels most right?"**

- Bold
- Smooth
- Bright
- Sweet
- Clean
- Complex

*Maps to: roast level and acidity*

---

### Q5 — The new drink test
**"A barista recommends something you've never tried. What's your instinct?"**

- I'm in — let's go
- Tell me more first, then maybe
- I'll try a sip of yours before committing
- I'll stick with what I know, thanks

*Maps to: adventure vs. comfort orientation*

---

### Q6 — What you notice
**"What do you actually notice when you drink a really good cup of coffee?"**

- The kick — it hits different
- The smell, the warmth, the ritual
- Specific flavors — fruit, chocolate, something earthy
- Honestly, I notice when it's bad more than when it's good

*Maps to: nuance appreciation, Purist vs. Ritualist*

---

### Q7 — The honest one
**"How would you describe your current coffee order?"**

- I rotate — always trying something new
- I have a go-to and I stick to it
- I ask the barista what they'd make me
- I order whatever sounds good in the moment

*Maps to: consistency vs. exploration*

---

## Scoring Logic

Each answer maps to one or more profile weights. After 7 questions, the highest-weighted profile wins. In case of a close tie (within 10%), the result page acknowledges both ("You're mostly a Golden Hour Drinker with some Espresso Explorer in you").

This keeps the logic simple enough that a barista can intuit the result after a conversation — it shouldn't feel like a black box.

---

## What the Result Page Shows

1. **Profile name + one-sentence description** (warm, specific, not generic)
2. **Your flavor fingerprint** — 3 taste attributes shown visually (e.g., Smooth / Warm / Low-acid)
3. **Your next drink to try** — one specific Basecamp recommendation with a one-line reason why
4. **A second recommendation** — for when you want to push your comfort zone slightly
5. **Share button** — "I'm a Golden Hour Drinker" with light branded visual, shareable to Stories

---

## Sample Result Copy — Golden Hour Drinker

> **You're a Golden Hour Drinker.**
>
> You know what you like: something smooth, warm, and worth savoring. You're not here for bitterness or complexity for its own sake — you're here for the part of the day that feels like a small reward.
>
> **Your next drink:** Oat Milk Honey Latte — the sweetness is subtle, the texture is everything.
>
> **Push yourself:** Try a cortado. Same warmth, a little more depth. You might be surprised.

---

## Sample Result Copy — The Purist

> **You're a Purist.**
>
> You want to taste the coffee. All of it. No milk, no syrup, nothing in the way. When a cup is good, you notice — and when it's not, you really notice.
>
> **Your next drink:** Ask for our current single-origin pour-over. Bright, clean, no shortcuts.
>
> **Push yourself:** Try it as a cold brew. Same beans, completely different character.

---

## Notes for Barista Review

Before this goes to dev, Marcus and the team should gut-check:

1. Do the 8 profiles map to real customer types you recognize?
2. Is the scoring logic producing sensible results? (Run a few staff members through it.)
3. Are the drink recommendations things you'd actually suggest — or do they feel forced?
4. Is any profile name cringe-worthy? Better to know now.
5. Are there common customer types that aren't represented here?

The goal: every barista should be able to say "yeah, that tracks" when a customer shows them their result.
