const Help = () => {
  const faqs = [
    { question: 'How do I approve an application?', answer: 'Open the application details page and use the approve button to move it forward.' },
    { question: 'Where can I download payment reports?', answer: 'Go to the Reports page and select the Payment Report card to download a PDF or CSV.' },
    { question: 'How do I update my admin profile?', answer: 'Visit Settings and choose Edit profile to update your details.' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Help Center</h1>
          <p className="text-sm text-gray-500 mt-2">Find quick guidance for the admin dashboard and support resources.</p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Support</h2>
          <p className="mt-3 text-sm text-gray-500">Need help with the admin panel? Reach out to our support team anytime.</p>
          <div className="mt-6 space-y-3 text-sm text-gray-700">
            <div>
              <p className="font-medium text-gray-900">Email</p>
              <p>support@admissionregistry.com</p>
            </div>
            <div>
              <p className="font-medium text-gray-900">Phone</p>
              <p>+233 20 123 4567</p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">Documentation</h2>
          <p className="mt-3 text-sm text-gray-500">Browse admin documentation for workflow and system setup.</p>
          <button className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
            View docs
          </button>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-gray-900">FAQs</h2>
          <p className="mt-3 text-sm text-gray-500">Common questions for admins and application workflows.</p>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
              <p className="font-semibold text-gray-900">{faq.question}</p>
              <p className="mt-2 text-sm text-gray-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;
