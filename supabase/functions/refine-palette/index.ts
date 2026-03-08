import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { baseColor, darkMode, currentPalette } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = `You are an expert color theory consultant specializing in eLearning and Articulate Storyline course design. 
Given a base brand color and current palette, suggest 3 refined color palette alternatives that:
1. Maintain WCAG AA contrast ratios (4.5:1 for normal text, 3:1 for large text)
2. Work well for eLearning slides (${darkMode ? 'dark' : 'light'} background)
3. Create visual hierarchy and engagement
4. Are accessible for color-blind users

Return ONLY valid JSON with this exact structure, no markdown:
{
  "suggestions": [
    {
      "name": "Palette name (2-3 words)",
      "description": "Brief description of the color mood/style",
      "colors": {
        "primary": "#hex",
        "secondary": "#hex",
        "accent": "#hex",
        "background": "#hex",
        "surface": "#hex",
        "text": "#hex",
        "textLight": "#hex"
      }
    }
  ]
}`;

    const userPrompt = `Base brand color: ${baseColor}
Mode: ${darkMode ? 'Dark slides' : 'Light slides'}
Current palette:
- Primary: ${currentPalette.primary}
- Secondary: ${currentPalette.secondary}
- Accent: ${currentPalette.accent}
- Background: ${currentPalette.background}
- Surface: ${currentPalette.surface}
- Text: ${currentPalette.text}
- Text Light: ${currentPalette.textLight}

Suggest 3 refined palettes that improve on this. Keep the primary close to the brand color but optimize the supporting colors for better harmony, contrast, and visual appeal.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits depleted. Please add credits in Settings → Workspace → Usage." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      throw new Error(`AI gateway error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    // Parse the JSON from the response
    let suggestions;
    try {
      // Try to extract JSON from potential markdown code blocks
      const jsonMatch = content.match(/```(?:json)?\s*([\s\S]*?)```/) || [null, content];
      suggestions = JSON.parse(jsonMatch[1].trim());
    } catch {
      console.error("Failed to parse AI response:", content);
      throw new Error("Failed to parse color suggestions");
    }

    return new Response(JSON.stringify(suggestions), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("refine-palette error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
