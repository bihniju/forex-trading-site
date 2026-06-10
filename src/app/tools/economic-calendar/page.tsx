'use client';

import { useState } from 'react';
import { Calendar, Clock, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const economicEvents = [
  {
    time: '08:30',
    currency: 'USD',
    event: 'Non-Farm Employment Change',
    impact: 'high',
    forecast: '180K',
    previous: '175K',
  },
  {
    time: '10:00',
    currency: 'EUR',
    event: 'ECB Interest Rate Decision',
    impact: 'high',
    forecast: '4.50%',
    previous: '4.50%',
  },
  {
    time: '13:30',
    currency: 'GBP',
    event: 'GDP m/m',
    impact: 'medium',
    forecast: '0.2%',
    previous: '0.2%',
  },
  {
    time: '15:00',
    currency: 'USD',
    event: 'ISM Manufacturing PMI',
    impact: 'medium',
    forecast: '48.5',
    previous: '47.8',
  },
  {
    time: '19:00',
    currency: 'JPY',
    event: 'BOJ Policy Rate',
    impact: 'high',
    forecast: '-0.10%',
    previous: '-0.10%',
  },
  {
    time: '21:30',
    currency: 'AUD',
    event: 'Employment Change',
    impact: 'medium',
    forecast: '25.0K',
    previous: '61.0K',
  },
];

const getImpactColor = (impact: string) => {
  switch (impact) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-200';
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'low':
      return 'bg-green-100 text-green-800 border-green-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

export default function EconomicCalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary mx-auto mb-6">
            <Calendar className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Economic Calendar</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Track economic events and indicators from around the world. Stay informed about market-moving events.
          </p>
        </div>
      </section>

      {/* Calendar Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Date Filter */}
            <div className="mb-6 flex items-center gap-4">
              <label className="text-sm font-medium">Select Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="rounded-lg border bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Impact Legend */}
            <div className="mb-6 flex items-center gap-4 text-sm">
              <span className="font-medium">Impact:</span>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <span>High</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <span>Medium</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <span>Low</span>
              </div>
            </div>

            {/* Events Table */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Today&apos;s Events
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Time</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Currency</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Event</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Impact</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Forecast</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Previous</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {economicEvents.map((event, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-4 text-sm font-medium">{event.time}</td>
                          <td className="px-4 py-4">
                            <Badge variant="outline" className="font-mono">
                              {event.currency}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 font-medium">{event.event}</td>
                          <td className="px-4 py-4">
                            <Badge className={getImpactColor(event.impact)}>
                              {event.impact === 'high' && <AlertTriangle className="h-3 w-3 mr-1" />}
                              {event.impact}
                            </Badge>
                          </td>
                          <td className="px-4 py-4 text-gray-600">{event.forecast}</td>
                          <td className="px-4 py-4 text-gray-600">{event.previous}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Note */}
            <div className="mt-6 p-4 rounded-lg bg-blue-50 border border-blue-100">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> Times shown are in your local timezone. Economic events can cause significant 
                market volatility. Trade with caution during high-impact events.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
