/** Bilingual editorial copy. Each pair is [简体中文, English]. */
export const person = {
  email: 'haokwok2002@163.com',
  github: 'https://github.com/haokwok2002',
  kaggle: 'https://www.kaggle.com/haokwok2002'
};
export const nav = [
  ['home', '首页', 'Home'], ['about', '关于', 'About'], ['education', '经历', 'Experience'],
  ['work', '项目', 'Projects'], ['life', '生活', 'Life'], ['contact', '联系', 'Contact']
];

export const bio = [
  ['郭浩，本科在东北大学读自动化，目前在浙江大学工程师学院攻读电子信息硕士学位。','Hao Guo studied automation at Northeastern University in Shenyang. He is now pursuing a master’s degree in electronic information at Zhejiang University’s Polytechnic Institute.'],
  ['本科时和队友一起给投壶机器人写过控制程序。要把箭投进壶里，除了瞄准，还得算好出手的时机。底盘没停稳，哪怕镜头已经对准壶口，箭也容易偏。','As an undergraduate, Hao helped program a robot to play pitch-pot. Timing mattered as much as aim. If the chassis was still moving when the robot released the arrow, it could miss even with the camera pointed straight at the pot.'],
  ['现在的课题是高炉控制，主要研究怎样在两次铁水化验之间估计铁水质量。课余也参加 Kaggle 比赛，其中有一道题是根据牧场照片，估算一块草地上牧草的干重。','His current research focuses on estimating the quality of hot metal in a blast furnace between lab tests. He also competes on Kaggle. One challenge asked how much the grass in a field would weigh after drying, given just a photograph.']
];

export const experience = [
  {
    date:['2026.05 — 2026.09','May – Sep 2026'],
    name:['淘天集团 · 阿里妈妈','Alimama, Taotian Group'],
    role:['展示广告算法实习生','Machine Learning Intern, Display Ads'],
    note:['从连续几天的浏览记录里判断购买意向，通过离线实验检验这些信息能否改善广告排序。','The project used several days of browsing history to infer shopping intent. Offline tests explored whether that information could improve ad ranking.'],
    link:'intent',label:['广告排序项目','Ad ranking project']
  },
  {
    date:['2024.09 — 2027.06（预计）','Sep 2024 – Jun 2027 (expected)'],
    name:['浙江大学','Zhejiang University'],
    role:['工程师学院 · 电子信息硕士在读','M.Eng. candidate in Electronic Information, Polytechnic Institute'],
    note:['研究怎样根据高炉的运行数据预测铁水温度和硅含量，以及炉况变化时如何调整控制策略。','The research looks at how to predict hot metal temperature and silicon content from sensor data and adapt the controller as furnace conditions change.'],
    link:'furnace',label:['高炉控制研究','Blast furnace research']
  },
  {
    date:['2020.09 — 2024.06','Sep 2020 – Jun 2024'],
    name:['东北大学','Northeastern University, China'],
    role:['信息科学与工程学院 · 自动化学士','B.Eng. in Automation, School of Information Science and Engineering'],
    note:['本科期间参加了 Robocon 机器人大赛，做过光纤传感实验，也获得过国家奖学金。','During his undergraduate studies, Hao competed in Robocon, worked on fiber-optic sensing experiments and received a National Scholarship.'],
    link:'fiber',label:['光纤传感论文','Fiber-optic sensing paper']
  }
];

export const citation = 'Guo, H., Wang, Q., Tang, J.-R., Jiang, C.-Q., Li, S., Zhang, L., & Zhang, K.-K. (2023). A high-resolution joint demodulation algorithm for the fiber-optic low-finesse extrinsic Fabry-Perot interferometric sensor. Optical Fiber Technology, 76, 103237. https://doi.org/10.1016/j.yofte.2023.103237';

export const projects = [
  {
    id:'biomass',date:'2025.10 — 2026.02',context:'CSIRO · Kaggle',
    topic:['计算机视觉','Computer vision'],
    title:['从牧场照片估算牧草干重','Pasture biomass from photos'],split:5,
    short:['用 357 张标注照片训练模型，同时看草地的疏密和叶片的细节。','357 training photos show grass cover and leaf texture.'],
    result:['Kaggle 金牌 · 3,805 支队伍中第 7 名','Kaggle gold · 7th of 3,805 teams'],
    tags:['Image2Biomass','DINOv3-Large','ViT'],
    intro:['两片草地看上去一样绿，割下来的草烘干后，重量却可能相差不少。在 CSIRO 的 Image2Biomass 比赛里，参赛者要根据一张牧场照片，估算一块样地上牧草的干重，单位是克。','Two patches of pasture can look equally green and yield quite different weights once the grass has been cut and dried. CSIRO’s Image2Biomass competition asked teams to estimate that dry weight in grams from a single photograph.'],
    sections:[
      ['一张照片里的五个数','Five weights from one photo',
       '赛题把样地上的植物分成三叶草、其他绿色植被和枯草三类。举个例子，假设烘干后，三叶草重 12 克，其他绿色植被重 38 克，枯草重 15 克。这样算下来，绿色植被合计 50 克，整块样地的牧草总干重是 65 克。模型要同时估算这五个数，总干重在评分中占一半权重。',
       'The dataset separates clover, other green vegetation and dead material. Imagine a dried sample with 12 g of clover, 38 g of other green plants and 15 g of dead material. That adds up to 50 g of green dry matter and 65 g in total. The model estimates all five values. Total dry weight carries half the weight in the competition metric.'],
      ['整张照片和局部细节','The whole plot and individual leaves',
       '把照片缩小，仍能看清哪里草密、哪里露出了土壤。要辨认叶片间的枯茎和三叶草，就得凑近一些。训练时保留了 1,024 × 2,048 像素的输入分辨率，用 DINOv3-Large 分别提取整张照片和局部图块的特征，再合起来估算干重。',
       'Even a thumbnail shows where the grass is dense and where bare soil shows through. Spotting a dry stem or a clover leaf takes a closer look. The model used DINOv3-Large to extract features from each 1,024 × 2,048 pixel image and from smaller crops. It combined both views to estimate dry weight.'],
      ['轮流留出一部分照片做验证','Giving each photo a turn in validation',
       '这些照片拍摄于澳大利亚四个地区，季节也各不相同。样本不多，恰好把哪几张照片分进验证集，就可能影响对方案的判断。训练时固定了部分预训练参数，把照片分为五份，每次用四份训练，留一份验证。轮换五次后，再用赛题规定的加权 R² 比较不同方案。',
       'The photographs came from four regions of Australia in different seasons. With so few examples, a handful of unusual photos could sway the result of a single split. Part of the pretrained network stayed frozen during training. Five-fold cross-validation rotated the held-out set until every photo had been used for validation. The competition’s weighted R² provided a common measure for comparing models.'],
      ['利用没有称重记录的照片','Learning from photos without weights',
       '首轮训练结束后，几个模型分别预测未标注照片中牧草的干重。把预测结果合并起来，就有了一份暂时可用的标注，通常叫作伪标签。第二阶段把带有伪标签的照片和有实测值的照片放在一起，再训练 12 轮。最终提交综合了两个阶段的预测，也用到了水平翻转和模型权重平均。',
       'After the first round, several models estimated dry weights for the unlabeled photos. Their combined predictions served as temporary targets, known as pseudo-labels. A second training stage ran for 12 epochs on these photos alongside the measured samples. The final submission combined predictions from both stages and used horizontal flips and weight averaging.']
    ],
    url:'https://www.kaggle.com/competitions/csiro-biomass/overview/evaluation',label:['查看赛题与评分方法','Competition and scoring rules']
  },
  {
    id:'intent',date:experience.find(item=>item.link==='intent').date,context:'Alimama',
    topic:['广告推荐','Ad ranking'],
    title:['跨天浏览记录与广告排序','Past visits and ad ranking'],split:6,
    short:['一条广告被跳过时，此前的浏览记录能说明什么？','What can past visits reveal about a skipped ad?'],
    result:['展示广告算法实习 · 离线评估','Display ads internship · Offline study'],
    tags:['LLM','Ad ranking','Ablation study'],
    intro:['有人昨天反复看一双跑鞋的尺码表，今天却直接划过了一条跑鞋广告。可能已经下单了，也可能只是不喜欢广告里的那双鞋。在阿里妈妈实习时，做过一组离线实验，看看把前几天的浏览记录也考虑进来，能否让广告的排序更合适。','A shopper checks the size chart for a pair of running shoes several times, then scrolls past a shoe ad the next day. Did they buy a pair already, or was it the wrong shoe? An offline study at Alimama explored whether earlier visits could help a ranking model tell the difference.'],
    sections:[
      ['几次浏览之间的联系','Following a shopper across visits',
       '最初的实验按一天中的时段整理记录，想看看午休时浏览跑鞋的人，第二天午休会不会继续看。实际能在同一时段接着看的例子很少。换成按商品和时间梳理，反倒容易看出挑选的过程，比如从浏览好几款鞋，到反复查看其中一款的尺码。',
       'The first experiment grouped visits by time of day. Would someone shopping for shoes over lunch return the next day at lunchtime? Few visits lined up that way. Following each product over time made it easier to see a shopper move from browsing several styles to checking sizes for one pair.'],
      ['证据不足时保留原来的顺序','When to leave the ranking alone',
       '实验先把浏览记录按发生顺序整理成简短的文字，再交给大语言模型判断顾客可能选到了哪一步。只有几条记录能相互印证时，模型才建议调整相关广告的位置。如果线索太少，或前后的行为指向不同的需求，就沿用原来的排序。',
       'Each browsing history became a short account of events in chronological order. A language model estimated how far the shopper had progressed toward a purchase. It suggested moving ads only when several events supported the same conclusion. Sparse or conflicting histories left the original ranking in place.'],
      ['离线实验怎样做对照','An offline comparison',
       '先用顾客之后的行为核对模型当时的判断，再离线模拟广告重排。为了看出模型的判断有没有帮助，实验比较了两种排序方案。两者使用相同的浏览统计信息，其中一种额外加入了模型对购买阶段的判断。',
       'Later visits offered a way to check the model’s earlier interpretation. An offline simulation then compared two versions of the ranking system. Both used the same browsing statistics. One also included the model’s estimate of the shopper’s stage in the buying process.']
    ]
  },
  {
    id:'nemotron',date:'2026.03 — 2026.06',context:'NVIDIA · Kaggle',
    topic:['模型推理','LLM reasoning'],
    title:['从错题看模型的推理过程','Analyzing Nemotron’s errors'],split:3,
    short:['区分推理、计算和格式错误，再按错因调整训练样本。','Each type of error calls for different training examples.'],
    result:['本地验证准确率从 48.58% 升至约 82%','Local accuracy · 48.58% to ~82%'],
    tags:['Nemotron 3 Nano','LoRA','SFT'],
    intro:['在 NVIDIA Nemotron 推理挑战赛中，模型有时找对了规律，也算出了正确答案，最后却没得分。看过解答才发现，答案写在了规定的格式之外，评测程序没能读到它。','In the NVIDIA Nemotron reasoning challenge, a model could find the right rule, do the arithmetic correctly and still get no credit. A look at its response often explained why. The answer was there, but the evaluator expected it in a different format.'],
    sections:[
      ['一道题可能错在哪儿','Finding the first mistake',
       '题目先给几组输入和输出，再让模型按同样的规律处理一个新输入。整理错题时，先找出解答从哪一步开始出错。模型可能一开始就误解了规则，也可能在代入数字时算错。把这些情况和格式问题分开统计后，数值方程变换和纯符号变换成了下一轮训练的重点。',
       'Each problem gives a few input–output pairs and asks the model to apply the same rule to a new case. Reviewing each solution from the start helped separate misread rules from arithmetic slips and formatting errors. The next round of training focused on two recurring trouble spots, numerical equations and symbolic rewrites.'],
      ['从 9,500 道题中整理训练样本','Building a training set from 9,500 problems',
       '几种教师模型各自解答同一批题。先对照标准答案筛掉错误解法，再比较同一道题的几份正确解答，留下必要的推导。对于经常出错的题型，训练集中补充了更难的例题，也调整了各类题目的采样比例。',
       'Several teacher models independently solved the same problems. Checking their answers against the reference removed incorrect solutions. Comparing the remaining solutions made it easier to keep just the essential steps. The training set also included harder variants of common mistakes, with adjustments to how often each type of problem appeared.'],
      ['把答案格式计入训练','Giving the answer format more weight',
       '比赛指定了基础模型，提交的 LoRA 适配器秩不能超过 32。这次训练采用秩为 32 的适配器，监督微调时只对模型的回答计算损失。考虑到评测程序对格式的要求，最终答案和格式标记的权重都设为普通文本的两倍。',
       'The competition fixed the base model and capped the LoRA adapter rank at 32. This run used a rank-32 adapter. During supervised fine-tuning, only the model’s response contributed to the loss. Tokens in the final answer and its formatting carried twice the weight of ordinary text.'],
      ['本地验证','Local validation',
       '在同一份本地验证集上，基础模型答对了 48.58% 的题，微调后约为 82%。这两个数字用于比较训练方案。比赛另有独立的测试集。',
       'On the same local validation set, the base model answered 48.58% of the questions correctly. After fine-tuning, accuracy was about 82%. These figures compare training runs. The competition used a separate test set.']
    ],
    url:'https://www.kaggle.com/competitions/nvidia-nemotron-model-reasoning-challenge',label:['查看 NVIDIA 赛题与提交要求','NVIDIA challenge and submission rules']
  },
  {
    id:'furnace',date:'2023.12 — 2026.03',context:'SC-MLP · MPC',
    topic:['工业控制','Process control'],
    title:['高炉铁水质量预测与控制','Blast furnace control'],split:6,
    short:['利用两次化验之间的传感器读数，跟踪铁水温度和硅含量的变化。','A model estimates hot metal quality between lab tests.'],
    result:['闭环仿真中温度跟踪误差下降 38.92%','Simulation · Temp. RMSE down 38.92%'],
    tags:['SC-MLP','MPC','SQP'],
    intro:['高炉传感器每分钟都有新读数，铁水化验却要隔一两个小时才有一次。等到报告送来，炉况可能已经变了。这项研究尝试用连续的传感器读数估计铁水温度和硅含量，让控制器在两次化验之间也能作出调整。','Blast furnace sensors report every minute, but lab results for the hot metal arrive just once every hour or two. Conditions can change in the meantime. This study used a stream of sensor readings to estimate temperature and silicon content so the controller could adjust between tests.'],
    sections:[
      ['把化验值对到取样时刻','Matching a result to the time of sampling',
       '假设上午 10 点取样，11 点才收到报告，化验结果反映的仍是 10 点的铁水质量。整理训练数据时，每份样本都要对应到取样前一段时间的风温、风压和流量记录。带跳跃连接的多层感知机（SC-MLP）根据这段记录同时预测铁水温度和硅含量。',
       'Suppose a sample is drawn at 10 a.m. and the report arrives at 11. The result describes the hot metal at 10. Training paired each sample with the preceding history of blast temperature, pressure and flow. A multilayer perceptron with skip connections (SC-MLP) used that history to predict hot metal temperature and silicon content together.'],
      ['用最近的样本校正预测','Updating the model with recent samples',
       '每收到一份新报告，就把对应的样本按时间顺序加入队列。模型每次只用最近的一小批样本做微调，同时限制参数相对上一次的变化幅度，以免单次异常读数对后续预测影响过大。',
       'Each new lab result entered a rolling queue. A small batch of recent samples updated the network. A penalty on large changes to the previous weights limited the influence of a single unusual reading.'],
      ['操作范围随炉况调整','Adapting the limits to furnace conditions',
       '控制器可以调节的范围取决于当时的炉况。先将高炉平稳运行时的历史记录分组，再找出与当前炉况最相近的一组，用组内各项操作量的分位数确定上下限。模型预测控制器（MPC）在这些限制下，用序列二次规划（SQP）算出接下来几步的调整方案。每轮只执行第一步，有了新读数再重新计算。',
       'Historical records from periods of stable operation were grouped by furnace conditions. The closest group to the current state supplied the bounds for each control variable, using quantiles of past values. A model predictive controller (MPC) used sequential quadratic programming (SQP) to plan several adjustments within those bounds. It applied the first step, then replanned when new readings arrived.'],
      ['闭环仿真的结果','Closed-loop simulation',
       '仿真使用一座 2,650 m³ 高炉的生产数据。加入动态约束后，铁水温度和硅含量都更接近各自的目标值，每一步的控制量也都在当时的限制范围内。下表列出了两项指标的跟踪误差。',
       'The simulation used operating records from a 2,650 m³ blast furnace. With dynamic bounds, both temperature and silicon content tracked their targets more closely. Every simulated adjustment stayed within the limits in effect at that step.']
    ]
  },
  {
    id:'fiber',date:'2022.03 — 2023.03',context:'Optical Fiber Technology',
    topic:['光纤传感','Fiber optics'],
    title:['光纤传感器的腔长测量','Measuring an optical cavity'],split:6,
    short:['先从干涉条纹中估算腔长，再对照实测光谱进一步缩小误差。','Matching spectra refines the estimate of the gap.'],
    result:['实验分辨率 0.020 nm','Measured resolution of 0.020 nm'],
    tags:['EFPI','SSWT','WCS'],
    intro:['光纤端面和反射面之间有一道很小的间隙。光从两个面反射回来，叠加后在光谱上形成明暗相间的条纹。间隙稍有变化，条纹也会跟着移动。测量的难点在于怎样从噪声中分辨出这种细微的变化。','A small gap separates the end of an optical fiber from a reflective surface. Light reflected from the two surfaces produces a pattern of bright and dark fringes. Even a slight change in the gap shifts the fringes. The challenge is to pick out that shift in a noisy spectrum.'],
    sections:[
      ['从相位估算腔长','An initial estimate from phase',
       '这道间隙就是光纤非本征法布里–珀罗干涉传感器（EFPI）的腔。腔长变化时，干涉条纹的相位也随之改变。同步压缩小波变换（SSWT）能让原本分散在时频图上的信号能量集中到一条脊线附近。沿着脊线提取相位，就有了腔长的初步估计。',
       'The gap forms the cavity of an extrinsic Fabry–Perot interferometric (EFPI) sensor. As the cavity length changes, the phase of the fringes shifts. A synchrosqueezed wavelet transform (SSWT) concentrates signal energy along a ridge in the time–frequency map. The phase along that ridge gives a first estimate of the length.'],
      ['对照实测光谱细化估计','Matching the measured spectrum',
       '接下来，只需在初值附近选取一组候选腔长，算出每个长度对应的理论光谱。算法用加权余弦相似度逐一比较理论光谱与实测光谱，减小噪声对匹配的影响。相似度最高的那条光谱所对应的腔长，就是最后的测量值。',
       'The first estimate narrows the search to a small range of possible lengths. Each candidate produces a predicted spectrum. Weighted cosine similarity measures how closely it matches the recorded spectrum while reducing the influence of noise. The closest match gives the final length.'],
      ['实验和论文','Experiments and publication',
       '实验分为静态分辨率测试和温度测量两部分。初始腔长为 60 μm 时，测得的分辨率为 0.020 nm，最大波动为 0.053 nm。论文于 2023 年 3 月发表于《Optical Fiber Technology》，郭浩为第一作者。',
       'The team tested both static resolution and temperature measurement. With an initial cavity length of 60 μm, the measured resolution was 0.020 nm and the maximum fluctuation was 0.053 nm. Optical Fiber Technology published the paper in March 2023, with Hao Guo as first author.']
    ],
    url:'https://doi.org/10.1016/j.yofte.2023.103237',label:['阅读论文摘要与原文','Paper and abstract']
  },
  {
    id:'robocon',date:'2020.12 — 2021.12',context:'Robocon',
    topic:['机器人','Robotics'],
    title:['投壶机器人的移动与瞄准','A robot that plays pitch-pot'],split:6,
    short:['机器人投中后必须换壶。怎样安排折返才能凑成一对？','After a hit, when can the robot return to the same pot?'],
    result:['东北大学队 · 全国一等奖、辽宁省冠军','Team · National first prize, Liaoning title'],
    tags:['Robocon 2021','Motion control'],
    intro:['2021 年 Robocon 的赛题叫“投壶行觞”。一场比赛最多三分钟，投掷机器人命中后，下一箭必须换个壶。偏偏两支箭投进同一个壶，得分又更高。怎么安排投掷顺序，也就成了路线规划的一部分。','In the 2021 Robocon pitch-pot event, a match lasted up to three minutes. The throwing robot had to change targets after a successful shot, yet the rules rewarded landing two arrows in the same pot. The order of the shots mattered as much as the route between them.'],
    sections:[
      ['从壶口的位置往回推','Working back from the target',
       '郭浩参与了机器人程序的编写，以及路径规划、底盘控制和视觉辅助瞄准的联调。选定目标后，先从壶口的位置反推合适的投掷点。底盘停在哪里、朝哪个方向，决定了机器人离壶口多远，也决定了瞄准时还要转过多大的角度。',
       'Hao Guo helped write the robot software and integrate path planning, chassis control and vision-assisted aiming. Each route started with a target pot and worked backward to a throwing position. Where the chassis stopped and which way it faced determined the distance to the pot and the final correction needed to aim.'],
      ['一对箭值 4 分','A pair earns 4 points',
       '两个壶里各有一支箭，合计得 2 分。两支箭在同一个壶里，得 4 分。比如先投中甲壶，下一箭转向乙壶，之后才能回到甲壶凑成一对。安排路线时，就得算上这段往返的时间。',
       'One arrow in each of two pots earned 2 points in total. Two arrows in the same pot earned 4. After scoring in pot A, the throwing robot could try pot B, then return to A for a pair. The route had to leave time for that return trip.'],
      ['两台机器人怎样配合','Coordinating the two robots',
       '这届 Robocon 允许另一台机器人在防守和投箭之间切换。队员先把移动、瞄准和投射连起来调试，再看场上哪些壶里已经有了箭，安排两台机器人各自的下一步动作。',
       'That year’s Robocon rules allowed the second robot to switch between defense and throwing. The team tested movement, aiming and release as one sequence. The next move for each robot depended on which pots already held arrows.']
    ],
    url:'https://www.cnrobocon.net/h-col-166.html',label:['查看 2021 年“投壶行觞”规则','2021 pitch-pot rules (Chinese)']
  }
];

export const objects = [
  ['music',15,66,'音乐','Music','写代码时常听的歌','Music for coding','歌单里大多是流行乐，日系 City Pop 占了不少。换了主页，背景音乐还是这首《Theme》。','The playlist leans toward pop, especially Japanese city pop. “Theme” was the soundtrack to the original homepage, too.'],
  ['book',48,83,'读书','Books','推理小说和科幻小说','Mysteries and science fiction','读东野圭吾时，总想赶在侦探之前猜出真相。读阿西莫夫时，更好奇故事开头的那个假设，会怎样改变一个普通人的生活。','Part of the fun of reading Keigo Higashino is trying to solve the case before the detective does. With Isaac Asimov, it’s imagining how the opening premise might change an ordinary person’s life.'],
  ['film',82,62,'电影','Films','一年一部柯南','One Conan film a year','每年看一部新上映的《名侦探柯南》剧场版，已经成了习惯。案子有了答案，还会惦记新一和小兰什么时候能再见面。','Watching the latest Detective Conan film has become a yearly habit. Even after the case is closed, there’s still the question of when Shinichi and Ran will meet again.'],
  ['cup',43,45,'闲暇','Breaks','打球，散步','On and off the court','打球时，最开心的是一记扣杀刚好落在界内。没约球的下午，就慢慢喝杯咖啡，等太阳快落山再出去走走。','The best part of a game is a smash that lands just inside the line. A free afternoon leaves time to linger over coffee and take a walk around sunset.']
];
