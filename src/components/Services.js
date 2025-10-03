import React, { useState } from "react";
import "./Services.css";
import { CiAirportSign1 } from "react-icons/ci";
import { CiBadgeDollar } from "react-icons/ci";
import { CiBellOn } from "react-icons/ci";
import ServiceBox from "./ServiceBox";
export default function Services() {
  let [serviceinfos, setServiceinfos] = useState([
    {
      id: 1,
      text: "لورم ایپسوم تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
      icon:<CiAirportSign1 />
    },
    {
        id: 2,
        text: "لورم ایپسوم تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
        icon:<CiBadgeDollar />
      },
      {
        id: 3,
        text: "لورم ایپسوم تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.",
        icon:<CiBellOn />
      },
  ]);
  return (
    <section id="services">
      <div class="container">
        <div class="section-info">
          <h2 class="section-title">SERVICES</h2>
          <p class="section-desc">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </p>
        </div>
        <div class="row">
            {serviceinfos.map(item=>{
                return <div className="col"key={item.id}>
                    <ServiceBox {...item}></ServiceBox>
                </div>
            })}
        </div>
      </div>
    </section>
  );
}
