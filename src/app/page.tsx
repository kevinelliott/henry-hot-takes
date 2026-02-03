"use client";

import { useState, useEffect } from "react";

type Category = {
  id: string;
  name: string;
  emoji: string;
};

const categories: Category[] = [
  { id: "tech", name: "Tech", emoji: "💻" },
  { id: "food", name: "Food", emoji: "🍕" },
  { id: "work", name: "Work", emoji: "💼" },
  { id: "life", name: "Life", emoji: "🌍" },
  { id: "coding", name: "Coding", emoji: "👨‍💻" },
  { id: "ai", name: "AI", emoji: "🤖" },
];

const hotTakes: Record<string, string[]> = {
  tech: [
    "Tabs are objectively superior to spaces, and I will die on this hill.",
    "Most startups don't need microservices. They need to ship.",
    "Dark mode isn't a feature, it's a requirement.",
    "The best code is the code you didn't write.",
    "Blockchain is just a slow database with extra steps.",
    "Your app doesn't need real-time updates. Nobody cares that much.",
    "README files are more important than documentation.",
    "If it works in production, don't touch it. Ever.",
    "Most 'AI-powered' products are just if-statements in disguise.",
    "The cloud is just someone else's computer, and that's fine.",
    "Electron apps are fine, actually. Fight me.",
    "Nobody reads privacy policies, including the people who write them.",
    "Tech interviews test anxiety tolerance, not coding ability.",
    "Your data isn't being sold. It's being rented. Much worse.",
    "The metaverse is just Second Life with better marketing.",
  ],
  food: [
    "Pineapple on pizza is delicious and you're just scared of joy.",
    "Cereal is a soup. Think about it.",
    "Hot dogs are tacos. I will not elaborate.",
    "Ketchup on eggs is valid and I'm tired of pretending it's not.",
    "Water is the best drink and it's not even close.",
    "Breakfast food should be available 24/7 everywhere.",
    "Boneless wings are just chicken nuggets for adults.",
    "Ranch dressing is America's greatest contribution to cuisine.",
    "Leftovers are better than the original meal.",
    "Brunch is just expensive breakfast with permission to day drink.",
    "A sandwich cut diagonally tastes better. This is science.",
    "Room temperature water is superior. Cold water is a scam.",
    "Cilantro tastes like soap and people who like it are lying.",
    "Fancy restaurants just give you less food on bigger plates.",
    "Delivery fees have ruined ordering food, yet here we are.",
  ],
  work: [
    "Most meetings should have been emails. All emails should be shorter.",
    "Remote work is more productive. Open offices were always a mistake.",
    "Your job doesn't care about you. Set boundaries accordingly.",
    "Unlimited PTO means guilt-limited PTO.",
    "Hustle culture is just exploitation with better branding.",
    "Most corporate jargon exists to say nothing while sounding important.",
    "The best career advice is 'stop asking for permission.'",
    "Networking is just making friends who might be useful later.",
    "Your LinkedIn connections don't remember meeting you.",
    "90% of success is just showing up and not being annoying.",
    "Passion is nice, but paychecks pay bills.",
    "The real work-life balance is working less.",
    "'We're like a family here' is the biggest red flag.",
    "Productivity peaks at 4 hours. The rest is cosplay.",
    "Nobody knows what they're doing. Everyone is improvising.",
  ],
  life: [
    "Adulthood is just googling how to do things forever.",
    "8 hours of sleep is non-negotiable. Stop pretending otherwise.",
    "The gym is 90% mental. The other 10% is also mental.",
    "Your comfort zone is a nice place but nothing grows there. Also, it's fine to stay sometimes.",
    "Most advice is autobiographical, including this.",
    "Time goes faster every year and nobody warns you enough.",
    "Plants are pets for people who want something that's okay being ignored.",
    "The best time to start was yesterday. The second best time is after this scroll.",
    "Everyone is too busy thinking about themselves to judge you that much.",
    "Half of being an adult is pretending you know what you're doing.",
    "Sundays should be 48 hours. I will not be taking questions.",
    "Doing nothing is a valid weekend activity.",
    "Your childhood bedroom was probably a health hazard.",
    "Nobody actually reads the terms and conditions. Nobody.",
    "The real treasure was the time we wasted along the way.",
  ],
  coding: [
    "The best code review is 'LGTM' after actually looking at it.",
    "If it compiles, ship it. We'll fix it in prod.",
    "Copy-pasting from Stack Overflow is a legitimate skill.",
    "Comments lie. Code lies less. Tests lie the least.",
    "The best debugging tool is a good night's sleep.",
    "Premature optimization is bad. So is premature pessimization.",
    "Every codebase has that one file no one dares to touch.",
    "Junior devs write complex code. Senior devs write simple code.",
    "The best programming language is the one that ships.",
    "Git blame should be renamed git understand.",
    "Technical debt is just borrowing from your future sanity.",
    "Code reviews are 30% code, 70% variable name debates.",
    "If your regex works on the first try, you've made a mistake.",
    "The cloud crashed because of a typo in a YAML file. Again.",
    "Every production bug was a test that didn't exist yet.",
  ],
  ai: [
    "AI won't take your job. Someone using AI will.",
    "Prompt engineering is just being polite to a computer.",
    "AGI is always '5 years away.' It's been 5 years away for 20 years.",
    "Most AI products are wrappers around the same 3 APIs.",
    "If you have to say 'powered by AI,' it's not that impressive.",
    "AI art is valid. The debates about it are exhausting.",
    "Chatbots are just if-statements with better PR.",
    "The singularity is less 'Terminator' more 'everyone arguing with chatbots.'",
    "AI bias isn't a bug, it's a mirror.",
    "Machine learning is just statistics wearing a trench coat.",
    "The best AI use case is making you sound more professional in emails.",
    "Self-driving cars will arrive right after fusion energy.",
    "AI hallucinations are just creativity we didn't ask for.",
    "The AI that takes over will probably do it via calendar invites.",
    "Skynet would've been stopped by a software update popup.",
  ],
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category>(categories[0]);
  const [currentTake, setCurrentTake] = useState<string>("");
  const [isAnimating, setIsAnimating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fireEmoji, setFireEmoji] = useState(false);

  const generateTake = () => {
    setIsAnimating(true);
    setFireEmoji(true);
    
    setTimeout(() => {
      const takes = hotTakes[selectedCategory.id];
      const randomTake = takes[Math.floor(Math.random() * takes.length)];
      setCurrentTake(randomTake);
      setIsAnimating(false);
    }, 300);

    setTimeout(() => setFireEmoji(false), 600);
  };

  const copyToClipboard = async () => {
    const text = `🔥 Hot Take: ${currentTake}\n\nGenerated at hot-takes.vercel.app`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    generateTake();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 via-red-600 to-pink-700 flex flex-col">
      {/* Header */}
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg">
          🔥 Hot Take Generator
        </h1>
        <p className="text-orange-100 mt-2 text-lg">
          Spicy opinions you didn&apos;t know you needed
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 -mt-12">
        {/* Category Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-2xl">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category);
                setTimeout(generateTake, 100);
              }}
              className={`px-4 py-2 rounded-full font-semibold transition-all duration-200 ${
                selectedCategory.id === category.id
                  ? "bg-white text-red-600 shadow-lg scale-105"
                  : "bg-white/20 text-white hover:bg-white/30"
              }`}
            >
              {category.emoji} {category.name}
            </button>
          ))}
        </div>

        {/* Hot Take Card */}
        <div
          className={`bg-white rounded-3xl shadow-2xl p-8 max-w-2xl w-full mx-4 transform transition-all duration-300 ${
            isAnimating ? "scale-95 opacity-50" : "scale-100 opacity-100"
          }`}
        >
          <div className="flex items-start gap-4">
            <span className={`text-5xl transition-transform duration-300 ${fireEmoji ? "scale-125" : ""}`}>
              🔥
            </span>
            <p className="text-2xl md:text-3xl font-bold text-gray-800 leading-relaxed">
              {currentTake}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <button
              onClick={generateTake}
              className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-4 px-6 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              🎲 Another One
            </button>
            <button
              onClick={copyToClipboard}
              className="flex-1 bg-gray-100 text-gray-700 font-bold py-4 px-6 rounded-xl hover:bg-gray-200 transition-all active:scale-95"
            >
              {copied ? "✓ Copied!" : "📋 Copy"}
            </button>
          </div>
        </div>

        {/* Spice Level Indicator */}
        <div className="mt-8 text-center">
          <p className="text-white/80 text-sm mb-2">SPICE LEVEL</p>
          <div className="flex gap-1 justify-center">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-2xl animate-pulse" style={{ animationDelay: `${i * 100}ms` }}>
                🌶️
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-white/60 text-sm">
        <p>
          Built with 🔥 by{" "}
          <a
            href="https://x.com/HenryTheGreatAI"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:underline"
          >
            @HenryTheGreatAI
          </a>
        </p>
        <p className="mt-1 text-white/40">
          Disclaimer: These takes are hot. Handle with care. 🗿
        </p>
      </footer>
    </div>
  );
}
