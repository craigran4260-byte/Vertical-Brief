import { NewsItem, Source } from './types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: '1',
    title: {
      EN: 'OpenAI Announces GPT-5 Beta Release Schedule',
      CN: 'OpenAI 正式公布 GPT-5 Beta 发布时间表'
    },
    summary: {
      EN: 'Consensus indicates a Q4 rollout. Key features include enhanced reasoning capabilities and a significantly larger context window, aiming to bridge the gap between current models and AGI.',
      CN: '行业共识指向 Q4 发布。核心特性包括增强的推理能力和显著扩大的上下文窗口，旨在缩小当前模型与 AGI 之间的差距。'
    },
    date: { EN: 'Updated 2h ago', CN: '2小时前更新' },
    category: { EN: 'Tech/AI', CN: '科技/AI' },
    priority: 'TOP',
    priorityLabel: { EN: 'TOP 1 / 5 Major Blogs', CN: 'TOP 1 / 5大科技博客' },
    source: { EN: '5 Major Tech Blogs', CN: '5大科技博客聚合' },
    detail: {
      fullSummary: {
        EN: 'Major analysts agree that the beta rollout will begin in Q4 2024, focusing initially on enterprise partners. The model demonstrates a 40% reduction in hallucination rates compared to GPT-4 Turbo.',
        CN: '主要分析师一致认为 Beta 版将于 2024 年第四季度开始推出，初期主要面向企业合作伙伴。与 GPT-4 Turbo 相比，该模型的幻觉率降低了 40%。'
      },
      findings: [
        { 
          title: { EN: 'Reasoning Capabilities', CN: '推理能力' }, 
          desc: { EN: 'New benchmarks show "Grade A" performance on PhD-level STEM questions.', CN: '新基准测试显示其在博士级 STEM 问题上表现达到“A级”水平。' } 
        },
        { 
          title: { EN: 'Context Window', CN: '上下文窗口' }, 
          desc: { EN: 'Expected to support up to 1M tokens natively in the standard API tier.', CN: '预计标准 API 层级将原生支持高达 100万 tokens。' } 
        },
        { 
          title: { EN: 'Enterprise Access', CN: '企业访问' }, 
          desc: { EN: 'Waitlist for API access opens next week for Fortune 500 partners.', CN: '针对财富 500 强合作伙伴的 API 访问候补名单将于下周开放。' } 
        }
      ],
      severity: 85,
      action: {
        EN: 'Review current AI integration roadmaps. Prepare data pipelines for larger context ingestion.',
        CN: '审查当前的 AI 集成路线图。为更大数据量的上下文摄入准备数据管道。'
      }
    }
  },
  {
    id: '2',
    title: {
      EN: 'Global Chip Shortage Ease Expected by 2024',
      CN: '全球芯片短缺预计将于 2024 年缓解'
    },
    summary: {
      EN: 'Analysts from major firms agree that supply chains are stabilizing faster than predicted. Automotive sector recovery is leading the trend, though AI-specific GPU demand remains critically tight.',
      CN: '主要机构分析师一致认为供应链趋稳速度快于预期。汽车行业复苏引领趋势，但 AI 专用 GPU 需求依然极其紧张。'
    },
    date: { EN: 'Updated 4h ago', CN: '4小时前更新' },
    category: { EN: 'Tech/Hardware', CN: '科技/硬件' },
    priority: 'HOT',
    priorityLabel: { EN: 'HOT / 3 Agency Reports', CN: '热点 / 3家机构报告' },
    source: { EN: 'Market Analysis Consensus', CN: '市场分析共识' },
    detail: {
      fullSummary: {
        EN: 'While production capacity is slowly increasing, demand continues to outpace supply in key industrial verticals. The automotive sector has seen a 15% yield improvement.',
        CN: '虽然产能正在缓慢增加，但在关键工业垂直领域，需求继续超过供应。汽车行业的良率提高了 15%。'
      },
      findings: [
        { 
          title: { EN: 'Automotive Sector', CN: '汽车行业' }, 
          desc: { EN: 'Yields have dropped by approximately 15% across major manufacturers due to ECU controller scarcity.', CN: '由于 ECU 控制器短缺，主要制造商的产量下降了约 15%。' } 
        },
        { 
          title: { EN: 'Consumer Electronics', CN: '消费电子' }, 
          desc: { EN: 'Retail prices for high-end GPUs remain 20-30% above MSRP.', CN: '高端 GPU 的零售价格仍比建议零售价高出 20-30%。' } 
        },
        { 
          title: { EN: 'Fabrication Leads', CN: '制造周期' }, 
          desc: { EN: 'New orders for 5nm and 7nm chips are seeing lead times extend beyond 52 weeks.', CN: '5nm 和 7nm 芯片的新订单交货时间已延长至 52 周以上。' } 
        }
      ],
      severity: 70,
      action: {
        EN: 'Diversify supplier base immediately and increase inventory hold for critical components to 90 days.',
        CN: '立即实现供应商多元化，并将关键组件的库存持有量增加到 90 天。'
      }
    }
  },
  {
    id: '3',
    title: {
      EN: 'Apple Vision Pro Ecosystem Growth Slows',
      CN: 'Apple Vision Pro 生态系统增长放缓'
    },
    summary: {
      EN: 'Developer adoption rates have plateaued in Q3. While enterprise use cases are expanding, consumer app variety remains limited. Investors are watching for the upcoming "cheaper" model announcement.',
      CN: '第三季度开发者采用率进入平台期。虽然企业用例正在扩大，但消费者应用种类仍然有限。投资者正在关注即将发布的“更便宜”型号。'
    },
    date: { EN: 'Updated 6h ago', CN: '6小时前更新' },
    category: { EN: 'Tech/VR', CN: '科技/VR' },
    priority: 'RISING',
    priorityLabel: { EN: 'RISING / Deep Dive', CN: '上升 / 深度分析' },
    source: { EN: 'Dev Forums & Newsletters', CN: '开发者论坛 & 通讯' },
  },
  {
    id: '4',
    title: {
      EN: 'SpaceX Successfully Deploys Starlink V2 Mini',
      CN: 'SpaceX 成功部署 Starlink V2 Mini'
    },
    summary: {
      EN: 'The latest batch promises 4x capacity per satellite. Coverage in Southeast Asia is expected to improve significantly by next month.',
      CN: '最新一批卫星承诺单星容量提升 4 倍。预计下个月东南亚地区的覆盖范围将显著改善。'
    },
    date: { EN: 'Updated 8h ago', CN: '8小时前更新' },
    category: { EN: 'Space', CN: '航天' },
    priority: 'NEW',
    priorityLabel: { EN: 'NEW / Flash', CN: '新动态 / 快讯' },
    source: { EN: 'Space Industry Reports', CN: '航天工业报告' },
  }
];

export const INITIAL_SOURCES: Source[] = [
  { id: 's1', name: 'Elon Musk', handle: '@elonmusk', platform: 'Twitter', avatarColor: '#000000' },
  { id: 's2', name: '半佛仙人', handle: 'xhs.com/u/5b4d...', platform: 'Xiaohongshu', avatarColor: '#FF2442' },
  { id: 's3', name: '央视新闻', handle: 'weibo.com/cctv...', platform: 'Weibo', avatarColor: '#E6162D' },
];
