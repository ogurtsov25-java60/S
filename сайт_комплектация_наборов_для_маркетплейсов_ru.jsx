import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Box, Truck, ClipboardCheck, Sparkles, ShieldCheck, Clock, ArrowRight, CheckCircle2, Phone, Mail, MessageSquareText, MapPin, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function BundlingServicePage() {
  const [form, setForm] = useState({ name: "", phone: "", company: "", message: "" });

  const features = [
    { icon: <Package className="w-6 h-6" />, title: "Комплектация и упаковка", text: "Собираем наборы по ТЗ: бандлы, подарочные боксы, триалы, промо-комплекты." },
    { icon: <ShieldCheck className="w-6 h-6" />, title: "QC / фотофиксация", text: "Контроль качества каждого набора, фото до и после, отчёт в Google Sheets." },
    { icon: <FileText className="w-6 h-6" />, title: "Маркировка и штрихкоды", text: "Печать и наклейка FBO/FBS этикеток, стретч/ползун, термо, индивидуальная маркировка." },
    { icon: <Truck className="w-6 h-6" />, title: "Отгрузка на склады", text: "Подготовка палет/коробов, оформление отгрузки на OZON/WB/Я.Маркет и др." },
    { icon: <Clock className="w-6 h-6" />, title: "Сроки от 24 часов", text: "Быстрые старт‑партии, регулярные графики сборки, SLA по срокам и браку." },
    { icon: <Sparkles className="w-6 h-6" />, title: "POS‑материалы", text: "Наполнители, открытки, наклейки‑инсерты, ленты, брендирование упаковки." },
  ];

  const steps = [
    { num: 1, title: "Бриф", text: "Присылаете ТЗ, состав набора, фото/макеты, требования маркетплейса." },
    { num: 2, title: "Смета", text: "Считаем стоимость и сроки. При необходимости делаем тест‑сборку." },
    { num: 3, title: "Сборка", text: "Закупаем расходники, комплектуем, маркируем, упаковываем." },
    { num: 4, title: "Отгрузка", text: "Готовим палеты/короба, оформляем поставку и доставку на склад." },
  ];

  const prices = [
    { name: "Базовый набор", desc: "2–3 позиции + маркировка", price: "от 29 ₽/комплект", points: ["Сборка + стрейч", "ШК продавца/маркетплейса", "Фото 1–2 ракурса"] },
    { name: "Подарочный бокс", desc: "4–6 позиций + наполнитель", price: "от 49 ₽/комплект", points: ["Фирменный стикер", "Индивидуальная вкладышка", "Фотоотчёт"] },
    { name: "Премиум", desc: "До 10 позиций + бренд‑упаковка", price: "по запросу", points: ["Жёсткая коробка/ленты", "Расширенный QC", "Паллетирование"] },
  ];

  const faqs = [
    { q: "С какими маркетплейсами работаете?", a: "OZON, Wildberries, Яндекс.Маркет, СберМегаМаркет и др. Форматы FBO и FBS." },
    { q: "Нужно ли привозить расходники?", a: "Можем использовать ваши материалы или обеспечить свои: коробки, наполнители, ленты, стикеры." },
    { q: "Как считаете цену?", a: "Зависит от состава набора, тиража, маркировки и требований к упаковке. Дадим прозрачную смету до старта." },
    { q: "Делаете ли тест‑сборку?", a: "Да, рекомендуем тест партии 10–20 наборов для финальной проверки и фото." },
    { q: "Можно ли хранить товар у вас?", a: "Да, краткосрочное хранение и буфер под регулярные сборки — по договорённости." },
  ];

  const handleSubmit = (e: any) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Запрос с сайта (Комплектация наборов)\nИмя: ${form.name}\nТелефон: ${form.phone}\nКомпания: ${form.company}\nСообщение: ${form.message}`
    );
    // Открываем WhatsApp с предзаполненным сообщением (замените номер на ваш)
    const phone = "972500000000"; // пример: 9725XXXXXXX (без +)
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-800">
      {/* Навбар */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Box className="w-6 h-6" />
            <span className="font-semibold">Комплектация наборов</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-70">Услуги</a>
            <a href="#process" className="hover:opacity-70">Как работаем</a>
            <a href="#prices" className="hover:opacity-70">Тарифы</a>
            <a href="#faq" className="hover:opacity-70">FAQ</a>
            <a href="#contact" className="hover:opacity-70">Контакты</a>
          </div>
          <Button className="hidden md:inline-flex" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Получить расчёт</Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4">FBO / FBS / B2B</Badge>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              Сервис комплектации наборов для маркетплейсов
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              Соберём, упакуем и промаркируем ваши наборы под требования OZON, Wildberries, Яндекс.Маркета и других площадок. Быстро. Аккуратно. С фотоотчётом.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button size="lg" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Рассчитать задачу <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => window.open("tel:+972500000000", "_self")}>Позвонить</Button>
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> SLA по срокам</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Фотофиксация</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Отгрузка на склады</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <Card className="shadow-xl border-slate-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ClipboardCheck className="w-5 h-5"/> Быстрый запрос расчёта</CardTitle>
                <CardDescription>Ответим в течение рабочего дня</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3">
                    <Input placeholder="Имя" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    <Input placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                  <Input placeholder="Компания / Бренд" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                  <Textarea placeholder="Кратко опишите набор: состав, тираж, требования к упаковке" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  <Button type="submit" className="w-full">Отправить в WhatsApp</Button>
                </form>
              </CardContent>
              <CardFooter className="text-xs text-slate-500">
                Нажимая кнопку, вы соглашаетесь с обработкой данных для обратной связи.
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-14 md:py-20 bg-slate-50 border-t">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold">Что мы делаем</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">Полный цикл подготовки наборов под требования маркетплейсов — от закупки расходников до отгрузки на склад.</p>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-10 h-10 rounded-2xl bg-white border flex items-center justify-center mb-2">{f.icon}</div>
                  <CardTitle className="text-lg">{f.title}</CardTitle>
                  <CardDescription>{f.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold">Как мы работаем</h2>
          <div className="mt-8 grid md:grid-cols-4 gap-4">
            {steps.map((s) => (
              <Card key={s.num}>
                <CardHeader>
                  <Badge variant="secondary" className="w-max">Шаг {s.num}</Badge>
                  <CardTitle className="text-lg">{s.title}</CardTitle>
                  <CardDescription>{s.text}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Prices */}
      <section id="prices" className="py-14 md:py-20 bg-slate-50 border-y">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold">Тарифы</h2>
          <p className="mt-2 text-slate-600">Цены зависят от состава набора, тиража и требований. Ниже — ориентиры.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {prices.map((p, i) => (
              <Card key={i} className="flex flex-col">
                <CardHeader>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{p.desc}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="text-2xl font-bold">{p.price}</div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {p.points.map((pt, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4"/> {pt}
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>Запросить точный расчёт</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl md:text-4xl font-bold">Почему мы</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldCheck className="w-5 h-5"/> Аккуратность и контроль</CardTitle>
                <CardDescription>Минимизируем брак благодаря чек‑листам и фотофиксации каждого этапа.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5"/> Сроки под SLA</CardTitle>
                <CardDescription>Фиксируем сроки в договоре. Предоставляем статус‑апдейты в процессе.</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Truck className="w-5 h-5"/> Доставка на склады</CardTitle>
                <CardDescription>Готовим поставки под правила площадок: паллеты, короб, документооборот.</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-14 md:py-20 bg-slate-900 text-slate-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold">Свяжитесь с нами</h2>
            <p className="mt-2 text-slate-300">Расскажите о задаче — подготовим расчёт и предложим оптимальный формат сборки.</p>
            <div className="mt-6 space-y-3 text-slate-200">
              <div className="flex items-center gap-2"><Phone className="w-4 h-4"/> <a href="tel:+972500000000" className="underline underline-offset-4">+972 50 000 00 00</a></div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4"/> <a href="mailto:bundles@example.com" className="underline underline-offset-4">bundles@example.com</a></div>
              <div className="flex items-center gap-2"><MessageSquareText className="w-4 h-4"/> <a href="https://wa.me/972500000000" target="_blank" className="underline underline-offset-4">WhatsApp</a></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Сборочный участок: по запросу</div>
            </div>
          </div>

          <Card className="bg-white text-slate-900">
            <CardHeader>
              <CardTitle>Заполнить бриф</CardTitle>
              <CardDescription>Короткая форма для быстрого старта</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-3">
                <Input placeholder="Имя" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                <Input placeholder="Телефон" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                <Input placeholder="Компания / Бренд" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                <Textarea placeholder="Опишите набор и требования" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                <Button type="submit" className="w-full">Отправить в WhatsApp</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4"/>
            <span>© {new Date().getFullYear()} Комплектация наборов</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-70">Политика конфиденциальности</a>
            <a href="#" className="hover:opacity-70">Договор оферты</a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating */}
      <a
        href="https://wa.me/972500000000"
        target="_blank"
        className="fixed bottom-6 right-6 rounded-full shadow-xl bg-green-500 text-white p-4 hover:scale-105 transition-transform"
        aria-label="Написать в WhatsApp"
      >
        <MessageSquareText className="w-5 h-5"/>
      </a>
    </div>
  );
}
