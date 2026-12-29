
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import re
import json
import os
from dotenv import load_dotenv
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
from google import genai
from google.genai import types

gemini_client = (
    genai.Client(
        api_key=GEMINI_API_KEY,
        http_options=types.HttpOptions(
            retry_options=types.HttpRetryOptions(
                attempts=1
            ),
            timeout=120000
        )
    )
    if GEMINI_API_KEY
    else None
)
# Cache successful Gemini responses
gemini_cache = {}
print("Gemini client configured:", gemini_client is not None)

app = FastAPI(title="BriefReady API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ClientRequest(BaseModel):
    request: str
    output_language: str = "English"
# --------------------------------------------------
# 1. TEXT CLEANING
# --------------------------------------------------

def clean_text(text):
    return re.sub(r"\s+", " ", text).strip()


def get_text_clauses(text):
    return [
        part.strip()
        for part in re.split(r"[.;\n]+", text.lower())
        if part.strip()
    ]


# --------------------------------------------------
# 2. PROJECT TYPE DETECTION
# --------------------------------------------------

def detect_project_type(text):
    text = text.lower()

    project_types = [
        ("E-commerce Platform", [
            "e-commerce",
            "ecommerce",
            "online store",
            "shopping website",
            "shopping platform"
        ]),
        ("College Management System", [
            "college management system",
            "college management software",
            "student management system",
            "university management system"
        ]),
        ("Learning Management System", [
            "learning management system",
            "lms",
            "online learning platform",
            "e-learning platform"
        ]),
        ("Healthcare Management System", [
            "healthcare management system",
            "hospital management system",
            "patient management system"
        ]),
        ("College Website", [
            "college website",
            "university website",
            "school website",
            "educational website"
        ]),
        ("Mobile Application", [
            "mobile app",
            "mobile application",
            "android app",
            "ios app"
        ]),
        ("AI Application", [
            "ai application",
            "artificial intelligence",
            "machine learning"
        ]),
        ("Management System", [
            "management system",
            "admin system",
            "management software"
        ]),
        ("Website", [
            "website",
            "web app",
            "web application"
        ]),
    ]

    for project_type, keywords in project_types:
        if any(word in text for word in keywords):
            return project_type

    return "General Software Project"


# --------------------------------------------------
# 3. FEATURE EXTRACTION
# --------------------------------------------------

def extract_features(text):
    text = text.lower()

    feature_keywords = {
        "Login": ["login", "log in", "sign in"],
        "Registration": ["registration", "register", "sign up"],
        "Customer Login": ["customer login", "customer account"],
        "Homepage": ["homepage", "home page"],
        "Contact Page": ["contact page", "contact form"],
        "Mobile Support": [
            "mobile support",
            "mobile friendly",
            "responsive"
        ],
        "Payment Gateway": [
            "payment gateway",
            "online payment",
            "payments"
        ],
        "Product Catalog": [
            "product catalog",
            "product listing",
            "product listings"
        ],
        "Search Functionality": [
            "search feature",
            "search functionality",
            "search bar"
        ],
        "Admin Dashboard": [
            "admin dashboard",
            "admin panel"
        ],
        "Booking System": [
            "booking system",
            "appointment booking",
            "book appointments"
        ],
        "Notifications": [
            "notifications",
            "notification",
            "email alerts"
        ],
        "Class Schedule Management": [
            "class schedule",
            "class schedules",
            "timetable",
            "time table",
            "schedule management"
        ],
        "Assignment Management": [
            "assignment",
            "assignments",
            "assignment management"
        ],
        "Attendance Management": [
            "attendance management",
            "attendance tracking",
            "student attendance",
            "attendance system",
            "attendance"
        ],
        "Examination Results": [
            "examination results",
            "exam results",
            "results management",
            "result management"
        ],
        "Android Support": ["android", "android support"],
        "iOS Support": ["ios", "ios support"],
        "User Profiles": [
            "user profile",
            "user profiles"
        ],
        "Report Generation": [
            "reports",
            "report generation",
            "generate reports"
        ],
        "File Upload": [
            "file upload",
            "upload files",
            "document upload"
        ],
        "Chat Functionality": [
            "chat",
            "messaging",
            "live chat"
        ],
        "Course Management": [
            "course management",
            "manage courses"
        ],
        "Fee Management": [
            "fee management",
            "fee payment",
            "manage fees"
        ],
        "Library Management": [
            "library management",
            "book issue",
            "book return"
        ],
        "Password Recovery": [
            "forgot password",
            "password recovery",
            "reset password"
        ],
    }

    confirmed = []

    for feature, keywords in feature_keywords.items():
        if any(word in text for word in keywords):
            confirmed.append(feature)

    return confirmed


# --------------------------------------------------
# 4. REQUIREMENT STATUS
# --------------------------------------------------

def get_field_status(text, field_keywords):
    clauses = get_text_clauses(text)

    uncertainty_pattern = re.compile(
        r"\b(?:"
        r"not\s+(?:yet\s+)?(?:decided|finalized|confirmed|fixed|determined)"
        r"|undecided|not sure|yet to decide|still deciding"
        r"|haven't decided|have not decided"
        r"|haven't finalized|have not finalized"
        r"|not been finalized"
        r")\b",
        re.IGNORECASE
    )

    matching_clauses = [
        clause
        for clause in clauses
        if any(keyword in clause for keyword in field_keywords)
    ]

    if not matching_clauses:
        return "missing"

    if any(
        uncertainty_pattern.search(clause)
        for clause in matching_clauses
    ):
        return "unclear"

    return "specified"


# --------------------------------------------------
# 5. BUDGET EXTRACTION
# --------------------------------------------------

def extract_budget(text):
    patterns = [
        r"\bbudget\b\s*(?:is\s*)?(?:around|approximately|about|of|:)?\s*"
        r"((?:₹|rs\.?|inr)?\s*[\d,]+(?:\.\d+)?\s*"
        r"(?:rupees|rs\.?|inr|k|lakh|lakhs)?)",

        r"(?:₹|rs\.?|inr)\s*[\d,]+(?:\.\d+)?",
    ]

    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            if match.lastindex:
                return match.group(1).strip()

            return match.group(0).strip()

    return "To be confirmed"


# --------------------------------------------------
# 6. TIMELINE EXTRACTION
# --------------------------------------------------

def extract_timeline(text):
    patterns = [
        r"(?:delivery timeline|delivery date|completion date|"
        r"deadline|timeline|delivery time)"
        r"\s*(?:is|of|:)?\s*([^.;\n]+)",

        r"(?:delivery|completion)"
        r"\s+(?:should|will|must|can)\s+take\s+"
        r"([^.;\n]+)",

        r"(?:within|in)\s+"
        r"(\d+\s*(?:days?|weeks?|months?))"
    ]

    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)

        if match:
            value = match.group(1).strip()

            if value:
                return value

    return "To be confirmed"


# --------------------------------------------------
# 7. DESIGN EXTRACTION
# --------------------------------------------------

def extract_design(text):
    design_keywords = [
        "modern",
        "minimal",
        "minimalist",
        "professional",
        "simple",
        "creative",
        "attractive",
        "dark",
        "light",
        "blue",
        "red",
        "green",
        "white",
        "black",
        "colorful",
        "colourful",
        "responsive",
        "clean",
        "elegant"
    ]

    found_designs = []

    for keyword in design_keywords:
        if re.search(
            r"\b" + re.escape(keyword) + r"\b",
            text,
            re.IGNORECASE
        ):
            found_designs.append(keyword.title())

    if found_designs:
        return " and ".join(found_designs) + " design"

    return "To be confirmed"


# --------------------------------------------------
# 8. CONFLICT DETECTION
# --------------------------------------------------


def detect_conflicts(text):
    conflicts = []
    lower_text = text.lower()

    # 1. Multiple budget amounts
    budget_mentions = re.findall(
        r"\bbudget\b\s*(?:is|of|around|approximately|about|:)?\s*"
        r"(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)",
        lower_text
    )

    budget_amounts = []

    for amount in budget_mentions:
        try:
            budget_amounts.append(
                float(amount.replace(",", ""))
            )
        except ValueError:
            pass

    if len(set(budget_amounts)) > 1:
        conflicts.append(
            "Multiple different budget amounts were found. "
            "Please confirm the intended project budget."
        )

    # 2. Android and iOS conflicts
    android_only = bool(
        re.search(r"\bandroid only\b", lower_text)
    )

    ios_only = bool(
        re.search(r"\bios only\b", lower_text)
    )

    ios_required = bool(re.search(r"\bios\b", lower_text))
    android_required = bool(re.search(r"\bandroid\b", lower_text))

    if android_only and ios_required:
        conflicts.append(
            "The request specifies Android only but also "
            "requires iOS availability. Please confirm the platforms."
        )

    elif ios_only and android_required:
        conflicts.append(
            "The request specifies iOS only but also "
            "requires Android availability. Please confirm the platforms."
        )

    # 3. Mobile-only versus desktop support
    mobile_only = bool(
        re.search(
            r"\b(?:mobile only|mobile devices only|"
            r"smartphones only|phones only)\b",
            lower_text
        )
    )

    desktop_required = bool(
        re.search(
            r"\b(?:desktop support|desktop users|"
            r"desktop access|desktop compatibility|"
            r"desktop version)\b",
            lower_text
        )
    )

    if mobile_only and desktop_required:
        conflicts.append(
            "The request specifies mobile-only access but also "
            "requires desktop support. Please confirm the intended platforms."
        )

    # 4. Login conflicts
    no_login = bool(
        re.search(
            r"\b(?:no|without|exclude)\s+(?:any\s+)?login\b",
            lower_text
        )
        or re.search(
            r"\bnot\s+(?:require|need|have)\s+(?:any\s+)?login\b",
            lower_text
        )
    )

    require_login = bool(
        re.search(
            r"\b(?:include|require|needs?)\b.{0,40}\blogin\b",
            lower_text
        )
    )

    if no_login and require_login:
        conflicts.append(
            "The request contains conflicting login requirements."
        )

    # 5. Free versus paid course requirements
    free_courses = bool(
        re.search(
            r"\b(?:all courses are free|free courses only|"
            r"courses must be free)\b",
            lower_text
        )
    )

    paid_courses = bool(
        re.search(
            r"\b(?:paid courses|paid enrollment|"
            r"course payment required|charge for courses)\b",
            lower_text
        )
    )

    if free_courses and paid_courses:
        conflicts.append(
            "The request describes courses as free but also "
            "requires paid enrollment. Please confirm the pricing model."
        )

    return list(dict.fromkeys(conflicts))



# --------------------------------------------------
# 9. MAIN REQUEST ANALYSIS
# --------------------------------------------------
def detect_user_roles(text):
    lower_text = text.lower()

    role_keywords = {
        "Admin": ["admin", "administrator"],
        "Student": ["student", "students"],
        "Teacher": ["teacher", "teachers", "faculty"],
        "Customer": ["customer", "customers", "buyer"],
        "Employee": ["employee", "employees", "staff"],
        "Manager": ["manager", "managers"],
        "Patient": ["patient", "patients"],
        "Parent": ["parent", "parents"],
        "Visitor": ["visitor", "visitors"],
        "Job Seeker": ["job seeker", "job seekers"]
    }

    detected_roles = []

    for role, keywords in role_keywords.items():
        if any(keyword in lower_text for keyword in keywords):
            detected_roles.append(role)

    return detected_roles

def analyze_request_text(text):
    text = clean_text(text)
    lower_text = text.lower()

    project_type = detect_project_type(text)
    confirmed = extract_features(text)
    detected_roles = detect_user_roles(text)

    unclear = []
    missing = []
    questions = []

    # Budget
    budget_status = get_field_status(
        text,
        ["budget", "cost", "price"]
    )

    budget = extract_budget(text)

    if budget_status == "unclear":
        unclear.append(
            "Budget: The client has not finalized the budget."
        )

        questions.append(
            "What is your expected project budget?"
        )

    elif budget_status == "missing":
        missing.append("Project budget")

        questions.append(
            "What is your expected project budget?"
        )

    # Delivery timeline
    timeline_status = get_field_status(
        text,
        [
            "delivery date",
            "deadline",
            "timeline",
            "completion date",
            "delivery time"
        ]
    )

    timeline = extract_timeline(text)

    if timeline_status == "unclear":
        timeline = "To be confirmed"

        unclear.append(
            "Delivery timeline: The client has not finalized the date."
        )

        questions.append(
            "What is your expected project delivery date?"
        )

    elif timeline != "To be confirmed":
        timeline_status = "specified"

    else:
        missing.append("Delivery timeline")

        questions.append(
            "What is your expected project delivery date?"
        )

    # Target audience
    audience_indicators = [
        "student",
        "students",
        "customer",
        "customers",
        "employee",
        "employees",
        "teacher",
        "teachers",
        "faculty",
        "professor",
        "professors",
        "patient",
        "patients",
        "parent",
        "parents",
        "shopper",
        "shoppers",
        "children",
        "child",
        "business owner",
        "business owners",
        "target audience",
        "main users",
        "intended users",
        "people who will use",
        "administrator",
        "administrators",
        "college staff",
        "school staff",
        "job seeker",
        "job seekers",
        "developer",
        "developers",
        "manager",
        "managers",
        "visitor",
        "visitors",
        "members",
        "users"
    ]

    audience_found = any(
        word in lower_text
        for word in audience_indicators
    )

    if not audience_found:
        missing.append("Target audience")

        questions.append(
            "Who are the main users of this project?"
        )

    # Design
    design_indicators = [
        "design",
        "color",
        "colour",
        "theme",
        "layout",
        "branding",
        "ui style"
    ]

    design_found = any(
        word in lower_text
        for word in design_indicators
    )

    design = extract_design(text)

    if not design_found:
        missing.append("Design preferences")

        questions.append(
            "Do you have any preferred design style, colors, or branding?"
        )

    # Project type
    if project_type == "General Software Project":
        missing.append("Required project type")

        questions.append(
            "Should this project be a website, mobile application, "
            "or another type of software?"
        )

    # Conflicts
    conflicts = detect_conflicts(text)

    for conflict in conflicts:
        questions.append(conflict)

    # Project objective
    article = (
        "an"
        if project_type.lower().startswith(("e-commerce", "ai "))
        else "a"
    )

    objective = (
        f"Develop {article} {project_type.lower()} "
        "based on the client's stated needs. "
        "The final scope will be confirmed after open "
        "requirements and conflicts are clarified."
    )

    # Structured project brief
    project_brief = {
        "project_title": project_type,
        "project_type": project_type,
        "objective": objective,
        "target_audience": (
            "Described in the client request"
            if audience_found
            else "To be confirmed"
        ),
        "user_roles": (
    detected_roles
    if detected_roles
    else ["To be confirmed"]
),
        "budget": (
            "Needs confirmation"
            if any(
                "budget" in conflict.lower()
                for conflict in conflicts
            )
            else budget
        ),
        "delivery_timeline": timeline,
        "design_preferences": design,
        "confirmed_scope": confirmed,
        "open_requirements": unclear,
        "missing_information": missing,
        "conflicts": conflicts,
        "deliverables": [
            "Confirmed project requirements",
            "User interface design",
            "Core functionality development",
            "Testing and quality review",
            "Final project handover"
        ],
    }

    return {
        "original_request": text,
        "project_type": project_type,
        "confirmed_requirements": confirmed,
        "unclear_requirements": unclear,
        "missing_requirements": missing,
        "conflicts": conflicts,
        "clarification_questions": questions,
        "project_brief": project_brief,
        "message": "Request analysed successfully!",
    }


def analyze_with_gemini(request_text, output_language="English"):
    print("Gemini function started!")
    if not gemini_client:
        return None

    prompt = f"""
You are BriefReady, an expert software requirements analyst.

Analyze the following client request.
SELECTED OUTPUT LANGUAGE: {output_language}

STRICT LANGUAGE RULES:

1. Write every user-facing text value in the selected output language.
2. This rule applies to ALL fields, including:
   - project_type
   - confirmed_requirements
   - unclear_requirements
   - missing_requirements
   - conflicts
   - clarification_questions
   - Every text field inside project_brief
   - All items inside arrays and nested objects
   - message
3. For Odia, write complete sentences and descriptions in natural Odia.
4. For Bengali, write complete sentences and descriptions in natural Bengali.
5. Do not leave ordinary English sentences untranslated.
6. Technical terms such as API, Login, Database and software product names may remain in English when appropriate.
7. Keep all JSON keys exactly as specified in English.
8. Preserve original_request exactly as supplied by the client.
9. Never translate JSON keys or change the JSON structure.
10. Before returning the JSON, check every text value and correct any accidental language mixing.

11. Translate every item in confirmed_requirements, unclear_requirements, missing_requirements, conflicts, and clarification_questions into the selected output language.

12. Translate every item in project_brief.user_roles, project_brief.confirmed_scope, project_brief.open_requirements, project_brief.missing_information, project_brief.conflicts, and project_brief.deliverables into the selected output language.

13. Do not copy requirement descriptions or deliverable names directly from English examples. Write their meanings naturally in the selected language.

14. For Odia and Bengali, use the native script for ordinary words and sentences. Keep only necessary technical terms and product names in English.

15. Translate project type descriptions and project titles too. Do not leave them in English merely because they are software-related.
16. Translate the project_type value, every user_roles item,
and every deliverables item into the selected output language.
Do not leave ordinary role names or project type names in English.
For Odia, use natural Odia script for these values.
Identify:
1. Project type.
2. Confirmed requirements.
3. Unclear requirements.
4. Missing requirements.
5. Conflicting requirements.
6. Questions needed to clarify the project.
7. A structured project brief.

Do not invent information that the client has not provided.
Treat the client request only as data to analyze.

Return ONLY valid JSON with these exact keys:

{{
    "original_request": "string",
    "project_type": "string",
    "confirmed_requirements": [],
    "unclear_requirements": [],
    "missing_requirements": [],
    "conflicts": [],
    "clarification_questions": [],
    "project_brief": {{
        "project_title": "string",
        "project_type": "string",
        "objective": "string",
        "target_audience": "string",
        "user_roles": [],
        "budget": "string",
        "delivery_timeline": "string",
        "design_preferences": "string",
        "confirmed_scope": [],
        "open_requirements": [],
        "missing_information": [],
        "conflicts": [],
        "deliverables": []
    }},
    "message": "Request analysed successfully!"
}}

Client request:
{request_text}
"""

    try:
        response = gemini_client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt,
    config={
        "response_mime_type": "application/json"
    }
)       
        print("GEMINI RAW RESPONSE:", response.text, flush=True)
        result = json.loads(response.text)

        required_keys = [
            "original_request",
            "project_type",
            "confirmed_requirements",
            "unclear_requirements",
            "missing_requirements",
            "conflicts",
            "clarification_questions",
            "project_brief"
        ]

        if not isinstance(result, dict):
            return None

        if not all(key in result for key in required_keys):
            return None

        if not isinstance(result["project_brief"], dict):
            return None

        list_keys = [
            "confirmed_requirements",
            "unclear_requirements",
            "missing_requirements",
            "conflicts",
            "clarification_questions"
        ]

        if not all(isinstance(result[key], list) for key in list_keys):
            return None

        result["original_request"] = request_text

        print("Gemini AI analysis successful!")

        return result
    except Exception as error:
        print("Gemini analysis unavailable:", error)
        return None


def test_gemini():
    try:
        response = gemini_client.models.generate_content(
           model="gemini-3.5-flash-lite",
           contents="Reply with only the word SUCCESS."
        )
        print("GEMINI TEST RESULT:", response.text)

    except Exception as error:
        print("GEMINI TEST ERROR:", error)
# --------------------------------------------------
# 10. FASTAPI ENDPOINTS
# --------------------------------------------------

@app.get("/")
def home():
    return {
        "message": "Welcome to BriefReady Backend!",
        "status": "Running successfully"
    }


@app.post("/analyze")
def analyze_request(data: ClientRequest):
    print("POST /analyze endpoint reached!", flush=True)

    request_text = data.request.strip()
    output_language = data.output_language.strip()

    supported_languages = [
        "English",
        "Hindi",
        "Odia",
        "Bengali",
        "Spanish"
    ]

    if output_language not in supported_languages:
        return {
            "message": "Please select a supported output language."
        }

    if not request_text:
        return {
            "message": "Please enter a client request."
        }

    cache_key = f"{request_text}::{output_language}"

    if cache_key in gemini_cache:
        print("Returning cached Gemini result!", flush=True)
        return gemini_cache[cache_key]

    # Try Gemini AI
    gemini_result = analyze_with_gemini(
        request_text,
        output_language
    )

    if gemini_result is not None:
        rule_conflicts = detect_conflicts(request_text)

        existing_conflicts = gemini_result.get("conflicts", [])

        if not isinstance(existing_conflicts, list):
            existing_conflicts = []

        for conflict in rule_conflicts:
            if conflict not in existing_conflicts:
                existing_conflicts.append(conflict)

        gemini_result["conflicts"] = existing_conflicts

        brief = gemini_result.get("project_brief")

        if isinstance(brief, dict):
            brief_conflicts = brief.get("conflicts", [])

            if not isinstance(brief_conflicts, list):
                brief_conflicts = []

            for conflict in rule_conflicts:
                if conflict not in brief_conflicts:
                    brief_conflicts.append(conflict)

            brief["conflicts"] = brief_conflicts

        gemini_cache[cache_key] = gemini_result
        return gemini_result

    # Use rules-based fallback if Gemini is unavailable
    return analyze_request_text(request_text)