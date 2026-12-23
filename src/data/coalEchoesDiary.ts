// Grandpa's diary, the eight entries the player carries through Coal Echoes, two to a spread. The English is the
// game's own text (Assets/Narrative/grandpa-diary-content.json); when the game's diary changes, change it here too.
type Text = { en: string; zh: string };
export type DiaryEntry = { date: Text; paragraphs: Text[] };

export const coalEchoesDiary: DiaryEntry[] = [
  {
    date: { en: "October 3, 1980", zh: "1980 年 10 月 3 日" },
    paragraphs: [
      { en: "Five years of drilling blast holes underground with Tunneling Team 4. Today I was transferred to the coal washing plant at the foot of the mountain.", zh: "在掘进四队井下打了五年炮眼，今天调到山脚下的洗煤厂。" },
      { en: "Twelve of us started at the plant today. Before we went in, they lined us up at the gate under a red banner for a photo.", zh: "今天一共来了十二个人。进厂前，我们在大门口的红横幅底下排好队，照了张合影。" },
      { en: "I was given Room 207 in the workers' dormitory, second floor, the second door past the stairs. Four beds, one table, one stove. From the window I can see the cableway climbing the mountain.", zh: "宿舍分在 207，二楼，过了楼梯第二个门。四张床，一张桌子，一个炉子。从窗户能看见索道一路往山上爬。" },
      { en: "I bought a new notebook for the new job.", zh: "新工作，买了个新本子。" },
    ],
  },
  {
    date: { en: "October 14, 1980", zh: "1980 年 10 月 14 日" },
    paragraphs: [
      { en: "Zhao Jianguo has the bed across from mine. Five years underground, like me. In the gate photo he stood right beside me.", zh: "赵建国睡我对面那张床。跟我一样，在井下干了五年。大门口那张合影，他就站在我旁边。" },
      { en: "On the night shift the old hands told us about a worker who once slipped up the north mountain road to the ridge after his shift. The gate guard wrote him up. He said it was worth it, just to see the plant's lights from up there.", zh: "上夜班时听老师傅说，以前有个工人下了班，偷偷顺着北边山路上了山脊，被门卫记了一笔。他说值，就为从上面看一眼厂里的灯。" },
      { en: "Jianguo has not stopped talking about it. Tonight he stood at the window a long time. In the dark all I could make out was the cableway, climbing toward the ridge.", zh: "建国从那以后老念叨这事。今晚他在窗前站了很久。外头黑，我只看得出索道，一直往山脊上去。" },
    ],
  },
  {
    date: { en: "November 9, 1980", zh: "1980 年 11 月 9 日" },
    paragraphs: [
      { en: "Training is over. I am in the washing shop now. Jianguo was put on the cableway crew at the lower station, so our shifts no longer line up.", zh: "培训完了，我分到洗煤车间，建国分到下站的索道班，两个人的班就对不上了。" },
      { en: "Tonight in 207 he brought up the ridge again. He has asked the old hands about it more than once.", zh: "今晚在 207，他又提起山脊，已经找老师傅打听过好几回了。" },
      { en: "So we made a deal. The first night we are both off, we go up to the ridge together and see the lights for ourselves.", zh: "我们就说定了，头一个两人都歇班的晚上，一起上山脊，亲眼看看那片灯。" },
      { en: "He shook my hand on it, as if it were official.", zh: "他还跟我握了握手，像办什么正式的事。" },
    ],
  },
  {
    date: { en: "December 4, 1980", zh: "1980 年 12 月 4 日" },
    paragraphs: [
      { en: "Winter came early. We signed for heating coal at the coal yard and lit the stove in 207. Now the four of us sit around it before the night shift, gloves drying on the stovepipe.", zh: "今年冬天来得早。我们去煤场登记领了取暖煤，把 207 的炉子生上了。现在上夜班前，四个人就围着炉子坐，手套搭在炉筒上烤。" },
      { en: "Jianguo says the north road is no good in the dark. The empty buckets go back up the line all night, so we will ride one. Tonight he drew the way on the back of an old work ticket. Down the main road to the lower station, every tower up the line, and a cross at the top for the ridge.", zh: "建国说北边那条路夜里不好走。空吊斗整夜都往山上回，我们就扒一个上去。今晚他在一张旧工票背面把路画了出来，沿主路到下站，一座座塔架往上，最上面山脊那儿画了个叉。" },
      { en: "He put it in the table drawer. He says it stays there until the night we go.", zh: "他把图放进桌子抽屉，说就放那儿，等去的那晚再拿。" },
    ],
  },
  {
    date: { en: "December 26, 1980", zh: "1980 年 12 月 26 日" },
    paragraphs: [
      { en: "My girl is one year old today.", zh: "闺女今天满一岁。" },
      { en: "It was also the first night Jianguo and I were both off. Before I went home this morning, I told him I might not make it back by dark. He said go. The lights will still be there.", zh: "今晚也是我和建国头一回都歇班。早上回家前，我跟他说天黑前不一定赶得回来。他说去吧，灯又跑不了。" },
      { en: "I did not make it back. She still will not let anyone but her mother hold her. My wife has not slept a full night in months. I could not leave her with all of it.", zh: "我没赶回来。闺女现在还是只让她妈抱。她妈好几个月没睡过一个整觉了，我不能把这些都丢给她一个人。" },
      { en: "Next time, then.", zh: "那就下回吧。" },
    ],
  },
  {
    date: { en: "April 18, 1983", zh: "1983 年 4 月 18 日" },
    paragraphs: [
      { en: "I have not written in this book for a long time.", zh: "好久没在这本子上写字了。" },
      { en: "Jianguo and I were both off on Saturday night. We had it all planned this time. But a sandstorm had been blowing for three days by then, and the wind threw the rope off the fifth tower. The cableway was stopped.", zh: "星期六晚上我和建国都歇班，这回全都说好了。可那时沙尘暴已经刮了三天，风把第五座塔架上的缆绳刮脱了，索道停了。" },
      { en: "They say it will run again once the wind dies down and the rope is back on.", zh: "说是等风停了，缆绳装回去再开。" },
      { en: "Jianguo said once it runs, then. He took the map out of the drawer, looked at it a while, and put it back.", zh: "建国说，那就等它开了再去。他把图从抽屉里拿出来，看了一会儿，又放了回去。" },
    ],
  },
  {
    date: { en: "September 2, 1986", zh: "1986 年 9 月 2 日" },
    paragraphs: [
      { en: "My girl started school yesterday. Her mother walked her there, with a satchel nearly as big as she is.", zh: "闺女昨天上学了。她妈送她去的，书包快赶上她人大了。" },
      { en: "Jianguo is on nights now and I am on days. Most weeks we only see each other at the gate at the evening changeover, him going in, me coming out. Sometimes he says, the ridge. I say, next time we are both off.", zh: "建国现在上夜班，我上白班。多半个星期也就傍晚交接班时在厂门口碰一面，他进去，我出来。有时他说，山脊。我说，下回都歇班的时候。" },
      { en: "The other two beds in 207 have been empty since spring. No new hands have come to the plant in a long time.", zh: "207 另外两张床从春天起就空着。厂里好久没来新人了。" },
    ],
  },
  {
    date: { en: "April 12, 1988", zh: "1988 年 4 月 12 日" },
    paragraphs: [
      { en: "Word came this morning. The plant is stopping, and no one can say when it will start again.", zh: "今天早上来的通知，厂子要停了，什么时候再开，谁也说不准。" },
      { en: "At noon the cableway stopped. The buckets just hung there on the line, all the way up toward the ridge. Nobody in the washing shop said much. We cleaned the machines.", zh: "中午索道停了。吊斗就那么挂在线上，一路挂到山脊。车间里没人多说什么，我们把机器擦干净了。" },
      { en: "Jianguo and I sat up late in 207 tonight.", zh: "今晚我和建国在 207 坐到很晚。" },
      { en: "From the window the cableway still climbs the mountain, but nothing on it moves.", zh: "从窗户看出去，索道还是一路往山上爬，只是上面什么都不动了。" },
    ],
  },
];
