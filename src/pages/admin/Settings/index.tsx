const Settings = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 mt-2">
            Manage your admin account, notification preferences, and application settings.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
          <p className="mt-2 text-sm text-gray-500">Update your name, email, and contact details.</p>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-900">Admin Name</p>
              <p className="text-sm text-gray-500">Alex Mensah</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Email</p>
              <p className="text-sm text-gray-500">alex.mensah@example.com</p>
            </div>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
              Edit profile
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Account</h2>
          <p className="mt-2 text-sm text-gray-500">Control security and access settings for your admin account.</p>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-900">Role</p>
              <p className="text-sm text-gray-500">Super Admin</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">Password</p>
              <p className="text-sm text-gray-500">Last changed 12 days ago</p>
            </div>
            <button className="rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-200">
              Change password
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
        <p className="mt-2 text-sm text-gray-500">Choose which alerts you want to receive by email.</p>
        <div className="mt-6 space-y-3 text-sm text-gray-700">
          <label className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3">
            <input type="checkbox" checked className="h-4 w-4 rounded border-gray-300 text-blue-600" readOnly />
            Application status updates
          </label>
          <label className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3">
            <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-blue-600" />
            Payment receipts
          </label>
          <label className="flex items-center gap-3 rounded-lg border border-gray-100 bg-gray-50 px-4 py-3">
            <input type="checkbox" checked className="h-4 w-4 rounded border-gray-300 text-blue-600" readOnly />
            Weekly summary emails
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;
