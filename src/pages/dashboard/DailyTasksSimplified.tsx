import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Circle,
  MessageCircle,
  Target,
  TrendingUp,
  Calendar,
  Plus,
  Star,
} from "lucide-react";
import {
  Task,
  defaultTasks,
  weekProgress,
  categoryIcons,
  categoryColors,
} from "./components/TaskData";
import { feedbackTemplates } from "./components/TaskTemplates";

const DailyTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(defaultTasks);
  const [taskResponse, setTaskResponse] = useState("");
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const pendingTasks = tasks.filter((task) => !task.completed);
  const completedTasks = tasks.filter((task) => task.completed);

  const completedToday = tasks.filter((task) => task.completed).length;
  const totalTasks = tasks.length;
  const progressPercentage =
    totalTasks > 0 ? (completedToday / totalTasks) * 100 : 0;

  const handleTaskComplete = (taskId: number) => {
    if (activeTask?.id === taskId && taskResponse.trim()) {
      setTasks(
        tasks.map((task) => {
          if (task.id === taskId) {
            const category = task.category as keyof typeof feedbackTemplates;
            const templates =
              feedbackTemplates[category] || feedbackTemplates.Growth;
            const feedback =
              templates[Math.floor(Math.random() * templates.length)];

            return {
              ...task,
              completed: true,
              response: taskResponse,
              twinFeedback: feedback,
              completedAt: new Date().toISOString(),
            };
          }
          return task;
        }),
      );
      setTaskResponse("");
      setActiveTask(null);
    }
  };

  return (
    <div className="space-y-3 sm:space-y-4 max-w-full mobile-scroll-safe">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3">
        <div>
          <h1 className="text-sm sm:text-base font-bold bg-gradient-to-r from-electric-teal to-cyber-blue bg-clip-text text-transparent">
            Daily Tasks
          </h1>
          <p className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 font-medium">
            Complete tasks to help your Twin learn about you
          </p>
        </div>
        <Button
          onClick={() => {
            const newTask = {
              id: Date.now(),
              title: "Reflect on your day",
              description: "Share one thing that went well today",
              category: "Reflection",
              completed: false,
            };
            setTasks([...tasks, newTask]);
          }}
          className="flex items-center gap-2 w-full sm:w-auto"
          size="sm"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Progress Overview */}
      <Card>
        <CardHeader className="p-3 sm:p-4">
          <CardTitle className="flex items-center gap-2 text-xs sm:text-sm">
            <TrendingUp className="h-4 w-4 text-electric-teal" />
            Today's Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 pt-0">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] sm:text-xs text-gray-900 dark:text-white font-semibold">
                {completedToday} of {totalTasks} tasks completed
              </span>
              <span className="text-[10px] sm:text-xs font-medium">
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-electric-teal to-cyber-blue h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Today's Tasks */}
      {pendingTasks.length > 0 && (
        <div className="space-y-2 sm:space-y-3">
          <h2 className="text-xs sm:text-sm font-medium">Today's Tasks</h2>
          {pendingTasks.map((task) => (
            <Card
              key={task.id}
              className="transition-all duration-300 hover:shadow-lg hover:shadow-electric-teal/20 hover:border-electric-teal/30 bg-gradient-to-br from-white to-neural-blue/8 border-electric-teal/20 shadow-sm"
            >
              <CardContent className="p-3">
                <div className="flex items-start gap-2 sm:gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setActiveTask(activeTask?.id === task.id ? null : task);
                      setTaskResponse("");
                    }}
                    className="p-0 h-auto flex-shrink-0"
                  >
                    <Circle
                      className={`h-5 w-5 sm:h-6 sm:w-6 ${
                        activeTask?.id === task.id
                          ? "text-electric-teal"
                          : "text-foreground/80 hover:text-electric-teal"
                      }`}
                    />
                  </Button>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-[10px] sm:text-xs font-semibold mb-1 text-gray-900 dark:text-white">
                          {task.title}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-gray-700 dark:text-gray-300 font-medium">
                          {task.description}
                        </p>
                      </div>
                    </div>

                    {activeTask?.id === task.id && (
                      <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t">
                        <Textarea
                          placeholder="Tell me about this..."
                          value={taskResponse}
                          onChange={(e) => setTaskResponse(e.target.value)}
                          rows={2}
                          className="text-[10px] sm:text-xs mb-2 sm:mb-3"
                        />
                        <Button
                          onClick={() => handleTaskComplete(task.id)}
                          disabled={!taskResponse.trim()}
                          size="sm"
                          className="w-full text-xs"
                        >
                          Complete
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-2 sm:space-y-3">
          <h2 className="text-xs sm:text-sm font-semibold text-gray-800 dark:text-gray-200">
            Completed
          </h2>
          {completedTasks.map((task) => (
            <Card
              key={task.id}
              className="bg-gradient-to-r from-green-50 to-electric-teal/8 border-green-300/60 shadow-sm"
            >
              <CardContent className="p-2 sm:p-3">
                <div className="flex items-start gap-2 sm:gap-3">
                  <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[10px] sm:text-xs font-medium text-green-700 line-through mb-1">
                      {task.title}
                    </h3>
                    {task.twinFeedback && (
                      <div className="bg-electric-teal/15 rounded-lg p-2 sm:p-3 mt-2 border border-electric-teal/20">
                        <p className="text-[10px] sm:text-xs text-electric-teal font-semibold mb-1">
                          Your Twin:
                        </p>
                        <p className="text-[10px] sm:text-xs text-gray-900 dark:text-gray-100 font-semibold">
                          {task.twinFeedback}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Weekly Progress */}
      <Card>
        <CardHeader className="p-3 sm:p-4">
          <CardTitle className="flex items-center gap-2 text-xs sm:text-sm">
            <Calendar className="h-4 w-4 text-electric-teal" />
            This Week's Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="p-3 sm:p-4 pt-0">
          <div className="flex justify-between items-end gap-1 sm:gap-2">
            {weekProgress.map((day, index) => {
              const percentage = (day.completed / day.total) * 100;
              const isToday = index === 4; // Friday is "today" for demo

              return (
                <div
                  key={day.day}
                  className="flex flex-col items-center gap-1 sm:gap-2"
                >
                  <div
                    className={`text-[9px] sm:text-xs font-medium ${
                      isToday
                        ? "text-electric-teal font-medium"
                        : "text-foreground"
                    }`}
                  >
                    {day.day}
                  </div>
                  <div
                    className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto rounded-full flex items-center justify-center text-[9px] sm:text-xs font-medium ${
                      percentage === 100
                        ? "bg-green-100 text-green-700 border-2 border-green-200"
                        : percentage > 50
                          ? "bg-electric-teal/20 text-electric-teal border-2 border-electric-teal/30"
                          : "bg-muted text-foreground"
                    }`}
                  >
                    {day.completed}/{day.total}
                  </div>
                  <div className="mt-1 sm:mt-2 h-1.5 sm:h-2 w-8 sm:w-10 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        percentage === 100 ? "bg-green-500" : "bg-electric-teal"
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  {percentage === 100 && (
                    <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-yellow-500 mx-auto mt-0.5 sm:mt-1" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-3 sm:mt-4 text-center">
            <p className="text-[10px] sm:text-xs text-gray-900 dark:text-white font-semibold">
              Weekly completion:{" "}
              <span className="font-medium text-electric-teal">58%</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DailyTasks;
