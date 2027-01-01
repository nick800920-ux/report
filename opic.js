(function () {
  "use strict";

  const topics = [
    {
      title: "기후 적응 재원과 지역사회 보호",
      intro: "UNEP의 2026년 적응 격차 보고서는 기후 위험에 대비하는 데 필요한 재원과 실제 지원 사이의 큰 차이를 다룹니다. 폭염·홍수 같은 위험에 대비하는 일이 왜 중요하고, 정부와 국제사회가 어떻게 취약한 지역사회를 도울 수 있을지 말해 보세요.",
      questions: [
        "Why should communities prepare for climate-related risks?",
        "Who should help pay for climate adaptation projects?",
        "What can local governments do to protect people from extreme weather?"
      ],
      idea: "폭염이나 홍수 같은 위험은 사람들의 생활과 안전에 영향을 줄 수 있습니다. 지역 정부는 경보와 대피 계획을 마련하고, 국제사회와 정부는 재난에 더 취약한 지역이 필요한 대비 시설을 갖추도록 도울 수 있습니다. 모든 곳에 똑같은 해결책을 적용하기보다 지역 상황을 고려해야 한다고 말해 보세요.",
      answer: "Communities need to prepare for climate-related risks, such as heat waves and floods. These events can affect people's health, homes, and daily routines. Local governments can share clear warnings and make emergency plans. I also think national governments and international organizations should help communities that do not have enough resources. For example, they can support safer buildings and better drainage systems. The needs are different in each place, so plans should fit the local community. Preparing early can help people stay safer.",
      vocab: [["climate-related risks", "기후 관련 위험"], ["share clear warnings", "명확한 경보를 알리다"], ["emergency plan", "비상 계획"], ["fit the local community", "지역사회에 맞다"]],
      links: [
        ["UNEP: 기후 적응 재원이 필요한 수준에 크게 못 미친다는 분석", "https://www.unep.org/en/news-and-stories/press-release/world-heads-overshoot-15degc-adaptation-too-slow", "UNEP 발표 · 2026-11-04"],
        ["UNEP: Adaptation Gap Report 2026 — Ready? Not", "https://www.unep.org/en/publications/report/adaptation-gap-report-2026", "보고서 원문 · 2026-11-04"],
        ["WHO: 기후변화와 건강 대응 우선순위 (COP31 브리핑)", "https://www.who.int/publications/m/item/who-at-cop31--climate-and-health-briefing-and-key-messages", "WHO 브리핑 · 2026-11-03"]
      ]
    },
    {
      title: "모두를 위한 안전하고 부담 가능한 주거",
      intro: "UN-Habitat의 2026 세계도시보고서는 주거비 부담, 안전한 집의 부족, 기후 위험을 서로 연결된 도시 과제로 다룹니다. 집은 잠자는 곳뿐 아니라 일자리·학교·대중교통과 가까운 생활 기반이기도 합니다. 도시가 기존 주민을 보호하면서 주거 환경을 개선하는 방법을 이야기해 보세요.",
      questions: ["Why is affordable housing important for a community?", "What makes a home and its neighborhood a good place to live?", "How can cities improve neighborhoods without pushing out local residents?"],
      idea: "집은 안전하게 쉴 공간이고 직장·학교·교통과 연결되어야 합니다. 지방정부는 임대주택과 기반시설을 늘리고, 동네를 개선할 때 기존 주민의 의견을 듣고 이주 부담을 줄일 수 있다고 말해 보세요. 나에게 중요한 조건 한 가지를 덧붙이면 답변이 자연스럽습니다.",
      answer: "I think everyone needs a safe and affordable place to live. A good home is not just a building; it should also be close to schools, jobs, and public transportation. When a neighborhood needs improvement, cities should listen to the people who already live there. They can add useful services and improve streets while keeping housing affordable. I would like to live in a quiet area with a small park nearby. In my opinion, a good neighborhood helps people feel safe and connected.",
      vocab: [["affordable housing", "부담 가능한 주거"], ["public transportation", "대중교통"], ["improve a neighborhood", "동네 환경을 개선하다"], ["feel connected", "유대감을 느끼다"]],
      links: [
        ["UN-Habitat: World Cities Day 2026 주거와 도시 재생", "https://unhabitat.org/news/02-nov-2026/world-cities-day-2026-highlights-people-centred-approaches-to-urban-regeneration", "UN-Habitat 발표 · 2026-11-02"],
        ["UN-Habitat: World Cities Report 2026 — The Global Housing Crisis", "https://unhabitat.org/sites/default/files/2026/05/wcr_2026.pdf", "보고서 원문 · 2026-05-19 발표"],
        ["UN-Habitat: World Habitat Day 2026, Adequate Housing for All", "https://unhabitat.org/news/05-oct-2026/world-habitat-day-2026-marked-with-call-for-adequate-housing-for-all", "UN-Habitat 발표 · 2026-10-05"]
      ]
    },
    {
      title: "디지털·경제 변화 속 사회적 포용",
      intro: "UN의 2026 세계사회보고서는 기술·경제 변화의 혜택에서 일자리, 교육, 인터넷 접근 등으로 소외되는 사람이 없도록 하는 사회적 포용을 다룹니다. 변화의 기회를 더 많은 사람이 누리려면 무엇이 필요한지 이야기해 보세요.",
      questions: ["Why is it important to include everyone in social and technological change?", "How can people gain the skills they need for new jobs?", "What can governments do to make digital services accessible to more people?"],
      idea: "새 기술과 산업 변화는 기회를 만들지만, 교육이나 인터넷을 이용하기 어려운 사람은 뒤처질 수 있습니다. 평생학습, 직업 훈련, 부담 가능한 인터넷과 기본 서비스를 예로 들고, 변화의 혜택을 넓게 나누는 것이 중요하다고 말해 보세요.",
      answer: "Technology is changing the way people work and learn. These changes can create new opportunities, but not everyone has the same access to education or the internet. I think governments and companies should offer affordable digital services and practical job training. Schools and community centers can also help people learn new skills. For example, a short computer class may help someone feel more confident at work. In my opinion, progress is better when more people can take part in it.",
      vocab: [["social inclusion", "사회적 포용"], ["access to education", "교육 접근성"], ["job training", "직업 훈련"], ["take part in", "~에 참여하다"]],
      links: [
        ["UN DESA: 세계사회보고서 2026 — 사회적 포용의 새로운 경제학", "https://desapublications.un.org/publications/world-social-report-2026-new-economics-social-inclusion-making-transformations-work", "보고서 원문 · 2026년 10월 발행"],
        ["UN: 사회적 포용이 변화를 모두에게 작동하게 하는 방법", "https://www.un.org/en/desa/a-new-economics-of-social-inclusion-transformations-that-work-for-all", "UN DESA 설명 · 2026-11-02"],
        ["UN: 배제의 비용 증가를 경고한 세계사회보고서 발표", "https://www.un.org/ht/node/249090", "UN 보도자료 · 2026-10-15"]
      ]
    },
    {
      title: "해상 운송비와 생활물가",
      intro: "IEA는 10월 21일 원유 운송비 상승이 소비자가 부담하는 연료비에도 영향을 줄 수 있다고 분석했습니다. 물건이 멀리서 오는 비용과 일상 가격을 연결해 말해 보세요.",
      questions: ["Why do shipping costs affect the prices we pay?", "How do higher fuel prices affect your daily life?", "What can people and businesses do when transport costs rise?"],
      idea: "배나 트럭으로 물건을 옮기는 비용이 오르면 기업의 비용도 늘어 가격에 일부 반영될 수 있습니다. 단정적으로 모든 물건의 가격이 오른다고 말하기보다, 생활 속에서 느끼는 교통비·장보기 부담과 가능한 대응을 예로 드세요.",
      answer: "Many products travel a long way before they reach our stores. If shipping and fuel costs rise, businesses may have to pay more to move them. Some of that cost can reach consumers. I notice changes most when I buy groceries or fill up my car. I cannot control global shipping costs, but I can compare prices and plan my shopping more carefully. I also think companies should explain major price changes clearly.",
      vocab: [["shipping costs", "운송비"], ["reach consumers", "소비자에게 전가되다"], ["compare prices", "가격을 비교하다"], ["fill up my car", "차에 기름을 넣다"]],
      links: [
        ["IEA: 운송비 상승이 유가·소비자에게 미치는 영향", "https://www.iea.org/commentaries/the-soaring-cost-of-shipping-is-lifting-the-price-of-oil-for-consumers", "IEA 분석 · 2026-10-21"],
        ["OECD: 해상 운송비와 수입·소비자물가", "https://www.oecd.org/en/publications/the-impact-of-container-shipping-costs-on-import-and-consumer-prices_957f0c0c-en.html", "OECD 연구 · 2025-08-05"],
        ["IMF: 공급망 지연과 소비자물가", "https://www.imf.org/en/publications/wp/issues/2026/02/13/from-ports-to-prices-the-inflationary-effects-of-global-supply-chain-disruptions-573975", "IMF 연구 · 2026-02-13"]
      ]
    },
    {
      title: "AI 시대에 필요한 직장 기술",
      intro: "AI가 일부 업무를 빠르게 처리하면서 직장에서 필요한 기술도 달라지고 있습니다. AI가 모든 일자리를 곧바로 없앤다고 단정하기보다, 어떤 업무와 역량이 바뀌는지 이야기해 보세요.",
      questions: ["How is AI changing the way people work?", "What skills will workers need in the age of AI?", "Should companies help employees learn to use AI tools?"],
      idea: "AI는 반복 업무를 줄일 수 있지만, 결과를 확인하고 사람들과 협업하는 능력은 여전히 중요합니다. 회사가 직원에게 도구 사용과 정보 검증을 배울 기회를 제공해야 합니다.",
      answer: "AI is changing many tasks at work. It can summarize documents and help people finish routine work faster. However, I do not think we should trust every answer it gives. Workers still need to check facts, solve problems, and communicate with others. Companies should offer practical training so employees can use AI with confidence. In my view, the most important skill is learning how to work with new tools while keeping human judgment.",
      vocab: [["routine work", "반복적인 업무"], ["check facts", "사실을 확인하다"], ["practical training", "실무 교육"], ["human judgment", "사람의 판단"]],
      links: [
        ["ILO: 생성형 AI가 일자리·생산성·업무 방식에 미치는 영향", "https://www.ilo.org/publications/impact-genai-jobs-productivity-and-work-organization-review-empirical", "ILO 연구 요약 · 2026-06-01"],
        ["ILO: AI 시대에 달라지는 직장 기술", "https://www.ilo.org/publications/changing-landscape-skills-age-ai", "ILO 보고서 · 2026-08-13"],
        ["OECD: 국가별 직업 기술 부족 지도", "https://www.oecd.org/en/publications/mapping-skill-shortages-in-oecd-countries_735f9485-en.html", "OECD 보고서 · 2026-10-14"]
      ]
    },
    {
      title: "어린이를 위한 AI 대화 친구와 안전 규칙",
      intro: "어린이가 AI 챗봇과 친구처럼 대화하는 일이 늘면서, 도움이 되는 점과 안전을 위한 규칙을 어떻게 균형 있게 마련할지가 논의되고 있습니다. 뉴욕주는 미성년자와 대화하는 AI 동반자 기능에 관한 법을 통과시켰고, 2027년 1월 시행 예정입니다.",
      questions: ["What are some benefits of AI chatbots for children?", "What risks should parents think about?", "Should there be clear rules for AI chatbots that talk to children?"],
      idea: "AI 챗봇은 질문에 답하거나 공부를 도울 수 있지만, 아이가 실제 사람과의 대화를 줄이거나 잘못된 조언을 믿을 위험도 있습니다. 부모와 개발자, 정부가 연령에 맞는 보호 규칙을 마련하고 아이가 도움이 필요할 때 믿을 만한 어른에게 말하도록 해야 합니다.",
      answer: "AI chatbots can be useful for children. They can answer simple questions and help with homework. However, children may believe everything a chatbot says, even when it is wrong. They may also spend too much time talking to it instead of talking to people around them. I think parents should know how their children use these tools. Companies should make clear safety rules and protect children. AI can be helpful, but it should not replace real-life relationships or trusted adults.",
      vocab: [["AI companion", "AI 대화 친구·동반자"], ["safety rules", "안전 규칙"], ["real-life relationships", "실제 사람과의 관계"], ["trusted adult", "믿을 만한 어른"]],
      links: [
        ["AP: 뉴욕주, 어린이와 대화하는 AI 챗봇 안전 규칙 제정", "https://apnews.com/article/03a4e090a7df1532838a5cb6f93a23ba", "AP 보도 · 2026-10-28"],
        ["뉴욕주 상원: 미성년자 AI 동반자 챗봇 안전 법안", "https://www.nysenate.gov/legislation/bills/2025/S9051", "법안·주지사 서명 상태 · 2026-10-30 확인"],
        ["Nature Human Behaviour: AI 동반자와 심리적 안녕에 관한 연구", "https://www.nature.com/articles/s41562-026-02516-2", "학술 연구 · 2026-08-04"],
        ["Brookings: AI 동반자 챗봇의 공중보건 관점", "https://www.brookings.edu/articles/from-bans-to-recalls-a-public-health-framework-for-ai-companion-bots/", "정책 분석 · 2026-05-22"]
      ]
    },
    {
      title: "도시의 기후 대응과 건강",
      intro: "WHO의 COP31 브리핑은 기후변화가 건강에 이미 영향을 주고 있으며, 보건 체계의 회복력과 지역의 대비가 중요하다고 설명합니다. 도시가 그늘·녹지·걷기 좋은 길과 폭염 안내를 통해 주민 건강을 지키는 방법을 생각해 보세요.",
      questions: ["How can cities protect people's health during hot weather?", "Why are parks and public transportation important in a healthy city?", "What should local governments do to prepare for extreme weather?"],
      idea: "폭염과 이상기후가 건강에 미칠 수 있다는 점을 짧게 소개하고, 그늘과 녹지, 안전한 보행로, 알기 쉬운 경보 같은 실천을 예로 듭니다. 도시별 상황은 다르므로 한 가지 해결책이 모든 곳에 맞는다고 단정하지 않습니다.",
      answer: "Climate change can affect people's health, especially during very hot weather. I think cities should make it easier for people to stay safe. They can plant more trees, provide shaded places to rest, and share clear warnings before a heat wave. Good public transportation is also helpful because people may not need to walk long distances in the heat. In my neighborhood, I would like to see more shade near bus stops. Small local changes can make daily life safer and more comfortable.",
      vocab: [["heat wave", "폭염"], ["shaded places", "그늘진 장소"], ["share clear warnings", "명확한 경보를 알리다"], ["stay safe", "안전을 지키다"]],
      links: [
        ["WHO: COP31 기후·건강 브리핑", "https://www.who.int/publications/m/item/who-at-cop31--climate-and-health-briefing-and-key-messages", "WHO 브리핑 · 2026-11-03"],
        ["WHO: 도시의 기후·건강 행동 약속", "https://www.who.int/europe/news/item/07-10-2026-more-than-100-city-leaders-sign-cork-call-to-action-on-climate-and-health", "WHO 뉴스 · 2026-10-07"],
        ["WHO: 2026 Lancet Countdown 기후·건강 보고서 요약", "https://www.who.int/malaysia/news/detail-global/28-10-2026-climate-change-is-a-growing-health-emergency--lancet-countdown-warns", "WHO 보고서 소개 · 2026-10-28"]
      ]
    }
  ];

  const everydayTopics = [
    {
      title: "집에서 보내는 저녁",
      intro: "집의 분위기와 평일 저녁에 하는 일을 편하게 묘사해 보세요.",
      questions: ["What do you usually do at home after work?", "Describe your favorite place in your home.", "Tell me about a relaxing evening you had recently."],
      idea: "퇴근 후 쉬는 장소를 먼저 소개하고, 최근 어느 날 무엇을 했는지와 왜 좋았는지를 덧붙입니다.",
      answer: "After work, I usually have dinner with my family and relax in the living room. It is not a big room, but it feels warm and comfortable. Last Friday, we watched a baseball game together. We ordered some food and talked about the players. I was tired at first, but I felt much better by the end of the evening. That is why I like spending quiet time at home.",
      vocab: [["relax in the living room", "거실에서 쉬다"], ["feel comfortable", "편안하게 느끼다"], ["at first", "처음에는"], ["by the end of the evening", "저녁이 끝날 무렵"]],
      query: "family time at home evening relaxation"
    },
    {
      title: "좋아하는 식당",
      intro: "자주 가는 식당을 떠올리고 위치와 분위기, 즐겨 먹는 메뉴, 최근 방문에서 있었던 작은 일을 순서대로 말해 보세요. 특별한 사건보다 익숙한 경험을 또렷하게 설명하는 연습입니다.",
      questions: ["Describe a restaurant you like to visit.", "What do you usually order there, and why?", "Tell me about a recent time you ate there."],
      idea: "식당이 어디에 있고 어떤 분위기인지 말한 뒤, 늘 고르는 메뉴와 최근 방문 한 가지를 소개합니다. 기다렸던 일이나 가족과 나눈 대화처럼 쉬운 세부사항과 기분으로 마무리하세요.",
      answer: "I often go to a small Korean restaurant near my home with my family. It is casual and usually quite busy in the evening. I normally order grilled fish with rice and side dishes because it is simple and tasty. Last weekend, we went there after a walk. We had to wait for a table, so we talked about our day. The food came warm, and everyone enjoyed the meal. I like this restaurant because it feels comfortable and I know what to expect.",
      vocab: [["casual", "편안하고 격식 없는"], ["side dishes", "반찬"], ["wait for a table", "자리가 나기를 기다리다"], ["know what to expect", "무엇을 기대할지 알다"]],
      links: [
        ["CUH NHS: Eating out and takeaways", "https://www.cuh.nhs.uk/patient-information/eating-out-takeaways-and-alcohol/", "식당·포장 음식 관련 영어 읽을거리 · Cambridge University Hospitals NHS"],
        ["ACTFL: OPIc 공식 시험 안내", "https://www.actfl.org/assessments/postsecondary-assessments/oral-proficiency-interview-computer-opic", "말하기 시험 형식·평가 안내"]
      ]
    },
    {
      title: "동네 카페에서 쉬기",
      intro: "집이나 직장 근처에서 가 본 카페를 떠올리고, 분위기와 자주 고르는 음료, 최근 방문 때의 기분을 쉬운 문장으로 말해 보세요.",
      questions: ["Describe a café you like to visit.", "What do you usually order there?", "Tell me about a recent visit to a café."],
      idea: "카페의 위치와 조용하거나 활기찬 분위기를 묘사하고, 자주 마시는 음료와 함께 간 사람을 말합니다. 최근 방문에서 나눈 대화나 잠깐 쉬었던 경험과 기분을 덧붙이면 됩니다.",
      answer: "There is a small café near my home that I like. It is quiet in the afternoon, and the staff are friendly. I usually order an iced Americano, but sometimes I get a piece of cake too. Last Sunday, I went there with a family member after lunch. We talked about our week and stayed for about an hour. I felt relaxed when we left. I like this café because it is an easy place to take a short break.",
      vocab: [["near my home", "집 근처에"], ["order a drink", "음료를 주문하다"], ["take a short break", "잠깐 쉬다"], ["feel relaxed", "편안한 기분이 들다"]],
      links: [
        ["British Council LearnEnglish: 카페에서 주문하기", "https://learnenglish.britishcouncil.org/free-resources/listening/a1/ordering-cafe", "카페 주문 표현·쉬운 영어 연습"],
        ["British Council LearnEnglish: 친구에게 보내는 문자", "https://learnenglish.britishcouncil.org/free-resources/reading/a1/text-messages-friend", "카페에서 친구를 만나는 일상 대화 읽기"]
      ]
    },
    {
      title: "가족과 공원에 간 날",
      intro: "주말에 공원에 간 평범한 경험을 장소·활동·작은 사건·느낌 순서로 말해 보세요.",
      questions: ["Describe a park you often visit with your family.", "What do you usually do there?", "Tell me about a recent visit to that park."],
      idea: "공원이 집에서 얼마나 가까운지 소개합니다. 산책하거나 아이와 놀았던 최근 하루를 이야기하고, 그 시간이 왜 좋았는지 한 문장으로 마무리하세요.",
      answer: "There is a small park about ten minutes from my home. I often go there with my family on weekends. We usually walk along the path and sit on a bench for a while. Last Sunday, we brought a ball and played together. It was a little windy, so the ball rolled away once, and we all ran after it. We laughed a lot. I like this park because we can enjoy time together without making a big plan.",
      vocab: [["ten minutes from my home", "집에서 10분 거리"], ["walk along the path", "길을 따라 걷다"], ["roll away", "굴러가 버리다"], ["without making a big plan", "큰 계획 없이"]],
      links: [
        ["NHS: 걷기를 생활에 더하는 방법", "https://www.nhs.uk/live-well/exercise/walking-for-health/", "쉬운 영어 읽기 자료 · NHS"],
        ["ACTFL: OPIc 시험 형식과 평가 안내", "https://www.actfl.org/assessments/postsecondary-assessments/oral-proficiency-interview-computer-opic", "공식 시험 안내 · ACTFL"]
      ]
    },
    {
      title: "영화관에 간 날",
      intro: "영화를 보러 간 장소와 함께한 사람, 기억에 남는 장면과 기분을 쉬운 말로 이야기해 보세요.",
      questions: ["Do you enjoy watching movies at a theater?", "Tell me about the last time you went to a movie theater.", "What made that movie experience memorable?"],
      idea: "영화관 분위기를 한두 문장으로 묘사한 뒤, 최근 방문에서 있었던 작은 일과 느낀 점을 말합니다. 영화 줄거리 전체를 설명할 필요는 없습니다.",
      answer: "I like going to the movie theater because the big screen makes the movie more exciting. Last Saturday, I went with a friend to see a comedy. We arrived early, bought popcorn, and found our seats. The theater was quite crowded, but we had a good view. One funny scene made everyone laugh, and I felt relaxed after a busy week. I still watch movies at home, but going to the theater feels like a special outing.",
      vocab: [["big screen", "큰 화면"], ["arrive early", "일찍 도착하다"], ["have a good view", "잘 보이는 자리에 앉다"], ["special outing", "특별한 외출"]],
      query: "movie theater experience cinema family leisure"
    },
    {
      title: "아침에 하는 일과 준비",
      intro: "평소 아침에 하는 일을 순서대로 소개하고, 최근 달라진 점이나 기억에 남는 아침을 한 가지 덧붙여 보세요.",
      questions: ["What do you usually do in the morning?", "What is the busiest part of your morning?", "Tell me about a morning when something unexpected happened."],
      idea: "일어나는 시간과 준비 순서를 말하고, 아침에 있었던 작은 사건과 그때의 기분으로 마무리하면 편하게 답할 수 있습니다.",
      answer: "On weekdays, I usually get up around seven. First, I wash up and get dressed. Then I have a quick breakfast and check the weather before leaving home. A few days ago, I could not find my keys, so I had to look around the living room. They were in my jacket pocket. I felt relieved and left on time. My mornings are usually simple, and having a small routine helps me feel ready for the day.",
      vocab: [["get up", "일어나다"], ["get dressed", "옷을 입다"], ["look around", "주위를 둘러보다·찾아보다"], ["feel ready for the day", "하루를 시작할 준비가 되다"]],
      query: "morning routine daily habits breakfast"
    },
    {
      title: "가족과 공원에 간 날",
      intro: "자주 가는 공원의 모습과 가족과 함께한 평범한 하루를 떠올려 보세요. 실제 경험에 맞게 사람·활동·작은 사건을 바꿔 말하면 자연스럽습니다.",
      questions: ["Describe a park you often visit with your family.", "What do you usually do there?", "Tell me about a recent visit to that park."],
      idea: "공원이 집에서 얼마나 가까운지와 분위기를 소개한 뒤, 가족과 산책하거나 쉬었던 실제 경험 한 가지, 그때의 기분을 덧붙입니다.",
      answer: "There is a small park near my home, and I sometimes go there with my family on weekends. We usually walk along the path and sit on a bench for a while. Last Sunday, we took a short walk and talked about our week. The weather was nice, so we stayed longer than we planned. I felt relaxed after spending time outside with my family. I like this park because it is simple, peaceful, and close to home.",
      vocab: [["near my home", "집 근처에"], ["walk along the path", "길을 따라 걷다"], ["stay longer than planned", "예정보다 오래 머물다"], ["feel relaxed", "편안한 기분이 들다"]],
      links: [
        ["NHS: 건강을 위한 걷기", "https://www.nhs.uk/live-well/exercise/walking-for-health/", "걷기와 일상 활동에 관한 영어 읽을거리"],
        ["ACTFL: OPIc 시험 안내", "https://www.actfl.org/assessments/postsecondary-assessments/oral-proficiency-interview-computer-opic", "시험 형식·평가 안내"]
      ]
    }
  ];

  // Daily brief: replace only these two compact entries on the morning run.
  const daily = {
    current: {
      title: "가족 행사에서 기억에 남는 순간",
      intro: "가족 행사에서 기억에 남는 순간을 장소·사람·작은 사건과 함께 묘사해 보세요. 특정 실제 출제문제가 아닌 AL 연습 예시입니다.",
      questions: ["Describe a family event you remember well. What happened, and why was it special to you?"],
      idea: "행사와 모인 사람들을 소개하고, 기억에 남는 작은 장면과 그때의 기분을 구체적으로 말한 뒤 지금도 소중하게 느끼는 이유로 마무리합니다.",
      answer: "One family event I still remember clearly was my parents' anniversary dinner a few years ago. We had booked a small private room at a restaurant near our home, and I had promised to bring an old photo album. I thought the evening would be a simple meal, but I had not expected everyone to get so emotional. While we were waiting for the food, my sister opened the album and found a picture of my parents when they were young. The room was softly lit, and the sound of people chatting outside made our little space feel warm and private. My father started telling us how they had first met, and my mother kept correcting the details with a smile. I was a little embarrassed when they showed a childhood picture of me, but soon we were all laughing. Then the restaurant surprised us with a small cake because my sister had mentioned the anniversary when she made the reservation. We had not planned anything fancy, yet that unexpected gesture made the night feel special. Looking back, I learned that meaningful family moments do not need elaborate plans; paying attention to one another is what makes them memorable.",
      vocab: [["a private room", "별실·개인 공간"], ["while we were waiting", "우리가 기다리는 동안"], ["correct the details", "세부 내용을 바로잡다"], ["an unexpected gesture", "뜻밖의 배려"], ["elaborate plans", "정교하고 거창한 계획"]]
    },
    life: {
      title: "빨래방에서 세탁기 사용하기",
      intro: "동네 빨래방에서 세탁기 사용법과 세제 위치를 묻는 쉬운 생활 영어 대화입니다.",
      questions: ["You are at a laundromat for the first time. Ask someone how to use a washing machine and where to find detergent."],
      idea: "처음 왔다고 말하고 세탁기 작동법과 세제를 찾는 곳을 차례로 물어봅니다.",
      answer: "A: Excuse me, could you help me for a moment?\nB: Sure. What do you need?\nA: It's my first time here. How do I use this washing machine?\nB: Put your clothes in, choose a cycle, and pay at the kiosk.\nA: Thanks. Where can I get detergent?\nB: There's a vending machine next to the dryers.\nA: Great. Do I need to bring my own bag?\nB: No, you can fold your clothes on that table.\nA: Perfect. I appreciate your help.\nB: No problem. Let me know if you have any trouble.",
      vocab: [["It's my first time here.", "제가 여기 처음 왔어요."], ["choose a cycle", "세탁 코스를 선택하다"], ["I appreciate your help.", "도와주셔서 고마워요."]]
    }
  };
  const parts = new Intl.DateTimeFormat("en-CA", {timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"}).formatToParts(new Date());
  const datePart = name => Number(parts.find(part => part.type === name).value);
  const today = Math.round((Date.UTC(datePart("year"), datePart("month") - 1, datePart("day")) - Date.UTC(2026, 9, 22)) / 86400000);
  const indexForDay = day => ((day % topics.length) + topics.length) % topics.length;
  const dateForDay = day => new Intl.DateTimeFormat("ko-KR", {timeZone: "Asia/Seoul", year: "numeric", month: "long", day: "numeric", weekday: "long"}).format(new Date(Date.UTC(2026, 9, 22 + day, 12)));
  const dateKeyForDay = day => new Date(Date.UTC(2026, 9, 22 + day, 12)).toISOString().slice(0, 10);
  // Full topic pairs, keyed by the date they were shown.
  const dailyHistory = {
    "2027-01-02": {"current":{"title":"음악을 듣는 방식의 변화","intro":"과거와 현재를 비교하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["How has the way you listen to music changed over the years? Compare your past habits with what you do now."],"idea":"예전의 앨범 감상 → 현재의 이동 중 감상 → 편리함과 아쉬움 비교","answer":"When I was younger, I used to buy CDs and listen to entire albums in my room. These days, I mostly stream music on my phone while commuting. It's much easier to discover new artists now, but I sometimes miss reading album booklets. One thing hasn't changed, though: I still play my favorite songs when I need a break. For me, music is less about the device and more about how it makes me feel.","vocab":[["used to","예전에는 ~하곤 했다"],["entire albums","앨범 전체"],["while commuting","출퇴근하면서"],["One thing hasn't changed","한 가지는 변하지 않았다"]],"tips":[{"expression":"I used to buy CDs","reason":"지금과 다른 과거 습관을 비교 질문의 시작으로 제시하세요.","example":"I used to listen to the radio before school.","translation":"예전에는 등교 전에 라디오를 듣곤 했어요."},{"expression":"These days, I mostly stream music","reason":"과거에서 현재로 전환하고 mostly로 주된 습관을 설명하세요.","example":"These days, I mostly listen to music on the bus.","translation":"요즘에는 주로 버스에서 음악을 들어요."},{"expression":"but I sometimes miss reading album booklets","reason":"편리해진 점만 나열하지 않고 예전에 대한 아쉬움을 덧붙입니다. miss 뒤에는 동사-ing를 써요.","example":"Streaming is convenient, but I miss visiting record stores.","translation":"스트리밍은 편리하지만 음반 가게에 가던 때가 그리워요."},{"expression":"One thing hasn't changed, though","reason":"차이점 다음에 변하지 않은 공통점을 제시해 비교를 정리하세요.","example":"One thing hasn't changed, though: I still enjoy quiet songs at night.","translation":"하지만 한 가지는 변하지 않았어요. 여전히 밤에는 잔잔한 노래를 좋아해요."}]},"life":{"title":"이탈리아 기차역에서 승강장 확인하기","intro":"역 직원에게 열차와 승강장을 묻는 10줄 연습 대화입니다. 승강장 번호는 가상이며 실제 전광판을 확인하세요.","questions":["Ask a station employee where to board your train to Florence."],"idea":"표 보여주기 → 승강장 확인 → 변경 가능성 → 이동 방향","answer":"Traveler: Excuse me. Is this the train ticket for Florence?\nStaff: Yes. May I check the train number?\nTraveler: Of course. Which platform should we go to?\nStaff: The board currently says platform five.\nTraveler: Could the platform change?\nStaff: Yes. Please check the board again before boarding.\nTraveler: Thank you. Where is the lift?\nStaff: Go straight and turn left.\nTraveler: Great. We have two large suitcases.\nStaff: Take your time and keep your bags with you.","vocab":[["Which platform?","어느 승강장인가요?"],["before boarding","탑승 전에"],["Where is the lift?","엘리베이터는 어디인가요?"]]}},
    "2027-01-01": {"current":{"title":"가구 배송 시간 변경 요청","intro":"전화 역할극 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["You ordered a sofa, but you cannot be home at the scheduled delivery time. Call the store, explain the problem, and ask about other arrangements."],"idea":"주문 언급 → 일정 충돌 설명 → 대체 시간·비용 문의 → 변경 확인","answer":"Hello, I'm calling about my sofa delivery scheduled for Friday morning. Unfortunately, my work schedule has changed, so nobody will be home then. Would it be possible to move the delivery to Saturday afternoon? If that isn't available, could you offer an evening slot next week? Also, is there a fee for changing the date? Once we agree on a new time, could you send me a confirmation by text? Thanks for your help.","vocab":[["scheduled for","~로 예정된"],["Would it be possible to…?","~할 수 있을까요?"],["an evening slot","저녁 시간대"],["a confirmation by text","문자 확인 안내"]],"tips":[{"expression":"I'm calling about…","reason":"전화 목적을 첫 문장에서 바로 밝히세요.","example":"I'm calling about the sofa I ordered last week.","translation":"지난주 주문한 소파 때문에 전화했습니다."},{"expression":"Unfortunately, my work schedule has changed,…","reason":"현재 일정에 영향을 주는 변화를 현재완료로 설명하고 이유를 덧붙입니다.","example":"Unfortunately, my work schedule has changed, so I need a different delivery time.","translation":"안타깝게도 근무 일정이 바뀌어서 다른 배송 시간이 필요합니다."},{"expression":"Would it be possible to…?","reason":"상대에게 정중하게 일정 변경을 요청할 때 좋습니다.","example":"Would it be possible to deliver it after six?","translation":"6시 이후에 배송해 주실 수 있을까요?"},{"expression":"If that isn't available,…","reason":"첫 번째 요청이 불가능할 때 사용할 대안을 제시하세요.","example":"If that isn't available, could we arrange delivery for Monday?","translation":"그 시간이 안 되면 월요일 배송으로 정할 수 있을까요?"},{"expression":"Once we agree on a new time,…","reason":"일정 합의 후 필요한 확인 절차를 덧붙여 실제 통화처럼 마무리합니다.","example":"Once we agree on a new time, please send me the details by text.","translation":"새 시간을 정하면 세부 사항을 문자로 보내 주세요."}]},"life":{"title":"이탈리아 호텔에서 짐 보관 부탁하기","intro":"체크아웃 후 짐을 맡기는 10줄 연습 대화입니다. 실제 보관 조건은 숙소에 확인하세요.","questions":["Ask a hotel receptionist to store your bags after checkout."],"idea":"보관 가능 여부 → 찾을 시각 → 비용 → 보관증 확인","answer":"Guest: We're checking out. Could you store our bags?\nReceptionist: Yes. When will you collect them?\nGuest: Around four this afternoon.\nReceptionist: That's fine. How many bags do you have?\nGuest: Three. Is there a charge?\nReceptionist: No, it's free for our guests.\nGuest: Great. Do we need a receipt?\nReceptionist: Yes. Please keep this luggage tag.\nGuest: Thank you. We'll be back by four.\nReceptionist: You're welcome. Enjoy your afternoon!","vocab":[["store our bags","짐을 보관하다"],["collect them","짐을 찾다"],["luggage tag","짐 보관표"]]}},
    "2026-12-31": {"current":{"title":"새해 목표를 끝까지 지킨 경험","intro":"과거 경험을 설명하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["Tell me about a personal goal you worked toward. What difficulties did you face, and how did you keep going?"],"idea":"목표 → 어려움 → 방법 조정 → 결과와 배운 점","answer":"Last January, I decided to walk every evening, but I kept making excuses after work. Instead of giving up, I started with just ten minutes around my apartment. My children sometimes joined me, which made it feel less like exercise and more like family time. By spring, walking had become part of my routine. I didn't achieve anything dramatic, but I learned that small, realistic steps work better for me than ambitious plans.","vocab":[["keep making excuses","계속 핑계를 대다"],["instead of giving up","포기하는 대신"],["part of my routine","일상의 일부"],["small, realistic steps","작고 현실적인 실천"]],"tips":[{"expression":"I kept making excuses","reason":"단순히 바빴다고 하기보다 반복해서 실천하지 못했던 행동을 설명합니다. keep 뒤에는 동사-ing를 씁니다.","example":"I kept putting off my evening walk because I felt tired.","translation":"피곤해서 저녁 산책을 계속 미뤘습니다."},{"expression":"Instead of giving up, I started with…","reason":"어려움 이후 어떻게 대처했는지 이어 줍니다. 큰 목표를 작게 조정한 과정에 어울립니다.","example":"Instead of giving up, I started with a five-minute walk.","translation":"포기하는 대신 5분 산책부터 시작했습니다."},{"expression":"less like exercise and more like family time","reason":"less like A and more like B로 경험의 의미가 어떻게 달라졌는지 구체적으로 비교합니다.","example":"It felt less like a workout and more like a chance to talk.","translation":"운동보다는 대화할 기회처럼 느껴졌습니다."},{"expression":"By spring, walking had become part of my routine.","reason":"과거의 특정 시점까지 변화가 자리 잡았음을 had become으로 표현합니다.","example":"By March, our short walks had become a daily habit.","translation":"3월에는 짧은 산책이 매일의 습관으로 자리 잡았습니다."},{"expression":"small, realistic steps work better for me","reason":"목표 달성 여부만 말하지 않고 자신에게 맞는 방법을 배웠다는 느낌으로 마무리합니다.","example":"I realized that a simple routine works better for me than a strict schedule.","translation":"엄격한 시간표보다 단순한 습관이 저에게 더 잘 맞는다는 것을 깨달았습니다."}]},"life":{"title":"이탈리아 식당에 전화로 예약하기","intro":"식당 직원과 전화로 나누는 10줄 연습 대화입니다. 예약 가능 여부는 가상 예시입니다.","questions":["Call a restaurant in Italy to book a table for your family."],"idea":"인원·시간 요청 → 가능한 시간 확인 → 이름 전달 → 예약 재확인","answer":"Guest: Hello, I'd like to book a table for four tonight.\nStaff: Certainly. What time would you like?\nGuest: Is seven o'clock available?\nStaff: We have a table at seven thirty.\nGuest: That works for us. We have two children.\nStaff: No problem. May I have your name?\nGuest: It's Kim. Could we have a quiet table?\nStaff: I'll note your request, but I can't guarantee it.\nGuest: Thank you. That's four people at seven thirty, right?\nStaff: That's correct. See you tonight.","vocab":[["book a table for four","4인석을 예약하다"],["That works for us.","저희는 그 시간이 괜찮아요."],["I'll note your request.","요청 사항을 적어두겠습니다."]]}},
    "2026-12-30": {"current":{"title":"동네 서점 묘사하기","intro":"장소 묘사형 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["Describe a bookstore you like visiting. What does it look like, and what makes it special to you?"],"idea":"위치 → 공간과 감각 묘사 → 평소 행동 → 좋아하는 이유","answer":"There's a tiny bookstore tucked away on a quiet street near my office. Wooden shelves reach almost to the ceiling, and the smell of coffee fills the room. I usually stop by after work and browse the travel section. The owner remembers my interests and often recommends something unexpected. Unlike shopping online, visiting this store feels personal. Even a short visit helps me clear my head before I go home.","vocab":[["tucked away","눈에 잘 띄지 않는 곳에 자리한"],["reach almost to the ceiling","거의 천장까지 닿다"],["browse the travel section","여행 코너를 둘러보다"],["clear my head","머리를 식히다"]],"tips":[{"expression":"tucked away on a quiet street","reason":"단순히 near my office라고 끝내지 않고 조용하고 숨은 듯한 위치를 설명합니다.","example":"My favorite café is tucked away behind a flower shop.","translation":"제가 좋아하는 카페는 꽃집 뒤편에 아늑하게 자리하고 있습니다."},{"expression":"the smell of coffee fills the room","reason":"눈에 보이는 모습 외에 향기를 더하면 공간이 생생해집니다.","example":"The smell of fresh bread fills the little shop.","translation":"갓 구운 빵 냄새가 작은 가게에 가득합니다."},{"expression":"Unlike shopping online,…","reason":"다른 경험과 짧게 대비해 이 장소만의 장점을 설명합니다.","example":"Unlike ordering online, shopping here lets me ask for advice.","translation":"온라인 주문과 달리 여기서 쇼핑하면 조언을 구할 수 있습니다."},{"expression":"helps me clear my head","reason":"좋다는 평가 대신 방문 후 마음에 생기는 변화를 말합니다.","example":"Browsing books for a few minutes helps me clear my head.","translation":"몇 분간 책을 둘러보면 머리를 식히는 데 도움이 됩니다."}]},"life":{"title":"이탈리아 박물관에서 사진 촬영 규칙 묻기","intro":"박물관 직원과 나누는 10줄 연습 대화입니다. 규칙은 가상 예시이며 실제 전시실 안내가 우선입니다.","questions":["Ask a museum employee whether you can take photos and use a flash."],"idea":"촬영 가능 여부 → 플래시·영상 → 예외 구역 확인","answer":"Visitor: Excuse me, can I take photos here?\nStaff: Yes, but please turn off your flash.\nVisitor: Of course. Are videos allowed too?\nStaff: Not in this exhibition, I'm afraid.\nVisitor: Is it okay to use my phone camera?\nStaff: Yes, photos without flash are fine.\nVisitor: Are there any rooms where photos are forbidden?\nStaff: Yes. Please check the signs at each entrance.\nVisitor: Thanks. I'll look for the signs.\nStaff: You're welcome. Enjoy your visit!","vocab":[["turn off your flash","플래시를 끄다"],["Are videos allowed?","동영상 촬영이 가능한가요?"],["check the signs","안내 표지판을 확인하다"]]}},
    "2026-12-29": {"current":{"title":"집에서 요리하는 습관의 변화","intro":"과거와 현재를 비교하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["How have your cooking habits changed over the years? Compare what you used to do with what you do now."],"idea":"예전 간편식 → 가족과 요리 → 구체적인 장면 → 변화의 의미","answer":"I used to rely on instant noodles whenever I felt hungry. Cooking seemed like too much trouble after work. These days, however, I prepare simple dinners with my children on weekends. Last Sunday, we made pasta, and my daughter carefully stirred the sauce while I chopped vegetables. Our kitchen got messy, but we laughed a lot. Although ordering food is easier, cooking together gives us a chance to talk and spend meaningful time together.","vocab":[["used to rely on","예전에는 ~에 의존했다"],["too much trouble","너무 번거로운 일"],["while I chopped vegetables","내가 채소를 써는 동안"],["gives us a chance to","우리에게 ~할 기회를 준다"]],"tips":[{"expression":"I used to rely on…","reason":"지금과 다른 과거의 반복적인 습관을 소개할 때 씁니다.","example":"I used to rely on frozen meals when I lived alone.","translation":"혼자 살 때는 냉동식품에 의존하곤 했어요."},{"expression":"These days, however,…","reason":"과거에서 현재로 바뀌는 지점을 분명하게 연결합니다.","example":"These days, however, I enjoy making soup from scratch.","translation":"하지만 요즘에는 재료부터 직접 수프를 만드는 것을 즐겨요."},{"expression":"while I chopped vegetables","reason":"가족이 동시에 한 행동을 넣으면 함께 요리하는 장면이 구체적입니다.","example":"My son washed the tomatoes while I boiled the pasta.","translation":"제가 파스타를 삶는 동안 아들이 토마토를 씻었어요."},{"expression":"Although ordering food is easier,…","reason":"배달의 장점을 인정한 뒤 요리의 개인적인 가치를 대비해 보세요.","example":"Although eating out is convenient, cooking at home feels more personal.","translation":"외식이 편리하기는 하지만 집에서 요리하면 더 정성이 느껴져요."},{"expression":"gives us a chance to…","reason":"습관이 바뀌어 얻은 좋은 점을 구체적인 행동으로 마무리합니다.","example":"Preparing dinner gives us a chance to share stories about our week.","translation":"저녁을 준비하면서 한 주 동안 있었던 일을 나눌 기회가 생겨요."}]},"life":{"title":"이탈리아 호텔에서 짐 보관 부탁하기","intro":"체크아웃 후 기차 출발 전까지 짐을 맡기는 10줄 연습 대화입니다.","questions":["Ask the hotel staff to store your bags after checkout."],"idea":"짐 보관 요청 → 수령 시간 → 보관증 확인","answer":"Guest: We're checking out. Could you keep our bags for a few hours?\nStaff: Certainly. How many bags do you have?\nGuest: Three suitcases and one backpack.\nStaff: What time will you collect them?\nGuest: Around one o'clock, before our train leaves.\nStaff: That's fine. Please take this luggage tag.\nGuest: Do I need to show it when I return?\nStaff: Yes, please bring it to the front desk.\nGuest: Thank you. Is there a charge?\nStaff: No, it's free for our guests.","vocab":[["keep our bags","우리 짐을 보관하다"],["collect them","그것들을 찾다"],["luggage tag","수하물 보관표"]]}},
    "2026-12-28": {"current":{"title":"이웃의 도움으로 잃어버린 물건을 찾은 경험","intro":"과거 경험을 이야기하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["Tell me about a time when a neighbor helped you. What happened, and how did you feel?"],"idea":"잃어버린 물건 → 이웃의 연락 → 도움받은 상황 → 감사와 변화","answer":"Last month, I left my umbrella on a bus during a heavy rainstorm. I was worried because it was a gift from my daughter. That evening, my neighbor called and said she had found it near our bus stop. She recognized the small yellow ribbon on the handle. I thanked her and brought her some homemade cookies. Since then, we have stopped to chat more often. That small favor brought us closer.","vocab":[["a gift from my daughter","딸에게 받은 선물"],["recognized the small yellow ribbon","작은 노란 리본을 알아봤다"],["Since then","그 이후로"],["brought us closer","우리 사이를 더 가깝게 했다"]],"tips":[{"expression":"I was worried because…","reason":"물건을 잃어버린 감정과 그 이유를 연결하면 경험의 개인적인 의미가 드러납니다.","example":"I was upset because the scarf was a gift from my mother.","translation":"그 목도리가 어머니의 선물이어서 속상했습니다."},{"expression":"She had found it…","reason":"이웃이 전화하기 전에 이미 발견한 일이므로 had found로 사건 순서를 분명히 할 수 있습니다.","example":"He called and said he had found my keys in the elevator.","translation":"그가 전화해서 엘리베이터에서 제 열쇠를 찾았다고 말했습니다."},{"expression":"the small yellow ribbon on the handle","reason":"색깔·위치처럼 눈에 보이는 단서를 넣으면 이웃이 어떻게 알아봤는지 구체적으로 설명됩니다.","example":"She recognized the blue sticker on my water bottle.","translation":"그녀는 제 물병에 붙은 파란 스티커를 알아봤습니다."},{"expression":"Since then, we have…","reason":"과거 사건 이후 지금까지 이어진 변화를 마무리에 넣으세요. since then 뒤 현재완료가 자연스럽습니다.","example":"Since then, we have helped each other with small errands.","translation":"그 이후로 우리는 서로 소소한 심부름을 도와왔습니다."}]},"life":{"title":"이탈리아 기차에서 큰 가방 보관하기","intro":"열차 직원에게 짐 보관 위치를 묻는 10줄 연습 대화입니다. 실제 보관 공간은 열차마다 다릅니다.","questions":["Ask a train attendant where to put your suitcase."],"idea":"가방 보관 위치 → 좌석 근처 공간 → 통로 확인","answer":"Traveler: Excuse me, where can I put this suitcase?\nAttendant: There is a luggage rack near the door.\nTraveler: Is there any space near our seats?\nAttendant: Small bags can go under your seat.\nTraveler: This suitcase is quite large.\nAttendant: Please use the rack by the entrance.\nTraveler: Can I leave it in the aisle for a moment?\nAttendant: Please keep the aisle clear.\nTraveler: Okay. I'll move it now. Thank you.\nAttendant: You're welcome.","vocab":[["luggage rack","짐 선반"],["under your seat","좌석 아래에"],["keep the aisle clear","통로를 비워 두다"]]}},
    "2026-12-27": {"current":{"title":"체육관에 전화로 체험 수업 문의하기","intro":"전화 역할극 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["You want to try a fitness class at a local gym. Call the gym and ask three questions about joining a trial class."],"idea":"전화 인사 → 문의 목적 → 시간·초보자 참여·비용 질문 → 확인 요청","answer":"Hi, I'm calling to ask about your trial fitness classes. I've been looking for a way to exercise after work, and your gym is close to my office. What time do your evening classes start? Also, are the classes suitable for someone who hasn't exercised in a while? Finally, how much does a trial session cost? Could you send me the details by text? Thanks for your help. I really appreciate it.","vocab":[["I'm calling to ask about","~을 문의하려고 전화했습니다"],["suitable for","~에게 적합한"],["in a while","한동안"],["a trial session","체험 수업"]],"tips":[{"expression":"I'm calling to ask about","reason":"전화 역할극에서는 문의 목적을 먼저 밝혀 실제 통화처럼 시작하세요.","example":"Hi, I'm calling to ask about your weekend swimming lessons.","translation":"안녕하세요, 주말 수영 수업을 문의하려고 전화했습니다."},{"expression":"I've been looking for a way to","reason":"현재완료진행형으로 최근 계속 고민한 목적을 짧게 설명하면 질문의 배경이 자연스럽습니다.","example":"I've been looking for a way to stay active during winter.","translation":"겨울에도 활동적으로 지낼 방법을 찾고 있었어요."},{"expression":"What time do your evening classes start?","reason":"시간을 묻는 질문은 What time + do + 주어 + 동사 순서를 지키세요.","example":"What time do your beginner classes finish?","translation":"초보자 수업은 몇 시에 끝나나요?"},{"expression":"suitable for someone who hasn't exercised in a while","reason":"초보자라고만 말하기보다 현재 상태를 설명해 적합한 수업인지 물어보세요.","example":"Is this class suitable for someone who has never tried yoga?","translation":"이 수업은 요가를 한 번도 해보지 않은 사람에게 적합한가요?"},{"expression":"Could you send me the details by text?","reason":"질문 후 안내 내용을 문자로 요청하면 통화 마무리가 실용적입니다.","example":"Could you send me the schedule by text?","translation":"시간표를 문자로 보내 주실 수 있나요?"}]},"life":{"title":"이탈리아 식당에서 계산서 나누어 결제하기","intro":"현금과 카드로 나누어 결제할 수 있는지 묻는 10줄 연습 대화입니다. 실제 결제 방식은 식당에 확인하세요.","questions":["Ask to pay part of your restaurant bill in cash and the rest by card."],"idea":"계산서 요청 → 분할 결제 문의 → 현금 금액 → 잔액 확인 → 영수증 요청","answer":"Guest: Could we have the bill, please?\nWaiter: Of course. Here you are.\nGuest: Can we pay partly in cash and partly by card?\nWaiter: Yes. How much would you like to pay in cash?\nGuest: Twenty euros, please.\nWaiter: Certainly. The rest is thirty euros.\nGuest: I'll pay the rest by card.\nWaiter: Please tap your card here.\nGuest: Could I have a receipt as well?\nWaiter: Of course. Thank you, and have a lovely evening!","vocab":[["partly in cash","일부는 현금으로"],["the rest","나머지 금액"],["a receipt","영수증"]]}},
    "2026-12-26": {"current":{"title":"평일 저녁의 휴식 습관","intro":"평소 일과와 이유를 설명하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["What do you usually do to relax after work? Describe your evening routine and explain why you enjoy it."],"idea":"퇴근 후 상태 → 가족과 하는 일 → 조용한 마무리 → 일상의 의미","answer":"After work, I usually put my phone away and spend some time with my children. We talk about our day while setting the table, which helps me switch off from work. Once dinner is over, I take a short walk around the neighborhood. If it is too cold, I stretch at home instead. It is nothing exciting, but this simple routine clears my head and helps me sleep better.","vocab":[["put my phone away","휴대폰을 치워 두다"],["switch off from work","일 생각에서 벗어나다"],["Once dinner is over","저녁 식사가 끝나면"],["clears my head","머리를 맑게 해 준다"]],"tips":[{"expression":"put my phone away","reason":"휴식한다는 말 대신 구체적인 첫 행동을 말하면 일과를 쉽게 떠올릴 수 있습니다.","example":"I put my phone away so I can focus on my family.","translation":"가족에게 집중할 수 있도록 휴대폰을 치워 둡니다."},{"expression":"which helps me switch off from work","reason":"앞서 말한 행동이 주는 효과를 which로 이어 보세요. 단순한 행동 나열을 줄여 줍니다.","example":"We chat over dinner, which helps me switch off from work.","translation":"저희는 저녁을 먹으며 이야기하는데, 그러면 일 생각에서 벗어나는 데 도움이 됩니다."},{"expression":"Once dinner is over","reason":"일과의 순서를 설명할 때 then을 반복하는 대신 '~가 끝나면'으로 연결하세요.","example":"Once dinner is over, I go outside for a short walk.","translation":"저녁 식사가 끝나면 잠깐 산책하러 나갑니다."},{"expression":"If it is too cold,… instead","reason":"평소 일과에 조건과 대안을 더하면 실제 생활에 가까운 설명이 됩니다.","example":"If it is raining, I do some light exercise indoors instead.","translation":"비가 오면 대신 실내에서 가벼운 운동을 합니다."},{"expression":"this simple routine clears my head","reason":"좋다는 평가 대신 자신에게 미치는 구체적인 효과로 마무리하세요.","example":"This simple routine clears my head after a busy day.","translation":"이 소박한 습관은 바쁜 하루를 보낸 뒤 머리를 맑게 해 줍니다."}]},"life":{"title":"이탈리아 호텔에 짐 보관 요청하기","intro":"체크아웃 후 짐 보관과 찾는 시간을 확인하는 10줄 연습 대화입니다. 실제 보관 조건은 호텔마다 다릅니다.","questions":["Ask the hotel receptionist to store your bags after checkout."],"idea":"보관 가능 여부 → 짐 개수 → 수령 시간 → 보관증 확인","answer":"Guest: We're checking out. Could you store our bags?\nReceptionist: Certainly. How many bags do you have?\nGuest: Two suitcases and a backpack.\nReceptionist: What time will you collect them?\nGuest: Around four this afternoon. Is that okay?\nReceptionist: Yes. Please keep this luggage tag.\nGuest: Should I show it when I come back?\nReceptionist: Yes, please bring it to the front desk.\nGuest: Thank you. That makes our last day easier.\nReceptionist: You're welcome. Enjoy your afternoon!","vocab":[["store our bags","짐을 보관하다"],["collect them","그것들을 찾다"],["luggage tag","짐 보관표"]]}},
    "2026-12-25": {"current":{"title":"잘못 배달된 물건을 해결한 경험","intro":"문제 발생과 해결 과정을 설명하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["Tell me about a time when something you ordered arrived incorrectly. What happened, and how did you resolve the problem?"],"idea":"주문한 물건 → 잘못 온 물건 → 문의와 해결 → 느낀 점","answer":"Last month, I ordered a blue backpack for my son, but a red one arrived instead. I felt frustrated because he needed it for a school trip. Rather than sending an angry message, I took a photo and explained the mistake politely. The seller offered an exchange and arranged a pickup the next morning. Luckily, the replacement arrived before the trip. The experience taught me that staying calm can make solving problems much easier.","vocab":[["a red one arrived instead","대신 빨간 것이 도착했다"],["Rather than sending an angry message","화난 메시지를 보내는 대신"],["arranged a pickup","수거 일정을 잡았다"],["the replacement","교환품"]],"tips":[{"expression":"but a red one arrived instead","reason":"주문과 실제 결과를 but와 instead로 대비하면 문제를 바로 전달할 수 있습니다. one은 앞서 말한 물건을 대신합니다.","example":"I ordered a large suitcase, but a small one arrived instead.","translation":"큰 여행 가방을 주문했는데 대신 작은 것이 도착했어요."},{"expression":"I felt frustrated because…","reason":"감정 뒤에 이유를 붙여 문제가 왜 중요했는지 설명하세요.","example":"I felt frustrated because I needed the backpack by Friday.","translation":"금요일까지 배낭이 필요했기 때문에 답답했어요."},{"expression":"Rather than sending an angry message","reason":"rather than 뒤에 행동을 넣어 하지 않은 행동과 선택한 대처를 대비하세요.","example":"Rather than arguing, I calmly asked for an exchange.","translation":"따지는 대신 차분하게 교환을 요청했어요."},{"expression":"arranged a pickup the next morning","reason":"어떻게 해결됐는지 구체적인 행동과 시점을 함께 말하면 사건의 흐름이 분명해집니다.","example":"The seller arranged a pickup and sent me a tracking number.","translation":"판매자가 수거를 예약하고 운송장 번호를 보내줬어요."},{"expression":"staying calm can make solving problems much easier","reason":"사건의 결과를 자신이 배운 점으로 연결하는 마무리 표현입니다.","example":"I learned that explaining the problem clearly can save everyone time.","translation":"문제를 명확히 설명하면 모두의 시간을 아낄 수 있다는 것을 배웠어요."}]},"life":{"title":"이탈리아 호텔에서 짐을 맡기기","intro":"체크아웃 후 짐 보관을 요청하는 10줄 연습 대화입니다. 실제 호텔 서비스는 확인해야 합니다.","questions":["Ask the hotel receptionist to store your bags after checkout."],"idea":"체크아웃 → 짐 보관 요청 → 찾을 시간 → 보관증 확인","answer":"Guest: Hello. We'd like to check out, please.\nReceptionist: Of course. How was your stay?\nGuest: It was lovely. Could we leave our bags here?\nReceptionist: Yes. What time will you collect them?\nGuest: Around four this afternoon.\nReceptionist: That's fine. How many bags do you have?\nGuest: Three suitcases and one backpack.\nReceptionist: Here's your luggage tag. Please keep it.\nGuest: Thank you. Should we show this when we return?\nReceptionist: Yes, please. Enjoy your afternoon!","vocab":[["leave our bags here","여기에 짐을 맡기다"],["collect them","짐을 찾다"],["luggage tag","짐 보관표"]]}},
    "2026-12-24": {"current":{"title":"예전과 달라진 가족의 연말 모임","intro":"과거와 현재의 모임을 비교하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["How have your family gatherings changed over the years? Compare what you used to do with what you do now."],"idea":"예전 모임 → 현재 변화 → 바뀐 이유 → 여전히 중요한 것","answer":"When I was younger, our family gatherings were noisy events with lots of relatives and homemade food. My cousins and I would play until midnight while the adults talked. These days, we usually meet in a restaurant because everyone has a busy schedule. I sometimes miss those long evenings, but eating out means nobody has to spend hours cooking. Although the setting has changed, catching up with my family still makes me feel connected.","vocab":[["would play until midnight","자정까지 놀곤 했다"],["a busy schedule","바쁜 일정"],["catching up with my family","가족과 밀린 이야기를 나누기"],["feel connected","유대감을 느끼다"]],"tips":[{"expression":"When I was younger","reason":"과거와 현재를 비교할 때 먼저 기준 시기를 제시하세요.","example":"When I was younger, we always gathered at my grandparents' house.","translation":"어렸을 때 우리는 항상 조부모님 댁에 모였어요."},{"expression":"My cousins and I would play until midnight","reason":"would와 동사원형으로 과거 반복 행동을 표현하세요. 과거 상태보다는 행동에 사용합니다.","example":"After dinner, we would play board games together.","translation":"저녁을 먹고 나면 함께 보드게임을 하곤 했어요."},{"expression":"eating out means nobody has to spend hours cooking","reason":"변화의 장점을 구체적인 결과로 설명하세요. spend 시간 cooking처럼 동사-ing를 연결합니다.","example":"Meeting at a restaurant means my parents can relax too.","translation":"식당에서 만나면 부모님도 쉴 수 있다는 뜻이에요."},{"expression":"Although the setting has changed","reason":"달라진 점과 변하지 않은 가치를 대비하며 마무리하세요.","example":"Although our gatherings are shorter now, they still bring us closer.","translation":"지금은 모임이 짧아졌지만 여전히 서로 더 가까워지게 해줘요."},{"expression":"makes me feel connected","reason":"좋다는 평가 대신 가족 모임이 주는 구체적인 감정을 말하세요.","example":"Sharing old stories makes me feel connected to my relatives.","translation":"옛이야기를 나누면 친척들과 유대감을 느껴요."}]},"life":{"title":"이탈리아 카페에서 포장 주문하기","intro":"카페에서 아침 음식을 포장하는 10줄 연습 대화입니다. 가격과 서비스는 가상 예시입니다.","questions":["Order breakfast to take away at a café in Italy."],"idea":"음료·빵 주문 → 포장 여부 → 우유 종류 → 결제","answer":"Customer: Good morning. Two cappuccinos and two croissants, please.\nBarista: Certainly. Will you have them here?\nCustomer: Could we take them away?\nBarista: Of course. Anything else?\nCustomer: Do you have hot chocolate for children?\nBarista: Yes. Would you like two small cups?\nCustomer: Yes, please. Can one be made with oat milk?\nBarista: Sure. That will be eighteen euros altogether.\nCustomer: Here is my card. Could we have some napkins?\nBarista: Certainly. Your order will be ready shortly.","vocab":[["take them away","포장해 가다"],["oat milk","귀리 우유"],["some napkins","냅킨 몇 장"]]}},
    "2026-12-23": {"current":{"title":"자주 가는 동네 공원 묘사하기","intro":"장소의 특징과 개인적인 의미를 설명하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["Describe a park you often visit. What does it look like, and what do you enjoy doing there?"],"idea":"위치 → 풍경 → 가족과 하는 활동 → 좋아하는 이유","answer":"There's a small park within walking distance of my apartment. A narrow path winds around a pond, and tall trees provide shade in summer. I often take my children there after dinner. While they ride their scooters, I walk slowly and enjoy the fresh air. What makes it special is how peaceful it feels despite the nearby traffic. Even a short visit helps me clear my head before another busy day.","vocab":[["within walking distance","걸어서 갈 수 있는 거리의"],["winds around a pond","연못 둘레로 구불구불 이어지다"],["despite the nearby traffic","근처 차량 통행에도 불구하고"],["clear my head","머리를 식히다"]],"tips":[{"expression":"within walking distance of my apartment","reason":"near보다 실제 이동 거리를 쉽게 떠올리게 합니다. 집에서 가까운 장소를 소개할 때 사용하세요.","example":"The park is within walking distance of my children's school.","translation":"그 공원은 아이들 학교에서 걸어서 갈 수 있는 거리에 있어요."},{"expression":"A narrow path winds around a pond","reason":"길의 모양과 주변 풍경을 구체적으로 묘사합니다. 단순히 예쁜 공원이라고 말하는 대신 장면을 보여주세요.","example":"A narrow path winds through the trees toward a playground.","translation":"좁은 길이 나무 사이로 구불구불 이어져 놀이터로 향해요."},{"expression":"While they ride their scooters, I walk slowly","reason":"동시에 하는 서로 다른 활동을 연결하면 가족의 일상이 자연스럽게 그려집니다.","example":"While my children play, I relax on a bench nearby.","translation":"아이들이 노는 동안 저는 근처 벤치에서 쉬어요."},{"expression":"how peaceful it feels despite the nearby traffic","reason":"despite 뒤에 명사구를 넣어 주변 소음과 공원의 평온함을 대비하세요.","example":"It feels surprisingly quiet despite its busy location.","translation":"번잡한 위치에도 불구하고 놀랄 만큼 조용하게 느껴져요."},{"expression":"helps me clear my head","reason":"I like it에서 끝내지 말고 그 장소가 자신에게 주는 효과를 설명하세요.","example":"Walking by the pond helps me clear my head after work.","translation":"퇴근 후 연못 옆을 걸으면 머리를 식히는 데 도움이 돼요."}]},"life":{"title":"이탈리아 약국에서 물집용 밴드 찾기","intro":"많이 걸은 뒤 약국에서 물집용 밴드를 구매하는 10줄 연습 대화입니다. 실제 가격·재고 안내는 아닙니다.","questions":["Ask a pharmacist in Italy for blister plasters."],"idea":"필요한 물건 → 위치 → 크기 → 결제 확인","answer":"Traveler: Hello. Do you have blister plasters?\nPharmacist: Yes, they're on this shelf.\nTraveler: I've been walking a lot today.\nPharmacist: Would you like a small pack?\nTraveler: Yes, please. Are there different sizes?\nPharmacist: This pack has several sizes.\nTraveler: Great. How much is it?\nPharmacist: It's six euros.\nTraveler: Can I pay by card?\nPharmacist: Of course. Please tap your card here.","vocab":[["blister plasters","물집용 밴드"],["different sizes","여러 크기"],["tap your card","카드를 갖다 대다"]]}},
    "2026-12-22": {"current":{"title":"요리하다 실수를 해결한 경험","intro":"예상치 못한 문제와 해결 과정을 말하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["Tell me about a time something went wrong while you were cooking. What happened, and how did you handle it?"],"idea":"요리 계획 → 실수와 감정 → 대안 선택 → 결과","answer":"Last weekend, I tried making pasta for my family, but I accidentally added too much salt to the sauce. I felt embarrassed because everyone was already waiting at the table. Rather than starting over, I added some tomatoes and a little water. My daughter helped me taste it until we got the balance right. In the end, dinner was surprisingly good, and fixing the mistake together became the best part of our evening.","vocab":[["accidentally added","실수로 넣었다"],["Rather than starting over","처음부터 다시 하는 대신"],["get the balance right","균형을 맞추다"],["In the end","결국"]],"tips":[{"expression":"I accidentally added too much salt","reason":"실수한 행동을 구체적으로 말하세요. accidentally는 의도하지 않은 행동을 설명합니다.","example":"I accidentally left the bread in the oven too long.","translation":"실수로 빵을 오븐에 너무 오래 두었어요."},{"expression":"I felt embarrassed because…","reason":"감정 뒤에 이유를 덧붙이면 당시 상황이 이해되기 쉽습니다.","example":"I felt embarrassed because it was my first time cooking for guests.","translation":"손님을 위해 처음 요리하는 자리여서 당황했어요."},{"expression":"Rather than starting over,…","reason":"포기하거나 다시 시작하는 대신 선택한 해결책을 이어 말하세요.","example":"Rather than throwing it away, I turned it into soup.","translation":"버리는 대신 수프로 만들었어요."},{"expression":"until we got the balance right","reason":"until로 조정을 언제까지 했는지 보여주면 해결 과정이 구체적입니다.","example":"We added a little water until the sauce tasted right.","translation":"소스 맛이 적당해질 때까지 물을 조금 넣었어요."},{"expression":"became the best part of our evening","reason":"실수가 좋은 기억으로 바뀐 개인적 의미를 마무리에 담으세요.","example":"Cooking together became the best part of our weekend.","translation":"함께 요리한 것이 주말의 가장 좋은 순간이 되었어요."}]},"life":{"title":"이탈리아 박물관에서 재입장 문의하기","intro":"박물관 직원에게 외출·재입장을 묻는 10줄 가상 대화입니다. 실제 재입장 규정은 해당 시설에 확인하세요.","questions":["Ask a museum staff member whether you can leave for lunch and come back."],"idea":"재입장 가능 여부 → 식사 장소 → 이용 방법 확인","answer":"Visitor: Excuse me, can we leave for lunch and come back?\nStaff: I'm sorry, this ticket allows only one entry.\nVisitor: Is there a café inside the museum?\nStaff: Yes, there's one on the second floor.\nVisitor: Can we take our children there?\nStaff: Of course. You can use the lift over there.\nVisitor: Do we need to show our tickets again?\nStaff: Please keep them with you, just in case.\nVisitor: Thank you. We'll have lunch inside, then.\nStaff: You're welcome. Enjoy your visit.","vocab":[["come back","다시 돌아오다"],["only one entry","한 번만 입장"],["just in case","혹시 모르니"]]}},
    "2026-12-21": {"current":{"title":"식당 예약 시간을 바꾸는 전화","intro":"예약 변경을 요청하고 대안을 협의하는 AL 전화 역할극 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["You have a dinner reservation, but you will arrive late. Call the restaurant, explain the problem, and suggest an alternative."],"idea":"인사·예약 확인 → 지연 이유 → 시간 변경 요청 → 대안과 최종 확인","answer":"Hello, I'm calling about my dinner reservation for four at six tonight. Unfortunately, my train has been delayed, so we probably won't arrive until seven. Would it be possible to move our booking back an hour? If seven isn't available, we could come at seven thirty instead. We'd prefer to sit together because we're bringing our children. Thank you for checking. Just to confirm, our new reservation is for seven thirty, right?","vocab":[["I'm calling about…","~에 관해 전화드렸습니다"],["move our booking back an hour","예약을 한 시간 늦추다"],["If seven isn't available,…","7시가 불가능하다면"],["Just to confirm,…","확인차 여쭤보면"]],"tips":[{"expression":"I'm calling about my dinner reservation","reason":"전화하는 목적을 먼저 밝히고 인원과 원래 시간을 덧붙이세요.","example":"I'm calling about my reservation for two at eight.","translation":"8시 두 명 예약에 관해 전화드렸습니다."},{"expression":"my train has been delayed","reason":"현재 도착에 영향을 주는 지연을 현재완료 수동태로 설명합니다.","example":"My flight has been delayed, so I'll arrive later than expected.","translation":"비행기가 지연되어 예상보다 늦게 도착할 예정입니다."},{"expression":"Would it be possible to…?","reason":"변경 요청을 정중한 질문으로 말하세요.","example":"Would it be possible to move our reservation to tomorrow?","translation":"예약을 내일로 변경할 수 있을까요?"},{"expression":"If seven isn't available, we could…","reason":"첫 요청이 어렵다면 가능한 대안을 조건문으로 제시하세요.","example":"If an indoor table isn't available, we could sit outside.","translation":"실내 자리가 없다면 밖에 앉아도 괜찮습니다."},{"expression":"Just to confirm,…","reason":"통화를 끝내기 전에 합의한 내용을 확인합니다. 상대의 긴 대사를 대신 읽을 필요는 없습니다.","example":"Just to confirm, the booking is now for four people at seven thirty, right?","translation":"확인하자면 이제 네 명, 7시 30분 예약이 맞죠?"}]},"life":{"title":"이탈리아 기차에서 짐 놓는 곳 묻기","intro":"기차 안에서 여행 가방 보관 위치를 묻는 10줄 연습 대화입니다. 실제 보관 공간은 열차마다 다릅니다.","questions":["Ask a train staff member where to put your family's luggage."],"idea":"큰 가방 위치 → 좌석 위 공간 → 통로 확보 → 귀중품 보관","answer":"Traveler: Excuse me, where can we put these suitcases?\nStaff: There is a luggage rack near the door.\nTraveler: Can we put this small bag above our seats?\nStaff: Yes, if it fits safely.\nTraveler: Should we keep the aisle clear?\nStaff: Yes, please don't leave bags in the aisle.\nTraveler: Can I keep my backpack under my seat?\nStaff: Yes, as long as it doesn't block anyone.\nTraveler: Thank you. I'll keep our passports with me.\nStaff: That's a good idea. Enjoy your journey!","vocab":[["luggage rack","짐 보관 선반"],["keep the aisle clear","통로를 비워 두다"],["as long as…","~하는 한"]]}},
    "2026-12-20": {"current":{"title":"옷을 사는 방법의 변화","intro":"과거와 현재의 쇼핑 습관을 비교하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["How has the way you shop for clothes changed over the years?"],"idea":"과거 매장 방문 → 현재 온라인 쇼핑 → 불편했던 경험 → 보완하는 습관","answer":"When I was younger, I usually bought clothes at a department store with my friends. We tried things on and often had lunch afterward. These days, I mostly shop online because it saves time. However, choosing the right size can be tricky. Last month, I ordered a jacket that looked great but felt too tight. Now I check the measurements carefully, and I still visit stores when buying something expensive.","vocab":[["try things on","옷을 입어 보다"],["saves time","시간을 절약하다"],["can be tricky","까다로울 수 있다"],["check the measurements","치수를 확인하다"]],"tips":[{"expression":"When I was younger, I usually…","reason":"과거의 반복적인 습관을 소개할 때 사용하세요. 뒤에는 과거형을 연결합니다.","example":"When I was younger, I usually went shopping with my sister.","translation":"어렸을 때는 주로 여동생과 쇼핑하러 갔습니다."},{"expression":"These days, I mostly…","reason":"과거와 대비되는 현재 습관을 자연스럽게 시작합니다.","example":"These days, I mostly order clothes on my phone.","translation":"요즘에는 주로 휴대폰으로 옷을 주문합니다."},{"expression":"However, choosing the right size can be tricky.","reason":"편리함만 말하지 말고 단점을 덧붙이면 비교가 구체적입니다.","example":"However, judging the fabric from a photo can be tricky.","translation":"하지만 사진으로 옷감을 판단하는 것은 까다로울 수 있습니다."},{"expression":"looked great but felt too tight","reason":"겉모습과 실제 착용감을 대비하여 경험을 생생하게 설명합니다.","example":"The shoes looked stylish but felt uncomfortable.","translation":"신발은 멋져 보였지만 신으니 불편했습니다."},{"expression":"Now I check the measurements carefully","reason":"불편한 경험에서 배운 점으로 답변을 마무리하세요.","example":"Now I read customer reviews before placing an order.","translation":"이제는 주문하기 전에 구매 후기를 읽습니다."}]},"life":{"title":"이탈리아 호텔에서 짐 보관 요청하기","intro":"체크아웃 후 짐을 맡기는 10줄 연습 대화입니다. 실제 호텔 서비스 조건은 별도 확인하세요.","questions":["Ask the hotel receptionist to store your luggage after checkout."],"idea":"짐 보관 요청 → 수령 시간 → 보관증 → 귀중품 확인","answer":"Guest: We're checking out. Could you store our bags?\nReceptionist: Of course. How many bags do you have?\nGuest: Two suitcases and one backpack.\nReceptionist: What time will you collect them?\nGuest: Around four this afternoon.\nReceptionist: That's fine. Here is your luggage tag.\nGuest: Should I keep this until we return?\nReceptionist: Yes, please show it when collecting your bags.\nGuest: Thank you. I'll keep our passports with me.\nReceptionist: Good idea. Enjoy your afternoon!","vocab":[["store our bags","짐을 보관하다"],["collect them","짐을 찾다"],["luggage tag","짐 보관증"]]}},
    "2026-12-19": {"current":{"title":"집에서 가장 좋아하는 공간","intro":"장소의 특징과 개인적인 의미를 묘사하는 AL 연습 예시입니다. 실제 출제 문제는 아닙니다.","questions":["Describe your favorite place in your home. What does it look like, and why do you enjoy spending time there?"],"idea":"공간 소개 → 구체적 모습 → 가족과 하는 활동 → 나에게 주는 의미","answer":"My favorite place at home is the small balcony next to our living room. We put a wooden bench and several plants there, so it feels like a tiny garden. On weekend mornings, I sit there with a cup of coffee while my children water the plants. What makes it special is the sunlight coming through the windows. Even a few quiet minutes there help me recharge before a busy day.","vocab":[["next to our living room","거실 옆에"],["a tiny garden","작은 정원"],["What makes it special is…","그곳이 특별한 이유는 ~입니다"],["help me recharge","재충전하도록 돕다"]],"tips":[{"expression":"the small balcony next to our living room","reason":"장소 이름에 위치를 덧붙이면 듣는 사람이 집 안 모습을 떠올리기 쉽습니다.","example":"My favorite spot is the reading chair next to our bedroom window.","translation":"제가 가장 좋아하는 곳은 침실 창문 옆 독서 의자입니다."},{"expression":"so it feels like a tiny garden","reason":"가구·식물을 나열한 뒤 so와 feels like로 공간의 분위기까지 연결하세요.","example":"We added some plants, so it feels like a little park.","translation":"식물을 조금 놓아서 작은 공원처럼 느껴집니다."},{"expression":"while my children water the plants","reason":"while로 동시에 하는 가족의 행동을 넣어 평소 습관을 구체적으로 보여주세요.","example":"I enjoy my coffee while my daughter checks the new leaves.","translation":"딸이 새잎을 살펴보는 동안 저는 커피를 즐깁니다."},{"expression":"What makes it special is…","reason":"단순히 좋다고 하지 말고 특별한 이유를 소개하세요. 뒤에 구체적인 특징을 넣습니다.","example":"What makes it special is the fresh breeze in the morning.","translation":"그곳이 특별한 이유는 아침의 상쾌한 바람입니다."},{"expression":"help me recharge before a busy day","reason":"공간이 자신의 기분과 일상에 주는 효과로 답변을 마무리하세요.","example":"A few minutes on the balcony help me clear my mind before work.","translation":"발코니에서 보내는 몇 분은 출근 전 머리를 맑게 하는 데 도움이 됩니다."}]},"life":{"title":"이탈리아 식당에서 계산 요청하기","intro":"식사를 마치고 계산 방법을 확인하는 10줄 연습 대화입니다. 결제 조건은 가상 예시입니다.","questions":["Ask for the bill and check whether you can pay by card at a restaurant in Italy."],"idea":"계산서 요청 → 금액 확인 → 카드 결제 → 영수증 요청","answer":"Guest: Could we have the bill, please?\nWaiter: Of course. Here you are.\nGuest: Does this include the cover charge?\nWaiter: Yes, it's listed here.\nGuest: Can I pay by card?\nWaiter: Certainly. I'll bring the card machine.\nGuest: Thank you. Can we pay in euros?\nWaiter: Yes. Please select euros on the screen.\nGuest: Could I have a receipt, please?\nWaiter: Of course. Have a lovely evening.","vocab":[["Could we have the bill?","계산서를 주시겠어요?"],["the cover charge","자리·테이블 이용 요금"],["Could I have a receipt?","영수증을 주시겠어요?"]]}},
    "2026-12-18": {"current":{"title":"도예 수업 예약 변경 전화","intro":"예약 변경을 요청하는 전화 역할극 연습입니다. 실제 출제 문제나 점수 보장 답변이 아닙니다.","questions":["You booked a pottery class, but a work commitment prevents you from attending. Call the studio, explain the problem, and suggest two alternatives."],"idea":"예약 소개 → 못 가는 이유 → 일요일 또는 다음 주말 제안 → 변경 수수료 확인","answer":"Hello, this is Alex Kim. I'm calling about the pottery class I booked for Saturday morning. Unfortunately, something has come up at work, so I won't be able to attend. Would it be possible to move my booking to Sunday afternoon? If that class is full, could I join one next weekend instead? Please let me know whether there's a fee for changing the date. Thank you for your help.","vocab":[["I'm calling about…","~에 관해 전화드렸습니다"],["something has come up","갑자기 일이 생겼습니다"],["move my booking","예약을 변경하다"],["a fee for changing the date","날짜 변경 수수료"]],"tips":[{"expression":"I'm calling about the pottery class I booked","reason":"전화 역할극은 경험을 설명하는 말투가 아니라 상대에게 직접 용건을 말하며 시작하세요.","example":"I'm calling about the cooking class I booked for Friday.","translation":"금요일에 예약한 요리 수업 때문에 전화드렸습니다."},{"expression":"something has come up at work","reason":"일정 변경 이유를 짧고 자연스럽게 설명할 때 좋습니다. 뒤에 so로 참석할 수 없다는 결과를 연결하세요.","example":"Something has come up at work, so I need to change my booking.","translation":"직장에 갑자기 일이 생겨서 예약을 변경해야 합니다."},{"expression":"Would it be possible to move my booking…?","reason":"정중하게 첫 번째 대안을 제시하세요. 막연히 다른 날이라고 하기보다 원하는 날짜와 시간을 말합니다.","example":"Would it be possible to move my booking to Sunday morning?","translation":"예약을 일요일 오전으로 옮길 수 있을까요?"},{"expression":"If that class is full, could I…instead?","reason":"첫 번째 대안이 어려울 때의 두 번째 선택지를 조건문으로 이어 질문의 요구를 충족하세요.","example":"If that class is full, could I attend an evening class instead?","translation":"그 수업이 마감됐다면 대신 저녁 수업에 참석할 수 있을까요?"},{"expression":"Please let me know whether there's a fee","reason":"제안 후 실제 변경에 필요한 조건을 확인하며 통화를 마무리하세요.","example":"Please let me know whether there's a fee for rescheduling.","translation":"일정을 변경하는 데 수수료가 있는지 알려주세요."}]},"life":{"title":"이탈리아 박물관에서 사진 촬영 규칙 묻기","intro":"관람 중 촬영 가능 여부를 묻는 10줄 연습 대화입니다. 아래 규칙은 가상 예시이며 실제 안내를 따르세요.","questions":["Ask a museum attendant in Italy whether you can take photos."],"idea":"사진 가능 여부 → 플래시·동영상 → 촬영 금지 구역 확인","answer":"Visitor: Excuse me, may I take photos here?\nAttendant: Yes, but please turn off the flash.\nVisitor: Can I use my phone?\nAttendant: Yes, that's fine.\nVisitor: What about recording a short video?\nAttendant: Videos aren't allowed in this room.\nVisitor: Are there any rooms where photos are not allowed?\nAttendant: Yes. Please check the signs at each entrance.\nVisitor: Thank you. I'll check before taking pictures.\nAttendant: You're welcome. Enjoy your visit.","vocab":[["turn off the flash","플래시를 끄다"],["aren't allowed","허용되지 않는다"],["check the signs","안내 표지를 확인하다"]]}},
"2026-12-17": {"current":{"title":"집에서 가장 좋아하는 공간","intro":"집 안의 공간과 일상 습관을 묘사하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.","questions":["Describe your favorite space at home. What does it look like, and how do you spend time there?"],"idea":"공간 위치 → 구체적인 모습 → 가족과의 활동 → 개인적인 의미를 설명합니다.","answer":"My favorite space at home is a small balcony beside our living room. There are two comfortable chairs and several plants that my daughter helps me water. On quiet evenings, I sit there with a cup of tea and watch the lights come on across the neighborhood. It isn't fancy, but it gives me a break from screens. Sometimes my children join me, and we talk about the best part of our day.","vocab":[["beside our living room","거실 옆에"],["watch the lights come on","불이 켜지는 것을 바라보다"],["give me a break from screens","화면에서 잠시 벗어나게 해 주다"],["the best part of our day","하루 중 가장 좋았던 순간"]],"tips":[{"expression":"a small balcony beside our living room","reason":"공간의 크기와 위치를 함께 소개하면 듣는 사람이 장면을 떠올리기 쉽습니다.","example":"My favorite spot is a small desk beside the bedroom window.","translation":"제가 가장 좋아하는 곳은 침실 창문 옆 작은 책상입니다."},{"expression":"plants that my daughter helps me water","reason":"that으로 사물에 가족의 행동을 연결하면 단순한 물건 나열보다 개인적인 묘사가 됩니다.","example":"There is a bookshelf that my son helped me build.","translation":"아들이 만드는 것을 도와준 책장이 있습니다."},{"expression":"watch the lights come on","reason":"watch + 대상 + 동사원형으로 눈앞에서 일어나는 변화를 묘사해 보세요.","example":"I like to watch the sky turn pink in the evening.","translation":"저녁에 하늘이 분홍빛으로 바뀌는 것을 보는 게 좋습니다."},{"expression":"It isn't fancy, but it gives me a break from screens.","reason":"화려하지 않다는 점과 실제 장점을 but으로 대비해 공간의 의미를 설명합니다.","example":"It isn't spacious, but it gives me a quiet place to relax.","translation":"넓지는 않지만 조용히 쉴 수 있는 공간이 되어 줍니다."},{"expression":"the best part of our day","reason":"가족과 무엇을 이야기하는지 구체적으로 말하면 따뜻한 일상으로 마무리할 수 있습니다.","example":"We usually share the funniest moment of our day.","translation":"우리는 보통 하루 중 가장 재미있었던 순간을 나눕니다."}]},"life":{"title":"이탈리아 식당에서 알레르기 확인하기","intro":"음식 재료와 조리 중 접촉 가능성을 확인하는 10줄 연습 대화입니다. 실제 안전 여부는 현장 직원에게 확인하세요.","questions":["Ask a restaurant server about nuts in a dish and possible cross-contact."],"idea":"알레르기 알리기 → 재료 확인 → 주방 확인 요청 → 안전한 대안 문의","answer":"Guest: Excuse me, I have a nut allergy.\nServer: Thank you for telling me.\nGuest: Does this pasta contain any nuts?\nServer: Let me check with the chef.\nGuest: Could you also check how it is prepared?\nServer: Of course. We use nuts in our kitchen.\nGuest: Could you use separate utensils?\nServer: I'll ask, but we cannot guarantee no cross-contact.\nGuest: Is there a safer option for me?\nServer: Let me ask the chef before you order.","vocab":[["I have a nut allergy.","견과류 알레르기가 있습니다."],["separate utensils","별도의 조리 도구"],["before you order","주문하시기 전에"]]}},
    "2026-12-16": {
      current: {
        title: "예전과 달라진 운동 습관",
        intro: "과거와 현재의 운동 습관을 비교하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["How have your exercise habits changed over the years? Compare what you used to do with what you do now."],
        idea: "예전 운동 방식 → 바뀐 이유 → 현재 습관 → 장점과 아쉬움을 비교합니다.",
        answer: "I used to spend an hour at the gym after work, but that became difficult once my children started school. These days, I take a brisk walk during lunch and stretch at home. Compared with my old routine, this feels less demanding and easier to maintain. I sometimes miss using the gym equipment, though. Still, short walks clear my head, and exercising regularly matters more to me now than working out for hours.",
        vocab: [["used to spend", "예전에는 시간을 보내곤 했다"], ["take a brisk walk", "빠른 걸음으로 걷다"], ["Compared with", "~와 비교하면"], ["easier to maintain", "유지하기 더 쉬운"], ["clear my head", "머리를 맑게 하다"]],
        tips: [
          { expression: "I used to spend an hour at the gym", reason: "used to + 동사원형으로 지금과 다른 과거 습관부터 소개하세요.", example: "I used to go swimming every evening after work.", translation: "예전에는 퇴근 후 매일 저녁 수영하러 가곤 했습니다." },
          { expression: "that became difficult once my children started school", reason: "once로 변화가 시작된 계기를 설명하면 과거와 현재가 자연스럽게 연결됩니다.", example: "That became difficult once my work schedule changed.", translation: "근무 일정이 바뀌고 나니 그렇게 하기가 어려워졌습니다." },
          { expression: "Compared with my old routine", reason: "막연히 better라고 하기보다 비교 대상을 밝히고 구체적인 장점을 붙이세요.", example: "Compared with my old routine, walking is easier to fit into my day.", translation: "예전 습관과 비교하면 걷기는 하루 일정에 넣기가 더 쉽습니다." },
          { expression: "I sometimes miss using the gym equipment, though", reason: "문장 끝 though로 현재 방식에도 아쉬운 점이 있다는 대비를 부드럽게 덧붙이세요.", example: "I sometimes miss exercising with my friends, though.", translation: "그래도 가끔 친구들과 함께 운동하던 것이 그립습니다." },
          { expression: "exercising regularly matters more to me now than working out for hours", reason: "A matters more than B로 현재 중요하게 여기는 기준을 비교하며 마무리하세요. 두 행동 모두 -ing 형태로 맞춥니다.", example: "Staying active matters more to me than lifting heavy weights.", translation: "저에게는 무거운 역기를 드는 것보다 꾸준히 몸을 움직이는 것이 더 중요합니다." }
        ]
      },
      life: {
        title: "이탈리아 기차에서 좌석 찾기",
        intro: "기차에 탑승해 객실과 좌석 위치를 묻는 10줄 연습 대화입니다. 객실 번호는 가상 예시입니다.",
        questions: ["Ask a train attendant to help you find your reserved seats."],
        idea: "표 보여주기 → 객실 위치 → 좌석 확인 → 짐 둘 곳을 묻습니다.",
        answer: "Traveler: Excuse me, could you help us find our seats?\nAttendant: Certainly. May I see your tickets?\nTraveler: Here they are. Are we in the right carriage?\nAttendant: You need carriage six. This is carriage five.\nTraveler: Is that towards the front of the train?\nAttendant: Yes, just through that door.\nTraveler: Thank you. Are our seats together?\nAttendant: Yes, they're next to each other.\nTraveler: Where can we put our suitcases?\nAttendant: Please use the luggage rack near the door.",
        vocab: [["the right carriage", "맞는 객실"], ["next to each other", "서로 나란히"], ["the luggage rack", "짐 보관 선반"]]
      }
    },
    "2026-12-15": {
      current: {
        title: "처음 요리하다 실수한 경험",
        intro: "예상치 못한 요리 실수와 대처를 이야기하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["Tell me about a time something went wrong while you were cooking. What happened, and what did you do?"],
        idea: "요리 계획 → 실수 발견 → 감정 → 대안 → 느낀 점을 연결합니다.",
        answer: "Last month, I tried making pancakes for my children. I was so busy preparing fruit that I forgot to lower the heat. Suddenly, I smelled something burning. The first pancake was completely black, and I felt embarrassed. Instead of giving up, I cleaned the pan and started again over low heat. My daughter helped me watch the next batch. They weren't perfect, but we enjoyed breakfast together. I learned to slow down and ask for help.",
        vocab: [["lower the heat", "불을 줄이다"], ["smell something burning", "무언가 타는 냄새를 맡다"], ["Instead of giving up", "포기하는 대신"], ["the next batch", "다음번에 굽는 분량"], ["ask for help", "도움을 요청하다"]],
        tips: [
          { expression: "I was so busy preparing fruit that I forgot to lower the heat", reason: "so…that으로 실수가 생긴 이유와 결과를 연결하세요. busy 뒤에는 동사-ing를 씁니다.", example: "I was so busy setting the table that I forgot to check the oven.", translation: "식탁을 차리느라 너무 바빠서 오븐을 확인하는 것을 잊었습니다." },
          { expression: "Suddenly, I smelled something burning", reason: "냄새처럼 감각으로 알아차린 순간을 넣으면 문제 발생 장면이 구체적입니다.", example: "Suddenly, I smelled something burning and rushed into the kitchen.", translation: "갑자기 무언가 타는 냄새가 나서 주방으로 달려갔습니다." },
          { expression: "Instead of giving up", reason: "instead of 뒤에 동사-ing를 써서 문제에 어떻게 대처했는지 전환하세요.", example: "Instead of giving up, I asked my wife for a few cooking tips.", translation: "포기하는 대신 아내에게 요리 요령을 몇 가지 물었습니다." },
          { expression: "They weren't perfect, but we enjoyed breakfast together", reason: "결과가 완벽하지 않아도 좋았던 점을 but으로 대비하면 솔직한 마무리가 됩니다.", example: "The pancakes looked a little strange, but everyone wanted more.", translation: "팬케이크 모양은 조금 이상했지만 모두 더 먹고 싶어 했습니다." },
          { expression: "I learned to slow down and ask for help", reason: "사건에서 배운 점으로 끝내세요. learned to 뒤의 동사 두 개를 and로 연결합니다.", example: "I learned to prepare everything first and take my time.", translation: "먼저 모든 것을 준비하고 여유 있게 해야 한다는 것을 배웠습니다." }
        ]
      },
      life: {
        title: "이탈리아 호텔에서 짐 보관 부탁하기",
        intro: "체크아웃 후 짐을 맡기는 10줄 연습 대화입니다. 보관 가능 여부와 비용은 실제 호텔에 확인하세요.",
        questions: ["Ask the hotel receptionist to store your bags after checkout."],
        idea: "보관 가능 여부 → 찾는 시간 → 비용 → 보관증을 확인합니다.",
        answer: "Guest: We're checking out. Could you store our bags?\nReceptionist: Of course. How many bags do you have?\nGuest: Two suitcases and a backpack.\nReceptionist: When will you collect them?\nGuest: Around four this afternoon. Is that okay?\nReceptionist: Yes, that's fine.\nGuest: Is there a charge?\nReceptionist: No, it's free for our guests.\nGuest: Great. Do we need a receipt?\nReceptionist: Yes. Keep this tag and show it when you return.",
        vocab: [["Could you store our bags?", "짐을 보관해 주실 수 있나요?"], ["Is there a charge?", "비용이 있나요?"], ["Keep this tag", "이 보관표를 가지고 계세요"]]
      }
    },
    "2026-12-14": {
      current: {
        title: "배송된 의자에 문제가 있어 전화하기",
        intro: "교환을 요청하고 대안을 협의하는 전화 역할극 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["You received a damaged chair. Call the store, explain the problem, and ask about a replacement or another solution."],
        idea: "전화 목적 → 손상 설명 → 교환 요청 → 대안 → 수거·확인 요청 순서로 말합니다.",
        answer: "Hello, I'm calling about a chair that arrived this morning. Unfortunately, one of the legs is cracked, so I can't use it safely. Could you arrange a replacement? I see, that model is out of stock. In that case, would it be possible to get a refund instead? Also, could you collect the damaged chair from my home? Friday afternoon works for me. Please send me a confirmation by email. Thank you for your help.",
        vocab: [["I'm calling about…", "~ 때문에 전화드렸습니다"], ["arrange a replacement", "교환을 진행하다"], ["out of stock", "품절인"], ["In that case", "그렇다면"], ["get a refund", "환불받다"]],
        tips: [
          { expression: "I'm calling about a chair that arrived this morning", reason: "전화 역할극에서는 용건부터 밝히세요. that 뒤에 언제 받은 물건인지 덧붙이면 문제 대상을 구체적으로 설명할 수 있습니다.", example: "I'm calling about a lamp that arrived yesterday.", translation: "어제 도착한 램프 때문에 전화드렸습니다." },
          { expression: "one of the legs is cracked, so I can't use it safely", reason: "손상 상태와 그 결과를 so로 연결하세요. broken만 말하기보다 실제 문제와 불편이 명확해집니다.", example: "The handle is loose, so I can't carry the bag safely.", translation: "손잡이가 헐거워서 가방을 안전하게 들 수 없습니다." },
          { expression: "Could you arrange a replacement?", reason: "불만만 설명하지 말고 원하는 해결책을 정중하게 요청하세요. Could you 뒤에 동사원형을 씁니다.", example: "Could you arrange a replacement before the weekend?", translation: "주말 전에 교환을 진행해 주실 수 있나요?" },
          { expression: "In that case, would it be possible to get a refund instead?", reason: "품절이라는 상대방의 가상 답변에 반응하며 대안을 제시하세요. instead로 교환 대신 환불을 원한다는 뜻을 분명히 합니다.", example: "In that case, would it be possible to choose a different model instead?", translation: "그렇다면 대신 다른 모델을 선택할 수 있을까요?" },
          { expression: "Friday afternoon works for me", reason: "수거 일정에 동의하는 자연스러운 표현입니다. works for me는 기계 작동이 아니라 내 일정에 괜찮다는 뜻입니다.", example: "Tuesday morning works for me. Please confirm the pickup time.", translation: "화요일 오전이면 괜찮습니다. 수거 시간을 확인해 주세요." }
        ]
      },
      life: {
        title: "이탈리아 기차역에서 열차 지연 확인하기",
        intro: "역무원에게 지연과 승강장을 묻는 10줄 연습 대화입니다. 지연 시간과 승강장은 가상 예시이며 실제 전광판을 확인하세요.",
        questions: ["Ask a station employee about a delayed train to Florence."],
        idea: "지연 여부 → 예상 시간 → 승강장 변경 → 확인 방법을 묻습니다.",
        answer: "Traveler: Excuse me, is the train to Florence delayed?\nEmployee: Yes, it's about twenty minutes late.\nTraveler: Is it still leaving from platform five?\nEmployee: For now, yes. Please watch the departure board.\nTraveler: Could the platform change?\nEmployee: Yes. There will also be an announcement.\nTraveler: Where can we wait with our children?\nEmployee: There are seats near the information desk.\nTraveler: Thank you. We'll keep checking the board.\nEmployee: You're welcome. Have a good trip!",
        vocab: [["Is the train delayed?", "열차가 지연되나요?"], ["departure board", "출발 안내 전광판"], ["Could the platform change?", "승강장이 바뀔 수도 있나요?"]]
      }
    },
    "2026-12-13": {
      current: {
        title: "집에서 쉬는 일요일의 일상",
        intro: "평소 휴일의 일상과 그 이유를 설명하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["What do you usually do when you spend a Sunday at home? Describe your routine and explain why you enjoy it."],
        idea: "느긋한 아침 → 가족과 하는 일 → 오후 활동 → 이 일상이 주는 의미를 연결합니다.",
        answer: "On Sundays, I try not to rush. I make coffee and enjoy a quiet breakfast before my children wake up. Once everyone is up, we tidy the living room together and decide what to have for lunch. In the afternoon, I usually read while the kids play nearby. It may sound ordinary, but having no strict schedule is a welcome change. By evening, I feel recharged and ready for the week ahead.",
        vocab: [["try not to rush", "서두르지 않으려고 하다"], ["Once everyone is up", "모두 일어나면"], ["a welcome change", "반가운 변화"], ["feel recharged", "재충전된 기분이 들다"]],
        tips: [
          { expression: "I try not to rush", reason: "휴일에 어떤 태도로 시간을 보내는지 먼저 말하세요. try not to 뒤에는 동사원형을 씁니다.", example: "On weekends, I try not to check my work messages.", translation: "주말에는 업무 메시지를 확인하지 않으려고 합니다." },
          { expression: "Once everyone is up,…", reason: "then을 반복하는 대신 다음 활동의 시작 조건을 연결하세요. 여기서 up은 잠에서 일어난 상태입니다.", example: "Once everyone is up, we make pancakes together.", translation: "모두 일어나면 함께 팬케이크를 만듭니다." },
          { expression: "I usually read while the kids play nearby", reason: "while로 동시에 하는 활동을 연결하면 가족이 함께 있는 장면을 구체적으로 보여 줄 수 있습니다.", example: "I listen to music while my daughter draws beside me.", translation: "딸이 제 옆에서 그림을 그리는 동안 저는 음악을 듣습니다." },
          { expression: "It may sound ordinary, but…", reason: "평범한 일상이어도 자신에게 특별한 이유를 덧붙이는 전환 표현입니다. but 뒤에 개인적인 의미를 말하세요.", example: "It may sound ordinary, but cooking together is my favorite part of Sunday.", translation: "평범하게 들릴 수 있지만 함께 요리하는 것이 일요일에 제가 가장 좋아하는 시간입니다." },
          { expression: "I feel recharged and ready for the week ahead", reason: "I feel good보다 휴식의 효과를 구체적으로 마무리할 수 있습니다. ready for 뒤에는 준비하는 대상을 넣습니다.", example: "After a relaxing evening, I feel recharged and ready for Monday.", translation: "편안한 저녁을 보내고 나면 재충전되어 월요일을 맞을 준비가 된 기분입니다." }
        ]
      },
      life: {
        title: "이탈리아 호텔에서 체크아웃 후 짐 맡기기",
        intro: "호텔 프런트에서 짐 보관을 부탁하는 10줄 연습 대화입니다. 보관 가능 여부와 비용은 실제 호텔에 확인하세요.",
        questions: ["Ask the hotel receptionist to store your luggage after checkout."],
        idea: "보관 가능 여부 → 찾으러 올 시간 → 비용 → 보관표를 확인합니다.",
        answer: "Guest: Could we leave our bags here after checkout?\nReceptionist: Of course. When will you collect them?\nGuest: Around four this afternoon. Is that okay?\nReceptionist: Yes. How many bags do you have?\nGuest: Two suitcases and a small backpack.\nReceptionist: All right. I'll put them in our storage room.\nGuest: Is there a charge for this service?\nReceptionist: No, it's free for our guests.\nGuest: Thank you. Do we need a receipt?\nReceptionist: Yes, please bring this luggage tag when you return.",
        vocab: [["leave our bags here", "여기에 짐을 맡기다"], ["Is there a charge?", "비용이 있나요?"], ["luggage tag", "수하물 보관표"]]
      }
    },
    "2026-12-12": {
      current: {
        title: "실내 운동과 야외 운동 비교하기",
        intro: "두 가지 운동 환경을 비교하고 선호를 설명하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["Compare exercising at a gym with exercising outdoors. Which do you prefer, and why?"],
        idea: "두 환경의 장점 → 불편한 점 → 내 선호 → 예외 상황 순서로 비교합니다.",
        answer: "A gym is convenient because I can exercise regardless of the weather. However, running on a treadmill sometimes feels repetitive. Outdoors, the changing scenery makes exercise more enjoyable, and I don't have to pay a membership fee. The downside is that rain can interrupt my plans. Personally, I prefer walking in the park because it clears my head after work. On rainy days, though, I stick to a short workout at home.",
        vocab: [["regardless of the weather", "날씨와 상관없이"], ["feels repetitive", "반복적으로 느껴지다"], ["The downside is that…", "단점은 ~라는 것이다"], ["clears my head", "머리를 맑게 해 주다"], ["stick to", "~을 유지하다"]],
        tips: [
          { expression: "regardless of the weather", reason: "실내 운동의 장점을 구체적인 조건과 연결하세요. regardless of 뒤에는 명사나 명사구를 씁니다.", example: "I can use the indoor pool regardless of the weather.", translation: "날씨와 상관없이 실내 수영장을 이용할 수 있습니다." },
          { expression: "However, … feels repetitive.", reason: "장점 뒤에 however로 아쉬운 점을 연결하면 한쪽만 칭찬하지 않고 비교할 수 있습니다.", example: "However, doing the same routine every day feels repetitive.", translation: "하지만 매일 같은 운동을 하는 것은 반복적으로 느껴집니다." },
          { expression: "The downside is that…", reason: "야외 운동의 단점을 분명하게 소개하세요. that 뒤에 주어와 동사가 있는 문장을 넣습니다.", example: "The downside is that the park gets crowded on weekends.", translation: "단점은 주말에 공원이 붐빈다는 것입니다." },
          { expression: "I prefer… because it clears my head", reason: "비교를 끝낸 뒤 자신의 선택과 이유를 말하세요. clears my head는 운동 후의 정신적인 효과를 자연스럽게 나타냅니다.", example: "I prefer an evening walk because it clears my head after a busy day.", translation: "바쁜 하루 뒤 머리를 맑게 해 주기 때문에 저녁 산책을 더 좋아합니다." },
          { expression: "On rainy days, though, I stick to…", reason: "선호를 말한 뒤 예외 상황을 덧붙이면 답변이 현실적입니다. stick to 뒤에 유지하는 활동이나 계획을 넣으세요.", example: "On rainy days, though, I stick to simple stretches indoors.", translation: "다만 비 오는 날에는 실내에서 간단한 스트레칭을 합니다." }
        ]
      },
      life: {
        title: "이탈리아 투어 집결 장소 확인하기",
        intro: "투어 직원과 만날 위치와 시간을 확인하는 10줄 연습 대화입니다. 장소·시간·표식은 가상 예시이므로 실제 예약 안내를 따르세요.",
        questions: ["Ask a tour assistant where to meet your guide in Italy."],
        idea: "투어 이름 → 집결 위치 → 도착 시간 → 가이드 표식 → 준비물을 확인합니다.",
        answer: "Traveler: Hello, where does the walking tour meet?\nAssistant: By the fountain in the main square.\nTraveler: What time should we be there?\nAssistant: Please arrive at nine fifteen.\nTraveler: How will we recognize our guide?\nAssistant: She'll be holding a yellow sign.\nTraveler: Do we need printed tickets?\nAssistant: No, you can show them on your phone.\nTraveler: Thank you. We'll be there early.\nAssistant: Great. Enjoy your tour!",
        vocab: [["Where does the tour meet?", "투어 집결 장소가 어디인가요?"], ["recognize our guide", "우리 가이드를 알아보다"], ["show them on your phone", "휴대폰으로 그것들을 보여 주다"]]
      }
    },
    "2026-12-11": {
      current: {
        title: "처음 만든 요리가 실패했던 경험",
        intro: "실수와 해결 과정을 이야기하는 AL 경험형 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["Tell me about a time when cooking did not go as planned. What happened, and how did you handle it?"],
        idea: "처음 도전한 요리 → 실수와 감정 → 해결 방법 → 배운 점 순서로 이야기합니다.",
        answer: "Last month, I tried making pasta for my family without following a recipe. I was so busy preparing the sauce that I forgot about the noodles. By the time I checked, they were far too soft. I felt embarrassed, but my children suggested turning everything into a baked pasta dish. We added cheese and put it in the oven. Surprisingly, everyone enjoyed it. That experience taught me to stay flexible when things go wrong.",
        vocab: [["without following a recipe", "조리법을 따르지 않고"], ["By the time I checked", "제가 확인했을 때는"], ["far too soft", "너무 많이 무른"], ["stay flexible", "유연하게 대처하다"]],
        tips: [
          { expression: "I was so busy… that I forgot…", reason: "실수의 원인을 so…that으로 연결하면 단순한 사건 나열을 피할 수 있습니다.", example: "I was so busy setting the table that I forgot to check the oven.", translation: "식탁을 차리느라 너무 바빠서 오븐을 확인하는 것을 잊었습니다." },
          { expression: "By the time I checked,…", reason: "문제를 알아챈 시점을 보여 주는 표현입니다. 뒤에 그때의 상태를 과거형으로 설명하세요.", example: "By the time I checked, the soup was almost cold.", translation: "제가 확인했을 때는 수프가 거의 식어 있었습니다." },
          { expression: "suggested turning everything into…", reason: "suggest 뒤에는 동명사를 써서 누가 어떤 해결책을 제안했는지 구체적으로 말하세요.", example: "My wife suggested turning the leftover vegetables into soup.", translation: "아내는 남은 채소로 수프를 만들자고 제안했습니다." },
          { expression: "Surprisingly, everyone enjoyed it.", reason: "예상과 달랐던 결과를 짧게 강조하며 마무리로 연결할 수 있습니다.", example: "Surprisingly, the dish tasted better than I expected.", translation: "놀랍게도 그 요리는 예상보다 맛있었습니다." },
          { expression: "That experience taught me to stay flexible", reason: "사건 설명 뒤에 배운 점을 덧붙이세요. taught me to 뒤에 앞으로 실천할 행동을 넣습니다.", example: "That experience taught me to ask for help instead of panicking.", translation: "그 경험을 통해 당황하기보다 도움을 요청해야 한다는 것을 배웠습니다." }
        ]
      },
      life: {
        title: "이탈리아 약국에서 물집 밴드 사기",
        intro: "많이 걸은 뒤 약국에서 물집용 밴드를 찾는 10줄 연습 대화입니다. 실제 제품 사용법은 포장 안내를 확인하세요.",
        questions: ["Ask a pharmacist in Italy for blister plasters."],
        idea: "필요한 물품 → 위치 → 크기 → 개수 → 결제를 확인합니다.",
        answer: "Traveler: Hello, do you sell blister plasters?\nPharmacist: Yes, they're on this shelf.\nTraveler: I need some for my heels.\nPharmacist: These come in different sizes.\nTraveler: Can I see the larger ones?\nPharmacist: Of course. Here you are.\nTraveler: How many are in this box?\nPharmacist: There are five.\nTraveler: I'll take one box. Can I pay by card?\nPharmacist: Certainly. Please use this machine.",
        vocab: [["blister plasters", "물집용 밴드"], ["different sizes", "다양한 크기"], ["I'll take one box", "한 상자 살게요"]]
      }
    },
    "2026-12-10": {
      current: {
        title: "고장 난 청소기 교환 문의하기",
        intro: "매장에 전화해 문제를 설명하고 해결 방법을 묻는 AL 역할극 연습이며 실제 출제 문제는 아닙니다.",
        questions: ["You bought a vacuum cleaner yesterday, but it does not work. Call the store, explain the problem, and ask about possible solutions."],
        idea: "인사와 구매 사실 → 문제와 시도한 조치 → 교환·환불 문의 → 준비물 확인 순서로 전화하세요.",
        answer: "Hi, I'm calling about a vacuum cleaner I bought yesterday. It worked briefly, but now it won't turn on. I've checked the plug and tried another outlet, so I don't think the power supply is the problem. Could I exchange it for a working one? If that model is unavailable, would a refund be possible? Also, should I bring the original packaging along with my receipt? Thanks for your help.",
        vocab: [["I'm calling about…", "~에 관해 전화드렸습니다"], ["won't turn on", "켜지지 않다"], ["exchange it for…", "그것을 ~로 교환하다"], ["along with my receipt", "영수증과 함께"]],
        tips: [
          { expression: "I'm calling about…", reason: "전화 역할극에서는 용건부터 말하면 실제 통화처럼 시작할 수 있습니다. about 뒤에 제품이나 예약을 넣으세요.", example: "I'm calling about a coffee machine I bought last week.", translation: "지난주에 산 커피 머신에 관해 전화드렸습니다." },
          { expression: "It worked briefly, but now it won't turn on.", reason: "처음 상태와 현재 문제를 but으로 대비하면 고장 상황이 명확해집니다. won't는 여기서 기기가 작동하지 않는다는 뜻입니다.", example: "It worked this morning, but now it won't charge.", translation: "오늘 아침에는 작동했는데 지금은 충전이 되지 않습니다." },
          { expression: "I've checked the plug and tried another outlet", reason: "이미 시도한 조치를 현재완료로 설명하면 직원이 같은 확인을 반복하지 않고 해결책을 안내하기 좋습니다.", example: "I've restarted it twice, but the screen is still blank.", translation: "두 번 다시 켜 봤지만 화면이 여전히 나오지 않습니다." },
          { expression: "If that model is unavailable, would a refund be possible?", reason: "교환이 안 될 경우의 대안까지 조건문으로 제시하세요. would … be possible은 정중하게 가능 여부를 묻는 표현입니다.", example: "If an exchange isn't possible, could I get a refund instead?", translation: "교환이 불가능하다면 대신 환불받을 수 있을까요?" },
          { expression: "should I bring… along with my receipt?", reason: "마지막에 가져갈 물건을 확인하면 실제 문제 해결로 이어지는 통화가 됩니다. along with는 '~와 함께'입니다.", example: "Should I bring the charger along with my receipt?", translation: "영수증과 함께 충전기도 가져가야 하나요?" }
        ]
      },
      life: {
        title: "이탈리아 호텔에 짐 맡기기",
        intro: "체크아웃 후 프런트에 짐 보관을 부탁하는 10줄 연습 대화입니다. 보관 조건은 가상 예시이며 숙소마다 다릅니다.",
        questions: ["Ask the hotel receptionist to store your bags after checkout."],
        idea: "보관 가능 여부 → 찾을 시간 → 요금 → 보관증을 확인합니다.",
        answer: "Guest: Hello, we're checking out. Can we leave our bags here?\nReceptionist: Of course. When will you collect them?\nGuest: Around four this afternoon. Is that okay?\nReceptionist: Yes, that's fine.\nGuest: Is there a fee?\nReceptionist: No, it's free for our guests.\nGuest: Thank you. Do we need a luggage tag?\nReceptionist: Yes. Keep this ticket, please.\nGuest: Great. We'll come back before four.\nReceptionist: Enjoy your last day in Rome!",
        vocab: [["leave our bags here", "여기에 짐을 맡기다"], ["Is there a fee?", "요금이 있나요?"], ["luggage tag", "수하물 보관표"]]
      }
    },
    "2026-12-09": {
      current: {
        title: "동네 도서관 묘사하기",
        tips: [
          { expression: "a quiet reading corner overlooking a garden", reason: "조용하다는 평가에 무엇이 보이는지 더하면 장소가 구체적으로 그려집니다. overlooking은 '~이 내려다보이는'이라는 뜻입니다.", example: "My favorite spot is a quiet reading corner overlooking a garden.", translation: "제가 가장 좋아하는 곳은 정원이 내려다보이는 조용한 독서 공간입니다." },
          { expression: "While they choose comics, I browse travel books.", reason: "While로 가족이 동시에 하는 행동을 연결하세요. I read books만 말하는 것보다 일상 장면이 생생해집니다.", example: "While my children look for comics, I browse books about Italy.", translation: "아이들이 만화책을 찾는 동안 저는 이탈리아에 관한 책을 훑어봅니다." },
          { expression: "What I love most is…", reason: "It is nice 대신 가장 좋아하는 점을 분명히 말할 때 쓰세요. 뒤에는 명사나 명사구를 넣으면 됩니다.", example: "What I love most is the soft light coming through the windows.", translation: "제가 가장 좋아하는 것은 창문으로 들어오는 부드러운 햇살입니다." },
          { expression: "Even when my week has been hectic,…", reason: "바쁜 일주일과 평온한 도서관을 대비하면 이 장소가 자신에게 어떤 의미인지 설명하기 좋습니다. hectic은 '정신없이 바쁜'입니다.", example: "Even when my week has been hectic, a short visit helps me unwind.", translation: "일주일이 정신없이 바빴더라도 잠깐 들르면 긴장을 풀 수 있습니다." },
          { expression: "helps me slow down and feel refreshed", reason: "I feel good 대신 장소가 내 기분에 주는 효과를 구체적으로 마무리하세요. help 뒤 동사원형을 나란히 연결합니다.", example: "Reading there helps me clear my mind and feel refreshed.", translation: "그곳에서 책을 읽으면 머리가 맑아지고 기분이 상쾌해집니다." }
        ],
        intro: "장소를 구체적으로 묘사하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["Describe a library you enjoy visiting. What is it like, and why do you like going there?"],
        idea: "위치 → 내부 분위기 → 평소 활동 → 개인적인 의미 순서로 묘사합니다.",
        answer: "My favorite library is a small building near my apartment. It has large windows, wooden tables, and a quiet reading corner overlooking a garden. I usually go there on Saturday mornings with my children. While they choose comics, I browse travel books. What I love most is the peaceful atmosphere. Even when my week has been hectic, spending an hour there helps me slow down and feel refreshed.",
        vocab: [["overlooking a garden", "정원이 내려다보이는"], ["browse travel books", "여행 책을 훑어보다"], ["peaceful atmosphere", "평온한 분위기"], ["feel refreshed", "기분이 상쾌해지다"]]
      },
      life: {
        title: "이탈리아 박물관에서 오디오 가이드 빌리기",
        intro: "박물관 안내 데스크에서 나누는 10줄 연습 대화입니다. 제공 언어·요금은 가상 예시이며 실제 시설 안내가 아닙니다.",
        questions: ["Ask about renting an audio guide at a museum in Italy."],
        idea: "대여 가능 여부 → 언어 → 사용법 → 반납 장소를 묻습니다.",
        answer: "Visitor: Hello, can I rent an audio guide?\nStaff: Yes. Which language would you like?\nVisitor: Do you have one in Korean?\nStaff: Yes, we do.\nVisitor: Great. How do I use it?\nStaff: Enter the number beside each painting.\nVisitor: Can I pause it whenever I want?\nStaff: Of course. Just press this button.\nVisitor: Where should I return it?\nStaff: At the desk near the exit.",
        vocab: [["rent an audio guide", "오디오 가이드를 빌리다"], ["beside each painting", "각 그림 옆에"], ["near the exit", "출구 근처에"]]
      }
    },
    "2026-12-08": {
      current: {
        title: "음악을 듣는 방법의 변화",
        intro: "과거와 현재를 비교하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["How has the way you listen to music changed over the years?"],
        idea: "예전 습관 → 지금의 변화 → 장단점 → 개인적인 느낌 순서로 비교합니다.",
        answer: "When I was younger, I bought CDs and listened to the same album for weeks. I still remember saving my allowance to buy my favorite singer's latest release. These days, I mostly stream music on my phone while commuting. It's much easier to discover new artists now, but I sometimes miss reading album booklets. Although technology has changed my habits, music still helps me relax after a stressful day.",
        vocab: [["save my allowance", "용돈을 모으다"], ["while commuting", "출퇴근하면서"], ["discover new artists", "새로운 가수를 발견하다"], ["helps me relax", "긴장을 푸는 데 도움이 되다"]]
      },
      life: {
        title: "이탈리아 식당에서 음식 주문하기",
        intro: "가족과 식당에서 주문하는 10줄 연습 대화입니다. 메뉴와 서비스는 예시입니다.",
        questions: ["Order a meal for your family at a restaurant in Italy."],
        idea: "인원 → 메뉴 → 음식 주문 → 음료 → 추가 주문 순서로 말합니다.",
        answer: "Guest: Hello, could we have a table for four?\nWaiter: Certainly. Please follow me.\nGuest: Could we see the menu in English?\nWaiter: Of course. Here you are.\nGuest: We'd like two pizzas and one pasta to share.\nWaiter: Sure. What would you like to drink?\nGuest: Still water, please.\nWaiter: Would you like anything else?\nGuest: Not for now, thank you.\nWaiter: You're welcome. I'll bring your water.",
        vocab: [["a table for four", "네 명 자리"], ["to share", "나눠 먹을"], ["still water", "탄산 없는 물"]]
      }
    },
    "2026-12-07": {
      current: {
        title: "요리하다 실수했던 경험",
        intro: "예상치 못한 문제와 해결 과정을 이야기하는 AL 연습 예시이며 실제 출제 문제는 아닙니다.",
        questions: ["Tell me about a time something went wrong while you were cooking. What happened, and how did you handle it?"],
        idea: "요리 계획 → 실수와 당황한 감정 → 가족과 해결 → 느낀 점 순서로 말합니다.",
        answer: "Last weekend, I tried making pancakes for my children. I had prepared everything, but I forgot to turn down the heat. The first pancake burned, and the kitchen smelled terrible. I felt embarrassed because everyone was waiting for breakfast. My daughter laughed and suggested we start again together. We lowered the heat and made smaller pancakes. They weren't perfect, but sharing the work made breakfast much more enjoyable than I'd expected.",
        vocab: [["turn down the heat", "불을 줄이다"], ["feel embarrassed", "당황스럽다"], ["start again", "다시 시작하다"], ["more enjoyable than I'd expected", "예상했던 것보다 더 즐거운"]]
      },
      life: {
        title: "이탈리아에서 식당까지 길 묻기",
        intro: "도보로 식당을 찾아가는 10줄 영어회화입니다. 방향과 소요 시간은 연습용 예시입니다.",
        questions: ["Ask someone how to walk to a restaurant near the square."],
        idea: "목적지 → 방향 → 소요 시간 → 눈에 띄는 건물을 확인합니다.",
        answer: "Traveler: Excuse me, is there a restaurant near this square?\nLocal: Yes, there's one next to the pharmacy.\nTraveler: How do we get there on foot?\nLocal: Go straight and turn left at the corner.\nTraveler: Is it far from here?\nLocal: No, it's about a five-minute walk.\nTraveler: Will we need to cross the street?\nLocal: Yes, use the crossing by the church.\nTraveler: Thank you. That's very helpful.\nLocal: You're welcome. Enjoy your meal!",
        vocab: [["on foot", "걸어서"], ["turn left at the corner", "모퉁이에서 왼쪽으로 돌다"], ["a five-minute walk", "걸어서 5분 거리"]]
      }
    },
    "2026-12-06": {
      current: {
        title: "전화로 자전거 대여 조건 묻기",
        intro: "전화 역할극 AL 연습 예시이며 실제 출제 문제라는 뜻은 아닙니다.",
        questions: ["You want to rent bicycles for a family outing. Call the rental shop and ask three or four questions before making a reservation."],
        idea: "전화 목적 → 어린이 자전거와 안전 장비 → 요금 → 날씨에 따른 변경 조건을 묻습니다.",
        answer: "Hi, I'm calling because I'd like to rent some bicycles for a family outing this Saturday. There will be two adults and two children. Do you have smaller bikes for kids? Also, are helmets included in the rental price, or do we pay extra? Could you tell me how much a three-hour rental would cost? Finally, if it rains, would we be able to move our reservation to Sunday? Thanks for your help.",
        vocab: [["I'm calling because", "~ 때문에 전화드렸어요"], ["included in the rental price", "대여 요금에 포함된"], ["pay extra", "추가 비용을 내다"], ["move our reservation", "예약을 변경하다"]]
      },
      life: {
        title: "이탈리아 호텔에서 짐 맡기기",
        intro: "체크인 전에 짐을 맡기는 10줄 영어회화입니다. 시간과 보관 조건은 연습용 예시입니다.",
        questions: ["Ask the hotel receptionist to store your luggage before check-in."],
        idea: "예약이 있다고 말하고 체크인 시각과 짐 보관 방법을 묻습니다.",
        answer: "Guest: Hello, we have a reservation for tonight.\nReceptionist: Welcome. May I see your passports?\nGuest: Here you are. Can we check in now?\nReceptionist: Your room will be ready at three.\nGuest: Could we leave our bags here until then?\nReceptionist: Of course. How many bags do you have?\nGuest: We have three bags. Is there a fee?\nReceptionist: No, luggage storage is free for our guests.\nGuest: Thank you. We'll come back this afternoon.\nReceptionist: Here is your luggage tag. Please keep it.",
        vocab: [["leave our bags here", "여기에 짐을 맡기다"], ["Is there a fee?", "요금이 있나요?"], ["luggage tag", "수하물 보관표"]]
      }
    },
    "2026-12-05": {
      current: {
        title: "우리 동네 공원의 예전과 지금",
        intro: "동네 장소의 변화를 비교하는 AL 연습 예시이며 실제 시험문제로 확인된 내용은 아닙니다.",
        questions: ["How has a park in your neighborhood changed over the years, and how do you feel about those changes?"],
        idea: "예전 모습 → 달라진 시설 → 가족과 이용하는 방식 → 장단점과 감정 순서로 비교합니다.",
        answer: "The park near my home has changed quite a bit. Years ago, it had only a few benches and a dusty playground. Now there are shaded walking paths and a small outdoor stage. I used to just walk through it, but these days my family spends whole afternoons there. Last weekend, we watched a local band while the children danced. It gets noisier now, but I love how lively our neighborhood has become.",
        vocab: [["quite a bit", "꽤 많이"], ["used to", "예전에는 ~하곤 했다"], ["shaded walking paths", "그늘진 산책로"], ["lively", "활기찬"]]
      },
      life: {
        title: "이탈리아 박물관에서 입구와 짐 보관 묻기",
        intro: "박물관 직원에게 입장 방법과 가방 보관을 묻는 10줄 연습 대화입니다. 실제 입장·보관 규정은 시설별로 확인하세요.",
        questions: ["Ask a museum worker where to enter and whether you can bring your bag inside."],
        idea: "표를 보여 주고 입구를 확인한 뒤, 가방 보관과 사진 촬영 가능 여부를 묻습니다.",
        answer: "Visitor: Hello, we have tickets for this afternoon.\nStaff: Welcome. May I see your tickets?\nVisitor: Here they are. Which entrance should we use?\nStaff: Please use the door on your left.\nVisitor: Can I take this bag inside?\nStaff: Please leave large bags in the lockers.\nVisitor: Where are the lockers?\nStaff: They are next to the information desk.\nVisitor: Thank you. Can we take photos inside?\nStaff: Please check the signs in each room.",
        vocab: [["Which entrance should we use?", "어느 입구로 들어가야 하나요?"], ["leave large bags in the lockers", "큰 가방을 보관함에 맡기다"], ["check the signs", "안내 표지를 확인하다"]]
      }
    },
    "2026-12-04": {
      current: {
        title: "요리하다 실수했지만 즐거웠던 경험",
        intro: "요리 중 생긴 문제와 해결 과정을 이야기하는 AL 연습 예시입니다. 실제 시험문제로 확인된 내용은 아닙니다.",
        questions: ["Tell me about a time something went wrong while you were cooking. What happened, and how did you handle it?"],
        idea: "요리 계획 → 당황했던 실수 → 가족과 해결한 방법 → 느낀 점 순서로 말합니다.",
        answer: "Last weekend, I tried making pizza with my children. Everything was going well until I noticed a burning smell. I'd set the oven too high, and the edges had turned black. I felt embarrassed because I'd promised them a perfect dinner. Luckily, we had extra dough, so we started again and watched the oven carefully. Our second pizza looked funny but tasted amazing. We still laugh about my little cooking disaster.",
        vocab: [["a burning smell", "타는 냄새"], ["set the oven too high", "오븐 온도를 너무 높게 맞추다"], ["start again", "다시 시작하다"], ["look funny", "모양이 우스워 보이다"]]
      },
      life: {
        title: "이탈리아 식당에서 가족 식사 주문하기",
        intro: "이탈리아 식당에서 자리와 메뉴를 묻는 10줄 연습 대화입니다. 음식과 서비스는 예시입니다.",
        questions: ["Ask for a table for four and order food to share."],
        idea: "인원수를 말하고 메뉴를 요청한 뒤, 아이들과 나눠 먹을 음식과 물을 주문합니다.",
        answer: "Guest: Hello, do you have a table for four?\nServer: Yes, please follow me.\nGuest: Could we see the menu in English?\nServer: Of course. Here you are.\nGuest: Is this pasta spicy?\nServer: No, it isn't. It's good for children too.\nGuest: Great. We'd like two pastas and one pizza to share.\nServer: Certainly. Would you like some water?\nGuest: Yes, still water, please.\nServer: All right. I'll bring it now.",
        vocab: [["a table for four", "네 명이 앉을 자리"], ["to share", "나눠 먹을"], ["still water", "탄산 없는 물"]]
      }
    },
    "2026-12-03": {
      life: {
        title: "이탈리아 기차역에서 승강장 확인하기",
        intro: "이탈리아 여행 중 역 직원에게 기차표를 보여 주고 승강장을 확인하는 10줄 연습 대화입니다. 승강장 번호는 연습용 예시이며 실제 안내 전광판을 확인하세요.",
        questions: ["Ask a station worker which platform your train leaves from."],
        idea: "목적지와 기차표를 보여 주고 승강장·엘리베이터 위치를 확인합니다.",
        answer: "Traveler: Excuse me, is this the train to Florence?\nStaff: May I see your ticket, please?\nTraveler: Of course. Here it is.\nStaff: Your train leaves from platform six.\nTraveler: Where is platform six?\nStaff: Go straight and turn left.\nTraveler: Is there an elevator? We have some bags.\nStaff: Yes, it's next to the stairs.\nTraveler: Thank you. We'll check the departure board too.\nStaff: That's a good idea. Have a nice trip!",
        vocab: [["Which platform?", "몇 번 승강장인가요?"], ["next to the stairs", "계단 옆에"], ["departure board", "출발 안내 전광판"]]
      },
      current: {
        title: "집에서 쉬기와 밖에서 여가 보내기",
        intro: "집과 야외에서 보내는 여가를 비교하고 선호가 어떻게 달라졌는지 이야기해 보세요. 실제 기출이 아닌 AL 연습 예시입니다.",
        questions: ["Compare spending your free time at home with going out. Has your preference changed over time?"],
        idea: "예전과 지금의 선호를 비교하고, 각각의 장점과 가족과 보낸 구체적인 경험을 덧붙입니다.",
        answer: "I used to spend every free afternoon outside, but these days I enjoy relaxing at home too. Going out gives me fresh air and a change of scenery, especially after a busy week. At home, however, I can cook with my children and take things slowly. Last Sunday, we made pancakes together instead of visiting a crowded park. The kitchen was messy, but we laughed a lot. Now I choose based on our energy.",
        vocab: [["a change of scenery", "기분 전환이 되는 환경 변화"], ["take things slowly", "여유 있게 지내다"], ["instead of", "~하는 대신"], ["based on our energy", "우리의 체력 상태에 따라"]]
      }
    },
    "2026-12-01": JSON.parse(JSON.stringify(daily)),
    "2026-12-02": {
      current: {
        title: "도서관 독서 모임 예약 변경 전화",
        intro: "독서 모임에 참석하지 못하게 되어 도서관에 전화하는 역할극입니다. 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["You registered for a reading group at your library, but you cannot attend. Call the librarian, explain the problem, and suggest two alternatives."],
        idea: "전화로 예약 정보를 밝히고 일정 충돌을 설명한 뒤, 다른 날짜로 변경하거나 온라인으로 참여할 수 있는지 물어봅니다.",
        answer: "Hello, I'm calling about the reading group I signed up for this Saturday. Unfortunately, my daughter's school has scheduled an event that morning, so I won't be able to attend. I'd been looking forward to the discussion, and I'm disappointed to miss it. Could I move my reservation to next week's session? If that's full, would joining online be possible? Please let me know which option works. Thanks for your help.",
        vocab: [["sign up for", "~에 신청하다"], ["look forward to", "~을 기대하다"], ["move my reservation", "예약을 변경하다"], ["join online", "온라인으로 참여하다"]]
      },
      life: {
        title: "이탈리아 호텔에서 체크인하기",
        intro: "이탈리아 가족여행 중 호텔에서 예약과 조식 시간을 확인하는 연습 대화입니다. 시간은 예시입니다.",
        questions: ["Check in at your hotel and ask about breakfast."],
        idea: "예약자 이름과 여권을 제시하고 조식 시간과 짐 보관 가능 여부를 확인합니다.",
        answer: "Guest: Hello, I have a reservation under Choi.\nReceptionist: Welcome. May I see your passports?\nGuest: Of course. Here they are.\nReceptionist: Thank you. Your room is ready.\nGuest: Is breakfast included?\nReceptionist: Yes, it's served from seven to ten.\nGuest: Can we leave our bags here after checkout?\nReceptionist: Certainly. We can keep them at reception.\nGuest: That's great. Thank you for your help.\nReceptionist: You're welcome. Enjoy your stay!",
        vocab: [["a reservation under Choi", "최 씨 이름으로 한 예약"], ["Is breakfast included?", "조식이 포함되어 있나요?"], ["leave our bags here", "여기에 짐을 맡기다"]]
      }
    },
    "2026-11-03": {current: topics[5], life: everydayTopics[5]},
    "2026-11-04": {current: topics[6], life: everydayTopics[6]},
    "2026-11-05": {current: topics[0], life: everydayTopics[0]},
    "2026-11-06": {current: topics[1], life: everydayTopics[1]},
    "2026-11-07": {current: topics[2], life: everydayTopics[2]},
    "2026-11-08": {
      current: {
        title: "COP31과 기후 대응",
        intro: "AP는 COP31을 앞두고 기후 약속의 실행, 화석연료 전환, 취약국 지원이 주요 과제라고 전했습니다.",
        questions: ["What should countries focus on at COP31?"],
        idea: "나라들이 기후 약속을 실제 행동으로 옮겨야 한다고 말해 보세요.",
        answer: "Countries should turn climate promises into real action. They can use more clean energy and help communities prepare for extreme weather. I think working together is important.",
        vocab: [["turn promises into action", "약속을 행동으로 옮기다"], ["clean energy", "청정에너지"], ["work together", "함께 협력하다"]],
        links: [["Leaders meet for climate talks after year of disasters, energy shocks", "https://apnews.com/article/cop31-turkey-climate-change-fossil-fuels-6ce625b0e3d4ed0ab093df4e5f9c86ad", "AP · 2026-11-06"]]
      },
      life: {
        title: "집에서 커피 마시기",
        intro: "집에서 커피를 마시는 평범한 습관을 짧게 말해 보세요.",
        questions: ["How do you usually enjoy coffee at home?"],
        idea: "언제 마시는지, 어떤 커피를 좋아하는지, 그때 기분을 말합니다.",
        answer: "I usually drink coffee at home in the morning. I make a simple cup and enjoy it at the kitchen table. It helps me feel ready for the day.",
        vocab: [["in the morning", "아침에"], ["make a cup of coffee", "커피 한 잔을 만들다"], ["feel ready for the day", "하루를 시작할 준비가 되다"]]
      }
    },
    "2026-11-09": {
      current: {
        title: "AI 안전을 평가하는 독립 기관",
        intro: "AP는 미국의 AI 안전 평가 조직이 백악관에 보고하게 될 가능성과 독립성 우려를 보도했습니다. AI를 평가할 때 전문성과 독립성을 어떻게 지킬지 생각해 보세요.",
        questions: ["Why should AI safety reviewers work independently?"],
        idea: "새 기술을 평가하는 사람은 장점과 위험을 솔직히 살펴야 한다고 말하고, 독립적인 검토가 신뢰를 높이는 이유를 덧붙이세요.",
        answer: "AI can be useful, but it may also create new risks. I think independent experts should check how these systems work. They should be able to share problems honestly, even when the results are uncomfortable. Clear rules can help protect the public. At the same time, reviewers should explain their findings in simple language. This can help people make informed decisions about AI.",
        vocab: [["independent experts", "독립적인 전문가들"], ["share problems honestly", "문제를 솔직히 알리다"], ["informed decisions", "정보에 근거한 결정"]],
        links: [["Staff at the US center for AI safety are reporting to the White House", "https://apnews.com/article/d3318eb2cf011df53e9ddb3e03d25f13", "AP · 2026-11-08"]]
      },
      life: {
        title: "퇴근 후 동네 산책",
        intro: "퇴근 후 가까운 곳을 걷는 평범한 일상을 말해 보세요.",
        questions: ["What do you usually see on a walk near your home?"],
        idea: "언제 누구와 걷는지, 산책 중 본 것과 기분을 차례로 말합니다.",
        answer: "I sometimes take a short walk near my home after work. I usually walk with my wife around the neighborhood. We see small shops and people walking their dogs. The fresh air helps me relax after a busy day. We do not walk for a long time, but it is a nice way to spend time together.",
        vocab: [["take a short walk", "짧게 산책하다"], ["around the neighborhood", "동네 주변을"], ["fresh air", "신선한 공기"]]
      }
    },
    "2026-11-10": {
      current: {
        title: "여행 중 계획이 바뀐 경험",
        intro: "오픽 AL에서 자주 연습하는 과거 경험 말하기 주제입니다. 예상치 못한 문제와 대처 방법, 그때의 감정을 구체적으로 이어 말해 보세요.",
        questions: ["Tell me about a trip when something did not go as planned. What happened, how did you handle it, and how did you feel afterward?"],
        idea: "여행 장소와 원래 계획을 먼저 설명하고, 일정이 틀어진 원인과 직접 취한 조치, 결과와 배운 점까지 시간 순서로 말합니다.",
        answer: "I'd like to talk about a family trip we took a while ago. We planned to visit a famous attraction in the morning, but heavy rain started on our way there. At first, we were disappointed because we had already bought tickets. I checked the weather and found a nearby indoor museum, so we changed our plan and spent a few hours there instead. By the time the rain stopped, we were already enjoying ourselves. Looking back, the change made the day more memorable, and I learned that it helps to have a flexible backup plan.",
        vocab: [["not go as planned", "계획대로 되지 않다"], ["change our plan", "계획을 바꾸다"], ["a backup plan", "대안·예비 계획"]]
      },
      life: {
        title: "주말 아침의 여유",
        intro: "주말 아침에 평소 어떻게 시간을 보내는지 간단히 말해 보세요.",
        questions: ["What do you usually do on a weekend morning?"],
        idea: "일어나는 시간, 아침에 하는 일, 주말 아침을 좋아하는 이유를 말합니다.",
        answer: "On weekend mornings, I usually get up a little later than on weekdays. I make coffee and have a simple breakfast at home. Sometimes I read the news or talk with my family. I like these quiet mornings because I can relax and start the day slowly.",
        vocab: [["get up a little later", "조금 늦게 일어나다"], ["a simple breakfast", "간단한 아침 식사"], ["start the day slowly", "하루를 여유롭게 시작하다"]]
      }
    },
    "2026-11-11": {
      current: {
        title: "식당 예약 문제 해결 역할극",
        intro: "식당에 도착했는데 예약이 확인되지 않는 상황을 정중하게 해결하는 연습입니다. 상황 설명과 대안 요청을 자연스럽게 이어 보세요.",
        questions: ["You arrive at a restaurant, but the staff cannot find your reservation. Explain the problem and ask them to help you find a solution."],
        idea: "예약한 시간과 이름을 차분히 말하고, 확인을 부탁한 뒤 대기나 다른 자리 같은 현실적인 대안을 요청합니다. 해결된 결과와 안도한 기분으로 마무리하세요.",
        answer: "Hi, I have a reservation for two at seven under the name Choi, but I don't see it on your list. Could you check once more, please? I booked it online yesterday, and I can show you the confirmation email. My family is waiting outside, but we don't mind waiting for a few minutes if the table isn't ready. Could you let us know how long it might take? Oh, you found it under a different spelling? That's great. Thank you for checking. We'll wait here until our table is ready.",
        vocab: [["under the name", "~라는 이름으로"], ["confirmation email", "예약 확인 이메일"], ["Could you check once more?", "한 번 더 확인해 주시겠어요?"]]
      },
      life: {
        title: "출근 전 아침 일상",
        intro: "출근하는 날 아침에 하는 일을 쉬운 순서로 짧게 설명해 보세요.",
        questions: ["What do you usually do before you leave for work in the morning?"],
        idea: "일어나서 준비하는 순서와 아침에 꼭 하는 일을 말하고, 그 습관이 왜 도움이 되는지 덧붙입니다.",
        answer: "On workdays, I usually get up around seven. I wash up, get dressed, and have a quick breakfast. Before I leave, I check the weather and make sure I have my keys. My routine is simple, but it helps me feel ready for work. I try to leave home on time so I don't have to rush.",
        vocab: [["get dressed", "옷을 입다"], ["make sure", "확인하다"], ["have to rush", "서둘러야 하다"]]
      }
    },
    "2026-11-12": {
      current: {
        title: "불량 상품 교환 요청 역할극",
        intro: "새로 산 이어폰에서 소리가 한쪽만 나는 문제를 매장에 설명하고 교환을 요청하는 상황입니다. 실제 OPIc 연습용 역할극이며 특정 실제 출제문제는 아닙니다.",
        questions: ["You bought a pair of headphones, but only one side works. Call the store, explain what happened, and ask how you can exchange them."],
        idea: "이번 문항은 과거 경험 회상이 아니라 매장에 직접 전화하는 역할극입니다. 인사 → 전화한 이유 → 문제 설명 → 교환 가능 여부와 준비물 질문 → 감사 인사 순으로 실제 통화처럼 답하세요.",
        answer: "Hello, I'm calling about a pair of wireless headphones I bought at your store last Friday. I noticed that only the left side works, even after I charged them and checked the settings. Could I exchange them for a new pair? I still have the receipt and the original box. Is there anything else I need to bring, and would it be okay if I came by after work today? Great, I'll bring everything with me. Thank you for your help. I look forward to getting this sorted out.",
        vocab: [["I'm calling about…", "~에 관해 전화드렸어요"], ["Could I exchange them?", "교환할 수 있을까요?"], ["get this sorted out", "이 일을 해결하다"]]
      },
      life: {
        title: "평소 장보기 습관",
        intro: "평소 어디서 장을 보고 어떤 물건을 사는지 쉬운 문장으로 말해 보세요.",
        questions: ["Where do you usually go grocery shopping, and what do you normally buy?"],
        idea: "주로 가는 가게와 자주 사는 물건 두세 가지, 장을 보는 시간을 간단히 소개하고 그곳을 편하게 느끼는 이유를 덧붙입니다.",
        answer: "I usually go grocery shopping at a supermarket near my home. I buy fruit, vegetables, milk, and a few things for dinner. I often go on the weekend with my wife, so we can choose what we need together. The store is easy to get to, and it has a good selection. I try to make a short shopping list before I go. That helps me save time and avoid buying too many things.",
        vocab: [["go grocery shopping", "장을 보러 가다"], ["a good selection", "다양한 선택지"], ["make a shopping list", "장보기 목록을 만들다"]]
      }
    },
    "2026-11-13": {
      current: {
        title: "온라인 쇼핑과 매장 쇼핑 비교",
        intro: "온라인과 오프라인에서 물건을 살 때의 차이를 실제 경험과 함께 비교해 보세요. 특정 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["Compare shopping online with shopping at a store. Which do you prefer, and why?"],
        idea: "편리함, 직접 확인할 수 있는 점, 배송 대기 같은 기준을 비교하고 어떤 상황에서 어느 방식을 고르는지 구체적인 예를 덧붙입니다.",
        answer: "I shop both online and at physical stores, but I use them for different things. Online shopping is convenient because I can compare prices at home and order something anytime. However, delivery can take a few days, and the item may look different in person. At a store, I can check the size and quality right away, but it takes time to travel there. For example, I usually buy household supplies online, while I prefer trying on clothes at a store. Overall, I choose the option that saves me time without sacrificing quality.",
        vocab: [["compare prices", "가격을 비교하다"], ["in person", "직접·실물로"], ["without sacrificing quality", "품질을 희생하지 않고"]]
      },
      life: {
        title: "평소 점심 식사",
        intro: "보통 점심을 어디서 누구와 먹는지 쉬운 문장으로 말해 보세요.",
        questions: ["Where do you usually have lunch, and what do you like to eat?"],
        idea: "점심을 먹는 장소와 자주 먹는 음식, 점심시간에 하는 일을 간단히 설명합니다.",
        answer: "On workdays, I usually have lunch near my office. I often eat with my coworkers at a small restaurant. We choose simple meals like soup, rice, or noodles. After lunch, I sometimes take a short walk before going back to work. It is a nice break in the middle of the day, and I enjoy talking with my coworkers.",
        vocab: [["on workdays", "평일에는"], ["a short walk", "짧은 산책"], ["in the middle of the day", "하루 중간에"]]
      }
    },
    "2026-11-14": {
      current: {
        title: "동네 공원에서 보내는 시간",
        intro: "집 근처 공원의 모습과 그곳에서 즐기는 활동을 구체적으로 묘사해 보세요. 특정 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["Describe a park in your neighborhood. What does it look like, and what do you usually do there?"],
        idea: "공원의 위치와 눈에 띄는 시설을 먼저 소개한 뒤, 누구와 언제 방문하는지와 그곳에서 하는 일을 예로 듭니다. 공원이 일상에 주는 느낌으로 마무리하세요.",
        answer: "There is a small park about ten minutes from my home. It has a walking path, a playground, and several benches under tall trees. I usually go there in the evening when the weather is nice. Sometimes I walk around the path with my wife, and other times I just sit on a bench and watch people pass by. The park is not very large, but it feels peaceful because it is surrounded by trees. I like having a green place nearby where I can take a short break from my busy routine.",
        vocab: [["walking path", "산책로"], ["surrounded by trees", "나무로 둘러싸인"], ["take a short break", "잠깐 쉬다"]]
      },
      life: {
        title: "주말에 하는 집안일",
        intro: "주말에 보통 어떤 집안일을 하는지 쉬운 순서로 이야기해 보세요.",
        questions: ["What household chores do you usually do on the weekend?"],
        idea: "주로 하는 일 두세 가지와 함께하는 사람, 집안일을 끝낸 뒤의 기분을 간단히 덧붙입니다.",
        answer: "On the weekend, I usually help with a few chores at home. I tidy up the living room and take out the recycling. My wife and I sometimes clean the kitchen together after breakfast. We do not spend the whole day doing chores, but it feels nice when the house is neat. Afterward, I can relax and enjoy the rest of the day with my family.",
        vocab: [["tidy up", "정리하다"], ["take out the recycling", "재활용품을 내놓다"], ["the house is neat", "집이 깔끔하다"]]
      }
    },
    "2026-11-15": {
      current: {
        title: "평소 운동 습관",
        intro: "운동을 언제, 어디서, 얼마나 자주 하는지 구체적인 일상 예와 함께 말해 보세요. 특정 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["What kind of exercise do you usually do, and how do you fit it into your week?"],
        idea: "주로 하는 운동과 시간대를 말하고, 바쁜 주에도 이어 가는 방법이나 운동 후 달라지는 기분을 덧붙입니다.",
        answer: "I try to stay active even when I have a busy week. I usually take a brisk walk near my home after dinner, about three times a week. It takes around thirty minutes, so it is easy to fit into my schedule. If the weather is bad, I do some simple stretching at home instead. I do not follow a strict workout plan, but being consistent helps me feel less stressed and sleep better. For me, choosing an activity that is easy to repeat is the key to making exercise part of my routine.",
        vocab: [["stay active", "활동적으로 지내다"], ["fit into my schedule", "일정에 맞추다"], ["be consistent", "꾸준히 하다"]]
      },
      life: {
        title: "잠들기 전의 저녁 습관",
        intro: "잠자리에 들기 전에 보통 하는 일을 쉬운 문장으로 말해 보세요.",
        questions: ["What do you usually do before you go to bed?"],
        idea: "잠들기 전 하는 일 두세 가지와 그 습관이 편안한 잠에 어떻게 도움이 되는지 말합니다.",
        answer: "Before I go to bed, I usually take a shower and get ready for the next day. I put my phone away and read for a few minutes. This simple routine helps me relax after a busy day. I try to go to bed at about the same time every night.",
        vocab: [["get ready for the next day", "다음 날을 준비하다"], ["put my phone away", "휴대전화를 치우다"], ["relax after a busy day", "바쁜 하루 뒤에 쉬다"]]
      }
    },
    "2026-11-16": {
      current: {
        title: "식당에서 기억에 남는 식사 경험",
        intro: "식당에서 먹었던 기억에 남는 한 끼를 구체적으로 떠올려 보세요. 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["Tell me about a memorable meal you had at a restaurant. Where were you, who was with you, and what made the meal special?"],
        idea: "언제 누구와 어느 식당에 갔는지 소개한 뒤, 주문한 음식이나 예상 밖의 작은 일, 함께한 사람들의 반응을 시간 순서로 말하고 왜 기억에 남는지 마무리합니다.",
        answer: "One memorable meal I had was at a small seafood restaurant near the coast. I went there with my family during a weekend trip. The place was simple, but we could see the harbor from our table. We ordered grilled fish and a few local side dishes, and everything tasted very fresh. While we were eating, the owner recommended a dish we had never tried before. We decided to share it, and it turned out to be our favorite part of the meal. We talked and laughed for a long time, so dinner felt less like just eating and more like spending quality time together. I still remember that restaurant because the food, the view, and the company all came together perfectly.",
        vocab: [["near the coast", "해안 근처에"], ["recommend a dish", "음식을 추천하다"], ["quality time", "뜻깊은 시간"]]
      },
      life: {
        title: "아침에 마시는 음료",
        intro: "아침에 자주 마시는 음료와 그때 하는 일을 쉬운 영어로 설명해 보세요.",
        questions: ["What do you usually drink in the morning?"],
        idea: "무엇을 언제 마시는지, 직접 준비하는지, 그 음료가 아침에 어떤 기분을 주는지 짧게 말합니다.",
        answer: "I usually drink a cup of coffee in the morning. I make it at home before I get ready for work. I like having a few quiet minutes at the kitchen table. It helps me wake up and start my day in a good mood.",
        vocab: [["a cup of coffee", "커피 한 잔"], ["get ready for work", "출근 준비를 하다"], ["wake up", "잠을 깨다"]]
      }
    },
    "2026-11-17": {
      current: {
        title: "가족 행사에서 기억에 남는 순간",
        intro: "가족 행사에서 기억에 남는 순간을 장소·사람·작은 사건과 함께 묘사해 보세요. 특정 실제 출제문제가 아닌 AL 연습 예시입니다.",
        questions: ["Describe a family event you remember well. What happened, and why was it special to you?"],
        idea: "행사와 모인 사람들을 소개하고, 기억에 남는 작은 장면과 그때의 기분을 구체적으로 말한 뒤 지금도 소중하게 느끼는 이유로 마무리합니다.",
        answer: "One family event I remember well was my parents' anniversary dinner. We booked a quiet restaurant and invited a few close relatives. At first, everyone was busy catching up, but then my sister showed an old family photo on her phone. We started sharing stories about the people in the picture, and even my parents laughed at some of the old memories. The dinner was simple, but the warm conversation made it feel special. I enjoyed seeing everyone relax and spend time together. I still remember that evening because it reminded me how much I value our family traditions.",
        vocab: [["catch up", "그동안의 소식을 나누다"], ["share stories", "이야기를 나누다"], ["family traditions", "가족 전통"]]
      },
      life: {
        title: "동료와 주말 계획 이야기하기",
        intro: "친구나 동료와 주말 계획을 묻고 답하는 쉬운 일상 영어 회화입니다.",
        questions: ["You meet a coworker on Monday. Ask about their weekend and talk about your plans for the coming weekend."],
        idea: "주말에 한 일과 기분을 간단히 말하고, 상대에게 질문한 뒤 다음 주말 계획을 주고받습니다.",
        answer: "A: Hi, how was your weekend?\nB: It was nice. I stayed home and watched a movie.\nA: That sounds relaxing. What movie did you watch?\nB: I watched a comedy with my family. We all enjoyed it.\nA: What are you doing this weekend?\nB: I’m going to visit a new café near my home.\nA: That sounds fun. Do you go there often?\nB: No, it will be my first time. I heard the coffee is good.\nA: I hope you have a great time.\nB: Thanks! How about you?",
        vocab: [["How was your weekend?", "주말 어땠어요?"], ["That sounds relaxing.", "편안했겠네요."], ["How about you?", "당신은요?"]]
      }
    },
    "2026-11-18": {
      current: {
        title: "평소 출퇴근 교통수단과 이동 습관",
        intro: "평소 출퇴근할 때 이용하는 교통수단과 이동 과정을 구체적으로 묘사해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["How do you usually commute to work? Describe your route and what you like or dislike about it."],
        idea: "주로 이용하는 교통수단과 이동 시간, 환승이나 길에서 하는 일을 소개하고 편리한 점과 불편한 점을 비교해 마무리합니다.",
        answer: "I usually commute to work by subway because it is more predictable than driving during rush hour. I walk to the station near my home and take one train to the area around my office. The whole trip takes about forty minutes. I often listen to music or check my schedule while I ride. The subway can get crowded, especially on rainy days, but I do not have to worry about traffic or finding a parking space. Overall, it is a convenient way to get to work, and I can use the travel time to prepare for my day.",
        vocab: [["commute to work", "출퇴근하다"], ["during rush hour", "출퇴근 혼잡 시간에"], ["a convenient way to", "~하기 편리한 방법"]]
      },
      life: {
        title: "약국에서 감기약 문의하기",
        intro: "몸이 좋지 않아 약국에서 증상을 설명하고 알맞은 약을 묻는 쉬운 생활 영어 대화입니다.",
        questions: ["You have a sore throat and a cough. Ask a pharmacist for help and check how to take the medicine."],
        idea: "약사에게 증상을 말하고 약 복용법과 주의사항을 간단히 확인합니다.",
        answer: "A: Hello. How can I help you?\nB: I have a sore throat and a cough.\nA: Do you have a fever?\nB: No, I don't think so.\nA: This medicine may help with your symptoms.\nB: How often should I take it?\nA: Take one tablet after a meal, three times a day.\nB: Should I avoid anything while taking it?\nA: It may make you sleepy, so don't drive after taking it.\nB: Okay. Thank you for explaining that.",
        vocab: [["a sore throat", "목이 아픔"], ["after a meal", "식사 후에"], ["make you sleepy", "졸리게 하다"]]
      }
    },
    "2026-11-19": {
      current: {
        title: "비 오는 날 계획이 바뀐 경험",
        intro: "비나 날씨 때문에 계획이 바뀌었던 과거 경험을 시간 순서대로 말해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time when bad weather changed your plans. What had you planned to do, and what did you do instead?"],
        idea: "원래 계획과 갑작스러운 폭우, 계획이 바뀔 때의 실망감, 오래된 공장을 개조한 베이커리 카페의 분위기를 순서대로 묘사합니다. 가족과 보낸 구체적인 순간을 더하고, 처음 예상과 달리 더 좋은 추억이 된 점으로 마무리합니다.",
        answer: "Well, I remember one particular weekend when the weather completely ruined our original plans. I had planned to go hiking with my family at a nearby mountain, and we were really looking forward to spending some quality time outdoors. However, when we woke up that morning, it was pouring rain. At first, I was a little disappointed because we had been looking forward to the trip, but I didn't want to let the bad weather ruin our weekend. So, we looked for an alternative and ended up visiting a huge bakery café nearby. It used to be an old factory, but it had been beautifully renovated into a modern and stylish café. The high ceilings and spacious interior were so impressive that it felt more like an art gallery than an ordinary café. The food and drinks were a little pricey, but everything was delicious. Most importantly, I enjoyed spending time with my children, chatting, eating good food, and taking pictures together. Looking back, it turned out even better than I expected. We couldn't go hiking, but we ended up making another wonderful family memory. I guess unexpected changes can sometimes lead to the best experiences!",
        vocab: [["We were really looking forward to it.", "정말 기대하고 있었어요."], ["It was pouring rain.", "비가 억수같이 내렸어요."], ["I was a little disappointed.", "조금 실망했어요."], ["I didn't want to let it ruin our weekend.", "그것 때문에 주말을 망치고 싶지 않았어요."], ["We ended up visiting a café.", "결국 카페에 가게 됐어요."], ["What made the place so special was…", "그곳이 특별했던 이유는…"], ["It turned out better than I expected.", "예상보다 더 좋았어요."]]
      },
      life: {
        title: "동료에게 점심 메뉴 제안하기",
        intro: "직장에서 동료와 점심 메뉴를 편하게 의논하는 쉬운 영어 대화입니다.",
        questions: ["Talk with a coworker about where to have lunch and agree on a place."],
        idea: "서로 원하는 음식을 묻고, 가까운 식당을 제안한 뒤 함께 가기로 정합니다.",
        answer: "A: Are you ready for lunch?\nB: Almost. What would you like to eat?\nA: How about noodles today?\nB: That sounds good. Do you know a place nearby?\nA: There is a small noodle shop across the street.\nB: Is it usually busy?\nA: Not too busy around this time.\nB: Great. Let's go there together.\nA: Sure. I'll get my coat.\nB: I'll meet you by the elevator.",
        vocab: [["What would you like?", "무엇을 드시고 싶어요?"], ["across the street", "길 건너편에"], ["Let's go there together.", "같이 거기 가요."]]
      }
    },
    "2026-11-20": {
      current: {
        title: "동네 공원에서 운동 계획이 바뀐 경험",
        intro: "동네 공원에서 운동하려다 예상과 다른 상황을 만난 경험을 구체적으로 이야기해 보세요. 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time you went to a park to exercise but something unexpected changed your plan. What had you planned, what happened, and how did you feel?"],
        idea: "운동 계획과 공원 분위기를 소개하고, 예상 밖 문제와 당시 감정을 말한 뒤 현장에서 한 행동·생생한 장면·결과와 배운 점을 시간 흐름에 따라 덧붙입니다.",
        answer: "A few months ago, I had planned to jog around a riverside park near my home before dinner. I had checked the weather the night before, so I thought the evening would be cool and clear. When I arrived, though, a group of children was practicing for a school performance, and the main path was crowded with families. I felt a little frustrated because I had already changed into my running shoes and was short on time. Instead of turning around, I walked toward a quieter garden at the far end of the park. The air smelled damp after a brief shower, and tiny drops were still shining on the leaves. I began doing stretches beside a wooden bench, then followed a narrow path along the river. As I was walking, I noticed an older man teaching his grandson how to skip stones. The boy finally made one stone bounce three times, and they both cheered. I ended up jogging less than I had planned, but I stayed longer and enjoyed the peaceful view. Looking back, the unexpected crowd had led me to a calmer corner of the park. I learned that a flexible plan can make an ordinary workout surprisingly memorable.",
        vocab: [["riverside park", "강변 공원"], ["short on time", "시간이 부족한"], ["turn around", "되돌아가다"], ["at the far end", "가장 먼 쪽에"], ["skip stones", "물수제비를 뜨다"], ["end up doing", "결국 ~하게 되다"]]
      },
      life: {
        title: "카페에서 포장 주문하기",
        intro: "카페에서 음료를 주문하고 포장 여부와 추가 요청을 말하는 쉬운 일상 영어 회화입니다.",
        questions: ["You are at a café. Order a drink to go and ask for one small change."],
        idea: "원하는 음료를 주문하고 포장해 달라고 한 뒤 얼음이나 우유에 관한 간단한 요청을 주고받습니다.",
        answer: "A: Hi! What can I get for you?\nB: Could I have a medium iced latte, please?\nA: Sure. Is that for here or to go?\nB: To go, please.\nA: Would you like regular or oat milk?\nB: Oat milk, please.\nA: No problem. Anything else?\nB: Could you make it less sweet?\nA: Of course. Your total is five dollars.\nB: Here you go. Thanks!",
        vocab: [["Could I have ...?", "~을 주시겠어요?"], ["to go", "포장으로"], ["less sweet", "덜 달게"]]
      }
    },
    "2026-11-22": {current: daily.current, life: daily.life},
    "2026-11-23": {
      current: {
        title: "교통 문제로 약속에 늦을 뻔한 경험",
        intro: "이동 중 교통 문제가 생겨 약속 계획을 바꿨던 경험을 말해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time when a transportation problem disrupted your plans. What had you planned, how did you react, and what happened in the end?"],
        idea: "약속의 배경과 이동 계획을 말하고, 예상 밖 교통 문제와 감정, 현장에서 취한 행동을 구체적으로 묘사하세요. 결과와 다음에 배운 점으로 자연스럽게 마무리합니다.",
        answer: "A few months ago, I was supposed to meet an old friend for dinner downtown. We had chosen a small restaurant near the station, and I had even checked the route before leaving home. I was riding the bus when traffic suddenly came to a standstill. Cars barely moved, and the red brake lights stretched down the wet street. At first, I felt anxious because our reservation was in less than twenty minutes. I texted my friend, explained what was happening, and checked the map on my phone. It turned out that a minor accident had blocked the main road. Rather than wait, I got off at the next stop and walked to a subway station. While I was hurrying down the stairs, I could hear the train doors beeping, but I still made it just in time. My friend had already told the restaurant we might be late, so they held our table. We arrived a little breathless and laughed about the unexpected detour over dinner. Looking back, I was glad I had stayed calm and kept my friend informed. I learned to leave a little extra time and to consider another route before a busy evening out.",
        vocab: [["come to a standstill", "완전히 멈추다"], ["stretch down the street", "길을 따라 길게 이어지다"], ["get off at the next stop", "다음 정류장에서 내리다"], ["unexpected detour", "예상치 못한 우회"], ["stay calm", "침착함을 유지하다"]]
      },
      life: {
        title: "동료에게 회의 시간 바꾸기 요청하기",
        intro: "급한 일이 생겨 동료에게 회의 시간을 바꿀 수 있는지 정중히 묻는 상황입니다.",
        questions: ["Ask a coworker to move a meeting and agree on another time."],
        idea: "일정 변경 이유를 짧게 말하고 가능한 시간을 제안한 뒤 상대의 선택을 확인합니다.",
        answer: "A: Hi, do you have a minute?\nB: Sure. What's up?\nA: Could we move our meeting to this afternoon?\nB: I have a call at two. Would three work?\nA: Three is perfect for me.\nB: Great. I'll update the calendar invite.\nA: Thanks. Something urgent came up this morning.\nB: No problem. I hope everything is okay.\nA: It is, thanks for understanding.\nB: See you at three, then!",
        vocab: [["Could we move ...?", "~을 옮길 수 있을까요?"], ["Would three work?", "3시는 괜찮으세요?"], ["Thanks for understanding.", "이해해 줘서 고마워요."]]
      }
    },
    "2026-11-24": {
      current: {
        title: "영화관에서 계획이 바뀐 기억에 남는 경험",
        intro: "영화를 보러 갔다가 예상 밖의 일로 계획을 바꾼 경험을 구체적인 장면과 함께 이야기해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a memorable time you went to a movie theater. What had you planned, what unexpected thing happened, and how did the experience turn out?"],
        idea: "누구와 어떤 영화를 보려 했는지 배경을 설명하고, 갑작스러운 문제와 감정·대응을 말합니다. 영화관의 소리와 모습, 예상 밖의 결과와 배운 점까지 자연스럽게 이어 보세요.",
        answer: "Last winter, I had planned to see a popular movie with my younger son at a theater near our home. We had bought the tickets online, and I had promised him we would get popcorn before the show. When we arrived, though, the lobby was packed, and the ticket machine had stopped working. I was worried we might miss the opening, while my son looked disappointed and kept checking the time. I asked an employee for help, and she scanned the confirmation on my phone. As we hurried upstairs, the smell of buttery popcorn followed us, and the sound of previews was already coming through the auditorium doors. We slipped into our seats just as the lights dimmed. Then, halfway through the movie, the screen briefly went black. The staff apologized and gave everyone free drink vouchers while they restarted it. Surprisingly, the short pause made us laugh and talk about our favorite scenes afterward. We left later than expected, but the outing felt more memorable than a perfectly smooth visit. Looking back, I learned that staying patient can turn a small inconvenience into a good story to share.",
        vocab: [["the lobby was packed", "로비가 사람들로 가득했다"], ["miss the opening", "영화 시작 부분을 놓치다"], ["slip into our seats", "재빨리 자리에 들어가다"], ["go black", "화면이 꺼지다"], ["a small inconvenience", "작은 불편"]]
      },
      life: {
        title: "기차역에서 플랫폼 묻기",
        intro: "역에서 열차 플랫폼을 확인하고 표와 출발 시간을 묻는 쉬운 생활 영어 대화입니다.",
        questions: ["You are at a train station. Ask a staff member which platform your train leaves from and confirm the departure time."],
        idea: "목적지를 말하고 플랫폼과 출발 시각을 확인한 뒤, 승강장으로 가는 방법을 물어봅니다.",
        answer: "A: Excuse me, does the train to Busan leave from here?\nB: Let me check your ticket. It's leaving from platform four.\nA: Thanks. What time does it depart?\nB: It leaves at 10:20, in about fifteen minutes.\nA: Is platform four upstairs?\nB: Yes. Take the escalator on your left.\nA: Great. Do I need to scan my ticket before boarding?\nB: No, just show it to the staff at the gate.\nA: Got it. Thanks for your help.\nB: You're welcome. Have a nice trip!",
        vocab: [["leave from platform four", "4번 승강장에서 출발하다"], ["in about fifteen minutes", "약 15분 후에"], ["Have a nice trip!", "즐거운 여행 되세요!"]]
      }
    },
    "2026-11-25": {
      current: {
        title: "쇼핑 중 품절을 다른 선택으로 바꾼 경험",
        intro: "필요한 물건을 사러 갔다가 예상치 못한 상황 때문에 계획을 바꾼 경험을 이야기해 보세요. 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time when a shopping trip did not go as planned. What were you looking for, what happened, and how did you respond?"],
        idea: "무엇을 사려 했는지와 계획을 소개하고, 품절 사실을 알았을 때의 감정을 말하세요. 매장 분위기와 직접 살펴본 행동을 묘사한 뒤, 대안을 찾으며 생긴 뜻밖의 결과로 마무리합니다.",
        answer: "Last Saturday, I went to a home store for a desk lamp. I had measured the space beside my computer, so I knew the size. The store played soft music. My favorite model was sold out, and I felt disappointed because I wanted to finish my study corner. Instead of leaving, I asked an employee for alternatives. One lamp had a warmer light and a flexible neck. I tested it beside a display chair; it lit my book without shining on the screen. I bought it, and my corner felt cozier than expected. A frustrating trip became a pleasant surprise.",
        vocab: [["be sold out", "품절되다"], ["set up my desk", "책상을 꾸미다"], ["a flexible neck", "구부릴 수 있는 목 부분"], ["turn into a pleasant surprise", "기분 좋은 뜻밖의 일이 되다"]]
      },
      life: {
        title: "약국에서 감기약 묻기",
        intro: "가벼운 감기 증상에 맞는 약을 약사에게 묻고 복용 주의사항을 확인하는 생활 영어 대화입니다.",
        questions: ["You have a mild cold. Ask a pharmacist for help and check how to take the medicine."],
        idea: "증상을 간단히 말하고 약을 추천받은 뒤, 복용 횟수와 주의사항을 확인합니다.",
        answer: "A: Hi, I have a stuffy nose and a slight cough.\nB: How long have you had those symptoms?\nA: Since yesterday, but I don't have a fever.\nB: This cold medicine may help.\nA: How often should I take it?\nB: Take one tablet after meals, up to three times a day.\nA: Can I take it before driving?\nB: It may make you sleepy, so please be careful.\nA: Thanks. I'll take it after dinner.\nB: You're welcome. I hope you feel better soon!",
        vocab: [["a stuffy nose", "코막힘"], ["after meals", "식후에"], ["make you sleepy", "졸리게 하다"]]
      }
    },
    "2026-11-26": {
      current: {
        title: "공원 운동 중 갑자기 비를 만난 경험",
        intro: "공원에서 운동하던 중 예상 밖의 일이 생긴 경험을 말해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time when something unexpected happened while you were exercising outdoors. What was your plan, how did you react, and what happened in the end?"],
        idea: "운동 계획과 공원의 모습으로 시작해 갑작스러운 문제와 감정을 말하고, 직접 취한 행동과 예상 밖의 결과로 마무리합니다.",
        answer: "Last spring, I went to a riverside park for my usual evening walk. I planned three laps before sunset and left my umbrella at home. Halfway through my second lap, dark clouds gathered and rain poured down. I felt annoyed because my phone could get wet, so I ran to a shelter. We watched raindrops ripple across the river. A woman kindly lent me a plastic phone cover. When the rain eased, the sky turned pink, and I finished one short lap with her. I got home late, but the unexpected company made the workout memorable.",
        vocab: [["riverside park", "강변 공원"], ["gather", "모이다"], ["pour down", "억수같이 쏟아지다"], ["ease", "누그러지다"], ["far more memorable", "훨씬 더 기억에 남는"]]
      },
      life: {
        title: "카페에서 포장 주문하기",
        intro: "카페에서 음료를 주문하고 포장 여부와 우유 선택을 확인하는 쉬운 생활 영어 대화입니다.",
        questions: ["Order a drink at a cafe, ask for it to go, and check whether oat milk is available."],
        idea: "원하는 음료와 크기를 말하고 포장과 우유 선택을 차례로 확인합니다.",
        answer: "A: Hi, could I get a medium latte, please?\nB: Sure. Would you like it hot or iced?\nA: Iced, please. Can I get oat milk?\nB: Of course. Anything else?\nA: No, that's all. Could you make it to go?\nB: Certainly. What's your name for the order?\nA: It's Alex.\nB: Thanks, Alex. It'll be ready in a few minutes.\nA: Great. Where should I pick it up?\nB: At the counter on your right.",
        vocab: [["medium latte", "중간 크기 라테"], ["make it to go", "포장해 주세요"], ["pick it up", "찾아가다"]]
      }
    },
    "2026-11-27": {
      current: {
        title: "여행 중 길을 찾아 계획을 바꾼 경험",
        intro: "여행지에서 길을 찾다가 계획이 달라진 경험을 말해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time you got lost while traveling. Where were you going, what did you do, and how did things turn out?"],
        idea: "여행 목적과 원래 계획을 소개하고 길을 잃었을 때의 당황스러운 감정, 주변 풍경과 해결 행동을 설명한 뒤 뜻밖의 결과로 마무리합니다.",
        answer: "During a weekend trip, I planned to walk from the station to a small art museum. I had checked the route, but roadwork blocked the street, and my map app kept spinning. I felt nervous because the museum tour was about to start. After taking a breath, I asked a baker nearby for directions. The shop smelled like warm bread, and he drew a simple route on a paper bag. I followed the quiet alley he marked and arrived just in time. The detour led me past a beautiful old gate I would have missed otherwise.",
        vocab: [["roadwork blocked the street", "도로 공사로 길이 막혔다"], ["ask for directions", "길을 물어보다"], ["just in time", "딱 제시간에"], ["a detour", "우회로"]]
      },
      life: {
        title: "호텔에서 늦은 체크아웃 문의하기",
        intro: "호텔 프런트에 체크아웃 시간을 확인하고 조금 늦출 수 있는지 정중하게 묻는 생활 영어 대화입니다.",
        questions: ["Ask the hotel receptionist about checkout time and whether you can leave a little later."],
        idea: "기본 체크아웃 시간을 확인하고 늦은 체크아웃 가능 여부와 추가 요금을 물어봅니다.",
        answer: "A: Hi, what time is checkout today?\nB: Checkout is at 11 a.m.\nA: Could I leave about an hour later?\nB: Let me check if that's possible.\nA: Thank you. I have a late train.\nB: We can extend it until noon at no extra charge.\nA: That would be great. Do I need to let housekeeping know?\nB: No, I'll update your room now.\nA: Thanks for your help.\nB: You're welcome. Enjoy the rest of your stay!",
        vocab: [["What time is checkout?", "체크아웃이 몇 시인가요?"], ["at no extra charge", "추가 요금 없이"], ["the rest of your stay", "남은 투숙 기간"]]
      }
    },
    "2026-11-28": {
      current: {
        title: "온라인 쇼핑과 매장 쇼핑 비교",
        intro: "온라인 쇼핑과 직접 매장에 가서 쇼핑하는 방식의 차이를 비교해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Compare shopping online with shopping in a physical store. Which do you prefer, and why?"],
        idea: "두 방식의 장단점을 비교하고, 실제 물건을 주문하거나 매장에서 살펴본 경험을 짧게 덧붙여 자신의 선호를 설명합니다.",
        answer: "When I compare shopping online with visiting a store, I prefer going to a store for items I need to try, such as shoes. A few months ago, I ordered a pair online because the photos looked perfect. However, the shoes felt tight when they arrived, and returning them took several days. At a store, I can check the size and walk around before paying. Online shopping is convenient and often offers more choices, but a store gives me a better sense of fit. These days, I use both, depending on what I’m buying.",
        vocab: [["physical store", "오프라인 매장"], ["feel tight", "꽉 끼다"], ["return an item", "물건을 반품하다"], ["a better sense of fit", "더 정확한 착용감"]]
      },
      life: {
        title: "택배 보관함에서 소포 찾기",
        intro: "아파트 택배 보관함에서 비밀번호를 확인하고 소포를 찾는 상황입니다.",
        questions: ["Ask the front desk for help finding a parcel in your apartment building's locker."],
        idea: "택배 알림을 받았지만 보관함 위치를 모른다고 말하고, 보관함 번호와 여는 방법을 물어봅니다.",
        answer: "A: Hi, I got a message saying my package was delivered.\nB: Do you know which locker it's in?\nA: I'm not sure. Could you help me check?\nB: Of course. What's your apartment number?\nA: It's 1203.\nB: It looks like locker 18, by the side entrance.\nA: I see. Where can I find the access code?\nB: It's in the delivery text message.\nA: Got it. Thanks for your help.\nB: You're welcome. Let me know if it doesn't open.",
        vocab: [["package was delivered", "택배가 배달되다"], ["access code", "출입·이용 비밀번호"], ["by the side entrance", "옆 출입구 옆에"]]
      }
    },
    "2026-11-30": {
      current: {
        title: "딸의 발가락 부상으로 바뀐 일상",
        intro: "집에서 오빠와 놀던 딸이 발가락을 다쳐 3주간 치료를 받게 된 뒤, 등교와 출근으로 바빠진 일상과 아이들을 돌보는 행복을 이야기해 보세요. 특정 실제 시험문제가 아닌 OPIc AL 연습 예시입니다.",
        questions: ["Tell me about a time when your child got injured at home. What happened, and how did it affect your daily routine?"],
        idea: "집에서 다친 상황과 3주간의 치료를 설명하고, 매일 아침 딸을 등교시킨 뒤 출근하느라 정신없었던 일상을 말합니다. 바빴지만 아이를 돌볼 수 있어 감사했고, 아이들을 키우는 일이 행복하다는 느낌으로 마무리합니다.",
        answer: "I remember a hectic few weeks when my daughter broke a toe at home while playing with her older brother. The doctor said she needed treatment for about three weeks. My mornings suddenly became a race: I helped her get ready, drove her to school, and then rushed to work. I had to watch the clock, and every day felt busy. Still, I was glad I could take care of her. The extra trips were tiring, but seeing my children safe and happy reminded me that raising them is one of the happiest parts of my life.",
        vocab: [["break a toe", "발가락이 부러지다"], ["need treatment for three weeks", "3주간 치료가 필요하다"], ["my mornings became a race", "아침마다 정신없이 바빠졌다"], ["rush to work", "급히 출근하다"], ["one of the happiest parts of my life", "내 삶에서 가장 행복한 부분 중 하나"]]
      },
      life: {
        title: "밀라노 공항 입국심사",
        intro: "이탈리아 가족여행을 위해 밀라노 공항에 도착해 입국심사관의 질문에 답하는 상황입니다.",
        questions: ["You arrive at Milan airport. Answer the immigration officer's questions about your trip, length of stay, hotel, and return ticket."],
        idea: "방문 목적과 체류 기간을 짧고 또렷하게 답하고, 오늘 묵을 호텔과 귀국 항공권을 준비했다고 말합니다.",
        answer: "Officer: Good morning. May I see your passport?\nTraveler: Of course. Here you are.\nOfficer: What is the purpose of your visit?\nTraveler: We're here on a family vacation in Italy.\nOfficer: How long will you stay?\nTraveler: Nine days. We'll visit Milan, Venice, Florence, and Rome.\nOfficer: Where will you stay tonight?\nTraveler: At a hotel near Milano Centrale.\nOfficer: Do you have a return ticket?\nTraveler: Yes, here it is. Thank you.",
        vocab: [["the purpose of your visit", "방문 목적"], ["family vacation", "가족여행"], ["return ticket", "귀국 항공권"]]
      }
    },
    "2026-11-29": {
      current: {
        title: "교통 문제로 약속에 늦을 뻔한 경험",
        intro: "이동 중 예상치 못한 문제가 생겨 계획을 바꾼 경험을 이야기해 보세요. 실제 시험문제가 아니라 AL 연습용 예시입니다.",
        questions: ["Tell me about a time when a transportation problem disrupted your plans. What happened, and how did things turn out?"],
        idea: "어디에 가려 했는지와 원래 계획, 문제가 생겼을 때의 감정과 대처, 주변 풍경을 묘사하고 뜻밖의 결과로 마무리합니다.",
        answer: "Last spring, I was heading downtown to meet a friend for lunch. I planned to take the subway, but a signal problem stopped our train between stations. I felt anxious because I was already late. When the doors opened, I followed signs to a bus stop and asked which bus went downtown. The street was crowded, and buses crawled past rows of cherry trees. I arrived twenty minutes late, but my friend had found a quiet café nearby. We shared lunch there and laughed about my detour. Somehow, the delay led us to a place we liked even more.",
        vocab: [["signal problem", "신호 문제"], ["run late", "늦다·지각하다"], ["follow the signs", "표지판을 따라가다"], ["inch past", "천천히 지나가다"], ["end up", "결국 ~하게 되다"]]
      },
      life: {
        title: "카페에서 와이파이 비밀번호 묻기",
        intro: "카페에서 와이파이 연결이 필요해 직원에게 비밀번호를 묻는 짧은 생활 영어 대화입니다.",
        questions: ["Ask a café worker for the Wi-Fi password and check how long you can use the table."],
        idea: "와이파이가 있는지 묻고 비밀번호와 이용 시간을 간단히 확인합니다.",
        answer: "A: Excuse me, do you have Wi-Fi here?\nB: Yes, we do.\nA: Could I get the password, please?\nB: Sure. It's written on your receipt.\nA: Oh, I see it. Is there a time limit?\nB: You can stay for two hours.\nA: That's fine. Do I need to order anything else?\nB: No, you're all set.\nA: Great, thank you for your help.\nB: You're welcome. Enjoy your coffee!",
        vocab: [["Could I get the password?", "비밀번호를 알려주실 수 있나요?"], ["time limit", "이용 시간 제한"], ["You're all set.", "이제 준비됐어요·괜찮습니다."]]
      }
    }
  };
  const topicForDay = day => dailyHistory[dateKeyForDay(day)]?.current || daily.current;
  const everydayForDay = day => dateKeyForDay(day) >= "2026-12-03" ? dailyHistory[dateKeyForDay(day)]?.life || null : null;
  const title = document.getElementById("opic-today-title");
  if (title) {
    title.textContent = topicForDay(today).title;
    const lifeTitle = document.getElementById("opic-life-today-title");
    if (lifeTitle) lifeTitle.textContent = everydayForDay(today)?.title || "오늘의 회화 준비 중";
    const date = document.getElementById("opic-today-date");
    if (date) date.textContent = dateForDay(today);
  }
  const homeSummary = document.querySelector("#opic .panel p:last-of-type");
  if (homeSummary) homeSummary.textContent = "OPIc AL 질문·답변, 고득점 전략과 이탈리아 여행 영어회화를 연습합니다. 기본 영어 음성으로 들을 수 있습니다.";

  const stockCallout = document.querySelector("#ideas .callout");
  if (stockCallout) {
    let box = document.getElementById("daily-stock-outlook");
    if (!box) {
      box = document.createElement("div");
      box.id = "daily-stock-outlook";
      box.className = "callout";
      stockCallout.before(box);
    }
    box.innerHTML = '<strong>주식 전망 · 2026-12-02 갱신</strong><p><b>국내 · 코스닥 시대가 온다 · 하나증권 · 2026-12-01</b><br>전망: 정책 변화와 장기금리 안정이 뒷받침되면 코스닥이 코스피와의 수익률 격차를 좁힐 수 있다는 분석입니다. <a href="https://file.hanaw.com/download/research/FileServer/WEB/strategy/market_conditions/2026/11/30/DIN_261201.pdf" target="_blank" rel="noopener noreferrer">원문 ↗</a></p><p><b>해외 · Wall St futures gain as AI stocks extend recovery · Reuters / Investing.com · 2026-12-01</b><br>전망 요약: 기술주 반등의 지속 여부는 고용지표와 연준 금리 경로, AI 업종 규제 불확실성에 좌우될 수 있습니다. <a href="https://www.investing.com/news/stock-market-news/wall-st-futures-gain-as-ai-stocks-extend-recovery-5057856" target="_blank" rel="noopener noreferrer">원문 ↗</a></p><small>발행일을 확인한 자료의 전망 요약이며, 확정된 미래 사실이나 매매 추천이 아닙니다.</small>';
  }

  if (!document.getElementById("opic-questions")) return;
  let selectedDay = today;
  const setText = (id, value) => { document.getElementById(id).textContent = value; };
  const addItem = (list, label, description, url) => {
    const li = document.createElement("li");
    if (url) {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = label + " ↗";
      li.append(a);
      const small = document.createElement("small");
      small.textContent = description;
      li.append(small);
    } else {
      const strong = document.createElement("strong");
      strong.textContent = label;
      li.append(strong, document.createTextNode(description));
    }
    list.append(li);
  };
  function renderTopic(prefix, topic) {
    setText(prefix + "-title", topic.title);
    setText(prefix + "-intro", topic.intro);
    setText(prefix + "-idea", topic.idea);
    setText(prefix + "-answer", topic.answer);
    const questions = document.getElementById(prefix + "-questions");
    questions.replaceChildren();
    topic.questions.slice(0, 1).forEach(question => { const li = document.createElement("li"); li.textContent = question; questions.append(li); });
    const vocab = document.getElementById(prefix + "-vocab");
    vocab.replaceChildren();
    topic.vocab.slice(0, prefix === "opic" ? 7 : 3).forEach(([word, meaning]) => addItem(vocab, word, meaning));
  }
  const strategyBox = document.getElementById("opic-strategy");
  const legacyStrategy = strategyBox?.innerHTML || "";
  function renderStrategy(topic) {
    if (!strategyBox) return;
    if (dateKeyForDay(selectedDay) < "2026-12-09") { strategyBox.innerHTML = legacyStrategy; return; }
    strategyBox.replaceChildren();
    const add = (tag, text, cls) => { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; strategyBox.append(el); };
    add("h2", "오픽 고득점 전략 · 이 답변의 표현 팁");
    add("p", `${topic.title} — 위 답변에서 표현을 골라 내 경험에 맞게 바꿔 말해 보세요.`);
    if (!topic.tips?.length) add("p", "이 날짜의 답변별 표현 팁은 아직 준비 중입니다.");
    (topic.tips || []).forEach((tip, i) => {
      add("h3", `${i + 1}. ${tip.expression}`);
      add("p", tip.reason);
      add("blockquote", tip.example, "answer");
      add("p", tip.translation);
    });
    add("p", "예문은 답변에 모두 추가하지 말고 1~2개를 골라 기존 문장과 바꿔 연습하세요. 60~80단어는 짧은 연습 분량이며, 특정 표현 사용이 AL 등급을 보장하지는 않습니다.", "note");
  }
  function render() {
    setText("opic-date", dateForDay(selectedDay) + (selectedDay === today ? " · 오늘" : ""));
    renderTopic("opic", topicForDay(selectedDay));
    renderStrategy(topicForDay(selectedDay));
    const conversation = document.getElementById("opic-conversation");
    const life = everydayForDay(selectedDay);
    if (conversation) {
      conversation.hidden = !life;
      if (life) renderTopic("opic-life", life);
      else setText("opic-life-answer", "");
    }
    document.dispatchEvent(new Event("opic:render"));
    const earliestSavedDay = Math.round((Date.UTC(2026, 10, 3) - Date.UTC(2026, 9, 22)) / 86400000);
    const prev = document.getElementById("opic-prev");
    const next = document.getElementById("opic-next");
    if (prev) prev.disabled = selectedDay <= earliestSavedDay;
    if (next) next.disabled = selectedDay >= today;
  }
  render();
  const prevButton = document.getElementById("opic-prev");
  const todayButton = document.getElementById("opic-today");
  const nextButton = document.getElementById("opic-next");
  if (prevButton) prevButton.addEventListener("click", () => { selectedDay -= 1; render(); });
  if (todayButton) todayButton.addEventListener("click", () => { selectedDay = today; render(); });
  if (nextButton) nextButton.addEventListener("click", () => { if (selectedDay < today) selectedDay += 1; render(); });
})();
