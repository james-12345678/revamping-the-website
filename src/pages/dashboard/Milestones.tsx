import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Trophy,
  Users,
  BookOpen,
  MessageSquare,
  Zap,
  Sparkles,
  Award,
  Crown,
  Calendar,
  Target,
  Clock,
  TrendingUp,
  CheckCircle,
  Star,
} from "lucide-react";

const Milestones = () => {
  // Admin dummy data - simulating current week 1
  const currentWeek = 1;
  const totalWeeks = 9;

  // All milestones data
  const allMilestones = [
    {
      week: 1,
      title: "Foundational Self-Awareness",
      phase: "autobiography",
      objective:
        "Learner reflects on personal values, history, and motivations.",
      method: "Prompts, short answer journaling, AI-led interviews.",
      outcome:
        "Twin begins to reflect learner's core motivations and tone of voice.",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
      completed: false,
    },
    {
      week: 2,
      title: "Learning Profile",
      phase: "autobiography",
      objective:
        "AI identifies learner's knowledge gaps, learning style, and goals.",
      method: "Interactive tasks, quizzes, choice-based learning.",
      outcome: "Twin understands how to guide and customize content.",
      icon: BookOpen,
      color: "from-green-500 to-emerald-500",
      completed: false,
    },
    {
      week: 3,
      title: "Independent Thinking & Choice",
      phase: "autobiography",
      objective: "Learner practices decision-making and critical thinking.",
      method: "Simulated challenges, scenario-based tasks.",
      outcome:
        "Twin begins to develop predictive reasoning and judgment modeling.",
      icon: Zap,
      color: "from-purple-500 to-pink-500",
      completed: false,
    },
    {
      week: 4,
      title: "Expression & Communication",
      phase: "autobiography",
      objective:
        "Learner expresses self through writing, speaking, and visuals.",
      method: "AI-assisted storytelling, debates, video logs.",
      outcome:
        "Twin captures communication style and self-representation skills.",
      icon: MessageSquare,
      color: "from-orange-500 to-red-500",
      completed: false,
    },
    {
      week: 5,
      title: "Digital Performance",
      phase: "autobiography",
      objective:
        "Learner completes at least one task or project using AI tools.",
      method: "Daily tasks, performance logs, AI collaboration.",
      outcome: "Twin becomes executable; can start completing tasks at night.",
      icon: Zap,
      color: "from-indigo-500 to-blue-500",
      completed: false,
    },
    {
      week: 6,
      title: "Reflection & Revision",
      phase: "biography",
      objective: "Learner reviews decisions and updates their trajectory.",
      method:
        "Timed reflections, AI-generated summaries, compare-and-contrast journals.",
      outcome: "Twin learns from past behavior and grows wiser.",
      icon: Sparkles,
      color: "from-cyan-500 to-blue-500",
      completed: false,
    },
    {
      week: 7,
      title: "Collaboration & Feedback",
      phase: "biography",
      objective: "Learner receives, gives, and processes feedback.",
      method: "Peer reviews, AI feedback loops, shared twin views.",
      outcome:
        "Twin integrates external judgment and begins cross-twin reasoning.",
      icon: Users,
      color: "from-green-500 to-teal-500",
      completed: false,
    },
    {
      week: 8,
      title: "Task Mastery",
      phase: "biography",
      objective: "Complete complex multi-day projects.",
      method: "Cumulative tasks, competitions, twin-shadowing professionals.",
      outcome: "Twin becomes independently reliable in task execution.",
      icon: Award,
      color: "from-purple-500 to-indigo-500",
      completed: false,
    },
    {
      week: 9,
      title: "Showcase & Live Biography Export",
      phase: "biography",
      objective:
        "Present a full twin-driven output to public or internal jury.",
      method: "Portfolios, public interviews, twin-led demo.",
      outcome:
        "Learner owns a working Live Biography (usable resume, story, portfolio).",
      icon: Crown,
      color: "from-yellow-500 to-orange-500",
      completed: false,
    },
  ];

  const currentMilestone = allMilestones[currentWeek - 1];
  const completedWeeks = allMilestones.filter((m) => m.completed).length;
  const progressPercentage = (completedWeeks / totalWeeks) * 100;

  // Dynamic analytics based on current week and milestone
  const getWeeklyAnalytics = (week: number, milestone: any) => {
    // Analytics change based on the week and milestone focus
    const weeklyData = {
      1: {
        // Foundational Self-Awareness week
        tasksCompleted: 12,
        totalTasks: 18,
        twinAccuracy: 45,
        weeklyProgress: 67,
        streakDays: 4,
        timeSpent: "2.3 hrs",
        focusArea: "Self-Reflection",
        insights: "Building personal value foundation",
      },
      2: {
        // Learning Profile week
        tasksCompleted: 28,
        totalTasks: 35,
        twinAccuracy: 62,
        weeklyProgress: 80,
        streakDays: 8,
        timeSpent: "3.1 hrs",
        focusArea: "Learning Patterns",
        insights: "Identifying optimal learning styles",
      },
      3: {
        // Independent Thinking & Choice week
        tasksCompleted: 47,
        totalTasks: 65,
        twinAccuracy: 78,
        weeklyProgress: 72,
        streakDays: 12,
        timeSpent: "4.5 hrs",
        focusArea: "Decision Making",
        insights: "Developing critical thinking patterns",
      },
    };

    return weeklyData[week as keyof typeof weeklyData] || weeklyData[1];
  };

  const analytics = getWeeklyAnalytics(currentWeek, currentMilestone);

  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-6 max-w-full mobile-scroll-safe">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-sm sm:text-base font-bold mb-2 flex items-center gap-2 sm:gap-3 bg-gradient-to-r from-electric-teal to-cyber-blue bg-clip-text text-transparent">
          <Trophy className="h-5 w-5 sm:h-6 sm:w-6 text-electric-teal" />
          Week {currentWeek} Milestone
        </h1>
        <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">
          {currentMilestone.phase === "autobiography"
            ? "Autobiography Phase"
            : "Biography Phase"}
        </p>
      </div>

      {/* Learning Focus - Dynamic based on current milestone */}
      <Card className="mb-3 sm:mb-4">
        <CardContent className="p-3 sm:p-4">
          <h3 className="text-xs font-semibold mb-3 flex items-center gap-2">
            <Zap className="h-4 w-4 text-electric-teal" />
            This Week's Learning Focus
          </h3>
          <div className="bg-gradient-to-r from-neural-blue/8 to-electric-teal/8 border border-electric-teal/30 rounded-lg p-3">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <currentMilestone.icon className="h-4 w-4 sm:h-5 sm:w-5 text-logo-teal flex-shrink-0" />
              <div className="min-w-0">
                <h4 className="font-semibold text-xs text-electric-teal">
                  {analytics.focusArea}
                </h4>
                <p className="text-xs text-gray-800 dark:text-gray-200 font-medium">
                  {analytics.insights}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Card className="bg-gradient-to-br from-neural-blue/5 to-electric-teal/5 border-electric-teal/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Target className="h-3 w-3 sm:h-4 sm:w-4 text-electric-teal" />
              <div className="text-sm font-bold text-electric-teal">
                {analytics.tasksCompleted}
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Tasks Done
            </div>
            <div className="text-[10px] sm:text-xs text-electric-teal">
              of {analytics.totalTasks}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-cyber-blue/5 to-neural-blue/5 border-cyber-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-cyber-blue" />
              <div className="text-sm font-bold text-cyber-blue">
                {analytics.twinAccuracy}%
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Twin Accuracy
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ai-accent/5 to-electric-teal/5 border-ai-accent/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-ai-accent" />
              <div className="text-sm font-bold text-ai-accent">
                {analytics.weeklyProgress}%
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              Week Progress
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-neural-blue/5 to-ai-accent/5 border-neural-blue/20">
          <CardContent className="p-2 sm:p-3 text-center">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-neural-blue" />
              <div className="text-sm font-bold text-neural-blue">
                {analytics.timeSpent}
              </div>
            </div>
            <div className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              This Week
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Overall Progress */}
      <Card className="mb-4 sm:mb-6">
        <CardContent className="p-3 sm:p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold">Overall Journey</h3>
            <Badge variant="secondary" className="text-[10px] sm:text-xs">
              Week {currentWeek} of {totalWeeks}
            </Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 sm:h-3 mb-2">
            <div
              className="bg-gradient-to-r from-electric-teal to-cyber-blue h-2 sm:h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
            {completedWeeks} weeks completed • {totalWeeks - completedWeeks}{" "}
            weeks remaining
          </p>
        </CardContent>
      </Card>

      {/* Current Week Milestone */}
      <Card
        className={`border-2 ${currentMilestone.phase === "autobiography" ? "border-blue-200 bg-blue-50" : "border-green-200 bg-green-50"}`}
      >
        <CardHeader className="p-3 sm:p-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r ${currentMilestone.color} flex items-center justify-center flex-shrink-0`}
            >
              <currentMilestone.icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <CardTitle className="text-xs sm:text-sm">
                {currentMilestone.title}
              </CardTitle>
              <div className="flex flex-wrap items-center gap-1 sm:gap-2 mt-1">
                <Badge variant="outline" className="text-[10px] sm:text-xs">
                  Week {currentMilestone.week}
                </Badge>
                <Badge
                  className={`text-[10px] sm:text-xs ${
                    currentMilestone.phase === "autobiography"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-green-100 text-green-800"
                  }`}
                >
                  {currentMilestone.phase === "autobiography"
                    ? "Autobiography"
                    : "Biography"}
                </Badge>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 p-3 sm:p-4 pt-0">
          <div>
            <h4 className="font-semibold text-[10px] sm:text-xs mb-1 sm:mb-2">
              🎯 Objective
            </h4>
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
              {currentMilestone.objective}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[10px] sm:text-xs mb-1 sm:mb-2">
              ⚙️ Method
            </h4>
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
              {currentMilestone.method}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[10px] sm:text-xs mb-1 sm:mb-2">
              ✨ Outcome
            </h4>
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium leading-relaxed">
              {currentMilestone.outcome}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Week Progress */}
      <Card className="mt-3 sm:mt-4">
        <CardContent className="p-3 sm:p-4">
          <h3 className="text-xs font-semibold mb-3">This Week's Activity</h3>
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day, index) => {
                const isCompleted = index < 5; // Mock: first 5 days completed
                const isToday = index === 4; // Mock: today is Friday

                return (
                  <div key={day} className="text-center">
                    <div className="text-[9px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium mb-1">
                      {day}
                    </div>
                    <div
                      className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[9px] sm:text-xs font-medium mx-auto ${
                        isCompleted
                          ? "bg-green-100 text-green-700"
                          : isToday
                            ? "bg-blue-100 text-blue-700 border-2 border-blue-300"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4" />
                      ) : (
                        index + 1
                      )}
                    </div>
                  </div>
                );
              },
            )}
          </div>
          <div className="mt-3 sm:mt-4 text-center">
            <p className="text-[10px] sm:text-xs text-gray-800 dark:text-gray-200 font-medium">
              {analytics.streakDays} day streak • Keep going!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Milestones;
