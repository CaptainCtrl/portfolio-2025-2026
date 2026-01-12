const data = [
  {
    id: 0,
    title: "Hello, I’m Abhijith 👋",
    subtitle: "I build things to understand how they work",

    description: [
      "I’m someone who enjoys turning ideas into working experiences — whether that’s a desktop game, a web app, or a small system that solves a specific problem. I like understanding how things work under the hood and learning by building, breaking, and improving.",
      "I’ve worked with Java, web technologies, and modern frontend tools, and I enjoy projects that involve interaction, logic, and real-time behavior. Games and puzzle-based applications especially interest me because they combine structure, creativity, and user experience.",
      "I hold a Bachelor of Computer Applications (BCA), which gave me a strong foundation in programming and software concepts. Beyond academics, most of my growth has come from personal projects and experimentation, where I focus on writing clean code and thoughtful interfaces.",
    ],
    tags: ["about", "developer", "projects", "learning-by-doing", "creative"],
  },
  {
    id: 1,
    title: "Bachelor of Computer Applications (BCA)",
    subtitle: "Undergraduate degree in Computer Applications",

    description: [
      "Completed Bachelor of Computer Applications (BCA), focusing on core computer science and software development fundamentals. The program introduced me to structured programming, problem-solving, and how software systems are designed and built.",
      "During my studies, I worked with languages like C and Java, learned object-oriented programming concepts, and gained exposure to databases, operating systems, and basic web technologies.",
      "While academics built the foundation, most of my practical understanding came from experimenting beyond the syllabus and applying concepts through personal projects and self-learning.",
    ],
    tags: [
      "education",
      "about",
      "BCA",
      "computer applications",
      "java",
      "academics",
    ],
  },
  {
    id: 2,
    title: "A little throwback to the classics",
    subtitle: "Multiplayer Chess Game using Java",
    media: {
      images: [
        "screenshots/chess_shot_2.JPG",
        "screenshots/chess_shot_1.JPG",
        "screenshots/chess_shot_3.JPG",
      ],
    },
    description: [
      "A classic two player chess game built using Java. This game supports both local play and LAN-based multiplayer, focusing on smooth real-time interaction and a clean desktop-first UI.",
    ],
    highlights: [
      "Two-player gameplay (local & LAN-based)",
      "Real-time move synchronization using sockets",
      "Intelligent move validation and rule enforcement",
      "Clean Swing-based desktop UI",
      "Lightweight runnable version available for windows",
    ],
    links: {
      github: "https://github.com/abhijitht2002/java-chess.git",
      release: "https://github.com/abhijitht2002/java-chess/releases/tag/v1.0",
    },
    tags: [
      "java",
      "oops",
      "java swing",
      "socket",
      "LAN",
      "gamedev",
      "multiplayer",
      "pixel art",
      "project",
      "retro",
    ],
  },
  {
    id: 3,
    title: "A fun React hobby project",
    subtitle: "Simple Sudoku Web Game",
    media: {
      images: [
        "screenshots/sudoku_1.jpg",
        "screenshots/sudoku_2.jpg",
        "screenshots/sudoku_3.jpg",
      ],
    },
    description: [
      "This is a very simple sudoku game built with React and Tailwind CSS, designed to be clean and minimalistic while still fun to play.",
    ],
    highlights: [
      "Timer to track your game",
      "Hint feature: Click the button to reveal a random number in an empty cell",
      "Custom-built API of 9 puzzles shown randomly",
      "Visual hints: numbers show GREEN text if safe and RED text if conflicting",
      "Work-in-progress: inbuilt Sudoku generator",
    ],
    links: {
      github: "https://github.com/abhijitht2002/sudoku-game.git",
      live: "https://abhijitht2002.github.io/sudoku-game/",
    },
    tags: [
      "javascript",
      "frontend",
      "react",
      "react.js",
      "react-hooks",
      "tailwind css",
      "gamedev",
      "sudoku",
      "hobby-project",
      "puzzle",
      "project",
    ],
  },
  {
    id: 4,
    title: "xxx",
    subtitle: "xxx",

    links: {
      github: "https://github.com/abhijitht2002/java-chess.git",
      release: "https://github.com/abhijitht2002/java-chess/releases/tag/v1.0",
    },
    tags: [],
  },
];

export default data;
