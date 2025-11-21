import React, { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Calendar, TrendingUp, Users, BookOpen, MessageSquare, Star } from "lucide-react";

const Dashboard = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [mentors, setMentors] = useState([]);

  useEffect(() => {
    setUpcomingEvents([
      { title: "Leadership Workshop", date: "Dec 20", time: "2:00 PM", category: "Career" },
      { title: "Wellness Circle", date: "Dec 22", time: "10:00 AM", category: "Health" },
      { title: "Tech Skills Bootcamp", date: "Dec 25", time: "9:00 AM", category: "Skills" },
    ]);

    setMentors([
      { name: "Sarah Johnson", role: "Tech Leader", avatar: "" },
      { name: "Mary Allaine", role: "Entrepreneur", avatar: "" },
      { name: "Jacque Montana", role: "Career Coach", avatar: "" },
    ]);
  }, []);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Your Empowerment <span className="text-purple-600">Dashboard</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track your progress, connect with mentors, and access resources all in one place.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-r from-purple-100 to-purple-200 border-purple-300">
            <div className="flex items-start justify-between mb-4">
              <BookOpen className="w-8 h-8 text-purple-600" />
              <Badge className="text-xs bg-purple-200 text-purple-800">+12%</Badge>
            </div>
            <h3 className="text-3xl font-bold mb-1">24</h3>
            <p className="text-sm text-gray-600">Courses Completed</p>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-green-100 to-green-200 border-green-300">
            <div className="flex items-start justify-between mb-4">
              <Users className="w-8 h-8 text-green-600" />
              <Badge className="text-xs bg-green-200 text-green-800">+8%</Badge>
            </div>
            <h3 className="text-3xl font-bold mb-1">156</h3>
            <p className="text-sm text-gray-600">Community Connections</p>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-yellow-100 to-yellow-200 border-yellow-300">
            <div className="flex items-start justify-between mb-4">
              <MessageSquare className="w-8 h-8 text-yellow-600" />
              <Badge className="text-xs bg-yellow-200 text-yellow-800">+15%</Badge>
            </div>
            <h3 className="text-3xl font-bold mb-1">42</h3>
            <p className="text-sm text-gray-600">Mentor Sessions</p>
          </Card>

          <Card className="p-6 bg-gradient-to-r from-blue-100 to-blue-200 border-blue-300">
            <div className="flex items-start justify-between mb-4">
              <TrendingUp className="w-8 h-8 text-blue-600" />
              <Badge className="text-xs bg-blue-200 text-blue-800">+20%</Badge>
            </div>
            <h3 className="text-3xl font-bold mb-1">89%</h3>
            <p className="text-sm text-gray-600">Goal Achievement</p>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upcoming Events */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                Upcoming Events
              </h3>
              <Button className="text-purple-600 bg-purple-50 hover:bg-purple-100 text-sm">View All</Button>
            </div>
            <div className="space-y-4">
              {upcomingEvents.map((event, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                  <div>
                    <h4 className="font-semibold">{event.title}</h4>
                    <p className="text-sm text-gray-500">{event.date} • {event.time}</p>
                  </div>
                  <Badge className="bg-purple-100 text-purple-600">{event.category}</Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Featured Mentors */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-500" />
                Featured Mentors
              </h3>
              <Button className="text-yellow-600 bg-yellow-50 hover:bg-yellow-100 text-sm">Find More</Button>
            </div>
            <div className="space-y-4">
              {mentors.map((mentor, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={mentor.avatar} alt={mentor.name} />
                      <AvatarFallback className="bg-purple-600 text-white">
                        {mentor.name.split(" ").map(n => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-semibold">{mentor.name}</h4>
                      <p className="text-sm text-gray-500">{mentor.role}</p>
                    </div>
                  </div>
                  <Button className="border border-purple-600 text-purple-600 hover:bg-purple-50 text-sm">Connect</Button>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
