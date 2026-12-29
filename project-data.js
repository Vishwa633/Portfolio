window.PORTFOLIO_PROJECTS = [
  {
    "id": "interviewloop",
    "title": "InterviewLoop",
    "category": "Individual Project · AI & Full-Stack",
    "accent": "129, 140, 248",
    "summary": "An AI interview simulator that turns a CV, GitHub projects, and a target role into a personalized practice conversation. Adaptive follow-up questions, specific answer feedback, and a final debrief help candidates improve with each session.",
    "features": [
      "Adaptive follow-up questions grounded in the candidate’s answers and project context.",
      "Keyword-based retrieval of relevant GitHub projects and past coaching notes.",
      "Voice transcription and question playback alongside text-based practice.",
      "Supabase authentication and PostgreSQL storage for saved, paused, and resumed interviews."
    ],
    "tech": [
      "React",
      "Node.js",
      "Express.js",
      "Gemini API",
      "PostgreSQL",
      "Supabase"
    ],
    "source": "https://github.com/Vishwa633/ai-interview-simulator",
    "demo": null,
    "demoLabel": "Live demo",
    "focus": "Personalized AI interview practice",
    "overview": [
      "InterviewLoop helps candidates practise interviews around the work they have actually done. A job description, optional CV PDF, project notes, GitHub profile, and portfolio provide the background for each session.",
      "The React interface connects to a Node.js and Express API. Gemini generates questions, answer-level feedback, and a final debrief. Lightweight keyword-based retrieval selects relevant GitHub README context and optional coaching notes from earlier sessions."
    ],
    "contribution": "Designed and built this individual project across the interview interface, backend orchestration, authentication, persistence, retrieval, and voice integrations.",
    "steps": [
      "Add a target role and optional CV or project context.",
      "Answer adaptive questions using text or a reviewed voice transcript.",
      "Review strengths and improvements, save the session, or finish with a debrief."
    ],
    "gallery": [
      {
        "src": "assets/projects/interviewloop-home.png",
        "title": "Homepage",
        "caption": "Personalized interview practice with voice, project context, and session memory."
      },
      {
        "src": "assets/projects/interviewloop-about.png",
        "title": "About InterviewLoop",
        "caption": "The platform’s purpose and the skills candidates can practise."
      },
      {
        "src": "assets/projects/interviewloop-guide.png",
        "title": "How to use InterviewLoop",
        "caption": "The steps for choosing a role, adding experience, answering questions, and reviewing feedback."
      },
      {
        "src": "assets/projects/interviewloop-setup.png",
        "title": "Interview setup",
        "caption": "Configure a practice session using a CV, GitHub profile, and job description."
      }
    ],
    "cover": {
      "src": "assets/interviewloop-cover.jpg",
      "title": "InterviewLoop · Project cover",
      "caption": "Personalized AI interview practice with project context and voice support."
    }
  },
  {
    "id": "sharebite",
    "title": "ShareBite LK",
    "category": "Hackathon Project",
    "accent": "232, 121, 249",
    "summary": "A surplus-food sharing platform connecting Sri Lankan cafés, bakeries, caterers, and restaurants with nearby individuals and community groups. Businesses share available food, while users discover and reserve listings before the collection deadline.",
    "features": [
      "Food listings with location, category, portion, and pickup information.",
      "Authenticated donor and recipient workflows.",
      "Reservation handling with duplicate-claim prevention.",
      "Search and filters to help users find relevant available food."
    ],
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    "source": "https://github.com/Vishwa633/sharebitelk",
    "demo": "https://sharebitelk-sjkv.vercel.app/",
    "demoLabel": "Live demo",
    "focus": "Reducing surplus-food waste",
    "overview": [
      "ShareBite LK is a hackathon project connecting Sri Lankan food businesses and households with people and community groups who can collect surplus food.",
      "The application brings food listings, district and category filters, reservations, and collection deadlines into a single workflow. A React frontend uses a Node.js and Express backend with MongoDB and JWT authentication."
    ],
    "steps": [
      "A donor shares food details, available portions, and a pickup deadline.",
      "A recipient discovers relevant listings by location and category.",
      "The recipient reserves a portion and coordinates collection directly."
    ],
    "gallery": [
      {
        "src": "assets/projects/sharebite-home.png",
        "title": "Homepage",
        "caption": "The main landing page introduces surplus-food sharing and nearby collection."
      },
      {
        "src": "assets/projects/sharebite-community.png",
        "title": "Community connections",
        "caption": "Food businesses, local recipients, and direct collection in one community."
      },
      {
        "src": "assets/projects/sharebite-about.png",
        "title": "About ShareBite",
        "caption": "The platform’s purpose: reducing food waste and improving local access."
      },
      {
        "src": "assets/projects/sharebite-safety.png",
        "title": "Sharing approach & food safety",
        "caption": "How timely local sharing works, with food-safety guidance."
      },
      {
        "src": "assets/projects/sharebite-login.png",
        "title": "Login",
        "caption": "Account access for sharing food and reserving listings."
      },
      {
        "src": "assets/projects/sharebite-register.png",
        "title": "Registration",
        "caption": "Create an account and choose a district to join the community."
      },
      {
        "src": "assets/projects/sharebite-assistant.png",
        "title": "ShareBite Assistant",
        "caption": "The AI assistant interface for food sharing and reservation questions."
      }
    ],
    "cover": {
      "src": "assets/sharebite-cover.jpg",
      "title": "ShareBite LK · Project cover",
      "caption": "Surplus-food sharing for Sri Lankan communities."
    }
  },
  {
    "id": "churn",
    "title": "Telecom Customer Churn Prediction",
    "category": "AI & Machine Learning",
    "accent": "96, 165, 250",
    "summary": "A team project predicting telecom churn to support customer-retention decisions. My contribution focused on model implementation and fair comparison using nested cross-validation.",
    "features": [
      "Logistic Regression, Random Forest & Gradient Boosting",
      "5 outer / 4 inner stratified validation folds",
      "Mean outer-CV F1: 0.631 | Recall: 0.799 | ROC-AUC: 0.846"
    ],
    "tech": [
      "Python",
      "scikit-learn",
      "Pandas",
      "NumPy"
    ],
    "source": "https://github.com/Vishwa633/Telecom-Customer-Churn-Prediction-System",
    "demo": "https://churnguard-ai-theta.vercel.app/",
    "demoLabel": "Live demo",
    "focus": "Model implementation & fair comparison",
    "overview": [
      "This telecom churn prediction project explores how customer information can support retention decisions. My focus was implementing and comparing models with an evaluation process that separates model selection from performance estimation.",
      "A majority-class baseline, Logistic Regression, Random Forest, and Gradient Boosting were compared using reusable scikit-learn pipelines. Nested cross-validation used five outer stratified folds and four inner folds for tuning."
    ],
    "contribution": "Implemented model pipelines and a reusable nested cross-validation routine. Compared the candidates and handed the results to the final tuning stage. Logistic Regression achieved mean outer-CV churn F1 of 0.631, recall of 0.799, and ROC-AUC of 0.846.",
    "steps": [
      "Prepare customer features through reusable preprocessing pipelines.",
      "Tune candidate models inside inner folds and evaluate them on outer folds.",
      "Compare churn-focused metrics before selecting a model for final tuning."
    ],
    "gallery": [
      {
        "src": "assets/projects/churn-risk-assessment.png",
        "title": "Customer churn risk assessment",
        "caption": "Customer-profile input and the assessment summary in ChurnGuard AI."
      },
      {
        "src": "assets/projects/churn-model-performance.png",
        "title": "Model performance",
        "caption": "Classification metrics and nested cross-validation comparison."
      }
    ],
    "cover": {
      "src": "assets/churn-cover.jpg",
      "title": "ChurnGuard AI · Project cover",
      "caption": "Telecom customer churn prediction and retention intelligence."
    }
  },
  {
    "id": "solar",
    "title": "Smart Solar Installation & Grid Compliance",
    "category": "Full-Stack Web & Mobile",
    "accent": "251, 146, 60",
    "summary": "A team platform for rooftop-solar surveys, field inspections, engineering review, and equipment planning. I contributed responsive staff workspaces, Flutter interface updates, and inspection workflow fixes.",
    "features": [
      "Responsive web workspaces for engineering and inventory responsibilities.",
      "Technician check-in and inspection photo-upload workflows.",
      "Flutter mobile interfaces and an Android release workflow.",
      "A public website explaining services, project stages, and solar planning."
    ],
    "tech": [
      "React",
      "TypeScript",
      "Flutter",
      "ASP.NET Core",
      "PostgreSQL",
      "FastAPI",
      "LangGraph"
    ],
    "source": "https://github.com/Vishwa633/smart-solar-installation-grid-compliance-platform",
    "demo": "https://smart-solar-installation-grid-compl-ten.vercel.app/",
    "demoLabel": "Live demo",
    "focus": "Web/mobile interfaces & workflow fixes",
    "overview": [
      "Smart Solar Installation & Grid Compliance is a team platform for organising rooftop-solar surveys, field inspections, engineering review, and equipment planning. It brings homeowners and staff into a connected project workflow.",
      "The web and mobile interfaces support different responsibilities in the solar planning process. Inspection evidence, engineering decisions, and equipment requirements can be kept alongside the project rather than spread across separate updates."
    ],
    "contribution": "Improved responsive React staff workspaces and navigation, including engineer and inventory views. Fixed technician check-in and inspection photo-upload handling to preserve recorded inspection values. Contributed Flutter mobile interface updates and an Android release workflow.",
    "steps": [
      "Start with a rooftop assessment and project requirements.",
      "Record inspections and supporting evidence for engineering review.",
      "Coordinate equipment planning and follow the project through its next stages."
    ],
    "gallery": [
      {
        "src": "assets/projects/solar-home.png",
        "title": "Homepage · Hero",
        "caption": "The opening section introduces the connected solar planning workspace."
      },
      {
        "src": "assets/projects/solar-services.png",
        "title": "Homepage · Services",
        "caption": "Solar panel solutions, planning review, and home solar services."
      },
      {
        "src": "assets/projects/solar-benefits.png",
        "title": "Homepage · Benefits",
        "caption": "The benefits section explains planning, review, support, and project records."
      },
      {
        "src": "assets/projects/solar-process.png",
        "title": "Homepage · Process",
        "caption": "The four-step consultation, installation, execution, and handover journey."
      },
      {
        "src": "assets/projects/solar-about.png",
        "title": "Homepage · About",
        "caption": "An introduction to the platform and its sustainable-energy focus."
      },
      {
        "src": "assets/projects/solar-faq.png",
        "title": "Homepage · FAQs",
        "caption": "Expandable answers to common solar planning questions."
      },
      {
        "src": "assets/projects/solar-footer.png",
        "title": "Homepage · Newsletter & footer",
        "caption": "Newsletter signup and the site’s contact and navigation footer."
      },
      {
        "src": "assets/projects/../smart-solar-cover.jpg",
        "title": "Design preview",
        "caption": "The Smart Solar project artwork supplied for the portfolio cover."
      }
    ],
    "cover": {
      "src": "assets/smart-solar-cover.jpg",
      "title": "Smart Solar · Project cover",
      "caption": "Solar planning and grid compliance platform."
    }
  },
  {
    "id": "dental",
    "title": "Web-Based Dental Management System",
    "category": "Web Application",
    "accent": "255, 77, 109",
    "summary": "A comprehensive, secure clinic management ecosystem tailored for modern dental practices. Features distinct, secure dashboards for dentists, receptionists, and patients to streamline the entire clinical workflow seamlessly.",
    "features": [
      "Patient registration and profile management.",
      "Appointment scheduling and staff workflows.",
      "Inventory and supplier management.",
      "X-ray and lab report uploads with role-based access."
    ],
    "tech": [
      "Java",
      "SQL Server",
      "JavaScript",
      "CSS3"
    ],
    "source": "https://github.com/Vishwa633/dental-management-system",
    "demo": "https://dental-management-system-7871.onrender.com/",
    "demoLabel": "Live demo",
    "focus": "Clinic operations & role-based workflows",
    "overview": [
      "SmileCare is a dental clinic management application built with Java, Spring Boot, HTML/CSS, and SQL Server. It organises patient information, appointments, inventory, and diagnostic reports around the people who manage a clinic.",
      "The project includes distinct roles for administrators, receptionists, dentists, suppliers, and X-ray lab assistants. Role-based workflows help each user access the tasks and information relevant to their responsibilities."
    ],
    "steps": [
      "Register a patient and organise an appointment.",
      "Give staff access to the appropriate clinical or administrative workspace.",
      "Maintain patient records, reports, and inventory through the relevant modules."
    ],
    "gallery": [
      {
        "src": "assets/projects/dental-overview.png",
        "title": "SmileCare · Homepage",
        "caption": "The public landing page for the dental management application."
      }
    ],
    "cover": {
      "src": "assets/smilecare-cover.jpg",
      "title": "SmileCare · Project cover",
      "caption": "Dental clinic management platform."
    }
  },
  {
    "id": "agrolink",
    "title": "Agro-Community & Management Platform",
    "category": "AI & Machine Learning",
    "accent": "6, 214, 160",
    "summary": "An intelligent, data-driven agricultural platform designed to empower farmers and community management. Integrated with smart models to handle crop optimization and streamline real-time agricultural communication.",
    "features": [
      "Blog and post management with community Q&A.",
      "Crop, disease, and pest information.",
      "Authentication and image uploads.",
      "Chatbot support, events, and marketplace features."
    ],
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary"
    ],
    "source": "https://github.com/Vishwa633/Agrolink",
    "demo": null,
    "demoLabel": "Live demo",
    "focus": "Agricultural community & information",
    "overview": [
      "AgroLink is a MERN application for agricultural knowledge sharing and community management. Farmers and other users can access posts, questions and answers, crop information, and disease and pest information.",
      "A React frontend connects to a Node.js and Express API backed by MongoDB. The repository also includes image-upload support, Cloudinary integration, chatbot support, events, and marketplace features."
    ],
    "steps": [
      "Sign in and browse agricultural discussions or information.",
      "Share posts, ask questions, or look up crop and disease information.",
      "Use the supporting community, event, and marketplace features."
    ],
    "gallery": [
      {
        "src": "assets/projects/agrolink-home.png",
        "title": "Homepage",
        "caption": "The AgroLink homepage and agricultural community introduction."
      },
      {
        "src": "assets/projects/agrolink-posts-light.png",
        "title": "Articles · Light theme",
        "caption": "Agricultural articles and the community sidebar in light mode."
      },
      {
        "src": "assets/projects/agrolink-posts-dark.png",
        "title": "Articles · Dark theme",
        "caption": "Agricultural articles and the community sidebar in dark mode."
      },
      {
        "src": "assets/projects/agrolink-navigation.png",
        "title": "Navigation",
        "caption": "The slide-out navigation and community sections."
      },
      {
        "src": "assets/projects/agrolink-register.png",
        "title": "Registration",
        "caption": "The account registration interface."
      },
      {
        "src": "assets/projects/agrolink-login.png",
        "title": "Login",
        "caption": "The community sign-in interface."
      },
      {
        "src": "assets/projects/agrolink-about.png",
        "title": "About AgroLink",
        "caption": "The platform introduction and mission."
      },
      {
        "src": "assets/projects/agrolink-contact.png",
        "title": "Contact",
        "caption": "The contact form and agricultural community sidebar."
      }
    ],
    "cover": {
      "src": "assets/agrolink-cover.jpg",
      "title": "AgroLink · Project cover",
      "caption": "Agricultural knowledge platform with community articles and light and dark themes."
    }
  },
  {
    "id": "loan",
    "title": "Loan Eligibility Prediction",
    "category": "Data Science",
    "accent": "255, 209, 102",
    "summary": "A machine learning model designed to predict loan approval outcomes by analyzing complex user financial data with high precision.",
    "features": [
      "Reusable data preprocessing and feature preparation.",
      "Comparison of six classification algorithms.",
      "Hyperparameter tuning and model evaluation.",
      "Exploratory analysis using Python’s data-science libraries."
    ],
    "tech": [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Matplotlib",
      "Jupyter"
    ],
    "source": "https://github.com/Vishwa633/AIML-Loan_Prediction-",
    "demo": null,
    "demoLabel": "Live demo",
    "focus": "Machine learning experimentation",
    "overview": [
      "The Loan Prediction System is a Python notebook project that compares classifiers for predicting a loan-approval label from financial and demographic features.",
      "The workflow covers missing values, categorical encoding, feature scaling, model training, tuning, and evaluation. It compares Logistic Regression, Decision Tree, Random Forest, MLP, KNN, and SVM using classification metrics."
    ],
    "steps": [
      "Prepare the dataset with missing-value handling, encoding, and scaling.",
      "Train and tune multiple classification algorithms.",
      "Compare accuracy, precision, recall, F1, and confusion matrices."
    ],
    "gallery": [],
    "cover": {
      "src": "assets/loan-cover.jpg",
      "title": "Loan Prediction · Project cover",
      "caption": "Concept artwork for the loan prediction machine learning project."
    }
  },
  {
    "id": "bookstore",
    "title": "Online Bookstore Management",
    "category": "Web Application",
    "accent": "0, 180, 216",
    "summary": "A robust web-based bookstore application leveraging Java Spring Boot and OOP principles for efficient book, user, and transaction management.",
    "features": [
      "Book CRUD operations and catalogue search.",
      "User, author, and administrative workflows.",
      "Borrowing, returns, reviews, and ratings.",
      "Custom linked lists, sorting, and file-based persistence."
    ],
    "tech": [
      "Java",
      "Spring Boot",
      "HTML",
      "CSS",
      "File Storage",
      "Linked Lists"
    ],
    "source": "https://github.com/Vishwa633/_Online_Bookstore_Management_System_",
    "demo": "https://online-bookstore-management-system-2.onrender.com/",
    "demoLabel": "Live demo",
    "focus": "Object-oriented application design",
    "overview": [
      "The Online Bookstore Management System is a Java web application covering books, users, authors, borrowing and returns, and reviews. It demonstrates object-oriented design and custom data structures through practical application features.",
      "The repository uses text-file persistence rather than a database. Custom linked lists support book and user data, while sorting and search help organise and retrieve the catalogue."
    ],
    "steps": [
      "Register or sign in to browse the catalogue.",
      "Manage book information, users, authors, and reviews through the relevant workspace.",
      "Record borrowing and returns, with application data persisted in text files."
    ],
    "gallery": [
      {
        "src": "assets/projects/bookstore-home.png",
        "title": "Homepage",
        "caption": "The bookstore landing page and featured reading collection."
      },
      {
        "src": "assets/projects/bookstore-services.png",
        "title": "Services & footer",
        "caption": "Service highlights, contact information, and site navigation."
      },
      {
        "src": "assets/projects/bookstore-catalogue.png",
        "title": "Book catalogue",
        "caption": "Browse books with catalogue search and title or price sorting."
      },
      {
        "src": "assets/projects/bookstore-collection.png",
        "title": "Collection & cart actions",
        "caption": "Book listings with author details, prices, and cart actions."
      },
      {
        "src": "assets/projects/bookstore-reviews.png",
        "title": "Reader reviews",
        "caption": "Book ratings and feedback from readers."
      }
    ],
    "cover": {
      "src": "assets/bookstore-cover.jpg",
      "title": "Online Bookstore · Project cover",
      "caption": "Book browsing, management, and reader feedback."
    }
  },
  {
    "id": "eduhub",
    "title": "EduHub Mobile LMS",
    "category": "Mobile Application",
    "accent": "157, 78, 221",
    "summary": "An interactive Learning Management System (LMS) app featuring real-time lesson tracking, dynamic quizzes, and a communication hub.",
    "features": [
      "Tutor discovery and session booking.",
      "Student session management and history.",
      "Tutor session, booking, and availability workflows.",
      "JWT authentication and administrative support tools."
    ],
    "tech": [
      "React Native",
      "MongoDB",
      "Node.js"
    ],
    "source": "https://github.com/Vishwa633/EduHub",
    "demo": "https://github.com/Vishwa633/EduHub/releases/latest",
    "demoLabel": "Download APK",
    "focus": "Connecting students & tutors",
    "overview": [
      "EduHub is a full-stack mobile learning platform connecting students and tutors. Students can discover tutors, book learning sessions, and manage their session history, while tutors manage sessions and availability.",
      "The app uses React Native with Expo and Expo Router, backed by a Node.js and Express API with MongoDB. The wider platform includes authentication, administrative support workflows, and media uploads."
    ],
    "steps": [
      "A student finds a tutor and reviews available learning sessions.",
      "The student books a session and keeps track of their learning activity.",
      "Tutors manage sessions and bookings while administrators handle platform support."
    ],
    "gallery": []
  }
];
