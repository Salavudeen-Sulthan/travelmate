import { insforge } from './insforge';
import { AIConversationMessage } from '../types';

const LOCAL_AI_KEY = 'travelmate_cached_ai_chat';
const NVIDIA_API_KEY =
  (import.meta as any).env?.VITE_NVIDIA_NIM_API ||
  (import.meta as any).env?.NVIDIA_NIM_API ||
  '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';

const NVIDIA_NIM_BASE_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';
const DEFAULT_MODEL = 'meta/llama-3.2-11b-vision-instruct';

export const aiService = {
  getLocalMessages(tripId?: string): AIConversationMessage[] {
    const raw = localStorage.getItem(LOCAL_AI_KEY + (tripId ? `_${tripId}` : ''));
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {
        // ignore
      }
    }
    return [
      {
        role: 'assistant',
        message:
          "👋 Hello! I am your **TravelMate AI Assistant**, powered by **NVIDIA NIM AI**.\n\nI can help you:\n- 🗺️ Plan custom multi-day travel itineraries with hourly schedules\n- 💰 Optimize your trip budget & find cost-effective stays\n- 🍛 Recommend authentic regional food, street delicacies & hidden gems\n- 🎒 Provide safety tips, packing advice, and local transport hacks\n\nWhere would you like to travel, or what travel questions do you have?",
        created_at: new Date().toISOString(),
      },
    ];
  },

  setLocalMessages(messages: AIConversationMessage[], tripId?: string) {
    localStorage.setItem(LOCAL_AI_KEY + (tripId ? `_${tripId}` : ''), JSON.stringify(messages));
  },

  async getMessages(userId?: string, tripId?: string): Promise<AIConversationMessage[]> {
    try {
      let query = insforge.database
        .from('ai_conversations')
        .select('*')
        .order('created_at', { ascending: true });
      if (userId) query = query.eq('user_id', userId);
      if (tripId) query = query.eq('trip_id', tripId);
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        this.setLocalMessages(data, tripId);
        return data;
      }
    } catch {
      // ignore
    }
    return this.getLocalMessages(tripId);
  },

  async sendMessage(
    userMessage: string,
    context?: {
      destination?: string;
      budget?: number;
      durationDays?: number;
      travelStyle?: string;
      interests?: string[];
      tripId?: string;
      userId?: string;
    }
  ): Promise<string> {
    const currentMsgs = this.getLocalMessages(context?.tripId);
    const userMsgObj: AIConversationMessage = {
      role: 'user',
      message: userMessage,
      created_at: new Date().toISOString(),
      trip_id: context?.tripId,
      user_id: context?.userId || 'usr_demo',
    };
    currentMsgs.push(userMsgObj);

    // Call real NVIDIA NIM API
    let reply = '';
    try {
      reply = await this.callNvidiaNim(currentMsgs, context);
    } catch (err) {
      console.warn('NVIDIA NIM API call failed, falling back to local travel reasoning engine:', err);
      reply = this.generateContextualResponse(userMessage, context);
    }

    if (!reply || reply.trim().length === 0) {
      reply = this.generateContextualResponse(userMessage, context);
    }

    const assistantMsgObj: AIConversationMessage = {
      role: 'assistant',
      message: reply,
      created_at: new Date().toISOString(),
      trip_id: context?.tripId,
      user_id: context?.userId || 'usr_demo',
    };
    currentMsgs.push(assistantMsgObj);

    this.setLocalMessages(currentMsgs, context?.tripId);

    // Save to InsForge Database asynchronously
    try {
      await insforge.database.from('ai_conversations').insert([
        {
          user_id: context?.userId || 'usr_demo',
          trip_id: context?.tripId,
          role: 'user',
          message: userMessage,
        },
        {
          user_id: context?.userId || 'usr_demo',
          trip_id: context?.tripId,
          role: 'assistant',
          message: reply,
        },
      ]);
    } catch {
      // ignore
    }

    return reply;
  },

  async callNvidiaNim(
    history: AIConversationMessage[],
    context?: {
      destination?: string;
      budget?: number;
      durationDays?: number;
      travelStyle?: string;
      interests?: string[];
    }
  ): Promise<string> {
    const dest = context?.destination || 'the user requested destination';
    const budgetStr = context?.budget
      ? `₹${context.budget.toLocaleString('en-IN')}`
      : 'moderate budget';
    const days = context?.durationDays || 5;
    const style = context?.travelStyle || 'Adventure & Cultural';
    const interests = context?.interests?.join(', ') || 'sightseeing, food, local culture, hidden gems';

    const systemPrompt = `You are TravelMate AI, an elite, friendly, and deeply knowledgeable personal travel companion and trip architect powered by NVIDIA NIM.
Context Details:
- Active Destination: ${dest}
- Estimated Total Budget: ${budgetStr}
- Trip Duration: ${days} days
- Travel Style: ${style}
- User Interests: ${interests}

Guidelines:
1. Provide structured, engaging, and practical travel responses formatted in clean Markdown (use bullet points, bold headers, and emojis).
2. When creating itineraries, organize by Day (e.g. "#### **Day 1: Arrival & Exploration**") with specific times, landmark names, realistic cost estimates in INR (₹) or local currency, and dining recommendations.
3. For budget queries, provide breakdown percentages (Accommodation 40%, Dining 25%, Transit 15%, Activities 12%, Buffer 8%).
4. Offer safety tips, local cultural etiquette, best visiting times to beat crowds, and authentic street food spots.
5. Be concise yet comprehensive, warm, and inspiring.`;

    // Take last 8 messages for context
    const recentMessages = history.slice(-8).map((m) => ({
      role: m.role,
      content: m.message,
    }));

    const response = await fetch(NVIDIA_NIM_BASE_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${NVIDIA_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages: [{ role: 'system', content: systemPrompt }, ...recentMessages],
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.9,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`NVIDIA NIM HTTP ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    return data?.choices?.[0]?.message?.content || '';
  },

  generateContextualResponse(
    query: string,
    context?: {
      destination?: string;
      budget?: number;
      durationDays?: number;
      travelStyle?: string;
      interests?: string[];
    }
  ): string {
    const q = query.toLowerCase();
    const dest = context?.destination || 'your destination';
    const budgetStr = context?.budget
      ? `₹${context.budget.toLocaleString('en-IN')}`
      : 'your planned budget';
    const days = context?.durationDays || 5;

    // Itinerary generation query
    if (
      q.includes('itinerary') ||
      q.includes('plan') ||
      q.includes('5-day') ||
      q.includes('3-day') ||
      q.includes('days trip')
    ) {
      return `### 🌟 Custom ${days}-Day AI Travel Plan for ${dest}
**Estimated Budget**: ${budgetStr} | **Style**: ${context?.travelStyle || 'Balanced Explorer'}

---

#### **Day 1: Arrival, Orientation & Scenic Highlights**
- **09:00 AM** — Arrival & smooth check-in at your stay. Savor regional morning breakfast & hot beverage.
- **11:30 AM** — Explore the central historic quarter / iconic landmark.
- **01:30 PM** — Authentic local lunch at a top-rated traditional restaurant.
- **04:00 PM** — Sunset stroll through scenic viewpoints or vibrant handicraft markets.
- **07:30 PM** — Welcome dinner featuring signature local dishes.

#### **Day 2: Immersive Culture & Adventure**
- **08:30 AM** — Early morning trek / nature safari / temple excursion to beat the crowds.
- **12:30 PM** — Visit a heritage museum or artisan workshop.
- **02:00 PM** — Relaxing regional meal with local specialties.
- **05:00 PM** — Traditional performance (e.g. cultural dance, live acoustic music, or sunset river cruise).
- **08:00 PM** — Night street food tour & sampling.

#### **Day 3: Nature & Hidden Gems**
- **09:00 AM** — Excursion to nearby waterfalls, tea gardens, or secluded beaches.
- **01:00 PM** — Picnic lunch amidst panoramic landscape views.
- **03:30 PM** — Photography walk through peaceful local villages.
- **07:00 PM** — Candlelight or rooftop dining experience.

#### **Day 4 & 5: Local Leisure & Souvenirs**
- **10:00 AM** — Visit local artisanal bazaars for organic spices, handcrafted textiles, and souvenirs.
- **02:00 PM** — Relaxing wellness treatment or beachside leisure.
- **06:00 PM** — Farewell sunset view & celebration feast.

---
💡 **AI Smart Tip**: Click the **Generate / Rebuild AI Plan** button to automatically convert this schedule into interactive milestones!`;
    }

    // Budget question
    if (
      q.includes('budget') ||
      q.includes('cost') ||
      q.includes('expense') ||
      q.includes('price') ||
      q.includes('exceeding')
    ) {
      return `### 💰 TravelMate Budget Analysis for ${dest}
* **Allocated Budget**: ${budgetStr}
* **Recommended Daily Breakdown**:
  - 🏨 **Accommodation**: 40% (approx ₹${Math.round(
    ((context?.budget || 20000) * 0.4) / days
  )} / day)
  - 🍛 **Food & Dining**: 25% (approx ₹${Math.round(
    ((context?.budget || 20000) * 0.25) / days
  )} / day)
  - 🚗 **Local Transit**: 15% (approx ₹${Math.round(
    ((context?.budget || 20000) * 0.15) / days
  )} / day)
  - 🎟️ **Activities & Sightseeing**: 12%
  - 🛍️ **Emergency & Souvenirs**: 8%

💡 **Pro Savings Tip**: Pre-book internal transfers and opt for 3-day multi-ride passes where available to save up to 30% on transport.`;
    }

    // Food query
    if (
      q.includes('food') ||
      q.includes('eat') ||
      q.includes('restaurant') ||
      q.includes('dish') ||
      q.includes('taste')
    ) {
      return `### 🍛 Must-Try Culinary Highlights in ${dest}
1. **Signature Local Dish**: Try authentic regional specialties prepared with fresh farm-to-table ingredients.
2. **Iconic Street Food Spots**: Visit central food bazaars around 6:00 PM for the freshest crispy snacks and desserts.
3. **Local Beverages**: Refresh yourself with freshly brewed regional tea, herbal drinks, or tropical fruit coolers.
4. **Budget Dining Tip**: Opt for bustling local messes and eateries frequented by locals for unmatched flavor at half tourist prices!`;
    }

    // General fallback
    return `### ✈️ TravelMate AI Recommendation for ${dest}
Based on your travel style (**${context?.travelStyle || 'Adventure & Cultural'}**) and budget (**${budgetStr}**):

1. **Top Recommendation**: Make sure to allocate your early mornings (7:30 AM - 10:30 AM) to major sightseeing landmarks to avoid peak afternoon crowds and heat.
2. **Transportation**: Utilize local ridesharing or metro passes for reliable transit.
3. **Hidden Gem**: Ask your local host or homestay guide for quiet scenic spots located just 15 minutes outside the main tourist hubs.

Feel free to ask me for specific day itineraries, restaurant picks, or budget optimizations!`;
  },
};
