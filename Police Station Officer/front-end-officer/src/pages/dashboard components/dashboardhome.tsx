import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../Redux/store';
import { getAllCountsFn } from '../../Redux/slice/dashboard backend/counts';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
  RadialBarChart, RadialBar, ComposedChart
} from 'recharts';
import {
  Users, GraduationCap, Building2, Scale,
  Briefcase, FileText, TrendingUp, Activity,
  AlertCircle, CheckCircle2, Clock, Shield,
  Target, Zap, Globe, Eye
} from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const countsState = useSelector((state: RootState) => state.counts);
  // const allStudentsState = useSelector((state: RootState) => state.getalldepartment);

  useEffect(() => {
    dispatch(getAllCountsFn());
  }, [dispatch]);

  // // Chart data - showing user and student counts (YOUR ORIGINAL DATA)
  // const chartData = useMemo(() => {
  //   return [
  //     // {
  //     //   name: 'Officer',
  //     //   count: countsState.officerCount,
  //     // },
  //     // {
  //     //   name: 'Departments',
  //     //   count: countsState.departmentCount,
  //     // },
  //     // {
  //     //   name: 'Stations',
  //     //   count: countsState.stationCount
  //     // }
  //   ];
  // }, [countsState.officerCount, countsState.departmentCount, ]);

  const detentionCaseChartData = useMemo(() => {
    return [
      {
        name: 'Detention',
        count: countsState.detentionCount,
      },
      {
        name: 'Cases',
        count: countsState.caseCount,
      },
      {
        name: 'Crime',
        count: countsState.crimeCount
      }
    ];
  }, [countsState.detentionCount, countsState.caseCount, countsState.crimeCount]);

  const reportCharData = useMemo(() => {
    return[
      {
        name: 'Report',
        count: countsState.reportCount
      }
    ]
  }, [countsState.reportCount]);

  // Historical data for line chart (simulated - YOUR ORIGINAL DATA STRUCTURE)
  const lineChartData = useMemo(() => {
    const currentDate = new Date();
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date(currentDate);
      date.setDate(date.getDate() - i);
      dates.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        // department: Math.max(0, countsState.departmentCount - i * 2 + Math.floor(Math.random() * 5)),
        // officers: Math.max(0, countsState.officerCount - i + Math.floor(Math.random() * 2)),
        detention: Math.max(0, countsState.detentionCount - i + Math.floor(Math.random() * 2)),
        case: Math.max(0, countsState.caseCount - i + Math.floor(Math.random() * 2)),
        crime: Math.max(0, countsState.crimeCount - i + Math.floor(Math.random() * 2)),
        report: Math.max(0, countsState.reportCount - i + Math.floor(Math.random() * 2)),
        // station: Math.max(0, countsState.stationCount - i + Math.floor(Math.random() * 2))
      });
    }
    return dates;
  }, [ countsState.detentionCount, countsState.caseCount, countsState.crimeCount, countsState.reportCount, ]);

  // MODERN CHART COLORS 2026
  const colors = {
    primary: ['#4158D0', '#C850C0'],
    success: ['#00B09B', '#96C93D'],
    danger: ['#FF3C83', '#FF9A3C'],
    info: ['#0BA360', '#3CBA92'],
    purple: ['#8E2DE2', '#4A00E0'],
    blue: ['#36D1DC', '#5B86E5'],
  };

  return (
    <div className="w-full min-h-[92vh] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6 transition-all duration-500">
      {/* Header with modern design */}
      <div className="mb-8 relative">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Officer Dashboard 2026
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2 flex items-center gap-2">
         
        
        </p>
      </div>

      {/* Cards Section - YOUR ORIGINAL CARDS WITH MODERN STYLING */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Users Card */}
        {/* <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Officers</p>
                <h2 className="text-4xl font-bold text-blue-600 dark:text-blue-400">{countsState.officerCount}</h2>
              </div>
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>
        </div> */}

        {/* Departments Card */}
        {/* <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Departments</p>
                <h2 className="text-4xl font-bold text-green-600 dark:text-green-400">{countsState.departmentCount}</h2>
              </div>
              <div className="bg-green-100 dark:bg-green-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>
        </div> */}

        {/* Stations Card */}
        {/* <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Stations</p>
                <h2 className="text-4xl font-bold text-purple-600 dark:text-purple-400">{countsState.stationCount}</h2>
              </div>
              <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Building2 className="w-8 h-8 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>
        </div> */}

        {/* Detention Card */}
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Detention</p>
                <h2 className="text-4xl font-bold text-red-600 dark:text-red-400">{countsState.detentionCount}</h2>
              </div>
              <div className="bg-red-100 dark:bg-red-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Scale className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Cases Card */}
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Cases</p>
                <h2 className="text-4xl font-bold text-orange-600 dark:text-orange-400">{countsState.caseCount}</h2>
              </div>
              <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <Briefcase className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Crimes Card */}
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Crimes</p>
                <h2 className="text-4xl font-bold text-pink-600 dark:text-pink-400">{countsState.crimeCount}</h2>
              </div>
              <div className="bg-pink-100 dark:bg-pink-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <AlertCircle className="w-8 h-8 text-pink-600 dark:text-pink-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Reports Card */}
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity"></div>
          <div className="relative p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">Total Reports</p>
                <h2 className="text-4xl font-bold text-cyan-600 dark:text-cyan-400">{countsState.reportCount}</h2>
              </div>
              <div className="bg-cyan-100 dark:bg-cyan-900/30 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                <FileText className="w-8 h-8 text-cyan-600 dark:text-cyan-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section - YOUR ORIGINAL DATA WITH MODERN STYLING */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart 1 - Officers vs Departments vs Stations */}
        {/* <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            Officers vs Departments vs Stations
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <defs>
                <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4158D0" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#C850C0" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                  color: '#1F2937'
                }}
              />
              <Legend wrapperStyle={{ color: '#F9FAFB' }} />
              <Bar 
                dataKey="count" 
                fill="url(#barGradient1)" 
                name="Count"
                radius={[10, 10, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div> */}

        {/* Bar Chart 2 - Detention vs Cases vs Crime */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-red-500" />
            Detention vs Cases vs Crime
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={detentionCaseChartData}>
              <defs>
                <linearGradient id="barGradient2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FF3C83" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#FF9A3C" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                }}
              />
              <Legend wrapperStyle={{ color: '#F9FAFB' }} />
              <Bar 
                dataKey="count" 
                fill="url(#barGradient2)" 
                name="Count"
                radius={[10, 10, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart 3 - Reports */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-green-500" />
            Reports
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportCharData}>
              <defs>
                <linearGradient id="barGradient3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00B09B" stopOpacity={1}/>
                  <stop offset="100%" stopColor="#96C93D" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                }}
              />
              <Legend wrapperStyle={{ color: '#F9FAFB' }} />
              <Bar 
                dataKey="count" 
                fill="url(#barGradient3)" 
                name="Count"
                radius={[10, 10, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart - YOUR ORIGINAL LINE CHART WITH MODERN STYLING */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-500" />
            Trend Over Time (Last 7 Days)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData}>
              <defs>
                {Object.entries(colors).map(([key, gradient]) => (
                  <linearGradient key={key} id={`lineGradient-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={gradient[0]} stopOpacity={0.8}/>
                    <stop offset="95%" stopColor={gradient[1]} stopOpacity={0.1}/>
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
              <XAxis dataKey="date" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)',
                  color: '#1F2937'
                }}
              />
              <Legend wrapperStyle={{ color: '#F9FAFB' }} />

              {/* YOUR ORIGINAL LINES WITH MODERN COLORS */}
              <Line type="monotone" dataKey="department" stroke="#10b981" strokeWidth={3} name="Departments" dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="officers" stroke="#3b82f6" strokeWidth={3} name="Officers" dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="station" stroke="#8B5CF6" strokeWidth={3} name="Stations" dot={{ r: 4 }} activeDot={{ r: 8 }} /> 
              <Line type="monotone" dataKey="detention" stroke="#ef4444" strokeWidth={3} name="Detention" dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="case" stroke="#f59e0b" strokeWidth={3} name="Cases" dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="crime" stroke="#ec4899" strokeWidth={3} name="Crimes" dot={{ r: 4 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="report" stroke="#06b6d4" strokeWidth={3} name="Report" dot={{ r: 4 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Stats Section - YOUR ORIGINAL STATS WITH MODERN STYLING */}
      <div className="mt-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-yellow-500" />
          Quick Stats
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Active departments</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{countsState.departmentCount}</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total officers</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{countsState.officerCount}</p>
          </div> */}

          {/* <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total stations</p>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{countsState.stationCount}</p>
          </div> */}

          <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Detention</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">{countsState.detentionCount}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Cases</p>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{countsState.caseCount}</p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Crimes</p>
            <p className="text-2xl font-bold text-pink-600 dark:text-pink-400">{countsState.crimeCount}</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 p-4 rounded-xl hover:scale-105 transition-transform">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Reports</p>
            <p className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{countsState.reportCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;