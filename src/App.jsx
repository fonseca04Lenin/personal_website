import { useRef, useState, useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { track } from '@vercel/analytics'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './App.css'

const projects = [
  {
    id: 16,
    name: "ALFRED — Private AI Assistant",
    description: "A personal assistant that runs an open-source AI model on my own Mac, so my calendar, money and notes never leave it. It plans my free time, tracks bills and goals, and answers from my own documents, and in testing it picked the right one of its 20 tools 57 times out of 57.",
    date: "December 2026",
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Ollama", "qwen3:8b", "Tool calling", "RAG", "Next.js", "React", "TypeScript", "Tailwind CSS", "Playwright", "pytest", "Telegram Bot API", "Whisper", "OAuth 2"],
    screenshot: "/screenshots/alfred-ask.jpg",
    visualAlt: "ALFRED's Ask screen, using made-up demo data: a question about Saturday and three numbered options with times, places and prices",
    details: "ALFRED is a single-user assistant I designed and built end to end. It plans outings around my calendar, budget and travel limit, builds a morning brief, tracks job postings, bills and goals, and answers questions from my own notes and PDFs with the file and page cited. The model, qwen3:8b through Ollama, runs on a 16 GB Mac; an optional cloud model sits behind a monthly spending cap and only ever sees questions with nothing private in them. If the cloud refuses or the cap is reached, the local model answers instead and says why. The AI works through 20 typed tools such as find time on my calendar, check whether I can afford something, and show what I owe next. Anything that changes data first shows a confirmation card, and text from web pages or documents is treated as information, never as instructions. I wrote a benchmark that checks the model on every tool. Latest run: the right tool 57 of 57 times, valid arguments 57 of 57, 0 of 9 invented facts, 0 of 9 obeyed a hostile web page, and a median answer in 4.6 seconds. The benchmark also found two real faults, which I fixed: the model said it had remembered something without actually saving it (0 of 12 correct), and a tool was hidden from a question that needed it. Sending each question only the tools for its topic cut the prompt by a third, from 2,067 to 1,376 tokens. The back end is about 18,700 lines of Python 3.13 with FastAPI and PostgreSQL: 132 API operations, 13 database migrations and a database-backed job queue. The front end is about 11,000 lines of Next.js 16, React 19 and Tailwind with a typed API client, speech input through local Whisper, and a Telegram bot with approval buttons. It is backed by 605 API tests, 16 front-end tests and 12 Playwright journeys that run on phone and desktop sizes with automated accessibility scans and a scan for leaked secrets, plus 17 written design decisions. Telegram, TickTick, Google Calendar and Ticketmaster are built and tested against simulated services but not yet run live. The screenshot uses made-up demo data, and the code is in a private repository."
  },
  {
    id: 5,
    name: "Paper Trading Arena",
    description: "Think fantasy sports, but the players are trading bots. Seven bots trade pretend money on real stock prices, and every trade comes with a plain-English reason.",
    date: "November 2026",
    tech: ["Rust", "Axum", "sqlx", "Python", "FastAPI", "WebSockets", "PostgreSQL", "LISTEN/NOTIFY", "Next.js", "TypeScript", "Alpaca API", "Docker", "Railway", "Neon", "Vercel", "GitHub Actions"],
    images: ["/trading-arena-placeholder.jpg"],
    screenshot: "/screenshots/arena-daily.jpg",
    visualAlt: "The Arena Daily front page with a headline, a leaderboard of trading bots and a feed of recent trades with reasons",
    details: "Built an event-driven paper-trading platform end to end. Python workers ingest live Alpaca bars into Postgres, seven rule-based bots (including a moving-average crossover, a mean-reverting Rubber Band, a Breakout and an Index benchmark) turn them into signals, and a Rust (Axum, sqlx, rust_decimal) execution service applies the risk rules and records each fill, position and cash change in a single database transaction. It is idempotent and refuses to start unless it points at Alpaca's paper endpoint. Plain Postgres LISTEN/NOTIFY streams bar, trade and equity events to a FastAPI WebSocket gateway, so there is no Redis or Kafka. The Next.js front end is laid out as a daily newspaper: a leaderboard (The Form), a trade feed with the reason behind every trade (The Wire), and a backtester (The Handicapper's Desk) that runs the same pure strategy functions as the live workers. Deployed as five Railway services with a Neon database and a Vercel front end, with CI running the Python, Rust and TypeScript tests.",
    github: "https://github.com/fonseca04Lenin/bot-trading-arena",
    live: "https://bot-trading-arena.vercel.app"
  },
  {
    id: 1,
    name: "Stock Watchlist",
    description: "A website for keeping an eye on stocks: live prices that update on their own, price alerts, news, and an AI assistant you can ask questions.",
    date: "April 2024 - Present",
    tech: ["Python", "Flask", "React", "TypeScript", "WebSockets", "Firebase", "Firestore", "Yahoo Finance API", "Alpaca API", "Google Gemini AI", "Stripe", "REST APIs", "Railway", "Vercel", "Gunicorn"],
    images: ["/stock-app-placeholder.jpg"],
    screenshot: "/screenshots/stock-sage.jpg",
    visualAlt: "Stock Sage home screen with live index prices, an S&P 500 chart and AI research tools",
    details: "Started in 2024 as a small Python app and rebuilt in 2026 into a full-stack product. A Flask API pulls live prices from five or more market data APIs with automatic fallback and pushes them to a React and TypeScript front end over WebSockets. Users sign in with Firebase, keep a watchlist in Firestore, set price alerts, read market and company news, and ask an LLM-powered advisor about a stock. Paid subscriptions run through Stripe, and an automated test suite covers the back end. The front end is deployed on Vercel and the API on Railway.",
    github: "https://github.com/fonseca04Lenin/Project-2",
    live: "https://www.aistocksage.com/"
  },
  {
    id: 13,
    name: "Omaha Weather Notifier",
    description: "Sends the Omaha weather to my phone at 6 AM, noon and 5 PM, with storm warnings and a tip on what to wear.",
    date: "December 2026",
    tech: ["Node.js", "JavaScript", "croner", "ntfy", "NWS API", "METAR", "Railway"],
    screenshot: "/screenshots/omaha-weather-notifier.jpg",
    visualAlt: "Terminal output of the weather notification: 38°F and mostly cloudy in Omaha, with wind, snow chance, forecast and a coat reminder",
    details: "I wanted the weather on my phone before I leave the house without opening an app, so I built a Node.js worker that runs on Railway and sends a push notification through ntfy three times a day. Current conditions come from the official METAR station at Eppley Airfield, falling back to the National Weather Service, two other local stations and then Open-Meteo, and any reading older than 90 minutes is skipped. Feels-like temperatures use the NWS wind chill and heat index formulas. Active NWS alerts raise the notification's priority so severe weather stands out, and if every source fails it sends a failure notice instead of going silent. A health endpoint shows the last run and the next scheduled ones."
  },
  {
    id: 14,
    name: "FinancesReminder",
    description: "Every time I use a credit card, my phone tells me what I spent and how much of my monthly budget is left.",
    date: "December 2026",
    tech: ["Python", "FastAPI", "Gmail API", "Google Pub/Sub", "PostgreSQL", "SQLite", "Vercel", "pytest"],
    screenshot: "/screenshots/finances-reminder.jpg",
    visualAlt: "Terminal output showing a purchase notification and monthly totals by card, using made-up sample transactions",
    details: "A personal tool that turns bank alert emails into instant spending notifications. Gmail pushes inbox changes through Google Pub/Sub to a FastAPI app on Vercel, which parses purchase alerts from Amex, Capital One, Chase and Cobalt Credit Union, stores each transaction in Postgres, and sends my phone the amount, the merchant and how much of the monthly budget is gone. Access to Gmail is read-only. Duplicate pushes are ignored, a daily cron job renews the Gmail watch and catches anything missed, and alerts it can't read are flagged instead of dropped. It can also run locally with SQLite. The transactions in the screenshot are sample data."
  },
  {
    id: 15,
    name: "Bank Queue Simulation",
    description: "Simulates a busy bank line to show how much the right data structure matters: one version stays fast with a million customers, the other slows to a crawl.",
    date: "December 2026",
    tech: ["Python", "Data Structures", "Priority Queues", "Algorithm Analysis", "matplotlib"],
    screenshot: "/screenshots/bank-queue-sim.jpg",
    visualAlt: "Charts of running time against number of customers: the unsorted list grows quadratically while the binary heap stays nearly flat",
    details: "Simulates a bank with several tellers and three customer classes (VIP, Elderly and Regular), where anyone who waits past a patience limit leaves the line. I wrote the event queue twice, as a binary min-heap and as an unsorted list with a linear scan, then timed both as the number of customers doubled. At 16,000 customers the heap took about 0.14 seconds and the list about 15.3, and the heap handled over a million customers in under 17 seconds. Randomized tests confirm both versions give identical results. Built for my CSCI 4100 course.",
    github: "https://github.com/fonseca04Lenin/csci4100-project4-bank-queue-sim"
  },
  {
    id: 9,
    name: "SMA Crossover Trading Bot",
    description: "A small program that makes one simple trading decision each morning, on a practice account with pretend money, and writes down exactly why.",
    date: "November 2026",
    tech: ["Python", "pandas", "yfinance", "Alpaca API", "python-dotenv", "macOS launchd"],
    screenshot: "/screenshots/sma-trading-bot.jpg",
    visualAlt: "Log from a scheduled bot run: it fetches 100 days of AAPL prices, compares SMA20 with SMA50, finds no crossover and places no trade",
    details: "Built a configurable Python trading bot that compares 20-day and 50-day simple moving averages using completed daily price data from yfinance. Detects golden and death crosses and submits buy or sell orders through the Alpaca API, using a simulated paper account by default. Includes market-calendar checks, position checks before selling, dry-run support, and detailed decision and order logging. Supports automated weekday execution through macOS launchd. The screenshot shows the log of a real scheduled run, with the account ID and balance hidden.",
    github: "https://github.com/fonseca04Lenin/sma-crossover-trading-bot"
  },
  {
    id: 8,
    name: "Parks I've Wandered",
    description: "I wrote a script that parses my Google Maps location history to pull out every park, nature landmark and roadside stop I've been to, then pinned all 32 of them on an interactive 3D map.",
    date: "November 2026",
    tech: ["JavaScript", "MapLibre GL JS", "three.js", "WebGL", "D3.js", "TopoJSON", "Node.js", "Google Maps Timeline", "Esri World Imagery", "AWS Terrain Tiles", "Vercel"],
    images: ["/parks-ive-wandered-placeholder.jpg"],
    screenshot: "/screenshots/Parks-Ive-Wandered.jpg",
    visualAlt: "3D satellite view of Yellowstone and Grand Teton with glowing park beacons, low-poly pine markers and an orange road-trip route",
    details: "I wanted to see my road trips the way I remember them, so I built a Node.js script that parses my Google Maps Timeline export, runs a point-in-polygon test on the raw GPS points against the NPS boundary polygons of all 63 US national parks, and groups the visits into trips. It found 8 national parks, 20 nature landmarks and 4 other stops across 2 road trips covering about 4,500 miles. Visits from before Timeline existed I dated from photo locations in Google Photos. The script simplifies each route, trims it near home for privacy, and writes everything to a JSON file the map reads; the raw location export never leaves my computer, and hand corrections live in a separate overrides file. On the front end, the map is MapLibre GL JS with Esri World Imagery, AWS terrain elevation tiles, hillshading and sky, so mountains and canyons stand up in 3D. Each place is a low-poly three.js model rendered in a custom WebGL layer, TopoJSON draws the state borders, D3.js handles date formatting, and a soundtrack is synthesized live with the Web Audio API. Clicking a pin flies the camera down into the terrain, shows the visit date and trip day, and draws that trip's route across the landscape. It's a static site deployed on Vercel.",
    github: "https://github.com/fonseca04Lenin/parks-ive-wandered",
    live: "https://parks-ive-wandered.vercel.app"
  },
  {
    id: 12,
    name: "Peer Service Marketplace",
    description: "A small TaskRabbit-style site where people offer and book local services, pay through the site, and leave reviews. A team of six built it for a capstone course.",
    date: "April 2026",
    tech: ["React", "Django REST Framework", "Python", "AWS EC2", "Selenium", "Git"],
    screenshot: "/screenshots/peer-market.jpg",
    visualAlt: "Marketplace search page listing local services in Omaha with prices, categories and a location filter, using demo listings",
    details: "A six-person team built a marketplace where people offer and book local gig services such as tutoring, handyman work and tech help. Customers list and book services, message providers, pay through the platform with the money held in escrow until the service is delivered (with refunds on cancellation), and leave reviews. The back end is a Django REST API split into bookings, messaging, payments, reviews, services and users apps, the front end is React, and the app runs on an AWS EC2 server with Selenium end-to-end tests. I owned the Git repository and wrote about 70% of the commits.",
    github: "https://github.com/fonseca04Lenin/peer-service-marketplace"
  },
  {
    id: 6,
    name: "BERT vs. DistilBERT Sentiment Analysis",
    description: "If you shrink an AI model to make it faster, how much accuracy do you lose? I compared two language models at telling positive movie reviews from negative ones.",
    date: "May 2026",
    tech: ["Python", "BERT", "DistilBERT", "Natural Language Processing", "Model Evaluation"],
    screenshot: "/screenshots/transformer-sentiment.jpg",
    visualAlt: "Training output comparing BERT at 92.4% accuracy with DistilBERT at 91.4% accuracy, with parameter counts and training times",
    details: "Fine-tuned BERT and DistilBERT on the IMDB movie review dataset for positive and negative sentiment classification. Compared the models across accuracy, F1 score, parameter count, and training time to explore the tradeoffs between model size and classification performance. Organized the project into data preparation, model, training, and evaluation modules, with figures and an accompanying analysis report. BERT reached 92.4% accuracy and DistilBERT 91.4%, with 39% fewer parameters and about half the training time.",
    github: "https://github.com/fonseca04Lenin/TransformerNLP"
  },
  {
    id: 7,
    name: "Dispatch — Route Optimizer",
    description: "Helps a small crew of drivers or technicians pick the best order to visit the day's jobs, and shows the route and the fuel saved on a map.",
    date: "March 2026",
    tech: ["Python", "Django", "SQLite", "NetworkX", "Leaflet.js", "OpenStreetMap", "OSRM"],
    screenshot: "/screenshots/dispatch-route-optimizer.jpg",
    visualAlt: "Dispatch dashboard with job counts, a table of recent jobs with priority and status, and driver availability",
    details: "Developed a Django prototype for small field-service teams to manage jobs, assign drivers, and plan multi-stop routes. Uses a priority-weighted nearest-neighbor heuristic with geographic distances to order stops, while Leaflet and OSRM provide interactive road-following route maps. Includes job status tracking, driver availability, saved routes, and dashboard summaries. Duration and fuel savings are estimates; live traffic, authentication, and delivery time-window enforcement remain future improvements. The screenshot uses the demo data that ships with the project.",
    github: "https://github.com/fonseca04Lenin/ai-traffic-optimizer"
  },
  {
    id: 4,
    name: "Algorithm Visualizer",
    description: "Animates how sorting and searching algorithms work, one step at a time, with a plain-English explanation of each step.",
    date: "September 2025",
    tech: ["React", "TypeScript", "D3.js", "Tailwind CSS", "Vite", "Vercel", "Graph Algorithms", "Sorting Algorithms"],
    images: ["/algorithm-visualizer-placeholder.jpg"],
    screenshot: "/screenshots/algorithm-visualizer-run.jpg",
    visualAlt: "Algorithm Visualizer stepping through bubble sort with a bar chart, playback controls and an explanation of the current step",
    details: "Built a comprehensive algorithm visualization platform that helps students and developers understand fundamental computer science algorithms through interactive demonstrations. Features sorting algorithms (Bubble Sort, Merge Sort, Quick Sort) and graph traversal algorithms (BFS, DFS) with step-by-step execution, real-time highlighting, and customizable input data. Implemented with React 19 and TypeScript for type safety, styled with Tailwind CSS for responsive design, and uses D3.js for advanced graph rendering. The application provides educational value for CS students, coding bootcamp participants, and interview preparation with clear visual feedback and explanations.",
    github: "https://github.com/fonseca04Lenin/collaborative-algorithm-visualizer",
    live: "https://frontend-sandy-six-30.vercel.app/"
  },
  {
    id: 3,
    name: "Personal Portfolio Website",
    description: "The website you're on: my work, projects, and skills in one place, built with React.",
    date: "May 2025",
    tech: ["React", "Vite", "JavaScript", "CSS3", "HTML5", "Vercel Analytics", "Responsive Design", "Modern UI/UX"],
    images: ["/portfolio-website-placeholder.jpg"],
    screenshot: "/screenshots/portfolio-site.jpg",
    visualAlt: "Home page of this portfolio site with the Hello, I'm Elvin heading",
    details: "Designed and developed a fully responsive personal portfolio website from scratch using React and Vite, featuring a modern gradient-based design system, smooth scrolling navigation, and interactive animations. Implemented a dynamic project timeline with modal overlays, mobile-first responsive design, and optimized performance. The site showcases advanced CSS techniques including custom animations, gradient text effects, and glassmorphism design elements. Integrated Vercel Analytics for visitor tracking and deployed with modern web development best practices.",
    github: "https://github.com/fonseca04Lenin/personal_website",
    live: "https://elvinfonseca.com"
  },
  {
    id: 11,
    name: "DLR Group AI Data Automation Tool",
    description: "A tool that automatically cleans up large, messy scheduling datasets, cutting the processing time by 99% with under 1% errors.",
    date: "January 2025 - May 2025",
    tech: ["Python", "Pandas", "Azure OpenAI", "Data Validation"],
    screenshot: "/screenshots/dlr-data-automation.svg",
    visualAlt: "Raw datasets flowing through a Python and Azure OpenAI pipeline into clean data, with bad records flagged for human review",
    details: "Built a Python and Pandas pipeline with Azure OpenAI that transforms and validates global scheduling datasets for DLR Group, cutting processing time by 99% with an error rate under 1%. The validation step compares the AI-generated output against the expected schemas and flags malformed or incomplete records for a person to review instead of letting them pass."
  },
  {
    id: 2,
    name: "UV Index Checker Web App",
    description: "Tells you how strong the sun is where you are today and for the next week, with simple advice on how to protect yourself.",
    date: "August 2024",
    tech: ["Python", "Flask", "HTML", "CSS", "Jinja2", "RESTful APIs", "JSON", "Geolocation"],
    images: ["/uv-checker-placeholder.jpg"],
    screenshot: "/screenshots/uv-index.jpg",
    visualAlt: "Pixel-art 7-day UV forecast with a card for each day showing its UV index and risk level",
    details: "Designed an interactive web application employing Python and Flask to provide instant UV index updates through geolocation services; streamlined data retrieval process, reducing load times by 60% and increasing user satisfaction. Created an intuitive and user-friendly interface with HTML, CSS, and Jinja2 templating to provide users with clear visual indicators of UV levels using color-coded categories for low, moderate, and high UV indexes. Implemented RESTful API calls to obtain current and forecasted UV index data, leveraging JSON data parsing to handle and display relevant information.",
    github: "https://github.com/fonseca04Lenin/UV-Index-Web-Project",
    live: "https://uv-index-web-project.vercel.app/"
  }
];

const capstoneProjects = [
  {
    id: 'local-llm',
    name: "The Harness: Local LLM Quantization, Fine-Tuning & Evaluation",
    course: "AIML 4970 AI & Machine Learning Capstone",
    sponsor: "Sponsored by AI-CCORE, University of Nebraska at Omaha",
    date: "Fall 2026",
    team: "Team of 4 (Cade Preister, Mohamed Ismail, Elvin Fonseca, Krisha Gurung)",
    role: "Fine-tuning and evaluation lead (LoRA / QLoRA experiments)",
    summary: "AI-CCORE builds AI workflows for Nebraska partners whose housing and client records can't leave university servers, and commercial LLM APIs bill per token. Our team built a config-driven benchmarking harness that compresses and fine-tunes open-weight LLMs (Qwen2.5-3B, Qwen2.5-7B, Llama-3.1-8B), runs them on local GPUs, and scores them against a hosted Claude Sonnet reference on a held-out tool-calling evaluation set. The fine-tuned local Qwen2.5-7B beat the hosted API on safety, tool-call accuracy and factual QA, with no per-token cost and the data kept on premises.",
    stats: [
      { value: "+43.5 pts", label: "tool-call exact match after QLoRA (28.0% → 71.5%)" },
      { value: "98.9%", label: "factual lot QA, vs 86.2% for the hosted API" },
      { value: "63–67%", label: "smaller model weights at 4-bit (AWQ / NF4)" },
      { value: "3,233", label: "held-out test records per configuration" },
    ],
    contributions: [
      "Ran the LoRA and QLoRA fine-tuning experiments for Qwen2.5-3B and Qwen2.5-7B on a dual NVIDIA RTX 4090 Linux server, including a matched 3B LoRA vs. QLoRA comparison and a domain-data-only ablation.",
      "Trained the second-round (v2) adapters that fixed tool over-triggering: the 7B QLoRA v2 adapter became the team's best model (74.2% safety gate, 71.5% tool exact match, 98.9% lot QA).",
      "Merged trained adapters into the base weights and re-quantized the fine-tuned models to 4-bit AWQ and bitsandbytes NF4, measuring how accuracy, VRAM and speed held up after compression.",
      "Scored every checkpoint on the 828-record dev set and built the comparison tables the team used to pick final adapters before the one-time test-set run.",
      "Fixed issues in the AWQ quantization branch, wrote the README steps to reproduce the 3B and 7B fine-tuning runs, and drew the system architecture diagram.",
    ],
    teamWork: "Team-built: the YAML-driven matrix runner, the bitsandbytes and AWQ quantization pipeline, the deterministic rule-based scorer with paired-bootstrap confidence intervals, and the hosted-model baseline.",
    images: [
      { src: "/capstone/local-llm-results.png", alt: "Bar chart: on the 3,233-record test set, Qwen2.5-7B with QLoRA v2 scores 74.2% safety, 71.5% tool exact and 98.9% lot QA, ahead of Claude Sonnet 5.5 at 65.2%, 60.1% and 86.2% and the untuned 7B at 43.4%, 28.0% and 80.0%", caption: "Fine-tuned local 7B vs. the hosted API and the untuned base model (held-out test set)." },
      { src: "/capstone/local-llm-architecture.png", alt: "Architecture diagram: YAML configs, training data and Hugging Face base models feed a matrix runner and LoRA/QLoRA fine-tuning; each evaluation run loads a model at 16, 8 or 4 bit, generates answers, saves predictions, then scoring, run logs and comparison tables", caption: "System architecture (diagram I drew for the team)." },
      { src: "/capstone/local-llm-finetuning-table.png", alt: "Table of fine-tuning results for 3B and 7B models: untuned, LoRA v1, QLoRA matched, QLoRA 4k, LoRA domain only, LoRA v2 and QLoRA v2, with safety, tool exact, summary, handwritten and generated scores", caption: "Fine-tuning progression across the adapters I trained (from the team's final presentation)." },
      { src: "/capstone/local-llm-awq-vs-nf4.png", alt: "Table comparing 4-bit NF4 and 4-bit AWQ for Qwen2.5-3B, Qwen2.5-7B and Llama-3.1-8B on weights, VRAM, speed and quality", caption: "Weight-only NF4 vs. activation-aware AWQ at 4 bits (from the team's final presentation)." },
    ],
    tech: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT", "LoRA", "QLoRA", "bitsandbytes (8-bit, NF4)", "AWQ", "LLM fine-tuning", "LLM evaluation", "Tool / function calling", "Qwen2.5", "Llama 3.1", "Claude API", "CUDA", "NVIDIA RTX 4090", "Linux", "YAML", "Git"],
    github: "https://github.com/fonseca04Lenin/local-llm-quantization-finetuning",
  },
  {
    id: 'earwax-vr',
    name: "VR Earwax Simulator: Soft-Body Physics and Procedural Wax for Audiology Training",
    course: "CSCI 4970 Capstone",
    sponsor: "Sponsored by Dr. Michelle Hughes, University of Nebraska-Lincoln (Special Education and Communication Disorders)",
    date: "Fall 2026",
    team: "Team of 3 (Ashley Spilinek, Ephraim Collins, Elvin Fonseca)",
    role: "Simulation physics, procedural wax generation and architecture diagrams",
    summary: "Audiology students learn to clear earwax by practicing on real people, where a mistake can push the wax further into the canal. Our sponsor's lab wanted a virtual place to practice first. The simulator runs in Unity 6 on a Meta Quest 3 with a Haply Inverse3 haptic arm and stylus, so the student sees the ear canal in VR and feels the wax and canal push back on the curette. We continued a previous team's build and worked on how the wax behaves, how it is generated, and how the app is structured and documented.",
    stats: [
      { value: "3", label: "constraint solvers rewritten to Jacobi iteration" },
      { value: "3D", label: "Perlin noise for wax shapes, replacing a 2D approximation" },
      { value: "3", label: "wax types selectable from the main menu" },
      { value: "4", label: "architecture views drawn for the final report" },
    ],
    contributions: [
      "Rewrote the distance, collision and adhesion constraint solvers to use Jacobi iteration, so every constraint reads the same particle positions and the corrections are applied together. This is the first step toward running the physics in parallel. After the first version made the wax unstable, I averaged each particle's corrections and added a relaxation factor.",
      "Extended the procedural wax generator to merge several noise-shaped blobs onto one shared grid, with duplicate cells removed so particles never overlap, and replaced the 2D Perlin approximation with a 3D Perlin noise implementation.",
      "Tracked down a bug where wax particles started inside the ear canal wall and were launched on the first frame. The generator now skips any cell that would start inside the canal.",
      "Connected the main menu's wax and blockage choices to the simulation so they change the wax that is generated, and added Escape and R controls to leave or restart a run.",
      "Drew the deployment, development, execution flow and concurrency diagrams for the team's final report.",
    ],
    teamWork: "Team-built: the XPBD cerumen simulation base and canal collision, Haply haptic force feedback, the VR menus and scoring, the custom metaball renderer, the project report, poster and demos.",
    images: [
      { src: "/capstone/earwax-deployment-view.png", alt: "Deployment diagram: a Meta Quest 3 headset connects to a Windows PC through Quest Link over a USB cable or Wi-Fi; the PC runs the Unity earwax simulator, which talks over USB to a Haply Inverse3 haptic arm and to a VerseGrip stylus through a wireless USB link", caption: "Deployment view: headset, PC and haptic hardware (diagram I drew for the final report)." },
      { src: "/capstone/earwax-development-view.png", alt: "Module diagram: Unity scenes, manager and UI scripts, the EarwaxSim simulation core (XPBDSim, constraint solvers, collision objects, procedural wax, haptic manager and rendering) and the external packages they depend on", caption: "Development view: how the code is organized (diagram I drew for the final report)." },
      { src: "/capstone/earwax-execution-flow-view.png", alt: "Flow diagram: the application flow from start menu to simulation to results, and the twelve steps of one physics update, from predicting positions through the solver loop to sending the haptic message", caption: "Execution flow: the app flow and one physics step (diagram I drew for the final report)." },
      { src: "/capstone/earwax-concurrency-view.png", alt: "Concurrency diagram: the Unity main thread and the Haply device thread exchange the latest contact and the current force through two locked shared values", caption: "Concurrency view: the haptic thread and the lock-protected data it shares (diagram I drew for the final report)." },
    ],
    tech: ["Unity 6", "C#", "XPBD", "Position-based dynamics", "Jacobi iteration", "Procedural generation", "Perlin noise", "Virtual reality", "Meta Quest 3", "OpenXR", "Haply Inverse3", "Haptic feedback", "URP", "Git"],
  },
];

const skills = {
  "Languages": ["JavaScript", "TypeScript", "Python", "C", "HTML5", "CSS3"],
  "Frontend": ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Vue.js", "Angular", "Responsive Design"],
  "Backend": ["Python", "Flask", "Laravel", "Node.js", "PHP", "RESTful APIs", "JSON", "Firebase"],
  "Mobile": ["React Native", "Cross-platform Development", "iOS Development"],
  "Tools & Technologies": ["Git", "CI/CD", "GitHub Actions", "Docker", "Postman", "Linux", "Xcode", "Jira", "Excel", "Vite", "Vercel", "Render", "Matplotlib", "Pandas", "Jupyter Notebooks", "API Integration"],
  "AI & ML": [], // filled from aiTools below
  "Databases": ["Firebase", "MySQL", "PostgreSQL", "MongoDB", "JSON Data Processing"],
  "Soft Skills": ["Team Collaboration", "Agile Development", "Problem Solving", "Code Review", "Performance Optimization"]
};

// AI tools with a line on how each one is used. Shown as a list in the Skills section.
const aiTools = [
  { name: "GitHub Copilot", use: "AI code review on pull requests and in CI pipelines" },
  { name: "Codex", use: "Code generation and bug fixes" },
  { name: "Claude Code", use: "Agentic coding in the terminal: multi-file features, refactors, tests and debugging" },
  { name: "Cursor", use: "Everyday editing with inline completions and chat about the codebase" },
  { name: "ChatGPT", use: "Researching concepts, comparing approaches and drafting docs" },
  { name: "Claude API", use: "Ran the LLM analyst bot in Paper Trading Arena, tested with an eval harness that replays recorded responses" },
  { name: "Gemini · Groq · Grok APIs", use: "Power Stock Sage's AI research features, falling back to another provider when one fails" },
  { name: "Hugging Face Transformers · TensorFlow", use: "Fine-tuned BERT and DistilBERT for sentiment analysis (92.4% vs. 91.4% accuracy)" },
  { name: "scikit-learn", use: "Regression and model evaluation in machine learning coursework" },
];
skills["AI & ML"] = aiTools.flatMap((t) => t.name.split(' · '));

const excludedHeroCategories = new Set(["Soft Skills"]);
const seenHeroSkills = new Set();
const rotatingSkillsForHero = Object.entries(skills)
  .filter(([cat]) => !excludedHeroCategories.has(cat))
  .flatMap(([, list]) => list)
  .filter((skill) => {
    if (seenHeroSkills.has(skill)) return false;
    seenHeroSkills.add(skill);
    return true;
  });

const rotatingSkillSets = (() => {
  const chunkSize = 4;
  const grouped = [];
  for (let i = 0; i < rotatingSkillsForHero.length; i += chunkSize) {
    grouped.push(rotatingSkillsForHero.slice(i, i + chunkSize));
  }
  return grouped.length > 0 ? grouped : [rotatingSkillsForHero];
})();

function App() {
  const aboutRef = useRef(null);
  const workRef = useRef(null);
  const projectsRef = useRef(null);
  const capstoneRef = useRef(null);
  const skillsRef = useRef(null);
  const certificationsRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [contributions, setContributions] = useState([]);
  const [contributionsLoading, setContributionsLoading] = useState(true);
  const [hoveredDay, setHoveredDay] = useState(null);

  //Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const fetchContributions = async () => {
      try {
        setContributionsLoading(true);
        const username = 'fonseca04Lenin';

        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        const data = await response.json();

        if (data && data.contributions) {
          const allContributions = data.contributions.flat();
          const last371 = allContributions.slice(-371);

          setContributions(last371);
        }
      } catch (error) {
        console.error('Failed to fetch GitHub contributions:', error);
        const fallbackData = generateFallbackContributions();
        setContributions(fallbackData);
      } finally {
        setContributionsLoading(false);
      }
    };

    const generateFallbackContributions = () => {
      const contributions = [];
      const today = new Date();

      for (let i = 370; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);

        const dayOfWeek = date.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseChance = isWeekend ? 0.3 : 0.6;

        let count = 0;
        if (Math.random() < baseChance) {
          const rand = Math.random();
          if (rand < 0.5) count = Math.floor(Math.random() * 3) + 1;
          else if (rand < 0.8) count = Math.floor(Math.random() * 5) + 3;
          else count = Math.floor(Math.random() * 8) + 5;
        }

        contributions.push({
          date: date.toISOString().split('T')[0],
          count,
          level: count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 8 ? 3 : 4
        });
      }

      return contributions;
    };

    fetchContributions();
  }, []);
 useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
    
 
    return () => {
      document.body.classList.remove('mobile-menu-open');
    };
  }, [mobileMenuOpen]);



  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false); // Close mobile menu after navigation
  };

  const [currentSkillSetIndex, setCurrentSkillSetIndex] = useState(0);

  // Animated text state
  const [animatedText, setAnimatedText] = useState('');
  const [isAnimating, setIsAnimating] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showSkills, setShowSkills] = useState(false);

  useEffect(() => {
    if (rotatingSkillSets.length <= 1) return;
    const intervalId = setInterval(() => {
      setCurrentSkillSetIndex((prev) => (prev + 1) % rotatingSkillSets.length);
    }, 10000);
    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const fullText = "Hello\nI'm Elvin";
    let currentIndex = 0;
    const timeouts = [];

    const animateText = () => {
      if (currentIndex <= fullText.length) {
        setAnimatedText(fullText.slice(0, currentIndex));
        currentIndex++;
        timeouts.push(setTimeout(animateText, 100));
      } else {
        setIsAnimating(false);
        timeouts.push(setTimeout(() => setShowSubtitle(true), 300));
        timeouts.push(setTimeout(() => setShowSkills(true), 600));
      }
    };

    timeouts.push(setTimeout(animateText, 500));

    return () => timeouts.forEach(clearTimeout);
  }, []);

  const currentHeroSkills = rotatingSkillSets[currentSkillSetIndex] || [];

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => { if (e.key === 'Escape') closeProject(); };
    window.addEventListener('keydown', onKey);
    // Stop the page behind the modal from scrolling, so swipes on phones scroll the modal itself
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selectedProject]);

  const cardHoverEnterWithShadow = (e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.border = '1px solid rgba(212, 192, 154, 0.6)';
    e.currentTarget.style.boxShadow = '0 20px 50px rgba(212, 192, 154, 0.15)';
  };
  const cardHoverLeaveWithShadow = (e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.border = '1px solid rgba(212, 192, 154, 0.3)';
    e.currentTarget.style.boxShadow = 'none';
  };

  // Hoisted GitHub contribution color helpers
  const getContribColor = (count) => {
    if (count === 0) return 'rgba(14, 10, 8, 0.9)';
    if (count <= 2) return 'rgba(120, 80, 20, 0.5)';
    if (count <= 5) return 'rgba(160, 100, 30, 0.65)';
    if (count <= 8) return 'rgba(196, 140, 50, 0.8)';
    return 'rgba(212, 192, 154, 0.95)';
  };
  const getContribBorderColor = (count) => {
    if (count === 0) return 'transparent';
    if (count <= 2) return 'rgba(120, 80, 20, 0.4)';
    if (count <= 5) return 'rgba(160, 100, 30, 0.5)';
    if (count <= 8) return 'rgba(196, 140, 50, 0.6)';
    return 'rgba(212, 192, 154, 0.7)';
  };

  return (
    <div>
      {/* Professional Navigation Header */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(34, 34, 34, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(212, 192, 154, 0.3)',
        zIndex: 1000,
        padding: '15px 0',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 20px',
        }}>
          <div className="gradient_text" style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            cursor: 'pointer',
          }} onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}>
            Elvin Fonseca
          </div>
          
          {/* Desktop Navigation */}
          <div className="desktop-nav" style={{
            display: 'flex',
            gap: '30px',
            alignItems: 'center',
          }}>
            {[
              { label: 'About', ref: aboutRef },
              { label: 'Experience', ref: workRef },
              { label: 'Skills', ref: skillsRef },
              { label: 'Projects', ref: projectsRef },
              { label: 'Capstone', ref: capstoneRef },
              { label: 'Certifications', ref: certificationsRef },

            ].map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.ref)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(212, 192, 154, 0.2)';
                  e.target.style.color = '#8b1a2a';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#fff';
                }}
              >
                {item.label}
              </button>
            ))}

            {/* Social Media Icons */}
            <div style={{ 
              display: 'flex', 
              gap: '15px', 
              alignItems: 'center',
              marginLeft: '20px',
              paddingLeft: '20px',
              borderLeft: '1px solid rgba(212, 192, 154, 0.3)'
            }}>
              {/* LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/elvin-fonseca/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  padding: '8px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#0077b5';
                  e.target.style.background = 'rgba(0, 119, 181, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#fff';
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              {/* GitHub Icon */}
              <a
                href="https://github.com/fonseca04Lenin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  padding: '8px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#333';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {/* Resume Download Button */}
              <a
                href="/Elvin_Fonseca_Resume.pdf"
                download="Elvin_Fonseca_Resume.pdf"
                onClick={() => track('Resume Download', { source: 'header' })}
                style={{
                  background: 'linear-gradient(45deg, #8b1a2a, #9b1b30)',
                  color: '#fff',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  marginLeft: '10px',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #9b1b30, #D4C09A)';
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 4px 15px rgba(212, 192, 154, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'linear-gradient(45deg, #8b1a2a, #9b1b30)';
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                </svg>
                Resume
              </a>
            </div>
          </div>

          {/* Mobile Hamburger Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            style={{
              display: 'none',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
            }}
          >
            <div style={{
              width: '24px',
              height: '18px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}>
              <span style={{
                width: '100%',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
                transform: mobileMenuOpen ? 'rotate(45deg) translateY(8px)' : 'rotate(0deg)',
              }} />
              <span style={{
                width: '100%',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
                opacity: mobileMenuOpen ? '0' : '1',
              }} />
              <span style={{
                width: '100%',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '1px',
                transition: 'all 0.3s ease',
                transformOrigin: 'center',
                transform: mobileMenuOpen ? 'rotate(-45deg) translateY(-8px)' : 'rotate(0deg)',
              }} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className="mobile-nav-menu"
          style={{
            display: 'none',
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'rgba(34, 34, 34, 0.98)',
            backdropFilter: 'blur(15px)',
            borderBottom: '1px solid rgba(212, 192, 154, 0.3)',
            transform: mobileMenuOpen ? 'translateY(0)' : 'translateY(-100%)',
            opacity: mobileMenuOpen ? 1 : 0,
            visibility: mobileMenuOpen ? 'visible' : 'hidden',
            transition: 'all 0.3s ease',
            padding: '20px 0',
          }}
        >
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '15px',
            padding: '0 20px',
          }}>
            {[
              { label: 'About', ref: aboutRef },
              { label: 'Experience', ref: workRef },
              { label: 'Skills', ref: skillsRef },
              { label: 'Projects', ref: projectsRef },
              { label: 'Capstone', ref: capstoneRef },
              { label: 'Certifications', ref: certificationsRef },

            ].map((item, index) => (
              <button
                key={index}
                onClick={() => scrollToSection(item.ref)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  fontSize: '1.1rem',
                  cursor: 'pointer',
                  padding: '12px 16px',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  textAlign: 'left',
                  width: '100%',
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(212, 192, 154, 0.2)';
                  e.target.style.color = '#8b1a2a';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#fff';
                }}
              >
                {item.label}
              </button>
            ))}

            {/* Mobile Social Media Icons */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginTop: '20px',
              paddingTop: '20px',
              borderTop: '1px solid rgba(212, 192, 154, 0.3)'
            }}>
              {/* LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/elvin-fonseca/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  padding: '10px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#0077b5';
                  e.target.style.background = 'rgba(0, 119, 181, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#fff';
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              {/* GitHub Icon */}
              <a
                href="https://github.com/fonseca04Lenin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#fff',
                  transition: 'all 0.3s ease',
                  padding: '10px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#333';
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>

              {/* Mobile Resume Download Button */}
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                marginTop: '15px',
              }}>
                <a
                  href="/Elvin_Fonseca_Resume.pdf"
                  download="Elvin_Fonseca_Resume.pdf"
                  onClick={() => {
                    track('Resume Download', { source: 'mobile_menu' })
                    setMobileMenuOpen(false)
                  }}
                  style={{
                    background: 'linear-gradient(45deg, #8b1a2a, #9b1b30)',
                    color: '#fff',
                    padding: '12px 24px',
                    borderRadius: '25px',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(45deg, #9b1b30, #D4C09A)';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 20px rgba(212, 192, 154, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(45deg, #8b1a2a, #9b1b30)';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                  </svg>
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>


      {/* Hero Section */}
      <section
        style={{
          position: 'relative',
          height: '100vh',
          width: '100vw',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: '80px',
          background: '#080608',
        }}
      >
        {/* Warm amber glow — bottom bleeds into About section */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(160, 100, 30, 0.06) 0%, transparent 58%), radial-gradient(ellipse 60% 40% at 20% 40%, rgba(160, 100, 30, 0.05) 0%, transparent 55%), radial-gradient(ellipse 80% 50% at 50% 100%, rgba(160, 100, 30, 0.08) 0%, transparent 60%)', pointerEvents: 'none', zIndex: 1 }} />
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="/hero-poster.jpg"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0,
          }}
          src="/854277-hd_1280_720_30fps.webm"
        />
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            backgroundColor: 'transparent',
            padding: '20px',
            borderRadius: '5px',
            textAlign: 'center',
            color: '#fff',
          }}
        >
          <h1 className="gradient_text hero-title" style={{ fontSize: '5rem', fontWeight: 'bold', margin: '0', lineHeight: 1.1, whiteSpace: 'pre-line' }}>
            {animatedText || "Hello\nI'm Elvin"}
            {isAnimating && <span style={{ 
              borderRight: '3px solid #8b1a2a', 
              animation: 'blink 1s infinite',
              marginLeft: '2px'
            }}></span>}
          </h1>
          <p className="hero-subtitle" style={{ 
            fontSize: '1.5rem', 
            color: '#fff', 
            marginTop: '20px',
            opacity: showSubtitle ? 1 : 0,
            transform: showSubtitle ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease'
          }}>
            I'm a passionate software engineer building cool things with code.
          </p>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#fff', 
            marginBottom: '40px', 
            opacity: showSkills ? 1 : 0,
            transform: showSkills ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease'
          }}>
            {currentHeroSkills.join(' • ')}
          </p>
          
          {/* View Projects Button */}
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: '30px',
          }}>
            <button
              onClick={() => scrollToSection(projectsRef)}
              style={{
                background: 'rgba(10, 10, 10, 0.75)',
                color: '#D4C09A',
                padding: '14px 40px',
                borderRadius: '2px',
                border: '1px solid rgba(212, 192, 154, 0.75)',
                fontWeight: '600',
                fontSize: '0.95rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontFamily: 'inherit',
                backdropFilter: 'blur(6px)',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(212, 192, 154, 0.15)';
                e.target.style.borderColor = '#D4C09A';
                e.target.style.color = '#F5EDD8';
                e.target.style.letterSpacing = '4px';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'rgba(10, 10, 10, 0.75)';
                e.target.style.borderColor = 'rgba(212, 192, 154, 0.75)';
                e.target.style.color = '#D4C09A';
                e.target.style.letterSpacing = '3px';
              }}
            >
              View Projects
            </button>
          </div>
        </div>
        

        
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100vw',
          height: '40px',
          background: 'linear-gradient(to bottom, transparent, #080608 100%)',
          zIndex: 2,
        }} />
      </section>

      {/* About Me Section */}
      <section
        ref={aboutRef}
        id="next-section"
        style={{
          minHeight: '100vh',
          background: '#080608',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(160, 100, 30, 0.07) 0%, transparent 60%), radial-gradient(ellipse 80% 55% at 35% 55%, rgba(160, 100, 30, 0.09) 0%, transparent 68%), radial-gradient(ellipse 55% 45% at 75% 20%, rgba(160, 100, 30, 0.05) 0%, transparent 60%), radial-gradient(ellipse 75% 45% at 50% 100%, rgba(160, 100, 30, 0.08) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div
          className="about-container"
          style={{
            display: 'flex',
            alignItems: 'center',
            maxWidth: '1000px',
            gap: '40px',
          }}
        >
          <div
            className="about-image"
            style={{
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              backgroundColor: '#444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <img
              src="/head_shot.jpeg"
              alt="Elvin Fonseca headshot"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>
          
          <div className="about-text" style={{ flex: 1 }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '20px', color: '#fff' }}>
              About Me
            </h2>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#ddd' }}>
              Hi, I'm Elvin. I just finished two degrees at the University of Nebraska Omaha, in Computer Science and Artificial Intelligence (December 2026), and I'm looking for my first full-time software or AI engineering role. I like building things I'd actually use: a private assistant that runs on my own computer, a league of trading bots, a 3D map of every national park I've visited.
            </p>
            <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#ddd', marginTop: '16px' }}>
              Working in IT, including at the largest school system in Omaha, taught me what it takes to keep technology working for thousands of people, and I bring that care to the software I write. I'm happy to be the newest person on a team, I ask a lot of questions, and I enjoy explaining how things work in plain words. If you're building something interesting, I'd love to hear about it.
            </p>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        ref={skillsRef}
        style={{
          background: '#080608',
          color: '#fff',
          padding: '80px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(160, 100, 30, 0.07) 0%, transparent 60%), radial-gradient(ellipse 85% 55% at 50% 50%, rgba(160, 100, 30, 0.08) 0%, transparent 70%), radial-gradient(ellipse 75% 45% at 50% 100%, rgba(160, 100, 30, 0.07) 0%, transparent 60%)', pointerEvents: 'none' }} />
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px', position: 'relative', zIndex: 2 }}>
          <h2 className="gradient_text technical-skills-heading" style={{ fontSize: '3.5rem', fontWeight: 'bold', textAlign: 'center' }}>
            Technical Skills
          </h2>
        </div>

        {/* Skills Matrix */}
        <div style={{ maxWidth: '900px', width: '100%', position: 'relative', zIndex: 2 }}>
          {Object.entries(skills).map(([category, skillList], index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'flex-start',
              padding: '22px 0',
              borderBottom: '1px solid rgba(160, 120, 60, 0.1)',
              gap: '0',
            }}>
              {/* Category label */}
              <div style={{ minWidth: '170px', paddingTop: '5px', paddingRight: '24px', flexShrink: 0 }}>
                <div style={{
                  fontSize: '0.62rem',
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                  fontFamily: 'monospace',
                  color: index === 0 ? '#C41E3A' : index <= 2 ? 'rgba(190, 145, 60, 0.75)' : 'rgba(140, 115, 75, 0.6)',
                  lineHeight: '1.4',
                }}>
                  {category}
                </div>
              </div>

              {/* Vertical rule */}
              <div style={{ width: '1px', alignSelf: 'stretch', background: 'rgba(160, 120, 60, 0.13)', flexShrink: 0, marginRight: '24px' }} />

              {/* AI tools: name plus how it's used */}
              {category === "AI & ML" ? (
                <div className="ai-tools" style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '14px 28px', flex: 1, minWidth: 0 }}>
                  {aiTools.map((tool) => (
                    <div key={tool.name} style={{ borderLeft: '2px solid rgba(196, 30, 58, 0.35)', paddingLeft: '12px' }}>
                      <div style={{ color: '#ede0cc', fontSize: '0.84rem', fontWeight: 600, letterSpacing: '0.2px' }}>{tool.name}</div>
                      <div style={{ color: 'rgba(200, 175, 130, 0.62)', fontSize: '0.78rem', lineHeight: 1.5, marginTop: '3px' }}>{tool.use}</div>
                    </div>
                  ))}
                </div>
              ) : (
              /* Skill chips */
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px', flex: 1 }}>
                {skillList.map((skill, i) => (
                  <span
                    key={i}
                    style={{
                      background: 'rgba(140, 110, 55, 0.07)',
                      color: 'rgba(200, 175, 130, 0.7)',
                      padding: '5px 12px',
                      borderRadius: '3px',
                      fontSize: '0.81rem',
                      fontWeight: '500',
                      border: '1px solid rgba(140, 110, 55, 0.14)',
                      transition: 'all 0.18s ease',
                      letterSpacing: '0.2px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(196, 30, 58, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(196, 30, 58, 0.3)';
                      e.currentTarget.style.color = '#ede0cc';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(140, 110, 55, 0.07)';
                      e.currentTarget.style.borderColor = 'rgba(140, 110, 55, 0.14)';
                      e.currentTarget.style.color = 'rgba(200, 175, 130, 0.7)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
              )}
            </div>
          ))}

        </div>
      </section>

      {/* Work Experience Section */}
      <section
        ref={workRef}
        className="work-experience-section"
        style={{
          background: '#080608',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '100px 20px 0px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Warm ambient glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(160, 100, 30, 0.08) 0%, transparent 65%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(160, 100, 30, 0.06) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '70px', position: 'relative', zIndex: 2 }}>
          <h2 className="gradient_text" style={{
            fontSize: '3.5rem',
            fontWeight: 'bold',
            textAlign: 'center',
          }}>
            Work Experience
          </h2>
        </div>

        {/* Timeline Container */}
        <div style={{
          position: 'relative',
          maxWidth: '860px',
          width: '100%',
          zIndex: 2,
        }}>
          {/* Center vertical line */}
          <div className="timeline-line-vertical" style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(160, 120, 50, 0.35) 8%, rgba(160, 120, 50, 0.35) 92%, transparent)',
            transform: 'translateX(-50%)',
            zIndex: 1,
          }} />

          <div className="experience-container" style={{ display: 'flex', flexDirection: 'column', gap: '80px', padding: '10px 0' }}>

            {/* ── MILLIMAN ── */}
            <div className="experience-item" style={{ display: 'flex', alignItems: 'flex-start', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', top: '28px', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#C41E3A', border: '2px solid #080608', boxShadow: '0 0 0 3px rgba(196,30,58,0.2), 0 0 10px rgba(196,30,58,0.4)' }} />
                <div style={{ fontSize: '0.55rem', letterSpacing: '2px', color: '#C41E3A', fontFamily: 'monospace', background: 'rgba(196,30,58,0.1)', border: '1px solid rgba(196,30,58,0.3)', borderRadius: '3px', padding: '2px 7px', whiteSpace: 'nowrap' }}>PRESENT</div>
              </div>

              <div className="experience-card" style={{
                width: '44%', marginLeft: '56%',
                padding: '28px',
                background: 'linear-gradient(150deg, rgba(24,14,10,0.99), rgba(10,7,5,0.99))',
                border: '1px solid rgba(196,30,58,0.2)',
                borderRadius: '3px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(196,30,58,0.08)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(196,30,58,0.45)'; e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(196,30,58,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(196,30,58,0.2)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(196,30,58,0.08)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #C41E3A, transparent)' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '14px', fontSize: '5.5rem', fontWeight: '900', color: 'rgba(196,30,58,0.05)', lineHeight: 1, fontFamily: 'Georgia, serif', pointerEvents: 'none', userSelect: 'none', letterSpacing: '-3px' }}>2026</div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', marginBottom: '18px', padding: '3px 10px', border: '1px solid rgba(196,30,58,0.35)', borderRadius: '2px', fontSize: '0.58rem', letterSpacing: '3px', color: '#C41E3A', fontFamily: 'monospace', textTransform: 'uppercase' }}>
                  <span style={{ width: '4px', height: '4px', background: '#C41E3A', borderRadius: '50%', display: 'inline-block' }} />
                  Sep 2026 — Present
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '5px', fontWeight: '700', color: '#ede0cc', letterSpacing: '0.3px' }}>
                  Milliman
                </h3>
                <p style={{ color: 'rgba(186, 156, 106, 0.75)', fontSize: '0.83rem', fontStyle: 'italic', marginBottom: '16px', letterSpacing: '0.3px' }}>
                  Information & Technology Analyst
                </p>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(196,30,58,0.25), transparent)', marginBottom: '14px' }} />
                <ul style={{ color: '#b0a090', fontSize: '0.86rem', lineHeight: '1.65', paddingLeft: 0, listStyle: 'none' }}>
                  {[
                    "Serve as the on-site technology point of contact for Milliman's Omaha office, resolving in-person hardware, software, and workstation issues for consultants and staff.",
                    'Provide remote technical support to Milliman practices across the country, troubleshooting across diverse environments, system configurations, and security requirements.',
                    'Triage, document, and resolve help desk tickets end-to-end — maintaining operational continuity for a highly specialized actuarial and consulting workforce.',
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: i < 2 ? '8px' : 0, paddingLeft: '16px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(196,30,58,0.55)', fontWeight: 'bold' }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Active Directory', 'PowerShell', 'SQL', 'Office 365', 'BeyondTrust', 'ServiceNow', 'Windows Server', 'VPN', 'Lenovo', 'Troubleshooting', 'Documentation'].map((tech) => (
                    <span key={tech} style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(230,120,135,0.9)', fontFamily: 'monospace', background: 'rgba(196,30,58,0.06)', border: '1px solid rgba(196,30,58,0.28)', borderRadius: '2px', padding: '2px 8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── ELECTION SYSTEMS & SOFTWARE ── */}
            <div className="experience-item" style={{ display: 'flex', alignItems: 'flex-start', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', top: '28px', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: 'rgba(212,192,154,0.9)', border: '2px solid #080608', boxShadow: '0 0 0 3px rgba(212,192,154,0.18)' }} />
                <div style={{ fontSize: '0.55rem', letterSpacing: '2px', color: 'rgba(212,192,154,0.85)', fontFamily: 'monospace', background: 'rgba(212,192,154,0.08)', border: '1px solid rgba(212,192,154,0.3)', borderRadius: '3px', padding: '2px 7px', whiteSpace: 'nowrap' }}>2026</div>
              </div>

              <div className="experience-card" style={{
                width: '44%', marginRight: '56%',
                padding: '28px',
                background: 'linear-gradient(150deg, rgba(22,16,10,0.99), rgba(10,7,5,0.99))',
                border: '1px solid rgba(212,192,154,0.2)',
                borderRadius: '3px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(212,192,154,0.08)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(212,192,154,0.45)'; e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(212,192,154,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(212,192,154,0.2)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(212,192,154,0.08)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, rgba(212,192,154,0.8), transparent)' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '14px', fontSize: '5.5rem', fontWeight: '900', color: 'rgba(212,192,154,0.05)', lineHeight: 1, fontFamily: 'Georgia, serif', pointerEvents: 'none', userSelect: 'none', letterSpacing: '-3px' }}>2026</div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', marginBottom: '18px', padding: '3px 10px', border: '1px solid rgba(212,192,154,0.32)', borderRadius: '2px', fontSize: '0.58rem', letterSpacing: '3px', color: 'rgba(212,192,154,0.9)', fontFamily: 'monospace', textTransform: 'uppercase' }}>
                  <span style={{ width: '4px', height: '4px', background: 'rgba(212,192,154,0.9)', borderRadius: '50%', display: 'inline-block' }} />
                  May 2026 — Aug 2026
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '5px', fontWeight: '700', color: '#ede0cc', letterSpacing: '0.3px' }}>
                  Election Systems & Software
                </h3>
                <p style={{ color: 'rgba(186, 156, 106, 0.75)', fontSize: '0.83rem', fontStyle: 'italic', marginBottom: '16px', letterSpacing: '0.3px' }}>
                  Software Engineer · Internship
                </p>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(212,192,154,0.28), transparent)', marginBottom: '14px' }} />
                <p style={{ color: '#7a6a5a', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '12px', lineHeight: '1.55' }}>
                  Built the API layer for a licensable ballot printing module used in election infrastructure — full-stack work spanning a C# backend, an Angular frontend, and physical hardware integration.
                </p>
                <ul style={{ color: '#b0a090', fontSize: '0.86rem', lineHeight: '1.65', paddingLeft: 0, listStyle: 'none' }}>
                  {[
                    'Built an ASP.NET Core (C#) REST API bridging an Angular frontend and a hardware print agent, with endpoints for job submission, status polling, and token-based authentication.',
                    'Integrated the Angular/TypeScript UI with the backend end-to-end, implementing the complete ballot print workflow from browser action to physical printer output.',
                    'Developed and tested across Visual Studio and VS Code with hardware-in-the-loop systems — a step beyond typical CRUD web development — in a security-conscious, high-reliability domain where correctness and auditability are non-negotiable.',
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: i < 2 ? '8px' : 0, paddingLeft: '16px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(212,192,154,0.55)', fontWeight: 'bold' }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['C#', 'ASP.NET Core', 'Angular', 'TypeScript', 'REST APIs', 'Token Auth'].map((tech) => (
                    <span key={tech} style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(212,192,154,0.85)', fontFamily: 'monospace', background: 'rgba(212,192,154,0.06)', border: '1px solid rgba(212,192,154,0.22)', borderRadius: '2px', padding: '2px 8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── OMAHA PUBLIC SCHOOLS ── */}
            <div className="experience-item" style={{ display: 'flex', alignItems: 'flex-start', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', top: '28px', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#C41E3A', border: '2px solid #080608', boxShadow: '0 0 0 3px rgba(196,30,58,0.2), 0 0 10px rgba(196,30,58,0.4)' }} />
                <div style={{ fontSize: '0.55rem', letterSpacing: '2px', color: '#C41E3A', fontFamily: 'monospace', background: 'rgba(196,30,58,0.1)', border: '1px solid rgba(196,30,58,0.3)', borderRadius: '3px', padding: '2px 7px', whiteSpace: 'nowrap' }}>2026</div>
              </div>

              <div className="experience-card" style={{
                width: '44%', marginLeft: '56%',
                padding: '28px',
                background: 'linear-gradient(150deg, rgba(24,14,10,0.99), rgba(10,7,5,0.99))',
                border: '1px solid rgba(196,30,58,0.2)',
                borderRadius: '3px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(196,30,58,0.08)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(196,30,58,0.45)'; e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(196,30,58,0.3)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(196,30,58,0.2)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(196,30,58,0.08)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #C41E3A, transparent)' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '14px', fontSize: '5.5rem', fontWeight: '900', color: 'rgba(196,30,58,0.05)', lineHeight: 1, fontFamily: 'Georgia, serif', pointerEvents: 'none', userSelect: 'none', letterSpacing: '-3px' }}>2026</div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', marginBottom: '18px', padding: '3px 10px', border: '1px solid rgba(196,30,58,0.35)', borderRadius: '2px', fontSize: '0.58rem', letterSpacing: '3px', color: '#C41E3A', fontFamily: 'monospace', textTransform: 'uppercase' }}>
                  <span style={{ width: '4px', height: '4px', background: '#C41E3A', borderRadius: '50%', display: 'inline-block' }} />
                  Feb 2026 — May 2026
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '5px', fontWeight: '700', color: '#ede0cc', letterSpacing: '0.3px' }}>
                  Omaha Public Schools
                </h3>
                <p style={{ color: 'rgba(186, 156, 106, 0.75)', fontSize: '0.83rem', fontStyle: 'italic', marginBottom: '16px', letterSpacing: '0.3px' }}>
                  IT Systems & Infrastructure Technician · Part-time
                </p>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(196,30,58,0.25), transparent)', marginBottom: '14px' }} />
                <p style={{ color: '#7a6a5a', fontSize: '0.8rem', fontStyle: 'italic', marginBottom: '12px', lineHeight: '1.55' }}>
                  I work for the largest school system in Omaha, Nebraska, managing a fleet of more than 50,000 devices. Primary technology point of contact for one school building, supporting 500+ students and staff daily.
                </p>
                <ul style={{ color: '#b0a090', fontSize: '0.86rem', lineHeight: '1.65', paddingLeft: 0, listStyle: 'none' }}>
                  {[
                    'Deploy, configure, and maintain Windows/macOS endpoints, tablets, and network peripherals within a district fleet of more than 50,000 devices.',
                    'Diagnose and resolve hardware/software failures using root-cause analysis, minimizing device downtime.',
                    'Manage hardware and software asset inventory, tracking lifecycle and optimizing resource allocation.',
                    'Maintain secure, up-to-date computing environments by applying patches, updates, and infrastructure improvements.',
                    'Translate end-user needs into actionable system solutions for 500+ staff and students.',
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: i < 4 ? '8px' : 0, paddingLeft: '16px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(196,30,58,0.55)', fontWeight: 'bold' }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Windows', 'macOS', 'Networking', 'Hardware', 'Endpoint Deployment', 'Asset Management', 'Patch Management', 'Root-Cause Analysis'].map((tech) => (
                    <span key={tech} style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(230,120,135,0.9)', fontFamily: 'monospace', background: 'rgba(196,30,58,0.06)', border: '1px solid rgba(196,30,58,0.28)', borderRadius: '2px', padding: '2px 8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── MUTUAL OF OMAHA ── */}
            <div className="experience-item" style={{ display: 'flex', alignItems: 'flex-start', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', top: '28px', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: 'rgba(190,145,60,0.85)', border: '2px solid #080608', boxShadow: '0 0 0 3px rgba(190,145,60,0.15)' }} />
                <div style={{ fontSize: '0.55rem', letterSpacing: '2px', color: 'rgba(190,145,60,0.8)', fontFamily: 'monospace', background: 'rgba(190,145,60,0.08)', border: '1px solid rgba(190,145,60,0.25)', borderRadius: '3px', padding: '2px 7px', whiteSpace: 'nowrap' }}>2025</div>
              </div>

              <div className="experience-card" style={{
                width: '44%', marginRight: '56%',
                padding: '28px',
                background: 'linear-gradient(150deg, rgba(22,14,8,0.99), rgba(10,7,4,0.99))',
                border: '1px solid rgba(190,145,60,0.18)',
                borderRadius: '3px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(190,145,60,0.07)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(190,145,60,0.4)'; e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(190,145,60,0.25)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(190,145,60,0.18)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(190,145,60,0.07)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, rgba(190,145,60,0.7), transparent)' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '14px', fontSize: '5.5rem', fontWeight: '900', color: 'rgba(190,145,60,0.05)', lineHeight: 1, fontFamily: 'Georgia, serif', pointerEvents: 'none', userSelect: 'none', letterSpacing: '-3px' }}>2025</div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', marginBottom: '18px', padding: '3px 10px', border: '1px solid rgba(190,145,60,0.28)', borderRadius: '2px', fontSize: '0.58rem', letterSpacing: '3px', color: 'rgba(190,145,60,0.85)', fontFamily: 'monospace', textTransform: 'uppercase' }}>
                  <span style={{ width: '4px', height: '4px', background: 'rgba(190,145,60,0.85)', borderRadius: '50%', display: 'inline-block' }} />
                  May 2025 — Aug 2025
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '5px', fontWeight: '700', color: '#ede0cc', letterSpacing: '0.3px' }}>
                  Mutual of Omaha
                </h3>
                <p style={{ color: 'rgba(186, 156, 106, 0.75)', fontSize: '0.83rem', fontStyle: 'italic', marginBottom: '16px', letterSpacing: '0.3px' }}>
                  Full-Stack Software Development Intern
                </p>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(190,145,60,0.25), transparent)', marginBottom: '14px' }} />
                <ul style={{ color: '#b0a090', fontSize: '0.86rem', lineHeight: '1.65', paddingLeft: 0, listStyle: 'none' }}>
                  {[
                    'Contributed full-stack feature development and bug fixes on life insurance websites using Laravel, Vue.js, and PHP serving thousands of daily senior users and supporting 19M+ customers by converting JPG to WebP, authoring SEO-driven articles, optimizing metadata, and enhancing accessibility.',
                    'Migrated Laravel ratings/reviews service from BazaarVoice to Yext proxy API, refactoring controllers/models, adding contract-driven fetch methods with caching, and implementing unit tests.',
                    "Contributed to Mutual of Omaha's mission to serve 19+ million customers nationwide, building reliable and accessible digital experiences aligned with its 100+ year legacy.",
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: i < 2 ? '8px' : 0, paddingLeft: '16px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(190,145,60,0.5)', fontWeight: 'bold' }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['Laravel', 'Vue.js', 'PHP', 'Yext API', 'PHPUnit', 'SEO', 'WebP', 'Accessibility', 'Caching'].map((tech) => (
                    <span key={tech} style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(210,170,90,0.9)', fontFamily: 'monospace', background: 'rgba(190,145,60,0.06)', border: '1px solid rgba(190,145,60,0.28)', borderRadius: '2px', padding: '2px 8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── TAKE2 ── */}
            <div className="experience-item" style={{ display: 'flex', alignItems: 'flex-start', width: '100%', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '50%', top: '28px', transform: 'translateX(-50%)', zIndex: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '11px', height: '11px', borderRadius: '50%', background: 'rgba(120,100,75,0.7)', border: '2px solid #080608', boxShadow: '0 0 0 3px rgba(120,100,75,0.12)' }} />
                <div style={{ fontSize: '0.55rem', letterSpacing: '2px', color: 'rgba(120,100,75,0.75)', fontFamily: 'monospace', background: 'rgba(120,100,75,0.08)', border: '1px solid rgba(120,100,75,0.2)', borderRadius: '3px', padding: '2px 7px', whiteSpace: 'nowrap' }}>2024</div>
              </div>

              <div className="experience-card" style={{
                width: '44%', marginLeft: '56%',
                padding: '28px',
                background: 'linear-gradient(150deg, rgba(18,12,8,0.99), rgba(9,6,4,0.99))',
                border: '1px solid rgba(120,100,75,0.16)',
                borderRadius: '3px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(120,100,75,0.06)',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(120,100,75,0.35)'; e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.7), 0 0 0 1px rgba(120,100,75,0.22)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(120,100,75,0.16)'; e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(120,100,75,0.06)'; }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, rgba(120,100,75,0.5), transparent)' }} />
                <div style={{ position: 'absolute', top: '-8px', right: '14px', fontSize: '5.5rem', fontWeight: '900', color: 'rgba(120,100,75,0.04)', lineHeight: 1, fontFamily: 'Georgia, serif', pointerEvents: 'none', userSelect: 'none', letterSpacing: '-3px' }}>2024</div>

                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', marginBottom: '18px', padding: '3px 10px', border: '1px solid rgba(120,100,75,0.22)', borderRadius: '2px', fontSize: '0.58rem', letterSpacing: '3px', color: 'rgba(120,100,75,0.75)', fontFamily: 'monospace', textTransform: 'uppercase' }}>
                  <span style={{ width: '4px', height: '4px', background: 'rgba(120,100,75,0.75)', borderRadius: '50%', display: 'inline-block' }} />
                  Dec 2024 — Mar 2025
                </div>

                <h3 style={{ fontSize: '1.35rem', marginBottom: '5px', fontWeight: '700', color: '#ede0cc', letterSpacing: '0.3px' }}>
                  Take2
                </h3>
                <p style={{ color: 'rgba(186, 156, 106, 0.75)', fontSize: '0.83rem', fontStyle: 'italic', marginBottom: '16px', letterSpacing: '0.3px' }}>
                  Full-Stack Software Development Start Up Intern
                </p>
                <div style={{ height: '1px', background: 'linear-gradient(90deg, rgba(120,100,75,0.2), transparent)', marginBottom: '14px' }} />
                <ul style={{ color: '#b0a090', fontSize: '0.86rem', lineHeight: '1.65', paddingLeft: 0, listStyle: 'none' }}>
                  {[
                    'Collaborated with a team of 4 developers to build and deploy a cross-platform movie-tracking app using React, TypeScript, and Firebase, now used by 3,000+ users across iOS.',
                    'Designed and implemented 10+ front-end components and their back end, enhancing mobile responsiveness and UI performance by 30%, based on user interaction metrics.',
                    'Resolved 20+ pre-launch bugs and added critical features such as the import feature, notification tracking system and real-time updates.',
                  ].map((item, i) => (
                    <li key={i} style={{ marginBottom: i < 2 ? '8px' : 0, paddingLeft: '16px', position: 'relative' }}>
                      <span style={{ position: 'absolute', left: 0, color: 'rgba(120,100,75,0.5)', fontWeight: 'bold' }}>—</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {['React', 'TypeScript', 'Firebase', 'iOS', 'React Native', 'Agile', 'UI/UX', 'Git'].map((tech) => (
                    <span key={tech} style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(190,160,120,0.9)', fontFamily: 'monospace', background: 'rgba(120,100,75,0.06)', border: '1px solid rgba(120,100,75,0.28)', borderRadius: '2px', padding: '2px 8px', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '0px' }}>
          <div style={{ width: '1px', height: '60px', background: 'linear-gradient(to bottom, rgba(160,100,30,0.3), rgba(160,120,50,0.5))' }} />
        </div>
      </section>

      {/* Projects Timeline Section */}
      <section
        ref={projectsRef}
        style={{
          background: '#080608',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          padding: '0px 20px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(160, 100, 30, 0.07) 0%, transparent 60%), radial-gradient(ellipse 90% 55% at 50% 50%, rgba(160, 100, 30, 0.08) 0%, transparent 70%), radial-gradient(ellipse 55% 40% at 15% 25%, rgba(196, 30, 58, 0.05) 0%, transparent 58%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(160, 100, 30, 0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div className="project-index">
          <header className="project-index-head">
            <h2 className="gradient_text">My Projects</h2>
            <p>Personal projects I've built through the years</p>
          </header>
          <div className="project-index-grid">
            {projects.map((project, i) => {
              const showCode = project.github;
              return (
                <article key={project.id} className="project-item">
                  <div className="project-item-shot" onClick={() => openProject(project)}>
                    {/\.(webm|mp4|ogg)$/i.test(project.screenshot)
                      ? <video src={project.screenshot} autoPlay muted loop playsInline aria-hidden="true" />
                      : <img src={project.screenshot} alt={project.visualAlt || `${project.name} screenshot`} loading="lazy" />
                    }
                  </div>
                  <div className="project-item-meta">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    <span>{i < 3 ? 'Featured · ' : ''}{project.date}</span>
                  </div>
                  <h3 className="project-item-title">
                    <button type="button" onClick={() => openProject(project)}>
                      {project.name}
                    </button>
                  </h3>
                  <p className="project-item-desc">{project.description}</p>
                  <p className="project-item-stack">{project.tech.slice(0, 5).join(' · ')}</p>
                  <div className="project-item-links">
                    {showCode && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer">Code <span aria-hidden="true">↗</span></a>
                    )}
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noopener noreferrer">Live <span aria-hidden="true">↗</span></a>
                    )}
                    <button type="button" className="project-item-more" onClick={() => openProject(project)}>
                      Details <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capstone Projects Section */}
      <section ref={capstoneRef} id="capstone" className="capstone-section">
        <div className="project-index">
          <header className="project-index-head">
            <h2 className="gradient_text">Capstone Projects</h2>
            <p>Sponsored team projects, with what I owned on each</p>
          </header>
          {capstoneProjects.map((cap) => (
            <article key={cap.id} className="capstone-card">
              <div className="project-item-meta">
                <span>{cap.date}</span>
                <span>{cap.course}</span>
              </div>
              <h3 className="capstone-title">{cap.name}</h3>
              <p className="capstone-sub">{cap.sponsor} · {cap.team}</p>
              <p className="capstone-role"><strong>My role:</strong> {cap.role}</p>
              <p className="capstone-summary">{cap.summary}</p>
              <dl className="capstone-stats">
                {cap.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>{s.label}</dd>
                  </div>
                ))}
              </dl>
              <div className="capstone-body">
                <div>
                  <h4>What I did</h4>
                  <ul>
                    {cap.contributions.map((c) => <li key={c}>{c}</li>)}
                  </ul>
                  <p className="capstone-team">{cap.teamWork}</p>
                </div>
                <figure className="capstone-figure">
                  <img src={cap.images[0].src} alt={cap.images[0].alt} loading="lazy" />
                  <figcaption>{cap.images[0].caption}</figcaption>
                </figure>
              </div>
              <div className="capstone-gallery">
                {cap.images.slice(1).map((img) => (
                  <figure key={img.src} className="capstone-figure">
                    <a href={img.src} target="_blank" rel="noopener noreferrer">
                      <img src={img.src} alt={img.alt} loading="lazy" />
                    </a>
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="project-item-stack">{cap.tech.join(' · ')}</p>
              {cap.github && (
                <div className="project-item-links">
                  <a href={cap.github} target="_blank" rel="noopener noreferrer">Project write-up on GitHub <span aria-hidden="true">↗</span></a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div
          className="project-modal"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0, 0, 0, 0.75)',
            backdropFilter: 'blur(12px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            animation: 'fadeIn 0.3s ease',
            padding: '20px',
          }}
          onClick={closeProject}
        >
          <div
            className="project-modal-content"
            style={{
              background: 'linear-gradient(160deg, rgba(20, 15, 15, 0.98) 0%, rgba(10, 10, 10, 0.98) 100%)',
              borderRadius: '16px',
              maxWidth: '90vw',
              maxHeight: '90vh',
              width: '820px',
              border: '1px solid rgba(212, 192, 154, 0.2)',
              position: 'relative',
              overflow: 'auto',
              backdropFilter: 'blur(30px)',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(212, 192, 154, 0.08), inset 0 1px 0 rgba(212, 192, 154, 0.1)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Subtle top accent line */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: '10%',
              right: '10%',
              height: '1px',
              background: 'linear-gradient(90deg, transparent, rgba(212, 192, 154, 0.5), transparent)',
              borderRadius: '1px',
            }} />

            {/* Close Button */}
            <button
              onClick={closeProject}
              aria-label="Close project details"
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: 'rgba(212, 192, 154, 0.14)',
                border: '1px solid rgba(212, 192, 154, 0.45)',
                borderRadius: '50%',
                width: '40px',
                height: '40px',
                color: '#D4C09A',
                fontSize: '1.1rem',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                zIndex: 10,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(139, 26, 42, 0.25)';
                e.currentTarget.style.borderColor = 'rgba(139, 26, 42, 0.6)';
                e.currentTarget.style.color = '#D4C09A';
                e.currentTarget.style.transform = 'scale(1.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(212, 192, 154, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(212, 192, 154, 0.2)';
                e.currentTarget.style.color = 'rgba(212, 192, 154, 0.7)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              ✕
            </button>

            {/* Screenshot / Video Preview */}
            {selectedProject.screenshot && (
              <div className="modal-preview" style={{
                width: '100%',
                borderRadius: '16px 16px 0 0',
                overflow: 'hidden',
                position: 'relative',
                background: '#050505',
                borderBottom: '1px solid rgba(212, 192, 154, 0.12)',
                maxHeight: '340px',
              }}>
                {selectedProject.screenshot.endsWith('.webm') ? (
                  <video
                    src={selectedProject.screenshot}
                    autoPlay
                    loop
                    muted
                    playsInline
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: '340px',
                      objectFit: 'cover',
                      display: 'block',
                      opacity: 0.9,
                    }}
                  />
                ) : (
                  <img
                    src={selectedProject.screenshot}
                    alt={selectedProject.visualAlt || selectedProject.name}
                    style={{
                      width: '100%',
                      maxHeight: '340px',
                      objectFit: 'cover',
                      display: 'block',
                      opacity: 0.9,
                    }}
                  />
                )}
                {/* Gradient fade at bottom of preview */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '80px',
                  background: 'linear-gradient(to bottom, transparent, rgba(10,10,10,0.98))',
                  pointerEvents: 'none',
                }} />
              </div>
            )}

            {/* Content body */}
            <div className="modal-body" style={{ padding: '36px 40px 40px' }}>

              {/* Title + Date */}
              <div style={{ marginBottom: '24px' }}>
                <h2 className="gradient_text" style={{
                  fontSize: '2.4rem',
                  marginBottom: '8px',
                  fontWeight: '700',
                  lineHeight: '1.15',
                  letterSpacing: '-0.5px',
                }}>
                  {selectedProject.name}
                </h2>
                <div style={{
                  color: 'rgba(212, 192, 154, 0.55)',
                  fontSize: '0.8rem',
                  fontWeight: '600',
                  letterSpacing: '2px',
                  textTransform: 'uppercase',
                }}>
                  {selectedProject.date}
                </div>
              </div>

              {/* Divider */}
              <div style={{
                height: '1px',
                background: 'linear-gradient(90deg, rgba(139, 26, 42, 0.5), rgba(212, 192, 154, 0.2), transparent)',
                marginBottom: '24px',
              }} />

              {/* Description */}
              <p style={{
                color: 'rgba(220, 210, 195, 0.85)',
                fontSize: '1rem',
                lineHeight: '1.75',
                margin: '0 0 32px 0',
              }}>
                {selectedProject.details}
              </p>

              {/* Tech Stack */}
              <div style={{ marginBottom: '36px' }}>
                <h3 style={{
                  color: 'rgba(212, 192, 154, 0.6)',
                  fontSize: '0.75rem',
                  marginBottom: '14px',
                  fontWeight: '700',
                  letterSpacing: '2.5px',
                  textTransform: 'uppercase',
                }}>
                  Stack
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {selectedProject.tech.map((tech, index) => (
                    <span
                      key={index}
                      style={{
                        background: 'rgba(212, 192, 154, 0.07)',
                        color: 'rgba(212, 192, 154, 0.8)',
                        padding: '6px 14px',
                        borderRadius: '4px',
                        fontSize: '0.82rem',
                        fontWeight: '500',
                        border: '1px solid rgba(212, 192, 154, 0.15)',
                        transition: 'all 0.2s ease',
                        letterSpacing: '0.3px',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(139, 26, 42, 0.2)';
                        e.currentTarget.style.borderColor = 'rgba(139, 26, 42, 0.5)';
                        e.currentTarget.style.color = '#D4C09A';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(212, 192, 154, 0.07)';
                        e.currentTarget.style.borderColor = 'rgba(212, 192, 154, 0.15)';
                        e.currentTarget.style.color = 'rgba(212, 192, 154, 0.8)';
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="modal-actions" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'linear-gradient(135deg, #8b1a2a, #6b0f1a)',
                      color: '#F5EDD8',
                      padding: '12px 28px',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      transition: 'all 0.25s ease',
                      border: '1px solid rgba(139, 26, 42, 0.6)',
                      cursor: 'pointer',
                      display: 'inline-block',
                      letterSpacing: '0.5px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(139, 26, 42, 0.4)';
                      e.currentTarget.style.background = 'linear-gradient(135deg, #9b1b30, #7a1020)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.background = 'linear-gradient(135deg, #8b1a2a, #6b0f1a)';
                    }}
                  >
                    View Code
                  </a>
                )}
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: 'transparent',
                      color: '#D4C09A',
                      padding: '12px 28px',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      border: '1px solid rgba(212, 192, 154, 0.3)',
                      transition: 'all 0.25s ease',
                      cursor: 'pointer',
                      display: 'inline-block',
                      letterSpacing: '0.5px',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(212, 192, 154, 0.1)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.borderColor = 'rgba(212, 192, 154, 0.6)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(212, 192, 154, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(212, 192, 154, 0.3)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Certifications Section */}
      <section
        ref={certificationsRef}
        style={{
          background: '#080608',
          color: '#fff',
          padding: '80px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 75% 45% at 50% 0%, rgba(160, 100, 30, 0.07) 0%, transparent 60%), radial-gradient(ellipse 80% 55% at 50% 45%, rgba(160, 100, 30, 0.09) 0%, transparent 68%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(160, 100, 30, 0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <h2 className="gradient_text" style={{
          fontSize: '3.5rem',
          marginBottom: '50px',
          textAlign: 'center',
          fontWeight: 'bold',
        }}>
          Licenses &amp; Certifications
        </h2>

        <div style={{
          maxWidth: '800px',
          width: '100%',
        }}>
          {/* Anthropic Cert Card */}
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(45, 45, 45, 0.8), rgba(25, 25, 25, 0.8))',
              borderRadius: '15px',
              padding: '28px',
              border: '1px solid rgba(212, 192, 154, 0.3)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={cardHoverEnterWithShadow}
            onMouseLeave={cardHoverLeaveWithShadow}
          >
            {/* Anthropic "A" icon */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #c96442, #e8845a)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{
                color: '#fff',
                fontSize: '2rem',
                fontWeight: '800',
                fontFamily: 'serif',
                lineHeight: 1,
              }}>A</span>
            </div>

            {/* Cert Info */}
            <div style={{ flex: 1 }}>
              <h3 style={{
                color: '#fff',
                fontSize: '1.15rem',
                fontWeight: '700',
                marginBottom: '4px',
                lineHeight: '1.3',
              }}>
                AI Fluency: Framework &amp; Foundations
              </h3>
              <p style={{
                color: '#D4C09A',
                fontSize: '0.82rem',
                fontWeight: '500',
                marginBottom: '4px',
              }}>
                Issued Feb 2026
              </p>
              <p style={{
                color: '#8b1a2a',
                fontSize: '0.82rem',
                fontWeight: '600',
              }}>
                Anthropic
              </p>
            </div>
          </div>
        </div>
      </section>


      <section
        style={{
          background: '#080608',
          color: '#fff',
          padding: '80px 20px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(160, 100, 30, 0.08) 0%, transparent 65%), radial-gradient(ellipse 80% 55% at 55% 50%, rgba(160, 100, 30, 0.08) 0%, transparent 68%), radial-gradient(ellipse 70% 45% at 50% 100%, rgba(160, 100, 30, 0.07) 0%, transparent 60%)', pointerEvents: 'none' }} />
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
        }}>
          <h2 className="gradient_text" style={{
            fontSize: '3.5rem',
            marginBottom: '20px',
            textAlign: 'center',
            fontWeight: 'bold',
          }}>
            My Coding Journey
          </h2>

          <p style={{
            textAlign: 'center',
            color: '#aaa',
            marginBottom: '40px',
            fontSize: '1.1rem',
          }}>
            A glimpse into my daily commitment to building & learning
          </p>

          <div style={{
            background: 'transparent',
            borderRadius: '20px',
            padding: '30px',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: '200px',
              height: '200px',
              background: 'radial-gradient(circle at top right, rgba(160, 100, 30, 0.06), transparent)',
              pointerEvents: 'none',
            }} />

            {/* Month labels */}
            <div style={{
              display: 'flex',
              marginBottom: '10px',
              marginLeft: '35px',
              gap: '0px',
            }}>
              {(() => {
                if (contributions.length === 0) return null;
                const months = [];
                let currentMonth = null;
                let weekCount = 0;

                contributions.forEach((day, index) => {
                  if (index % 7 === 0) {
                    const date = new Date(day.date);
                    const month = date.toLocaleDateString('en-US', { month: 'short' });
                    if (month !== currentMonth) {
                      if (currentMonth !== null) {
                        months.push({ month: currentMonth, weeks: weekCount });
                      }
                      currentMonth = month;
                      weekCount = 1;
                    } else {
                      weekCount++;
                    }
                  }
                });
                if (currentMonth) {
                  months.push({ month: currentMonth, weeks: weekCount });
                }

                return months.map((m, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.7rem',
                      color: '#666',
                      width: `${m.weeks * 14}px`,
                      textAlign: 'left',
                    }}
                  >
                    {m.month}
                  </span>
                ));
              })()}
            </div>

            {/* Calendar grid with day labels */}
            <div style={{ display: 'flex', alignItems: 'flex-start' }}>
              {/* Day labels */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                marginRight: '8px',
                gap: '2px',
              }}>
                {['', 'Mon', '', 'Wed', '', 'Fri', ''].map((day, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.65rem',
                      color: '#555',
                      height: '12px',
                      lineHeight: '12px',
                      textAlign: 'right',
                      width: '25px',
                    }}
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '3px',
                  overflowX: 'auto',
                  paddingBottom: '10px',
                }}
                className="contribution-grid"
              >
                {contributionsLoading ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    minHeight: '100px',
                    color: '#666',
                  }}>
                    <div style={{
                      width: '30px',
                      height: '30px',
                      border: '3px solid rgba(160, 100, 30, 0.2)',
                      borderTopColor: 'rgba(212, 192, 154, 0.9)',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite',
                    }} />
                  </div>
                ) : (
                  (() => {
                    const weeks = [];
                    for (let i = 0; i < contributions.length; i += 7) {
                      weeks.push(contributions.slice(i, i + 7));
                    }

                    return weeks.map((week, weekIndex) => (
                      <div
                        key={weekIndex}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                        }}
                      >
                        {week.map((day, dayIndex) => {
                          const isHovered = hoveredDay === `${weekIndex}-${dayIndex}`;

                          return (
                            <div
                              key={dayIndex}
                              onMouseEnter={() => setHoveredDay(`${weekIndex}-${dayIndex}`)}
                              onMouseLeave={() => setHoveredDay(null)}
                              style={{
                                width: '11px',
                                height: '11px',
                                borderRadius: '3px',
                                background: getContribColor(day.count),
                                border: `1px solid ${getContribBorderColor(day.count)}`,
                                cursor: 'pointer',
                                transition: 'all 0.15s ease',
                                transform: isHovered ? 'scale(1.4)' : 'scale(1)',
                                boxShadow: isHovered
                                  ? `0 0 12px ${day.count > 0 ? 'rgba(160, 100, 30, 0.7)' : 'rgba(100, 100, 100, 0.3)'}`
                                  : 'none',
                                zIndex: isHovered ? 10 : 1,
                                position: 'relative',
                              }}
                              title={`${day.date}: ${day.count} contribution${day.count !== 1 ? 's' : ''}`}
                            />
                          );
                        })}
                      </div>
                    ));
                  })()
                )}
              </div>
            </div>

            {/* Legend */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '8px',
              marginTop: '15px',
              paddingTop: '15px',
              borderTop: '1px solid rgba(160, 100, 30, 0.15)',
            }}>
              <span style={{ fontSize: '0.75rem', color: '#666' }}>Less</span>
              {[0, 1, 3, 6, 10].map((level, i) => (
                <div
                  key={i}
                  style={{
                    width: '11px',
                    height: '11px',
                    borderRadius: '3px',
                    background: getContribColor(level),
                    border: '1px solid rgba(160, 100, 30, 0.25)',
                  }}
                />
              ))}
              <span style={{ fontSize: '0.75rem', color: '#666' }}>More</span>
            </div>

            <div style={{
              marginTop: '20px',
              textAlign: 'center',
            }}>
              <a
                href="https://github.com/fonseca04Lenin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  color: '#888',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  padding: '10px 20px',
                  borderRadius: '25px',
                  border: '1px solid rgba(160, 100, 30, 0.25)',
                  transition: 'all 0.3s ease',
                  background: 'transparent',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#D4C09A';
                  e.currentTarget.style.borderColor = 'rgba(212, 192, 154, 0.6)';
                  e.currentTarget.style.background = 'rgba(160, 100, 30, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#888';
                  e.currentTarget.style.borderColor = 'rgba(160, 100, 30, 0.25)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                View my GitHub Profile
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section with Contributors */}
      <footer
        style={{
          background: '#080608',
          color: '#fff',
          padding: '80px 20px 40px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 45% at 50% 0%, rgba(160, 100, 30, 0.07) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 60%, rgba(196, 30, 58, 0.05) 0%, transparent 65%)', pointerEvents: 'none' }} />
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          textAlign: 'center',
        }}>
          {/* Enhanced Contact Section Title */}
          <h2 className="gradient_text" style={{
            fontSize: '3rem',
            marginBottom: '20px',
            fontWeight: 'bold',
            textAlign: 'center',
          }}>
            Ready to Create Something Great?
          </h2>
          <p style={{
            fontSize: '1.2rem',
            color: '#ddd',
            marginBottom: '50px',
            maxWidth: '600px',
            margin: '0 auto 50px auto',
            lineHeight: '1.6',
          }}>
            I love solving complex problems and building things that matter. If you have an interesting project or challenge, I'd genuinely enjoy hearing about it.
          </p>

          {/* Contributors Section */}
          <div style={{ 
            marginBottom: '40px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <div style={{
              textAlign: 'center',
            }}>
              <h3 className="gradient_text" style={{
                fontSize: '2rem',
                marginBottom: '20px',
                fontWeight: 'bold',
              }}>
                Contributors
              </h3>
              
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '20px',
              }}>
                {/* Chief Editor - Maggie F. */}
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: isMobile ? '20px' : '30px',
                  background: 'linear-gradient(135deg, rgba(45, 45, 45, 0.8), rgba(25, 25, 25, 0.8))',
                  borderRadius: '15px',
                  border: '1px solid rgba(212, 192, 154, 0.3)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  width: '100%',
                  maxWidth: isMobile ? '320px' : '500px',
                  margin: '0 auto',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 12px 25px rgba(212, 192, 154, 0.2)';
                  e.currentTarget.style.border = '1px solid rgba(212, 192, 154, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.3)';
                  e.currentTarget.style.border = '1px solid rgba(212, 192, 154, 0.3)';
                }}
                >
                  {/* Dog aka Maggie the great Image Container */}
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    overflow: 'hidden',
                    marginBottom: '15px',
                    border: '2px solid rgba(212, 192, 154, 0.5)',
                    background: 'linear-gradient(45deg, rgba(212, 192, 154, 0.1), rgba(139, 26, 42, 0.1))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <img
                      src="/maggi-photo.jpg"
                      alt="Maggi F. - Chief Editor"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    {/* Fallback placeholder */}
                    <div style={{
                      display: 'none',
                      width: '100%',
                      height: '100%',
                      backgroundColor: 'rgba(212, 192, 154, 0.2)',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2rem',
                    }}>
                      🐕
                    </div>
                  </div>
                  
                  <h4 style={{
                    fontSize: '1.2rem',
                    marginBottom: '6px',
                    color: '#fff',
                    fontWeight: 'bold',
                  }}>
                    Maggie F.
                  </h4>
                  
                  <p style={{
                    color: '#8b1a2a',
                    fontSize: '0.85rem',
                    fontWeight: '600',
                    marginBottom: '8px',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}>
                    Chief Editor
                  </p>
                  
                  
                  <p style={{
                    color: '#ddd',
                    fontSize: '0.9rem',
                    lineHeight: '1.5',
                    textAlign: 'center',
                    maxWidth: isMobile ? '240px' : '420px',
                  }}>
                    Supervising all content with the highest standards of quality.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Bottom */}
          <div style={{
            borderTop: '1px solid rgba(212, 192, 154, 0.2)',
            paddingTop: '30px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <p style={{
              color: '#999',
              fontSize: '0.9rem',
              margin: 0,
            }}>
              © {new Date().getFullYear()} Elvin Fonseca. Built with React & lots of redbull
            </p>
            
            {/* Small Social Media Icons */}
            <div style={{
              display: 'flex',
              gap: '15px',
              alignItems: 'center',
            }}>
              {/* LinkedIn Icon */}
              <a
                href="https://www.linkedin.com/in/elvin-fonseca/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#999',
                  transition: 'all 0.3s ease',
                  padding: '6px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#0077b5';
                  e.target.style.background = 'rgba(0, 119, 181, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#999';
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>

              {/* GitHub Icon */}
              <a
                href="https://github.com/fonseca04Lenin"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: '#999',
                  transition: 'all 0.3s ease',
                  padding: '6px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#fff';
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                  e.target.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#999';
                  e.target.style.background = 'transparent';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
      

      
      <Analytics />
      <SpeedInsights />
    </div>
  )
}

export default App
