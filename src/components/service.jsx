import React from "react";
import {
  FaUniversity,
  FaUserGraduate,
  FaPassport,
  FaStethoscope,
  FaHandsHelping,
  FaGlobe,
} from "react-icons/fa";

const Service = () => {
  return (
    <section className="bg-slate-50 text-gray-800">
      {/* Page Header */}
      <div className="bg-linear-to-r from-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold">Our Services</h1>
          <p className="mt-4 text-blue-200 max-w-2xl mx-auto">
            Complete MBBS admission guidance from counselling to graduation.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          What We Offer at <span className="text-blue-600">StudyMBBS</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard
            icon={<FaUserGraduate />}
            title="Career Counselling"
            desc="Personalized counselling to choose the right country & university based on your profile."
          />
          <ServiceCard
            icon={<FaUniversity />}
            title="University Selection"
            desc="Admission in top NMC & WHO approved medical universities worldwide."
          />
          <ServiceCard
            icon={<FaPassport />}
            title="Admission & Visa Support"
            desc="End-to-end assistance for documentation, admission letter & visa processing."
          />
          <ServiceCard
            icon={<FaGlobe />}
            title="MBBS Abroad Guidance"
            desc="Expert guidance for Russia, Uzbekistan, Georgia, Philippines & more."
          />
          <ServiceCard
            icon={<FaStethoscope />}
            title="Medical Coaching Support"
            desc="NEET guidance & post-admission academic support throughout MBBS."
          />
          <ServiceCard
            icon={<FaHandsHelping />}
            title="On-Ground Assistance"
            desc="Airport pickup, hostel arrangement & local student support."
          />
        </div>
      </div>

      {/* Why Choose MBBS Abroad */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why Choose <span className="text-blue-600">MBBS Abroad?</span>
            </h2>

            <ul className="space-y-4 text-lg">
              <li>✅ Affordable tuition fees compared to India</li>
              <li>✅ No donation or capitation fees</li>
              <li>✅ Globally recognized medical degrees</li>
              <li>✅ NMC & WHO approved universities</li>
              <li>✅ Modern infrastructure & advanced curriculum</li>
              <li>✅ High FMGE / NEXT success rate</li>
            </ul>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-3xl"></div>
            <img
              src="https://vmap.co.in/blog/wp-content/uploads/2025/04/MBBS-in-Abroad-for-Indian-Students-at-low-cost.webp"
              alt="MBBS Abroad"
              className="relative rounded-3xl "
            />
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-linear-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">
            Start Your MBBS Journey Today
          </h2>
          <p className="mt-4 text-blue-100">
            Talk to our experts and get free counselling now.
          </p>

          <a href="https://api.whatsapp.com/send/?phone=918826658647&text&type=phone_number&app_absent=0">
            <button className="mt-6 cursor-pointer bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold hover:bg-blue-100 transition">
              Get Free Counselling
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon, title, desc }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition">
    <div className="text-blue-600 text-4xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{desc}</p>
  </div>
);

export default Service;
