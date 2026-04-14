import React from 'react';

const Education = () => {
  return (
    <section className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 sm:p-6 hover:scale-105 transition duration-300">

      <h2 className="text-3xl font-semibold text-blue-600">
        Education
      </h2>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border border-gray-300 dark:border-gray-600 text-left">

          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-3 border border-gray-300 dark:border-gray-600">Level</th>
              <th className="p-3 border border-gray-300 dark:border-gray-600">School</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="p-3 border border-gray-300 dark:border-gray-600">Primary</td>
              <td className="p-3 border border-gray-300 dark:border-gray-600">
                San Luis Elementary School (2010-2017)
              </td>
            </tr>

            <tr>
              <td className="p-3 border border-gray-300 dark:border-gray-600">Secondary</td>
              <td className="p-3 border border-gray-300 dark:border-gray-600">
                Baguio City National High School (2017-2023)
              </td>
            </tr>

            <tr>
              <td className="p-3 border border-gray-300 dark:border-gray-600">Tertiary</td>
              <td className="p-3 border border-gray-300 dark:border-gray-600">
                University of the Cordilleras (2023-Present)
              </td>
            </tr>
          </tbody>

        </table>
      </div>

    </section>
  );
};

export default Education;