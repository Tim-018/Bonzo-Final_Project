import React from 'react';

const Contact = () => {
  return (
    <section className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 sm:p-6 hover:scale-105 transition duration-300">

      <h2 className="text-3xl font-semibold text-blue-600">
        Contact Me
      </h2>

      <div className="mt-4 space-y-4">

        {/* Gmail */}
        <div className="flex items-center gap-3">
          <span className="text-gray-700 dark:text-gray-200">
            tiya0618tim@gmail.com
          </span>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <span className="text-gray-700 dark:text-gray-200">
            +63 976 437 1872
          </span>
        </div>

        {/* Facebook */}
        <div className="flex items-center gap-3">
          <a
            href="https://www.facebook.com/teyaaa.tim18/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            facebook.com/teyaaa.tim18
          </a>
        </div>

        {/* Telegram */}
        <div className="flex items-center gap-3">
          <a
            href="tg://resolve?domain=Timothy0618"
            className="text-blue-600 hover:underline"
          >
            @Timothy0618
          </a>
        </div>

      </div>

    </section>
  );
};

export default Contact;