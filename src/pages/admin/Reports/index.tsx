const Reports = () => {
  const reportItems = [
    { title: 'Admissions Summary', description: 'Download the latest admissions performance summary.' },
    { title: 'Payment Report', description: 'Review transaction history and outstanding balances.' },
    { title: 'Applicant Growth', description: 'See how new applications have grown over time.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500 mt-2">
            Generate and download admissions, finance, and performance reports.
          </p>
        </div>
        <button className="rounded-lg bg-purple-600 px-4 py-2 text-white transition hover:bg-purple-700">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {reportItems.map((item) => (
          <div key={item.title} className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">{item.title}</h2>
            <p className="mt-3 text-sm text-gray-500">{item.description}</p>
            <button className="mt-4 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-200">
              View details
            </button>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Report history</h2>
        <p className="mt-2 text-sm text-gray-500">Recent downloads and generated reports will appear here.</p>
        <div className="mt-6 space-y-4 text-sm text-gray-700">
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="font-medium text-gray-900">Admissions Summary Q3</p>
            <p className="mt-1">Generated 2 days ago · PDF</p>
          </div>
          <div className="rounded-xl border border-gray-100 p-4">
            <p className="font-medium text-gray-900">Payment Reconciliation</p>
            <p className="mt-1">Generated 1 week ago · CSV</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
