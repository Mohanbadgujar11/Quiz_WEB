// --- Subjects ---
const subjects = [
	"Data Science", "NLP", "Machine Learning", "AI", "Operating Systems", "DBMS", "Networks", "Web Development", "Cyber Security", "Cloud Computing"
];

// --- Questions (only Data Science fully expanded for demo) ---
const questions = {
	easy: {
		"Data Science": [
			{ question: "What is the full form of CSV?", options: ["Comma Separated Values", "Columnar Simple Values", "Common Separated Values", "Comma Simple Values"], answer: 0 },
			{ question: "Which library is commonly used for data analysis in Python?", options: ["NumPy", "Pandas", "Matplotlib", "Seaborn"], answer: 1 },
			{ question: "Which of the following is a data type in Python?", options: ["int", "float", "str", "All of the above"], answer: 3 },
			{ question: "Which function is used to display the first 5 rows of a DataFrame in pandas?", options: ["head()", "top()", "first()", "show()"], answer: 0 },
			{ question: "Which of the following is NOT a data visualization library?", options: ["Matplotlib", "Seaborn", "Pandas", "Plotly"], answer: 2 },
			{ question: "Which file format is commonly used for storing tabular data?", options: [".csv", ".exe", ".mp3", ".jpg"], answer: 0 },
			{ question: "Which method is used to remove missing values in pandas?", options: ["dropna()", "remove()", "delete()", "omit()"], answer: 0 },
			{ question: "Which of the following is a supervised learning algorithm?", options: ["Linear Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			{ question: "Which of the following is a Python package for numerical computation?", options: ["NumPy", "Django", "Flask", "Requests"], answer: 0 },
			{ question: "Which of the following is used for data cleaning?", options: ["dropna()", "fillna()", "replace()", "All of the above"], answer: 3 },
			{ question: "Which of the following is a categorical variable?", options: ["Gender", "Height", "Weight", "Age"], answer: 0 },
			{ question: "Which function is used to read a CSV file in pandas?", options: ["read_csv()", "open_csv()", "load_csv()", "import_csv()"], answer: 0 },
			{ question: "Which of the following is a measure of central tendency?", options: ["Mean", "Median", "Mode", "All of the above"], answer: 3 },
			{ question: "Which of the following is a Python IDE?", options: ["PyCharm", "Eclipse", "NetBeans", "Android Studio"], answer: 0 },
			{ question: "Which of the following is a type of plot?", options: ["Bar", "Line", "Scatter", "All of the above"], answer: 3 },
			{ question: "Which of the following is NOT a Python data structure?", options: ["List", "Tuple", "Array", "Stack"], answer: 3 },
			{ question: "Which of the following is used to group data in pandas?", options: ["groupby()", "aggregate()", "combine()", "merge()"], answer: 0 },
			{ question: "Which of the following is a missing value indicator in pandas?", options: ["NaN", "None", "Null", "All of the above"], answer: 3 },
			{ question: "Which of the following is a Python plotting library?", options: ["Matplotlib", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used to merge DataFrames in pandas?", options: ["merge()", "join()", "concat()", "All of the above"], answer: 3 }
		],
		   // Other subjects
		   "NLP": [
			   { question: "What does NLP stand for?", options: ["Natural Language Processing", "Neural Language Programming", "Network Layer Protocol", "None"], answer: 0 },
			   { question: "Which library is popular for NLP in Python?", options: ["NLTK", "NumPy", "Matplotlib", "TensorFlow"], answer: 0 },
			   { question: "What is tokenization?", options: ["Splitting text into words", "Joining words", "Encrypting text", "None"], answer: 0 },
			   { question: "What is stemming?", options: ["Reducing words to root form", "Adding suffix", "Counting words", "None"], answer: 0 },
			   { question: "Which is a text vectorization technique?", options: ["Bag of Words", "Bag of Numbers", "Bag of Colors", "Bag of Shapes"], answer: 0 },
			   { question: "What is lemmatization?", options: ["Reducing words to dictionary form", "Counting words", "Removing stopwords", "None"], answer: 0 },
			   { question: "What is a stopword?", options: ["Common word to ignore", "Important word", "Programming keyword", "None"], answer: 0 },
			   { question: "Which is a part-of-speech tag?", options: ["Noun", "Verb", "Adjective", "All of the above"], answer: 3 },
			   { question: "What is NER?", options: ["Named Entity Recognition", "Network Entity Routing", "Natural Encoding Rule", "None"], answer: 0 },
			   { question: "Which is a language model?", options: ["GPT", "CNN", "SVM", "KNN"], answer: 0 },
			   { question: "What is word embedding?", options: ["Vector representation of words", "Image compression", "Sorting words", "None"], answer: 0 },
			   { question: "Which is a sequence labeling task?", options: ["POS tagging", "Image labeling", "Sorting", "None"], answer: 0 },
			   { question: "What is sentiment analysis?", options: ["Detecting emotion in text", "Counting words", "Sorting text", "None"], answer: 0 },
			   { question: "Which is a transformer model?", options: ["BERT", "CNN", "RNN", "SVM"], answer: 0 },
			   { question: "What is BLEU score used for?", options: ["Evaluating translation", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a corpus?", options: ["Large collection of text", "A type of model", "A programming language", "None"], answer: 0 },
			   { question: "Which is a dialogue system?", options: ["Chatbot", "Compiler", "Database", "None"], answer: 0 },
			   { question: "What is language generation?", options: ["Creating text", "Sorting text", "Counting text", "None"], answer: 0 },
			   { question: "What is machine translation?", options: ["Translating text between languages", "Sorting text", "Counting text", "None"], answer: 0 },
			   { question: "What is a unigram?", options: ["Single word", "Two words", "Three words", "None"], answer: 0 }
		   ],
		   "Machine Learning": [
			   { question: "Which is a type of machine learning?", options: ["Supervised", "Unsupervised", "Reinforcement", "All of the above"], answer: 3 },
			   { question: "Which algorithm is used for classification?", options: ["Logistic Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			   { question: "What is overfitting?", options: ["Model fits noise", "Model fits data", "Model underperforms", "None"], answer: 0 },
			   { question: "What is underfitting?", options: ["Model too simple", "Model too complex", "Model fits noise", "None"], answer: 0 },
			   { question: "Which is a regression algorithm?", options: ["Linear Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			   { question: "What is a feature?", options: ["Input variable", "Output variable", "Noise", "None"], answer: 0 },
			   { question: "What is a label?", options: ["Output variable", "Input variable", "Noise", "None"], answer: 0 },
			   { question: "Which is a clustering algorithm?", options: ["K-Means", "Linear Regression", "Logistic Regression", "Decision Tree"], answer: 0 },
			   { question: "What is cross-validation?", options: ["Model validation technique", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a confusion matrix?", options: ["Table for evaluating classification", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "Which is a performance metric for classification?", options: ["Accuracy", "MSE", "RMSE", "MAE"], answer: 0 },
			   { question: "Which is a performance metric for regression?", options: ["MSE", "Accuracy", "Precision", "Recall"], answer: 0 },
			   { question: "What is a decision tree?", options: ["Tree-like model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a random forest?", options: ["Ensemble of trees", "Single tree", "Sorting", "None"], answer: 0 },
			   { question: "What is a neural network?", options: ["Model inspired by brain", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hyperparameter?", options: ["Parameter set before training", "Parameter learned", "Noise", "None"], answer: 0 },
			   { question: "What is feature scaling?", options: ["Normalizing input data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is PCA used for?", options: ["Dimensionality reduction", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is SVM?", options: ["Support Vector Machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is k-NN?", options: ["k-Nearest Neighbors", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "AI": [
			   { question: "What is the goal of AI?", options: ["Mimic human intelligence", "Replace computers", "Build websites", "None"], answer: 0 },
			   { question: "Which is an application of AI?", options: ["Speech Recognition", "Word Processing", "Spreadsheet", "None"], answer: 0 },
			   { question: "What is Turing Test?", options: ["Test for machine intelligence", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an expert system?", options: ["AI system with expert knowledge", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a chatbot?", options: ["Conversational AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a neural network?", options: ["Model inspired by brain", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is machine learning?", options: ["AI that learns from data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is deep learning?", options: ["AI using neural networks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is computer vision?", options: ["AI for image analysis", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is natural language processing?", options: ["AI for text analysis", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is reinforcement learning?", options: ["Learning by reward", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a knowledge base?", options: ["Database of facts for AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is fuzzy logic?", options: ["Logic with degrees of truth", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a heuristic?", options: ["Rule of thumb for problem solving", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a search algorithm?", options: ["Algorithm to find solutions", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is A* algorithm?", options: ["Search algorithm in AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is AlphaGo?", options: ["AI for playing Go", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a robot?", options: ["AI-powered machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is planning in AI?", options: ["Deciding sequence of actions", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is perception in AI?", options: ["Ability to interpret data", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Operating Systems": [
			   { question: "Which is an OS?", options: ["Windows", "Python", "HTML", "Photoshop"], answer: 0 },
			   { question: "What is a kernel?", options: ["Core of OS", "Peripheral", "Application", "None"], answer: 0 },
			   { question: "What is a process?", options: ["Running program", "File", "Folder", "None"], answer: 0 },
			   { question: "What is a thread?", options: ["Lightweight process", "File", "Folder", "None"], answer: 0 },
			   { question: "What is multitasking?", options: ["Running multiple tasks", "Single task", "No task", "None"], answer: 0 },
			   { question: "What is deadlock?", options: ["Processes waiting forever", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is paging?", options: ["Memory management", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is virtual memory?", options: ["Using disk as RAM", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a file system?", options: ["Organizes files", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a device driver?", options: ["Controls hardware", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is scheduling?", options: ["Allocating CPU time", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a semaphore?", options: ["Synchronization tool", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is context switching?", options: ["Switching CPU tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is booting?", options: ["Starting OS", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a shell?", options: ["Command interpreter", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is fragmentation?", options: ["Wasted memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is swapping?", options: ["Moving processes in/out of memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a system call?", options: ["Request to OS", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a real-time OS?", options: ["OS for real-time apps", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an interrupt?", options: ["Signal to CPU", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "DBMS": [
			   { question: "What does DBMS stand for?", options: ["Database Management System", "Data Base Main System", "Data Management Service", "None"], answer: 0 },
			   { question: "What is SQL?", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "None"], answer: 0 },
			   { question: "What is a primary key?", options: ["Unique identifier", "Foreign key", "Index", "None"], answer: 0 },
			   { question: "What is a foreign key?", options: ["Links tables", "Primary key", "Index", "None"], answer: 0 },
			   { question: "What is normalization?", options: ["Organizing data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a join?", options: ["Combining tables", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a transaction?", options: ["Unit of work", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ACID?", options: ["Transaction properties", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a view?", options: ["Virtual table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an index?", options: ["Speeds up search", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a schema?", options: ["Database structure", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a trigger?", options: ["Action on event", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a stored procedure?", options: ["Predefined SQL code", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cursor?", options: ["Pointer to result set", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a deadlock?", options: ["Blocked transaction", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a database?", options: ["Collection of data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a table?", options: ["Set of rows/columns", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a record?", options: ["Row in table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a field?", options: ["Column in table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a constraint?", options: ["Rule for data", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Networks": [
			   { question: "What device forwards packets between networks?", options: ["Router", "Switch", "Hub", "Repeater"], answer: 0 },
			   { question: "What does LAN stand for?", options: ["Local Area Network", "Large Area Network", "Long Area Network", "Low Area Network"], answer: 0 },
			   { question: "What is a protocol?", options: ["Set of rules", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is TCP/IP?", options: ["Internet protocol suite", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an IP address?", options: ["Unique network address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is DNS?", options: ["Domain Name System", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTP?", options: ["Web protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a switch?", options: ["Network device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hub?", options: ["Network device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a repeater?", options: ["Extends network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a firewall?", options: ["Security device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a VPN?", options: ["Virtual Private Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is bandwidth?", options: ["Data transfer rate", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is latency?", options: ["Delay in network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is packet switching?", options: ["Data transmission method", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is MAC address?", options: ["Hardware address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ARP?", options: ["Address Resolution Protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is SMTP?", options: ["Email protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is POP3?", options: ["Email protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is FTP?", options: ["File Transfer Protocol", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Web Development": [
			   { question: "Which language is used for web development?", options: ["HTML", "C++", "Java", "Python"], answer: 0 },
			   { question: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], answer: 0 },
			   { question: "What is JavaScript?", options: ["Programming language", "Database", "OS", "None"], answer: 0 },
			   { question: "What is a framework?", options: ["Reusable code library", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a library?", options: ["Reusable code", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a frontend?", options: ["User interface", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a backend?", options: ["Server side", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an API?", options: ["Application Programming Interface", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a database?", options: ["Stores data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTP?", options: ["Web protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTPS?", options: ["Secure HTTP", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a domain?", options: ["Website address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is hosting?", options: ["Storing website on server", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a URL?", options: ["Uniform Resource Locator", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a tag in HTML?", options: ["Element marker", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a div?", options: ["HTML container", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a span?", options: ["Inline container", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a form?", options: ["User input area", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a button?", options: ["Clickable element", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a responsive design?", options: ["Adapts to screen size", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cyber Security": [
			   { question: "What is phishing?", options: ["A cyber attack", "A type of fish", "A programming language", "A database"], answer: 0 },
			   { question: "What is malware?", options: ["Malicious software", "A hardware", "A protocol", "A network"], answer: 0 },
			   { question: "What is a firewall?", options: ["Security device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a virus?", options: ["Malicious program", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a worm?", options: ["Self-replicating malware", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ransomware?", options: ["Malware for ransom", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is spyware?", options: ["Malware for spying", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a trojan?", options: ["Malware disguised as legit", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is social engineering?", options: ["Manipulating people", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is encryption?", options: ["Securing data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is decryption?", options: ["Decoding data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is authentication?", options: ["Verifying identity", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is authorization?", options: ["Granting access", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a DDoS attack?", options: ["Distributed Denial of Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a brute force attack?", options: ["Guessing passwords", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a vulnerability?", options: ["Weakness in system", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is penetration testing?", options: ["Testing security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security policy?", options: ["Rules for security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security audit?", options: ["Reviewing security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a patch?", options: ["Security update", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cloud Computing": [
			   { question: "Which is a cloud platform?", options: ["AWS", "Oracle", "Linux", "Windows"], answer: 0 },
			   { question: "What is SaaS?", options: ["Software as a Service", "System as a Service", "Storage as a Service", "Server as a Service"], answer: 0 },
			   { question: "What is IaaS?", options: ["Infrastructure as a Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is PaaS?", options: ["Platform as a Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is virtualization?", options: ["Creating virtual resources", "Creating physical resources", "Deleting resources", "None"], answer: 0 },
			   { question: "What is a public cloud?", options: ["Cloud for public use", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a private cloud?", options: ["Cloud for one org", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hybrid cloud?", options: ["Mix of public/private", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is cloud storage?", options: ["Storing data online", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud provider?", options: ["Company offering cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is elasticity?", options: ["Scaling resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is scalability?", options: ["Ability to grow", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a VM?", options: ["Virtual Machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a container?", options: ["Lightweight VM", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is serverless?", options: ["No server management", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud region?", options: ["Geographic area", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud API?", options: ["API for cloud services", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud bill?", options: ["Invoice for cloud use", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a multi-cloud?", options: ["Using multiple clouds", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud migration?", options: ["Moving to cloud", "Sorting", "Counting", "None"], answer: 0 }
		   ]
	},
	medium: {
		"Data Science": [
			{ question: "Which is a data visualization library in Python?", options: ["Matplotlib", "Pandas", "NumPy", "TensorFlow"], answer: 0 },
			{ question: "Which is a data cleaning technique?", options: ["Imputation", "Sorting", "Compiling", "Rendering"], answer: 0 },
			{ question: "Which of the following is a type of data?", options: ["Numerical", "Categorical", "Ordinal", "All of the above"], answer: 3 },
			{ question: "Which function is used to get summary statistics in pandas?", options: ["describe()", "summary()", "info()", "stats()"], answer: 0 },
			{ question: "Which of the following is a dimensionality reduction technique?", options: ["PCA", "SVM", "CNN", "RNN"], answer: 0 },
			{ question: "Which of the following is a clustering algorithm?", options: ["K-Means", "Linear Regression", "Logistic Regression", "Decision Tree"], answer: 0 },
			{ question: "Which of the following is a Python package for machine learning?", options: ["scikit-learn", "Flask", "Django", "Requests"], answer: 0 },
			{ question: "Which of the following is used for feature selection?", options: ["SelectKBest", "SelectBestK", "BestSelectK", "KSelectBest"], answer: 0 },
			{ question: "Which of the following is a regression algorithm?", options: ["Linear Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			{ question: "Which of the following is a classification algorithm?", options: ["Logistic Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			{ question: "Which of the following is used for model evaluation?", options: ["Cross-validation", "Cross-check", "Cross-test", "Cross-verify"], answer: 0 },
			{ question: "Which of the following is a performance metric for regression?", options: ["MSE", "Accuracy", "Precision", "Recall"], answer: 0 },
			{ question: "Which of the following is a performance metric for classification?", options: ["Accuracy", "MSE", "RMSE", "MAE"], answer: 0 },
			{ question: "Which of the following is used for data scaling?", options: ["StandardScaler", "ScalerStandard", "StandardScale", "ScaleStandard"], answer: 0 },
			{ question: "Which of the following is a Python package for deep learning?", options: ["TensorFlow", "Flask", "Django", "Requests"], answer: 0 },
			{ question: "Which of the following is used for text data processing?", options: ["NLTK", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is a Python package for plotting?", options: ["Seaborn", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for time series analysis?", options: ["ARIMA", "SVM", "CNN", "RNN"], answer: 0 },
			{ question: "Which of the following is a Python package for statistical analysis?", options: ["statsmodels", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for data transformation?", options: ["log()", "exp()", "sqrt()", "All of the above"], answer: 3 }
		],
		   // Other subjects
		   "NLP": [
			   { question: "Which library is popular for NLP in Python?", options: ["NLTK", "NumPy", "Matplotlib", "TensorFlow"], answer: 0 },
			   { question: "What is tokenization?", options: ["Splitting text into words", "Joining words", "Encrypting text", "None"], answer: 0 },
			   { question: "What is stemming?", options: ["Reducing words to root form", "Adding suffix", "Counting words", "None"], answer: 0 },
			   { question: "What is lemmatization?", options: ["Reducing words to dictionary form", "Counting words", "Removing stopwords", "None"], answer: 0 },
			   { question: "What is a stopword?", options: ["Common word to ignore", "Important word", "Programming keyword", "None"], answer: 0 },
			   { question: "Which is a part-of-speech tag?", options: ["Noun", "Verb", "Adjective", "All of the above"], answer: 3 },
			   { question: "What is NER?", options: ["Named Entity Recognition", "Network Entity Routing", "Natural Encoding Rule", "None"], answer: 0 },
			   { question: "Which is a language model?", options: ["GPT", "CNN", "SVM", "KNN"], answer: 0 },
			   { question: "What is word embedding?", options: ["Vector representation of words", "Image compression", "Sorting words", "None"], answer: 0 },
			   { question: "Which is a sequence labeling task?", options: ["POS tagging", "Image labeling", "Sorting", "None"], answer: 0 },
			   { question: "What is sentiment analysis?", options: ["Detecting emotion in text", "Counting words", "Sorting text", "None"], answer: 0 },
			   { question: "Which is a transformer model?", options: ["BERT", "CNN", "RNN", "SVM"], answer: 0 },
			   { question: "What is BLEU score used for?", options: ["Evaluating translation", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a corpus?", options: ["Large collection of text", "A type of model", "A programming language", "None"], answer: 0 },
			   { question: "Which is a dialogue system?", options: ["Chatbot", "Compiler", "Database", "None"], answer: 0 },
			   { question: "What is language generation?", options: ["Creating text", "Sorting text", "Counting text", "None"], answer: 0 },
			   { question: "What is machine translation?", options: ["Translating text between languages", "Sorting text", "Counting text", "None"], answer: 0 },
			   { question: "What is a unigram?", options: ["Single word", "Two words", "Three words", "None"], answer: 0 },
			   { question: "What is bigram?", options: ["Two words", "Single word", "Three words", "None"], answer: 0 },
			   { question: "What is perplexity?", options: ["Measure of language model", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Machine Learning": [
			   { question: "Which algorithm is used for classification?", options: ["Logistic Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			   { question: "What is overfitting?", options: ["Model fits noise", "Model fits data", "Model underperforms", "None"], answer: 0 },
			   { question: "What is underfitting?", options: ["Model too simple", "Model too complex", "Model fits noise", "None"], answer: 0 },
			   { question: "Which is a regression algorithm?", options: ["Linear Regression", "K-Means", "PCA", "t-SNE"], answer: 0 },
			   { question: "What is a feature?", options: ["Input variable", "Output variable", "Noise", "None"], answer: 0 },
			   { question: "What is a label?", options: ["Output variable", "Input variable", "Noise", "None"], answer: 0 },
			   { question: "Which is a clustering algorithm?", options: ["K-Means", "Linear Regression", "Logistic Regression", "Decision Tree"], answer: 0 },
			   { question: "What is cross-validation?", options: ["Model validation technique", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a confusion matrix?", options: ["Table for evaluating classification", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "Which is a performance metric for classification?", options: ["Accuracy", "MSE", "RMSE", "MAE"], answer: 0 },
			   { question: "Which is a performance metric for regression?", options: ["MSE", "Accuracy", "Precision", "Recall"], answer: 0 },
			   { question: "What is a decision tree?", options: ["Tree-like model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a random forest?", options: ["Ensemble of trees", "Single tree", "Sorting", "None"], answer: 0 },
			   { question: "What is a neural network?", options: ["Model inspired by brain", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hyperparameter?", options: ["Parameter set before training", "Parameter learned", "Noise", "None"], answer: 0 },
			   { question: "What is feature scaling?", options: ["Normalizing input data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is PCA used for?", options: ["Dimensionality reduction", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is SVM?", options: ["Support Vector Machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is k-NN?", options: ["k-Nearest Neighbors", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ROC curve?", options: ["Receiver Operating Characteristic", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "AI": [
			   { question: "Which is an application of AI?", options: ["Speech Recognition", "Word Processing", "Spreadsheet", "None"], answer: 0 },
			   { question: "What is Turing Test?", options: ["Test for machine intelligence", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an expert system?", options: ["AI system with expert knowledge", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a chatbot?", options: ["Conversational AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a neural network?", options: ["Model inspired by brain", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is machine learning?", options: ["AI that learns from data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is deep learning?", options: ["AI using neural networks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is computer vision?", options: ["AI for image analysis", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is natural language processing?", options: ["AI for text analysis", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is reinforcement learning?", options: ["Learning by reward", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a knowledge base?", options: ["Database of facts for AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is fuzzy logic?", options: ["Logic with degrees of truth", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a heuristic?", options: ["Rule of thumb for problem solving", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a search algorithm?", options: ["Algorithm to find solutions", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is A* algorithm?", options: ["Search algorithm in AI", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is AlphaGo?", options: ["AI for playing Go", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a robot?", options: ["AI-powered machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is planning in AI?", options: ["Deciding sequence of actions", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is perception in AI?", options: ["Ability to interpret data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a blackboard system?", options: ["AI problem-solving architecture", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Operating Systems": [
			   { question: "Which manages hardware and software resources?", options: ["Operating System", "Compiler", "Interpreter", "Assembler"], answer: 0 },
			   { question: "What is a kernel?", options: ["Core of OS", "Peripheral", "Application", "None"], answer: 0 },
			   { question: "What is a process?", options: ["Running program", "File", "Folder", "None"], answer: 0 },
			   { question: "What is a thread?", options: ["Lightweight process", "File", "Folder", "None"], answer: 0 },
			   { question: "What is multitasking?", options: ["Running multiple tasks", "Single task", "No task", "None"], answer: 0 },
			   { question: "What is deadlock?", options: ["Processes waiting forever", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is paging?", options: ["Memory management", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is virtual memory?", options: ["Using disk as RAM", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a file system?", options: ["Organizes files", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a device driver?", options: ["Controls hardware", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is scheduling?", options: ["Allocating CPU time", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a semaphore?", options: ["Synchronization tool", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is context switching?", options: ["Switching CPU tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is booting?", options: ["Starting OS", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a shell?", options: ["Command interpreter", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is fragmentation?", options: ["Wasted memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is swapping?", options: ["Moving processes in/out of memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a system call?", options: ["Request to OS", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a real-time OS?", options: ["OS for real-time apps", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "DBMS": [
			   { question: "Which is a relational database?", options: ["MySQL", "Excel", "Word", "PowerPoint"], answer: 0 },
			   { question: "What is SQL?", options: ["Structured Query Language", "Simple Query Language", "Sequential Query Language", "None"], answer: 0 },
			   { question: "What is a primary key?", options: ["Unique identifier", "Foreign key", "Index", "None"], answer: 0 },
			   { question: "What is a foreign key?", options: ["Links tables", "Primary key", "Index", "None"], answer: 0 },
			   { question: "What is normalization?", options: ["Organizing data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a join?", options: ["Combining tables", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a transaction?", options: ["Unit of work", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ACID?", options: ["Transaction properties", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a view?", options: ["Virtual table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an index?", options: ["Speeds up search", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a schema?", options: ["Database structure", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a trigger?", options: ["Action on event", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a stored procedure?", options: ["Predefined SQL code", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cursor?", options: ["Pointer to result set", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a deadlock?", options: ["Blocked transaction", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a database?", options: ["Collection of data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a table?", options: ["Set of rows/columns", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a record?", options: ["Row in table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a field?", options: ["Column in table", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Networks": [
			   { question: "What does LAN stand for?", options: ["Local Area Network", "Large Area Network", "Long Area Network", "Low Area Network"], answer: 0 },
			   { question: "What is a protocol?", options: ["Set of rules", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is TCP/IP?", options: ["Internet protocol suite", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an IP address?", options: ["Unique network address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is DNS?", options: ["Domain Name System", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTP?", options: ["Web protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a switch?", options: ["Network device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hub?", options: ["Network device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a repeater?", options: ["Extends network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a firewall?", options: ["Security device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a VPN?", options: ["Virtual Private Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is bandwidth?", options: ["Data transfer rate", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is latency?", options: ["Delay in network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is packet switching?", options: ["Data transmission method", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is MAC address?", options: ["Hardware address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ARP?", options: ["Address Resolution Protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is SMTP?", options: ["Email protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is POP3?", options: ["Email protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is FTP?", options: ["File Transfer Protocol", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Web Development": [
			   { question: "Which is a frontend framework?", options: ["React", "Node.js", "MongoDB", "MySQL"], answer: 0 },
			   { question: "What is JavaScript?", options: ["Programming language", "Database", "OS", "None"], answer: 0 },
			   { question: "What is a framework?", options: ["Reusable code library", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a library?", options: ["Reusable code", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a frontend?", options: ["User interface", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a backend?", options: ["Server side", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is an API?", options: ["Application Programming Interface", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a database?", options: ["Stores data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTP?", options: ["Web protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is HTTPS?", options: ["Secure HTTP", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a domain?", options: ["Website address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is hosting?", options: ["Storing website on server", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a URL?", options: ["Uniform Resource Locator", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a tag in HTML?", options: ["Element marker", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a div?", options: ["HTML container", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a span?", options: ["Inline container", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a form?", options: ["User input area", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a button?", options: ["Clickable element", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a responsive design?", options: ["Adapts to screen size", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a CMS?", options: ["Content Management System", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cyber Security": [
			   { question: "What is a firewall?", options: ["A security system", "A wall", "A virus", "A protocol"], answer: 0 },
			   { question: "What is malware?", options: ["Malicious software", "A hardware", "A protocol", "A network"], answer: 0 },
			   { question: "What is a virus?", options: ["Malicious program", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a worm?", options: ["Self-replicating malware", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ransomware?", options: ["Malware for ransom", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is spyware?", options: ["Malware for spying", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a trojan?", options: ["Malware disguised as legit", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is social engineering?", options: ["Manipulating people", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is encryption?", options: ["Securing data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is decryption?", options: ["Decoding data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is authentication?", options: ["Verifying identity", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is authorization?", options: ["Granting access", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a DDoS attack?", options: ["Distributed Denial of Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a brute force attack?", options: ["Guessing passwords", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a vulnerability?", options: ["Weakness in system", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is penetration testing?", options: ["Testing security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security policy?", options: ["Rules for security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security audit?", options: ["Reviewing security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a patch?", options: ["Security update", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a honeypot?", options: ["Decoy system for attackers", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cloud Computing": [
			   { question: "What is SaaS?", options: ["Software as a Service", "System as a Service", "Storage as a Service", "Server as a Service"], answer: 0 },
			   { question: "What is IaaS?", options: ["Infrastructure as a Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is PaaS?", options: ["Platform as a Service", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is virtualization?", options: ["Creating virtual resources", "Creating physical resources", "Deleting resources", "None"], answer: 0 },
			   { question: "What is a public cloud?", options: ["Cloud for public use", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a private cloud?", options: ["Cloud for one org", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hybrid cloud?", options: ["Mix of public/private", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is cloud storage?", options: ["Storing data online", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud provider?", options: ["Company offering cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is elasticity?", options: ["Scaling resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is scalability?", options: ["Ability to grow", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a VM?", options: ["Virtual Machine", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a container?", options: ["Lightweight VM", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is serverless?", options: ["No server management", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud region?", options: ["Geographic area", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud API?", options: ["API for cloud services", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud bill?", options: ["Invoice for cloud use", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a multi-cloud?", options: ["Using multiple clouds", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud migration?", options: ["Moving to cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud orchestration?", options: ["Automating cloud tasks", "Sorting", "Counting", "None"], answer: 0 }
		   ],
	},
	hard: {
		"Data Science": [
			{ question: "Which is a dimensionality reduction technique?", options: ["PCA", "SVM", "CNN", "RNN"], answer: 0 },
			{ question: "Which is a clustering algorithm?", options: ["K-Means", "Linear Regression", "Logistic Regression", "Decision Tree"], answer: 0 },
			{ question: "Which of the following is a type of neural network?", options: ["CNN", "RNN", "Both", "None"], answer: 2 },
			{ question: "Which of the following is used for hyperparameter tuning?", options: ["GridSearchCV", "GridCVSearch", "SearchGridCV", "CVGridSearch"], answer: 0 },
			{ question: "Which of the following is a loss function for regression?", options: ["MSE", "Accuracy", "Precision", "Recall"], answer: 0 },
			{ question: "Which of the following is a loss function for classification?", options: ["Cross-entropy", "MSE", "RMSE", "MAE"], answer: 0 },
			{ question: "Which of the following is used for model deployment?", options: ["Flask", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is a Python package for big data?", options: ["PySpark", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for image processing?", options: ["OpenCV", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is a performance metric for clustering?", options: ["Silhouette Score", "Accuracy", "Precision", "Recall"], answer: 0 },
			{ question: "Which of the following is used for feature extraction?", options: ["PCA", "SVM", "CNN", "RNN"], answer: 0 },
			{ question: "Which of the following is a Python package for web scraping?", options: ["BeautifulSoup", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for outlier detection?", options: ["Z-score", "Accuracy", "Precision", "Recall"], answer: 0 },
			{ question: "Which of the following is a Python package for data mining?", options: ["Orange", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for data normalization?", options: ["MinMaxScaler", "ScalerMinMax", "MinScalerMax", "MaxMinScaler"], answer: 0 },
			{ question: "Which of the following is a Python package for network analysis?", options: ["NetworkX", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for text classification?", options: ["Naive Bayes", "K-Means", "PCA", "t-SNE"], answer: 0 },
			{ question: "Which of the following is a Python package for natural language processing?", options: ["spaCy", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is used for model interpretation?", options: ["SHAP", "NumPy", "Pandas", "Requests"], answer: 0 },
			{ question: "Which of the following is a Python package for time series forecasting?", options: ["Prophet", "NumPy", "Pandas", "Requests"], answer: 0 }
		],
		   // Other subjects
		   "NLP": [
			   { question: "What is dependency parsing?", options: ["Analyzing grammatical structure", "Counting words", "Sorting text", "None"], answer: 0 },
			   { question: "What is co-reference resolution?", options: ["Finding expressions referring to same entity", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language model?", options: ["Probabilistic model for text", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is BERT?", options: ["Transformer-based model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is word2vec?", options: ["Word embedding technique", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is attention mechanism?", options: ["Focus on relevant input", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a sequence-to-sequence model?", options: ["Model for input/output sequences", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a transformer?", options: ["Deep learning model for NLP", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language generation task?", options: ["Creating text", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language understanding task?", options: ["Interpreting text", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a context-free grammar?", options: ["Grammar with production rules", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a parse tree?", options: ["Tree structure for syntax", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is BLEU score?", options: ["Translation evaluation metric", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is perplexity?", options: ["Measure of model uncertainty", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a trigram?", options: ["Three-word sequence", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language corpus?", options: ["Large text dataset", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a dialogue act?", options: ["Function of utterance in conversation", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a slot filling task?", options: ["Extracting info from text", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language pipeline?", options: ["Sequence of NLP tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a language resource?", options: ["Tool or dataset for NLP", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Machine Learning": [
			   { question: "What is gradient descent?", options: ["Optimization algorithm", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is backpropagation?", options: ["Training neural networks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a convolutional neural network?", options: ["Deep learning for images", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a recurrent neural network?", options: ["Deep learning for sequences", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is dropout?", options: ["Regularization technique", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is batch normalization?", options: ["Normalizing layer inputs", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a support vector machine?", options: ["Classification algorithm", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is k-means?", options: ["Clustering algorithm", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a confusion matrix?", options: ["Classification evaluation table", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is ROC curve?", options: ["Receiver Operating Characteristic", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is AUC?", options: ["Area Under Curve", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hyperparameter?", options: ["Parameter set before training", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a learning rate?", options: ["Step size in training", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is regularization?", options: ["Preventing overfitting", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is L1 regularization?", options: ["Lasso regression", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is L2 regularization?", options: ["Ridge regression", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a loss function?", options: ["Measures model error", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cost function?", options: ["Measures model performance", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a validation set?", options: ["Data for tuning model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a test set?", options: ["Data for evaluating model", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "AI": [
			   { question: "What is a knowledge graph?", options: ["Graph of entities and relations", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a planning algorithm?", options: ["Algorithm for action sequences", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a utility function?", options: ["Measures agent preferences", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a Markov Decision Process?", options: ["Model for decision making", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is Q-learning?", options: ["Reinforcement learning algorithm", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a genetic algorithm?", options: ["Optimization inspired by evolution", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a fuzzy system?", options: ["System with fuzzy logic", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a neural Turing machine?", options: ["Neural network with memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a multi-agent system?", options: ["System with multiple agents", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a blackboard system?", options: ["AI problem-solving architecture", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a constraint satisfaction problem?", options: ["Problem with constraints", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a search tree?", options: ["Tree for search algorithms", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a heuristic function?", options: ["Estimates cost to goal", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a perceptron?", options: ["Simple neural network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a utility-based agent?", options: ["Agent maximizing utility", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a rational agent?", options: ["Agent acting optimally", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a belief network?", options: ["Probabilistic graphical model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a Turing machine?", options: ["Abstract computation model", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a production system?", options: ["Rule-based AI system", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a frame in AI?", options: ["Data structure for knowledge", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Operating Systems": [
			   { question: "What is a real-time OS?", options: ["OS for real-time apps", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a distributed OS?", options: ["OS for distributed systems", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a microkernel?", options: ["Minimal OS kernel", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a monolithic kernel?", options: ["Large OS kernel", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a device driver?", options: ["Controls hardware", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a bootloader?", options: ["Loads OS at startup", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a shell?", options: ["Command interpreter", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a semaphore?", options: ["Synchronization tool", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a mutex?", options: ["Mutual exclusion object", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a scheduler?", options: ["Manages process execution", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a context switch?", options: ["Switching CPU tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a system call?", options: ["Request to OS", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a file descriptor?", options: ["Reference to file", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a page table?", options: ["Maps virtual to physical memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a swap space?", options: ["Disk space for memory", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a zombie process?", options: ["Terminated but not reaped", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a daemon?", options: ["Background process", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a pipe?", options: ["Inter-process communication", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a signal?", options: ["Notification to process", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hard link?", options: ["Reference to file data", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "DBMS": [
			   { question: "What is a distributed database?", options: ["Database over multiple sites", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a NoSQL database?", options: ["Non-relational database", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a data warehouse?", options: ["Central data repository", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is OLAP?", options: ["Online Analytical Processing", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is OLTP?", options: ["Online Transaction Processing", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a star schema?", options: ["Data warehouse schema", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a snowflake schema?", options: ["Normalized star schema", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a fact table?", options: ["Central table in star schema", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a dimension table?", options: ["Describes dimensions", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is data mining?", options: ["Extracting patterns from data", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a B-tree?", options: ["Balanced tree data structure", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a hash index?", options: ["Index using hash function", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a surrogate key?", options: ["Artificial primary key", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a composite key?", options: ["Multiple columns as key", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a materialized view?", options: ["Stored query result", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a transaction log?", options: ["Record of DB changes", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a lock?", options: ["Controls data access", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a checkpoint?", options: ["Save point in DB", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a query optimizer?", options: ["Improves query performance", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a data mart?", options: ["Subset of data warehouse", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Networks": [
			   { question: "What is subnetting?", options: ["Dividing network into subnets", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is NAT?", options: ["Network Address Translation", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is DHCP?", options: ["Dynamic Host Configuration Protocol", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is IPv6?", options: ["128-bit IP address", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a VLAN?", options: ["Virtual LAN", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a proxy server?", options: ["Intermediary server", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a gateway?", options: ["Network entry/exit point", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a bridge?", options: ["Connects network segments", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a backbone network?", options: ["Main network line", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a mesh topology?", options: ["Network with many connections", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a ring topology?", options: ["Network in a ring", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a star topology?", options: ["Network with central hub", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a bus topology?", options: ["Single cable network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a tree topology?", options: ["Hierarchical network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a wireless network?", options: ["Network without wires", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a MAN?", options: ["Metropolitan Area Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a WAN?", options: ["Wide Area Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a PAN?", options: ["Personal Area Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a packet sniffer?", options: ["Network traffic analyzer", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a network protocol analyzer?", options: ["Tool for protocol analysis", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Web Development": [
			   { question: "What is AJAX?", options: ["Asynchronous JavaScript and XML", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is REST?", options: ["Representational State Transfer", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is GraphQL?", options: ["Query language for APIs", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a SPA?", options: ["Single Page Application", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is SSR?", options: ["Server Side Rendering", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is CSR?", options: ["Client Side Rendering", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a web socket?", options: ["Full-duplex communication", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a CDN?", options: ["Content Delivery Network", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a service worker?", options: ["Script for background tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is PWA?", options: ["Progressive Web App", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a web manifest?", options: ["Metadata for web app", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a favicon?", options: ["Website icon", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a meta tag?", options: ["HTML tag for metadata", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a viewport?", options: ["Visible area of web page", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cookie?", options: ["Small data stored by browser", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a session?", options: ["User interaction period", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a local storage?", options: ["Browser storage", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a web server?", options: ["Serves web content", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a web client?", options: ["Requests web content", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a web crawler?", options: ["Indexes web pages", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cyber Security": [
			   { question: "What is a zero-day exploit?", options: ["Unknown vulnerability attack", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a rootkit?", options: ["Malware for root access", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a keylogger?", options: ["Records keystrokes", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a botnet?", options: ["Network of infected devices", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a logic bomb?", options: ["Malicious code triggered by event", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a backdoor?", options: ["Hidden access to system", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a digital signature?", options: ["Verifies authenticity", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a certificate authority?", options: ["Issues digital certificates", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security token?", options: ["Authentication device", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a sandbox?", options: ["Isolated test environment", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a man-in-the-middle attack?", options: ["Intercepts communication", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a phishing attack?", options: ["Fraudulent attempt to get info", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security patch?", options: ["Fixes vulnerabilities", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a firewall rule?", options: ["Controls network traffic", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security protocol?", options: ["Rules for secure communication", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security incident?", options: ["Breach of security policy", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security event?", options: ["Observable occurrence in system", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security risk?", options: ["Potential for loss or damage", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security assessment?", options: ["Evaluation of security", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a security framework?", options: ["Structured set of guidelines", "Sorting", "Counting", "None"], answer: 0 }
		   ],
		   "Cloud Computing": [
			   { question: "What is cloud orchestration?", options: ["Automating cloud tasks", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is cloud bursting?", options: ["Scaling to public cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud broker?", options: ["Manages cloud services", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud tenant?", options: ["User of cloud resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud workload?", options: ["Application in cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud-native app?", options: ["Designed for cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud gateway?", options: ["Connects cloud resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud endpoint?", options: ["Access point for cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud fabric?", options: ["Integrated cloud resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud API gateway?", options: ["Manages API traffic", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud SLA?", options: ["Service Level Agreement", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud security group?", options: ["Controls access in cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud firewall?", options: ["Firewall for cloud resources", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud backup?", options: ["Backup in cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud archive?", options: ["Long-term storage in cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud disaster recovery?", options: ["Recovery from cloud failure", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud billing model?", options: ["How cloud is charged", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud region?", options: ["Geographic area for cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud zone?", options: ["Availability zone in cloud", "Sorting", "Counting", "None"], answer: 0 },
			   { question: "What is a cloud compliance?", options: ["Meeting cloud regulations", "Sorting", "Counting", "None"], answer: 0 }
		   ],
	}
};

// --- Quiz State ---
let currentMode = null;
let currentSubject = null;
let currentQuestion = 0;
let userAnswers = [];

// --- Mode Selection ---
function selectMode(mode) {
	currentMode = mode;
	document.getElementById('mode-selection').style.display = 'none';
	document.getElementById('subject-selection').style.display = 'block';
	// Render subject grid
	const grid = document.getElementById('subject-grid');
	grid.innerHTML = '';
	subjects.forEach(subj => {
		const btn = document.createElement('button');
		btn.textContent = subj;
		btn.className = 'subject-btn';   // this will apply the CSS class for styling the buttons for subjects
		btn.onclick = () => startQuiz(subj);
		grid.appendChild(btn);
	});
}

// --- Subject Selection ---
function startQuiz(subject) {
	currentSubject = subject;
	currentQuestion = 0;
	userAnswers = [];
	document.getElementById('subject-selection').style.display = 'none';
	document.getElementById('quiz').style.display = 'block';
	document.getElementById('result').style.display = 'none';
	showQuestion();
}

// --- Show Question ---
function showQuestion() {
	const q = questions[currentMode][currentSubject][currentQuestion];
	document.getElementById('question').textContent = `Q${currentQuestion + 1}: ${q.question}`;
	const optionsDiv = document.getElementById('options');
	optionsDiv.innerHTML = '';
	q.options.forEach((opt, idx) => {
		const btn = document.createElement('button');
		btn.textContent = opt;
		btn.onclick = () => selectOption(idx, btn);
		optionsDiv.appendChild(btn);
	});
	// Restore selection if already answered
	if (userAnswers[currentQuestion] !== undefined) {
		const btns = document.querySelectorAll('#options button');
		btns[userAnswers[currentQuestion]].classList.add('selected');
		document.getElementById('next-btn').disabled = false;
	} else {
		document.getElementById('next-btn').disabled = true;
	}
	document.getElementById('prev-btn').disabled = currentQuestion === 0;
}

// --- Option Selection ---
function selectOption(idx, btn) {
	userAnswers[currentQuestion] = idx;
	// Remove selected class from all buttons
	const btns = document.querySelectorAll('#options button');
	btns.forEach(b => b.classList.remove('selected'));
	btn.classList.add('selected');
	document.getElementById('next-btn').disabled = false;
}

// --- Next/Previous Navigation ---
function nextQuestion() {
	if (userAnswers[currentQuestion] === undefined) return;
	currentQuestion++;
	if (currentQuestion < questions[currentMode][currentSubject].length) {
		showQuestion();
	} else {
		showResult();
	}
}

function skipQuestion() {
	currentQuestion++;
	if (currentQuestion < questions[currentMode][currentSubject].length) {
		showQuestion();
	}
	else {
		showResult();
	}
}

function prevQuestion() {
	if (currentQuestion > 0) {
		currentQuestion--;
		showQuestion();
	}
}

// --- Show Result ---
function showResult() {
	document.getElementById('quiz').style.display = 'none';
	const qArr = questions[currentMode][currentSubject];
	let correct = 0;
	for (let i = 0; i < qArr.length; i++) {
		if (userAnswers[i] === qArr[i].answer) correct++;
	}
	const percent = Math.round((correct / qArr.length) * 100);
	document.getElementById('result').innerHTML = `<h2>Your Score: ${percent}%</h2><p>You got ${correct} out of ${qArr.length} correct.</p><button onclick="restartQuiz()">Try Again</button>`;
	document.getElementById('result').style.display = 'block';
}

// --- Restart/Back Navigation ---
function restartQuiz() {
	document.getElementById('mode-selection').style.display = 'block';
	document.getElementById('result').style.display = 'none';
	userAnswers = [];
}

function backToMode() {
	document.getElementById('subject-selection').style.display = 'none';
	document.getElementById('mode-selection').style.display = 'block';
}

function backToSubjects() {
	document.getElementById('quiz').style.display = 'none';
	document.getElementById('subject-selection').style.display = 'block';
	userAnswers = [];
}