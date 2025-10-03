import React from 'react'
import "./ServiceBox.css"
export default function ServiceBox({id,text,icon}) {
  return (
    <div class="service-box">
            <div class="service-icon">
             <p>{icon}</p>
            </div>
            <div class="service-content">
              <h3 class="service-title">WEB DESIGN</h3>
              <p class="service-info">
           {text}
              </p>
            </div>
          </div>
  )
}
