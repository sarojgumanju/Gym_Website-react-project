import { useState } from "react";

const times = ["Morning", "Afternoon", "Evening"];

const Join = () => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(times[0]);

  return (
    <div>
      <span id="join"></span>
      <div className="bg-gray-100 dark:bg-gray-900 py-12 px-4 sm:px-8">
        <div className="container">
          <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white">
            Join Our Gym Today
          </h1>
          <form className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-8 space-y-6 mt-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="fullName"
                  className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    focus:outline-none focus:ring-2 focus:ring-primary/60
                    dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="your@example.com"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                    focus:outline-none focus:ring-2 focus:ring-primary/60
                    dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="phone"
                  className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="9861250274"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                  focus:outline-none focus:ring-2 focus:ring-primary/60
                  dark:bg-gray-700 dark:text-white"
                />
              </div>

              <div className="relative">
                <label
                  htmlFor="preferredTime"
                  onClick={() => setOpen(!open)}
                  className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Preferred Time
                </label>

                <button
                  type="button"
                  id="preferredTime"
                  onClick={() => setOpen(!open)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md 
                  focus:outline-none focus:ring-2 focus:ring-primary/60
                  dark:bg-gray-700 dark:text-white"
                >
                  {selected}
                </button>

                {open && (
                  <ul
                    className="absolute z-10 mt-1 w-full bg-white dark:bg-gray-800 border border-gray-300
                  dark:border-gray-600 rounded-md focus-outling-none focus-ring-primary/60 dark:text-white"
                  >
                    {times.map((time) => (
                      <li
                        key={time}
                        onClick={() => {
                          setSelected(time);
                          setOpen(false);
                        }}
                        className="cursor-pointer px-4 py-2 hover:bg-primary/70 dark:hover:bg-primary/70 text-gray-900 dark:text-white"
                      >
                        {time}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block mb-2 text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Message
              </label>
              <textarea
                id="message"
                type="text"
                placeholder="Tell us your goal..."
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md
                  focus:outline-none focus:ring-2 focus:ring-primary/60
                  dark:bg-gray-700 dark:text-white h-[200px]"
              />
            </div>

            <div className="flex justify-center">
              <button
                className="primary-btn
                dark:text-white
                "
              >
                Join
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Join;
