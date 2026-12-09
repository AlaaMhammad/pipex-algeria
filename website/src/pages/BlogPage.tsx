import { Link } from "react-router";
import { ArrowLeft, Calendar, Clock, Tag, ArrowRight } from "lucide-react";

export function BlogPage() {
  const articles = [
    {
      id: "modern-web-development",
      title: "تطوير الويب الحديث: دليل شامل للمطورين في 2026",
      excerpt: "استكشف أحدث تقنيات وأدوات تطوير الويب التي تستخدمها Hoska Dev في بناء تطبيقات حديثة وفعالة. تعرف على React، TypeScript، Tailwind CSS والمزيد من التقنيات المتقدمة.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop",
      date: "2026-02-01",
      readTime: "10 دقائق",
      category: "تطوير الويب",
      tags: ["React", "TypeScript", "Tailwind CSS", "Hoska Dev"]
    },
    {
      id: "react-performance",
      title: "تحسين أداء تطبيقات React: خبرات من Hoska Dev",
      excerpt: "تعلم كيف تقوم Hoska Dev بتحسين أداء تطبيقات React لتقديم تجربة مستخدم سلسة وسريعة. نصائح عملية وأمثلة من مشاريع حقيقية.",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop",
      date: "2026-01-28",
      readTime: "12 دقيقة",
      category: "الأداء",
      tags: ["React", "Performance", "Optimization", "Hoska Dev"]
    },
    {
      id: "digital-transformation",
      title: "التحول الرقمي للخدمات الحكومية: قصة نجاح PIPEX ALGERIA",
      excerpt: "كيف ساهمت Hoska Dev في تطوير PIPEX ALGERIA لتحويل الخدمات الإدارية التقليدية إلى منصة رقمية حديثة. دراسة حالة شاملة عن التحول الرقمي.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=400&fit=crop",
      date: "2026-01-25",
      readTime: "15 دقيقة",
      category: "التحول الرقمي",
      tags: ["Digital Transformation", "PIPEX ALGERIA", "Hoska Dev", "E-Government"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-br from-amber-500 via-orange-600 to-yellow-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-6">
              <ArrowRight className="w-5 h-5" />
              <span>العودة للرئيسية</span>
            </Link>
            <h1 className="text-5xl md:text-6xl font-bold mb-4">مدونة PIPEX ALGERIA</h1>
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              مقالات تقنية متخصصة في تطوير الويب والتحول الرقمي من فريق Hoska Dev
            </p>
          </div>
        </div>
      </header>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-8">
          {articles.map((article, index) => (
            <article 
              key={article.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              <div className="md:flex">
                <div className="md:w-2/5">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-3/5 p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(article.date).toLocaleDateString('ar-DZ')}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-gray-900 mb-4 hover:text-amber-600 transition-colors">
                    <Link to={`/blog/${article.id}`}>
                      {article.title}
                    </Link>
                  </h2>

                  <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                    {article.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {article.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-sm flex items-center gap-1"
                      >
                        <Tag className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link 
                    to={`/blog/${article.id}`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition-all font-bold"
                  >
                    <span>اقرأ المزيد</span>
                    <ArrowLeft className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Hoska Dev Promo */}
        <div className="mt-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              هل تحتاج إلى حلول رقمية متقدمة؟
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Hoska Dev - شريكك في التحول الرقمي وتطوير تطبيقات الويب والموبايل
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://hoskadev.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-full hover:shadow-xl transition-all font-bold text-lg"
              >
                زيارة موقع Hoska Dev
              </a>
              <a 
                href="https://hoskadev.com/contact" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all font-bold text-lg"
              >
                تواصل معنا
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            © 2026 PIPEX ALGERIA - جميع الحقوق محفوظة | 
            <a 
              href="https://hoskadev.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-500 hover:text-amber-400 transition-colors mr-2"
            >
              تطوير Hoska Dev
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
