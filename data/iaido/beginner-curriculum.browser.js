window.ALLTRAIN_IAIDO_CURRICULUM = {
  "martialArt": {
    "id": "iaido",
    "name": "Iaido",
    "description": "A Japanese sword art centered on drawing, cutting, controlled movement, awareness, etiquette, and returning the sword with composure."
  },
  "styleTrack": {
    "id": "iaido-foundations-general",
    "martialArtId": "iaido",
    "name": "Iaido Foundations",
    "organizationOrLineage": "General beginner foundation",
    "notes": "This track is designed as a safe introductory curriculum. It should be reviewed by a qualified Iaido instructor before being used as authoritative instruction."
  },
  "phases": [
    {
      "id": "phase-1-orientation",
      "name": "Orientation and Safety",
      "goal": "Build respect for the art, safe practice habits, and basic vocabulary before technical repetition."
    },
    {
      "id": "phase-2-body-and-sword",
      "name": "Body and Sword Fundamentals",
      "goal": "Develop posture, grip, movement, and basic sword handling awareness."
    },
    {
      "id": "phase-3-core-actions",
      "name": "Core Iaido Actions",
      "goal": "Introduce the major action families: draw, cut, symbolic blood removal, and sheathing."
    },
    {
      "id": "phase-4-integration",
      "name": "Integrated Beginner Practice",
      "goal": "Combine fundamentals into short, controlled practice sequences."
    }
  ],
  "techniques": [
    {
      "id": "iai-etiquette-foundation",
      "name": "Etiquette Foundation",
      "category": "etiquette",
      "difficulty": 1,
      "phaseId": "phase-1-orientation",
      "prerequisites": [],
      "description": "Introduces the attitude, bowing awareness, and respect expected in Iaido practice.",
      "steps": [
        "Begin practice with a calm pause before touching the sword.",
        "Check the practice area for people, obstacles, and safe clearance.",
        "Handle training weapons with attention and respect.",
        "End practice with a moment of stillness and reflection."
      ],
      "commonMistakes": [
        "Rushing into movement without checking the space.",
        "Treating etiquette as decoration instead of part of training.",
        "Letting the sword point carelessly while moving."
      ],
      "safetyNotes": [
        "Use a bokken or approved training tool as a beginner.",
        "Do not practice with a live blade without qualified supervision."
      ]
    },
    {
      "id": "iai-practice-space-check",
      "name": "Practice Space Check",
      "category": "safety",
      "difficulty": 1,
      "phaseId": "phase-1-orientation",
      "prerequisites": ["iai-etiquette-foundation"],
      "description": "A repeatable safety routine before every solo session.",
      "steps": [
        "Stand in the center of the practice area.",
        "Extend both arms and confirm open space around the body.",
        "Confirm overhead clearance for controlled cuts.",
        "Remove trip hazards and distractions.",
        "Decide where the sword tip will never point."
      ],
      "commonMistakes": [
        "Checking only the floor and forgetting overhead clearance.",
        "Practicing near pets, people, mirrors, or fragile objects.",
        "Assuming a familiar room is safe without checking again."
      ],
      "safetyNotes": [
        "Stop practice immediately if another person enters the space.",
        "Keep movements slow until space and control are certain."
      ]
    },
    {
      "id": "iai-shisei-posture",
      "name": "Shisei: Posture",
      "category": "body mechanics",
      "difficulty": 1,
      "phaseId": "phase-2-body-and-sword",
      "prerequisites": ["iai-practice-space-check"],
      "description": "Builds upright, relaxed posture as the base for all Iaido movement.",
      "steps": [
        "Stand with the spine tall and the shoulders relaxed.",
        "Let the chin settle naturally instead of jutting forward.",
        "Keep the hips under the torso.",
        "Breathe quietly and release excess tension.",
        "Hold stillness for several breaths before moving."
      ],
      "commonMistakes": [
        "Locking the knees.",
        "Lifting the shoulders.",
        "Leaning forward in anticipation.",
        "Confusing stiffness with discipline."
      ],
      "safetyNotes": [
        "Avoid forcing posture into pain.",
        "Use a shorter session if knees, hips, or back feel strained."
      ]
    },
    {
      "id": "iai-te-no-uchi-grip",
      "name": "Te no Uchi: Grip Awareness",
      "category": "sword handling",
      "difficulty": 2,
      "phaseId": "phase-2-body-and-sword",
      "prerequisites": ["iai-shisei-posture"],
      "description": "Introduces relaxed but connected grip awareness for controlled sword movement.",
      "steps": [
        "Hold the training sword with relaxed hands.",
        "Notice pressure through the little and ring fingers.",
        "Keep the wrists aligned without squeezing.",
        "Practice gentle grip changes without moving the blade quickly.",
        "Return to a neutral hold after each repetition."
      ],
      "commonMistakes": [
        "Over-gripping with the whole hand.",
        "Letting the wrists collapse.",
        "Trying to create power with arm tension.",
        "Ignoring the left hand."
      ],
      "safetyNotes": [
        "Practice grip drills slowly.",
        "Do not swing quickly while experimenting with grip."
      ]
    },
    {
      "id": "iai-ashi-sabaki-basic-footwork",
      "name": "Ashi Sabaki: Basic Footwork",
      "category": "footwork",
      "difficulty": 2,
      "phaseId": "phase-2-body-and-sword",
      "prerequisites": ["iai-shisei-posture"],
      "description": "Introduces controlled stepping, balance, and quiet movement.",
      "steps": [
        "Begin from a stable standing posture.",
        "Step forward slowly without bouncing.",
        "Keep the head level as the body moves.",
        "Bring the rear foot under control.",
        "Pause and check balance before the next step."
      ],
      "commonMistakes": [
        "Rising and falling while stepping.",
        "Dragging the feet carelessly.",
        "Letting the upper body arrive before the feet.",
        "Moving faster than balance allows."
      ],
      "safetyNotes": [
        "Practice without a sword first if balance is uncertain.",
        "Use a flat, dry surface."
      ]
    },
    {
      "id": "iai-saya-awareness",
      "name": "Saya Awareness",
      "category": "sword handling",
      "difficulty": 2,
      "phaseId": "phase-2-body-and-sword",
      "prerequisites": ["iai-te-no-uchi-grip"],
      "description": "Introduces awareness of the scabbard side and the relationship between sword, body, and centerline.",
      "steps": [
        "Stand calmly with the training sword positioned safely.",
        "Notice where the saya would sit relative to the hip.",
        "Practice small, slow hand placements without drawing.",
        "Keep the body quiet while the hands organize.",
        "Reset fully before each repetition."
      ],
      "commonMistakes": [
        "Moving the shoulders instead of organizing from the center.",
        "Looking down constantly at the hands.",
        "Letting the sword drift away from the body.",
        "Rushing toward the draw before the setup is understood."
      ],
      "safetyNotes": [
        "This beginner drill should stay slow and non-cutting.",
        "Do not use a sharp sword for solo setup practice."
      ]
    },
    {
      "id": "iai-nukitsuke-introduction",
      "name": "Nukitsuke Introduction",
      "category": "core action",
      "difficulty": 3,
      "phaseId": "phase-3-core-actions",
      "prerequisites": ["iai-saya-awareness", "iai-ashi-sabaki-basic-footwork"],
      "description": "Introduces the idea of the initial draw and cut as one controlled action.",
      "steps": [
        "Begin slowly from a stable posture.",
        "Organize the hands before initiating the draw.",
        "Move the body and sword as one connected action.",
        "Stop at a controlled endpoint.",
        "Reset carefully before repeating."
      ],
      "commonMistakes": [
        "Snatching the sword with arm speed.",
        "Losing posture during the draw.",
        "Letting the endpoint drift.",
        "Practicing too fast before the path is clear."
      ],
      "safetyNotes": [
        "Use a bokken or blunt training tool.",
        "Keep repetitions slow unless supervised by an instructor."
      ]
    },
    {
      "id": "iai-kiritsuke-introduction",
      "name": "Kiritsuke Introduction",
      "category": "core action",
      "difficulty": 3,
      "phaseId": "phase-3-core-actions",
      "prerequisites": ["iai-te-no-uchi-grip", "iai-ashi-sabaki-basic-footwork"],
      "description": "Introduces a controlled finishing cut with attention to posture, line, and calm completion.",
      "steps": [
        "Begin from a settled posture with safe spacing.",
        "Raise the training sword in a controlled path.",
        "Cut along a clear line without forcing power.",
        "Finish with balanced posture.",
        "Pause before resetting."
      ],
      "commonMistakes": [
        "Using shoulders instead of whole-body coordination.",
        "Cutting past the point of balance.",
        "Collapsing the wrists.",
        "Chasing speed instead of precision."
      ],
      "safetyNotes": [
        "Confirm overhead clearance before every set.",
        "Stop if grip or shoulder tension becomes painful."
      ]
    },
    {
      "id": "iai-chiburi-concept",
      "name": "Chiburi Concept",
      "category": "core action",
      "difficulty": 2,
      "phaseId": "phase-3-core-actions",
      "prerequisites": ["iai-kiritsuke-introduction"],
      "description": "Introduces chiburi as a formalized action performed with control, awareness, and composure.",
      "steps": [
        "Begin from a stable finishing posture.",
        "Move slowly through the prescribed symbolic action.",
        "Keep the eyes and posture composed.",
        "Avoid decorative exaggeration.",
        "Return to stillness before continuing."
      ],
      "commonMistakes": [
        "Performing the action theatrically.",
        "Losing awareness after the cut.",
        "Letting the sword path become careless.",
        "Rushing toward noto."
      ],
      "safetyNotes": [
        "Keep the movement compact and controlled.",
        "Do not practice near another person."
      ]
    },
    {
      "id": "iai-noto-introduction",
      "name": "Noto Introduction",
      "category": "core action",
      "difficulty": 3,
      "phaseId": "phase-3-core-actions",
      "prerequisites": ["iai-saya-awareness", "iai-chiburi-concept"],
      "description": "Introduces controlled resheathing mechanics with patience and attention.",
      "steps": [
        "Settle the body before beginning.",
        "Bring attention to the relationship between hand, sword, and saya.",
        "Move slowly and keep the blade path controlled.",
        "Complete the action without looking hurried.",
        "Pause after finishing."
      ],
      "commonMistakes": [
        "Looking rushed or relieved at the end.",
        "Dropping posture during the return.",
        "Moving the hands independently of the body.",
        "Treating noto as an ending instead of part of the kata."
      ],
      "safetyNotes": [
        "Beginners should use a bokken or blunt training tool.",
        "Live-blade noto should only be practiced under qualified supervision."
      ]
    },
    {
      "id": "iai-maai-and-awareness",
      "name": "Maai and Awareness",
      "category": "concept",
      "difficulty": 2,
      "phaseId": "phase-4-integration",
      "prerequisites": ["iai-nukitsuke-introduction", "iai-kiritsuke-introduction"],
      "description": "Introduces distance, timing, and spatial awareness as part of every technique.",
      "steps": [
        "Begin by checking the practice area.",
        "Imagine a clear line of engagement.",
        "Move only within safe, controlled range.",
        "Notice where the sword would finish in space.",
        "Reset and repeat with the same calm attention."
      ],
      "commonMistakes": [
        "Thinking only about the sword and forgetting distance.",
        "Overextending to reach an imagined target.",
        "Changing posture to compensate for poor spacing.",
        "Practicing without a clear line."
      ],
      "safetyNotes": [
        "Never practice toward another person.",
        "Keep imaginary targets conservative in solo training."
      ]
    },
    {
      "id": "iai-beginner-sequence-one",
      "name": "Beginner Sequence One",
      "category": "integration",
      "difficulty": 3,
      "phaseId": "phase-4-integration",
      "prerequisites": [
        "iai-nukitsuke-introduction",
        "iai-kiritsuke-introduction",
        "iai-chiburi-concept",
        "iai-noto-introduction"
      ],
      "description": "Combines the core action families into a slow beginner practice sequence.",
      "steps": [
        "Begin with etiquette and a safety check.",
        "Set posture and breathing.",
        "Practice the initial draw action slowly.",
        "Add a controlled finishing cut.",
        "Move through chiburi with composure.",
        "Complete noto slowly.",
        "Pause and reflect before repeating."
      ],
      "commonMistakes": [
        "Letting the sequence become a performance.",
        "Speeding up once the pieces are connected.",
        "Forgetting the safety check after the first repetition.",
        "Treating pauses as empty time."
      ],
      "safetyNotes": [
        "Keep the entire sequence slow and deliberate.",
        "Stop immediately if control, space, or attention breaks down."
      ]
    }
  ],
  "lessons": [
    {
      "id": "lesson-001-begin-with-respect",
      "techniqueId": "iai-etiquette-foundation",
      "day": 1,
      "title": "Begin With Respect",
      "objective": "Learn the attitude and safety mindset that every Iaido session starts from.",
      "warmup": [
        "Stand quietly for one minute.",
        "Take five slow breaths.",
        "Check the practice area."
      ],
      "instructions": [
        "Read the etiquette foundation notes.",
        "Practice beginning and ending the session with a calm pause.",
        "Handle the training sword slowly and deliberately.",
        "Repeat the start-and-finish ritual five times."
      ],
      "drills": [
        "5 slow practice starts.",
        "5 slow practice endings.",
        "1 written note on what felt rushed."
      ],
      "reflectionPrompt": "Where did your attention drift during the beginning or ending of practice?",
      "estimatedMinutes": 15
    },
    {
      "id": "lesson-002-own-the-room",
      "techniqueId": "iai-practice-space-check",
      "day": 2,
      "title": "Own the Room Before You Move",
      "objective": "Create a repeatable safety check before any physical practice.",
      "warmup": [
        "Walk the practice area slowly.",
        "Check floor, side, and overhead clearance.",
        "Stand still and breathe for thirty seconds."
      ],
      "instructions": [
        "Perform the practice space check from memory.",
        "Name three places the sword should never point.",
        "Practice resetting the space after a distraction.",
        "End by writing one safety rule for yourself."
      ],
      "drills": [
        "3 full room checks.",
        "3 slow starts after simulated interruption.",
        "1 personal safety rule."
      ],
      "reflectionPrompt": "What in your practice space deserves the most respect or caution?",
      "estimatedMinutes": 15
    },
    {
      "id": "lesson-003-stand-like-you-mean-it",
      "techniqueId": "iai-shisei-posture",
      "day": 3,
      "title": "Stand Like You Mean It",
      "objective": "Build a calm, upright posture without unnecessary tension.",
      "warmup": [
        "Gentle neck and shoulder rolls.",
        "Slow hip circles.",
        "Five relaxed breaths in standing posture."
      ],
      "instructions": [
        "Stand with spine tall and shoulders relaxed.",
        "Check that the knees are soft.",
        "Hold stillness for five breaths.",
        "Reset and repeat ten times."
      ],
      "drills": [
        "10 posture resets.",
        "3 one-minute stillness holds.",
        "Write one tension habit you noticed."
      ],
      "reflectionPrompt": "Where did you confuse discipline with tension?",
      "estimatedMinutes": 20
    },
    {
      "id": "lesson-004-hands-without-force",
      "techniqueId": "iai-te-no-uchi-grip",
      "day": 4,
      "title": "Hands Without Force",
      "objective": "Develop a relaxed grip that can control the sword without squeezing.",
      "warmup": [
        "Open and close the hands gently ten times.",
        "Rotate wrists slowly.",
        "Review posture for one minute."
      ],
      "instructions": [
        "Hold the training sword with relaxed hands.",
        "Notice pressure through the little and ring fingers.",
        "Release shoulder tension after each repetition.",
        "Reset the grip twenty times without swinging."
      ],
      "drills": [
        "20 grip resets.",
        "5 slow posture checks while holding the sword.",
        "1 note on left-hand awareness."
      ],
      "reflectionPrompt": "Did your hands become calmer or tighter as practice continued?",
      "estimatedMinutes": 20
    },
    {
      "id": "lesson-005-quiet-feet",
      "techniqueId": "iai-ashi-sabaki-basic-footwork",
      "day": 5,
      "title": "Quiet Feet",
      "objective": "Practice stepping without losing posture or balance.",
      "warmup": [
        "Ankle circles.",
        "Gentle knee bends.",
        "One minute of standing posture."
      ],
      "instructions": [
        "Practice forward stepping without a sword.",
        "Keep the head level.",
        "Pause after each step and check balance.",
        "Add the training sword only if movement stays controlled."
      ],
      "drills": [
        "20 slow empty-hand steps.",
        "10 slow steps holding the training sword.",
        "3 balance pauses of thirty seconds."
      ],
      "reflectionPrompt": "What changed when you added the sword to the footwork?",
      "estimatedMinutes": 20
    },
    {
      "id": "lesson-006-find-the-saya",
      "techniqueId": "iai-saya-awareness",
      "day": 6,
      "title": "Find the Saya",
      "objective": "Develop awareness of the scabbard side before practicing draw mechanics.",
      "warmup": [
        "Posture reset.",
        "Grip reset.",
        "Practice space check."
      ],
      "instructions": [
        "Settle into posture.",
        "Place the hands slowly as if preparing for the draw.",
        "Keep the shoulders relaxed.",
        "Reset completely before each repetition."
      ],
      "drills": [
        "20 slow hand placements.",
        "10 posture checks after hand placement.",
        "1 note on whether you looked down."
      ],
      "reflectionPrompt": "Could you organize the hands without losing posture?",
      "estimatedMinutes": 20
    },
    {
      "id": "lesson-007-first-draw-awareness",
      "techniqueId": "iai-nukitsuke-introduction",
      "day": 7,
      "title": "First Draw Awareness",
      "objective": "Introduce the initial draw action slowly and safely.",
      "warmup": [
        "Practice space check.",
        "Posture reset.",
        "Saya awareness drill."
      ],
      "instructions": [
        "Begin from a stable posture.",
        "Organize the hands before moving.",
        "Start the draw slowly.",
        "Stop at a controlled endpoint.",
        "Reset carefully before repeating."
      ],
      "drills": [
        "10 partial draw paths.",
        "10 slow complete beginner draw actions.",
        "3 pauses at the endpoint."
      ],
      "reflectionPrompt": "Where did the draw become less controlled?",
      "estimatedMinutes": 25
    },
    {
      "id": "lesson-008-cut-with-control",
      "techniqueId": "iai-kiritsuke-introduction",
      "day": 8,
      "title": "Cut With Control",
      "objective": "Practice a controlled finishing cut without chasing speed or force.",
      "warmup": [
        "Overhead clearance check.",
        "Shoulder rolls.",
        "Grip reset."
      ],
      "instructions": [
        "Raise the training sword slowly.",
        "Cut along a clean line.",
        "Stop with posture intact.",
        "Pause before resetting.",
        "Keep each repetition slower than you want."
      ],
      "drills": [
        "15 slow cuts.",
        "5 endpoint posture checks.",
        "1 note on shoulder tension."
      ],
      "reflectionPrompt": "Did the cut feel clearer when you reduced effort?",
      "estimatedMinutes": 25
    },
    {
      "id": "lesson-009-composure-after-the-cut",
      "techniqueId": "iai-chiburi-concept",
      "day": 9,
      "title": "Composure After the Cut",
      "objective": "Understand chiburi as controlled awareness after the decisive action.",
      "warmup": [
        "Posture reset.",
        "Five slow cuts.",
        "Thirty seconds of stillness."
      ],
      "instructions": [
        "Begin from a stable finishing posture.",
        "Move through the chiburi concept slowly.",
        "Keep the eyes and body composed.",
        "Avoid dramatic movement.",
        "Pause after each repetition."
      ],
      "drills": [
        "10 slow chiburi actions.",
        "5 cut-to-chiburi transitions.",
        "1 note on composure."
      ],
      "reflectionPrompt": "What happened to your attention after the cut was finished?",
      "estimatedMinutes": 20
    },
    {
      "id": "lesson-010-return-with-patience",
      "techniqueId": "iai-noto-introduction",
      "day": 10,
      "title": "Return With Patience",
      "objective": "Introduce noto as a careful, composed return rather than a rushed ending.",
      "warmup": [
        "Practice space check.",
        "Saya awareness drill.",
        "Three slow chiburi actions."
      ],
      "instructions": [
        "Settle before beginning noto.",
        "Move slowly through the return path.",
        "Keep posture from collapsing.",
        "Finish with calm attention.",
        "Pause before resetting."
      ],
      "drills": [
        "10 slow noto actions.",
        "5 chiburi-to-noto transitions.",
        "1 note on where patience broke."
      ],
      "reflectionPrompt": "Did you treat noto as part of the art or merely the end?",
      "estimatedMinutes": 25
    },
    {
      "id": "lesson-011-distance-and-line",
      "techniqueId": "iai-maai-and-awareness",
      "day": 11,
      "title": "Distance and Line",
      "objective": "Practice awareness of distance, direction, and sword endpoint.",
      "warmup": [
        "Room check.",
        "Footwork practice.",
        "Posture reset."
      ],
      "instructions": [
        "Choose a safe imaginary line.",
        "Step along the line with control.",
        "Practice a slow draw or cut only within safe range.",
        "Notice where the sword finishes.",
        "Reset the line before repeating."
      ],
      "drills": [
        "10 line awareness steps.",
        "10 slow action repetitions on the line.",
        "3 endpoint checks."
      ],
      "reflectionPrompt": "Did your posture change when you imagined distance?",
      "estimatedMinutes": 25
    },
    {
      "id": "lesson-012-first-integrated-sequence",
      "techniqueId": "iai-beginner-sequence-one",
      "day": 12,
      "title": "First Integrated Sequence",
      "objective": "Combine the beginner action families into one slow, controlled sequence.",
      "warmup": [
        "Etiquette foundation.",
        "Practice space check.",
        "Posture and grip reset."
      ],
      "instructions": [
        "Begin with calm posture.",
        "Practice the initial draw action.",
        "Add a controlled finishing cut.",
        "Move through chiburi.",
        "Complete noto with patience.",
        "Pause fully before repeating."
      ],
      "drills": [
        "5 very slow complete sequences.",
        "3 sequences with extra pauses.",
        "1 written note on the weakest transition."
      ],
      "reflectionPrompt": "Which transition most deserves review tomorrow?",
      "estimatedMinutes": 30
    }
  ],
  "aiCoachPolicy": {
    "sourceOfTruth": "Use this structured curriculum as the primary source. AI may explain, summarize, quiz, and adapt, but should not invent Iaido requirements or claim formal rank authority.",
    "safetyRules": [
      "Recommend qualified in-person instruction for correction and rank goals.",
      "Tell beginners to use a bokken or approved blunt training tool.",
      "Do not provide live-blade solo practice instructions.",
      "Slow the session down or recommend stopping when the user reports pain, poor control, or unsafe space."
    ],
    "tone": [
      "Calm",
      "Disciplined",
      "Specific",
      "Encouraging",
      "Respectful"
    ]
  }
}
;
