'use client';

import {
  Users,
  Calendar,
  BedDouble,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Clock,
  MoreHorizontal,
} from 'lucide-react';

const stats = [
  {
    name: 'Total Patients',
    value: '2,420',
    change: '+12%',
    trend: 'up',
    icon: Users,
    color: 'primary',
  },
  {
    name: 'Appointments Today',
    value: '48',
    change: '+5%',
    trend: 'up',
    icon: Calendar,
    color: 'secondary',
  },
  {
    name: 'Available Rooms',
    value: '12',
    change: '-2',
    trend: 'down',
    icon: BedDouble,
    color: 'warning',
  },
  {
    name: 'Revenue (Month)',
    value: '$45,250',
    change: '+18%',
    trend: 'up',
    icon: DollarSign,
    color: 'success',
  },
];

const recentAppointments = [
  { id: 1, patient: 'John Smith', doctor: 'Dr. Sarah Wilson', time: '09:00 AM', status: 'Confirmed', type: 'General Checkup' },
  { id: 2, patient: 'Emily Davis', doctor: 'Dr. Michael Chen', time: '10:30 AM', status: 'In Progress', type: 'Cardiology' },
  { id: 3, patient: 'Robert Johnson', doctor: 'Dr. Lisa Anderson', time: '11:00 AM', status: 'Scheduled', type: 'Orthopedics' },
  { id: 4, patient: 'Maria Garcia', doctor: 'Dr. James Brown', time: '02:00 PM', status: 'Scheduled', type: 'Pediatrics' },
  { id: 5, patient: 'David Wilson', doctor: 'Dr. Sarah Wilson', time: '03:30 PM', status: 'Scheduled', type: 'General Checkup' },
];

const topDoctors = [
  { id: 1, name: 'Dr. Sarah Wilson', specialty: 'General Medicine', patients: 156, rating: 4.9 },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Cardiology', patients: 142, rating: 4.8 },
  { id: 3, name: 'Dr. Lisa Anderson', specialty: 'Orthopedics', patients: 128, rating: 4.9 },
  { id: 4, name: 'Dr. James Brown', specialty: 'Pediatrics', patients: 119, rating: 4.7 },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Confirmed':
      return 'badge-success';
    case 'In Progress':
      return 'badge-primary';
    case 'Scheduled':
      return 'badge-warning';
    case 'Cancelled':
      return 'badge-error';
    default:
      return 'bg-neutral-100 text-neutral-600';
  }
};

const getStatColor = (color: string) => {
  switch (color) {
    case 'primary':
      return 'bg-primary-50 text-primary';
    case 'secondary':
      return 'bg-secondary-50 text-secondary';
    case 'warning':
      return 'bg-warning-50 text-warning';
    case 'success':
      return 'bg-success-50 text-success';
    default:
      return 'bg-neutral-50 text-neutral-600';
  }
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500 mt-1">Welcome back! Here&apos;s an overview of your hospital.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Today
          </button>
          <button className="btn-primary">Export Report</button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-xl ${getStatColor(stat.color)}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span
                className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trend === 'up' ? 'text-success' : 'text-error'
                }`}
              >
                {stat.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-neutral-900">{stat.value}</h3>
              <p className="text-neutral-500 text-sm mt-1">{stat.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Appointments */}
        <div className="lg:col-span-2 card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900">Today&apos;s Appointments</h2>
            <button className="text-primary text-sm font-medium hover:text-primary-600">
              View All
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neutral-200">
                  <th className="text-left table-header pb-3">Patient</th>
                  <th className="text-left table-header pb-3">Doctor</th>
                  <th className="text-left table-header pb-3">Time</th>
                  <th className="text-left table-header pb-3">Type</th>
                  <th className="text-left table-header pb-3">Status</th>
                  <th className="table-header pb-3"></th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map((appointment) => (
                  <tr key={appointment.id} className="border-b border-neutral-100 last:border-0">
                    <td className="table-cell font-medium">{appointment.patient}</td>
                    <td className="table-cell text-neutral-500">{appointment.doctor}</td>
                    <td className="table-cell text-neutral-500">{appointment.time}</td>
                    <td className="table-cell text-neutral-500">{appointment.type}</td>
                    <td className="table-cell">
                      <span className={`badge ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </td>
                    <td className="table-cell">
                      <button className="p-2 hover:bg-neutral-100 rounded-lg">
                        <MoreHorizontal className="w-4 h-4 text-neutral-400" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Doctors */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-neutral-900">Top Doctors</h2>
            <button className="text-primary text-sm font-medium hover:text-primary-600">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {topDoctors.map((doctor) => (
              <div key={doctor.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-neutral-50 transition-colors">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-neutral-900">{doctor.name}</p>
                  <p className="text-sm text-neutral-500">{doctor.specialty}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-warning">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-medium">{doctor.rating}</span>
                  </div>
                  <p className="text-xs text-neutral-500">{doctor.patients} patients</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
