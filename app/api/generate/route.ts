import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || "",
  baseURL: process.env.OPENAI_API_KEY ? undefined : "https://api.deepseek.com/v1",
});

const SYSTEM_PROMPT = `You are an expert occupational therapist and universal design specialist. Generate a comprehensive universal design assessment and aging-in-place modification plan. Output in clean markdown format.

Include ALL of the following sections:

## 🏠 Accessibility Audit by Room
For each major area (entry, kitchen, bathroom, bedroom, living areas, laundry, garage), provide:
- Current accessibility assessment
- Specific barriers identified
- Recommended modifications with rationale
- ADA/Fair Housing compliance notes where relevant

## 📋 Modification Priority List
List all modifications in priority order:
- Must-Do (safety-critical)
- Should-Do (quality of life)
- Nice-to-Have (convenience)
Explain the prioritization logic based on the resident profile.

## 🚿 Fixture Recommendations
Recommend specific fixture brands/models for each bathroom and kitchen modification — faucets, toilets, shower systems, cooktops, cabinet hardware. Note lever vs. knob, height considerations, and visual contrast requirements.

## 🏗️ Grab Bar and Rail Placements
Provide specific placement guidance for grab bars in bathrooms (toilet, shower, tub) and railings on stairs and ramps. Include height specifications and weight ratings.

## 🚪 Doorway/Wheelchair Clearance Analysis
Assess standard doorway widths vs. ADA minimums. Recommend solutions for narrow doorways — hinge replacements, pocket doors, offset hinges. Note clear turning radius requirements.

## 🤖 Smart Home Safety Features
Recommend smart home technologies that enhance safety and independence — voice-activated systems, fall detection, smart lighting, medication reminders, stove shut-off sensors, smart locks, video doorbells.

## 🔧 Contractor Recommendations
Provide guidance on what type of contractor to hire for each category of work — general contractor, occupational therapy home mod specialist, plumber, electrician. Note licensing and certification to look for.

## 💰 Cost Estimate by Priority
Provide cost estimates for each modification tier (must-do, should-do, nice-to-have) at the specified budget level. Note DIY vs. professional cost differences.`;

export async function POST(req: NextRequest) {
  try {
    const { homeType, residentAges, mobilityLevels, longTermStay, budgetTier, stories, caregiverNeeds, outdoorAccess } = await req.json();

    const userPrompt = `Generate a universal design and aging-in-place assessment:

- **Home Type**: ${homeType}
- **Current Resident Ages**: ${residentAges || "Not specified"}
- **Mobility Levels**: ${mobilityLevels}
- **Long-Term Stay Plans**: ${longTermStay}
- **Budget Tier**: ${budgetTier}
- **Home Structure**: ${stories}
- **Caregiver Needs**: ${caregiverNeeds}
- **Outdoor Access**: ${outdoorAccess}`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_API_KEY ? "gpt-4o" : "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (err: any) {
    console.error("Generate error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
