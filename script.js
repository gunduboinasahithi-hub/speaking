"use strict";

const conversations = [
  { category: "At Home", title: "Getting ready in the morning", lines: [["Anu", "Good morning, Mom. What is for breakfast?", "శుభోదయం అమ్మా. అల్పాహారానికి ఏమి చేస్తున్నారు?"], ["Mom", "I am making dosa. It will be ready in five minutes.", "నేను దోశ చేస్తున్నాను. ఐదు నిమిషాల్లో సిద్ధమవుతుంది."], ["Anu", "Thank you. I will get ready meanwhile.", "ధన్యవాదాలు. ఈలోగా నేను తయారవుతాను."]]},
  { category: "At Home", title: "Asking for help", lines: [["Ravi", "Could you help me clean the room?", "గదిని శుభ్రం చేయడంలో నాకు సహాయం చేస్తారా?"], ["Sister", "Of course. I will put the books away.", "తప్పకుండా. నేను పుస్తకాలను సర్దుతాను."], ["Ravi", "Thanks. I will arrange the clothes.", "ధన్యవాదాలు. నేను బట్టలను సర్దుతాను."]]},
  { category: "At College", title: "Finding the classroom", lines: [["Kiran", "Excuse me, where is the computer lab?", "క్షమించండి, కంప్యూటర్ ల్యాబ్ ఎక్కడ ఉంది?"], ["Student", "It is on the second floor, next to the library.", "అది రెండో అంతస్తులో, గ్రంథాలయం పక్కన ఉంది."], ["Kiran", "Thank you for your help.", "మీ సహాయానికి ధన్యవాదాలు."]]},
  { category: "At College", title: "Talking about an assignment", lines: [["Maya", "Have you finished the English assignment?", "నువ్వు ఇంగ్లీష్ అసైన్‌మెంట్ పూర్తి చేశావా?"], ["Neha", "Yes, I finished it last night. Do you need help?", "అవును, నిన్న రాత్రి పూర్తి చేశాను. నీకు సహాయం కావాలా?"], ["Maya", "Please explain the last question to me.", "చివరి ప్రశ్నను నాకు వివరించగలవా?"]]},
  { category: "At Office", title: "Meeting a colleague", lines: [["Sam", "Good morning. How was your weekend?", "శుభోదయం. మీ వారాంతం ఎలా గడిచింది?"], ["Rita", "It was relaxing, thank you. How about yours?", "ప్రశాంతంగా గడిచింది, ధన్యవాదాలు. మీది ఎలా ఉంది?"], ["Sam", "I visited my family. It was lovely.", "నేను మా కుటుంబాన్ని కలిశాను. చాలా బాగుంది."]]},
  { category: "At Office", title: "Asking for a meeting", lines: [["Dev", "Are you free for a short meeting this afternoon?", "ఈ మధ్యాహ్నం చిన్న సమావేశానికి మీకు సమయం ఉందా?"], ["Priya", "Yes. How about three o'clock?", "ఉంది. మూడు గంటలకు ఎలా ఉంటుంది?"], ["Dev", "That works for me. I will send an invite.", "నాకు సరిపోతుంది. నేను ఆహ్వానం పంపిస్తాను."]]},
  { category: "At Shopping Mall", title: "Looking for a size", lines: [["Customer", "Do you have this shirt in a medium size?", "ఈ చొక్కా మీడియం సైజులో ఉందా?"], ["Assistant", "Yes, I will check the stock for you.", "ఉంది, మీ కోసం స్టాక్ చూస్తాను."], ["Customer", "Thank you. Could I try it on?", "ధన్యవాదాలు. నేను వేసి చూసుకోవచ్చా?"]]},
  { category: "At Shopping Mall", title: "At the checkout", lines: [["Cashier", "Would you like a bag for your items?", "మీ వస్తువులకు సంచి కావాలా?"], ["Customer", "Yes, please. How much is the total?", "అవును, దయచేసి. మొత్తం ఎంత?"], ["Cashier", "It comes to five hundred rupees.", "మొత్తం ఐదు వందల రూపాయలు అవుతుంది."]]},
  { category: "At Hospital", title: "Meeting the doctor", lines: [["Doctor", "What brings you here today?", "ఈ రోజు మీరు ఎందుకు వచ్చారు?"], ["Patient", "I have had a headache since yesterday.", "నిన్నటి నుంచి నాకు తలనొప్పిగా ఉంది."], ["Doctor", "I will examine you. Please have a seat.", "నేను మిమ్మల్ని పరీక్షిస్తాను. దయచేసి కూర్చోండి."]]},
  { category: "At Hospital", title: "At the pharmacy", lines: [["Patient", "Where can I collect my medicine?", "నా మందులు ఎక్కడ తీసుకోవాలి?"], ["Nurse", "Please take this prescription to the pharmacy.", "దయచేసి ఈ ప్రిస్క్రిప్షన్‌ను మందుల దుకాణానికి తీసుకెళ్లండి."], ["Patient", "All right. Thank you for explaining.", "సరే. వివరించినందుకు ధన్యవాదాలు."]]},
  { category: "At Airport", title: "Checking in", lines: [["Passenger", "Where is the check-in counter for Flight 204?", "ఫ్లైట్ 204 చెక్-ఇన్ కౌంటర్ ఎక్కడ ఉంది?"], ["Staff", "It is at counter number six.", "అది ఆరవ కౌంటర్ వద్ద ఉంది."], ["Passenger", "Thank you. Is the flight on time?", "ధన్యవాదాలు. విమానం సమయానికే ఉందా?"]]},
  { category: "At Airport", title: "Asking for directions", lines: [["Traveler", "How do I get to Gate 12?", "నేను గేట్ 12కు ఎలా వెళ్లాలి?"], ["Staff", "Go straight and turn left after security.", "నేరుగా వెళ్లి భద్రతా తనిఖీ తర్వాత ఎడమవైపు తిరగండి."], ["Traveler", "Great, thank you very much.", "బాగుంది, చాలా ధన్యవాదాలు."]]},
  { category: "Talking with Friends", title: "Making weekend plans", lines: [["Arun", "Would you like to watch a movie this weekend?", "ఈ వారాంతంలో సినిమా చూడటానికి వస్తావా?"], ["Meera", "That sounds fun. What time should we meet?", "బాగుంటుంది. మనం ఎన్ని గంటలకు కలవాలి?"], ["Arun", "Let's meet at six near the theater.", "థియేటర్ దగ్గర ఆరు గంటలకు కలుద్దాం."]]},
  { category: "Talking with Friends", title: "Checking in on a friend", lines: [["Nikhil", "You seem quiet today. Is everything okay?", "ఈ రోజు నువ్వు మౌనంగా ఉన్నావు. అంతా బాగానే ఉందా?"], ["Sara", "I am a little worried about my exam.", "నా పరీక్ష గురించి కొంచెం ఆందోళనగా ఉంది."], ["Nikhil", "You have prepared well. You will do great.", "నువ్వు బాగా సిద్ధమయ్యావు. బాగా రాస్తావు."]]}
];

const sentences = [
  ["Good morning. How are you?", "శుభోదయం. మీరు ఎలా ఉన్నారు?", "Greeting", "Good morning. How are you today?"],
  ["I am doing well, thank you.", "నేను బాగున్నాను, ధన్యవాదాలు.", "Greeting", "I am doing well, thank you for asking."],
  ["What is your name?", "మీ పేరు ఏమిటి?", "Greeting", "Hello, what is your name?"],
  ["My name is Anil.", "నా పేరు అనిల్.", "Greeting", "My name is Anil, and I am a student."],
  ["Nice to meet you.", "మిమ్మల్ని కలవడం ఆనందంగా ఉంది.", "Greeting", "Nice to meet you. I have heard a lot about you."],
  ["Where are you from?", "మీరు ఎక్కడి నుంచి వచ్చారు?", "Greeting", "Where are you from originally?"],
  ["I am from Hyderabad.", "నేను హైదరాబాద్‌ నుంచి వచ్చాను.", "Greeting", "I am from Hyderabad, but I study in Bengaluru."],
  ["Could you please help me?", "దయచేసి నాకు సహాయం చేయగలరా?", "Polite requests", "Could you please help me find this address?"],
  ["Could you say that again, please?", "దయచేసి మళ్లీ చెప్పగలరా?", "Polite requests", "Could you say that again, please? I did not hear you."],
  ["Please speak a little more slowly.", "దయచేసి కొంచెం నెమ్మదిగా మాట్లాడండి.", "Polite requests", "Please speak a little more slowly so I can understand."],
  ["Thank you very much.", "మీకు చాలా ధన్యవాదాలు.", "Polite requests", "Thank you very much for your time."],
  ["You are welcome.", "మీకు స్వాగతం.", "Polite requests", "You are welcome. I am happy to help."],
  ["I am sorry I am late.", "నేను ఆలస్యంగా వచ్చినందుకు క్షమించండి.", "Polite requests", "I am sorry I am late; the bus was delayed."],
  ["Excuse me, where is the bus stop?", "క్షమించండి, బస్ స్టాప్ ఎక్కడ ఉంది?", "Travel", "Excuse me, where is the nearest bus stop?"],
  ["How much does this cost?", "దీని ధర ఎంత?", "Shopping", "How much does this cost in total?"],
  ["I would like a cup of tea.", "నాకు ఒక కప్పు టీ కావాలి.", "Food", "I would like a cup of tea without sugar."],
  ["The food tastes delicious.", "ఆహారం చాలా రుచిగా ఉంది.", "Food", "The food tastes delicious. Thank you for cooking."],
  ["I am feeling a little tired.", "నాకు కొంచెం అలసటగా ఉంది.", "Health", "I am feeling a little tired after the long trip."],
  ["I have a headache.", "నాకు తలనొప్పిగా ఉంది.", "Health", "I have a headache, so I will rest."],
  ["Where is the nearest hospital?", "దగ్గరలోని ఆసుపత్రి ఎక్కడ ఉంది?", "Health", "Could you tell me where the nearest hospital is?"],
  ["What time does the class start?", "తరగతి ఎన్ని గంటలకు మొదలవుతుంది?", "College", "What time does the class start tomorrow?"],
  ["I have completed my assignment.", "నేను నా అసైన్‌మెంట్ పూర్తి చేశాను.", "College", "I have completed my assignment before the deadline."],
  ["May I borrow your pen?", "నేను మీ పెన్ను తీసుకోవచ్చా?", "College", "May I borrow your pen for a moment?"],
  ["I will call you later.", "నేను మీకు తర్వాత ఫోన్ చేస్తాను.", "Daily routine", "I am busy now, but I will call you later."],
  ["I am on my way.", "నేను దారిలో ఉన్నాను.", "Daily routine", "Please wait a few minutes; I am on my way."],
  ["I will be there in ten minutes.", "నేను పది నిమిషాల్లో అక్కడికి వస్తాను.", "Daily routine", "I will be there in ten minutes. Please wait."],
  ["What would you like to do today?", "ఈ రోజు మీరు ఏమి చేయాలనుకుంటున్నారు?", "Friends", "What would you like to do today after class?"],
  ["That sounds like a good idea.", "అది మంచి ఆలోచనలా ఉంది.", "Friends", "A walk in the park sounds like a good idea."],
  ["I agree with you.", "నేను మీతో ఏకీభవిస్తున్నాను.", "Friends", "I agree with you about the new schedule."],
  ["I do not understand this question.", "ఈ ప్రశ్న నాకు అర్థం కాలేదు.", "Study", "I do not understand this question. Could you explain it?"],
  ["Could you explain it to me?", "దయచేసి దాన్ని నాకు వివరించగలరా?", "Study", "Could you explain it to me with an example?"],
  ["I am learning English every day.", "నేను ప్రతిరోజూ ఇంగ్లీష్ నేర్చుకుంటున్నాను.", "Study", "I am learning English every day to speak confidently."],
  ["Practice makes us better.", "సాధన మనల్ని మరింత మెరుగుపరుస్తుంది.", "Study", "Practice makes us better at speaking English."],
  ["I enjoy reading books.", "నాకు పుస్తకాలు చదవడం ఇష్టం.", "Hobbies", "I enjoy reading books in my free time."],
  ["My favourite subject is computer science.", "నాకు ఇష్టమైన విషయం కంప్యూటర్ సైన్స్.", "College", "My favourite subject is computer science because I enjoy coding."],
  ["I am interested in learning new skills.", "నాకు కొత్త నైపుణ్యాలు నేర్చుకోవడం ఆసక్తి.", "Study", "I am interested in learning new skills this year."],
  ["Could I have the menu, please?", "దయచేసి మెనూ ఇవ్వగలరా?", "Food", "Could I have the menu, please? I am ready to order."],
  ["I would like to place an order.", "నేను ఆర్డర్ ఇవ్వాలనుకుంటున్నాను.", "Food", "I would like to place an order for two coffees."],
  ["Please give me the bill.", "దయచేసి బిల్లు ఇవ్వండి.", "Food", "Please give me the bill when you have a moment."],
  ["Can I pay by card?", "నేను కార్డుతో చెల్లించవచ్చా?", "Shopping", "Can I pay by card, or do you accept cash only?"],
  ["I am looking for a blue shirt.", "నేను నీలం రంగు చొక్కా కోసం చూస్తున్నాను.", "Shopping", "I am looking for a blue shirt in a large size."],
  ["This is too expensive for me.", "ఇది నాకు చాలా ఖరీదైనది.", "Shopping", "This is too expensive for me. Do you have a cheaper one?"],
  ["Can you show me another one?", "మరొకటి చూపించగలరా?", "Shopping", "Can you show me another one in a different colour?"],
  ["The weather is pleasant today.", "ఈ రోజు వాతావరణం ఆహ్లాదకరంగా ఉంది.", "Daily routine", "The weather is pleasant today, so let's go for a walk."],
  ["It may rain this evening.", "ఈ సాయంత్రం వర్షం పడవచ్చు.", "Daily routine", "Take an umbrella because it may rain this evening."],
  ["I usually wake up at six.", "నేను సాధారణంగా ఆరు గంటలకు నిద్రలేస్తాను.", "Daily routine", "I usually wake up at six and go for a walk."],
  ["I have to finish my work today.", "నేను ఈ రోజు నా పని పూర్తి చేయాలి.", "Work", "I have to finish my work today before I leave."],
  ["Could we talk after the meeting?", "సమావేశం తర్వాత మనం మాట్లాడుకోవచ్చా?", "Work", "Could we talk after the meeting about the project?"],
  ["I will send you the details by email.", "వివరాలను ఈమెయిల్ ద్వారా పంపిస్తాను.", "Work", "I will send you the details by email this afternoon."],
  ["Have a wonderful day!", "మీ రోజు ఆనందంగా గడవాలి!", "Greeting", "Thank you for visiting. Have a wonderful day!"]
].map((item, index) => ({ id: `sentence-${index + 1}`, english: item[0], telugu: item[1], category: item[2], example: item[3] }));

const topics = [
  { title: "My Family", paragraph: "I live with my family. There are five people in my family. We care for one another and enjoy spending time together. My family always encourages me to do my best.", meaning: "నేను నా కుటుంబంతో కలిసి ఉంటాను. మా కుటుంబంలో ఐదుగురు ఉన్నారు. మేము ఒకరినొకరు చూసుకుంటూ కలిసి సమయం గడపడానికి ఇష్టపడతాము. నా కుటుంబం ఎప్పుడూ నన్ను ప్రోత్సహిస్తుంది." },
  { title: "My College", paragraph: "I am a student at a friendly college. I am studying computer applications. My teachers explain lessons clearly, and I enjoy learning with my classmates. I hope to make the most of my college years.", meaning: "నేను మంచి వాతావరణం ఉన్న కళాశాలలో చదువుతున్నాను. కంప్యూటర్ అప్లికేషన్స్‌ చదువుతున్నాను. మా ఉపాధ్యాయులు పాఠాలను స్పష్టంగా వివరిస్తారు. సహవిద్యార్థులతో నేర్చుకోవడం నాకు ఇష్టం." },
  { title: "My Best Friend", paragraph: "My best friend is kind and honest. We study together and help each other. My friend listens to me when I have a problem. I feel lucky to have such a good friend.", meaning: "నా మంచి స్నేహితుడు దయగలవాడు, నిజాయితీగలవాడు. మేము కలిసి చదువుకుంటూ ఒకరికొకరు సహాయం చేసుకుంటాము. నాకు సమస్య ఉన్నప్పుడు నా స్నేహితుడు వింటాడు." },
  { title: "My Hobbies", paragraph: "In my free time, I enjoy reading and listening to music. These hobbies help me relax. I also like learning new things online. I try to spend some time on my hobbies every week.", meaning: "ఖాళీ సమయంలో పుస్తకాలు చదవడం, సంగీతం వినడం నాకు ఇష్టం. ఇవి నాకు విశ్రాంతినిస్తాయి. ఆన్‌లైన్‌లో కొత్త విషయాలు నేర్చుకోవడం కూడా ఇష్టం." },
  { title: "My Daily Routine", paragraph: "I wake up early and get ready for the day. I attend my classes and complete my work on time. In the evening, I spend time with my family. Before bed, I review what I learned.", meaning: "నేను త్వరగా నిద్రలేచి రోజుకు సిద్ధమవుతాను. తరగతులకు హాజరై నా పనిని సమయానికి పూర్తి చేస్తాను. సాయంత్రం కుటుంబంతో సమయం గడుపుతాను. పడుకునే ముందు నేర్చుకున్నది సమీక్షిస్తాను." },
  { title: "My Favourite Place", paragraph: "My favourite place is a quiet park near my home. I like the fresh air and green trees there. I often go for a walk and enjoy the peaceful surroundings. It helps me feel refreshed.", meaning: "నా ఇష్టమైన ప్రదేశం మా ఇంటికి దగ్గరలోని ప్రశాంతమైన పార్కు. అక్కడి స్వచ్ఛమైన గాలి, పచ్చని చెట్లు నాకు ఇష్టం. అక్కడ నడుస్తూ ప్రశాంతతను ఆస్వాదిస్తాను." },
  { title: "My Future Goal", paragraph: "My goal is to become a skilled software professional. I am working hard and learning new skills to reach this goal. I know that patience and practice are important. I will keep trying and do my best.", meaning: "నైపుణ్యం కలిగిన సాఫ్ట్‌వేర్ నిపుణుడిగా మారడం నా లక్ష్యం. దాన్ని చేరుకోవడానికి కష్టపడి కొత్త నైపుణ్యాలు నేర్చుకుంటున్నాను. సహనం, సాధన ముఖ్యం అని నాకు తెలుసు." }
];

const interviewQuestions = [
  ["Tell me about yourself.", "My name is Priya. I am pursuing a degree in computer applications. I enjoy learning technology and working with others. I am looking for an opportunity to apply my skills and grow.", "మీ గురించి చెప్పండి. మీ చదువు, ఆసక్తులు, లక్ష్యం గురించి సంక్షిప్తంగా చెప్పండి."],
  ["What are your strengths?", "I am responsible, patient, and willing to learn. I listen carefully and try to finish my work on time.", "మీ బలాలు ఏమిటి? మీ నిజమైన బలాలను ఉదాహరణతో చెప్పండి."],
  ["What is one area you are improving?", "I am working on speaking more confidently in groups. I practise regularly and ask for feedback to improve.", "మీరు మెరుగుపరుచుకుంటున్న విషయం ఏమిటి? దాన్ని మెరుగుపరచడానికి చేస్తున్న ప్రయత్నం చెప్పండి."],
  ["Why do you want this role?", "This role matches my interest in technology and problem-solving. I would like to contribute to the team and learn from experienced people.", "ఈ ఉద్యోగం ఎందుకు కావాలి? ఈ పాత్ర మీ ఆసక్తి, నైపుణ్యాలకు ఎలా సరిపోతుందో చెప్పండి."],
  ["Why should we hire you?", "I am sincere, adaptable, and eager to learn. I will work responsibly and contribute to the goals of the team.", "మిమ్మల్ని ఎందుకు నియమించాలి? మీ నిజాయితీ, నేర్చుకోవాలనే ఆసక్తి గురించి చెప్పండి."],
  ["Where do you see yourself in five years?", "I hope to become a capable professional with strong skills. I would like to take on more responsibility as I gain experience.", "ఐదేళ్ల తర్వాత మిమ్మల్ని ఎక్కడ చూస్తున్నారు? మీ వృత్తి లక్ష్యాన్ని వివరించండి."],
  ["How do you handle a challenge?", "I first understand the problem and divide it into smaller steps. I ask for guidance when needed and learn from the result.", "సవాలును ఎలా ఎదుర్కొంటారు? సమస్యను అర్థం చేసుకుని దశలవారీగా పరిష్కరించండి."],
  ["Do you prefer working alone or in a team?", "I can work independently, and I also enjoy sharing ideas with a team. I choose the approach that best supports the task.", "ఒంటరిగా లేదా బృందంతో పని చేయడం ఇష్టమా? పనికి తగిన విధానాన్ని ఎంచుకుంటానని చెప్పండి."],
  ["What do you know about our organization?", "I understand that your organization works in technology and values useful solutions for customers. I am interested in learning more about your team and its work.", "మా సంస్థ గురించి ఏమి తెలుసు? సంస్థ గురించి ముందుగా తెలుసుకుని, నిజమైన వివరాలతో సమాధానం ఇవ్వండి."],
  ["Do you have any questions for us?", "Yes, thank you. What would a successful first six months in this role look like?", "మమ్మల్ని ఏమైనా అడగాలనుకుంటున్నారా? పాత్ర, బృందం లేదా నేర్చుకునే అవకాశాల గురించి అడగండి."]
];

const grammarLessons = [
  { title: "Present simple tense", tag: "Tenses", text: "Use the present simple for habits, facts, and regular actions. Add -s or -es with he, she, or it.", example: "I study English every day. She studies English every day.", meaning: "అలవాట్లు, నిజాలు, క్రమం తప్పని పనుల కోసం వర్తమాన సాధారణ కాలం వాడతాం. He, she, it తో క్రియకు సాధారణంగా -s లేదా -es చేర్చాలి." },
  { title: "Past simple tense", tag: "Tenses", text: "Use the past simple for an action that started and finished in the past.", example: "We visited the museum yesterday.", meaning: "గతంలో మొదలై పూర్తయిన పనికి భూతకాల సాధారణ రూపం వాడతాం. Regular verbs కు సాధారణంగా -ed చేర్చుతాం." },
  { title: "Future with will", tag: "Tenses", text: "Use will + the base form of a verb for a future decision or prediction.", example: "I will call you tomorrow.", meaning: "భవిష్యత్తు నిర్ణయం లేదా అంచనాకు will తర్వాత క్రియ మూలరూపం వాడాలి." },
  { title: "A, an, and the", tag: "Articles", text: "Use a before a consonant sound, an before a vowel sound, and the for something specific.", example: "I saw a bird. She ate an apple. The bird was blue.", meaning: "హల్లు శబ్దంతో మొదలయ్యే పదానికి a, అచ్చు శబ్దంతో మొదలయ్యే పదానికి an, నిర్దిష్టమైన దాని గురించి చెప్పేటప్పుడు the వాడాలి." },
  { title: "Prepositions of place", tag: "Prepositions", text: "In means inside an area, on means touching a surface, and at points to a specific place.", example: "The keys are in the bag. The book is on the desk. Meet me at the gate.", meaning: "in అంటే లోపల, on అంటే ఉపరితలంపై, at అంటే నిర్దిష్ట ప్రదేశంలో అని అర్థం." },
  { title: "Parts of speech", tag: "Parts of Speech", text: "A noun names a person or thing. A verb shows an action. An adjective describes a noun.", example: "The clever student answered quickly. (student: noun, answered: verb, clever: adjective)", meaning: "Noun పేరు చెబుతుంది, verb పని లేదా చర్యను చెబుతుంది, adjective నామవాచకం గురించి వివరిస్తుంది." },
  { title: "Make a clear sentence", tag: "Sentence Formation", text: "A basic English sentence often follows subject + verb + object order.", example: "Maya (subject) reads (verb) a book (object).", meaning: "సాధారణ ఆంగ్ల వాక్యంలో కర్త + క్రియ + కర్మ క్రమం ఉంటుంది." },
  { title: "Use is, am, and are", tag: "Sentence Formation", text: "Use am with I, is with he/she/it, and are with you/we/they.", example: "I am ready. He is kind. They are students.", meaning: "I తో am, he/she/it తో is, you/we/they తో are వాడాలి." }
];

const vocabulary = [
  ["Achieve","సాధించు","She worked hard to achieve her goal.","Goals"], ["Brave","ధైర్యవంతమైన","The brave child spoke in front of the class.","Character"],
  ["Calm","ప్రశాంతమైన","Take a deep breath and stay calm.","Feelings"], ["Careful","జాగ్రత్తగల","Be careful while crossing the road.","Character"],
  ["Choose","ఎంచుకో","Choose a book that interests you.","Actions"], ["Comfortable","సౌకర్యవంతమైన","These shoes are comfortable to wear.","Daily life"],
  ["Confident","ఆత్మవిశ్వాసం కలిగిన","Practice helps me feel confident.","Feelings"], ["Curious","తెలుసుకోవాలనే ఆసక్తి గల","The curious student asked a question.","Character"],
  ["Decide","నిర్ణయించు","We need to decide where to meet.","Actions"], ["Describe","వర్ణించు","Can you describe your favourite place?","Communication"],
  ["Discover","కనుగొను","We discovered a quiet park nearby.","Actions"], ["Effort","ప్రయత్నం","Your effort will help you improve.","Goals"],
  ["Encourage","ప్రోత్సహించు","My friends encourage me to keep learning.","Communication"], ["Enjoy","ఆనందించు","I enjoy listening to music.","Daily life"],
  ["Explain","వివరించు","Please explain the answer to me.","Communication"], ["Friendly","స్నేహపూర్వకమైన","Our new teacher is very friendly.","Character"],
  ["Generous","ఉదారమైన","It was generous of her to share her lunch.","Character"], ["Goal","లక్ష్యం","My goal is to speak English clearly.","Goals"],
  ["Improve","మెరుగుపరచు","I practise daily to improve my English.","Learning"], ["Include","చేర్చు","Please include your name on the form.","Actions"],
  ["Journey","ప్రయాణం","Learning a language is a long journey.","Daily life"], ["Knowledge","జ్ఞానం","Reading gives us useful knowledge.","Learning"],
  ["Learn","నేర్చుకో","We learn something new every day.","Learning"], ["Listen","విను","Listen carefully to the instructions.","Communication"],
  ["Opportunity","అవకాశం","This course is a good opportunity to learn.","Goals"], ["Patient","ఓర్పుగల","Be patient while learning a new skill.","Character"],
  ["Prepare","సిద్ధం అవ్వు","I prepare for my classes the night before.","Learning"], ["Polite","మర్యాదగల","It is polite to say please and thank you.","Character"],
  ["Practice","సాధన","Regular practice makes speaking easier.","Learning"], ["Proud","గర్వంగా","I am proud of the progress I have made.","Feelings"],
  ["Quiet","నిశ్శబ్దమైన","We found a quiet place to study.","Daily life"], ["Reliable","నమ్మదగిన","She is a reliable member of our team.","Character"],
  ["Respect","గౌరవించు","We should respect different opinions.","Communication"], ["Share","పంచుకో","Please share your ideas with the group.","Communication"],
  ["Simple","సరళమైన","Use simple words to explain your idea.","Communication"], ["Support","మద్దతు","My family gives me support.","Feelings"],
  ["Useful","ఉపయోగకరమైన","This is a useful word to remember.","Learning"], ["Warm","ఆప్యాయమైన","They gave us a warm welcome.","Feelings"],
  ["Wise","వివేకవంతమైన","It is wise to plan your time.","Character"], ["Wonder","ఆశ్చర్యపోవు","I wonder what the next lesson will be.","Feelings"]
].map((word, index) => ({ id: `word-${index + 1}`, word: word[0], meaning: word[1], example: word[2], category: word[3] }));

const quizQuestions = [
  { category: "Grammar", question: "Choose the correct sentence.", options: ["She go to college every day.", "She goes to college every day.", "She going to college every day.", "She gone to college every day."], answer: 1, explanation: "Use goes with she in the present simple." },
  { category: "Vocabulary", question: "What does “generous” mean?", options: ["Willing to share", "Very tired", "Easy to break", "Always late"], answer: 0, explanation: "Generous describes someone who is willing to give or share." },
  { category: "Articles", question: "Choose the correct article: I ate ___ orange.", options: ["a", "an", "the", "no article"], answer: 1, explanation: "Orange begins with a vowel sound, so use an." },
  { category: "Sentence correction", question: "Choose the correct sentence.", options: ["They is my friends.", "They are my friends.", "They am my friends.", "They be my friends."], answer: 1, explanation: "Use are with the subject they." },
  { category: "Prepositions", question: "The book is ___ the table.", options: ["at", "in", "on", "by"], answer: 2, explanation: "Use on when something rests on a surface." },
  { category: "Vocabulary", question: "Which word means “సాధించు”?", options: ["Achieve", "Listen", "Quiet", "Share"], answer: 0, explanation: "Achieve means to successfully reach a goal." },
  { category: "Tenses", question: "Yesterday, we ___ the library.", options: ["visit", "visits", "visited", "will visit"], answer: 2, explanation: "Yesterday signals the past, so use visited." },
  { category: "Sentence correction", question: "Choose the correct question.", options: ["Where you are going?", "Where are you going?", "Where going you are?", "Where is you going?"], answer: 1, explanation: "In this question, put are before the subject you." },
  { category: "Vocabulary", question: "A person who can be trusted is…", options: ["curious", "reliable", "quiet", "careful"], answer: 1, explanation: "Reliable means dependable or able to be trusted." },
  { category: "Grammar", question: "I ___ ready for the lesson.", options: ["is", "are", "am", "be"], answer: 2, explanation: "Use am with the subject I." },
  { category: "Sentence correction", question: "Choose the correct sentence.", options: ["He don't like coffee.", "He doesn't like coffee.", "He doesn't likes coffee.", "He not like coffee."], answer: 1, explanation: "Use doesn't + base verb with he, she, or it." },
  { category: "Vocabulary", question: "What is the opposite of “quiet”?", options: ["Silent", "Peaceful", "Noisy", "Calm"], answer: 2, explanation: "Noisy is an opposite of quiet." },
  { category: "Prepositions", question: "Our class starts ___ 9 o'clock.", options: ["in", "on", "at", "to"], answer: 2, explanation: "Use at for a specific time." },
  { category: "Grammar", question: "Which word is the verb? “Birds fly in the sky.”", options: ["Birds", "fly", "the", "sky"], answer: 1, explanation: "Fly is the action, so it is the verb." },
  { category: "Tenses", question: "Tomorrow, I ___ my friend.", options: ["called", "calls", "will call", "calling"], answer: 2, explanation: "Use will + base verb for this future action." },
  { category: "Vocabulary", question: "What does “patient” mean?", options: ["Able to wait calmly", "Very hungry", "Full of energy", "Easy to see"], answer: 0, explanation: "Patient means able to wait without becoming upset." },
  { category: "Sentence correction", question: "Choose the correct sentence.", options: ["I have a umbrella.", "I have an umbrella.", "I has an umbrella.", "I having umbrella."], answer: 1, explanation: "Use an before the vowel sound in umbrella." },
  { category: "Grammar", question: "What is the adjective? “She has a beautiful garden.”", options: ["She", "has", "beautiful", "garden"], answer: 2, explanation: "Beautiful describes the noun garden." },
  { category: "Prepositions", question: "The keys are ___ my bag.", options: ["in", "on", "at", "from"], answer: 0, explanation: "Use in when something is inside a container." },
  { category: "Vocabulary", question: "Choose a synonym for “begin”.", options: ["Finish", "Start", "Forget", "Wait"], answer: 1, explanation: "Start and begin have similar meanings." }
];

const taskDefinitions = [
  { id: "task-sentences", label: "Learn five daily-use sentences", go: "sentences", time: "5 min" },
  { id: "task-vocabulary", label: "Discover a new vocabulary word", go: "vocabulary", time: "3 min" },
  { id: "task-speaking", label: "Practise a speaking topic aloud", go: "topics", time: "5 min" },
  { id: "task-quiz", label: "Take a quick English quiz", go: "quiz", time: "3 min" }
];

const totalLessons = sentences.length + conversations.length + topics.length + interviewQuestions.length + grammarLessons.length + vocabulary.length;
const storageKey = "speakwell-learning-v1";
let state = loadState();
let activeConversation = "At Home";
let quizIndex = 0;
let quizCorrect = 0;
let quizAnswered = false;
let toastTimer;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    return {
      completed: Array.isArray(saved.completed) ? saved.completed : [],
      favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
      taskDone: Array.isArray(saved.taskDone) ? saved.taskDone : [],
      scores: Array.isArray(saved.scores) ? saved.scores : []
    };
  } catch (error) {
    console.warn("Could not read saved learning progress.", error);
    return { completed: [], favorites: [], taskDone: [], scores: [] };
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch (error) {
    console.error("Could not save learning progress.", error);
    showToast("Progress could not be saved in this browser.");
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));
}

function lessonCard({ id, title, tag, english, telugu, example }) {
  const completed = state.completed.includes(id);
  const favorite = id.startsWith("sentence-") && state.favorites.includes(id);
  return `<article class="lesson-card">
    <div class="lesson-top"><div>${tag ? `<span class="lesson-tag">${escapeHtml(tag)}</span>` : ""}<h3 class="lesson-title">${escapeHtml(title)}</h3></div></div>
    ${english ? `<p class="lesson-text">${escapeHtml(english)}</p>` : ""}
    ${telugu ? `<p class="telugu-text" lang="te">${escapeHtml(telugu)}</p>` : ""}
    ${example ? `<p class="lesson-text example-line"><strong>Example:</strong> ${escapeHtml(example)}</p>` : ""}
    <div class="lesson-actions"><button class="mini-button" data-speak="${escapeHtml(english || title)}" aria-label="Listen to ${escapeHtml(english || title)}">◖)) Listen</button>
      ${id.startsWith("sentence-") ? `<button class="mini-button ${favorite ? "is-favorite" : ""}" data-favorite="${escapeHtml(id)}" aria-label="${favorite ? "Remove from" : "Add to"} favorites">${favorite ? "♥ Saved" : "♡ Save"}</button>` : ""}
      <button class="complete-button ${completed ? "completed" : ""}" data-complete="${escapeHtml(id)}">${completed ? "✓ Completed" : "Mark complete"}</button>
    </div>
  </article>`;
}

function renderDashboard() {
  const completed = state.completed.length;
  const percent = totalLessons ? Math.min(100, Math.round(completed / totalLessons * 100)) : 0;
  document.getElementById("totalLessons").textContent = totalLessons;
  document.getElementById("completedLessons").textContent = completed;
  document.getElementById("progressNumber").textContent = percent;
  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("summaryPercent").textContent = `${percent}%`;
  document.getElementById("chartRing").style.background = `conic-gradient(var(--purple) ${percent}%, #efedf5 ${percent}%)`;
  document.getElementById("summaryLessons").textContent = `${completed} ${completed === 1 ? "lesson" : "lessons"}`;
  document.getElementById("summaryQuizzes").textContent = state.scores.length ? `${state.scores.length} ${state.scores.length === 1 ? "quiz" : "quizzes"} completed` : "No quizzes yet";
  const best = state.scores.length ? Math.max(...state.scores) : null;
  document.getElementById("bestScore").textContent = best === null ? "—" : `${best}%`;
  document.getElementById("quizAttempts").textContent = state.scores.length ? `${state.scores.length} ${state.scores.length === 1 ? "quiz" : "quizzes"} completed` : "Take a quiz to track your score";
  document.getElementById("quizBestAside").textContent = best === null ? "—" : `${best}%`;
  document.getElementById("taskList").innerHTML = taskDefinitions.map(task => {
    const done = state.taskDone.includes(task.id);
    return `<div class="task-row ${done ? "done" : ""}" data-task="${task.id}" data-go="${task.go}" role="button" tabindex="0"><span class="task-check">${done ? "✓" : ""}</span><span class="task-name">${task.label}</span><span class="task-time">${done ? "Done" : task.time}</span></div>`;
  }).join("");
  document.getElementById("taskCount").textContent = `${taskDefinitions.filter(task => state.taskDone.includes(task.id)).length} of ${taskDefinitions.length}`;
}

function renderConversations() {
  const categories = [...new Set(conversations.map(item => item.category))];
  if (!categories.includes(activeConversation)) activeConversation = categories[0];
  document.getElementById("conversationCategories").innerHTML = categories.map(category => `<button class="category-pill ${activeConversation === category ? "active" : ""}" data-conversation-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("");
  const items = conversations.filter(item => item.category === activeConversation);
  document.getElementById("conversationContent").innerHTML = items.map(item => {
    const id = `conversation-${conversations.indexOf(item) + 1}`;
    const completed = state.completed.includes(id);
    return `<article class="lesson-card"><div class="lesson-top"><div><span class="lesson-tag">${escapeHtml(item.category)}</span><h3 class="lesson-title">${escapeHtml(item.title)}</h3></div></div>
      ${item.lines.map(line => `<div class="conversation-line"><span class="speaker">${escapeHtml(line[0])}</span><div><p class="lesson-text">${escapeHtml(line[1])}</p><p class="telugu-text" lang="te">${escapeHtml(line[2])}</p></div></div>`).join("")}
      <div class="lesson-actions"><button class="mini-button" data-speak="${escapeHtml(item.lines.map(line => `${line[0]} says, ${line[1]}`).join(". "))}">◖)) Listen</button>
      <button class="complete-button ${completed ? "completed" : ""}" data-complete="${id}">${completed ? "✓ Completed" : "Mark complete"}</button></div></article>`;
  }).join("");
}

function populateFilter(selectId, values) {
  const select = document.getElementById(selectId);
  values.forEach(value => select.add(new Option(value, value)));
}

function renderSentences() {
  const query = document.getElementById("sentenceSearch").value.trim().toLowerCase();
  const category = document.getElementById("sentenceCategory").value;
  const filtered = sentences.filter(item => (category === "All" || item.category === category) && `${item.english} ${item.telugu} ${item.example}`.toLowerCase().includes(query));
  document.getElementById("sentenceCount").textContent = `${filtered.length} of ${sentences.length} sentences`;
  document.getElementById("sentenceList").innerHTML = filtered.length ? filtered.map(item => lessonCard({ id: item.id, title: item.english, english: item.english, telugu: item.telugu, example: item.example, tag: item.category })).join("") : `<div class="empty-state">No sentences match your search. Try another word or category.</div>`;
}

function renderTopics() {
  document.getElementById("topicList").innerHTML = topics.map((topic, index) => lessonCard({ id: `topic-${index + 1}`, title: topic.title, tag: "Speaking topic", english: topic.paragraph, telugu: topic.meaning })).join("");
}

function renderInterview() {
  document.getElementById("interviewList").innerHTML = interviewQuestions.map((item, index) => lessonCard({ id: `interview-${index + 1}`, title: item[0], tag: index === 0 ? "Self introduction" : index < 5 ? "Common interview question" : "HR interview question", english: item[1], telugu: item[2] })).join("");
}

function renderGrammar() {
  document.getElementById("grammarList").innerHTML = grammarLessons.map((item, index) => lessonCard({ id: `grammar-${index + 1}`, title: item.title, tag: item.tag, english: item.text, telugu: item.meaning, example: item.example })).join("");
}

function renderVocabulary() {
  const query = document.getElementById("vocabularySearch").value.trim().toLowerCase();
  const category = document.getElementById("vocabularyCategory").value;
  const filtered = vocabulary.filter(item => (category === "All" || item.category === category) && `${item.word} ${item.meaning} ${item.example}`.toLowerCase().includes(query));
  document.getElementById("vocabularyCount").textContent = `${filtered.length} of ${vocabulary.length} words`;
  document.getElementById("vocabularyList").innerHTML = filtered.length ? filtered.map(item => {
    const completed = state.completed.includes(item.id);
    return `<article class="vocab-card"><div class="vocab-card-head"><h3 class="vocab-word">${escapeHtml(item.word)}</h3><span class="lesson-tag">${escapeHtml(item.category)}</span></div>
      <p class="vocab-meaning" lang="te">${escapeHtml(item.meaning)}</p><p class="vocab-example"><em>${escapeHtml(item.example)}</em></p>
      <div class="lesson-actions"><button class="mini-button" data-speak="${escapeHtml(item.word)}">◖)) Listen</button><button class="complete-button ${completed ? "completed" : ""}" data-complete="${item.id}">${completed ? "✓ Completed" : "Mark complete"}</button></div></article>`;
  }).join("") : `<div class="empty-state">No words found. Try a different search.</div>`;
}

function renderFavorites() {
  const favorites = state.favorites.map(id => sentences.find(item => item.id === id)).filter(Boolean);
  document.getElementById("favoriteList").innerHTML = favorites.length ? favorites.map(item => lessonCard({ id: item.id, title: item.english, english: item.english, telugu: item.telugu, example: item.example, tag: item.category })).join("") : `<div class="empty-state">No saved sentences yet. Use the ♡ Save button on a daily sentence to add it here.</div>`;
}

function renderQuiz() {
  const card = document.getElementById("quizCard");
  if (quizIndex >= quizQuestions.length) {
    const score = Math.round(quizCorrect / quizQuestions.length * 100);
    state.scores.push(score);
    saveState();
    renderDashboard();
    card.innerHTML = `<div class="quiz-result"><span class="lesson-tag">QUIZ COMPLETE</span><div class="result-ring">${score}%</div><h2>${score >= 80 ? "Excellent work!" : score >= 50 ? "Good effort!" : "Keep practising!"}</h2><p>You answered ${quizCorrect} out of ${quizQuestions.length} questions correctly.</p><button class="quiz-next" id="restartQuiz">Try again</button></div>`;
    return;
  }
  const item = quizQuestions[quizIndex];
  card.innerHTML = `<div class="quiz-progress-row"><span>Question ${quizIndex + 1} of ${quizQuestions.length}</span><span>${Math.round(quizIndex / quizQuestions.length * 100)}% completed</span></div>
    <div class="quiz-progress-track"><span style="width:${quizIndex / quizQuestions.length * 100}%"></span></div>
    <span class="quiz-category">${escapeHtml(item.category.toUpperCase())}</span><h2 class="quiz-question">${escapeHtml(item.question)}</h2>
    <div class="quiz-options">${item.options.map((option, index) => `<button class="quiz-option" data-answer="${index}"><span class="option-letter">${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}</button>`).join("")}</div>
    <div id="quizFeedback" aria-live="polite"></div>`;
}

function navigateTo(section) {
  const sectionEl = document.getElementById(`${section}-section`);
  if (!sectionEl) return;
  document.querySelectorAll(".page-section").forEach(element => element.classList.toggle("active", element === sectionEl));
  document.querySelectorAll(".nav-link").forEach(button => button.classList.toggle("active", button.dataset.section === section));
  const names = { dashboard: "Dashboard", conversations: "Conversations", sentences: "Daily sentences", topics: "Speaking topics", interview: "Interview practice", grammar: "Grammar", vocabulary: "Vocabulary", quiz: "Quick quiz", favorites: "Favorite sentences" };
  document.getElementById("currentPage").textContent = names[section] || "Dashboard";
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("menuToggle").setAttribute("aria-expanded", "false");
  if (section === "dashboard") renderDashboard();
  if (section === "conversations") renderConversations();
  if (section === "sentences") renderSentences();
  if (section === "topics") renderTopics();
  if (section === "interview") renderInterview();
  if (section === "grammar") renderGrammar();
  if (section === "vocabulary") renderVocabulary();
  if (section === "favorites") renderFavorites();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2300);
}

function speak(text) {
  if (!("speechSynthesis" in window)) {
    showToast("Text-to-speech is not available in this browser.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(voice => /^en(-|_)/i.test(voice.lang));
  if (englishVoice) utterance.voice = englishVoice;
  utterance.rate = 0.9;
  window.speechSynthesis.speak(utterance);
}

function refreshVisibleContent() {
  if (document.getElementById("sentences-section").classList.contains("active")) renderSentences();
  if (document.getElementById("vocabulary-section").classList.contains("active")) renderVocabulary();
  if (document.getElementById("favorites-section").classList.contains("active")) renderFavorites();
  renderDashboard();
}

function toggleComplete(id) {
  if (!id) return;
  if (state.completed.includes(id)) {
    state.completed = state.completed.filter(item => item !== id);
    showToast("Lesson marked as not completed.");
  } else {
    state.completed.push(id);
    showToast("Great work! Lesson completed.");
  }
  saveState();
  refreshVisibleContent();
  if (document.getElementById("conversations-section").classList.contains("active")) renderConversations();
  if (document.getElementById("topics-section").classList.contains("active")) renderTopics();
  if (document.getElementById("interview-section").classList.contains("active")) renderInterview();
  if (document.getElementById("grammar-section").classList.contains("active")) renderGrammar();
}

function toggleFavorite(id) {
  if (!id) return;
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter(item => item !== id);
    showToast("Removed from favorites.");
  } else {
    state.favorites.push(id);
    showToast("Sentence saved to favorites.");
  }
  saveState();
  refreshVisibleContent();
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-section]");
  if (nav) { navigateTo(nav.dataset.section); return; }
  const go = event.target.closest("[data-go]");
  if (go) {
    const taskId = go.dataset.task;
    if (taskId && !state.taskDone.includes(taskId)) {
      state.taskDone.push(taskId);
      saveState();
      renderDashboard();
    }
    navigateTo(go.dataset.go);
    return;
  }
  const category = event.target.closest("[data-conversation-category]");
  if (category) { activeConversation = category.dataset.conversationCategory; renderConversations(); return; }
  const speaker = event.target.closest("[data-speak]");
  if (speaker) { speak(speaker.dataset.speak); return; }
  const favorite = event.target.closest("[data-favorite]");
  if (favorite) { toggleFavorite(favorite.dataset.favorite); return; }
  const complete = event.target.closest("[data-complete]");
  if (complete) { toggleComplete(complete.dataset.complete); return; }
  const answer = event.target.closest("[data-answer]");
  if (answer && !quizAnswered) {
    const question = quizQuestions[quizIndex];
    const selected = Number(answer.dataset.answer);
    quizAnswered = true;
    if (selected === question.answer) quizCorrect++;
    document.querySelectorAll(".quiz-option").forEach((option, index) => {
      option.disabled = true;
      if (index === question.answer) option.classList.add("correct");
      if (index === selected && selected !== question.answer) option.classList.add("incorrect");
    });
    document.getElementById("quizFeedback").innerHTML = `<p class="quiz-feedback"><strong>${selected === question.answer ? "Correct!" : "Not quite."}</strong> ${escapeHtml(question.explanation)}</p><button class="quiz-next" id="nextQuestion">${quizIndex === quizQuestions.length - 1 ? "See my results" : "Next question →"}</button>`;
    return;
  }
  if (event.target.closest("#nextQuestion")) {
    quizIndex++;
    quizAnswered = false;
    renderQuiz();
    return;
  }
  if (event.target.closest("#restartQuiz")) {
    quizIndex = 0;
    quizCorrect = 0;
    quizAnswered = false;
    renderQuiz();
  }
});

document.addEventListener("keydown", event => {
  const task = event.target.closest("[data-task]");
  if (task && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    const taskId = task.dataset.task;
    if (!state.taskDone.includes(taskId)) {
      state.taskDone.push(taskId);
      saveState();
    }
    navigateTo(task.dataset.go);
  }
});

document.getElementById("sentenceSearch").addEventListener("input", renderSentences);
document.getElementById("sentenceCategory").addEventListener("change", renderSentences);
document.getElementById("vocabularySearch").addEventListener("input", renderVocabulary);
document.getElementById("vocabularyCategory").addEventListener("change", renderVocabulary);
document.getElementById("menuToggle").addEventListener("click", event => {
  const open = document.getElementById("sidebar").classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.getElementById("soundToggle").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) showToast("Speech is not supported in this browser.");
  else {
    const voices = window.speechSynthesis.getVoices();
    showToast(voices.some(voice => /^en(-|_)/i.test(voice.lang)) ? "English speech is ready. Use Listen on any sentence." : "Speech is ready; your browser will use its default voice.");
  }
});

const today = new Date();
const dateText = today.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
document.getElementById("todayLabel").textContent = dateText;
document.getElementById("welcomeDate").textContent = dateText;
populateFilter("sentenceCategory", [...new Set(sentences.map(item => item.category))].sort());
populateFilter("vocabularyCategory", [...new Set(vocabulary.map(item => item.category))].sort());
document.getElementById("sentenceCategory").value = "All";
document.getElementById("vocabularyCategory").value = "All";
renderDashboard();
renderConversations();
renderSentences();
renderTopics();
renderInterview();
renderGrammar();
renderVocabulary();
renderQuiz();