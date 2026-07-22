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

function buildResults() {
  const scores = getScores();
  const ranked = Object.entries(scores).sort((a,b) => b[1] - a[1]);
  const top = ranked.slice(0,2); const max = top[0][1] || 1;
  const first = dimensions[top[0][0]]; const second = dimensions[top[1][0]];
  $('resultBadge').textContent = top[0][1] - top[1][1] >= 4 ? '较清晰' : '探索中';
  $('resultIntro').textContent = `目前最明显的组合是“${first.name} + ${second.name}”。这说明你可能更愿意在${first.short}，同时也在意${second.short}。它不是职业结论，接下来要用真实任务验证。`;
  $('profileCards').innerHTML = top.map(([key,score],i) => { const d=dimensions[key]; return `<article class="profile-card"><h4>${i+1}. ${d.name}</h4><p>${d.desc}</p><div class="score-line"><div class="score-track"><span style="width:${Math.round(score / 15 * 100)}%"></span></div><span class="score-num">${score}/15</span></div></article>`; }).join('');
  const boundary = state.context.boundary;
  const boundaryText = { stability:'先保护现金流，再用桥接路线换方向。', location:'优先寻找本地、远程或内部转岗的可逆样本。', growth:'把学习和作品变成真实任务，不要停留在课程清单。', autonomy:'重点验证你能否自己定义问题、交付结果并承受不确定性。', meaning:'把你愿意服务的人和不能接受的交换写成明确红线。' }[boundary] || '先把不可承受的代价写清楚，再谈理想方向。';
  $('realityText').textContent = boundaryText;
  const routes = [
    {tag:'邻近路线',title:first.roles.split('、')[0] + ' / 相邻岗位',body:`复用你已有的经验，把更多时间放到“${first.short}”上。转换成本最低，适合先在主业或内部项目中验证。`},
    {tag:'桥接路线',title:first.roles.split('、')[1] + ' / 复合方向',body:`把“${first.short}”和“${second.short}”组合起来，用作品、项目或兼职逐步补齐新证据。`},
    {tag:'探索性押注',title:second.roles.split('、')[0] + ' / 独立实验',body:`潜在回报更高，但还需要验证真实需求、交付能力和持续性，暂时不要用辞职替代验证。`}
  ];
  $('routeCards').innerHTML = routes.map(r => `<article class="route-card"><span class="tag">${r.tag}</span><h4>${r.title}</h4><p>${r.body}</p></article>`).join('');
  $('experimentTitle').textContent = first.name + '的第一步';
  const experiment = first.experiment;
  $('experimentBody').innerHTML = `<div class="experiment-item"><strong>要检验的假设</strong>我喜欢的不是想象中的职业名称，而是这类真实任务。</div><div class="experiment-item"><strong>真实任务</strong>${experiment}</div><div class="experiment-item"><strong>时间与成本上限</strong>${state.context.timebox === 'short' ? '两周内，不超过 10 小时，现金成本控制在 500 元以内。' : '先用两周做一个最小版本，再决定是否投入更长周期。'}</div><div class="experiment-item"><strong>复盘信号</strong>你是否享受核心任务？陌生人是否愿意使用、反馈、转介绍或付费？哪一部分最消耗你？</div>`;
  state.resultText = `职业方向探索结果\n\n当前组合：${first.name} + ${second.name}\n\n${$('resultIntro').textContent}\n\n现实提醒：${boundaryText}\n\n14天实验：${experiment}\n\n声明：这不是经过常模和信效度检验的标准化心理量表，而是一份职业探索假设。`;
}

function showResults() { state.screen='results'; assessment.classList.add('hidden'); results.classList.remove('hidden'); buildResults(); results.scrollIntoView({behavior:'smooth',block:'start'}); }

$('startButton').addEventListener('click', showAssessment);
$('contextForm').addEventListener('submit', (event) => { event.preventDefault(); state.context={stage:$('stage').value,decision:$('decision').value.trim(),boundary:$('boundary').value,timebox:$('timebox').value}; startQuestions(); });
$('nextButton').addEventListener('click', () => { if (!state.answers[state.index]) return; if (state.index === questions.length - 1) showResults(); else { state.index += 1; renderQuestion(); } });
$('backButton').addEventListener('click', () => { if (state.index) { state.index -= 1; renderQuestion(); } });
$('resetButton').addEventListener('click', () => location.reload());
$('againButton').addEventListener('click', () => location.reload());
$('copyButton').addEventListener('click', async () => { try { await navigator.clipboard.writeText(state.resultText); $('copyButton').textContent='已复制 ✓'; setTimeout(() => $('copyButton').textContent='复制这份结果', 1800); } catch { window.prompt('复制下面的结果：', state.resultText); } });
