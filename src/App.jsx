import React, { useState } from 'react';
import './index.css';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logoSrc = encodeURI('/logo.png');

  const categories = [
    { id: 'all', name: 'جميع الأقسام' },
    { id: 'home', name: 'الأدوات المنزلية والحراريات' },
    { id: 'beauty', name: 'العناية الشخصية والتجميل' },
    { id: 'drinks', name: 'المشروبات والعصائر' },
    { id: 'sweets', name: 'الشوكولاتة والحلويات' },
    { id: 'canned', name: 'المواد الغذائية والمعلبات' }
  ];

  const products = [
    {
      id: 1,
      name: 'تشكيلة الترامس والحافظات الحرارية الفاخرة',
      category: 'home',
      desc: 'حافظات حرارية أنيقة ومطارات قهوة وشاي بألوان وأشكال فاخرة تحفظ الحرارة لمدد طويلة.',
      image: '/1000282752.jpg',
      tag: 'الأكثر مبيعاً',
      price: 'عرض مميز'
    },
    {
      id: 2,
      name: 'طقم أواني وضيافة سيراميك متميزة',
      category: 'home',
      desc: 'تشكيلة واسعة وأنيقة من أواني الضيافة وأطقم المائدة لجميع المناسبات.',
      image: '/1000282750.jpg',
      tag: 'عروض خاصة',
      price: 'خصم حقيقي'
    },
    {
      id: 3,
      name: 'قسم الزجاجيات والمقاهي والأكواب',
      category: 'home',
      desc: 'أكواب وأباريق زجاجية عصرية بمختلف الأشكال والتصميمات العالمية.',
      image: '/1000282749.jpg',
      tag: 'وصل حديثاً',
      price: 'تشكيلة جديدة'
    },
    {
      id: 4,
      name: 'منتجات العناية بالبشرة والزيوت الطبيعية',
      category: 'beauty',
      desc: 'أفخم الزيوت ومستحضرات العناية بالبشرة والشعر المصنوعة من مواد طبيعية 100%.',
      image: '/1000282748.jpg',
      tag: 'أصلي 100%',
      price: 'جودة مضمونة'
    },
    {
      id: 5,
      name: 'قسم معطرات الجسم والعناية الشخصية',
      category: 'beauty',
      desc: 'تشكيلة واسعة من الشامبو، اللوشن، البخاخات، والمعطرات العالمية.',
      image: '/1000282747.jpg',
      tag: 'تخفيضات',
      price: 'أسعار منافسة'
    },
    {
      id: 6,
      name: 'عالم الشوكولاتة والحلويات المستوردة',
      category: 'sweets',
      desc: 'أفخم أنواع الشوكولاتة والحلويات من أفضل الشركات المحلية والدولية.',
      image: '/1000282766.jpg',
      tag: 'الأكثر إقبالاً',
      price: 'طعم لا يقاوم'
    },
    {
      id: 7,
      name: 'جناح العصائر والمشروبات العائلية',
      category: 'drinks',
      desc: 'عصائر طازجة ومتنوعة ومشروبات بمختلف النكهات التي تناسب جميع أفراد العائلة.',
      image: '/1000282765.jpg',
      tag: 'طازج ولذيذ',
      price: 'خيار صحي'
    },
    {
      id: 8,
      name: 'المعلبات والمواد الغذائية الرئيسية',
      category: 'canned',
      desc: 'تنسيق متكامل ومنظم لأفخم المنتجات الغذائية والمؤن المنزلية.',
      image: '/1000282763.jpg',
      tag: 'المؤن العائلية',
      price: 'سعر منافس'
    },
    {
      id: 9,
      name: 'رفوف إضافية للمواد الغذائية والمنزلية',
      category: 'canned',
      desc: 'خيارات إضافية منظمة لتلبية احتياجات الأسرة اليومية.',
      image: '/1000282762.jpg',
      tag: 'تشكيلة إضافية',
      price: 'عرض مستمر'
    }
  ];

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-container">
          <div className="logo-box">
            <img
              src={logoSrc}
              alt="On Time Mall Logo"
              className="logo-img"
            />
            <div>
              <span className="logo-title">أون تايم مول</span>
              <span className="logo-subtitle">ON TIME MALL</span>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#home">الرئيسية</a>
            <a href="#sections">الأقسام والمعرض</a>
            <a href="#features">مميزاتنا</a>
            <a href="#contact">تواصل معنا</a>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="mobile-toggle"
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            <a href="#home" onClick={() => setIsMenuOpen(false)}>الرئيسية</a>
            <a href="#sections" onClick={() => setIsMenuOpen(false)}>الأقسام والمعرض</a>
            <a href="#features" onClick={() => setIsMenuOpen(false)}>مميزاتنا</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)}>تواصل معنا</a>
          </div>
        )}
      </header>

      <section id="home" className="hero-section">
        <div className="hero-content">
          <span className="hero-badge">✨ تجربة تسوق عائلية فاخرة</span>
          <h1 className="hero-title">
            أهلاً بكم في <span>أون تايم مول</span>
          </h1>
          <p className="hero-desc">
            وجهتكم المتميزة والأولى للتسوق. أرفف منظمة بعناية، أدوات منزلية، عناية شخصية، ومواد غذائية من أرقى الماركات تحت سقف واحد.
          </p>
          <div className="hero-buttons">
            <a href="#sections" className="btn btn-primary">استكشف المعرض والأقسام</a>
            <a href="#contact" className="btn btn-secondary">موقع المول والمعلومات</a>
          </div>
        </div>
      </section>

      <section id="features" className="features-bar">
        <div className="features-container">
          <div className="feature-card">
            <h4>🛍️ تنوع شامل</h4>
            <p>آلاف المنتجات تحت سقف واحد</p>
          </div>
          <div className="feature-card">
            <h4>✨ جودة عالية</h4>
            <p>تنسيق متميز ومنتجات مضمونة</p>
          </div>
          <div className="feature-card">
            <h4>⏰ دوام متواصل</h4>
            <p>جاهزون لخدمتكم طوال اليوم</p>
          </div>
          <div className="feature-card">
            <h4>📍 موقع متميز</h4>
            <p>سهولة وصول ومواقف متوفرة</p>
          </div>
        </div>
      </section>

      <section id="sections" className="products-section">
        <div className="section-header">
          <span className="section-subtitle">جولة في أون تايم مول</span>
          <h2 className="section-title">تصفحي أقسامنا وأرففنا المنظمة</h2>
          <p className="section-desc">اختر القسم الذي ترغب باستكشافه للاطلاع على التشكيلات المتوفرة في المول</p>

          <div className="category-buttons">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`cat-btn ${activeCategory === cat.id ? 'active' : ''}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map((item) => (
            <div key={item.id} className="product-card">
              <div className="card-image-wrap">
                <img src={item.image} alt={item.name} className="card-image" />
                <span className="card-tag">{item.tag}</span>
                <span className="card-price">{item.price}</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">{item.name}</h3>
                <p className="card-desc">{item.desc}</p>
                <div className="card-footer">
                  <span className="store-badge">أون تايم مول</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer">
        <div className="footer-container">
          <div>
            <h3 className="footer-title">أون تايم مول</h3>
            <p className="footer-text">
              المكان الأنسب لتسوق ممتع وراقي، يوفر لكم أفضل الماركات والمنتجات بأسعار مناسبة وتنظيم متميز يجلب الراحة لجميع الزوار.
            </p>
          </div>
          <div>
            <h4 className="footer-heading">ساعات العمل الرسمية</h4>
            <p className="footer-text">السبت - الخميس: 8:00 صباحاً - 12:00 ليلاً</p>
            <p className="footer-text">الجمعة: 2:00 ظهراً - 12:00 ليلاً</p>
          </div>
          <div>
            <h4 className="footer-heading">تواصل معنا</h4>
            <p className="footer-text">📍 المركز الرئيسي - العاصمة</p>
            <p className="footer-text">📞 +967 777 000 000</p>
          </div>
        </div>
        <div className="footer-bottom">
          جميع الحقوق محفوظة © {new Date().getFullYear()} - أون تايم مول (On Time Mall)
        </div>
      </footer>
    </div>
  );
}