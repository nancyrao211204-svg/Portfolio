import React from 'react'
import { motion, useScroll } from 'framer-motion'
import { Section } from 'lucide-react'

const Portfolio = () => {
  const items = [
    {
      id: 1,
      title: "Institute App",
      img: "/project1.png",
      desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora, in? Adipisci nulla ratione eius iusto quo assumenda sapiente obcaecati nesciunt sed, ipsam voluptatem enim, dolorem recusandae, repellat mollitia debitis nobis porro fugit quis. Excepturi."
    },
    {
      id: 2,
      title: "Institute App",
      img: "/project1.png",
      desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora, in? Adipisci nulla ratione eius iusto quo assumenda sapiente obcaecati nesciunt sed, ipsam voluptatem enim, dolorem recusandae, repellat mollitia debitis nobis porro fugit quis. Excepturi."
    },
    {
      id: 3,
      title: "Institute App",
      img: "/project1.png",
      desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempora, in? Adipisci nulla ratione eius iusto quo assumenda sapiente obcaecati nesciunt sed, ipsam voluptatem enim, dolorem recusandae, repellat mollitia debitis nobis porro fugit quis. Excepturi."
    }
  ]

  const Single = ({ item }) => {
    return <section>
      <div className='justify-center items-center flex gap-12 h-140  '>
        <div className=' w-140 bg-red-200 h-100 overflow-hidden rounded-lg'>
          <img src={item.img} alt="" className=' object-cover w-full h-full' />
        </div>
        <div>
          <div className="topic text-5xl font-bold my-5">{item.title}</div>
          <div className="desc w-120 opacity-50"  >{item.desc}</div>
          <button></button>
        </div>
      </div>
    </section>
  }



  return (
    <div className='text-white '>

      <div className='text-center text-6xl p-6 text-yellow-600 font-medium'>Featured Section</div>
      <div className='line w-[80vw] bg-white mx-35 h-3 flex justify-center'></div>

      <div className="h-[80vh] overflow-y-scroll snap-y snap-mandatory px-12">
        {items.map((item) => (
          <div key={item.id} className="snap-center py-10">
            <Single item={item} />
          </div>
        ))}
      </div>


    </div>
  )
}

export default Portfolio
