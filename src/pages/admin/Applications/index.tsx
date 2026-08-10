const Applications = () => {
  const applications = [
    { id: 'APP-2026-101', applicant: 'Grace Mensah', program: 'Graduate Studies', status: 'Under Review', submitted: '2026-08-03' },
    { id: 'APP-2026-102', applicant: 'Kwame Asante', program: 'Undergraduate Admission', status: 'Approved', submitted: '2026-07-28' },
    { id: 'APP-2026-103', applicant: 'Linda Owusu', program: 'Exchange Program', status: 'Pending', submitted: '2026-08-06' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Applications</h1>
          <p className="text-sm text-gray-500 mt-2">
            Review application progress, manage statuses, and see recent submissions.
          </p>
        </div>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
          New Admission Request
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Applications</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">{applications.length}</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Approved</p>
          <p className="mt-3 text-3xl font-semibold text-green-600">1</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Review</p>
          <p className="mt-3 text-3xl font-semibold text-yellow-600">2</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {applications.map((application) => (
              <div key={application.id} className="rounded-xl border border-gray-100 p-4 shadow-sm">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{application.id}</p>
                    <p className="text-lg font-semibold text-gray-900">{application.applicant}</p>
                    <p className="text-sm text-gray-500">{application.program}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                      {application.status}
                    </span>
                    <span className="text-sm text-gray-500">Submitted {application.submitted}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Applications;
