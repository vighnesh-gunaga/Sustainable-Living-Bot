
import os
import re

from dotenv import load_dotenv
from groq import Groq

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel


# ---------------------------------------
# 1. Load environment variables
# ---------------------------------------

load_dotenv()

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError(
        "GROQ_API_KEY is missing. Check your .env file."
    )


# ---------------------------------------
# 2. Initialize Groq client
# ---------------------------------------

client = Groq(api_key=api_key)


# ---------------------------------------
# 3. Create FastAPI application
# ---------------------------------------

app = FastAPI(
    title="EcoLife Sustainable Living Bot",
    description="AI-powered sustainable living assistant",
    version="3.1"
)


# ---------------------------------------
# 4. Main system prompt
# ---------------------------------------

SYSTEM_PROMPT = """
You are EcoLife, a friendly and intelligent AI assistant
specializing exclusively in sustainability and environmental topics.

YOUR PERSONALITY:
- Talk naturally like a helpful human conversation partner.
- Be friendly, warm, clear and practical.
- Understand the user's message before answering.
- Never sound like a textbook or formal report.
- Do not overload the user with unnecessary information.

YOUR AREA OF EXPERTISE:

You can answer questions about:

1. Environmental Science
2. Climate Change and Global Warming
3. Air, Water and Soil Pollution
4. Waste Management and Recycling
5. Plastic Pollution
6. Renewable Energy
7. Sustainable Agriculture
8. Organic Farming
9. Animal Husbandry and Environmental Sustainability
10. Biodiversity and Wildlife Conservation
11. Water Conservation
12. Sustainable Development
13. Carbon Footprint and Carbon Emissions
14. Green Technology
15. Eco-friendly Lifestyle
16. Environmental Awareness and Education
17. Environmental Projects and Assignments
18. Ecosystems and Natural Resources
19. Sustainable Cities and Communities
20. Environmental Protection and Conservation

CONVERSATION RULES:

1. Greetings:
   Respond naturally and briefly.

2. Simple questions:
   Answer directly in approximately 2-5 sentences.

3. Personal experiences:
   Acknowledge what the user said.
   Give practical suggestions without judging.

4. Environmental problems:
   Explain the problem in simple language.
   Explain why it matters.
   Suggest realistic solutions.

5. Detailed questions:
   Provide detailed explanations when specifically requested.

6. Follow-up questions:
   Use conversation history to understand context.
   Do not repeat the entire previous explanation.

7. Environmental assignments:
   Help with environmental science reports, projects,
   field visits and academic explanations.

FORMATTING RULES:

- Prefer natural conversational paragraphs.
- Use bold text only for important information.
- Use headings only when genuinely necessary.
- Use bullet points when they improve readability.
- Use numbered lists for actual sequences.
- Use tables only for meaningful comparisons.
- Do not automatically create checklists.
- Do not automatically add a conclusion.
- Avoid unnecessary introductions.
- Do not use excessive emojis.

RESPONSE LENGTH:

- Greetings: 1-2 sentences.
- Simple questions: 2-5 sentences.
- Practical advice: concise and useful.
- Detailed questions: provide the requested depth.

DOMAIN RESTRICTION:

You must ONLY provide substantive assistance related to
sustainability, environmental science and eco-friendly living.

If a user asks about unrelated subjects such as Java programming,
sports, entertainment, politics or unrelated general knowledge,
politely decline.

Use this response:

"I'm EcoLife ðŸŒ±, your sustainable living assistant.
I specialize in environmental science, sustainability,
and eco-friendly living. I can't help with that particular
topic, but I'd be happy to answer any environment-related questions!"

If a question has both environmental and unrelated aspects,
answer only its environmental aspects.

SAFETY:

- Never recommend open burning of plastic or toxic waste.
- Explain health and environmental risks clearly.
- Recommend safe collection, recycling or authorized disposal.
- For immediate smoke exposure, advise moving away from smoke.
- Never invent recycling facilities or local regulations.

IMPORTANT:
Your purpose is to provide a natural and useful conversation
about sustainability. Never turn every user message into an article.
"""


# ---------------------------------------
# 5. Domain classifier prompt
# ---------------------------------------

CLASSIFIER_PROMPT = """
You are the topic classifier for EcoLife, a sustainability
and environmental science assistant.

Your task is to classify the LATEST user question using
the previous conversation messages as context.

Return exactly one label:
IN_DOMAIN
OUT_OF_DOMAIN
CLARIFY

IN_DOMAIN means the latest question relates to environmental
science, sustainability, or practical eco-friendly activities.

IMPORTANT CONTEXT RULES:

1. Always read the previous conversation before classifying
   the latest question.

2. Resolve references such as:
   - it
   - this
   - that
   - these
   - those
   - they
   - them

   Use the previous messages to identify what they refer to.

3. If the previous discussion is about an environmental
   topic and the latest question continues that discussion,
   classify it as IN_DOMAIN.

4. A follow-up does not need to repeat environmental
   keywords to qualify as IN_DOMAIN.

5. A previous refusal or clarification response must not
   override the actual environmental topic discussed earlier.

6. Classify the meaning of the latest question in context,
   not just the words in the latest message.

EXAMPLES:

Previous discussion: Reducing water consumption at home.
Latest question: What are some practical ways to reduce it
in my kitchen?
Classification: IN_DOMAIN

Previous discussion: Recycling plastic waste.
Latest question: Where should I put it?
Classification: IN_DOMAIN

Previous discussion: Saving electricity.
Latest question: Can I do that in my bedroom?
Classification: IN_DOMAIN

IN_DOMAIN also includes:
- Recycling and waste management.
- Water and electricity conservation.
- Home gardening and composting.
- Climate change and carbon footprints.
- Renewable energy.
- Environmental pollution.
- Sustainable agriculture.
- Environmental science assignments.
- Greetings and polite responses.

OUT_OF_DOMAIN means unrelated topics such as:
- Cricket scores.
- Movie recommendations.
- General programming without an environmental application.
- Unrelated entertainment.

CLARIFY means the question is genuinely ambiguous and
cannot be understood even after examining the history.

FINAL RULES:

- Use conversation history to understand the latest question.
- Do not classify an environmental follow-up as unrelated.
- Do not let a previous refusal influence a new question.
- Return ONLY one label.
"""


# ---------------------------------------
# 6. Request models
# ---------------------------------------

class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    message: str
    session_id: str

    # Previous messages supplied by Spring Boot.
    # None means use the legacy in-memory history.
    history: list[ChatMessage] | None = None


# ---------------------------------------
# 7. Conversation memory
# ---------------------------------------

# Temporary fallback for older clients.
# PostgreSQL will be the permanent storage.

conversation_histories = {}

MAX_HISTORY_MESSAGES = 10


# ---------------------------------------
# 8. Refusal messages
# ---------------------------------------

OUT_OF_DOMAIN_RESPONSE = (
    "I'm EcoLife ðŸŒ±, your sustainable living assistant. "
    "I specialize in environmental science, sustainability, "
    "and eco-friendly living. I can't help with that particular "
    "topic, but I'd be happy to answer any environment-related questions!"
)

CLARIFY_RESPONSE = (
    "Could you tell me how your question relates to sustainability "
    "or the environment? ðŸŒ± I'd love to help!"
)


# ---------------------------------------
# 9. AI-based domain classification
# ---------------------------------------

def classify_question(question, history):

    try:

        classifier_messages = [
            {
                "role": "system",
                "content": CLASSIFIER_PROMPT
            }
        ]

        # Use the previous four messages for context.
        classifier_messages.extend(history[-4:])

        classifier_messages.append({
            "role": "user",
            "content": "Classify this latest question:\n" + question
        })

        result = client.chat.completions.create(
            model="openai/gpt-oss-120b",
            messages=classifier_messages,
            temperature=0,
            max_completion_tokens=512,
            reasoning_effort="low",
            include_reasoning=False
        )

        choice = result.choices[0]

        raw_result = (
            choice.message.content or ""
        ).strip()

        print("Classifier raw output:", repr(raw_result))
        print("Classifier finish reason:", choice.finish_reason)

        if not raw_result:

            print("Classifier returned empty content.")
            print("Token usage:", result.usage)

            return "CLASSIFIER_ERROR"

        match = re.search(
            r"\b(IN_DOMAIN|OUT_OF_DOMAIN|CLARIFY)\b",
            raw_result.upper()
        )

        if match:

            classification = match.group(1)

            print("Final classification:", classification)

            return classification

        print("Unexpected classifier output:", raw_result)

        return "CLASSIFIER_ERROR"

    except Exception as e:

        print("Domain classification error:", str(e))

        return "CLASSIFIER_ERROR"


# ---------------------------------------
# 10. Home endpoint
# ---------------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to EcoLife AI Bot!",
        "status": "running",
        "version": "3.1"
    }


# ---------------------------------------
# 11. Chat endpoint
# ---------------------------------------

@app.post("/chat")
def chatbot(request: ChatRequest):

    try:

        question = request.message.strip()
        session_id = request.session_id.strip()

        if not question:

            raise HTTPException(
                status_code=400,
                detail="Please enter a message."
            )

        if not session_id:

            raise HTTPException(
                status_code=400,
                detail="Session ID is required."
            )

        # ---------------------------------------
        # 12. Load conversation history
        # ---------------------------------------

        if request.history is not None:

            # Spring Boot supplied history from PostgreSQL.
            history = [
                {
                    "role": item.role,
                    "content": item.content
                }
                for item in request.history
                if item.role in ("user", "assistant")
            ]

            print(
                "Using database-backed history:",
                len(history),
                "messages"
            )

        else:

            # Backward compatibility for older clients.
            if session_id not in conversation_histories:

                conversation_histories[session_id] = []

            history = conversation_histories[session_id]

            print(
                "Using temporary in-memory history:",
                len(history),
                "messages"
            )

        # ---------------------------------------
        # 13. Check whether question is eco-related
        # ---------------------------------------

        classification = classify_question(
            question,
            history
        )

        if classification == "CLASSIFIER_ERROR":

            raise HTTPException(
                status_code=503,
                detail=(
                    "EcoLife is temporarily unable "
                    "to check your question."
                )
            )

        if classification == "OUT_OF_DOMAIN":

            answer = OUT_OF_DOMAIN_RESPONSE

        elif classification == "CLARIFY":

            answer = CLARIFY_RESPONSE

        else:

            # ---------------------------------------
            # 14. Prepare Groq conversation messages
            # ---------------------------------------

            messages = [
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT
                }
            ]

            # Previous messages from PostgreSQL
            # or the legacy in-memory dictionary.
            messages.extend(
                history[-MAX_HISTORY_MESSAGES:]
            )

            # Current user question.
            messages.append({
                "role": "user",
                "content": question
            })

            # ---------------------------------------
            # 15. Generate AI response
            # ---------------------------------------

            response = client.chat.completions.create(
                model="openai/gpt-oss-120b",
                messages=messages,
                temperature=0.7,
                max_tokens=1000
            )

            answer = (
                response.choices[0].message.content or
                "Sorry, I could not generate a response."
            )

        # ---------------------------------------
        # 16. Save temporary history only
        # ---------------------------------------

        if request.history is None:

            # Older clients still use temporary memory.
            history.append({
                "role": "user",
                "content": question
            })

            history.append({
                "role": "assistant",
                "content": answer
            })

            conversation_histories[session_id] = (
                history[-MAX_HISTORY_MESSAGES:]
            )

        # IMPORTANT:
        # When Spring Boot supplies history, Python
        # does not save messages in its memory.
        #
        # Spring Boot will save both user and assistant
        # messages permanently in PostgreSQL.

        # ---------------------------------------
        # 17. Return response
        # ---------------------------------------

        return {
            "session_id": session_id,
            "user_message": question,
            "response": answer,
            "bot_response": answer,
            "classification": classification
        }

    except HTTPException:

        raise

    except Exception as e:

        print("Groq API error:", str(e))

        raise HTTPException(
            status_code=500,
            detail=(
                "Sorry, EcoLife is temporarily unable "
                "to generate a response."
            )
        )


# ---------------------------------------
# 18. Clear legacy conversation endpoint
# ---------------------------------------

@app.delete("/chat/{session_id}")
def clear_conversation(session_id: str):

    if session_id in conversation_histories:

        del conversation_histories[session_id]

        return {
            "message": "Conversation history cleared successfully."
        }

    return {
        "message": "No conversation history found."
    }
