const atlas=[
  {
    "id": 1,
    "name": "Structural and functional classification",
    "shape": "A skull seam and a spinal disc illustrate two very different connections.",
    "site": "Structure and function",
    "job": "Pairs the tissue or cavity at a junction with its permitted motion.",
    "chapter": 0,
    "group": "Joint Classification",
    "photo": "Cross-section of a synovial joint model"
  },
  {
    "id": 2,
    "name": "Suture",
    "shape": "A thin seam joins interlocking edges of adjacent skull bones.",
    "site": "Suture",
    "job": "Provides nearly rigid attachment between skull bones through short collagen fibers.",
    "chapter": 1,
    "group": "Joint Classification",
    "photo": ""
  },
  {
    "id": 3,
    "name": "Gomphosis",
    "shape": "A narrow fibrous band surrounds the root of a tooth in its bony socket.",
    "site": "Gomphosis",
    "job": "Anchors a tooth while absorbing small chewing forces.",
    "chapter": 2,
    "group": "Joint Classification",
    "photo": ""
  },
  {
    "id": 4,
    "name": "Syndesmosis",
    "shape": "Short broad bands span the gap between the lower ends of two long bones.",
    "site": "Syndesmosis",
    "job": "Allows slight movement while holding the distal tibia and fibula together.",
    "chapter": 3,
    "group": "Joint Classification",
    "photo": "Medial section through the ankle and foot"
  },
  {
    "id": 5,
    "name": "Synchondrosis",
    "shape": "A single pale blue band separates two regions of developing bone.",
    "site": "Synchondrosis",
    "job": "Allows growth through a hyaline cartilage bridge without bending at the junction.",
    "chapter": 4,
    "group": "Joint Classification",
    "photo": ""
  },
  {
    "id": 6,
    "name": "Symphysis",
    "shape": "A thick layered pad sits between two vertebral bodies.",
    "site": "Symphysis",
    "job": "Distributes compression while permitting small adjustments along the spine.",
    "chapter": 5,
    "group": "Joint Classification",
    "photo": ""
  },
  {
    "id": 7,
    "name": "Synovial cavity",
    "shape": "A narrow fluid space lies between two smooth cartilage surfaces inside a capsule.",
    "site": "Synovial joint",
    "job": "Holds lubricant between opposing surfaces and allows them to move relative to one another.",
    "chapter": 6,
    "group": "Joint Classification",
    "photo": "Joint capsule and cartilage in a sectioned model"
  },
  {
    "id": 8,
    "name": "Ball-and-socket diarthrosis",
    "shape": "A rounded femoral head sits in a deep pelvic cup.",
    "site": "Hip joint",
    "job": "Permits freely movable, multiaxial motion at the hip.",
    "chapter": 7,
    "group": "Joint Classification",
    "photo": "Hip joint model showing the pelvic socket"
  }
];
const problems=[["A different seam", "Could you classify a joint by its fibers alone if you knew nothing about its movement?", 1], ["A loose tooth", "How would damage to the periodontal ligament affect the tooth?", 2], ["A rigid disc", "If several spinal discs lost flexibility, what would happen to bending?", 5], ["An intact capsule", "What if a joint has a cavity but only glides a short distance?", 7]];
const questions=[
  [
    "Which observation establishes structural class?",
    [
      "The tissue or cavity between the bones",
      "The speed of contraction",
      "The pain during movement"
    ],
    0,
    "Structural classes depend on how elements meet. Functional classes depend on permitted motion."
  ],
  [
    "What do sutures and gomphoses have in common?",
    [
      "Both contain a central fluid cavity",
      "Both join vertebral bodies",
      "Both are fibrous synarthroses"
    ],
    2,
    "Short fibers anchor skull edges or tooth roots with essentially no motion."
  ],
  [
    "Which structure attaches a tooth root to its socket?",
    [
      "Synovial lining",
      "Articular disc",
      "Periodontal ligament"
    ],
    2,
    "The periodontal ligament bridges the narrow gap around the root."
  ],
  [
    "Which fibrous joint normally permits slight movement?",
    [
      "Skull suture",
      "Healthy tooth attachment",
      "Distal tibiofibular syndesmosis"
    ],
    2,
    "The syndesmosis can yield slightly as forces change at the ankle."
  ],
  [
    "What joins the two sides of a growth plate?",
    [
      "Synovial fluid",
      "A periodontal ligament",
      "Hyaline cartilage"
    ],
    2,
    "A synchondrosis unites bony regions across a band of hyaline cartilage."
  ],
  [
    "What remains after complete ossification of the growth plate?",
    [
      "A bony union",
      "A synovial cavity",
      "A flexible ligament"
    ],
    0,
    "Replacement of the cartilage leaves a continuous region of bone called a synostosis."
  ],
  [
    "Which pair shares a structural type?",
    [
      "Skull suture and hip",
      "Pubic symphysis and intervertebral body joint",
      "Tooth socket and knee"
    ],
    1,
    "Both symphyses use fibrocartilage to transmit load while permitting slight movement."
  ],
  [
    "Which feature distinguishes a synovial joint?",
    [
      "Two bones touching at a suture",
      "An enclosed joint cavity",
      "Collagen somewhere nearby"
    ],
    1,
    "A fluid-containing space separates the articulating surfaces inside the capsule."
  ],
  [
    "What is a slightly movable joint called?",
    [
      "Diarthrosis",
      "Synarthrosis",
      "Amphiarthrosis"
    ],
    2,
    "Functional class describes the amount of movement, regardless of the tissue involved."
  ],
  [
    "How should the hip be classified?",
    [
      "Synovial and diarthrotic",
      "Cartilaginous and synarthrotic",
      "Fibrous and diarthrotic"
    ],
    0,
    "The hip has a synovial cavity and permits free movement about multiple axes."
  ]
];