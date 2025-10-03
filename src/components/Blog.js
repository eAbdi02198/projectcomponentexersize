import React, { useState } from 'react'
import "./Blog.css"
import BlogBox from './BlogBox'
export default function Blog() {
    let [bloginfos,setBloginfos]=useState([
        {id:1,image:"/images/post-1.jpg",title:"one"},
        {id:2,image:"/images/post-2.jpg",title:"tow"},
        {id:3,image:"/images/post-3.jpg",title:"three"}
    ])
  return (
    <section id="blog">
    <div className="container">
      <div className="section-info">
        <h2 className="section-title">BLOG</h2>
        <p className="section-desc">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
      <div className="row">
      {bloginfos.map(b=>{
        return <div className="col-4" key={b.id}>
            <BlogBox {...b}></BlogBox>
        </div>
      })}
      </div>
    </div>
  </section>
  )
}
