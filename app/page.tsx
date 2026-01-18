'use client';

import { BookOpen, Video, MapPin, ClipboardCheck, Star, Shield, Check, Clock, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 dark:from-teal-950 dark:via-cyan-950 dark:to-emerald-950">
      <nav className="fixed top-4 left-4 right-4 z-50 glass rounded-2xl px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">MotoPrep</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#features" className="hidden md:block text-foreground hover:text-primary transition-colors cursor-pointer">
              功能特点
            </a>
            <a href="#pricing" className="hidden md:block text-foreground hover:text-primary transition-colors cursor-pointer">
              价格
            </a>
            <button className="bg-cta hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-colors cursor-pointer">
              开始使用
            </button>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              掌握摩托车驾驶考试
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              练习、学习，自信通过。摩托车驾驶考试准备的综合性平台。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-cta hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors cursor-pointer">
                开始免费试用
              </button>
              <button className="bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors cursor-pointer">
                观看演示
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-6 cursor-pointer">
              <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-4">
                <ClipboardCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">练习题</h3>
              <p className="text-muted-foreground">涵盖所有考试场景和交通规则的互动练习。</p>
            </div>

            <div className="glass-card p-6 cursor-pointer">
              <div className="w-14 h-14 bg-secondary/20 rounded-2xl flex items-center justify-center mb-4">
                <ClipboardCheck className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">模拟考试</h3>
              <p className="text-muted-foreground">模仿实际考试格式的真实限时考试。</p>
            </div>

            <div className="glass-card p-6 cursor-pointer">
              <div className="w-14 h-14 bg-cta/20 rounded-2xl flex items-center justify-center mb-4">
                <Video className="w-8 h-8 text-cta" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">教学视频</h3>
              <p className="text-muted-foreground">专家讲解的骑行技巧和安全教程视频。</p>
            </div>

            <div className="glass-card p-6 cursor-pointer">
              <div className="w-14 h-14 bg-primary/20 rounded-2xl flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">附近驾校</h3>
              <p className="text-muted-foreground">在您所在地区寻找认证的驾校和教练。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">通过考试所需的一切</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              专为帮助您首次通过考试而设计的综合工具和资源。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">学习资料</h3>
              <p className="text-muted-foreground">访问为您的地区整理的官方手册、交通法规和安全指南。</p>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">进度跟踪</h3>
              <p className="text-muted-foreground">通过详细的分析和性能报告监控您的进步。</p>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-cta/10 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-cta" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">社区支持</h3>
              <p className="text-muted-foreground">加入论坛分享技巧、提问并向他人学习。</p>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">安全重点</h3>
              <p className="text-muted-foreground">强调防御性骑行技术和道路安全最佳实践。</p>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <Check className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">即时反馈</h3>
              <p className="text-muted-foreground">立即获取每个问题的解释，更好地理解概念。</p>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <div className="w-12 h-12 bg-cta/10 rounded-xl flex items-center justify-center mb-6">
                <Star className="w-6 h-6 text-cta" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">专家内容</h3>
              <p className="text-muted-foreground">题目和内容经过认证骑行教练审核。</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">简单透明的价格</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              选择适合您学习需求和时间安排的计划。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="glass-card p-8 cursor-pointer">
              <h3 className="text-xl font-semibold mb-2 text-foreground">基础版</h3>
              <div className="text-4xl font-bold mb-6 text-foreground">¥59<span className="text-lg font-normal text-muted-foreground">/月</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  50 道练习题
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  2 次模拟考试
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  基础进度跟踪
                </li>
              </ul>
              <button className="w-full bg-primary hover:bg-teal-700 text-white py-3 rounded-full font-semibold transition-colors cursor-pointer">
                开始使用
              </button>
            </div>

            <div className="glass-card p-8 border-cta border-2 relative cursor-pointer">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-cta text-white px-4 py-1 rounded-full text-sm font-semibold">
                最受欢迎
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">专业版</h3>
              <div className="text-4xl font-bold mb-6 text-foreground">¥119<span className="text-lg font-normal text-muted-foreground">/月</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  无限练习题
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  10 次模拟考试
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  视频教程
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  高级分析
                </li>
              </ul>
              <button className="w-full bg-cta hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition-colors cursor-pointer">
                开始使用
              </button>
            </div>

            <div className="glass-card p-8 cursor-pointer">
              <h3 className="text-xl font-semibold mb-2 text-foreground">高级版</h3>
              <div className="text-4xl font-bold mb-6 text-foreground">¥239<span className="text-lg font-normal text-muted-foreground">/月</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  专业版所有功能
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  一对一教练指导
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  驾校查找
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  优先支持
                </li>
              </ul>
              <button className="w-full bg-primary hover:bg-teal-700 text-white py-3 rounded-full font-semibold transition-colors cursor-pointer">
                开始使用
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">学员信赖的选择</h2>
            <p className="text-lg text-muted-foreground">加入数万名自信通过考试的学员</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-60">
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                DMV
              </div>
            </div>
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                AAA
              </div>
            </div>
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                MSF
              </div>
            </div>
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                RIDER
              </div>
            </div>
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                SAFE
              </div>
            </div>
            <div className="glass-card p-6 w-full">
              <div className="h-12 flex items-center justify-center text-muted-foreground font-semibold text-sm">
                LEARN
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="glass-card p-8 text-center cursor-pointer">
              <div className="text-5xl font-bold mb-2 text-foreground">50K+</div>
              <div className="text-muted-foreground">活跃学员</div>
            </div>
            <div className="glass-card p-8 text-center cursor-pointer">
              <div className="text-5xl font-bold mb-2 text-foreground">95%</div>
              <div className="text-muted-foreground">通过率</div>
            </div>
            <div className="glass-card p-8 text-center cursor-pointer">
              <div className="text-5xl font-bold mb-2 text-foreground">4.9</div>
              <div className="text-muted-foreground flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-cta text-cta" />
                用户评分
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center glass-card p-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-foreground">准备好通过考试了吗？</h2>
          <p className="text-lg text-muted-foreground mb-8">
            立即开始免费试用。无需信用卡。
          </p>
          <button className="bg-cta hover:bg-orange-600 text-white px-10 py-4 rounded-full font-semibold text-lg transition-colors cursor-pointer">
            开始免费试用
          </button>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-foreground">MotoPrep</span>
          </div>
          <div className="flex items-center gap-6 text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors cursor-pointer">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors cursor-pointer">服务条款</a>
            <a href="#" className="hover:text-primary transition-colors cursor-pointer">联系我们</a>
          </div>
          <div className="text-muted-foreground text-sm">
            © 2026 MotoPrep. 保留所有权利。
          </div>
        </div>
      </footer>
    </div>
  );
}
