import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import StatCard from "@/components/StatCard";
import { aboutStats } from "@/data/stats";
import { faqEntries } from "@/data/faq";
import { portalFeatures } from "@/data/portal";

const AboutPage = () => {
  return (
    <main>
      <section className="hero">
        <p className="tag">المركز المتخصص للهندسة الميكانيكية</p>
        <h2>
          عن مركز <span className="accent">TorqueFlow</span> لخدمات السيارات
        </h2>
        <p className="desc">
          صيانة بفحص واضح وقطع موثقة وفواتير مفصلة. نحن ملتزمون بتقديم أعلى
          مستويات الدقة والشفافية لكل عميل مع أحدث تقنيات التشخيص الميكانيكي
          والهندسي.
        </p>

        <div className="about-stats">
          {aboutStats.map((stat) => (
            <StatCard key={stat.label} stat={stat} variant="about" />
          ))}
        </div>
      </section>

      <section className="about-section">
        <h2>🕒 أوقات العمل الميداني والاتصال المباشر</h2>
        <p className="desc">
          جدول العمل الأسبوعي واستقبال المركبات، مع قنوات التواصل الفوري لفريق
          المهندسين.
        </p>

        <div className="cards">
          <div className="card">
            <div className="icon">🕒</div>
            <small>ساعات العمل الرسمية</small>
            <h3>العمل الميداني</h3>
            <p>السبت إلى الخميس: من 8 صباحاً حتى 5 مساءً</p>
            <p>الجمعة: إجازة رسمية للمركز والأنظمة</p>
          </div>

          <div className="card dark-card">
            <div className="icon">📞</div>
            <small>الخط الساخن للمركز</small>
            <h3>اتصال مباشر بالمركز</h3>
            <p>
              للاستفسارات الطارئة أو حجز موعد فحص ميكانيكي سريع، تواصل مع فريق
              الاستقبال مباشرة.
            </p>
            <div className="btns">
              <a href="tel:0599000000" className="red">
                📞 0599000000
              </a>
            </div>
          </div>

          <div className="card">
            <div className="icon">🛡️</div>
            <small>الاعتماد والتوثيق</small>
            <h3>ضمان شامل معتمد</h3>
            <p>
              فواتير رقمية وسجلات صيانة سحابية فورية وموثقة برقم القطعة ومعتمدة
              لدى كافة الفروع والمراكز الفنية.
            </p>
            <p className="badge-ok">✅ معايير قياسية 100%</p>
          </div>
        </div>
      </section>

      <section className="about-section">
        <div className="portal-box">
          <div className="portal-header">
            <div>
              <h3>
                🛡️ بوابة تواصل العملاء المعتمدة{" "}
                <span className="accent">تأمين رقمي</span>
              </h3>
              <p>قناة لاستفسارات الصيانة والتواصل المباشر مع المهندس المشرف.</p>
            </div>
            <span className="lock-note">
              🔒 التواصل متاح حصرياً بعد تسجيل الدخول
            </span>
          </div>

          <div className="portal-grid">
            <div className="portal-info">
              <h4>لماذا يشترط تسجيل الدخول للتواصل؟</h4>
              <p>
                لضمان دقة المتابعة التقنية وربط استفسارك بملف المركبة الفني
                وسجلات الصيانة الدورية، يتم استقبال رسائل وتذاكر الدعم حصرياً
                عبر حسابك الشخصي لتوثيق جميع الإرشادات والأسعار رسمياً.
              </p>
              <div className="btns">
                <Link href="/login" className="red">
                  تسجيل الدخول للمراسلة
                </Link>
                <Link href="/register">إنشاء حساب جديد</Link>
              </div>
            </div>

            <div className="portal-features">
              <h4>مزايا مركز المحادثة المعتمد:</h4>
              {portalFeatures.map((feature) => (
                <div className="feature-item" key={feature.title}>
                  <strong>{feature.title}</strong>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <SectionHeader
          tag="الأسئلة الأكثر تداولاً"
          title="إجابات واضحة وشفافة"
        />

        <div className="faq-box">
          {faqEntries.map((entry) => (
            <details className="faq-item" key={entry.question}>
              <summary>{entry.question}</summary>
              <p>{entry.answer}</p>
            </details>
          ))}

          <div className="location-card">
            <div>
              <h4>📍 موقع مركز خدمات السيارات الرئيسي</h4>
              <p>المنطقة الصناعية النموذجية - مبنى خدمة المحركات والأنظمة</p>
            </div>
            <div className="btns">
              <Link href="#contact" className="out">
                عرض على الخريطة
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
