import { formatDate, formatCurrency } from '../../../utils/helpers'
import Badge from '../../../components/ui/Badge'

const ActivityFeed = ({ activities }) => {
  if (!activities || activities.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <p className="text-gray-500 text-center py-8">No recent activity</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">{activity.title}</p>
              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
              <p className="text-xs text-gray-500 mt-1">{formatDate(activity.createdAt, 'MMM dd, yyyy HH:mm')}</p>
            </div>
            {activity.amount && (
              <span className="text-sm font-semibold text-green-600">
                {formatCurrency(activity.amount)}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default ActivityFeed
