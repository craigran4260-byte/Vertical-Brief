import React, { useState, useEffect, useMemo } from 'react';
import { NEWS_ITEMS, INITIAL_SOURCES } from './constants';
import { NewsItem, Source, ViewState, Language, User, Platform } from './types';

// --- SHARED UI COMPONENTS ---

const Header = ({ 
  title, 
  subtitle, 
  rightElement,
  lang,
  onToggleLang
}: { 
  title: string; 
  subtitle?: string | React.ReactNode; 
  rightElement?: React.ReactNode;
  lang: Language;
  onToggleLang: () => void;
}) => {
  return (
    <div className="px-6 pt-6 pb-2 z-20">
      <div className="flex justify-between items-start">
        <h1 className="text-white tracking-tighter text-[32px] font-extrabold leading-tight font-sans">
          {title}
        </h1>
        <div className="flex items-center gap-4">
           {/* Global Language Switcher */}
           <button 
            onClick={onToggleLang}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <span className="text-[10px] font-bold text-gray-300">{lang === 'EN' ? 'CN' : 'EN'}</span>
          </button>
          {rightElement}
        </div>
      </div>
      {subtitle && (
        <div className="mt-3 border-b border-divider pb-4">
          {subtitle}
        </div>
      )}
    </div>
  );
};

const NavBar = ({ active, onChange }: { active: ViewState; onChange: (v: ViewState) => void }) => {
  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center z-50 pointer-events-none">
      <div className="h-16 px-8 bg-[#18222c]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/50 flex items-center gap-10 pointer-events-auto">
        <button 
          onClick={() => onChange('HOME')}
          className={`${active === 'HOME' ? 'text-primary' : 'text-gray-500 hover:text-white'} flex flex-col items-center justify-center w-8 group transition-colors`}
        >
          <span className="material-symbols-outlined text-[28px]">home</span>
          {active === 'HOME' && <div className="h-1 w-1 bg-white rounded-full mt-1 absolute bottom-3"></div>}
        </button>
        <button 
          onClick={() => onChange('SOURCES')}
          className={`${active === 'SOURCES' ? 'text-primary' : 'text-gray-500 hover:text-white'} flex flex-col items-center justify-center w-8 group transition-colors`}
        >
          <span className="material-symbols-outlined text-[28px]">dns</span>
        </button>
        <button 
          onClick={() => onChange('SETTINGS')}
          className={`${active === 'SETTINGS' ? 'text-primary' : 'text-gray-500 hover:text-white'} flex flex-col items-center justify-center w-8 group transition-colors`}
        >
          <span className="material-symbols-outlined text-[28px]">person</span>
        </button>
      </div>
    </div>
  );
};

const HeatTag = ({ priority, label }: { priority: string, label: string }) => {
  let bgClass = 'bg-[#233648] text-gray-300 border border-gray-700';
  let shadowClass = '';
  
  if (priority === 'TOP') {
    bgClass = 'bg-primary text-white';
    shadowClass = 'shadow-lg shadow-blue-900/40';
  } else if (priority === 'HOT') {
    bgClass = 'bg-gold text-black';
    shadowClass = 'shadow-lg shadow-orange-900/40';
  }

  return (
    <div className={`flex h-6 items-center justify-center rounded px-3 ${bgClass} ${shadowClass}`}>
      <span className="text-[10px] font-bold tracking-wider uppercase font-sans">{label}</span>
    </div>
  );
};

// --- SCREENS ---

const AuthScreen = ({ onLogin, lang, setLang }: { onLogin: (user: User) => void; lang: Language; setLang: (l: Language) => void }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: 'demo@vertical.ai', password: '' });
  const [loading, setLoading] = useState(false);

  const t = {
    EN: {
      title: 'Vertical Intelligence',
      subtitle: isLogin ? 'Log in to access your data dashboard.' : 'Create an account to join the network.',
      loginTab: 'Log In',
      signupTab: 'Sign Up',
      userLabel: 'Username (ID)',
      emailLabel: 'Email',
      passwordLabel: 'Password',
      submitLogin: 'Log In',
      submitSignup: 'Create Account',
      userPlaceholder: 'user_id',
      emailPlaceholder: 'name@company.com',
      passwordPlaceholder: '••••••••',
      loggingIn: 'Authenticating...',
      signingUp: 'Creating Account...'
    },
    CN: {
      title: '垂直情报',
      subtitle: isLogin ? '登录以访问您的数据仪表盘。' : '创建账户以加入情报网络。',
      loginTab: '登录',
      signupTab: '注册',
      userLabel: '用户名 (ID)',
      emailLabel: '邮箱',
      passwordLabel: '密码',
      submitLogin: '登录',
      submitSignup: '创建账户',
      userPlaceholder: 'user_id',
      emailPlaceholder: 'name@company.com',
      passwordPlaceholder: '••••••••',
      loggingIn: '正在验证...',
      signingUp: '正在创建账户...'
    }
  }[lang];

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    // DEMO MODE: Relaxed validation. 
    // If fields are empty, we just log them in as a demo user for preview purposes.
    
    setLoading(true);
    // Simulate Network Request
    setTimeout(() => {
        setLoading(false);
        const mockUser: User = {
            id: 'u_' + Date.now(),
            username: formData.username || 'Demo User',
            email: formData.email || 'demo@vertical.ai'
        };
        onLogin(mockUser);
    }, 800);
  };

  return (
    <div className="w-full h-full flex flex-col px-6 pt-12 pb-8 relative z-10 bg-bg-light dark:bg-bg-dark min-h-screen">
      <div className="flex flex-col items-center justify-center mb-10 mt-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-blue-600 shadow-xl shadow-blue-500/20 flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-white text-4xl">token</span>
        </div>
        <h2 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight text-center transition-all duration-300 font-sans">
          {t.title}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal pt-3 text-center transition-all duration-300 font-sans">
          {t.subtitle}
        </p>
      </div>

      <div className="flex w-full mb-8">
        <div className="flex h-12 w-full items-center justify-center rounded-xl bg-slate-200/50 dark:bg-surface-dark p-1">
          <button 
            onClick={() => setIsLogin(true)}
            className={`h-full grow rounded-lg text-sm font-bold transition-all duration-200 font-sans ${isLogin ? 'bg-white dark:bg-bg-dark shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 font-medium hover:bg-white/5'}`}
          >
            {t.loginTab}
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`h-full grow rounded-lg text-sm font-bold transition-all duration-200 font-sans ${!isLogin ? 'bg-white dark:bg-bg-dark shadow-sm text-primary' : 'text-slate-500 dark:text-slate-400 font-medium hover:bg-white/5'}`}
          >
            {t.signupTab}
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5 w-full animate-in fade-in slide-in-from-bottom-2 duration-300">
        {!isLogin && (
          <div className="flex flex-col gap-1.5">
            <label className="text-slate-900 dark:text-slate-200 text-sm font-medium ml-1 font-sans">{t.userLabel}</label>
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-3 top-3.5 text-slate-400 text-[20px]">badge</span>
              <input 
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 rounded-lg py-3 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-base font-sans" 
                placeholder={t.userPlaceholder} 
                type="text" 
                autoComplete="username"
              />
            </div>
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-900 dark:text-slate-200 text-sm font-medium ml-1 font-sans">{t.emailLabel}</label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-3.5 text-slate-400 text-[20px]">mail</span>
            <input 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 rounded-lg py-3 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-base font-sans" 
                placeholder={t.emailPlaceholder} 
                type="email" 
                autoComplete="email"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-slate-900 dark:text-slate-200 text-sm font-medium ml-1 font-sans">{t.passwordLabel}</label>
          <div className="relative group">
            <span className="material-symbols-outlined absolute left-3 top-3.5 text-slate-400 text-[20px]">lock</span>
            <input 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-white dark:bg-surface-dark border border-slate-200 dark:border-white/10 rounded-lg py-3 pl-10 pr-10 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-base font-sans" 
                placeholder={t.passwordPlaceholder} 
                type="password" 
                autoComplete="current-password"
            />
          </div>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-primary hover:bg-blue-600 disabled:bg-blue-800 disabled:cursor-wait text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98] mt-4 text-sm tracking-wide font-sans flex justify-center items-center gap-2"
        >
          {loading && <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>}
          {loading ? (isLogin ? t.loggingIn : t.signingUp) : (isLogin ? t.submitLogin : t.submitSignup)}
        </button>
      </form>

      <div className="mt-auto pt-8 flex justify-center items-center">
        <div 
          onClick={() => setLang(lang === 'EN' ? 'CN' : 'EN')}
          className="flex items-center gap-3 px-4 py-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/5 transition-colors cursor-pointer select-none"
        >
          <span className={`text-sm font-sans ${lang === 'EN' ? 'font-bold text-slate-900 dark:text-white border-b-2 border-primary' : 'font-normal text-slate-500 dark:text-slate-400'}`}>EN</span>
          <span className="text-slate-300 dark:text-slate-600 text-sm">/</span>
          <span className={`text-sm font-sans ${lang === 'CN' ? 'font-bold text-slate-900 dark:text-white border-b-2 border-primary' : 'font-normal text-slate-500 dark:text-slate-400'}`}>中</span>
        </div>
      </div>
    </div>
  );
};

const HomeScreen = ({ onItemClick, lang, setLang }: { onItemClick: (item: NewsItem) => void; lang: Language; setLang: (l: Language) => void }) => {
  const t = {
    EN: {
      header: 'Daily Brief',
      date: '2026.01.13 | Monday',
      readAll: '--- ALL CAUGHT UP ---',
      history: 'History',
      archive: 'Archive'
    },
    CN: {
      header: '今日内参',
      date: '2026.01.13 | 星期一',
      readAll: '--- 已读完今日全部情报 ---',
      history: '历史记录',
      archive: '归档'
    }
  }[lang];

  return (
    <div className="flex-1 flex flex-col pb-32">
      <Header 
        title={t.header}
        lang={lang}
        onToggleLang={() => setLang(lang === 'EN' ? 'CN' : 'EN')}
        subtitle={
          <div className="flex items-center justify-between">
            <p className="text-gray-400 text-sm font-medium tracking-wide font-sans">
              {t.date}
            </p>
            <div className="flex items-center gap-1.5 text-gray-400">
              <span className="material-symbols-outlined text-[18px]">partly_cloudy_day</span>
              <span className="text-sm font-medium">24°C</span>
            </div>
          </div>
        }
      />
      
      <div className="flex flex-col">
        {NEWS_ITEMS.map((item) => (
          <article 
            key={item.id} 
            onClick={() => onItemClick(item)}
            className="px-6 py-7 border-b border-divider relative group active:bg-surface-active transition-colors duration-200 cursor-pointer"
          >
            <div className="flex items-center mb-3.5">
              <HeatTag priority={item.priority} label={item.priorityLabel[lang]} />
            </div>
            <h2 className="text-white text-[19px] font-bold leading-snug tracking-tight mb-3 group-active:text-primary transition-colors font-sans">
              {item.title[lang]}
            </h2>
            <p className="text-gray-400 text-[15px] font-normal leading-7 line-clamp-3 font-sans">
              {item.summary[lang]}
            </p>
            <div className="mt-5 flex items-center justify-between">
              <span className="text-[11px] text-gray-500 font-medium tracking-wide uppercase font-sans">Source: {item.source[lang]}</span>
              <div className="flex items-center gap-5 text-gray-500">
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">bookmark</span>
                </button>
                <button className="hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">ios_share</span>
                </button>
              </div>
            </div>
          </article>
        ))}

        <div className="py-12 px-5 flex flex-col items-center justify-center opacity-60">
          <p className="text-[10px] font-semibold text-gray-500 tracking-[0.2em] uppercase font-sans">
            {t.readAll}
          </p>
          <div className="mt-8 flex gap-8">
            <button className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-surface-dark border border-divider flex items-center justify-center text-gray-500 group-hover:text-white transition-all shadow-lg">
                <span className="material-symbols-outlined text-[22px]">history</span>
              </div>
              <span className="text-[10px] text-gray-500 font-medium tracking-wide font-sans">{t.history}</span>
            </button>
            <button className="flex flex-col items-center gap-2 group">
              <div className="w-12 h-12 rounded-full bg-surface-dark border border-divider flex items-center justify-center text-gray-500 group-hover:text-white transition-all shadow-lg">
                <span className="material-symbols-outlined text-[22px]">calendar_month</span>
              </div>
              <span className="text-[10px] text-gray-500 font-medium tracking-wide font-sans">{t.archive}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DetailScreen = ({ item, lang, onBack }: { item: NewsItem; lang: Language; onBack: () => void }) => {
  if (!item.detail) return null;
  
  const t = {
    EN: {
      priority: 'HIGH PRIORITY',
      consensus: 'Consensus Summary',
      findings: 'Core Findings',
      impact: 'Cross-Platform Impact',
      severity: 'High Severity',
      dataNote: 'Data reflects aggregate impact across Auto, IoT, and Consumer sectors.',
      action: 'Recommended Action',
      sources: 'View Original Sources'
    },
    CN: {
      priority: '高优先级',
      consensus: '共识摘要',
      findings: '核心发现',
      impact: '跨平台影响',
      severity: '高严重性',
      dataNote: '数据反映了汽车、物联网和消费领域的综合影响。',
      action: '推荐行动',
      sources: '查看原始信源'
    }
  }[lang];

  return (
    <div className="bg-bg-dark min-h-screen font-sans text-white pb-24 animate-in fade-in slide-in-from-bottom-4 duration-300">
       <header className="sticky top-0 z-50 flex items-center justify-between px-4 py-3 bg-bg-dark/80 backdrop-blur-md border-b border-white/5">
        <button onClick={onBack} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-[24px]">arrow_back_ios_new</span>
        </button>
        <div className="flex items-center space-x-2">
          <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-[24px]">ios_share</span>
          </button>
        </div>
      </header>

      <main className="px-6 py-6 max-w-2xl mx-auto">
        <article className="flex flex-col gap-2 mb-8">
          <div className="flex items-center gap-2 mb-1">
             <span className="px-2 py-0.5 rounded bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider font-sans">{t.priority}</span>
          </div>
          <h1 className="text-[24px] font-bold leading-tight tracking-tight text-white font-sans">
            {item.title[lang]}
          </h1>
          <div className="flex items-center gap-3 text-sm text-gray-400 mt-2 font-medium">
             <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">schedule</span>
                {item.date[lang]}
             </span>
             <span className="w-1 h-1 rounded-full bg-gray-500"></span>
             <span className="text-primary font-sans">{item.category[lang]}</span>
          </div>
        </article>

        <hr className="border-gray-800 mb-8" />

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 text-white tracking-tight flex items-center gap-2 font-sans">
            <span className="material-symbols-outlined text-primary">analytics</span>
            {t.consensus}
          </h2>
          <p className="text-base text-gray-300 font-normal leading-relaxed font-sans">
            {item.detail.fullSummary[lang]}
          </p>
        </section>

        <section className="mb-10">
          <h3 className="text-lg font-bold mb-4 text-gray-100 font-sans">{t.findings}</h3>
          <ul className="space-y-5">
            {item.detail.findings.map((finding, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                <span className="text-base text-gray-300 leading-relaxed font-sans">
                  <strong className="text-white font-semibold block mb-1">{finding.title[lang]}</strong>
                  {finding.desc[lang]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10 bg-surface-dark border border-white/5 rounded-xl p-5">
          <div className="flex justify-between items-end mb-3">
            <h3 className="text-sm uppercase tracking-wider font-bold text-gray-400 font-sans">{t.impact}</h3>
            <span className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded font-sans">{t.severity}</span>
          </div>
          <div className="relative h-4 w-full bg-gray-700 rounded-full overflow-hidden">
             <div 
               className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-400 to-primary rounded-full transition-all duration-1000"
               style={{ width: `${item.detail.severity}%` }}
             ></div>
             <div className="absolute inset-0 flex justify-between px-[25%] opacity-30">
                <div className="w-0.5 h-full bg-white"></div>
                <div className="w-0.5 h-full bg-white"></div>
                <div className="w-0.5 h-full bg-white"></div>
             </div>
          </div>
          <p className="mt-3 text-xs text-gray-400 font-sans">
             {t.dataNote}
          </p>
        </section>

        <section className="mb-6">
           <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-primary/10 p-6">
              <span className="material-symbols-outlined absolute -right-4 -top-4 text-[100px] text-primary/5 select-none pointer-events-none">lightbulb</span>
              <h3 className="relative text-sm font-bold text-primary uppercase tracking-wider mb-2 flex items-center gap-2 font-sans">
                 <span className="material-symbols-outlined text-[18px]">verified</span>
                 {t.action}
              </h3>
              <p className="relative text-base font-medium text-white leading-relaxed font-sans">
                 {item.detail.action[lang]}
              </p>
           </div>
        </section>
      </main>

      <div className="fixed bottom-0 left-0 w-full bg-bg-dark border-t border-white/5 p-4 pb-8 z-40 backdrop-blur-xl bg-opacity-90">
         <div className="max-w-md mx-auto">
            <button className="group w-full flex items-center justify-between bg-surface-dark hover:bg-surface-active text-white py-3.5 px-5 rounded-lg border border-white/10 transition-all active:scale-[0.99]">
               <span className="font-semibold text-sm font-sans">{t.sources}</span>
               <div className="flex items-center gap-2 text-gray-400 group-hover:text-primary transition-colors">
                  <span className="text-xs bg-gray-700 px-1.5 py-0.5 rounded font-mono">3</span>
                  <span className="material-symbols-outlined text-[20px]">expand_more</span>
               </div>
            </button>
         </div>
      </div>
    </div>
  );
};

const SourcesScreen = ({ lang, setLang }: { lang: Language; setLang: (l: Language) => void }) => {
  const [sources, setSources] = useState<Source[]>(INITIAL_SOURCES);
  const [inputValue, setInputValue] = useState('');
  const [detectedPlatform, setDetectedPlatform] = useState<Platform | null>(null);

  // Source Validation Regex based on PRD (X, Reddit, XHS, Weibo, TikTok, Douyin)
  useEffect(() => {
    if (!inputValue) {
      setDetectedPlatform(null);
      return;
    }
    const lower = inputValue.toLowerCase();
    if (lower.includes('twitter.com') || lower.includes('x.com')) setDetectedPlatform('Twitter');
    else if (lower.includes('reddit.com')) setDetectedPlatform('Reddit');
    else if (lower.includes('xhs.com') || lower.includes('xiaohongshu.com')) setDetectedPlatform('Xiaohongshu');
    else if (lower.includes('weibo.com')) setDetectedPlatform('Weibo');
    else if (lower.includes('tiktok.com')) setDetectedPlatform('TikTok');
    else if (lower.includes('douyin.com')) setDetectedPlatform('Douyin');
    else setDetectedPlatform(null);
  }, [inputValue]);

  const handleDelete = (id: string) => {
    setSources(sources.filter(s => s.id !== id));
  };

  const handleAdd = () => {
      if(!inputValue || !detectedPlatform) return;
      const colors: Record<Platform, string> = {
          'Twitter': '#1DA1F2',
          'Reddit': '#FF4500',
          'Xiaohongshu': '#FF2442',
          'Weibo': '#E6162D',
          'TikTok': '#00F2EA',
          'Douyin': '#1C1C1E'
      };
      
      const newSource: Source = {
          id: Date.now().toString(),
          name: `${detectedPlatform} User`,
          handle: inputValue.replace(/^https?:\/\/(www\.)?/, '').substring(0, 20) + '...',
          platform: detectedPlatform,
          avatarColor: colors[detectedPlatform]
      };
      setSources([newSource, ...sources]);
      setInputValue('');
  };

  const t = {
    EN: {
      title: 'Sources',
      addLabel: 'ADD NEW SOURCE',
      placeholder: 'Paste profile link (X, Weibo, etc.)',
      added: 'Added',
      autoUpdate: 'Daily Brief will automatically aggregate updates',
      invalid: 'Unsupported Platform'
    },
    CN: {
      title: '信源管理',
      addLabel: '添加新信源',
      placeholder: '粘贴博主主页链接 (X, 微博, 小红书等)',
      added: '已添加',
      autoUpdate: '每日早报将自动整合更新内容',
      invalid: '不支持的平台'
    }
  }[lang];

  return (
    <div className="flex-1 overflow-y-auto pb-32">
      <Header 
        title={t.title} 
        lang={lang}
        onToggleLang={() => setLang(lang === 'EN' ? 'CN' : 'EN')}
      />

      <div className="p-4 pt-2 pb-2">
        <label className="block mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider font-sans">
          {t.addLabel}
        </label>
        <div className="relative flex items-center group">
          <input 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full h-14 pl-4 pr-16 bg-surface-dark border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 rounded-lg outline-none text-base text-white placeholder:text-gray-500 shadow-sm transition-all font-sans" 
            placeholder={t.placeholder} 
            type="text" 
          />
          <div className="absolute right-2 top-2 bottom-2">
            <button 
              onClick={handleAdd}
              disabled={!detectedPlatform}
              className={`h-full aspect-square ${detectedPlatform ? 'bg-primary hover:bg-primary/90' : 'bg-gray-700 cursor-not-allowed'} text-white rounded-md flex items-center justify-center transition-all shadow-md`}
            >
              <span className="material-symbols-outlined">add</span>
            </button>
          </div>
        </div>
        {inputValue && (
            <div className={`mt-2 text-xs font-bold tracking-wide ${detectedPlatform ? 'text-green-500' : 'text-red-500'}`}>
                {detectedPlatform ? `✓ Detected: ${detectedPlatform}` : `! ${t.invalid}`}
            </div>
        )}
        
        <div className="flex gap-3 mt-4 px-1 flex-wrap">
          {['Twitter(X)', 'Reddit', 'Xiaohongshu', 'Weibo', 'TikTok', 'Douyin'].map(p => (
            <div key={p} className="flex items-center gap-1.5 opacity-60">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                <span className="text-[10px] text-gray-400 font-sans">{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-px bg-white/5 mx-4 my-4"></div>

      <div className="px-4 py-2 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white font-sans">{t.added} <span className="text-gray-500 font-normal ml-1">{sources.length}</span></h3>
      </div>

      <div className="px-4 space-y-3">
        {sources.map(source => (
          <div key={source.id} className="flex items-center gap-3 p-3 bg-surface-dark rounded-lg border border-white/5 shadow-sm hover:border-primary/30 transition-colors group relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: source.avatarColor }}></div>
            <div className="w-10 h-10 rounded-md text-white flex items-center justify-center shrink-0 border border-white/10 ml-1" style={{ backgroundColor: source.avatarColor }}>
               <span className="font-bold text-sm font-display leading-none">{source.name.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
              <div className="flex items-baseline justify-between">
                <p className="text-sm font-semibold text-gray-100 truncate pr-2 font-sans">{source.name}</p>
                <span className="text-[10px] text-gray-400 uppercase tracking-wide font-sans">{source.platform}</span>
              </div>
              <p className="text-xs text-gray-400 truncate font-mono mt-0.5">{source.handle}</p>
            </div>
            <button 
              onClick={() => handleDelete(source.id)}
              className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors ml-1"
            >
              <span className="material-symbols-outlined text-[20px]">delete</span>
            </button>
          </div>
        ))}
      </div>

      <div className="px-8 py-8 text-center border-t border-transparent">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <span className="material-symbols-outlined text-[14px] text-primary">auto_awesome</span>
          <p className="text-[10px] text-primary font-medium font-sans">{t.autoUpdate}</p>
        </div>
      </div>
    </div>
  );
};

const SettingsScreen = ({ onLogout, lang, setLang, user }: { onLogout: () => void; lang: Language; setLang: (l: Language) => void; user: User | null }) => {
    const t = {
        EN: {
            title: 'Settings',
            profile: 'Profile',
            notifications: 'Notifications',
            about: 'About Us',
            logout: 'Log Out',
            version: 'v1.1.0'
        },
        CN: {
            title: '设置',
            profile: '个人信息',
            notifications: '消息通知',
            about: '关于我们',
            logout: '退出登录',
            version: 'v1.1.0'
        }
    }[lang];

    return (
        <div className="flex-1 px-4 py-6 pb-32">
            <Header 
              title={t.title} 
              lang={lang}
              onToggleLang={() => setLang(lang === 'EN' ? 'CN' : 'EN')}
            />

            {user && (
                <div className="mb-6 px-4 py-4 bg-gradient-to-r from-surface-dark to-[#1e2a38] rounded-xl border border-white/5 flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl shadow-lg border-2 border-[#101922]">
                        {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h2 className="text-white font-bold text-lg leading-tight font-sans">{user.username}</h2>
                        <p className="text-gray-400 text-xs font-mono mt-0.5">{user.email}</p>
                    </div>
                </div>
            )}

            <div className="bg-surface-dark rounded-xl overflow-hidden shadow-sm border border-white/5">
                <div className="group relative flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors active:scale-[0.99]">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-8 rounded-full bg-blue-900/30 text-primary">
                            <span className="material-symbols-outlined text-[20px]">person</span>
                        </div>
                        <p className="text-base font-medium text-white font-sans">{t.profile}</p>
                    </div>
                    <span className="material-symbols-outlined text-gray-500 text-[20px]">chevron_right</span>
                    <div className="absolute bottom-0 left-[60px] right-0 h-[1px] bg-white/5"></div>
                </div>

                <div className="group relative flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-8 rounded-full bg-purple-900/30 text-purple-400">
                            <span className="material-symbols-outlined text-[20px]">notifications</span>
                        </div>
                        <p className="text-base font-medium text-white font-sans">{t.notifications}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input defaultChecked className="sr-only peer" type="checkbox" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                    <div className="absolute bottom-0 left-[60px] right-0 h-[1px] bg-white/5"></div>
                </div>

                <div className="group relative flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors active:scale-[0.99]">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center size-8 rounded-full bg-emerald-900/30 text-emerald-400">
                            <span className="material-symbols-outlined text-[20px]">info</span>
                        </div>
                        <p className="text-base font-medium text-white font-sans">{t.about}</p>
                    </div>
                    <span className="material-symbols-outlined text-gray-500 text-[20px]">chevron_right</span>
                </div>
            </div>

            <div className="mt-8 text-center">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">{t.version}</p>
            </div>

            <div className="mt-6">
                <button 
                    onClick={onLogout}
                    className="w-full py-3.5 px-4 bg-surface-dark text-red-400 font-medium rounded-xl shadow-sm border border-white/5 hover:bg-white/5 transition-colors text-base font-sans"
                >
                    {t.logout}
                </button>
            </div>
        </div>
    );
};

// --- APP ROOT ---

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<ViewState>('AUTH');
  const [activeTab, setActiveTab] = useState<ViewState>('HOME');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  // Global State for Language and User
  const [lang, setLang] = useState<Language>('CN'); // Default to CN per PRD context
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setCurrentScreen('HOME');
  };

  const handleLogout = () => {
      setUser(null);
      setCurrentScreen('AUTH');
      setActiveTab('HOME');
  };

  const handleNavChange = (view: ViewState) => {
    setActiveTab(view);
    setCurrentScreen(view);
    setSelectedNews(null);
  };

  const handleNewsClick = (item: NewsItem) => {
    if (item.detail) {
      setSelectedNews(item);
      setCurrentScreen('DETAIL');
    }
  };

  return (
    <div className="bg-[#050505] min-h-screen flex justify-center items-start text-white selection:bg-primary selection:text-white">
      <div className="w-full max-w-md bg-bg-dark min-h-screen relative shadow-2xl shadow-black overflow-hidden flex flex-col border-x border-divider">
        
        {/* Status Bar (Visual Simulation) */}
        {currentScreen !== 'AUTH' && (
          <div className="h-12 w-full bg-bg-dark/80 flex items-end justify-between px-6 pb-2 select-none sticky top-0 z-30 backdrop-blur-xl border-b border-transparent">
            <span className="text-xs font-medium text-white tracking-wide font-sans">9:00 AM</span>
            <div className="flex gap-1.5 items-center">
              <span className="material-symbols-outlined text-[16px] text-white">signal_cellular_alt</span>
              <span className="material-symbols-outlined text-[16px] text-white">wifi</span>
              <span className="material-symbols-outlined text-[16px] text-white">battery_full</span>
            </div>
          </div>
        )}

        {/* Screens */}
        {currentScreen === 'AUTH' && <AuthScreen onLogin={handleLogin} lang={lang} setLang={setLang} />}
        {currentScreen === 'HOME' && <HomeScreen onItemClick={handleNewsClick} lang={lang} setLang={setLang} />}
        {currentScreen === 'SOURCES' && <SourcesScreen lang={lang} setLang={setLang} />}
        {currentScreen === 'SETTINGS' && <SettingsScreen onLogout={handleLogout} lang={lang} setLang={setLang} user={user} />}
        {currentScreen === 'DETAIL' && selectedNews && (
          <DetailScreen 
            item={selectedNews} 
            lang={lang}
            onBack={() => handleNavChange('HOME')} 
          />
        )}

        {/* Bottom Nav */}
        {currentScreen !== 'AUTH' && currentScreen !== 'DETAIL' && (
          <NavBar active={activeTab} onChange={handleNavChange} />
        )}

      </div>
    </div>
  );
};

export default App;
