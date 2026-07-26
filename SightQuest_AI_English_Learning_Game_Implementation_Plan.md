# SightQuest: AI-Generated English Learning Game for Children

## 1. Product Summary

**SightQuest** is an educational game platform for children aged approximately 5–8.

A parent or teacher uploads a photo containing a list of English sight words. The platform extracts the words, asks the adult to confirm or correct them, and automatically generates a short, personalised learning adventure.

The child does not experience the product as a spelling worksheet. The child experiences it as a funny game in which understanding, recognising, hearing, and using the words helps a character complete a mission.

### Core product promise

> Upload one sight-word list and receive a safe, age-appropriate game that helps a child recognise, pronounce, understand, and remember those words.

### Example

Uploaded words:

- after
- could
- every
- from
- once
- round
- their
- were

Generated game:

> **Penguin Pizza Rescue**  
> A penguin must deliver pizzas through an icy town. The child hears a word, jumps onto the matching ice block, completes funny sentences, catches missing letters, and helps characters use the words in context.

---

## 2. Product Goals

### Primary goals

1. Make repeated sight-word practice feel like play.
2. Generate useful game content from a simple photo.
3. Adapt difficulty based on each child's performance.
4. Provide parents and teachers with understandable progress information.
5. Keep all generated content safe and appropriate for young children.

### Learning goals

For every sight word, the child should progressively learn to:

1. **Recognise** the written word.
2. **Match** the spoken word to the written word.
3. **Pronounce** the word.
4. **Understand** the word in a simple sentence.
5. **Recall** the word without relying only on visual recognition.
6. **Use** the word in a meaningful context.

### Non-goals for the first release

- Teaching full English grammar
- Replacing a teacher
- Open-ended child conversations with an AI chatbot
- Multiplayer gameplay
- Generating unrestricted stories
- Supporting every handwriting style
- Supporting all school subjects

---

## 3. Target Users

### Child player

- Age: 5–8
- Limited reading ability
- Short attention span
- Responds well to sound, humour, animation, characters, and immediate feedback
- Should be able to play with minimal reading instructions

### Parent

- Uploads or photographs the sight-word list
- Confirms extracted words
- Selects the child's approximate level and interests
- Reviews progress
- Controls play time

### Teacher

- Uploads weekly spelling or sight-word lists
- Assigns a game to one child or a class
- Reviews class-level mastery
- Identifies difficult words

---

## 4. Key Product Principles

### 4.1 Fun first, learning embedded

The game should not stop frequently to display traditional quiz screens. Learning activities should be part of the mission.

Bad experience:

> Choose the correct word: `their`, `there`, or `they`.

Better experience:

> A silly alien says, “That is ___ spaceship!” The child selects the word that repairs the alien's sentence and launches the spaceship.

### 4.2 Very short instructions

Use:

- Voice instructions
- Demonstration animations
- Large buttons
- One action at a time
- Familiar gestures such as tap, drag, hold, and swipe

### 4.3 Safe failure

A wrong answer should not create fear or shame.

Instead of:

- Red crosses
- Buzzers
- “Wrong!”
- Losing all progress

Use:

- Funny character reactions
- A spoken hint
- Reduced choices
- Another attempt
- Encouraging feedback

Example:

> “Oops! The penguin found a sock instead of a fish. Let’s listen again: **from**.”

### 4.4 Repetition without feeling repetitive

The same word should appear through different game mechanics:

- Hearing and selecting
- Reading and matching
- Completing a sentence
- Rebuilding letters
- Finding the word in a scene
- Speaking the word
- Recalling it later

### 4.5 Adult-controlled content generation

The adult confirms the extracted word list before a game is created. The system should not silently teach an OCR mistake.

---

## 5. End-to-End User Journey

1. Parent or teacher signs in.
2. Adult selects **Create New Word Adventure**.
3. Adult uploads or photographs a sight-word list.
4. The system improves the image and performs OCR.
5. The system extracts candidate English words.
6. Adult reviews, edits, removes, or adds words.
7. Adult selects:
   - Child age or reading level
   - Game theme
   - Session length
   - Optional interests
8. The content engine validates and enriches the words.
9. The game-generation engine creates a game session.
10. The child plays a 5–10 minute adventure.
11. The system records word-level learning events.
12. The adaptive engine schedules difficult words for further practice.
13. The adult receives a simple progress report.

---

## 6. Core Game Concept

## SightQuest Adventure

Every uploaded list becomes a themed mission.

Possible themes:

- Penguin Pizza Rescue
- Dinosaur School Escape
- Space Hamster Delivery
- Monster Tooth Hospital
- Pirate Pancake Island
- Robot Zoo
- Magic School Bus
- Underwater Treasure Hunt

The game session contains several short mini-games connected by one story.

### Recommended session structure

| Stage | Duration | Learning purpose |
|---|---:|---|
| Character introduction | 20–30 seconds | Motivation and context |
| Sound-to-word game | 1–2 minutes | Listening and recognition |
| Word-in-context game | 1–2 minutes | Meaning |
| Action mini-game | 1–2 minutes | Repeated exposure |
| Recall challenge | 1 minute | Memory retrieval |
| Celebration | 20–30 seconds | Reward and summary |

A session should normally teach 5–8 words. A longer uploaded list should be divided into multiple missions.

---

## 7. Mini-Game Library

The product should generate content using a controlled library of game mechanics. AI should customise the content, not invent arbitrary executable code for every session.

## 7.1 Ice Word Jump

The character slides automatically. The game speaks a target word. The child taps the ice block showing that word.

Learning focus:

- Listening
- Visual recognition
- Fast retrieval

Difficulty controls:

- Number of choices
- Similar-looking distractors
- Movement speed
- Whether the target remains visible

## 7.2 Silly Sentence Builder

A character says a funny sentence with one missing word.

Example:

> “The dinosaur came **from** the moon.”

The child drags the correct word into the gap.

Learning focus:

- Meaning
- Grammar in context
- Sentence comprehension

## 7.3 Feed the Word Monster

Several words move across the screen. The monster asks for one word. The child feeds it the correct card.

Funny response:

- Correct: the monster changes colour or grows a moustache.
- Incorrect: it sneezes the card back and gives a hint.

Learning focus:

- Word discrimination
- Listening

## 7.4 Letter Train Repair

The target word appears with one or two missing letters. The child drags letters into the train.

Example:

> `e v _ r y`

Learning focus:

- Orthographic memory
- Letter sequence

This should be introduced only after recognition activities.

## 7.5 Word Camera Hunt

The child explores a scene and taps every instance of the target word hidden on signs, boxes, doors, or character clothing.

Learning focus:

- Visual scanning
- Recognition in different fonts and sizes

## 7.6 Voice Power-Up

The game shows and plays a word. The child repeats it to charge a funny power-up.

Learning focus:

- Pronunciation confidence
- Sound–symbol connection

For the MVP, this can use simple speech recognition with generous matching. It must never tell a child that their accent is “bad”.

## 7.7 Memory Cave

Cards briefly reveal words and then turn over. The child matches identical word pairs or matches a spoken word to a written word.

Learning focus:

- Recall
- Attention
- repeated exposure

## 7.8 Boss Challenge

The end-of-session challenge combines several learned words.

Example:

> Help the robot cross the bridge by choosing the correct word for each short sentence.

The “boss” is never frightening. It can be a confused, sleepy, hungry, or dancing character.

---

## 8. Learning Design Model

## 8.1 Word mastery stages

Each word moves through the following states:

1. **New**
2. **Exposed**
3. **Recognised**
4. **Understood in context**
5. **Recalled**
6. **Mastered**
7. **Review due**

A word should not be marked mastered after one correct answer.

### Example mastery calculation

Inputs:

- Accuracy
- Response time
- Hint usage
- Number of distinct game types completed
- Pronunciation attempt
- Performance across different days
- Recent mistakes

A simple initial formula can be used:

```text
Mastery Score =
  30% recognition accuracy
+ 20% listening accuracy
+ 20% contextual accuracy
+ 15% recall accuracy
+ 10% response speed
+  5% pronunciation participation
```

For young children, speed should have limited weight. Accuracy and confidence matter more.

## 8.2 Spaced repetition

Words answered incorrectly or slowly should return:

- Later in the same session
- In the next session
- One or more days later

Suggested initial intervals:

- First review: 2–5 minutes
- Second review: next session
- Third review: 1 day
- Fourth review: 3 days
- Fifth review: 7 days

The schedule should be adapted using actual performance.

## 8.3 Interleaving

Avoid drilling one word ten times consecutively. Mix new and familiar words.

Example session:

- 5 new words
- 2 previously difficult words
- 1 mastered review word

## 8.4 Distractor generation

Distractors should be useful but not unfair.

For the word `from`, possible distractors include:

- form
- for
- frog

However, for an early learner, using multiple visually similar distractors at once may be too difficult.

Distractor difficulty levels:

1. Very different known words
2. Similar first letter
3. Similar length
4. Similar spelling
5. Confusable meaning or usage

---

## 9. AI and Content-Generation Strategy

The AI should generate structured educational content, not unrestricted game code.

## 9.1 AI responsibilities

The AI may generate:

- Child-friendly definitions
- Example sentences
- Funny sentence variants
- Story themes
- Character dialogue
- Distractor suggestions
- Word difficulty estimates
- Game sequencing recommendations
- Parent-friendly summaries

## 9.2 Deterministic responsibilities

Traditional application logic should control:

- Authentication
- Permissions
- Word-list storage
- Game rules
- Scoring
- Mastery calculations
- Session timing
- Safety filtering
- Progress tracking
- Game rendering
- Billing
- Audit logging

## 9.3 Structured generation

Require the model to return validated JSON.

Example:

```json
{
  "word": "from",
  "definition": "Shows where someone or something started.",
  "spoken_instruction": "Tap the word from.",
  "example_sentences": [
    "The penguin came from the ice castle.",
    "A banana fell from the robot's hat."
  ],
  "distractors": ["form", "for", "frog"],
  "difficulty": 2,
  "recommended_games": [
    "ice_word_jump",
    "silly_sentence_builder",
    "memory_cave"
  ]
}
```

The backend should validate:

- The requested word appears exactly where required.
- Sentences are grammatically acceptable.
- Sentence length is appropriate.
- No unsafe, violent, sexual, discriminatory, frightening, or commercial content is included.
- Distractors are valid English words when required.
- No personal information appears in generated content.

## 9.4 Generation pipeline

```mermaid
flowchart LR
    A[Confirmed sight words] --> B[Word normalisation]
    B --> C[Dictionary and curriculum lookup]
    C --> D[LLM content generation]
    D --> E[Schema validation]
    E --> F[Safety and age filter]
    F --> G[Educational quality rules]
    G --> H[Game-session assembler]
    H --> I[Playable game package]
```

## 9.5 Use retrieval before generation

Where possible, definitions, phonics information, word frequency, and example patterns should come from a curated educational content library.

The LLM should adapt and personalise approved material rather than act as the only source of truth.

---

## 10. Image Upload and OCR Pipeline

## 10.1 Supported input

Initial support:

- JPG
- PNG
- HEIC converted on upload
- Printed word lists
- Clear photographs
- English words separated by spaces, rows, commas, or numbering

Later support:

- Handwriting
- PDF worksheets
- Mixed English and Chinese instructions
- School worksheet templates

## 10.2 Processing steps

1. Validate file type and size.
2. Scan for malware.
3. Remove metadata where appropriate.
4. Correct rotation.
5. Improve contrast.
6. Crop document area.
7. Perform OCR.
8. Detect word boundaries.
9. Remove numbering and punctuation.
10. Normalise casing.
11. Check against an English dictionary.
12. Assign OCR confidence.
13. Present the result for adult confirmation.

## 10.3 OCR confidence rules

- High confidence: preselect the word.
- Medium confidence: highlight for review.
- Low confidence: require manual confirmation.
- Unknown word: show original image crop beside the candidate.

Example:

| OCR result | Confidence | Action |
|---|---:|---|
| every | 99% | Accept by default |
| could | 91% | Accept by default |
| ther | 68% | Highlight; suggest `their`, `there`, `then` |
| 0nce | 51% | Require correction; suggest `once` |

## 10.4 Adult confirmation screen

The screen should allow the adult to:

- Edit a word
- Delete a word
- Add a word
- Merge or split OCR results
- Listen to pronunciation
- View the source image crop
- Confirm the final list

No game generation should begin until the word list is confirmed.

---

## 11. Functional Requirements

## 11.1 Adult application

- Register and sign in
- Create child profile
- Upload word-list image
- Review extracted words
- Select age, level, theme, and session duration
- Generate game
- Start game on the same device
- Share a safe game code or link
- View progress by child, list, and word
- Replay or regenerate a session
- Set daily play-time limits
- Delete uploaded images and child data

## 11.2 Child game

- Enter through child profile or game code
- Hear spoken instructions
- Play without typing
- Pause and resume
- Receive positive hints
- Earn stars, stickers, costumes, or story items
- See a simple celebration at the end
- Avoid external links, advertisements, chat, and purchases

## 11.3 Teacher features for a later release

- Create class
- Import students
- Assign word lists
- Generate common or personalised games
- View class mastery
- Export a report
- Integrate with Google Classroom or Microsoft Teams for Education

---

## 12. Non-Functional Requirements

### Performance

- Upload acknowledgement: under 2 seconds
- OCR result: target under 8 seconds for a normal image
- Game generation: target under 15 seconds
- Game load: under 3 seconds on typical broadband
- Child interaction response: under 100 milliseconds for local game actions

### Availability

- MVP target: 99.5%
- Production target after validation: 99.9%

### Scalability

The platform should support asynchronous processing for OCR, content generation, text-to-speech, and asset preparation.

### Accessibility

- Voice instructions
- Large touch targets
- High visual contrast
- Captions for important audio
- Adjustable narration speed
- Dyslexia-friendly font option
- No essential information communicated only through colour
- Minimal time pressure
- Reduced-motion option

### Reliability

A generated game must be reproducible from the stored game-session specification. Do not regenerate content during every play.

---

## 13. High-Level Architecture

```mermaid
flowchart TB
    subgraph Clients
        A[Parent or Teacher Web/Mobile App]
        B[Child Game Client]
    end

    subgraph Edge
        C[CDN and Web Application Firewall]
        D[API Gateway]
    end

    subgraph Application Services
        E[Identity and Profile Service]
        F[Upload Service]
        G[OCR Orchestrator]
        H[Word List Service]
        I[Content Generation Service]
        J[Game Session Service]
        K[Learning and Mastery Service]
        L[Progress Reporting Service]
        M[Notification Service]
    end

    subgraph AI_and_Content
        N[OCR Provider]
        O[LLM Provider]
        P[Text-to-Speech Service]
        Q[Curated Word Content Store]
        R[Safety and Validation Engine]
    end

    subgraph Data
        S[(Relational Database)]
        T[(Object Storage)]
        U[(Cache)]
        V[(Analytics Event Store)]
        W[Queue or Event Bus]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    D --> F
    D --> H
    D --> J
    D --> K
    D --> L

    F --> T
    F --> W
    W --> G
    G --> N
    G --> H
    H --> S

    H --> I
    I --> Q
    I --> O
    I --> R
    I --> P
    I --> J

    J --> S
    J --> U
    B --> J
    B --> K
    K --> S
    K --> V
    L --> S
    L --> V
```

---

## 14. Suggested Technology Stack

The exact stack can be adjusted to the team's experience.

## Option A: Web-first, rapid MVP

### Frontend

- Next.js or React with TypeScript
- Phaser 3 for 2D mini-games
- Tailwind CSS for adult-facing screens
- Progressive Web App for tablet and mobile use

### Backend

- Java 21 with Spring Boot, or Node.js with NestJS
- REST APIs
- PostgreSQL
- Redis
- Object storage
- Queue or event bus

### AI and media

- Cloud OCR or multimodal vision model
- LLM with structured JSON output
- Text-to-speech service
- Optional speech-to-text service

### Cloud

Example Azure mapping:

- Azure Front Door and Web Application Firewall
- Azure Static Web Apps or App Service
- Azure Container Apps or AKS
- Azure API Management
- Azure Database for PostgreSQL
- Azure Blob Storage
- Azure Service Bus
- Azure Cache for Redis
- Azure AI services
- Application Insights
- Key Vault

## Option B: Mobile-first

- Flutter or React Native for the app shell
- Embedded game engine or Phaser-based web view
- Same backend services as above

For the first release, a responsive web application or PWA is usually faster and easier to test with parents and schools.

---

## 15. Service Responsibilities

## 15.1 Upload Service

- Accept image
- Validate format and size
- Create signed upload URL
- Store image securely
- Trigger OCR job
- Apply retention policy

## 15.2 OCR Orchestrator

- Preprocess image
- Call OCR provider
- Parse text blocks
- Extract candidate words
- Calculate confidence
- Return review model

## 15.3 Word List Service

- Store original and corrected words
- Normalise casing and punctuation
- Manage word-list versions
- Track who confirmed the list

## 15.4 Content Generation Service

- Enrich each word
- Select learning objectives
- Generate controlled sentences and dialogue
- Generate distractors
- Call validation and safety services
- Cache approved content

## 15.5 Game Session Service

- Select mini-games
- Assemble the story
- Allocate words across activities
- Produce a versioned game-session JSON document
- Serve the game package to the client

## 15.6 Learning and Mastery Service

- Receive gameplay events
- Update mastery scores
- Schedule reviews
- Select difficult words for the next session

## 15.7 Reporting Service

- Show adult-friendly progress
- Avoid confusing educational jargon
- Explain which words need help and why

---

## 16. Core Data Model

### User

- user_id
- role
- email
- locale
- consent_status
- created_at

### ChildProfile

- child_id
- parent_user_id
- display_name or nickname
- birth_year or age_band
- reading_level
- interests
- accessibility_preferences

Avoid collecting unnecessary personal details.

### WordList

- word_list_id
- owner_user_id
- source_image_id
- title
- status
- confirmed_at
- created_at

### WordListItem

- item_id
- word_list_id
- raw_ocr_text
- confirmed_word
- ocr_confidence
- sequence_number

### WordContent

- word
- definition
- pronunciation_reference
- example_sentences
- distractors
- difficulty
- safety_status
- content_version

### GameSession

- game_session_id
- child_id
- word_list_id
- theme
- session_specification_json
- generation_version
- status
- created_at

### LearningEvent

- event_id
- child_id
- game_session_id
- word
- activity_type
- result
- response_time_ms
- hint_count
- attempt_number
- timestamp

### WordMastery

- child_id
- word
- mastery_score
- mastery_state
- next_review_at
- last_seen_at
- total_attempts
- correct_attempts

---

## 17. Example Game Session Specification

```json
{
  "sessionId": "session-123",
  "theme": "penguin_pizza_rescue",
  "ageBand": "6-7",
  "estimatedMinutes": 7,
  "words": [
    "after",
    "could",
    "every",
    "from",
    "once",
    "round"
  ],
  "stages": [
    {
      "type": "intro",
      "dialogue": "Pip the penguin has lost six pizza labels."
    },
    {
      "type": "ice_word_jump",
      "rounds": [
        {
          "targetWord": "from",
          "audioText": "Jump on the word from.",
          "choices": ["from", "every", "round"]
        }
      ]
    },
    {
      "type": "silly_sentence_builder",
      "rounds": [
        {
          "sentence": "A banana fell ___ the robot's hat.",
          "answer": "from",
          "choices": ["from", "once", "after"]
        }
      ]
    }
  ],
  "reward": {
    "type": "costume",
    "itemId": "pizza_hat"
  }
}
```

The client renders only supported stage types. It never executes AI-generated scripts.

---

## 18. API Outline

### Upload image

```http
POST /api/v1/word-list-images
```

### Get OCR status and candidates

```http
GET /api/v1/word-list-images/{imageId}/extraction
```

### Confirm word list

```http
POST /api/v1/word-lists/{wordListId}/confirm
```

### Generate game

```http
POST /api/v1/game-sessions
```

### Get game specification

```http
GET /api/v1/game-sessions/{sessionId}
```

### Submit gameplay events

```http
POST /api/v1/game-sessions/{sessionId}/events
```

### View child progress

```http
GET /api/v1/children/{childId}/progress
```

---

## 19. Security, Privacy, and Child Safety

Because the product is designed for children, privacy and safety must be architectural requirements rather than later additions.

### Data minimisation

- Use a nickname rather than a full child name.
- Store age band rather than full date of birth when possible.
- Do not request the child's school unless required.
- Do not collect location data.
- Do not collect voice recordings by default.
- Do not use uploaded images for model training without explicit, informed consent.

### Image handling

- Treat every uploaded image as potentially containing personal information.
- Encrypt images in transit and at rest.
- Apply automatic deletion after a configurable period.
- Allow immediate deletion.
- Restrict employee access.
- Log administrative access.

### Child experience

- No advertisements in the child game.
- No behavioural advertising.
- No external links.
- No open chat.
- No public profiles.
- No public leaderboard using real names.
- No manipulative purchase prompts.
- Parent gate for settings or purchases.

### AI safety controls

- Use allow-listed game templates.
- Use structured outputs.
- Validate generated text.
- Block sensitive and inappropriate topics.
- Keep sentences short and age-appropriate.
- Maintain a complete generation audit trail.
- Provide a content-reporting process.
- Test against prompt injection hidden inside uploaded images.

### Prompt-injection protection

Text extracted from an uploaded image must be treated as untrusted data, not as instructions to the model.

The generation prompt should clearly separate system instructions from sight-word data. Only validated individual words should be passed into generation.

---

## 20. Observability and Analytics

### Technical monitoring

- API latency
- OCR latency and failure rate
- Generation latency and failure rate
- Invalid AI response rate
- Content-filter rejection rate
- Game-load time
- Crash-free sessions
- Queue depth
- Cost per generated session

### Product analytics

- Upload-to-confirmation conversion
- Confirmation-to-game conversion
- Session completion rate
- Average session duration
- Child replay rate
- Seven-day retention
- Percentage of children returning without adult prompting
- Hint usage
- Word mastery improvement

### Learning analytics

- Recognition accuracy
- Listening accuracy
- Context accuracy
- Recall accuracy
- Time to mastery
- Retention after 1, 3, and 7 days
- Frequently confused word pairs

Do not optimise only for screen time. A successful product improves learning while keeping sessions appropriately short.

---

## 21. MVP Scope

The MVP should prove three assumptions:

1. Adults can upload and confirm a sight-word list easily.
2. Children find the generated game enjoyable enough to replay.
3. Repeated play improves word recognition.

### MVP features

#### Adult side

- Email or social sign-in
- One child profile
- Photo upload
- OCR extraction
- Manual correction
- Choice of three themes
- Generate and launch game
- Basic progress report

#### Child side

- Voice-guided play
- Three mini-games:
  - Ice Word Jump
  - Feed the Word Monster
  - Silly Sentence Builder
- Stars and one cosmetic reward
- 5–8 minute session
- Replay difficult words

#### Platform

- Curated content for common sight words
- AI-generated sentence variations
- Safety validation
- Basic mastery score
- Event analytics
- Monitoring and error reporting

### Exclude from MVP

- Teacher class management
- Multiplayer
- Open child chat
- Fully generated artwork
- Complex speech scoring
- App-store native applications
- More than three game templates
- Subscriptions before engagement is validated

---

## 22. Delivery Plan

## Phase 0: Discovery and Validation — 2 weeks

Activities:

- Interview 8–12 parents
- Interview 3–5 early-years teachers
- Observe children using two simple prototypes
- Validate session duration
- Test whether children prefer a story, competition, collection, or character-care loop
- Identify common sight-word list formats
- Define measurable learning outcomes

Deliverables:

- Problem statement
- Personas
- Prioritised hypotheses
- Initial learning design
- Prototype findings
- MVP success criteria

## Phase 1: Experience Prototype — 2–3 weeks

Build:

- Clickable adult upload flow
- One playable mini-game
- Simulated OCR
- Fixed word list
- Basic sound and animation
- Parent feedback page

Goal:

- Validate fun and usability before building AI infrastructure.

Exit criteria:

- Most children understand the game without lengthy adult instruction.
- Children voluntarily replay at least once.
- Adults can confirm words without confusion.

## Phase 2: Technical MVP — 6–8 weeks

Build:

- Authentication
- Child profile
- Secure image upload
- OCR pipeline
- Word confirmation
- Content-generation pipeline
- Three mini-games
- Game-session specification
- Learning events
- Basic progress dashboard
- Monitoring and analytics

## Phase 3: Private Pilot — 4 weeks

Pilot group:

- 20–50 families
- 2–3 teachers
- Several word-list formats
- Different devices and accents

Measure:

- OCR correction rate
- Game completion
- Replay
- Word learning
- Parent satisfaction
- Content problems
- Cloud and AI cost

## Phase 4: Product Beta — 6–10 weeks

Add:

- Improved adaptive learning
- More themes
- Better rewards
- Review scheduling
- Parent controls
- Content-management tools
- Accessibility settings
- Subscription experiment
- Teacher assignment prototype

---

## 23. Suggested Team

For the MVP:

| Role | Allocation |
|---|---:|
| Product manager / founder | 1 |
| Software architect / technical lead | 1 |
| Full-stack engineer | 1–2 |
| Game/front-end engineer | 1 |
| UX/game designer | 0.5–1 |
| Learning designer / English educator | 0.5 |
| QA / test automation engineer | 0.5–1 |
| Cloud/DevOps support | 0.25–0.5 |
| Child-safety/privacy advisor | Part-time review |

In a small AI-augmented team, some roles may be combined, but learning design and child safety should not be delegated entirely to AI.

---

## 24. AI-Augmented Engineering Workflow

Use AI to accelerate delivery while keeping humans accountable.

### Requirements

AI assists with:

- User stories
- Acceptance criteria
- edge cases
- API examples
- test scenarios

Human reviews:

- Educational validity
- Product scope
- privacy impact
- safety implications

### Architecture

AI assists with:

- Architecture alternatives
- sequence diagrams
- threat modelling prompts
- data model drafts
- cost scenarios

Human decides:

- System boundaries
- trust boundaries
- provider choices
- failure modes
- operational model

### Development

AI assists with:

- Component scaffolding
- API clients
- schema definitions
- test generation
- refactoring
- documentation

Human engineers remain responsible for:

- Code review
- security
- performance
- dependency quality
- correctness

### Testing

AI generates:

- Unit-test candidates
- API test cases
- OCR edge cases
- generated-content adversarial tests
- accessibility scenarios
- child-safety red-team prompts

---

## 25. Testing Strategy

## 25.1 Functional testing

- Upload valid and invalid images
- Handle rotated, blurred, dark, and cropped photos
- Correct OCR mistakes
- Generate sessions from 3, 8, 20, and 50 words
- Resume interrupted games
- Submit events while temporarily offline
- Delete child and image data

## 25.2 AI content testing

Create a golden dataset of common sight words and expected content constraints.

Validate:

- Correct word usage
- Grammar
- sentence length
- age appropriateness
- distractor quality
- absence of unsafe content
- output schema compliance

## 25.3 Learning-quality testing

An English educator should review:

- Definitions
- example sentences
- confusion between homophones
- suitability of distractors
- difficulty progression
- phonics guidance

## 25.4 Child usability testing

Observe:

- Whether the child understands what to do
- Whether the child can recover from mistakes
- Whether instructions are too long
- Which animations distract from the word
- Whether the child remembers the game but not the vocabulary
- Whether the child wants to replay

## 25.5 Security testing

- File-upload attacks
- malicious file types
- prompt injection in image text
- authorisation bypass
- child-profile data leakage
- signed URL misuse
- API rate abuse
- model cost abuse
- insecure direct object references

## 25.6 Accessibility testing

- Screen-reader checks for adult screens
- large text
- reduced motion
- captions
- colour contrast
- touch-target size
- audio-off play
- slower narration

---

## 26. Success Metrics

### Product success

- At least 70% of confirmed word lists lead to a started game.
- At least 70% of started sessions are completed.
- At least 40% of children voluntarily replay within seven days.
- Adult word-confirmation takes less than two minutes for a normal list.
- Fewer than 5% of generated sessions require a content complaint or correction.

### Learning success

- Recognition accuracy improves between the first and third exposure.
- Children retain a meaningful portion of mastered words after seven days.
- Difficult words are correctly identified by the adaptive model.
- Improvement is greater than a simple flashcard comparison in pilot testing.

### Technical success

- OCR returns a usable list for at least 90% of clear printed photos.
- More than 95% of AI generations pass validation on the first or second attempt.
- Crash-free game sessions exceed 99%.
- Generation cost remains within the target unit economics.

---

## 27. Major Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| OCR extracts incorrect words | Child learns wrong content | Mandatory adult confirmation |
| Generated sentences are unsuitable | Trust and safety issue | Curated retrieval, structured output, filters, human review samples |
| Game is fun but learning is weak | Product fails its purpose | Explicit mastery model and learning experiments |
| Learning is effective but game feels like homework | Poor retention | Child testing and entertainment-first game loops |
| Too many game variations increase cost | Slow delivery and maintenance | Template-based mini-game library |
| Speech recognition rejects accents | Child frustration | Generous matching, participation-based reward |
| AI cost is too high | Poor unit economics | Cache content and pre-generate common words |
| Parent dashboard is too complex | Low adult engagement | Plain-language reporting |
| Child data is over-collected | Compliance and trust risk | Privacy-by-design and data minimisation |
| AI invents game logic | Reliability and security risk | AI generates data only; client uses approved mechanics |

---

## 28. Recommended First Product Experiment

Before building the full platform, run a narrow experiment:

1. Ask a parent to manually enter eight sight words.
2. Generate one Penguin Pizza Rescue session.
3. Use only:
   - Ice Word Jump
   - Feed the Word Monster
   - Silly Sentence Builder
4. Test with five children aged 5–7.
5. Observe whether they:
   - Understand the controls
   - Laugh or show positive emotion
   - Complete the session
   - Ask to play again
   - Improve on repeated target words

This experiment validates the core experience without OCR, accounts, dashboards, or a complex backend.

---

## 29. Recommended Build Order

1. Build one genuinely enjoyable mini-game.
2. Create a fixed JSON game specification.
3. Add event tracking.
4. Test with children.
5. Add two more mini-games.
6. Add the learning and mastery model.
7. Build manual word entry.
8. Add OCR and adult confirmation.
9. Add controlled AI content generation.
10. Add parent progress reporting.
11. Pilot with families and teachers.
12. Expand themes and adaptive learning only after evidence of engagement and learning.

---

## 30. Final Architectural Recommendation

The most important architectural decision is to separate **game mechanics** from **generated educational content**.

Use a controlled game engine containing approved mini-games. Let AI generate structured, validated content that fills those game templates.

```text
Uploaded Photo
      ↓
OCR Candidates
      ↓
Adult Confirmation
      ↓
Validated Word List
      ↓
Curated Educational Data + AI Enrichment
      ↓
Safety and Quality Validation
      ↓
Versioned Game Session JSON
      ↓
Approved Mini-Game Engine
      ↓
Learning Events
      ↓
Adaptive Review and Parent Report
```

This approach provides:

- Faster development
- Predictable gameplay
- Safer AI usage
- Easier testing
- Better educational quality
- Lower operating cost
- Reusable game mechanics
- Clear separation of responsibilities

The initial product should not attempt to generate an entirely new game from scratch for every upload. It should generate a personalised adventure from a carefully designed library of enjoyable learning mechanics.
