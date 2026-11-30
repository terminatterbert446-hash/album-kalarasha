const cards = [
  {
    title: "Дом",
    text: "Жилой комплекс по ул. Калараша в г. Туапсе, III этап. Два подъезда и девять этажей. На каждом этаже восемь квартир. Всего 144 квартиры: подъезд 1 — номера 1–72, подъезд 2 — номера 73–144.",
  },
  {
    title: "Как устроена нумерация",
    text: "Сначала весь подъезд 1, снизу вверх. Первый этаж — квартиры 1–8, второй — 9–16, и так до девятого этажа, квартиры 65–72. Затем подъезд 2: с 73-й квартиры на первом этаже до 144-й на девятом.",
  },
  {
    title: "Площади",
    text: "В карточке три цифры с чертежа: жилая площадь, площадь без летних помещений и площадь для продажи. Лоджия входит в продажу с коэффициентом 0,5. Цены в альбоме демонстрационные, это не оферта.",
  },
];

export function Infrastructure() {
  return (
    <section className="grid min-h-[calc(100vh-15rem)] gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <article key={card.title} className="flex h-full flex-col rounded-3xl bg-white p-8 ring-1 ring-line md:p-10">
          <h2 className="text-3xl font-semibold">{card.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/80">{card.text}</p>
        </article>
      ))}
    </section>
  );
}
