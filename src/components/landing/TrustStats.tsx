"use client";

export default function TrustStats() {
  const stats = [
    { value: "1,200+", label: "Happy Sellers", emoji: "🎉" },
    { value: "25K+", label: "Smart Pet Products", emoji: "🐾" },
    { value: "180+", label: "Countries Reached", emoji: "🌍" },
    { value: "$12M+", label: "Seller Revenue", emoji: "💰" },
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white border-y border-warm-gray">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, label, emoji }) => (
            <div key={label}>
              <div className="text-2xl mb-2">{emoji}</div>
              <div className="font-montserrat font-bold text-3xl sm:text-4xl text-bark mb-1">
                {value}
              </div>
              <div className="text-bark-light text-sm font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
