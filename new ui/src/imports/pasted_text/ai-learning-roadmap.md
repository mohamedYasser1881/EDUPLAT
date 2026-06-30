Design a premium, futuristic, enterprise-grade web application page for an AI-powered learning platform.

The page represents an "AI Generated Personalized Learning Roadmap" for a student.

IMPORTANT: This is NOT a static infographic, NOT a simple timeline, and NOT a graph network.

The roadmap must be designed as a large interactive learning journey occupying most of the page and acting as the main feature of the screen.

---

## GENERAL STYLE

* Modern SaaS platform UI
* Dark theme
* Futuristic but professional
* Premium educational technology product
* Clean enterprise dashboard aesthetic
* Subtle glassmorphism
* Soft neon glow effects
* Smooth shadows
* High-end product similar to Linear, Stripe, Vercel, Framer quality
* Arabic-first layout (RTL)
* Responsive desktop-first design
* 1920x1080 frame

---

## PAGE LAYOUT

Top section:

* Page title:
  "خريطة رحلتك التعليمية"

* Small description:
  "تم إنشاء هذا المسار بواسطة الذكاء الاصطناعي بناءً على نتائج التقييم الخاصة بك"

* Student progress summary card

Include:

* Student name
* Overall level
* Progress percentage
* Number of completed topics
* Number of weak topics

Below this section:

A very large roadmap area occupying most of the page height and width.

---

## ROADMAP STRUCTURE

The roadmap MUST follow a SINGLE CONTINUOUS PATH.

Extremely important:

DO NOT create a graph.
DO NOT create branches.
DO NOT connect multiple topics together.

Only ONE connected path from start to finish.

Visual behavior:

Start from the RIGHT side of the screen.

Move horizontally toward the LEFT.

When reaching the left edge:

Move downward.

Then continue horizontally toward the RIGHT.

When reaching the right edge:

Move downward.

Then continue horizontally toward the LEFT.

Repeat this pattern.

The roadmap should resemble a snake-like path.

Example:

Start →

Topic 1 → Topic 2 → Topic 3 → Topic 4

↓

Topic 5 ← Topic 6 ← Topic 7 ← Topic 8

↓

Topic 9 → Topic 10 → Topic 11

↓

Continue until roadmap end

The path must always remain visually connected.

The user should clearly see one continuous journey.

---

## TOPIC NODES

Each station on the roadmap represents one Topic.

Examples:

Machine Learning
Deep Learning
Computer Vision
NLP
LLMs
RAG

Every topic is a large interactive node.

Node shape:

3D floating map marker / roadmap checkpoint.

Each node contains:

* Topic title
* Status icon
* Topic score
* Progress indicator

---

## TOPIC STATUS COLORS

Topic level is determined from the student's assessment.

Green Node:

* Student already mastered this topic.
* Display checkmark icon.
* Green glow.

Red Node:

* Student needs a course.
* Display warning icon.
* Red glow.

Black / Dark Gray Node:

* Not assessed.
* Locked.
* Display lock icon.

Examples:

Green = Passed Topic

Red = Needs Learning

Black = Locked / Not Evaluated

---

## SUBTOPICS REPRESENTATION

Extremely important:

Subtopics are NOT displayed as separate topic nodes.

Subtopics are represented inside the connecting path segments.

Every path segment between two topic nodes contains mastery indicators.

Example:

Machine Learning
|
|
Deep Learning

The path between them represents subtopics such as:

* Statistics
* Linear Algebra
* Probability
* Regression

These subtopics belong to the path section itself.

---

## PATH SEGMENT COLORS

The path itself is intelligent.

Each segment color reflects mastery of subtopics.

Green:

Student is strong in this subtopic.

Red:

Student is weak in this subtopic.

Yellow:

Student needs revision.

The path should visually contain colored mastery indicators distributed along the route.

Important:

A Topic can be GREEN while some path indicators before it remain RED.

This is intentional.

Topic status and subtopic status are independent.

---

## HOVER INTERACTIONS

Design all elements as interactive UI components.

Topic Hover:

* Scale up slightly
* Lift upward
* Strong glow effect
* Show tooltip

Tooltip example:

Machine Learning

Score: 88%

Status: Passed

12 Subtopics

---

Path Hover:

When hovering any colored segment:

Display floating tooltip.

Example:

Statistics
Needs Review

or

Linear Algebra
Weak Area

or

Probability
Excellent

---

## CLICK INTERACTIONS

Clicking a topic opens a side panel.

Side panel includes:

* Topic overview
* Score
* AI feedback
* Resources
* Courses
* Recommended projects
* Subtopics breakdown

---

## 3D EFFECTS

The roadmap should feel alive.

Use:

* Floating effect
* Depth
* Layered shadows
* Ambient glow
* Smooth elevation

Nodes should look slightly elevated above the path.

---

## ANIMATIONS

Visualize animations in the design.

Page load:

1. Path draws progressively.
2. Nodes appear sequentially.
3. Colors populate the roadmap.
4. Current learning position pulses softly.

Hover:

* Glow increase
* Scale increase
* Slight upward movement

---

## ROADMAP SCALE

Very important:

Do NOT create a small roadmap.

The roadmap must dominate the page.

The roadmap should feel like a real learning map.

Users should immediately focus on it.

The design should communicate:

"Personalized AI Learning Journey"

rather than

"Simple roadmap graphic"

---

## FINAL GOAL

Create a premium interactive AI-generated learning journey UI where:

* Topics are intelligent checkpoints.
* Path segments represent subtopic mastery.
* One continuous snake-shaped route connects the entire roadmap.
* No branching.
* No graph structure.
* Large immersive roadmap experience.
* Modern dark futuristic educational product design.
* Production-ready SaaS quality suitable for a startup MVP and investor presentation.
