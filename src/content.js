// Text pairs are [Chinese, English].
const alimamaPeriod = '2026.05 – 2026.09.15';
export const sections = [
  ['hero', '首页', 'Home'], ['about', '关于', 'About'], ['education', '经历', 'Experience'],
  ['projects', '项目', 'Projects'], ['hobbies', '生活', 'Life'], ['contact', '联系', 'Contact']
];

export const education = [
  {
    date: '2024.09 – 2027.06', city: ['杭州', 'Hangzhou'],
    name: ['浙江大学', 'Zhejiang University'],
    degree: ['电子信息硕士在读', 'M.Eng. candidate in Electronic Information'],
    school: ['工程师学院', 'School of Engineering'],
    focus: ['工业时序预测与控制、计算机视觉、大模型推理', 'Industrial forecasting and control, computer vision, and language model reasoning'],
    awards: ['Kaggle 金牌 · 全球第 7 / 3,805', 'Kaggle gold medal · 7th of 3,805 teams']
  },
  {
    date: '2020.09 – 2024.06', city: ['沈阳', 'Shenyang'],
    name: ['东北大学', 'Northeastern University, China'],
    degree: ['自动化学士', 'B.Eng. in Automation'],
    school: ['信息科学与工程学院', 'School of Information Science and Engineering'],
    focus: ['自动化控制、机器人系统、光纤传感与信号处理', 'Automatic control, robotics, fiber-optic sensing and signal processing'],
    awards: ['国家奖学金 · Robocon 国赛一等奖', 'National Scholarship · Robocon national first prize']
  }
];

export const internship = {
  date: alimamaPeriod,
  name: ['淘天集团 · 阿里妈妈', 'Taotian Group · Alimama'],
  role: ['展示广告算法实习生', 'Display advertising algorithm intern'],
  text: ['从用户跨天行为中识别需求变化，评估大语言模型对广告推荐排序的帮助。', 'I studied changes in user intent across days and evaluated whether language models could improve ad ranking.']
};

export const projects = [
  {
    date: alimamaPeriod, category: 'Alimama', icon: 'network',
    title: ['用大模型理解广告需求', 'Understanding intent in ad ranking'],
    summary: ['用户没有点击的商品里，会不会也藏着真实需求？我从跨天行为中寻找线索，检验它们能否改善推荐。', 'Can past behavior reveal needs that clicks miss? I tested signals across days to see whether they improved recommendations.'],
    metric: ['展示广告 · 离线验证', 'Display ads · Offline evaluation'],
    tags: ['LLM', 'Recommendation', 'Ranking'],
    steps: [['行为序列', '需求推理', '策略生成', '离线评估'], ['Activity', 'Inference', 'Policy', 'Evaluation']],
    method: ['我把历史行为整理成文字，让模型判断需求处于哪个阶段。证据充分时，模型才提出调整排序的建议。没有足够信息时，系统保留原始排序。', 'I represented behavior as text and asked a language model to infer the stage of a user’s need. The model proposed ranking changes only when the evidence was strong enough. Otherwise, the original order was preserved.'],
    result: ['我把信号识别和排序效果分开评估，并用消融实验区分语言模型的贡献与简单统计特征的贡献。结果促使我重新审视只用固定时段判断需求的做法。', 'I evaluated signal quality separately from ranking quality. Ablations helped distinguish language model effects from simpler statistical signals and challenged the assumption that intent recurs at fixed hours.']
  },
  {
    date: '2026.03 – 2026.06', category: 'NVIDIA · Kaggle', icon: 'reason',
    title: ['Nemotron 多步推理挑战', 'Nemotron reasoning challenge'],
    summary: ['面对只有几个示例的陌生规则，怎样让小模型学会推理？我从训练数据质量和错误类型入手。', 'Can a small model learn an unfamiliar rule from a few examples? I focused on training examples and the errors they produced.'],
    metric: ['48.58% → 约 82% · 本地准确率', '48.58% → ~82% · Local accuracy'],
    tags: ['Teacher CoT', 'LoRA', 'SFT'],
    steps: [['多模型解题', '筛选轨迹', '轻量微调', '难例回流'], ['Teachers', 'Filtering', 'LoRA', 'Hard cases']],
    method: ['让多个教师模型独立解题，按标准答案筛出正确的推理轨迹，再压缩冗余步骤。使用 Rank 32 的 LoRA 训练，只对回答部分计算损失，并提高最终答案和格式标记的权重。', 'I generated independent solutions from several teacher models, checked answers against ground truth and compressed the correct traces. I used rank-32 LoRA with response-only loss and extra weight on answers and formatting tokens.'],
    result: ['按题型拆解错误后，我补充了数值方程变换和纯符号变换的难例。阶段性本地验证准确率由 48.58% 提升至约 82%。该数字来自本地验证集。', 'Error analysis led me to add harder numerical and symbolic transformation examples. Accuracy rose from 48.58% to about 82% on an intermediate local validation set.']
  },
  {
    date: '2025.10 – 2026.02', category: 'CSIRO · Kaggle', icon: 'leaf',
    title: ['Image2Biomass 植被生物量预测', 'Image2Biomass estimation'],
    summary: ['只用 357 张标注图像，预测不同地区和季节的牧草生物量，帮助牧场判断放牧时机。', 'I used 357 labeled pasture images to estimate biomass across regions and seasons, helping inform grazing decisions.'],
    metric: ['金牌 · 全球第 7 / 3,805', 'Gold · 7th of 3,805'],
    tags: ['DINOv3', 'Vision Transformer', 'Ensemble'],
    steps: [['高分辨率图像', '全局与局部', '五折验证', '模型融合'], ['Images', 'Two scales', 'Five folds', 'Ensemble']],
    method: ['我用 DINOv3-Large 同时提取整幅牧场图像和局部草丛的特征，联合预测五项生物量。训练时冻结部分参数，用五折交叉验证比较模型在不同数据切分下的表现。', 'I used DINOv3-Large to represent both full pasture scenes and small patches, predicting five biomass measures together. Partial freezing and five-fold validation helped control overfitting.'],
    result: ['结合翻转增强、权重平均和多阶段预测融合，最终在 3,805 支队伍中获得第 7 名，进入前 0.2%，获得金牌。', 'I combined flip augmentation, weight averaging and predictions from several training stages. The final submission earned a gold medal, ranking 7th out of 3,805 teams (top 0.2%).'],
    url: 'https://www.kaggle.com/competitions/csiro-biomass', link: ['比赛页面', 'Competition']
  },
  {
    date: '2023.12 – 2026.03', category: 'Industrial AI', icon: 'wave',
    title: ['高炉铁水质量闭环控制', 'Closed-loop blast furnace control'],
    summary: ['面对工况变化和长时间滞后，让预测模型随新数据更新，并把控制建议限制在历史稳定运行范围内。', 'I adapted predictions to changing operating conditions and constrained control actions to ranges observed during stable operation.'],
    metric: ['38.92% ↓ · 温度跟踪误差', '38.92% ↓ · Temperature RMSE'],
    tags: ['SC-MLP', 'MPC', 'SQP'],
    steps: [['时序对齐', '自适应预测', '动态约束', '滚动优化'], ['Alignment', 'Forecast', 'Constraints', 'Control']],
    method: ['我对齐分钟级传感器信号和低频化验结果，用带跳跃连接的网络预测温度与硅含量。新化验值到达后，模型进行小批量微调。控制器根据相似工况的历史分位数确定操作边界。', 'I aligned minute-level sensor data with lab measurements and trained a network with skip connections to predict temperature and silicon content. New lab results triggered small updates. Historical quantiles from similar conditions defined control bounds.'],
    result: ['基于 2,650 m³ 高炉真实数据的闭环仿真中，温度与硅含量的跟踪均方根误差分别降低 38.92% 和 22.68%，控制指令均在动态约束范围内。', 'In closed-loop simulations using data from a 2,650 m³ blast furnace, tracking RMSE fell by 38.92% for temperature and 22.68% for silicon. All simulated commands stayed within the dynamic constraints.']
  },
  {
    date: '2022.03 – 2023.03', category: 'Optical Fiber Technology',
    title: ['光纤 EFPI 传感器联合解调', 'Joint demodulation for fiber-optic EFPI sensors'],
    summary: ['干涉信号中的噪声会影响精密测量，单一信号特征能够提供的信息有限。', 'Noise and the limited information in individual signal features can undermine precise cavity-length measurements.'],
    method: ['我联合使用干涉信号中的多种互补特征，改善光纤传感器腔长解调的分辨率与稳定性。', 'I combined complementary features of interference signals to improve the resolution and stability of cavity-length demodulation.'],
    result: ['论文以第一作者身份发表于 Optical Fiber Technology。', 'I published the work as first author in Optical Fiber Technology.'],
    url: 'https://doi.org/10.1016/j.yofte.2023.103237', link: ['查看论文', 'Read paper']
  },
  {
    date: '2020.12 – 2021.12', category: 'Robocon',
    title: ['全国大学生机器人大赛 · 投壶行觞', 'Robocon · Collaborative robotics'],
    summary: ['多台机器人必须在有限时间内协作完成移动、瞄准和投箭，并根据场上局势调整策略。', 'Multiple robots had to coordinate movement, aiming and throwing under time pressure.'],
    method: ['我负责部分机器人程序开发，参与路径规划、视觉辅助瞄准、底盘控制和投射策略的设计与联调。', 'I worked on robot software and integrated path planning, vision-assisted aiming, chassis control and throwing strategies.'],
    result: ['团队获得国赛一等奖、辽宁省赛冠军。', 'Our team won a national first prize and the Liaoning provincial championship.'],
    url: 'https://robocon.org.cn', link: ['赛事官网', 'Event site']
  }
];

export const interests = [
  ['book', ['阅读与思考', 'Reading'], ['从东野圭吾的推理读到阿西莫夫的科幻。', 'From Keigo Higashino’s mysteries to Asimov’s science fiction.']],
  ['cup', ['竞赛与挑战', 'Competition'], ['从 Robocon 赛场到 Kaggle 榜单，依然喜欢揭晓结果的那一刻。', 'I still love the moment the results come in, from Robocon to Kaggle.']],
  ['star', ['二次元', 'Anime'], ['每年都要看柯南剧场版，始终相信新一和小兰会重逢。', 'Every year I watch the new Conan film and root for Shinichi and Ran.']],
  ['music', ['音乐', 'Music'], ['写代码时，耳机里常放流行音乐和日系 City Pop。', 'Pop and Japanese city pop are my coding soundtrack.']],
  ['ball', ['运动', 'Sport'], ['球场上的一记扣杀，和解出一道难题一样痛快。', 'A good smash feels as satisfying as solving a tough problem.']],
  ['coffee', ['慢生活', 'Slow afternoons'], ['午后的一杯咖啡，黄昏时漫无目的地散步。', 'Afternoon coffee and walks at sunset without a destination.']]
];
