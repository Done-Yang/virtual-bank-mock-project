import { useNavigate } from "react-router";
import { Clock, TrendingUp } from "lucide-react";

export function News() {
  const navigate = useNavigate();

  const newsItems = [
    {
      id: 1,
      title: "New Mobile Banking Features Released",
      excerpt:
        "We're excited to announce new features including instant transfers and improved security.",
      category: "Updates",
      date: "March 5, 2026",
      readTime: "3 min read",
      trending: true,
    },
    {
      id: 2,
      title: "Interest Rate Changes for Savings Accounts",
      excerpt:
        "Effective April 1st, we're increasing interest rates on all savings accounts to 4.5% APY.",
      category: "Announcements",
      date: "March 3, 2026",
      readTime: "2 min read",
      trending: true,
    },
    {
      id: 3,
      title: "Security Tips: Protect Your Account",
      excerpt:
        "Learn essential tips to keep your account safe from fraud and unauthorized access.",
      category: "Security",
      date: "March 1, 2026",
      readTime: "5 min read",
      trending: false,
    },
    {
      id: 4,
      title: "Loan Application Process Simplified",
      excerpt:
        "We've streamlined our loan application process to make it faster and easier for you.",
      category: "Services",
      date: "February 28, 2026",
      readTime: "4 min read",
      trending: false,
    },
    {
      id: 5,
      title: "Holiday Hours and Service Updates",
      excerpt:
        "Check our updated hours of operation during upcoming holidays and planned maintenance.",
      category: "Announcements",
      date: "February 25, 2026",
      readTime: "2 min read",
      trending: false,
    },
  ];

  const categories = ["All", "Updates", "Announcements", "Security", "Services"];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary px-6 py-6">
        <h1 className="text-2xl text-white mb-4">News & Updates</h1>
        <p className="text-white/80 text-sm">
          Stay informed with the latest updates
        </p>
      </div>

      <div className="p-6">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto mb-6 pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-card rounded-full text-sm whitespace-nowrap border border-border hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Featured/Trending News */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-lg">Trending Now</h2>
          </div>
          <div className="space-y-3">
            {newsItems
              .filter((item) => item.trending)
              .map((item) => (
                <div
                  key={item.id}
                  onClick={() => navigate(`/news/${item.id}`)}
                  className="bg-gradient-to-br from-primary/10 to-accent/50 p-4 rounded-xl cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="px-3 py-1 bg-primary text-white text-xs rounded-full">
                      {item.category}
                    </span>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {item.readTime}
                    </div>
                  </div>
                  <h3 className="font-medium mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    {item.excerpt}
                  </p>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                </div>
              ))}
          </div>
        </div>

        {/* All News */}
        <div>
          <h2 className="text-lg mb-4">All News</h2>
          <div className="space-y-3">
            {newsItems.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="bg-card p-4 rounded-xl cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {item.readTime}
                  </div>
                </div>
                <h3 className="font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {item.excerpt}
                </p>
                <p className="text-xs text-muted-foreground">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
