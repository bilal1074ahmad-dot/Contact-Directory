import React from "react";

const features = [
  {
    id: 1,
    title: "Fast Search",
    description:
      "Find contacts quickly using our optimized search feature. Save time and get results instantly.",
  },
  {
    id: 2,
    title: "Manage Contacts",
    description:
      "Easily add new contacts and update existing ones. Keep your contact list organized.",
  },
  {
    id: 3,
    title: "Secure Storage",
    description:
      "All your data is stored securely. Your privacy is our priority with encrypted storage.",
  },
  {
    id: 4,
    title: "Responsive Design",
    description:
      "Access your contacts from any device. Fully responsive design for mobile and desktop.",
  },
];

export default function Features() {
  return (
    <section id="Features" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Heading */}
        <h2
          className="text-4xl md:text-5xl font-bold text-center mb-8"
          
        >
          Features
        </h2>

        {/* Subheading */}
        <p className="text-center text-gray-800 mb-16 text-lg md:text-xl">
          Discover the key features that make our Contact Directory efficient, secure, and user-friendly.
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
          {features.map((feature) => (
            <div
              key={feature.id}
              className=" bg-gray-100  p-6  rounded-xl  shadow hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4 ">
                {feature.title}
              </h3>
              <p className="text-gray-700 ">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
