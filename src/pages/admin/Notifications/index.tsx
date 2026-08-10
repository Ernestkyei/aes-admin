const Notifications = () => {
  const notifications = [
    { id: 1, title: 'New application submitted', details: 'Kwame Asante submitted a new application.', time: '10 minutes ago' },
    { id: 2, title: 'Payment verified', details: 'Ama Nyarko completed her payment.', time: '1 hour ago' },
    { id: 3, title: 'Profile updated', details: 'Admin profile information was changed.', time: 'Yesterday' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 mt-2">Review your latest alerts and administrative updates.</p>
        </div>
        <button className="rounded-lg bg-indigo-600 px-4 py-2 text-white transition hover:bg-indigo-700">
          Mark all as read
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => (
          <div key={notification.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-gray-900">{notification.title}</h2>
                <p className="mt-1 text-sm text-gray-500">{notification.details}</p>
              </div>
              <span className="text-sm text-gray-400">{notification.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
