const Footer = () => {
  return (
    <footer className="bg-white text-gray-600 py-10 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-black text-xl font-bold mb-3">Contact Directory</h3>
          <p>
            Manage your contacts easily. Keep all your important contacts in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-black text-xl font-bold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#Contacts" className="hover:text-gray-800 transition">
                All Contacts
              </a>
            </li>
            <li>
              <a href="#Form" className="hover:text-gray-800 transition">
                Add Contact
              </a>
            </li>
            <li>
              <a href="#search" className="hover:text-gray-800 transition">
                Search Contacts
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-black text-xl font-bold mb-3">Follow Us</h3>
          <div className="flex flex-col space-y-2">
            <a href="#" className="hover:text-gray-800 transition">Facebook</a>
            <a href="#" className="hover:text-gray-800 transition">Twitter</a>
            <a href="#" className="hover:text-gray-800 transition">LinkedIn</a>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center text-gray-500 text-sm">
        © 2025 Contact Directory. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
