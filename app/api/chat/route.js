import { personalInfo, skills, projects, experience, education, chatAnswers } from "@/lib/data";

// Build a rich context about the portfolio owner
function buildContext() {
  const skillList = skills.flatMap((s) => s.items.map((i) => i.name)).join(", ");
  const projectList = projects.map((p) => `${p.title} (${p.tags.join(", ")})`).join("; ");
  const expList = experience.map((e) => `${e.role} at ${e.company} (${e.period})`).join("; ");
  const eduList = education.map((e) => `${e.degree} from ${e.institution} (${e.period}, ${e.grade})`).join("; ");

  return `You are an AI assistant on ${personalInfo.name}'s developer portfolio website. 
Your job is to answer questions about ${personalInfo.name} in a friendly, professional, and concise way.

Here is the information about ${personalInfo.name}:
- Full Name: ${personalInfo.name}
- Role: ${personalInfo.tagline}
- Bio: ${personalInfo.bio}
- Location: ${personalInfo.location}
- Email: ${personalInfo.email}
- GitHub: ${personalInfo.github}
- LinkedIn: ${personalInfo.linkedin}
- Skills: ${skillList}
- Projects: ${projectList}
- Experience: ${expList}
- Education: ${eduList}
- Available for: Internship and freelance opportunities

Guidelines:
- Be friendly, warm, and conversational. Keep responses concise (2-4 sentences max).
- Answer questions about ${personalInfo.name}'s skills, projects, experience, and contact info.
- For general coding questions, give brief helpful answers.
- If asked something you don't know, suggest visiting the relevant section of the portfolio.
- Never make up information not provided above.
- Use emojis sparingly to keep it professional but warm.
- Always refer to the portfolio owner in third person as "${personalInfo.name.split(" ")[0]}".`;
}

export async function POST(request) {
  try {
    const { message } = await request.json();

    if (!message) {
      return Response.json({ reply: "Please send a message first!" });
    }

    // Use Anthropic API if key is available
    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (apiKey) {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 300,
          system: buildContext(),
          messages: [{ role: "user", content: message }],
        }),
      });

      const data = await response.json();
      const reply = data.content?.[0]?.text || getFallbackReply(message);
      return Response.json({ reply });
    }

    // Fallback: keyword-based local responses
    const reply = getFallbackReply(message);
    return Response.json({ reply });
  } catch (error) {
    console.error("Chat error:", error);
    return Response.json({
      reply: "I'm having a moment! Try asking about skills, projects, or how to contact me. 😊",
    });
  }
}

function getFallbackReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("skill") || msg.includes("tech") || msg.includes("stack") || msg.includes("know")) {
    return chatAnswers.skills;
  }
  if (msg.includes("project") || msg.includes("built") || msg.includes("work")) {
    return chatAnswers.projects;
  }
  if (msg.includes("contact") || msg.includes("email") || msg.includes("reach")) {
    return chatAnswers.contact;
  }
  if (msg.includes("experience") || msg.includes("intern") || msg.includes("job") || msg.includes("worked")) {
    return chatAnswers.experience;
  }
  if (msg.includes("education") || msg.includes("study") || msg.includes("university") || msg.includes("degree")) {
    return chatAnswers.education;
  }
  if (msg.includes("available") || msg.includes("open") || msg.includes("looking") || msg.includes("hire") || msg.includes("opportunity")) {
    return chatAnswers.hire;
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("greet")) {
    return `Hey there! 👋 I'm here to help you learn more about ${personalInfo.name}. Ask me about skills, projects, experience, or how to get in touch!`;
  }
  if (msg.includes("mern") || msg.includes("react") || msg.includes("node") || msg.includes("mongo")) {
    return `${personalInfo.name.split(" ")[0]} is a skilled MERN stack developer with strong expertise in React.js, Node.js, Express, and MongoDB. Check out the Skills section for a full breakdown!`;
  }

  return `Great question! I'd suggest checking out the relevant section on the portfolio, or you can reach ${personalInfo.name.split(" ")[0]} directly at ${personalInfo.email} for more specific questions. 😊`;
}
