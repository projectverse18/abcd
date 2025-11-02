import React from 'react';
import { useAuth } from '../App';
import { TrendingUp, Award, Flame, Calendar } from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="dashboard-title">
            Welcome Back, {user.name}
          </h1>
          <p className="text-white/70">Your journey to inner peace continues</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="glass p-6 rounded-2xl" data-testid="streak-card">
            <Flame className="w-10 h-10 text-[#FF6B35] mb-4" />
            <div className="text-3xl font-bold mb-1">7</div>
            <div className="text-sm text-white/60">Day Streak</div>
          </div>

          <div className="glass p-6 rounded-2xl" data-testid="sessions-card">
            <TrendingUp className="w-10 h-10 text-[#00FFC6] mb-4" />
            <div className="text-3xl font-bold mb-1">24</div>
            <div className="text-sm text-white/60">Total Sessions</div>
          </div>

          <div className="glass p-6 rounded-2xl" data-testid="badges-card">
            <Award className="w-10 h-10 text-[#A6FF00] mb-4" />
            <div className="text-3xl font-bold mb-1">5</div>
            <div className="text-sm text-white/60">Badges Earned</div>
          </div>

          <div className="glass p-6 rounded-2xl" data-testid="time-card">
            <Calendar className="w-10 h-10 text-[#1ED5A6] mb-4" />
            <div className="text-3xl font-bold mb-1">180</div>
            <div className="text-sm text-white/60">Minutes Practiced</div>
          </div>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-2xl font-semibold mb-6" style={{ fontFamily: 'Cinzel Display' }}>Recent Activity</h2>
          <div className="space-y-4">
            {[
              { type: 'Meditation', duration: '10 min', time: '2 hours ago', color: '#00FFC6' },
              { type: 'Sound Healing', duration: '15 min', time: 'Yesterday', color: '#1ED5A6' },
              { type: 'ZenChat Session', duration: '5 min', time: '2 days ago', color: '#A6FF00' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: activity.color }} />
                  <div>
                    <div className="font-semibold">{activity.type}</div>
                    <div className="text-sm text-white/60">{activity.time}</div>
                  </div>
                </div>
                <div className="text-sm text-white/80">{activity.duration}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
