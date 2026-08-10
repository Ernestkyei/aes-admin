const Payments = () => {
  const payments = [
    { id: 'PAY-2026-010', applicant: 'Daniel Adu', amount: 420, status: 'Completed', date: '2026-08-05' },
    { id: 'PAY-2026-011', applicant: 'Ama Nyarko', amount: 250, status: 'Pending', date: '2026-08-07' },
    { id: 'PAY-2026-012', applicant: 'Kojo Boateng', amount: 180, status: 'Completed', date: '2026-08-01' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Payments</h1>
          <p className="text-sm text-gray-500 mt-2">
            Track transactions and confirm the status of admission payments.
          </p>
        </div>
        <button className="rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700">
          Add Payment Record
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Collected</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">₵850</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Payments</p>
          <p className="mt-3 text-3xl font-semibold text-yellow-600">1</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Recent Payment</p>
          <p className="mt-3 text-3xl font-semibold text-gray-900">₵180</p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
        <div className="border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-900">Latest Transactions</h2>
        </div>
        <div className="p-6 space-y-4">
          {payments.map((payment) => (
            <div key={payment.id} className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-gray-500">{payment.id}</p>
                <p className="text-lg font-semibold text-gray-900">{payment.applicant}</p>
                <p className="text-sm text-gray-500">{payment.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold text-gray-900">₵{payment.amount}</span>
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${payment.status === 'Completed' ? 'bg-green-50 text-green-700' : 'bg-yellow-50 text-yellow-700'}`}>
                  {payment.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payments;
