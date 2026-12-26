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
  ["郭浩，本科毕业于东北大学自动化专业，现于浙江大学工程师学院攻读电子信息硕士学位。","Hao Guo studied automation at Northeastern University in Shenyang. He is pursuing a master’s degree in electronic information at Zhejiang University’s Polytechnic Institute."],
  ["本科时，曾和队友一起为投壶机器人编写程序。调试时，镜头里明明已对准壶口，箭却偶尔偏了几分。有时只因出手的那一刻，底盘还没有停稳。","As an undergraduate, Hao helped program a robot to play pitch-pot. During testing, an arrow would occasionally miss even when the camera showed a perfect aim. Sometimes the robot had released it a moment before the chassis came to rest."],
  ["如今在杭州，研究中又遇到了一个与时间有关的问题。高炉的读数每分钟都在更新，两份化验报告之间却隔着一两个小时。如何在等待结果时，及时察觉铁水质量的变化？","His graduate research in Hangzhou poses another question of timing. A blast furnace sends new readings every minute, but lab results arrive an hour or two apart. How soon can a change in hot metal quality be detected between tests?"]
];

export const experience = [
  {
    date:['2026.05 — 2026.09','May – Sep 2026'],
    name:['淘天集团 · 阿里妈妈','Alimama, Taotian Group'],
    role:['展示广告算法实习生','Machine Learning Intern, Display Ads'],
    note:["沿着几日间的浏览记录，梳理顾客从挑选到决定的过程，探究广告排序如何随之调整。","At Alimama, Hao studied how shopping intent evolves across visits and tested whether ad rankings could better reflect a shopper’s current needs."],
    link:'intent',label:['广告排序项目','Ad ranking project']
  },
  {
    date:['2024.09 — 2027.06（预计）','Sep 2024 – Jun 2027 (expected)'],
    name:['浙江大学','Zhejiang University'],
    role:['工程师学院 · 电子信息硕士在读','M.Eng. candidate in Electronic Information, Polytechnic Institute'],
    note:["以高炉炼铁为课题，在两次化验之间追踪铁水温度与硅含量的变化，为调节炉况提供依据。","At Zhejiang, Hao studies how to track hot metal temperature and silicon content between lab tests and use those estimates to guide furnace adjustments."],
    link:'furnace',label:['高炉控制研究','Blast furnace research']
  },
  {
    date:['2020.09 — 2024.06','Sep 2020 – Jun 2024'],
    name:['东北大学','Northeastern University, China'],
    role:['信息科学与工程学院 · 自动化学士','B.Eng. in Automation, School of Information Science and Engineering'],
    note:["在光纤传感实验室初识科研，也曾与队友一同走上 Robocon 赛场。本科期间获国家奖学金。","At Northeastern, Hao put his coursework into practice on the Robocon team and in a fiber-optics lab. He received a National Scholarship."],
    link:'fiber',label:['光纤传感论文','Fiber-optic sensing paper']
  }
];

export const citation = 'Guo, H., Wang, Q., Tang, J.-R., Jiang, C.-Q., Li, S., Zhang, L., & Zhang, K.-K. (2023). A high-resolution joint demodulation algorithm for the fiber-optic low-finesse extrinsic Fabry-Perot interferometric sensor. Optical Fiber Technology, 76, 103237. https://doi.org/10.1016/j.yofte.2023.103237';

export const projects = [
  {
    id:'biomass',date:'2025.10 — 2026.02',context:'CSIRO · Kaggle',
    topic:['计算机视觉','Computer vision'],
    title:['从牧场照片估算牧草干重','Pasture biomass from photos'],split:5,
    short:["估算草场能提供多少饲草，帮助牧场决定放牧的时间和地点。","Estimate available forage so farmers can plan when and where to graze livestock."],
    result:['Kaggle 金牌 · 3,805 支队伍中第 7 名','Kaggle gold · 7th of 3,805 teams'],
    tags:['Image2Biomass','DINOv3-Large','ViT'],
    intro:["同样翠绿的两块草地，割下的牧草烘干后，重量可能相差很远。要估算一块样地能提供多少饲草，能否少做几次收割和称量？CSIRO 的 Image2Biomass 赛题给出的线索，是一张从上方拍摄的牧场照片。","Two equally green plots can yield very different amounts of dry grass. Could a photograph spare a farmer some of the work of cutting, drying and weighing samples? In CSIRO’s Image2Biomass competition, the task was to estimate dry weight from an overhead photo."],
    jump:["对照全景与局部","Compare field and close-up views"],
    sections:[
      ["一张照片，五项干重",
       "Five weights from one photograph",
       "357 张标注照片各有五项称重数据。以一组假设值为例，三叶草 12 克、其他绿色植被 38 克、枯草 15 克，绿色植被合计就是 50 克，总干重为 65 克。五项指标中，总干重占评分权重的一半。训练采用与评分相应的加权 R² 损失，并用 Softplus 保证各项预测非负。",
       "Each of the 357 labeled photographs has five targets. In a hypothetical sample, 12 g of clover, 38 g of other green plants and 15 g of dead matter give 50 g of green material and 65 g in total. Total dry weight accounts for half the score. Training used a weighted R² loss and a Softplus output to keep predicted weights nonnegative."],
      ["草地的疏密与叶片的纹理",
       "Ground cover and leaf texture",
       "缩小整幅照片，草地的疏密依然分明，叶片间的枯茎却很难看清。实验保留了 1,024 × 2,048 像素的输入，先用 DINOv3-Large 提取整幅图像的特征，再与双路方案比较。双路模型另取局部图块，将叶片纹理和全景中的覆盖情况合在一起估算干重。",
       "The full image shows bare patches, while a close crop reveals dry stems among green leaves. With input at 1,024 × 2,048 pixels, the first DINOv3-Large model encoded the whole plot. A second design added a branch for local crops and combined its features with the full view before estimating dry weights."],
      ["有限样本下的验证",
       "Making each labeled photo count",
       "照片来自不同地区和季节，单次划分很容易受少数样地影响。实验固定了部分预训练参数，把标注照片分为五份，轮流留出一份做验证。训练后期对多个时刻的模型权重取平均（SWA），预测时再合并原图与水平翻转图的结果。",
       "The photos span regions and seasons, so a single split could give a handful of plots undue influence. Part of the pretrained network stayed frozen. Each of five folds took a turn as the validation set. Stochastic weight averaging combined late checkpoints, and inference averaged the original and horizontally flipped views."],
      ["把未称重的照片用于训练",
       "Learning from unweighed plots",
       "第一阶段的五个模型分别预测未标注照片，取集成结果作为伪标签。第二阶段把这些照片与有实测值的照片混合，再训练 12 轮。最终提交融合了两个阶段的预测，在 3,805 支队伍中位列第 7，获得金牌。",
       "The ensemble of five models supplied provisional weights for unlabeled photos. A second stage mixed these pseudo-labeled images with measured samples for 12 more epochs. The final submission blended predictions from both stages and earned a gold medal, placing 7th of 3,805 teams."]
    ],
    url:'https://www.kaggle.com/competitions/csiro-biomass/overview/evaluation',label:['查看赛题与评分方法','Competition and scoring rules']
  },
  {
    id:'intent',date:experience.find(item=>item.link==='intent').date,context:'Alimama',
    topic:['广告推荐','Ad ranking'],
    title:['跨天浏览记录与广告排序','Past visits and ad ranking'],split:6,
    short:["了解顾客在选购时的需求变化，让广告更贴近顾客此刻的选择。","Recognize changing shopping needs so that the ads shown stay relevant across visits."],
    result:['展示广告算法实习 · 离线评估','Display ads internship · Offline study'],
    tags:['LLM','Ad ranking','Ablation study'],
    intro:["昨天反复查看跑鞋尺码，今天却划过一条跑鞋广告。这次跳过，究竟意味着已经买到了合适的鞋，还是眼前的款式不合心意？在阿里妈妈实习期间，围绕这一类难以判断的情形，做了一组广告重排的离线实验。","Yesterday a shopper kept checking shoe sizes. Today they scrolled past a running shoe ad. Had they already bought a pair, or was this simply the wrong style? Hao’s internship at Alimama explored how to handle such ambiguous signals in the final stage of ad ranking."],
    jump:["比较一天与三天的记录","Compare one day with three"],
    sections:[
      ["从一天中的时段到几天里的选择",
       "Following a decision across days",
       "最初按固定时段归纳浏览记录，希望找到每天午休或晚间重复出现的偏好。能在相同时段反复观察到的行为太少，很难据此判断下一次选择。于是改为按商品串起几天里的行为，观察顾客何时还在比较多款商品，何时已经开始核对某一款的细节。",
       "The first approach looked for preferences that recurred at a particular time of day. Too few visits fell in the same time window on consecutive days. Grouping events by product instead made it possible to distinguish browsing several options from checking the details of one item."],
      ["哪些判断值得改变原有排序",
       "When to adjust the ranking",
       "实验从精排后的候选广告出发，只把按时间整理的行为文本交给语言模型。模型根据前后记录判断选购阶段，在证据充分时给出结构化的调序建议。若只有一次跳过，或建议缺失、格式异常，系统便沿用精排顺序。",
       "The experiment began with ads already ranked by the existing system. A language model received only a chronological text history. When several events supported the same interpretation, it returned a structured suggestion for reordering the ads. An isolated skip, a missing suggestion or an invalid response left the original order intact."],
      ["点击预估与实际选择",
       "Checking estimates against clicks",
       "先看建议上调的那组广告，用预估点击率与实际点击率的比值（PCOC）判断预估偏高还是偏低。再按用户分组，用 GAUC 检查同一组里被点击的广告能否排在未点击的广告之前。这两个问题要分开看，点击率估得准，未必就能把顺序排好。",
       "For ads marked for promotion, the ratio of predicted to observed click-through rates (PCOC) showed the direction of any bias. Grouped AUC (GAUC) then tested whether clicked ads ranked above unclicked ones for the same user. Calibration and ordering answer different questions."],
      ["拆开统计信号和模型判断",
       "Separating the sources of a change",
       "候选商品所属的细分类目，此前是否在记录中出现过，单凭统计也能得到答案。实验把这类信息单独列出，通过消融实验比较加入或移除各项信号后的变化，再用置换检验评估差异。结论限于历史数据上的离线比较。",
       "A simple count can tell whether a shopper has seen a particular subcategory before. Ablation runs isolated such signals from the language model’s judgment, and a permutation test assessed the observed differences. The study was limited to offline comparisons on historical data."]
    ]
  },
  {
    id:'nemotron',date:'2026.03 — 2026.06',context:'NVIDIA · Kaggle',
    topic:['模型推理','LLM reasoning'],
    title:['从错题看模型的推理过程','Analyzing Nemotron’s errors'],split:3,
    short:["找出模型解题时容易出错的环节，提高它解答新题的准确率。","Help a reasoning model carry a valid solution through to an answer that can be scored."],
    result:['本地验证准确率从 48.58% 升至约 82%','Local accuracy · 48.58% to ~82%'],
    tags:['Nemotron 3 Nano','LoRA','SFT'],
    intro:["推导过程没有错，最后一行也写出了正确的数，评测程序却判了零分。在 NVIDIA Nemotron 推理挑战赛中，一次漏写的格式标记，就足以让正确答案无法被识别。要改进模型，得先弄清错误发生在哪一步。","A model could infer the rule, do the arithmetic and still score zero. In NVIDIA’s Nemotron reasoning challenge, a missing delimiter could keep the evaluator from reading a correct answer. Each failed solution needed a diagnosis."],
    jump:["试做三道例题","Try three sample puzzles"],
    sections:[
      ["沿着解答寻找第一处偏差",
       "Locating the first mistake",
       "每道题先给几组输入与输出，再要求模型把规律用在新的输入上。逐题核对时，把第一处偏差分为四类，分别是规则识别、规则执行、数值计算和答案格式。整理后，数值方程变换和纯符号变换成为补充训练样本的重点。",
       "Each puzzle gives input–output pairs and asks the model to transform a new input. Reviewing the first error in each solution separated four failure modes. Did the model infer the wrong rule, apply it incorrectly, slip in the arithmetic or misformat the answer? Numerical equations and symbol transformations became priorities for additional examples."],
      ["从 9,500 道题中整理示范解答",
       "Curating solutions for 9,500 puzzles",
       "多种教师模型为同一道题生成候选解答，先对照标准答案剔除错误结果，再从正确解答中归纳必要的推导。为适应 8,192 个 token 的长度限制，压缩重复步骤，过滤不合要求的样本，并为易错题型补充难例、调整采样比例。",
       "Several teacher models proposed solutions for each labeled puzzle. Candidates with incorrect answers were discarded. The remaining explanations were condensed to essential steps and filtered to fit the 8,192-token budget. Harder examples and revised sampling proportions gave frequent error types more coverage."],
      ["让训练关注答案的最后一行",
       "Giving the final line more weight",
       "基础模型为 Nemotron 3 Nano 30B-A3B，训练时在注意力层和专家层的投影矩阵中加入秩为 32 的 LoRA 适配器。根据分词器给出的字符偏移定位回答区间，只在这一区间计算损失。最终答案与格式标记的权重均设为普通推导文本的两倍，完成一轮监督微调。",
       "Rank-32 LoRA adapters were added to the attention and expert projections of Nemotron 3 Nano 30B-A3B. Tokenizer offsets identified the response span so the prompt contributed no loss. During one epoch of supervised fine-tuning, the final answer and format tokens received twice the weight of ordinary reasoning tokens."],
      ["同一份验证集上的比较",
       "A like-for-like comparison",
       "在相同的本地验证集上，基础模型的准确率为 48.58%，微调后约为 82%。这组数字反映的是整套训练方案的效果，无法单独说明格式加权的贡献。比赛另有独立测试集。",
       "On the same local validation set, accuracy rose from 48.58% to about 82%. The comparison covers the complete training recipe. It cannot isolate the benefit of weighting format tokens. The competition used a separate test set."]
    ],
    url:'https://www.kaggle.com/competitions/nvidia-nemotron-model-reasoning-challenge',label:['查看 NVIDIA 赛题与提交要求','NVIDIA challenge and submission rules']
  },
  {
    id:'furnace',date:'2023.12 — 2026.03',context:'SC-MLP · MPC',
    topic:['工业控制','Process control'],
    title:['高炉铁水质量预测与控制','Blast furnace control'],split:6,
    short:["及时发现铁水质量的变化，为高炉的平稳运行提供依据。","Spot changes in hot metal quality between lab tests so operators can keep the furnace steady."],
    result:['闭环仿真中温度跟踪误差下降 38.92%','Simulation · Temp. RMSE down 38.92%'],
    tags:['SC-MLP','MPC','SQP'],
    intro:["高炉每分钟都有新的传感器读数，铁水化验却要隔一两个小时才有一次。报告送达时，炉况可能已经发生变化。研究的起点，是让控制器在等待化验的这段时间里，也能判断铁水温度和硅含量离目标还有多远。","A blast furnace reports sensor readings every minute. Lab measurements of hot metal arrive only once every hour or two. By then conditions can change. The project set out to estimate how far temperature and silicon content drift from their targets between reports."],
    jump:["查看一次控制循环","Follow one control cycle"],
    sections:[
      ["把化验结果放回取样时刻",
       "Matching a result to its sample time",
       "上午 10 点取样，11 点收到的报告描述的仍是 10 点的铁水。建模时，先用典型相关分析（CCA）筛选富氧流量、冷风流量、热风压力与温度等变量。考虑到炉内变化存在时滞，再将取样前不同时刻的读数作为输入，用带跳跃连接的多层感知机（SC-MLP）同时估计铁水温度与硅含量。",
       "A report received at 11 for a sample drawn at 10 describes the metal at 10. Canonical correlation analysis selected oxygen enrichment flow, cold blast flow, hot blast pressure and temperature. A multilayer perceptron with skip connections (SC-MLP) used lagged readings from before sampling to estimate both quantities together."],
      ["新报告如何修正下一次预测",
       "Updating the model after each report",
       "新报告送达后，将化验值与取样时刻对应的历史读数组成一条样本，按先进先出的顺序更新队列。模型用近期样本分批微调，同时用 L2 正则项限制参数偏离上一版的幅度，在适应炉况变化的同时，减轻单次异常测量的影响。",
       "Each new report was paired with its earlier sensor history and added to a first-in, first-out queue. Small batches of recent samples updated the model. An L2 penalty on the change from the previous parameters helped limit the influence of an unusual measurement."],
      ["为不同炉况确定调节范围",
       "Setting limits for the current furnace state",
       "先将稳定运行时的历史记录按炉况分组，再找到与当前状态最接近的一组，以组内分位数确定各操作量的上下限。模型预测控制（MPC）将这些边界设为硬约束，通过序列二次规划（SQP）求出未来几步的调节增量。每轮只执行第一步，等下一批读数到来后再重新计算。",
       "Stable operating periods were grouped by furnace state. Quantiles from the closest group defined upper and lower bounds for each input. A model predictive controller treated those bounds as hard constraints and used sequential quadratic programming to plan several moves. Only the first move was applied before solving again with fresh readings."],
      ["怎样衡量控制效果",
       "Measuring control performance",
       "用一座 2,650 m³ 高炉的生产数据进行闭环仿真，对比加入动态约束前后的控制效果。温度跟踪误差下降 38.92%，硅含量跟踪误差下降 22.68%。这里衡量的是仿真中两项指标与设定值的距离，结果仅适用于此次仿真。",
       "A closed-loop simulation used operating data from a 2,650 m³ blast furnace. With state-dependent bounds, tracking RMSE fell by 38.92% for temperature and 22.68% for silicon content. These figures describe deviations from the setpoints in simulation. The comparison is limited to this simulation."]
    ]
  },
  {
    id:'fiber',date:'2022.03 — 2023.03',context:'Optical Fiber Technology',
    topic:['光纤传感','Fiber optics'],
    title:['光纤传感器的腔长测量','Measuring an optical cavity'],split:6,
    short:["测量光纤探头内的微小间隙，让传感器能察觉细微的温度变化。","Resolve minute changes in an optical gap so the sensor can detect small shifts in temperature."],
    result:['实验分辨率 0.020 nm','Measured resolution of 0.020 nm'],
    tags:['EFPI','SSWT','WCS'],
    intro:["在光纤端面与反射面之间，有一道微小的间隙。两束反射光相遇，在光谱里留下明暗相间的条纹。当间隙随温度发生细微变化，怎样从带有噪声的条纹中读出这段距离？","Light reflects from the end of an optical fiber and from a second surface a tiny distance away. The two reflections form alternating fringes in the spectrum. As temperature changes the gap, how small a shift can be recovered from a noisy signal?"],
    jump:["查看腔长测量过程","See how the gap is measured"],
    sections:[
      ["沿着光谱的脊线寻找初值",
       "A first estimate from phase",
       "这道间隙是光纤非本征法布里–珀罗干涉传感器（EFPI）的光学腔。腔长变化会引起条纹相位变化。对实测光谱做同步压缩小波变换（SSWT），使分散的能量集中到时频图上的脊线附近。沿脊线提取相位，便可求得腔长初值。",
       "The gap forms the cavity of an extrinsic Fabry–Perot interferometer. A change in cavity length shifts the phase of the fringes. A synchrosqueezed wavelet transform (SSWT) concentrates energy around a ridge in the time–frequency plane. The phase along that ridge gives an initial length estimate."],
      ["在初值附近逐一比对",
       "Refining the estimate with a local search",
       "有了初值，就可以把搜索范围缩到它的邻域。为每个候选腔长计算一条理论干涉光谱，再用加权余弦相似度比较它与实测光谱的吻合程度。将相似度按腔长排列，峰值所在的位置就是最终估计。",
       "The initial estimate narrows the search to nearby cavity lengths. Each candidate produces a theoretical interference spectrum. Weighted cosine similarity measures its agreement with the recorded spectrum. The peak of the resulting similarity curve identifies the final estimate."],
      ["实验中的分辨率与波动",
       "Resolution and fluctuation in the lab",
       "实验分别考察了静态分辨率和温度测量表现。初始腔长为 60 μm 时，测得分辨率为 0.020 nm，最大波动为 0.053 nm。前者描述能够分辨的微小变化，后者记录测量值的波动。相关论文于 2023 年 3 月发表于《Optical Fiber Technology》，郭浩为第一作者。",
       "The experiments covered static resolution and temperature sensing. At an initial cavity length of 60 μm, the measured resolution was 0.020 nm and the maximum fluctuation was 0.053 nm. The first figure describes a detectable change and the second describes variation in the readings. Hao Guo was first author of the paper published in Optical Fiber Technology in March 2023."]
    ],
    url:'https://doi.org/10.1016/j.yofte.2023.103237',label:['阅读论文摘要与原文','Paper and abstract']
  },
  {
    id:'robocon',date:'2020.12 — 2021.12',context:'Robocon',
    topic:['机器人','Robotics'],
    title:['投壶机器人的移动与瞄准','A robot that plays pitch-pot'],split:6,
    short:["让两台机器人协作投壶，在三分钟内争取更高的得分。","Coordinate two robots to score more pairs of arrows in a three-minute match."],
    result:['东北大学队 · 全国一等奖、辽宁省冠军','Team · National first prize, Liaoning title'],
    tags:['Robocon 2021','Motion control'],
    intro:["2021 年 Robocon 的赛题取意于古代投壶。两支箭落在同一只壶里，得分便会翻倍。可投掷机器人一旦命中，就得先向别的壶投出一箭，才能回到原来的目标。短短三分钟里，何时值得折返？","The 2021 Robocon challenge drew on the traditional game of pitch-pot. Two arrows in a single pot doubled their combined score. After a hit, the throwing robot had to try a different pot before returning. With three minutes on the clock, when was the return trip worth making?"],
    jump:["试排三箭的投掷顺序","Plan three throws"],
    sections:[
      ["从壶口反推停车点",
       "Planning a stop from the target",
       "郭浩参与了机器人程序编写和整机联调。选定目标后，先根据壶口的位置安排底盘的停车点和朝向，让机器人停下时已经大致对准目标。底盘停稳后，再根据视觉反馈微调瞄准方向，最后完成投射。联调时尤其要留意停车与出手之间的时机。",
       "Hao contributed to the robot software and integration tests. The team worked backward from each pot to choose a stopping point and heading. Once the chassis settled, visual feedback guided a small correction before release. Testing the full sequence helped the team check the timing between braking and throwing."],
      ["折返一趟，能多得几分",
       "What is a return trip worth?",
       "若三箭分别投中甲、乙、丙三壶，每壶各得 1 分，共 3 分。若依次投中甲、乙、甲，甲壶里的两箭成对计 4 分，加上乙壶的 1 分，共 5 分。规则只要求命中后向其他壶投过一次，即使第二箭落空，第三箭也可以回到甲壶。",
       "Three hits in pots A, B and C earn one point each, for a total of 3. Hitting A, B and A puts a pair worth 4 points in A and a single worth 1 in B, for a total of 5. The intervening attempt at B permits a return to A even if that attempt misses."],
      ["把两台机器人的动作连起来",
       "Coordinating both robots",
       "另一台机器人可以在防守与投掷之间切换。单机调通后，队员再把两台机器人的移动、瞄准与投射放在同一轮演练里。下一步该去哪里，既要看哪些壶里已有一支箭，也要算上折返、停车和重新瞄准所需的时间。东北大学队最终获得辽宁省冠军和全国一等奖。",
       "The second robot could switch between defense and throwing. After testing each robot separately, the team rehearsed movement, aiming and release together. Choosing the next pot meant weighing a possible pair against the time to travel, stop and aim again. Northeastern University won the Liaoning title and a national first prize."]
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
