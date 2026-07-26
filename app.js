const questions = [
  { key:'explore', text:'遇到一个复杂问题时，我会忍不住想把它的原理和来龙去脉弄清楚。' },
  { key:'build', text:'把混乱的信息整理成结构、流程或方案，会让我有成就感。' },
  { key:'create', text:'我会自然地在意表达的角度、审美、叙事和让人记住的方式。' },
  { key:'connect', text:'我喜欢理解别人卡在哪里，并用对方听得懂的方式帮他往前走。' },
  { key:'lead', text:'在没有明确答案时，我愿意做判断、承担结果并推动事情发生。' },
  { key:'autonomy', text:'比起一份“听起来不错”的职位，我更在意能否按自己的方式安排工作。' },
  { key:'explore', text:'没有考试、奖金或点赞时，我仍会主动研究某个主题很久。' },
  { key:'build', text:'别人经常找我梳理复杂问题、补漏洞或把事情落地。' },
  { key:'create', text:'同一件事如果有更有趣、更有感染力的表达方式，我会想把它做出来。' },
  { key:'connect', text:'看到别人因为我的解释、反馈或陪伴而真正行动，我会觉得这件事值得。' },
  { key:'lead', text:'我不排斥谈资源、谈合作、争取支持或让别人相信一个方案。' },
  { key:'autonomy', text:'固定的流程和“只能这样做”会明显降低我的投入感。' },
  { key:'explore', text:'我更享受发现一个好问题，而不是快速给出一个看似正确的答案。' },
  { key:'build', text:'我喜欢把一次性的灵感变成可以复用、迭代或规模化的东西。' },
  { key:'create', text:'我愿意为了把一个作品或观点打磨到更准确，反复修改很多次。' },
  { key:'connect', text:'我对人的动机、成长和关系中的细节有持续的好奇。' },
  { key:'lead', text:'在机会不明朗时，我也能把大目标拆成下一步并拉着别人一起做。' },
  { key:'autonomy', text:'如果一个方向没有自主空间，即使收入和名头不错，我也很难长期坚持。' }
];

const dimensions = {
  explore: { name:'深度探索者', short:'解释世界、发现问题、研究原理', desc:'你可能在需要理解复杂系统、提出好问题和持续学习的环境里更有能量。', roles:'研究、用户洞察、策略、数据分析、专业咨询', experiment:'挑一个你正在纠结的行业或问题，用 7 天做一份带来源的深度拆解，并找一位真正相关的人指出其中一个盲点。' },
  build: { name:'结构建造者', short:'整理混乱、搭建流程、让事情落地', desc:'你可能擅长把信息、资源和行动组织起来，让别人从“想做”走到“做成”。', roles:'产品、项目、运营策略、流程优化、解决方案', experiment:'找一个真实的小问题，交付一份可复用的流程或原型，让 3 个真实使用者试用并记录他们卡住的地方。' },
  create: { name:'表达创造者', short:'用创意、审美和叙事影响理解', desc:'你可能需要一定的表达空间，把观察、观点或复杂内容变成别人愿意看懂和记住的东西。', roles:'内容、品牌、设计、编辑、课程与产品叙事', experiment:'围绕一个具体人群做 3 个不同版本的内容或表达，观察哪一个带来真实回复、转发、预约或付费，而不是只看点赞。' },
  connect: { name:'理解助人者', short:'理解他人、解释清楚、陪伴行动', desc:'你可能在与人建立信任、澄清问题和帮助对方改变时获得持续反馈。', roles:'教育、教练、客户成功、用户研究、组织发展', experiment:'为 3 位非亲友做一次结构化访谈或辅导，交付一页行动建议，并让对方在一周后反馈是否真的用上。' },
  lead: { name:'推动影响者', short:'做判断、调资源、推动结果', desc:'你可能需要结果感和影响范围，而不仅是完成分配给你的任务。', roles:'业务、销售、管理、创业、咨询与商务拓展', experiment:'选择一个小目标，在两周内争取 3 个真实利益相关者的支持，记录你如何谈判、取舍和承担结果。' },
  autonomy: { name:'自主开拓者', short:'按自己的方式选择、试错和安排节奏', desc:'你可能更适合拥有清晰成果、较大自主权和多种工作载体的组合，而不是被细节管死。', roles:'自由职业、专业服务、创业、远程项目、独立贡献者', experiment:'在不影响主业的前提下，用 10 小时完成一个可交付的小项目，验证你能否自己找问题、定范围、交付和复盘。' }
};

const roleCatalog = [
  { title:'用户研究员', tags:['connect','explore','create'], task:'访谈和观察用户，把模糊感受转成产品或服务可以行动的洞察。', proof:'完成 3 次访谈，交付一页洞察与改进建议。' },
  { title:'UX / 体验研究', tags:['explore','connect','build'], task:'研究用户如何使用产品，定位体验问题并推动团队改进。', proof:'选一个常用产品，完成可用性测试和问题优先级清单。' },
  { title:'教育 / 知识内容策划', tags:['create','connect','explore'], task:'把复杂知识讲清楚，并设计让学习者能够真正行动的内容。', proof:'为一个明确人群做一份 10 分钟微课或图文教程，并收集 3 份反馈。' },
  { title:'学习产品经理', tags:['build','connect','create'], task:'把学习目标、内容、练习和反馈组织成完整的学习体验。', proof:'围绕一个小主题做课程大纲、样课和学习任务。' },
  { title:'内容策略 / 品牌内容', tags:['create','connect','lead'], task:'理解目标人群，用内容和叙事帮助品牌建立认知与信任。', proof:'为一个真实品牌做一页内容策略和 3 条样稿。' },
  { title:'社区 / 用户运营', tags:['connect','create','build'], task:'通过内容、活动和沟通建立关系，促进用户参与和留存。', proof:'设计一次 7 天社群活动并邀请 5 位真实参与者。' },
  { title:'服务设计师', tags:['connect','create','build'], task:'理解人在完整服务流程里的感受，重新设计触点和协作方式。', proof:'画出一个真实服务旅程，并改进其中最痛的一个触点。' },
  { title:'产品经理', tags:['build','explore','lead'], task:'定义问题、排序需求、协调资源，把不确定想法变成可验证产品。', proof:'完成一份问题定义、原型和 3 位用户的测试记录。' },
  { title:'内容产品经理', tags:['build','create','explore'], task:'把内容、工具和用户路径组合成可以持续迭代的产品。', proof:'做一个最小内容产品原型，并让 3 位目标用户试用。' },
  { title:'数据分析师', tags:['explore','build'], task:'从数据中发现规律，解释业务问题并支持具体决策。', proof:'用公开数据完成一份有结论、证据和行动建议的分析。' },
  { title:'商业分析 / 策略运营', tags:['explore','build','lead'], task:'拆解业务问题、建立指标和方案，推动关键决策落地。', proof:'选择一个公司或业务，完成问题树、关键指标和行动方案。' },
  { title:'研究运营', tags:['explore','build','connect'], task:'搭建研究流程、知识库和协作机制，让洞察可以被团队复用。', proof:'为一组访谈资料设计标签体系、洞察库和使用流程。' },
  { title:'深度编辑 / 专题策划', tags:['create','explore','build'], task:'研究一个主题，组织事实、观点与叙事，交付有判断的作品。', proof:'完成一篇带可靠来源的 1500 字专题稿并找编辑反馈。' },
  { title:'品牌策略', tags:['create','explore','lead'], task:'研究市场和人群，定义品牌定位、价值主张和表达系统。', proof:'为一个真实项目做定位、受众洞察和一页信息架构。' },
  { title:'产品营销', tags:['create','explore','lead'], task:'理解产品与用户，把价值讲清楚并设计上市或增长策略。', proof:'选择一个产品，完成目标用户、核心卖点和发布方案。' },
  { title:'信息设计 / 内容设计', tags:['create','build','explore'], task:'把复杂信息重组为清晰、易用、易理解的内容或界面。', proof:'重做一个复杂说明页面，并让 3 位用户完成理解测试。' },
  { title:'创意策划 / 文案', tags:['create','lead','autonomy'], task:'围绕传播目标提出创意概念，并把它转成可交付的表达。', proof:'围绕同一目标做 3 套创意方向和完整样稿。' },
  { title:'设计运营', tags:['create','build','connect'], task:'让设计资源、流程和协作更高效，连接创意与组织交付。', proof:'为一个小团队设计需求、评审和资产管理流程。' },
  { title:'项目经理', tags:['build','lead','connect'], task:'拆目标、排资源、处理风险，带着多方按时完成交付。', proof:'组织一个两周小项目，保留计划、风险和复盘记录。' },
  { title:'业务运营', tags:['build','lead','explore'], task:'围绕结果优化流程、指标和协作，让业务稳定运行并改进。', proof:'选一个真实流程，画出现状、瓶颈和改进后的指标。' },
  { title:'解决方案顾问', tags:['connect','build','lead'], task:'理解客户问题，组合产品和服务，解释方案并推动采用。', proof:'为一个真实客户场景做需求诊断和 10 分钟方案演示。' },
  { title:'客户成功', tags:['connect','build','lead'], task:'帮助客户真正用好产品、获得结果，并把反馈带回团队。', proof:'为一个产品设计客户上手、风险预警和复盘方案。' },
  { title:'组织发展 / 学习发展', tags:['connect','explore','build'], task:'诊断组织和人才问题，设计学习、协作或变革项目。', proof:'围绕一个团队问题完成访谈提纲、诊断和干预草案。' },
  { title:'HRBP / 人才伙伴', tags:['connect','lead','build'], task:'理解业务与人的问题，在人才、组织和管理之间推动解决。', proof:'选择一个团队场景，完成业务问题与人才方案的对应分析。' },
  { title:'培训师 / 工作坊引导师', tags:['connect','create','lead'], task:'把知识转化为现场体验，引导参与者理解、练习和行动。', proof:'设计并试讲一次 30 分钟工作坊，收集行为反馈。' },
  { title:'商务拓展 / 合作伙伴', tags:['lead','connect','autonomy'], task:'寻找合作机会、理解双方利益并推动资源交换和结果达成。', proof:'为一个真实项目列出 20 个合作对象并完成 3 次有效沟通。' },
  { title:'销售 / 大客户顾问', tags:['lead','connect'], task:'理解客户决策和真实问题，建立信任并推动复杂交易。', proof:'选一个产品，完成客户画像、异议清单和一次模拟提案。' },
  { title:'新业务 / 创业项目', tags:['lead','autonomy','build'], task:'在高度不确定中寻找需求、调动资源并对结果负责。', proof:'用两周验证一个问题：完成 10 次访谈和一个可售卖最小方案。' },
  { title:'独立顾问', tags:['autonomy','explore','connect'], task:'基于专业知识诊断客户问题，并独立定义范围、交付和复盘。', proof:'把一个熟悉问题做成一页标准服务，并找 2 位潜在客户评估。' },
  { title:'自由内容 / 品牌顾问', tags:['autonomy','create','lead'], task:'独立为客户提供内容、定位或传播成果，并经营自己的获客路径。', proof:'完成服务菜单、一个样板案例和 3 次潜在客户沟通。' },
  { title:'产品化服务经营者', tags:['autonomy','build','lead'], task:'把个人能力变成边界清楚、可以重复销售和交付的服务。', proof:'定义一个固定范围、价格假设和交付模板，并完成一次试单。' },
  { title:'独立研究 / 行业内容', tags:['autonomy','explore','create'], task:'自主选择议题，用研究和表达建立专业影响力或商业机会。', proof:'发布一份带来源的行业简报，并邀请 3 位从业者点评。' },
  { title:'自由项目经理', tags:['autonomy','build','connect'], task:'以项目制方式帮助团队明确目标、组织协作和完成交付。', proof:'为一个小项目制作计划、会议机制和风险看板。' },
  { title:'教练 / 咨询服务', tags:['autonomy','connect','explore'], task:'通过结构化对话帮助来访者澄清问题并采取行动，部分领域需要专业资质。', proof:'先学习伦理边界，再做 3 次非治疗性的目标澄清练习并回访。' },
  { title:'流程自动化顾问', tags:['autonomy','build','explore'], task:'发现重复低效流程，用工具和自动化方案减少人工成本。', proof:'自动化一个真实工作流，记录前后耗时与使用反馈。' },
  { title:'策略咨询 / 行业研究', tags:['explore','lead','connect'], task:'研究行业和组织问题，形成判断并影响客户或管理层决策。', proof:'完成一份 8 页以内的行业问题简报，并找从业者挑战结论。' }
];

const state = { screen:'context', index:0, answers:[], context:{} };
const $ = (id) => document.getElementById(id);
const assessment = $('assessment');
const results = $('results');

function showAssessment() {
  assessment.classList.remove('hidden');
  $('top').classList.add('hidden');
  $('how').classList.add('hidden');
  assessment.scrollIntoView({ behavior:'smooth', block:'start' });
}

function setProgress(step, width) { $('stepNumber').textContent = step; $('progressBar').style.width = `${width}%`; }

function startQuestions() {
  state.screen = 'questions'; state.index = 0; state.answers = [];
  $('contextForm').classList.add('hidden'); $('questionScreen').classList.remove('hidden');
  $('screenTitle').textContent = '从具体感受出发'; setProgress(2, 42); renderQuestion();
}

function renderQuestion() {
  const q = questions[state.index];
  $('questionCount').textContent = `${state.index + 1} / ${questions.length}`;
  $('questionText').textContent = q.text;
  const options = [
    ['1','完全不像我'],['2','不太像我'],['3','不确定'],['4','比较像我'],['5','非常像我']
  ];
  $('ratingOptions').innerHTML = options.map(([score,label]) => `<button type="button" class="rating-option ${state.answers[state.index] === Number(score) ? 'selected' : ''}" data-score="${score}" role="radio" aria-checked="${state.answers[state.index] === Number(score)}"><strong>${score}</strong><small>${label}</small></button>`).join('');
  $('nextButton').disabled = !state.answers[state.index]; $('backButton').style.visibility = state.index ? 'visible' : 'hidden';
  document.querySelectorAll('.rating-option').forEach((button) => button.addEventListener('click', () => {
    state.answers[state.index] = Number(button.dataset.score); renderQuestion();
  }));
}

function getScores() {
  return Object.fromEntries(Object.keys(dimensions).map((key) => [key, questions.reduce((sum,q,i) => sum + (q.key === key ? (state.answers[i] || 0) : 0), 0)]));
}

function getRoleMatches(firstKey, secondKey) {
  return roleCatalog
    .map((role, index) => {
      const firstMatch = role.tags.includes(firstKey);
      const secondMatch = role.tags.includes(secondKey);
      return {
        ...role,
        dualMatch:firstMatch && secondMatch,
        matchScore:(firstMatch ? 6 : 0) + (secondMatch ? 5 : 0) + (role.tags[0] === firstKey ? 1 : 0),
        catalogIndex:index
      };
    })
    .filter((role) => role.matchScore > 0)
    .sort((a,b) => Number(b.dualMatch) - Number(a.dualMatch) || b.matchScore - a.matchScore || a.catalogIndex - b.catalogIndex)
    .slice(0,6);
}

function getStageAdvice(stage, roleTitle) {
  return {
    student:`先用实习、课程项目、社团或志愿项目体验“${roleTitle}”的核心任务。搜索岗位时同时看“实习 / 校招 / 项目助理”，先拿任务样本，不急着用专业给自己设限。`,
    early:`先争取公司内部项目、相邻岗位或周末作品，复用你已有的行业知识。用一份真实交付证明你能做“${roleTitle}”，再考虑正式转岗。`,
    mid:`不要把多年行业资产清零。优先寻找“原行业经验 + ${roleTitle}”的复合岗位，用垂直知识、客户理解和复杂协作能力降低转型成本。`,
    transition:`把转行拆成三件事：岗位样本、作品证据、从业者反馈。先用项目制或兼职完成一次“${roleTitle}”的核心交付，再决定是否全职投入。`
  }[stage] || `先完成一次“${roleTitle}”的真实任务，再决定是否投入更多时间和金钱。`;
}

function buildTodoItems(primaryRole) {
  return [
    { day:'今天', title:`只选 1 个优先岗位：${primaryRole.title}`, detail:'先验证一个，不要同时研究六个方向；其他岗位放进“以后再看”。' },
    { day:'DAY 1–2', title:'收集 10 条真实职位描述', detail:`搜索“${primaryRole.title}”，圈出反复出现的任务动词、作品要求和硬门槛。` },
    { day:'DAY 3', title:'做一张岗位任务表', detail:'分成三栏：我想做 / 我不想做 / 我还不知道；至少写满每栏 3 条。' },
    { day:'DAY 4–7', title:'完成一个最小作品', detail:primaryRole.proof },
    { day:'DAY 8', title:'找 3 位真实使用者看作品', detail:'不要只问“好不好”，要问：哪里有用、哪里看不懂、是否愿意采用。' },
    { day:'DAY 9–11', title:'根据反馈改第二版', detail:'只解决最影响结果的 1–2 个问题，并记录你是否愿意继续打磨。' },
    { day:'DAY 12–13', title:'访谈 2 位在岗从业者', detail:'重点问真实周常、最难受的部分、入行证据和新人常见误判。' },
    { day:'DAY 14', title:'做继续 / 转向 / 停止决定', detail:'分别给投入感、能力增长、外部需求、转换成本打 1–5 分；写下下一轮最小行动。' }
  ];
}

function readTodoState(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function updateTodoProgress(storageKey) {
  const checks = [...document.querySelectorAll('.todo-check')];
  const completed = checks.filter((check) => check.checked).map((check) => Number(check.dataset.index));
  $('todoProgressText').textContent = `${completed.length} / ${checks.length}`;
  $('todoProgressBar').style.width = `${checks.length ? Math.round(completed.length / checks.length * 100) : 0}%`;
  checks.forEach((check) => check.closest('.todo-item').classList.toggle('done', check.checked));
  try { localStorage.setItem(storageKey, JSON.stringify(completed)); } catch {}
}

function renderTodoList(items, storageKey) {
  const completed = readTodoState(storageKey);
  $('todoList').innerHTML = items.map((item,index) => `
    <label class="todo-item ${completed.includes(index) ? 'done' : ''}">
      <input class="todo-check" type="checkbox" data-index="${index}" ${completed.includes(index) ? 'checked' : ''} />
      <span class="todo-day">${item.day}</span>
      <span class="todo-copy"><strong>${item.title}</strong><span>${item.detail}</span></span>
    </label>
  `).join('');
  document.querySelectorAll('.todo-check').forEach((check) => check.addEventListener('change', () => updateTodoProgress(storageKey)));
  updateTodoProgress(storageKey);
}

function buildResults() {
  const scores = getScores();
  const ranked = Object.entries(scores).sort((a,b) => b[1] - a[1]);
  const top = ranked.slice(0,2);
  const firstKey = top[0][0]; const secondKey = top[1][0];
  const first = dimensions[firstKey]; const second = dimensions[secondKey];
  const roles = getRoleMatches(firstKey, secondKey);
  const primaryRole = roles[0];
  $('resultBadge').textContent = top[0][1] - top[1][1] >= 4 ? '较清晰' : '探索中';
  $('resultIntro').textContent = `目前最明显的组合是“${first.name} + ${second.name}”。这说明你可能更愿意在${first.short}，同时也在意${second.short}。下面不是一份空泛画像：你会得到可验证的岗位清单、一个真实任务和 14 天行动表。`;
  $('profileCards').innerHTML = top.map(([key,score],i) => { const d=dimensions[key]; return `<article class="profile-card"><h4>${i+1}. ${d.name}</h4><p>${d.desc}</p><div class="score-line"><div class="score-track"><span style="width:${Math.round(score / 15 * 100)}%"></span></div><span class="score-num">${score}/15</span></div></article>`; }).join('');
  const boundary = state.context.boundary;
  const boundaryText = { stability:'未来 14 天先不辞职、不报昂贵课程。保护现金流，用作品和访谈验证方向。', location:'优先筛选本地、远程或内部转岗样本，把地点限制写进职位搜索条件。', growth:'停止只囤课程。每学一个概念，就把它变成一份作品或一次真实交付。', autonomy:'重点验证你能否自己定义问题、管理进度、交付结果并承受反馈。', meaning:'先写清你愿意服务谁、解决什么问题，以及绝不接受的交换条件。' }[boundary] || '先把不可承受的代价写清楚，再谈理想方向。';
  $('realityText').textContent = boundaryText;
  $('jobCards').innerHTML = roles.map((role) => `
    <article class="job-card">
      <div class="job-card-top">
        <h4>${role.title}</h4>
        <span class="match-pill">${role.dualMatch ? '双维度匹配' : '主维度延伸'}</span>
      </div>
      <p class="job-task">${role.task}</p>
      <p class="job-proof"><strong>先这样验证：</strong>${role.proof}</p>
    </article>
  `).join('');
  $('stageAdvice').textContent = getStageAdvice(state.context.stage, primaryRole.title);
  const routes = [
    {tag:'邻近路线',title:roles[0].title,body:`先在当前行业或组织中寻找相似任务。${roles[0].proof}`},
    {tag:'桥接路线',title:roles[2].title,body:`保留现金流，用作品、内部项目或兼职补证据。${roles[2].proof}`},
    {tag:'探索性押注',title:roles[5].title,body:`潜在变化更大，先验证真实需求和交付能力。${roles[5].proof}`}
  ];
  $('routeCards').innerHTML = routes.map(r => `<article class="route-card"><span class="tag">${r.tag}</span><h4>${r.title}</h4><p>${r.body}</p></article>`).join('');
  $('experimentTitle').textContent = `先验证：${primaryRole.title}`;
  $('experimentBody').innerHTML = `<div class="experiment-item"><strong>要检验的假设</strong>我不只是喜欢“${primaryRole.title}”这个名字，也愿意持续做它最核心的真实任务。</div><div class="experiment-item"><strong>最小交付物</strong>${primaryRole.proof}</div><div class="experiment-item"><strong>反馈对象</strong>至少 3 位真实使用者或 2 位在岗从业者；不要只找会鼓励你的亲友。</div><div class="experiment-item"><strong>成功 / 警戒信号</strong>成功：愿意继续打磨，且他人认为有用。警戒：只喜欢想象和包装，持续逃避核心任务。</div>`;
  const todoItems = buildTodoItems(primaryRole);
  const storageKey = `career-fit-todos-${[firstKey,secondKey].sort().join('-')}`;
  renderTodoList(todoItems, storageKey);
  state.todoText = todoItems.map((item) => `□ ${item.day}｜${item.title}\n  ${item.detail}`).join('\n');
  const roleText = roles.map((role,index) => `${index+1}. ${role.title}\n   核心任务：${role.task}\n   验证方式：${role.proof}`).join('\n');
  state.resultText = `职业方向探索结果\n\n当前组合：${first.name} + ${second.name}\n\n${$('resultIntro').textContent}\n\n优先验证的岗位：\n${roleText}\n\n当前阶段建议：${$('stageAdvice').textContent}\n\n现实提醒：${boundaryText}\n\n优先实验：${primaryRole.title}\n${primaryRole.proof}\n\n14 天行动清单：\n${state.todoText}\n\n声明：这不是经过常模和信效度检验的标准化心理量表，而是一份需要用真实任务验证的职业探索假设。`;
}

function showResults() { state.screen='results'; assessment.classList.add('hidden'); results.classList.remove('hidden'); buildResults(); results.scrollIntoView({behavior:'smooth',block:'start'}); }

$('startButton').addEventListener('click', showAssessment);
$('contextForm').addEventListener('submit', (event) => { event.preventDefault(); state.context={stage:$('stage').value,decision:$('decision').value.trim(),boundary:$('boundary').value,timebox:$('timebox').value}; startQuestions(); });
$('nextButton').addEventListener('click', () => { if (!state.answers[state.index]) return; if (state.index === questions.length - 1) showResults(); else { state.index += 1; renderQuestion(); } });
$('backButton').addEventListener('click', () => { if (state.index) { state.index -= 1; renderQuestion(); } });
$('resetButton').addEventListener('click', () => location.reload());
$('againButton').addEventListener('click', () => location.reload());
$('copyButton').addEventListener('click', async () => { try { await navigator.clipboard.writeText(state.resultText); $('copyButton').textContent='已复制 ✓'; setTimeout(() => $('copyButton').textContent='复制完整结果 + To-do', 1800); } catch { window.prompt('复制下面的结果：', state.resultText); } });
$('copyTodoButton').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(state.todoText);
    $('copyTodoButton').textContent='行动清单已复制 ✓';
    setTimeout(() => $('copyTodoButton').textContent='复制行动清单', 1800);
  } catch {
    window.prompt('复制下面的行动清单：', state.todoText);
  }
});
