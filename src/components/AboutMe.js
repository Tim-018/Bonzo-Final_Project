import React, { useState } from 'react';

const AboutMe = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-4 sm:p-6">

      <h2 className="text-3xl font-semibold text-blue-600">
        About Me
      </h2>

      <p className="mt-4">
        I am currently taking a Bachelor of Science in Information Technology, majoring in Web Technology. I have a strong interest in designing and developing user-friendly, responsive, and visually appealing websites. Through my academic projects, I have gained experience in using basic web technologies such as HTML, CSS, and JavaScript to build functional web pages.
      </p>

      {showMore && (
        <p className="mt-2 text-gray-600 dark:text-gray-300">
        As a web technology student, I am focused on continuously improving my technical skills and understanding modern development tools and best practices in web development. I enjoy solving problems, learning new concepts, and applying them to real-world projects. My goal is to grow as a web developer and create meaningful digital experiences that are both efficient and user-centered.        </p>
      )}

      <button
        onClick={() => setShowMore(!showMore)}
        className="mt-3 text-blue-600 underline"
      >
        {showMore ? "Show Less" : "Show More"}
      </button>

    </section>
  );
};

export default AboutMe;