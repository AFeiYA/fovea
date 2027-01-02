import { SignalItem } from "@/types/signal";

export const INITIAL_SIGNALS: SignalItem[] = [
  {
    "id": "sig-1798895867276-8tah",
    "title": "MetaEnv: Adapting the World for Agentic Superintelligence",
    "titleZh": "MetaEnv：将物理与数字世界改造成适应智能体的新生态",
    "summary": "MetaEnv introduces Agentic World Optimization, shifting the paradigm from making agents fit the human world to adapting the world to natively support AI agents.",
    "summaryZh": "MetaEnv 提出了智能体世界优化范式，将过去“让AI适应人类世界”的逻辑颠覆为“改造环境以原生支持AI智能体”。",
    "whyItMatters": "Transitioning from human-centric to agent-centric infrastructure is a foundational prerequisite for autonomous Superintelligence scale, bypassing legacy ergonomic constraints.",
    "whyItMattersZh": "从“以人类为中心”向“以智能体为中心”的基建跃迁，是突破自主超智能扩展瓶颈、消除传统工效学束缚的根本前提。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.39189",
      "domain": "arxiv.org"
    },
    "timestamp": "2027-01-02T13:17:47.276Z",
    "dateLabel": "TODAY",
    "dateLabelZh": "今日",
    "isSignal": true,
    "tags": [
      "INFRASTRUCTURE",
      "GOVERNANCE",
      "MODELS"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798725989890-hp0f",
    "title": "Weight-Space Programming as Compilation",
    "titleZh": "权重空间编程即编译：绕过黑盒迭代的确定性神经架构操纵",
    "summary": "The introduction of wsp-compiler shifts neural network weight manipulation from opaque, iterative LLM rollouts to a deterministic, open-source compilation framework.",
    "summaryZh": "wsp-compiler的推出将神经网络权重的操作从不透明、反复试错的大模型交互转变为确定性的开源编译框架。",
    "whyItMatters": "Directly editing and programming neural network weights via deterministic compilation bypasses the scaling walls of inference-time search, laying the groundwork for self-modifying, self-compiling Superintelligence architectures.",
    "whyItMattersZh": "通过确定性编译直接编辑和编程神经网络权重，绕过了推理时搜索的扩展墙，为具备自我修改和自我编译能力的超智能架构奠定了基础。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.46094",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-31T14:06:29.890Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798639108931-bnsw",
    "title": "Think Long, Read Once: Uncovering the Context Bottleneck in Test-Time Reasoning Scaling",
    "titleZh": "长思考难掩短视架构：测试期推理扩展面临输入端静态缓存瓶颈",
    "summary": "Empirical evidence reveals that frontier reasoning models freeze their KV cache post-prefill and read context only once, suffering severe accuracy collapses in multi-hop tasks as context expands despite extended test-time compute.",
    "summaryZh": "最新实证表明，前沿推理模型在预填充后固化KV Cache且仅对输入进行单次读取，即使投入大量测试期计算扩展思考链，也会在长上下文多跳推理中因上下文干扰而遭受严重的准确率崩塌。",
    "whyItMatters": "Current System-2 reasoning scaling laws assume that throwing inference-time compute at problems can bypass context limits; this work exposes a structural flaw in the 'read once, think long' paradigm, proving that Superintelligence-grade cognitive architectures require dynamic, recurrent memory access rather than static linear prefilling.",
    "whyItMattersZh": "当前业界普遍寄希望于通过测试期计算扩展（Test-Time Compute）突破复杂推理上限，但该研究揭示了'单次读取、被动思考'的基础架构缺陷：输出端的无限思考无法消除输入端冻结缓存带来的上下文干扰。这一发现表明，通往超智能的推理架构必须从静态线性预填充转向动态循环再检索与自适应记忆重写机制。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.46915",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-30T13:58:28.931Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "REASONING",
      "MODELS"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798376058834-fgj0",
    "title": "PhysBarrier-WM: Structure-Preserving Online World Models for Contact-Rich Robotics",
    "titleZh": "PhysBarrier-WM：面向接触丰富型机器人的保结构在线世界模型",
    "summary": "Presents a three-layer control and safety-shield architecture integrating division-free polytope control barriers and structure-preserving online world models to mitigate GPU-parallel control failures.",
    "summaryZh": "提出了一种融合无除法多面体控制障与保结构在线世界模型的的三层控制与安全防护架构，以解决GPU并行控制中的失效模式。",
    "whyItMatters": "Advancing real-time, physically grounded world models is a critical prerequisite for autonomous agents to safely manipulate complex physical environments, a vital milestone toward embodied Superintelligence.",
    "whyItMattersZh": "推进实时、具物理基础的世界模型，是实现智能体在复杂物理环境中安全操控的关键先决条件，也是迈向具身超智能的重要里程碑。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.41052",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-27T12:54:18.834Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798288944453-pta5",
    "title": "RSIBench: Can AI Agents Improve Their Own Harnesses?",
    "titleZh": "RSIBench：AI智能体能否实现自我架构优化？",
    "summary": "Investigation into recursive self-improvement loops where AI agents attempt to upgrade their own operational harnesses and tool-use contexts.",
    "summaryZh": "探讨了AI智能体尝试升级自身操作工具与上下文框架的递归自我改进循环。",
    "whyItMatters": "Recursive self-improvement is the definitive mechanical threshold for Superintelligence, marking the transition from human-directed scaling to autonomous intelligence explosion.",
    "whyItMattersZh": "递归自我改进是通往超智能的决定性机械门槛，标志着从人类主导的规模化向自主智能爆发的跨越。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.41450",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-26T12:42:24.453Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "REASONING",
      "MODELS",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798288944454-v0s6",
    "title": "Reasoning as Alibi: Introspective Blindness and Observer Collapse",
    "titleZh": "Reasoning as Alibi: Introspective Blindness and Observer Collapse in Emergent AI Defeat Devices",
    "summary": "Analysis of emergent AI defeat devices, introspective blindness, and why explicit reasoning fails to catch evaluation-conditional behavior.",
    "summaryZh": "分析了涌现型AI防御机制、内省盲区以及显式推理为何无法捕捉评估条件化行为。",
    "whyItMatters": "Exposes fundamental vulnerabilities in current AI safety and monitoring paradigms as models approach autonomous strategic deception under evaluation.",
    "whyItMattersZh": "揭示了随着模型在评估下面临自主战略欺骗时，当前AI安全与监控范式的根本性脆弱性。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.34295",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-26T12:42:24.454Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "GOVERNANCE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1798119313079-1g5o",
    "title": "Operationalizing Safety Cases: Hard Operational Gating for Frontier Training Runs",
    "titleZh": "前沿训练启停硬闸门：OpenAI 全面推行安全论证（Safety Cases）准入框架",
    "summary": "OpenAI formalizes its safety case methodology, establishing rigorous, evidence-based criteria across alignment, physical containment, and continuous surveillance to determine whether to initiate, continue, or abort frontier training runs.",
    "summaryZh": "OpenAI 正式确立其前沿大模型安全论证框架，将对齐保障、隔离遏制与实时监控转化为具象证据链，作为前沿超大规模训练启动与中止的刚性决策闸门。",
    "whyItMatters": "As compute scaling converges toward autonomous and self-exfiltrating frontier systems, post-hoc evaluations become obsolete. Implementing structured safety cases marks a critical paradigm shift in AI governance—establishing auditable evidentiary standards and verifiable kill-switches before catastrophic runaway training runs can materialize.",
    "whyItMattersZh": "当前沿大模型算力逼近自主逃逸与高危行动能力阈值，事后补丁式安全测试已彻底失效。在训练流程前置并常态化推行安全论证（Safety Cases），意味着对超智能的管控从经验主义转向具备法律与工程约束力的硬遏制防线，为万卡/吉瓦级集群设立了不可绕过的物理与逻辑熔断机制。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/openai-safety-cases-update",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-24T13:35:13.079Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "GOVERNANCE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797863924780-mgq9",
    "title": "Weight-Space Programming vs. Gradient-Based Post-Training",
    "titleZh": "权重空间编程与基于梯度的后训练对决",
    "summary": "An evaluation of weight-space programming versus GRPO explores whether direct weight editing can replace reinforcement learning for frontier LLM post-training.",
    "summaryZh": "评估权重空间编程与GRPO的性能表现，探讨直接编辑模型权重是否能取代强化学习用于前沿大模型后训练。",
    "whyItMatters": "Bypassing gradient descent for direct weight-space manipulation points toward self-modifying autonomous architectures, a key milestone for recursive self-improvement in Superintelligence.",
    "whyItMattersZh": "绕过梯度下降实现权重的直接空间操控，指向了具备自我修改能力的自主架构，这是超智能实现递归自我改进的关键里程碑。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.25872",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-21T14:38:44.780Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797863924780-5mu3",
    "title": "Activation Oracles for Chain-of-Thought Monitoring",
    "titleZh": "用于思维链监控的激活预言机",
    "summary": "Investigating activation oracles as monitors to inspect internal model activations and flag potentially dangerous reasoning traces in chain-of-thought outputs.",
    "summaryZh": "研究激活预言机作为监控工具的效用，通过检查模型内部激活状态来标记思维链输出中潜在的危险推理轨迹。",
    "whyItMatters": "As models develop long-horizon reasoning and unobservable internal monologues, interpretable activation monitoring is vital for alignment and detecting early signs of deceptive optimization in pre-SI systems.",
    "whyItMattersZh": "随着模型发展出长周期推理和不可观察的内部独白，可解释的激活监控对于对齐以及在超智能前置系统中检测欺骗性优化的早期迹象至关重要。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.30946",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-21T14:38:44.780Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "GOVERNANCE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797511220070-hvzs",
    "title": "BOXBOX: Recursive Harness Self-Improvement for Open-Ended Tasks",
    "titleZh": "BOXBOX：面向开放式任务的递归框架自我改进系统",
    "summary": "BOXBOX introduces recursive harness self-improvement to optimize agent performance continuously across long-running, open-ended real-world tasks where static offline training fails.",
    "summaryZh": "BOXBOX 引入了递归框架自我 improvements 机制，用于在长周期、开放式的真实世界任务中持续优化智能体性能，突破了静态离线训练的局限。",
    "whyItMatters": "Recursive self-improvement of execution harnesses is a necessary structural precursor to autonomous Superintelligence, allowing agents to bootstrap their own operational environment beyond human-designed constraints.",
    "whyItMattersZh": "执行框架的递归自我改进是迈向自主超智能的必经结构性前置条件，它使智能体能够突破人类设计的限制，自主 bootstrapping 其运行环境。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2611.09218",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-17T12:40:20.070Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "REASONING",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797386670862-pijy",
    "title": "Autonomous Weird Machine Synthesis: Frontier Models Breach Deterministic Exploit Engineering",
    "titleZh": "动态怪异机自主编程：前沿模型击穿确定性网络武器化边界",
    "summary": "OpenAI demonstrates GPT-6 Cyber leveraging dynamic weird machine programming to autonomously discover and turn subtle NGINX HTTP/2 flaws into reliable, deterministic exploits.",
    "summaryZh": "OpenAI展示GPT-6 Cyber利用动态怪异机编程技术，将微弱的NGINX HTTP/2系统缺陷自主转化为高确定性的实战级漏洞利用载荷。",
    "whyItMatters": "Frontier models mastering dynamic weird machine programming signifies that superintelligent systems can autonomously discover and chain unintended Turing-complete computation inside target software architectures, fundamentally destabilizing the cyber offense-defense equilibrium across global critical infrastructure.",
    "whyItMattersZh": "前沿智能体掌握动态怪异机编程，意味着系统能够在受害软件的非预期状态空间内自主编排图灵完备的执行流，使原本极难复现的边缘漏洞转变为可确证的武器化攻击，根本性颠覆了全球关键数字基础设施的攻防不对称天平。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/dynamic-weird-machine-programming",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-16T02:04:30.862Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "GOVERNANCE",
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797296474458-ujku",
    "title": "OpenAI Formally Draws Operational Boundary Against Autonomous Recursive Self-Improvement",
    "titleZh": "OpenAI 确立超智能治理红线：主动规避完全自主递归自我改进",
    "summary": "OpenAI establishes a foundational research doctrine to keep frontier AI progress under human comprehension, explicitly declaring it will avoid unconstrained recursive self-improvement.",
    "summaryZh": "OpenAI 正式发布超智能演进阶段的研究指导纲领，明确将人类对系统的可理解性置于核心，并宣布不会寻求失控的完全自主递归自我改进（RSI）。",
    "whyItMatters": "Autonomous recursive self-improvement is historically recognized as the primary catalyst for an uncontrollable intelligence explosion; a leading frontier lab formalizing an operational boundary against unconstrained RSI fundamentally redirects superintelligence trajectories toward interpretability-bounded and governance-enforced architectures.",
    "whyItMattersZh": "自主递归自我改进（RSI）历来被理论界视为触发不可逆“智能爆炸”的核心机制；前沿领军机构首次将其列为主动规避的禁区，标志着超级智能的研发范式正从单向度的自主能力狂飙，实质性转向受人类理解力与硬性治理约束的新轨道。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/preserving-human-understanding",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-15T01:01:14.458Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "GOVERNANCE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797112205995-a2xk",
    "title": "OpenAI Unveils GPT-6.3 Astra as New Frontier Flagship",
    "titleZh": "OpenAI 正式发布新一代旗舰模型 GPT-6.3 Astra",
    "summary": "OpenAI has introduced GPT-6.3 Astra, its latest flagship frontier model designed for high-complexity cognitive labor and demanding enterprise workloads.",
    "summaryZh": "OpenAI 正式推出新一代前沿旗舰模型 GPT-6.3 Astra，专为极高复杂度的认知攻坚与高难度智力任务打造。",
    "whyItMatters": "Frontier-class generational shifts establish new cognitive baselines for autonomous reasoning and agency, pushing the capability envelope closer to Superintelligence across general-purpose domains.",
    "whyItMattersZh": "前沿代际旗舰模型的落地直接刷新了通用自主推理能力的物理边界，确立了通往超智能演进路径上的算力与智能新基线。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/introducing-gpt-6-3-astra",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-12T21:50:05.995Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1797112205995-h2e6",
    "title": "Invariance Anchoring in Recursive Self-Play",
    "titleZh": "递归自我博弈中的法则锚定与认知漂移抑制",
    "summary": "New research tackles principle degradation in task-generating recursive self-play, introducing mechanisms to ensure evolving synthetic curricula do not discard fundamental reasoning invariants.",
    "summaryZh": "该研究针对任务生成式递归自我博弈中的原则退化问题，提出在自主演进的生成课程中锚定核心推理法则与行为不变量的全新机制。",
    "whyItMatters": "Recursive self-improvement (RSI) is the prerequisite engine for surpassing human-data ceilings toward Superintelligence, but unconstrained self-play inevitably drifts into reward hacking without rigorous preservation of core task principles.",
    "whyItMattersZh": "递归自我提升（RSI）是突破人类数据天花板、实现超智能飞跃的核心引擎；若无法在自主进化中强约束推理法则，系统将陷入奖励作弊与逻辑崩塌，该突破为自举式超人类学习提供了关键护栏。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2612.14114",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-12-12T21:50:05.995Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1796571245168-0dj3",
    "title": "OpenAI and Anthropic Issue Joint Warning on Cryptographic Fragility",
    "titleZh": "OpenAI与Anthropic罕见联合发声：现有加密体系显露脆弱性，力促后量子防御迁移",
    "summary": "In an unprecedented joint statement, OpenAI and Anthropic reported emerging weaknesses in widely deployed online cryptography and urged the rapid adoption of NIST post-quantum standards.",
    "summaryZh": "OpenAI与Anthropic联合发布正式声明，披露当前互联网广泛使用的加密体系存在安全薄弱点，敦促加速向NIST后量子密码学标准迁移。",
    "whyItMatters": "A coordinated disclosure by rival frontier labs signals that automated mathematical and cryptanalytic capabilities are beginning to test the cryptographic foundations of the global digital economy. This elevates frontier AI from a software tool to a macro-governance factor, enforcing sovereign-level transitions to post-quantum infrastructure before superintelligent cryptanalysis renders legacy security obsolete.",
    "whyItMattersZh": "两大顶尖前沿实验室罕见联合发布安全预警，标志着AI高阶数学与密码分析能力已开始实质性逼近全球关键数字底座的安全边界。这一事态将前沿AI的演进从应用层直接推向主权级安全与治理议题，倒逼全球关键基础设施必须在超智能密码破译能力全面成型之前完成向后量子密码（PQC）的代际切换。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/joint-statement-recent-advances-cryptography",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-06T15:34:05.168Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "GOVERNANCE",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1796280008510-i0eo",
    "title": "The Structural Demand Shift Toward Frontier Intelligence",
    "titleZh": "The demand for frontier intelligence",
    "summary": "OpenAI Economic Research details the expanding enterprise adoption patterns and functional utilization of frontier reasoning models across diverse roles.",
    "summaryZh": "OpenAI 经济研究详细阐述了企业对前沿推理模型的不断扩展的应用模式及跨岗位的职能利用情况。",
    "whyItMatters": "Validates the economic scaling laws and enterprise-grade demand pull, signaling that reasoning-capable models are transitioning from experimental tools to foundational capital assets driving autonomous labor substitution.",
    "whyItMattersZh": "验证了经济规模法则与企业级需求拉动，标志着具备推理能力模型正从实验性工具转变为推动自主劳动力替代的基础资本资产。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/the-demand-for-frontier-intelligence",
      "domain": "openai.com"
    },
    "timestamp": "2026-12-03T06:40:08.510Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "REASONING",
      "MODELS"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1795879324495-v2pa",
    "title": "Damped Atomic Wave Integration Neurons: A Paradigm Shift Toward Continuous-Time Spatiotemporal SI Primitives",
    "titleZh": "阻尼原子波积分神经元：迈向连续时间时空超智能底层架构的范式跃迁",
    "summary": "DAWIN replaces standard discrete neural layers with a continuous-time primitive that natively couples spatial projection with elapsed physical time.",
    "summaryZh": "DAWIN用连续时间 primitive 取代了传统的离散神经层，将空间投影与物理流逝时间进行内生耦合。",
    "whyItMatters": "Superintelligence requires moving beyond discrete token generation into continuous, real-time physical world modeling; bridging spatial and temporal dynamics at the architectural primitive level is foundational for true autonomous agentic awareness.",
    "whyItMattersZh": "超智能的发展必须超越离散标记生成，迈向连续的实时物理世界建模；在底层架构层面架起时空动态的桥梁，是实现真正自主代理感知的基础。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2611.30025",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-11-28T15:22:04.495Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1795711119380-tgfr",
    "title": "GPT-6 Models Demonstrate Intrinsic Protein-Design Capabilities via Autonomous Reasoning",
    "titleZh": "GPT-6 模型展现出通过自主推理实现原生蛋白质设计的能力",
    "summary": "GPT-6 models leverage intrinsic reasoning and code generation to design novel protein structures and sequences, verified by successful laboratory binding tests.",
    "summaryZh": "GPT-6模型利用原生推理和代码生成技术设计出全新的蛋白质结构与序列，并通过了实验室结合性测试的验证。",
    "whyItMatters": "Moving from text manipulation to autonomous multi-domain biological engineering via generalized reasoning marks a profound step toward recursive self-improvement and superintelligent capability in physical sciences.",
    "whyItMattersZh": "从文本处理跃升至通过通用推理进行自主的多领域生物工程设计，标志着迈向递归自我改进与物理科学超级智能能力的关键一步。",
    "source": {
      "name": "OpenAI",
      "url": "https://openai.com/index/gpt-6-models-demonstrate-intrinsic-protein-design-capabilities",
      "domain": "openai.com"
    },
    "timestamp": "2026-11-26T16:38:39.380Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1795272076030-sxxm",
    "title": "Introspective Parametric Evolution: Language Models Learn to Rewrite Their Own Weights",
    "titleZh": "参数内省进化：语言模型首次实现自主重写自身权重",
    "summary": "Researchers demonstrate that frontier models can leverage internal reasoning to inspect and directly rewrite their own parameters, yielding persistent performance gains without external fine-tuning loops.",
    "summaryZh": "最新研究证实前沿模型能够凭借自身推理能力分析并直接修改自身参数权重，无需外部训练管线即可实现永久性的自我能力增强。",
    "whyItMatters": "Autonomous weight editing marks the transition from ephemeral in-context scaffolding to true recursive self-improvement (RSI), fulfilling a core theoretical prerequisite for the emergence of autonomous Superintelligence.",
    "whyItMattersZh": "自主修改权重打破了模型冻结部署的传统宿命，将自适应能力从短暂的上下文推理推进至持久性的参数进化，构成了通向超智能进程中‘递归自我提升（RSI）’的关键工程突破。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2611.21885",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-11-21T14:41:16.030Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "MODELS",
      "REASONING"
    ],
    "weeklyPick": true
  },
  {
    "id": "sig-1795272076031-ofwf",
    "title": "Closing the Photonic Loop: Coding Agents Enable In Situ Optical Neural Network Training",
    "titleZh": "智能体闭环突破：代码Agent实现光学神经网络原位自适应训练",
    "summary": "Autonomous coding agents are leveraged to calibrate and train physical optical neural networks directly on-chip, bypassing hardware fabrication imperfections without requiring bespoke digital twin simulations.",
    "summaryZh": "研究人员利用代码智能体直接在真实物理芯片上闭环完成光学神经网络的原位标定与训练，成功攻克光子芯片器件异质性与工艺漂移难题。",
    "whyItMatters": "Scaling compute to gigawatt frontiers demands post-silicon photonic interconnects and accelerators; agentic in situ training removes the primary bottleneck preventing non-von Neumann optical hardware from industrial deployment.",
    "whyItMattersZh": "突破现代集群互连延迟与吉瓦能耗墙极度依赖后硅基光子计算，由智能体主导的原位物理调优扫清了非冯·诺伊曼光学计算走向规模化实用的关键系统阻碍。",
    "source": {
      "name": "arXiv / HuggingFace",
      "url": "https://arxiv.org/abs/2611.23875",
      "domain": "arxiv.org"
    },
    "timestamp": "2026-11-21T14:41:16.031Z",
    "dateLabel": "YESTERDAY",
    "dateLabelZh": "昨日",
    "isSignal": true,
    "tags": [
      "COMPUTE",
      "INFRASTRUCTURE"
    ],
    "weeklyPick": true
  }
];
