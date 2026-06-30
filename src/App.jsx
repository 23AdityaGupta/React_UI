import React from 'react'
import Section01 from './components/section1/section01'
import Section02 from './components/section2/section02'



const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500",
      intro: "Frontend Developer passionate about creating responsive and user-friendly web applications using modern technologies.",
      tag: "Frontend"
    },
    {
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500",
      intro: "Backend Developer experienced in building secure APIs and scalable server-side applications.",
      tag: "Backend"
    },
    {
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500",
      intro: "UI/UX Designer focused on crafting intuitive, visually appealing, and accessible digital experiences.",
      tag: "UI/UX"
    },
    {
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500",
      intro: "Full Stack Developer skilled in React, Node.js, and databases to build complete web solutions.",
      tag: "Full Stack"
    },
    {
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
      intro: "Data Analyst who transforms raw data into meaningful insights for smarter business decisions.",
      tag: "Data Analytics"
    },
    {
      img: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=500",
      intro: "Mobile App Developer focused on building fast, reliable, and user-centric mobile applications.",
      tag: "Mobile"
    }
  ]
  return (
    <div>
      <Section01 users={users} />
      <Section02 />
    </div>
  )
}

export default App
