export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold">AI College Asset & Store System</h1>
        <ul className="flex gap-6 font-medium">
          <li className="hover:text-gray-200 cursor-pointer">Home</li>
          <li className="hover:text-gray-200 cursor-pointer">Assets</li>
          <li className="hover:text-gray-200 cursor-pointer">Store</li>
          <li className="hover:text-gray-200 cursor-pointer">Dashboard</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-16 bg-white">
        <div className="md:w-1/2 space-y-6">
          <h2 className="text-4xl font-bold text-gray-800">
            AI Powered Property & Store Management for Colleges
          </h2>
          <p className="text-gray-600 text-lg">
            Manage college assets, furniture, lab equipment, and departmental
            store inventory with the power of Artificial Intelligence and
            automation.
          </p>
          <button className="bg-blue-700 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-800">
            Get Started
          </button>
        </div>
        <img
          src="/dashboard.png"
          alt="Assets"
          className="md:w-1/2 rounded-lg shadow-lg mt-10 md:mt-0"
        />
      </section>

      {/* Features Section */}
      <section className="px-10 py-16">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-800">
          System Features
        </h3>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <img
              src="/inventory.png"
              alt="Store"
              className="h-40 w-full object-cover rounded-md mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Smart Store Inventory</h4>
            <p className="text-gray-600">
              AI detects low stock, predicts demand, and manages inventory of
              books, uniforms, and lab items.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <img
              src="/assets.png"
              alt="Dashboard"
              className="h-40 w-full object-cover rounded-md mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">Asset Tracking</h4>
            <p className="text-gray-600">
              Track chairs, tables, computers, projectors, and all college
              property with maintenance alerts.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <img
              src="/dashboard.png"
              alt="AI"
              className="h-40 w-full object-cover rounded-md mb-4"
            />
            <h4 className="text-xl font-semibold mb-2">AI Insights</h4>
            <p className="text-gray-600">
              AI analyzes usage trends and suggests purchase and maintenance
              actions automatically.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-blue-50 px-10 py-16 text-center">
        <h3 className="text-3xl font-bold mb-6 text-gray-800">
          Why This System?
        </h3>
        <p className="text-gray-700 max-w-3xl mx-auto text-lg">
          This AI-powered system helps colleges efficiently manage their assets
          and departmental stores. It reduces manual work, prevents losses, and
          improves planning through automation and smart insights.
        </p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white mt-auto px-10 py-8">
        <div className="text-center space-y-2">
          <h4 className="text-xl font-semibold">College Asset & Store System</h4>
          <p>Address: Uswa College, Bhowana, District Chiniot, Pakistan</p>
          <p>Email: info@collegeassetsystem.com | Phone: +92 300 1234567</p>
          <p className="text-sm mt-4">
            © 2026 AI Automation Project. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
