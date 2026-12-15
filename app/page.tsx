import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import StatCard from "@/components/StatCard";
import StepCard from "@/components/StepCard";
import { services } from "@/data/services";
import { steps } from "@/data/steps";
import { heroStats } from "@/data/stats";

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-text">
            <p className="tag">المركز المتخصص في خدمات وصيانة المركبات</p>
            <h2>
              مركز <span className="accent">TorqueFlow</span> لخدمات وصيانة
              المركبات
            </h2>
            <p className="desc">
              سجّل سيارتك وتابع طلبات الصيانة وتكلفة حالتها حتى التسليم بأعلى
              دقة هندسية وشفافية كاملة.
            </p>

            <div className="btns">
              <Link href="/register" className="red">
                تسجيل صيانة
              </Link>
              <Link href="#services" className="out">
                تعرف على خدماتنا ومزايانا
              </Link>
            </div>

            <div className="hero-badges">
              <span>⭐ قطع غيار أصلية وموثقة</span>
              <span>⭐ فحص هندسي بالكمبيوتر</span>
              <span>⭐ مواعيد تسليم دقيقة</span>
            </div>
          </div>

          <div className="hero-stats">
            {heroStats.map((stat) => (
              <StatCard key={stat.label} stat={stat} />
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <SectionHeader
          tag="قائمة خدمات شاملة ومتكاملة"
          title="خدماتنا الميكانيكية والكهربائية"
          description="أسعار مقدّرة وواضحة ومثبتة بالعملة المحلية مع تقرير تشخيصي شامل قبل البدء بأي عمل لضمان أقصى درجات الثقة."
        />

        <div className="cards">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              desc={service.desc}
              price={service.price}
            />
          ))}
        </div>
      </section>

      <section className="how-it-works">
        <SectionHeader
          tag="آلية عمل مبسطة"
          title="كيف تعمل؟"
          description="رحلة صيانة سهلة، رقمية وسلسة تضمن راحتك وتجعلك مطّلعاً دائماً بكل مرحلة من المركز."
        />

        <div className="cards">
          {steps.map((step) => (
            <StepCard key={step.num} step={step} />
          ))}
        </div>

        <div className="banner-box">
          <div>
            <h3>مستعد لبدء الصيانة؟</h3>
            <p>انضم إلينا الآن وأدر جميع مركباتك بمقاييس احترافية.</p>
          </div>
          <div className="btns">
            <Link href="/register" className="red">
              دخول / إضافة سيارة ←
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
