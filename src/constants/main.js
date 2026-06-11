// intro
export const ANONYMOUS_LETTER = `

我决定致信于您，只因经上记着说：
「你们要彼此认罪，互相代求，使你们可以得医治。」
——雅各书 5:16

杀人的, 于牛年入会。 被杀的，于蛇年入会。
你们老外不懂这些。说了，你们便懂了。

这叫，牛鬼蛇神!`;

export const ANONYMOUS_LETTER_ENGLISH = {
  type: 'text',
  date: '2006-08',
  title: 'The new lead',
  revealed: true,
  isRead: false,
  content: `I have decided to write to you for this reason alone — it is written:

"Therefore confess your sins to each other and pray for each other so that you may be healed." — James 5:16

The killer, joined in the Year of the Ox. The victim, joined in the Year of the Snake.
You foreigners would not understand this. But now that I have said it, you will.

This is called, Ox-demons and snake-spirits!

--------------------------------------------

Note from Beijing: The lead has been assessed as credible and merits further investigation. Follow up on the lead by determining the joining dates of all members through available records. Use any identifying information you can find, including names, addresses, phone numbers, and other relevant clues, to locate matching records.`,
};

export const ANONYMOUS_LETTER_ENGLISH_NO_NOTE = {
  type: 'text',
  date: '2006-08',
  title: 'The new lead',
  revealed: true,
  isRead: false,
  content: `I have decided to write to you for this reason alone — it is written:

"Therefore confess your sins to each other and pray for each other so that you may be healed." — James 5:16

The killer, joined in the Year of the Ox. The victim, joined in the Year of the Snake.
You foreigners would not understand this. But now that I have said it, you will.

This is called, Ox-demons and snake-spirits!`,
};

export const NEW_LEAD = {
  type: 'text',
  date: '2006-07',
  revealed: true,
  title: 'New lead notice',
  isRead: false,
  content: `
I hope this letter finds you well. I recently came across some new information that may be relevant to the disappearance of your brother, Bryan Stenburg.

The case materials are now available in English for your review and are now accessible through the new search system.

You can find my previous letter by searching my name. As mentioned there, if you want to re-open the investigation, an additional 10,000 yuan is required to cover ongoing fieldwork and related expenses.

Respectfully,
Detective Zhang Delong 
`,
};

export const DETECTIVE_LETTER = {
  type: `text`,
  keywords: ['delong'],
  date: '2003-01',
  revealed: false,
  title: 'Detective Letter',
  content: `Dear Jonathan Stenburg,

As discussed earlier, I have been able to identify the last known location where Bryan was seen as the "Beijing Eternal Joy House Church". This required extensive fieldwork.

Unfortunately, I am no longer able to continue working on this case.

If you wish to proceed further, an additional 10,000 yuan will be required to cover ongoing investigation work and related expenses.

Respectfully,
Detective Zhang Delong (David)
2003-01-26`,
};

// Bryan Stenburg
export const REJECTION_LETTER = {
  type: 'text',
  keywords: ['bryanstenburg'],
  date: '1996-03',
  title: 'Rejection Letter',
  revealed: false,
  isRead: false,
  content: `Dear Bryan Stenburg,
  
Greetings,

We regret to inform you that Beijing Telecommunications and English University has selected another candidate for the English Teacher position, with preference given to applicants holding ESL qualifications.

However, we would like to offer an alternative opportunity at our affiliated "Yong Xing Community Laboratory Middle School", which seeks a native-level English speaker for its experimental language program. Only a college degree and native proficiency are required.

Basic accommodation and teaching support will be provided within the Yong Xing community. This is a convenient and respectable place to stay. The name "Yong Xing" signifies "everlasting prosperity," which we consider most auspicious.

If you are interested, please note that the school year begins in September. A prompt response would be appreciated, as travel arrangements should be made in order to arrive by August 15.

Sincerely,
Admissions Office
Beijing Telecommunications and English University
March 17, 1996
`,
};

export const MOM_LETTER = {
  type: 'text',
  keywords: ['bryanstenburg', 'jonathanstenburg'],
  date: '2001-11',
  revealed: false,
  title: 'Letter to Family',
  isRead: false,
  content: `
Jonathan,

Happy Thanksgiving! Or honestly, by the time this reaches you, it might already be Christmas.

I wanted to write because things have truly clicked for me here in China. I'm legit now, man. I got my contract renewed again, and I have officially became a member of the local church. I'm also leading the English Corner group now. People here actually love and respect me.

I told you this would work out, everything in the past can be forgotten. I'm doing great here, and I hope you are too.

Love,

Bryan`,
};

// beijingtelecommunications...univ.. => profLi1 and hkReturnYear, hannah1
export const MIDDLE_SCHOOL = {
  type: 'text',
  keywords: ['beijingtelecommunicationsandenglishuniversity'],
  date: '2006-03',
  title: 'Yong Xing Middle School',
  revealed: false,
  isRead: false,
  content: `(BaiHang translation)
  
  Located within the Yong Xing Community in Beijing, <illegible> is a modern educational institution dedicated to academic excellence and global learning. The school offers an international-oriented curriculum designed to prepare students for higher education and cross-cultural communication in an increasingly connected world. It is affiliated with Beijing Telecommunications and English University. 
`,
};

export const DIPLOMA_REQUEST = {
  type: 'text',
  keywords: ['communitylaboratorymiddleschool'],
  date: '1996-10',
  title: 'Diploma Display Request',
  revealed: false,
  isRead: false,
  content: `Dear Bryan,

Welcome.

It is a long-standing practice in our department for teachers to place their academic diploma above the main desk in their office. This is seen as both a gesture of personal accomplishment and a reminder of one's responsibility in teaching. Please bring the your original diploma so we can set it up for you.

Warm regards,
Yong Xing Community Laboratory Middle School`,
};

export const DIPLOMA = {
  type: 'image',
  keywords: ['communitylaboratorymiddleschool'],
  date: '2000-04',
  title: 'Bryan Diploma',
  revealed: false,
  isRead: false,
  content: 'src/assets/diploma.png',
};

export const WELCOME_LETTER_PROF_LI = {
  type: 'text',
  keywords: [
    'midwesterninternationaluniversity',
    'beijingtelecommunicationsandenglishuniversity',
  ],
  date: '1996-04',
  title: 'Welcome Letter - Professor L',
  revealed: false,
  isRead: false,
  content: `## Welcome Letter

Dear Brothers and Sisters,

We thank the Lord for a new semester, and that Professor Li has graciously agreed to serve as an elder among us.

Professor Li graduated from Midwestern International University and, after returning to China, served for many years as a lecturer in Beijing Telecommunications and English University. He has recently been transferred to the middle school as a senior teacher.

Please pray for Professor Li as he begins this new responsibility, that the Lord would grant him wisdom, strength, and grace in his service to the fellowship.
`,
};

export const BRIDGE_OF_GRACE_ANNOUNCEMENT = {
  type: 'text',
  keywords: ['professorl'],
  date: '2000-05',
  title: 'Bridge of Grace Announcement',
  revealed: false,
  isRead: false,
  content: `Dear Serving Brothers and Sisters,

Happy Year of the Dragon! May peace be with you.

In response to many requests, I am starting a weekly English gathering called “Bridge of Grace.” It will be a simple space for reading and conversation, open to all.

We also believe that learning English can help strengthen faith by providing access to Christian materials and offering new perspectives for reading the Bible.

Professor L`,
};

export const HANNAH_BRIDGE_OF_GRACE = {
  type: 'text',
  keywords: ['bridgeofgrace'],
  date: '2001-10',
  title: 'New Sister Joins Bridge of Grace',
  revealed: false,
  isRead: false,
  content: `I love the name bridge of grace. It’s so poetic and captures the essence of what we’re trying to do. I joined the church exactly five years ago on this day, and I think I need to do something special to celebrate this milestone. I hope this is the beginning of a new chapter in my spiritual journey, and I look forward to learning and growing together with everyone in the Bridge of Grace group.`,
};

export const JOHNSON_LETTER = {
  type: 'text',
  keywords: ['robert'],
  date: '1998-01',
  title: 'Letter from Robert',
  revealed: false,
  isRead: false,
  content: `Dear Professor L,
  
Greetings from San Francisco.

I am writing to confirm that the document you requested has been prepared and enclosed. As discussed, it should be used discreetly and only for your overseas purposes. It is best not to display it in situations where unnecessary questions may arise, esepcially do not use it in the United States.

Also please confirm the address in Hong Kong is still valid to use, given the changes in situation.

Regarding your request for an English teacher, I believe I have found a very suitable candidate. He has been a client of mine for some time and is eager for a fresh start. To the best of my knowledge, he has few obligations at home and would be available to begin on short notice.

Robert
January 12, 1998
`,
};

// bryan unlocked => Esther join date 1
export const MISSING_POSTER = {
  type: 'image',
  keywords: ['yongxingroadunit3'],
  title: 'Missing Poster',
  date: '2002-08',
  revealed: false,
  isRead: false,
  content: 'src/assets/missing_poster.png',
};

export const UNIT_3667 = {
  type: 'text',
  keywords: ['unit3667'],
  title: 'Feng Shui 3667',
  date: '2002-02',
  revealed: false,
  isRead: false,
  content: `Praise the Lord! The new meeting place is now ready for gatherings. Going forward, please join us at Unit 3, 667 Hao.

This is a much larger space, and with the number 667, what a blessing!

In our first event, we will welcome pastor Feng from TongZhou, who was sent to prison more than ten years ago. And welcome a new member. Thanks to the lord, now is a safer time. 

If there are any concerns with the activity, please share in form "Share your Reflection". Please refrain from using names in the form.
`,
};

export const INTERNAL_NOTICE_PAUSE = {
  type: 'text',
  keywords: ['tongzhou', 'pastorfeng'],
  date: '1989-08',
  title: 'Internal Notice - Fellowship Pause',
  revealed: false,
  isRead: false,
  content: `Beijing Eternal Joy House Church
Internal Notice – For Trusted Members Only

October 1989

Dear Brothers and Sisters,

Due to recent developments surrounding the shutdown of gatherings connected to the Tongzhou church and Pastor Feng, the serving brothers have decided to temporarily suspend large fellowship meetings until further notice.

During this period, members are asked to exercise increased caution and avoid unnecessary discussion of church matters in public places, classrooms, workplaces, or with unfamiliar persons.

- All correspondence should use shepherd names when referring to individuals, or be kept anonymous where appropriate.
- In ordinary conversation, especially in public places, members should avoid referring to one another by real names.

"Be wise as serpents and innocent as doves." — Gospel of Matthew 10:16`,
};

export const FELLOWSHIP_SURVEY = {
  type: 'text',
  keywords: ['tongzhou'],
  date: '1993-09',
  title: 'Fellowship Survey - Autumn 1993',
  revealed: false,
  isRead: false,
  content: `Beijing Eternal Joy House Church
September 1993

Dear Brother/Sister,

Grace and peace to you.

By the Lord's mercy, conditions in Beijing have become more stable, and regular fellowship gatherings have resumed. We thank God that it is now safer for believers to meet together once again.

We have missed your presence and would like to better understand how you are doing. If you are willing, please let us know why you have not returned to fellowship.

Please check any that apply:

☐ Work or study schedule
☐ Family responsibilities
☐ Relocated to another area
☐ Concern for personal safety
☐ Disagreement with church teachings
☐ Hurt feelings or unresolved conflict
☐ Found another fellowship
☐ No longer attending church
☐ Other: _________New born_____________

Additional comments:
I thought you guys knew I just had a new born, how can you forget and send me this survey? I don't want to risk anything happening to the baby. I hope you understand. 

- Esther`,
};

export const ESTHER_TESTIMONY = {
  type: 'text',
  keywords: ['esther'],
  date: '2001-10',
  title: 'Testimony - Esther',
  revealed: false,
  isRead: false,
  content: `Only after two months of joining, I'm pregnant, thanks the lord.`,
};

// unlock pastor wang
export const HONG_KONG_LETTER = {
  type: 'text',
  keywords: ['principallang'],
  date: '2000-11',
  title: 'Letter from Hong Kong',
  revealed: false,
  isRead: false,
  content: `Dear Principal Lang,

Greetings from Hong Kong.

We thank the Lord for you are still saying in Beijing, and for the encouraging changes taking place on the mainland. Compared with the uncertainty of previous years, the environment now appears much more open. Pastor Feng of TongZhou church was able to visit us last week. And he said in many places, believers are gathering with greater confidence, and even official channels seem more willing to acknowledge the positive role of religious and educational exchange.

Regarindg your inquiry on funding decresae, we don't see any. We are also seeing increased support for educational and missionary efforts, particularly when presented as cultural, language, or humanitarian work. Increase oversea donations (show numbers monthly, 2002-3 sharp increase, 2002-5 increase)

Please convey our greetings to the saints in Beijing. We continue to pray that the Lord will grant wisdom as you discern how best to move forward in this new season.`,
};

// bao laowai
export const TRANSLATION_NOTE = {
  type: 'text',
  date: '2002-03',
  keywords: ['baolaowai'],
  revealed: false,
  title: 'Translation Note',
  isRead: false,
  content: `Dear Bao,

Thank you again for your help with translating the "Chart of Servants", and leading the "Bridge of Grace" group.

Regarding your translation work, to preserve the authenticity, we have chosen to use members' real names. As a result, this document is very sensitive, I would appreciate it if you could keep these materials strictly confidential and not share them beyond those directly involved in the translation.

Also, when translating Chinese names in English, please retain the traditional Chinese name order, with the family name first and the given name second (for example, Lang Wei rather than Wei Lang).

Thank you for your understanding and assistance.

In Christ,`,
};

export const POLICY_MEMO = {
  type: 'text',
  keywords: ['chartofservants'],
  date: '2001-10',
  title: 'Policy Memo - Real Names',
  revealed: false,
  isRead: false,
  content: `Policy Memorandum: Use of Real Names

The serving brothers have agreed that real names may be listed on the internal church organization chart (Chart of Servants) for administrative purposes.

However, all other existing precautions remain in place:

- All correspondence should use shepherd names when referring to individuals, or be kept anonymous where appropriate.
- In ordinary conversation, especially in public places, members should avoid referring to one another by real names.`,
};

// eternal joy house church
export const HOUSE_CHURCH_INTRO = {
  type: 'text',
  date: '2002-01-01',
  keywords: ['eternaljoyhousechurch'],
  revealed: false,
  title: 'Overseas Missonary Jan. 2002',
  isRead: false,
  content: `Excerpt from Overseas Missonary Fellowship 2002 January Newsletter:

Beijing house churches were unregistered Christian communities that gathered in private homes. In the early 90s, as disillusionment with the government spread, many turned to faith for meaning. The movement expanded rapidly, driven by waves of urbanization. Students and intellectuals also began joining in growing numbers, marking a notable intellectual shift.

One such congregation featured here is Beijing Eternal Joy House Church (北京永兴家庭教会). The church started with mostly teachers and students; however, in recent years, it has expanded to include a growing number of members from disadvantaged and less formally educated backgrounds, reflecting the love and openness of Jesus.

Attached are photos of two new members who joined during the recent Christmas fellowship event.

----

Your donations will help provide:
- Rent for meeting apartments
- Bibles and hymnals
- Christian teaching materials
- Assistance for pastors and evangelists
- Emergency support for members in need

Please direct all letters and donations to:

Bao Laowai
12 Grace Garden Road
Kowloon Tong, Hong Kong
`,
};

export const QIAO_IMAGE = {
  type: 'image',
  date: '2002-01-02',
  keywords: ['eternaljoyhousechurch'],
  revealed: false,
  title: 'Overseas Missonary Jan. 2002 Photo 1',
  isRead: false,
  content: 'src/assets/bikerepair.png',
};

export const XIAOLI_IMAGE = {
  type: 'text',
  date: '2002-01-03',
  keywords: ['eternaljoyhousechurch'],
  revealed: false,
  title: 'Overseas Missonary Jan. 2002 Photo 2',
  isRead: false,
  content: `Xiao Li bike repair image.imagee`,
};

// Qiao unlocked
export const QIAO_INTERVIEW = {
  type: 'text',
  date: '2002-03',
  keywords: ['qg7489'],
  revealed: false,
  title: 'Qiao Interview',
  isRead: false,
  content: `I located Qiao Shifu at the west gate of Yong Xing Community, where he was still repairing bicycles, in a setting consistent with the photo.

When asked whether he knew anything about “Bao Laowai,” he responded by inviting me to “bring a cigarette and squat down here so we can have a proper conversation.”

He stated that he does not know much about the “laowai,” adding that “the educated don’t really bother with us uneducated people,” and suggested that I should instead speak with them directly.

He explained that he was invited to the church by two students, whom he came to know after repairing one of their bicycles. He described them as not arrogant, unlike most educated people, and added that they had even bought him water once at a newspaper stand on Cheng Feng Street.

He further suggested that the students likely have more relevant information, as they have strong English skills and are university students studying English.
`,
};

export const NEWS_STAND = {
  type: 'text',
  date: '2002-03',
  keywords: ['chengfeng'],
  revealed: false,
  title: 'Newspaper stand owner',
  isRead: false,
  content: `Yes, every Sunday there were two students who came by—one with long hair and the other with short hair. They would stand beside my stand, read magazines for a while, and then buy some drinks. At first, it was always the two of them together, but later only one of them started coming.

They mentioned the church once as well. They even tried inviting me, but I told them I’m not religious.

There was one day I remember clearly, one of them was reading a lingerie magazine. The long-haired one said he no longer desired it. He said he was now “officially a member of the church,” and that he shouldn’t do things like that anymore. He also said he had chosen the name Isaac, because he had conquered depression.

That was just before summer vacation started. The next time I saw them, well, only one of them, was in September.
`,
};

export const MOM_DEMENTIA = {
  type: 'text',
  revealed: false,
  title: 'Suicide Note',
  isRead: false,
  content: `When I was a kid, I mean, when my mom was not gone, I had no idea. 
Now she's gone, not dead, but dementia, and depressed, and deaf, I don't know what to feel, but I just realized, that means she's effectively gone. Especially when I looked into her eyes, I don't see a functional being, a soul, I see confusion, pain and death, and the moment is too heavy. I hide and I don't know what to feel. I sense some impatience, some annoyance. I'm just mad. Yes. That's the word, mad. I'm so mad. I want to kick her, kick her to bring her back , 25 years. Precisely. To the day she brought me and my brother to the mall. She knew how to get a taxi, and talked to the driver about how the cops were corrupt, something like that. We went to some mall. It was her decision, it was a great choice, me and my brother had fun at the arcade, until a bigger kid started lecturing us on how to play, we being shy kids, we left. My mom saw it, she thought he was bullying us, and she yelled at him. Yes. She was capable of that. Protecting her kids and talking to strangers. Stuff like that. Damn. Then we went to park. Yes we did, I'm sure that was the same day. And I had diarrhea and pooped my pants, she rushed me to the dirty public restroom , those real nasty ones in Beijing, and fixed everything up. That was the day. That was a perfect Day.`,
};

export const MESSAGE_FROM_ISAAC_TO_EUS = {
  type: 'text',
  date: '2001-07',
  keywords: ['isaac'],
  revealed: false,
  title: 'Spread the news',
  isRead: false,
  content: `To my friend,

How’s your summer vacation going? It’s been about a month since the break started.

Believe it or not, now I truly feel loved and filled with joy.
It feels like a place where people are simply received as they are. A laowai even showed up, and I had great conversational practice. He told me he already been in China for one year and he enjoys China. I understood everything he said.

I hope you might consider joining as well.

Isaac (my new shepherd name!)
`,
};

export const ISAAC = {
  type: 'text',
  date: '2002-03',
  keywords: ['isaac'],
  revealed: false,
  title: 'Justice for Isaac',
  isRead: false,
  content: `A new semester has begun, but my best friend is gone.

I should have stayed with him during the summer vacation. Three months sounds short when you say it, but it felt long enough for everything to change.

He said he was happy to be part of something. He said he could feel the love of God in a way he never had before. 

So what happened? 

I'm joining them too, especially the English corner. I need to understand what happened. I need answers.
`,
};

// XiaoGao (female) unlocked
export const XIAOGAO_INTERVIEW = {
  type: 'text',
  date: '2002-03',
  keywords: ['gs7476'],
  revealed: false,
  title: 'Xiao Gao Interview',
  isRead: false,
  content: `From photo evidence, Xiao Gao was identified as a waiter at Yong An Restaurant. During the interview, he stated that he stopped attending the church prior to the disappearance of Laowai. He provided limited additional information relevant to the case.

When asked whether he was aware of any internal conflict or “drama” within the church, he referenced his employer, the owner of Yong An Restaurant. According to Xiao Gao, the owner believed that the lamb skewer stall owner had issues with him, whom is often referred to simply as the “lamb seller.”

Specifically, Xiao Gao reported that the "lamb seller" previously enjoyed strong business during Sunday noon gatherings and Friday night Bible study periods, when church attendees would congregate. However, after the owner of Yong An Restaurant began attending the church, that pattern reportedly changed, with attendees increasingly choosing to dine at Yong An Restaurant instead. As a result, the lamb seller's business allegedly declined.

No further substantive information was provided.
`,
};

export const YONG_AN_RESTAURANT = {
  type: 'text',
  date: '1999-09',
  keywords: ['yonganrestaurant'],
  revealed: false,
  title: 'YONG AN COUPON',
  isRead: false,
  content: `valid for 4 month, expire 1999-12-31, 20% off, no minimum purchase, not valid with other offers, one per customer. Redeemable at Yong An Restaurant only.imagee`,
};

export const REFLECTION_LETTER_XIAOGAO = {
  type: 'text',
  date: '1999-10',
  keywords: ['yonganrestaurant'],
  revealed: false,
  title: 'Reflection Letter - Yong An Restaurant',
  isRead: false,
  content: `To the Church Leadership,

I'd like to report on a certain individual, who joined the church right when school started so he can distribute his coupons. This is not a good thing. I know there's even a photo of him smoking. I don't know what else to say. Someone told me the rule is to not say names, what about, say, 'Yong An Restaurant'?`,
};

export const WU_GE_IMAGE = {
  type: 'text',
  date: '1996-05',
  keywords: ['lambseller'],
  revealed: false,
  title: 'Labor day celebration',
  isRead: false,
  content: `<WU_GE_JOIN_SHOW_MONTH on labor day we honored to welcome a hard labor, show rat calendar>imagee`,
};

export const PETER_JOIN_RESTAURANT_PHOTO = {
  type: 'text',
  date: '1995-2',
  keywords: ['yonganrestaurant'],
  revealed: false,
  title: 'YONG AN gather Image',
  isRead: false,
  content: `PETER_JOIN_RESTAURANT_PHOTO_peter and restaurant owner together outside yong an imagee 1995-2 don't show face`,
};

// unlock restaurant owner and wu ge
export const RESTAURANT_OWNER_INTERVIEW = {
  type: 'text',
  date: '2002-03',
  revealed: false,
  keywords: ['ros100c'],
  title: 'Interview Notes - Yong An Restaurant Owner',
  isRead: false,
  content: `The owner of Yong An Restaurant said he knows Wu, the lambd seller, and rejected the suggestion that church-related attendance patterns negatively affected Wu’s business, framing it instead as normal competition.

He also described the church environment as heavily mixed with business activity and said such transactions are completely normal. As an example, he pointed to a church-organized “Zhenjiu event” involving significant spending and transactions.
`,
};

export const INTERVIEW_WU_GE = {
  type: 'text',
  date: '1996-06',
  title: 'Interview Notes - Brother Wu Ge',
  keywords: ['wk374'],
  revealed: false,
  isRead: false,
  content: `**Interview Notes – Brother Wu Ge**
*Recorded Summer 1996*

Brother Wu Ge, a longtime church member who assists with janitorial duties and various odd jobs, was interviewed near the university’s west gate, where he sells lamb skewers in the evenings. He stated that he has never had any conflicts with other church members and that he originally joined the church seeking God's help with ongoing health problems.

Wu also noted that church members frequently pass by his cart with the laowai.

> “They used to ignore me,” he said. “Then one day they took a photo of me. I was happy. They said I was doing great ‘God’s work.’ I still don’t know whether they were serious or making fun of me.”

When asked about the rumors surrounding Bryan, Wu replied:

> “I don’t know the details, but I heard there was some kind of serious conflict.”
`,
};

export const ZHENJIU_EVENT_POSTER = {
  type: 'text',
  date: '2002-03',
  keywords: ['zhenjiuevent'],
  revealed: false,
  title: 'ZHENJIU EVENT POSTER',
  isRead: false,
  content: `<date, ticket price, doctor z, welcome desk. 1998-12-22> imagee`,
};

export const PETER_LETER = {
  type: 'text',
  keywords: ['zhenjiuevent'],
  date: '2001-12',
  title: 'Feedback letters - Zhenjiu',
  revealed: false,
  isRead: false,
  content: `Dear Serving Brothers and Sisters,

I am writing to express concern regarding the recent Zhen Jiu event.

Several members were troubled by the discussion of qi, meridians, and other traditional concepts that seem rooted more in Chinese philosophy than in biblical teaching. Some newer believers left confused about whether our fellowship endorses these ideas.

There're also members that believed in zodiac signs, such as wearing red belts during one's own zodiac year.

One concrete suggestion is that members who have joined the fellowship for less than two months should not be responsible for hosting or organizing large-scale events. This event has caused a number of issues that could have been avoided with more experienced oversight.

I respectfully ask the church to exercise greater discernment in the activities it sponsors, so that our testimony remains firmly centered on Christ and His Word.

In Christ,
Peter`,
};

// peter
export const PETER_REFLECTION = {
  type: 'text',
  keywords: ['peter'],
  date: '2003-01',
  revealed: false,
  title: 'Share Your Reflection I',
  isRead: false,
  content: `I am writing this not in anger, but in clarity.

Things have gotten to a point where I can't stay silent anymore. Forgive me that I will break all the rules of "Share your reflection" here.

I will not take part in indirect accusations or these quiet, backward games of interpretation. These are the stuff that kept us backwards and poor.
If there are concerns about me, they should be spoken plainly and directly.

"Each of you must put off falsehood and speak truthfully..." -- Ephesians 4:25
"Nothing is hidden that will not be disclosed..." -- Luke 8:17

Specifically, I am concerned by the divisive direction being encouraged by Esther and Luke.

Esther being a deacon, and Luke an elder, their behavior has created speculation instead of clarity, and distance instead of unity. They coined the term "The English Gang" like we are in some revolution twenty years ago, that says enough of their character. 

Remember that the Professor started the “Bridge of Grace” group only after serving in the church for four years. He never came with any intention of “taking over” the church. I firmly believe his intentions came from a sincere place of love, service, and care for others.

Peter
`,
};

export const ANNONYMOUS_REFLECTION = {
  type: 'text',
  keywords: ['englishgang'],
  date: '2003-01',
  revealed: false,
  title: 'Annonymous Reflection',
  isRead: false,
  content: `( add the pastor even in it) Ever since the "English Gang" joined, the church has been drifiting away from the truth.

First, how come the laowai become a group leader, he hasn't regularly attend services for more than two years.
Also, what kind of church has an English corner right next to the altar?

Certain people seems to be busy with worshipping foreigner, and think they are above everyone else. I see them drinking at noon time in Yong An restaurant together, this never happened before and I believe it is certainly bad influence from outsider.

(doctor z healer, also a new member, heaven secret)

Christianity is not about western culture, certainly not about learning English. I sincerely hope we can address this issue as God's servants, and truly understand the essence of "Hevean Secret."`,
};

export const LUKE_TO_DOCTOR = {
  type: 'text',
  keywords: ['heavensecret'],
  date: '2000-01',
  revealed: false,
  title: 'Luke to Doctor Z',
  isRead: false,
  content: `It's a new millenia, and I have been praying and finally God's time has arrive. He has gifted me the missing knowledge, which is to combine ancient wisdom with the power of the cross.

I joined the church on Easter at 40 years old, and now, I find myself confused by what has changed. I had believed my kidney condition would not progress to failure before I turned fifty, yet things are not as I expected. 

Still, I hold onto the sense that I’ve found something meaningful, something I can only describe as a convergence of Chinese medicine and prayer, a kind of secret I believe points toward heaven.

We can discuss more in details.`,
};

// doctor z
export const ZODIAC_COMPLAINT = {
  type: 'text',
  keywords: ['doctorz'],
  date: '2003-01',
  revealed: false,
  title: 'Zodiac Complaint',
  isRead: false,
  content: `Dear Principal,

Peace be with you.

During the welcoming segment in the Zhenjiu event hosted by Doctor Z, the "zodiac game" activity organized by Peter may have been intended as lighthearted interaction, but it caused discomfort and concern for several participants.

Especially for one of the sister, she felt the game implied she was evil because she joined in the Year of the Snake. This caused her to almost join the Year of the Hourse group, given she joined in January, then she left before the event.

Let us instead build an atmosphere where all who come--regardless of background, personality, or interpretation--can feel welcomed and at peace.

In service and faith,
Body Support Ministry`,
};

export const LUKE_PETER = {
  type: 'text',
  keywords: ['bodysupportministry'],
  date: '2003-01',
  revealed: false,
  title: 'Letter from BSM',
  isRead: false,
  content: `Dear Peter,

Greetings.

I hope this finds you well.

I recently became aware of your negative feedback regarding the Zhenjiu gathering hosted by Doctor Z. Everyone is certainly entitled to an opinion, and constructive criticism has its place. Nevertheless, I found your comments somewhat surprising given recent events.

In particular, I could not help but recall the discussions that circulated concerning Bao Laowai. As you may remember, during the opening of the Zhenjiu session, there were moments involving Bao Laowai and a sister that were observed by several attendees. Some felt the interactions, particularly in posture and proximity, were unclear in intent and led to a certain level of discomfort within the congregation. 

What struck me, however, was the difference in response.

When the subject involved members within your own group and laowai, there seemed to be a strong preference for understanding intentions charitably, avoiding assumptions, and giving individuals the benefit of the doubt. Yet when it came to the Zhenjiu event, that same generosity of interpretation appeared notably absent.

I mention this not as a criticism, but as an observation. Standards are most meaningful when they are applied consistently.

I hope you receive this in the spirit it is intended. I remember when you joined the church, we were truly happy to have you. We had great bible study in Yong An restaurant and we discussed deep topics such as faith and life, and we were excited to see you grow in your walk with Christ. I hope you can find that eternal joy again.

Body Support Ministry

P.S. In case it wasn't clear, the sister is Hannah. I know you know who she is, but I thought it would be best to be direct about it. I hope that doesn't cause any confusion.
`,
};

export const DOCTOR_Z = {
  type: 'text',
  keywords: ['hannah'],
  date: '2003-01',
  revealed: false,
  title: 'Doctor Z Letter',
  isRead: false,
  content: `There was something between Hannah and the Laowai, anyone paying attention could see it. He became a member right when she started participating in the English group, and that alone said enough, never mind everything else. The elders knew. Even Luke and the Professor. And yet all it amounted to was a letter from Luke to Bryan. That only happened because I pushed for it. What good did it do?
`,
};

export const HANNAH_INTERVIEW = {
  type: 'text',
  date: '1996-04',
  keywords: ['hn9923'],
  title: 'Interview - Hannah',
  revealed: false,
  isRead: false,
  content: `Beijing Eternal Joy House Church – Internal Notes
Interview Record: Sister Hannah
April 1996

Summary of Conversation:

Sister Hannah expressed discomfort regarding recent perceptions forming within the fellowship following the arrival of Brother Bryan.

She expressed that Brother Bryan can be "overly forward" in social settings and lacks subtlety in understanding local sensitivities, which she believes has unintentionally contributed to misunderstandings.

She said she had absolutely nothing to do with Bryan. And suggest looking into  Principal's Lang and his daughter, who he made her a member the same month Bryan reported to the school. Rumor had it that he wants his daughter to immigrate to US.
"Rumor has it Principal Lang is pushing hard for Maria and Bryan to tie the knot. He's obsessed with the idea of them moving to America—sees it as their only way out. If Bryan's missing, you have to wonder if he was getting cold feet about the Pastor's 'big plan.'"`,
};

export const HANNAH_REFLECTION = {
  type: 'text',
  date: '1996-04',
  keywords: ['hannah'],
  title: 'Share you Reflection - Hannah',
  revealed: false,
  isRead: false,
  content: `so poetic and captures the essence of what we’re trying to do. rumors bad, bryan good.`,
};

// peter and esther unlocked
export const SHARE_YOUR_ACCUSATION = {
  type: 'text',
  keywords: ['shareyouraccusation'],
  date: '2001-12',
  title: 'Share your accusation',
  revealed: false,
  isRead: false,
  content: `I naming my band *Share Your Accusation*. I got it from laowai, he wrote a note with the correct spelling. I also asked him to suggest a stage name, and he gave me this list:
- Rex
- Kurt
- Milo
- Adrian
- Jett

I showed Peter the note, he said he hated the band name. He felt it was too aggressive and didn’t reflect the spirit of a Christian. When I told him that Laowai suggested it, he got offended and said I was setting a trap, whatever.

I’m going with Kurt.
`,
};

export const INTERVIEW_TRANSCRIPT_ESTHER = {
  type: 'text',
  date: '2003-01',
  keywords: ['es667'],
  revealed: false,
  title: 'Interview Transcript - Esther',
  isRead: false,
  content: `Interview Transcript — Esther

Q: Good afternoon, Esther. Thank you for coming in again. Did you take the bus this time?
A: Just get to the point.

Q: Okay. We understand you were a member of the house church.
A: I know.

Q: Keep in mind you are not a suspect. You are here only because any information you can provide would be very helpful.
A: I understand.

Q: Good. I’d like to go back briefly. You mentioned earlier that Bryan’s disappearance may be connected to changes in the community. Can you expand on that?
A: Ask Peter. I don’t know his real name, but I assume you do.

Q: What about Peter?
A: The church is full of love. We pray together and love one another.

Q: I see.
A: And now it’s all gone.

Q: Are you saying it’s Peter’s fault?
A: Let me give you three reasons. This is in good faith.

First, Peter was the English corner group leader. Then the laowai came and took that role away from him. That meant a lot.

Second, he helped come up with the translation “Everlasting Prosperity,” together with Professor Li. They were quite proud of it. Then the laowai came in and suggested a simpler and better phrase. That was a loss of face.

Third, he had a nice HaiOu camera. Then the laowai showed up with a Nikon. You could say he felt overshadowed.

Q: Are you suggesting any of this would lead to someone disappearing?
A: I knew things were going the wrong direction way before any of this happened. Once the English gang came in, I knew.

Q; The what?
A: You really should ask him.
`,
};

export const LUKE_TO_KURT = {
  type: 'text',
  keywords: ['kurt'],
  date: '2025-10',
  title: 'Letter to Kurt',
  revealed: false,
  isRead: false,
  content: `I've always appreciated your zeal, but we must discuss your future. When you chose a secular code name for our ministry work rather than a biblical one, it signaled a troubling detachment from our core values. The name "Kurt" lacks the spiritual significance that a biblical name would carry, and it raises questions about your commitment to our mission. Many already believed you only joined the church so that you can lead worship. I don't blame them, the timing makes the case. Let's talk soon about how we can move forward in a way that honors our beliefs and strengthens our fellowship.`,
};

export const SERMON_1 = {
  type: 'text',
  keywords: ['haiou'],
  date: '2025-10',
  title: 'Sermon Photo 1 - Haiou Camera',
  revealed: false,
  isRead: false,
  content: `dated with no band - rat calendar december imagee`,
};

export const SERMON_2 = {
  type: 'text',
  keywords: ['haiou'],
  date: '2025-10',
  title: 'Sermon Photo 2 - Haiou Camera',
  revealed: false,
  isRead: false,
  content: `dated with a band, kurt playing, luke red belt imagee, hong kong return logo`,
};

export const KURT_TESTIMONY = {
  type: 'text',
  keywords: ['kurt'],
  date: '2025-10',
  title: "Kurt's Testimony",
  revealed: false,
  isRead: false,
  content: `Highschool dropout, graceful on how this was a choice and not a failure. He said he wanted to pursue music, but his parents were against it. He said he was rebellious and wanted to do something that would make his parents upset. He said he was drawn to the name Kurt because of Kurt Cobain, who was a symbol of rebellion and nonconformity. He said he wanted to be like Kurt Cobain, who was a talented musician who died young. He said he wanted to live fast and die young, but then he found Jesus and decided to change his ways. He said he still loves music and wants to pursue it, but now he wants to do it in a way that honors God. He said he hopes to use his music to share the gospel and reach people for Christ. Also I will be joining the English group as a new person.`,
};

export const PETER_ENGLISH_CORNER = {
  type: 'text',
  date: '2003-01',
  keywords: ['baolaowai'],
  revealed: false,
  title: 'English corner Photo',
  isRead: false,
  content: `<zheyu novermber rain shirt, show the zhangfengdi student> imagee`,
};

// =================================================== //

export const INTERVIEW_ZHEYU_PART1 = {
  type: 'text',
  date: '2002-09',
  keywords: ['CY0604'],
  title: 'Interview Notes - Brother Zheyu',
  revealed: false,
  isRead: false,
  content: `Interview Notes – Brother Zheyu
Recorded August 1996

Brother Zheyu stated that Bryan was generally associated with the English gang group. According to Zheyu, this group drew resentment from more traditional members of the fellowship, which he called the "Glory China Group", he believed they were jealous of the attention.

"It was definitely them, the pastor even stop caring much about the old members, while giving more tolerance to the English gang." Zheyu said. "Somehow they thought I was part of that group too."

Zheyu explained that he was not closely aligned with the foreigner-friendly side. "Maybe because I play guitar," he said. "I joined Professor Li's English Corner, 'Bridge of Grace,' for about a month, but that was all. I'm really in neither group. These days they mostly ignore me. That's how bad it got." 

----

In a second interview, Brother Zheyu appeared more agitated.

Zheyu stated: "It's none of these educated fools. They don't have the balls."

When pressed to clarify, he shifted suspicion toward David.

Zheyu claimed that David's wife, Ruth, works in a massage clinic and that a photograph exists showing her with Bryan.

He did not provide further evidence for these claims.`,
};

export const DAVID_TESTIMONTY = {
  type: 'text',
  keywords: ['david'],
  date: '2002-03',
  title: 'David Testimony',
  revealed: false,
  isRead: false,
  content: `On Naiontal day vacation, I drank a lot, but this year is different.I struggle with lust for a long time, and it was really hard to overcome. I tried everything, but nothing worked until I found Jesus and joined this church. I don't even watch the new movie Titanic.`,
};

export const TITNAIC_POSTER = {
  type: 'text',
  keywords: ['titanic'],
  date: '2002-03',
  title: 'Titanic Poster',
  revealed: false,
  isRead: false,
  content: `titanic date 1998-4 imagee`,
};

export const DIVORCE_LADY_STATEMENT = {
  type: 'text',
  keywords: ['dw0203'],
  date: '2002-03',
  title: 'Divorced Woman Statement',
  revealed: false,
  isRead: false,
  content: `[INTERVIEW: THE DIVORCED WOMAN]

"I was in pain back then and found a lot of comfort here... but then I realized it's just not the same anymore. principal Lang rarely shows up these days. then I introduced my ex-husband to join the church. The church moved to a new place and had a lot more money, then one month there were missing money, that's when they ask my ex-hasband to officially join so he can attend their prayer meeting without anyone asking questions."`,
};

// tbd
export const WANGJIE_CHECKIN_NOTE = {
  type: 'text',
  keywords: ['ruth'],
  date: '2001-12',
  title: 'Wang Jie - Massage Imagee',
  revealed: false,
  isRead: false,
  content: `<time, wangjie, bryan, zhenjiu event date.> imagee`,
};

// ---------------

export const OXSNAKE = {
  type: 'text',
  keywords: ['baihangtranslation'],
  date: '2006-08',
  revealed: false,
  title: 'Ox Demons and Snake Spirits',
  isRead: false,
  content: `(Baihang Translation)

laowai: a colloquial Chinese slang term for "foreigner" or "outsider"
  
Cow demons and snake spirits: a Chinese term used during the Cultural Revolution (1966–1976) to demonize perceived enemies.

Zhenjiu: Chinese term for "acupuncture."

Spring Festival: the most important traditional Chinese holiday, marking the beginning of the lunar new year, occurs in January or February.

Name Pattern: In informal Chinese, people often use simple name patterns to refer to others. For example:
- Surname + Ge: friendly/respectful way to refer to a man, e.g., Wang Ge.
- Lao + surname: used for respect or familiarity, e.g., Lao Li.
- Xiao + surname: used for younger people or juniors, e.g., Xiao Zhang.

`,
};
